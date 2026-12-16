const http = require("node:http")
const fs = require("node:fs")
const path = require("node:path")
const { spawn } = require("node:child_process")
const { sync, workbook, versionOf, replaceWorkbook } = require("./sync")
const { maxBytes } = require("./workbook")
const nativeBundle = require("./native")

const port = Number(process.env.PORT || 5268)
const origin = "http://127.0.0.1:" + port
const state = { content: require("../utils/content"), revision: Date.now(), synced: 0, error: "" }
let stamp
let pending = Promise.resolve()

function refresh(force = false, upload) {
  const job = pending.then(async () => {
    try {
      const file = fs.statSync(workbook)
      const version = file.mtimeMs + ":" + file.size
      if (!force && version === stamp) return
      const bytes = upload ? upload.bytes : fs.readFileSync(workbook)
      if (!upload) state.version = versionOf(bytes)
      const content = upload
        ? await replaceWorkbook(bytes, upload.expected)
        : await sync(bytes)
      if (upload) state.version = versionOf(bytes)
      if (JSON.stringify(content) !== JSON.stringify(state.content)) {
        state.content = content
        state.revision++
      }
      state.synced = Date.now()
      state.error = ""
      stamp = upload ? undefined : version
    } catch (error) {
      if (upload) throw error
      stamp = undefined
      state.error = error.code === "ENOENT" ? "未找到小程序内容.xlsx，请确认文件位置" : error.message
    }
  })
  pending = job.catch(() => {})
  return job
}

const files = {
  "/": "web/index.html", "/styles.css": "web/styles.css", "/app.js": "web/app.js",
  "/algorithm.js": "web/algorithm.js",
  "/excel.js": "web/excel.js", "/workbook.js": "workbook.js",
  "/fflate.js": "node_modules/fflate/umd/index.js",
  "/read-excel-file.js": "node_modules/read-excel-file/bundle/read-excel-file.min.js",
  "/phone.html": "web/phone.html", "/phone.js": "web/phone.js",
  "/menu.webp": "web/menu.webp", "/assets/bowl.png": "../assets/bowl.png",
  "/lucide.js": "node_modules/lucide/dist/umd/lucide.min.js"
}
const types = { html: "text/html", js: "text/javascript", css: "text/css", png: "image/png", webp: "image/webp" }

const server = http.createServer(async (req, res) => {
  const send = (data, type = "application/json", status = 200) => {
    res.writeHead(status, {
      "Content-Type": type + (type.startsWith("image/") ? "" : "; charset=utf-8"),
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'self'; worker-src 'self' blob:; style-src 'self' 'unsafe-inline'; frame-ancestors 'self'; object-src 'none'; base-uri 'none'"
    })
    res.end(type === "application/json" ? JSON.stringify(data) : data)
  }
  try {
    const { pathname, searchParams } = new URL(req.url, origin)
    const local = req.headers.host === "127.0.0.1:" + port || req.headers.host === "localhost:" + port
    if (!local || (req.method !== "GET" && req.headers.origin !== "http://" + req.headers.host)) {
      return send({}, "application/json", 403)
    }
    if (req.method === "POST" && pathname === "/api/open") {
      if (process.platform !== "win32" || !fs.existsSync(workbook)) return send({ path: workbook })
      const child = spawn("explorer.exe", [workbook], { windowsHide: true, stdio: "ignore" })
      child.once("error", () => send({ path: workbook }))
      child.once("spawn", () => send({ opened: true }))
      return
    }
    if (req.method === "POST" && pathname === "/api/sync") {
      await refresh(true)
      return send(state)
    }
    if (req.method === "GET" && pathname === "/menu.xlsx") {
      const bytes = fs.readFileSync(workbook)
      res.setHeader("Content-Disposition", "attachment; filename=menu.xlsx; filename*=UTF-8''" + encodeURIComponent(path.basename(workbook)))
      return send(bytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
    }
    if (req.method === "POST" && pathname === "/api/workbook") {
      const expected = req.headers["x-menu-version"]
      if (!expected) return send({ error: "请先刷新页面" }, "application/json", 409)
      const chunks = []
      let size = 0
      for await (const chunk of req) {
        size += chunk.length
        if (size > maxBytes) return send({ error: "文件超过 3 MB" }, "application/json", 413)
        chunks.push(chunk)
      }
      try {
        await refresh(true, { bytes: Buffer.concat(chunks), expected })
        return send(state)
      } catch (error) {
        const message = error.code ? "无法写入，请关闭正在编辑的 Excel 后重试" : error.message
        return send({ error: message }, "application/json", 400)
      }
    }
    if (req.method === "GET" && pathname === "/api/state") {
      const { revision, synced, error, version } = state
      return send(searchParams.get("since") === String(revision) ? { revision, synced, error, version } : state)
    }
    if (req.method === "GET" && pathname === "/native.js") return send(nativeBundle(), types.js)
    if (req.method === "GET" && Object.hasOwn(files, pathname)) {
      const file = files[pathname]
      return send(fs.readFileSync(path.resolve(__dirname, file)), types[file.split(".").pop()])
    }
    send({}, "application/json", 404)
  } catch (error) {
    console.error(error)
    send({ error: "无法载入预览" }, "application/json", 500)
  }
})

const open = process.argv.includes("--open") && process.platform === "win32"
function launch() {
  spawn("explorer.exe", [origin], { windowsHide: true, stdio: "ignore" }).unref()
}

server.on("error", async error => {
  if (open && error.code === "EADDRINUSE") {
    const current = await fetch(origin + "/api/state").then(r => r.json()).catch(() => null)
    if (current?.content?.foods && current.content.groups) return launch()
  }
  console.error(error.message)
  process.exitCode = 1
})

refresh(true).then(() => {
  server.listen(port, "127.0.0.1", () => {
    console.log("今天吃啥？ " + origin)
    console.log("正在监听：" + workbook)
    setInterval(refresh, 1200)
    if (open) launch()
  })
})

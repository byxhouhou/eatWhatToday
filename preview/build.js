const fs = require("node:fs")
const path = require("node:path")
const { sync, workbook } = require("./sync")
const nativeBundle = require("./native")

async function build() {
  const content = await sync()
  const version = process.env.GITHUB_SHA?.slice(0, 7) || "dev"
  const out = path.join(__dirname, "dist")
  const web = path.join(__dirname, "web")
  fs.mkdirSync(path.join(out, "assets"), { recursive: true })

  // Publish only browser assets. The local Excel watcher and HTTP API never run on Pages.
  for (const file of ["styles.css", "menu.webp", "phone.js", "phone.html", "app.js", "algorithm.js"]) {
    fs.copyFileSync(path.join(web, file), path.join(out, file))
  }
  const html = fs.readFileSync(path.join(web, "index.html"), "utf8")
  fs.writeFileSync(path.join(out, "index.html"), html.replace('data-host="local"', 'data-host="pages"'))
  fs.writeFileSync(path.join(out, "site.json"), JSON.stringify({ version, content }))
  fs.writeFileSync(path.join(out, "native.js"), nativeBundle())
  fs.copyFileSync(workbook, path.join(out, "menu.xlsx"))
  fs.copyFileSync(path.resolve(__dirname, "../assets/bowl.png"), path.join(out, "assets/bowl.png"))
  const lib = path.resolve(__dirname, "node_modules/lucide")
  fs.copyFileSync(path.join(lib, "dist/umd/lucide.min.js"), path.join(out, "lucide.js"))
  fs.copyFileSync(path.join(lib, "LICENSE"), path.join(out, "lucide-license.txt"))
  console.log("已生成在线预览：" + version + "，" + content.foods.length + " 项菜单")
}

build().catch(error => {
  console.error(error)
  process.exitCode = 1
})

const fs = require("node:fs")
const path = require("node:path")
const readExcel = require("read-excel-file/node")
const zip = require("fflate")
const { randomUUID, createHash } = require("node:crypto")
const { parseSheets, validateArchive } = require("./workbook")

const workbook = path.resolve(__dirname, "../outputs/eat-today-preview/小程序内容.xlsx")
const target = path.resolve(__dirname, "../utils/content.js")

function versionOf(bytes) {
  return createHash("sha256").update(bytes).digest("hex")
}

async function readContent(buffer) {
  validateArchive(buffer, zip)
  const sheets = await readExcel(buffer)
  if (sheets.length !== 3) throw new Error("配置工作簿应仅包含食物库、选项映射和标签规则")
  return parseSheets(sheets)
}

// One validated snapshot for all mini-program pages. Never expose half-written data.
function writeContent(content, output) {
  const js = "// 自动生成，请编辑「小程序内容.xlsx」后同步。\nmodule.exports = " +
    JSON.stringify(content, null, 2) + "\n"
  if (!fs.existsSync(output) || fs.readFileSync(output, "utf8") !== js) {
    const temp = output + "." + process.pid + ".tmp"
    try {
      fs.writeFileSync(temp, js)
      fs.renameSync(temp, output)
    } finally {
      if (fs.existsSync(temp)) fs.unlinkSync(temp)
    }
  }
}

async function sync(source = workbook, output = target) {
  const content = await readContent(Buffer.isBuffer(source) ? source : fs.readFileSync(source))
  writeContent(content, output)
  return content
}

async function replaceWorkbook(buffer, expected, source = workbook, output = target) {
  const content = await readContent(buffer)
  const previous = fs.readFileSync(source)
  if (versionOf(previous) !== expected) throw new Error("本地 Excel 已被修改，请重新选择文件核对变更")
  if (previous.equals(buffer)) {
    writeContent(content, output)
    return content
  }

  const folder = path.join(path.dirname(source), ".backups")
  fs.mkdirSync(folder, { recursive: true })
  const backup = path.join(folder, new Date().toISOString().replace(/:/g, "-") + ".xlsx")
  const temp = source + "." + randomUUID() + ".tmp"
  try {
    fs.writeFileSync(backup, previous, { flag: "wx" })
    fs.writeFileSync(temp, buffer, { flag: "wx" })
    fs.renameSync(temp, source)
    try {
      writeContent(content, output)
    } catch (error) {
      fs.copyFileSync(backup, source)
      throw error
    }
  } finally {
    if (fs.existsSync(temp)) fs.unlinkSync(temp)
  }
  return content
}

module.exports = { sync, workbook, parseSheets, replaceWorkbook, versionOf }
if (require.main === module) {
  sync().then(({ foods, groups }) => {
    console.log("已同步 " + foods.length + " 项菜单、" + groups.flatMap(g => g.options).length + " 个选项")
  }).catch(error => {
    console.error("同步失败，原数据未变：" + error.message)
    process.exitCode = 1
  })
}

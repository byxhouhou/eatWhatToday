const fs = require("node:fs")
const path = require("node:path")
const root = path.resolve(__dirname, "..")
const read = file => fs.readFileSync(path.join(root, file), "utf8")

// Only compile the project's own templates. Excel values are data, never code or markup.
function template(name) {
  const { navigationBarTitleText } = JSON.parse(read("pages/" + name + "/" + name + ".json"))
  const expressions = []
  const args = "item,index,option,optionGroups,selections,tagGroups,selectedTags,revealed,rollingText,mainFood,copy,alternatives"
  const html = read("pages/" + name + "/" + name + ".wxml")
    .replaceAll('src="/assets/', 'src="./assets/')
    .replace(/\{\{(.+?)\}\}/g, (_, expression) => {
      expressions.push("({" + args + "}) => (" + expression + ")")
      return "{{" + (expressions.length - 1) + "}}"
    })
  const style = read("pages/" + name + "/" + name + ".wxss")
    .replace('@import "../index/index.wxss";', () => read("pages/index/index.wxss"))
    .replace(/(\d+)rpx/g, (_, value) => Number(value) / 7.5 + "vw")
  return "{title:" + JSON.stringify(navigationBarTitleText) + ", html:" + JSON.stringify(html) + ", css:" + JSON.stringify(style) +
    ", expressions:[" + expressions.join(",\n") + "]}"
}

function nativeBundle() {
  const lines = [
    "window.createMini = function(content, wx) {",
    "const modules = {content}, pages = {};",
    "const require = path => modules[path.split('/').pop()];"
  ]
  for (const name of ["tagDictionary", "foodDB", "tasteMap", "recommendEngine", "copyBuilder"]) {
    lines.push("{ const module = {}; " + read("utils/" + name + ".js") +
      "\nmodules." + name + " = module.exports; }")
  }
  for (const name of ["index", "test", "result"]) {
    lines.push("{ const Page = page => {pages." + name + " = {page, view:" + template(name) + "}};\n" +
      read("pages/" + name + "/" + name + ".js") + "\n}")
  }
  return lines.join("\n") + "\nreturn { pages, explain: modules.recommendEngine.explain }; }"
}

module.exports = nativeBundle

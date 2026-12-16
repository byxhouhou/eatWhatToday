const { test } = require("node:test")
const assert = require("node:assert/strict")
const fs = require("node:fs")
const os = require("node:os")
const path = require("node:path")
const readExcel = require("read-excel-file/node")
const { parseSheets, workbook, replaceWorkbook, versionOf } = require("./sync")
const { normalizeFoodSheet } = require("./workbook")
const { getGroups, getDefaults, mapSelectionsToTags } = require("../utils/tagDictionary")
const { recommend, recommendByTags, explain } = require("../utils/recommendEngine")
const content = require("../utils/content")

test("单页旧菜单的列名及顺序可以转换成当前食物库", () => {
  const headers = ["类别","名称","口味","情绪标签","睡眠标签","钱包标签","场景标签",
    "减肥标签","风味标签","基础文案 1","基础文案 2","基础文案 3","鼓励文案"]
  const row = ["食物","米饭","家常","开心","满电","省钱","加班","轻控制","热乎","先吃饭",null,null,"加油"]
  assert.deepEqual(normalizeFoodSheet({ data: [["菜单"],headers,row] }), [["米饭","食物",...row.slice(2)]])
  assert.throws(() => normalizeFoodSheet({ data: [headers.slice(0, 5), row] }), /钱包/)
})

test("导入时拦截损坏文件和过期版本，成功后原表可恢复", async t => {
  const dir = fs.mkdtempDisposableSync(path.join(os.tmpdir(), "eat-today-"))
  t.after(() => dir.remove())
  const file = path.join(dir.path, "menu.xlsx")
  const out = path.join(dir.path, "content.js")
  const old = Buffer.from("previous")
  const next = fs.readFileSync(workbook)
  fs.writeFileSync(file, old)
  await assert.rejects(replaceWorkbook(old, versionOf(old), file, out))
  await assert.rejects(replaceWorkbook(next, "stale", file, out), /已被修改/)
  assert.deepEqual(fs.readFileSync(file), old)
  assert.equal(fs.existsSync(out), false)
  assert.deepEqual(await replaceWorkbook(next, versionOf(old), file, out), content)
  assert.deepEqual(fs.readFileSync(file), next)
  assert.deepEqual(require(out), content)
  const backups = path.join(dir.path, ".backups")
  assert.deepEqual(fs.readFileSync(path.join(backups, fs.readdirSync(backups)[0])), old)
})

test("工作簿、正式选项和标签测试页保持一致", async () => {
  assert.deepEqual(parseSheets(await readExcel(workbook)), content)
  for (const { key, rules, options } of content.groups) {
    assert.deepEqual(getGroups(true).find(g => g.key === key).options, rules.map(r => r.tag))
    assert.equal(getDefaults()[key], options[0].label)
    for (const option of options) {
      assert.deepEqual(mapSelectionsToTags({[key]:option.label})[key], option.tags)
    }
  }
})

test("新增标签、菜品和数字选项，按表内排序，展示标签不改变匹配", async () => {
  const sheets = await readExcel(workbook)
  const rows = name => sheets.find(s => s.sheet === name).data
  const first = rows("食物库")[6].slice()
  first[1] = "测试餐"
  first[4] = "测试心情"
  first[9] = "自主标记"
  rows("食物库").push(first)
  rows("标签规则").push([null, "情绪", "测试心情", first[3]])
  rows("选项映射").push([null, "情绪", 12345, "测试心情", -10])
  const updated = parseSheets(sheets)
  assert.equal(updated.groups[0].options[0].label, "12345")
  assert.deepEqual(updated.foods.at(-1).matchTags.emotion, ["测试心情"])
  assert.deepEqual(updated.foods.at(-1).flavorTags, ["自主标记"])
  first[4] = "未登记的测试标签"
  assert.throws(() => parseSheets(sheets), /食物库 第 .+ 行.*未登记/)
})

test("拦截重复名称、无效倍率、无对应食物的用户标签", async () => {
  const sheets = await readExcel(workbook)
  const foods = sheets.find(s => s.sheet === "食物库").data
  const rules = sheets.find(s => s.sheet === "标签规则").data
  const options = sheets.find(s => s.sheet === "选项映射").data
  foods.push(foods[6].slice())
  assert.throws(() => parseSheets(sheets), /重复/)
  foods.pop()
  rules.push([null, "钱包", "测试钱包", null, null, 0, 1])
  assert.throws(() => parseSheets(sheets), /倍率/)
  rules.at(-1)[5] = 1.05
  options.push([null, "钱包", "未命中", "测试钱包", 80])
  assert.throws(() => parseSheets(sheets), /没有对应项/)
})

test("正式选项与标签测试使用相同的主推荐和两个备选", () => {
  const check = selections => {
    const result = recommend(selections)
    const direct = recommendByTags(mapSelectionsToTags(selections), selections)
    assert.equal(result.main.food.name, direct.main.food.name)
    assert.equal(new Set(result.rankedFoods.map(e => e.food.name)).size, 3)
    assert.notEqual(result.main.food.kind, "activity")
    assert.ok(result.rankedFoods.every(e => Number.isFinite(e.score)))
  }
  for (const group of getGroups()) {
    for (const label of group.options) check({ ...getDefaults(), [group.key]: label })
  }
})

test("算法页中的总榜、候选门槛和备选轮次来自同一次推荐", () => {
  for (const input of [{ selections: getDefaults() }, { selectedTags: getDefaults(true) }]) {
    const { result, trace, mainRatio } = explain(input)
    const direct = input.selections ? recommend(input.selections) : recommendByTags(input.selectedTags)
    assert.deepEqual(result.rankedFoods, direct.rankedFoods)
    assert.equal(trace.ranking.length, content.foods.length)
    assert.equal(trace.minimumScore, trace.pool[0].score * mainRatio)
    assert.ok(trace.shortlist.includes(result.main))
    assert.ok(trace.pool.every(entry => entry.food.kind !== "activity"))
    assert.equal(trace.rounds.length, result.alternatives.length)
    result.alternatives.forEach((entry, i) => {
      assert.ok(entry.score >= trace.rounds[i].minimumScore)
    })
  }
})

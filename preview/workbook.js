(function () {
  const titles = { emotion: "情绪", sleep: "睡眠", wallet: "钱包", scene: "场景", diet: "减肥状态" }
  const keys = Object.keys(titles)
  const kinds = { 食物: "food", 饮品: "drink", 活动: "activity" }
  const separator = /[、,，;；|\r\n]/

  function check(condition, message) {
    if (!condition) throw new Error(message)
  }

  function readRows(sheets, name, headers) {
    const data = sheets.find(s => s.sheet === name)?.data
    check(data, "缺少工作表「" + name + "」")
    const head = data[5] || []
    for (const label of headers) {
      check(head.filter(v => v === label).length === 1, name + " 第 6 行：需要唯一的列「" + label + "」")
    }
    const rows = []
    data.slice(6).forEach((row, i) => {
      const where = name + " 第 " + (i + 7) + " 行："
      const field = label => String(row[head.indexOf(label)] ?? "").trim()
      if (!headers.some(field)) return
      const required = label => {
        const value = field(label)
        check(value, where + "请填写「" + label + "」")
        return value
      }
      const dimension = () => {
        const key = keys.find(k => titles[k] === required("维度"))
        check(key, where + "未识别的维度「" + field("维度") + "」")
        return key
      }
      rows.push({ field, where, required, dimension })
    })
    return rows
  }

  function tagList(value) {
    return [...new Set(value.split(separator).map(t => t.trim()).filter(Boolean))]
  }

  function parseSheets(sheets) {
    const groups = keys.map(key => ({ key, title: titles[key], options: [], rules: [] }))
    const groupFor = key => groups.find(g => g.key === key)
    const ruleRows = readRows(sheets, "标签规则",
      ["维度", "标准标签", "首选口味", "次选口味", "命中倍率", "未命中倍率"])
    for (const { field, where, required, dimension } of ruleRows) {
      const group = groupFor(dimension())
      const tag = required("标准标签")
      check(!separator.test(tag) && !Object.hasOwn(Object.prototype, tag), where + "标准标签须为单个有效名称")
      check(!group.rules.some(r => r.tag === tag), where + "重复标签「" + tag + "」")
      const rule = { tag }
      if (group.key === "emotion") {
        rule.primary = field("首选口味")
        rule.secondary = field("次选口味")
      } else {
        check(!field("首选口味") && !field("次选口味"), where + "只有情绪可设置口味")
      }
      if (["wallet", "diet"].includes(group.key)) {
        rule.match = Number(required("命中倍率"))
        rule.miss = Number(required("未命中倍率"))
        check([rule.match, rule.miss].every(n => Number.isFinite(n) && n > 0 && n <= 10),
          where + "倍率须大于 0 且不超过 10")
      } else {
        check(!field("命中倍率") && !field("未命中倍率"), where + "只有钱包和减肥状态可设置倍率")
      }
      group.rules.push(rule)
    }

    function tagsFor(key, text, where) {
      const tags = tagList(text)
      for (const tag of tags) {
        check(groupFor(key).rules.some(r => r.tag === tag),
          where + titles[key] + "标签「" + tag + "」未登记，请检查「标签规则」")
      }
      return tags
    }

    const foodRows = readRows(sheets, "食物库", foodColumns)
    const names = new Set()
    const foods = foodRows.map(({ field, required, where }) => {
      const name = required("名称")
      check(!names.has(name), where + "名称「" + name + "」重复")
      names.add(name)
      const kind = required("类别")
      check(Object.hasOwn(kinds, kind), where + "类别只能是食物、饮品或活动")
      const matchTags = {}
      for (const key of keys) matchTags[key] = tagsFor(key, field(titles[key]), where)
      check(matchTags.emotion.length || (kind !== "活动" && (matchTags.sleep.length || matchTags.scene.length)),
        where + "活动必须有情绪标签，其他项至少填写情绪、睡眠、场景之一")
      const baseCopy = [1, 2, 3].map(n => field("基础文案" + n)).filter(Boolean)
      check(baseCopy.length, where + "至少填写一句基础文案")
      return {
        name, ...(kind === "食物" ? {} : { kind: kinds[kind] }),
        taste: required("口味"), matchTags, flavorTags: tagList(field("展示标签")),
        baseCopy, encourageCopy: required("鼓励文案")
      }
    })
    check(foods.filter(f => f.kind !== "activity").length >= 3, "食物库至少保留三项食物或饮品")

    const options = readRows(sheets, "选项映射", ["维度", "选项文字", "匹配标签", "排序"])
    for (const { field, where, required, dimension } of options) {
      const group = groupFor(dimension())
      const label = required("选项文字")
      check(!Object.hasOwn(Object.prototype, label) && !group.options.some(o => o.label === label),
        where + "选项「" + label + "」重名或不可用")
      const tags = tagsFor(group.key, required("匹配标签"), where)
      check(tags.length, where + "至少填写一个匹配标签")
      for (const tag of tags) {
        check(foods.some(f => f.matchTags[group.key].includes(tag)),
          where + "「" + tag + "」在食物库中没有对应项")
      }
      const order = field("排序") ? Number(field("排序")) : null
      check(order === null || Number.isFinite(order), where + "排序应为数字")
      group.options.push({ label, tags, order })
    }
    for (const group of groups) {
      check(group.options.length, "选项映射：请至少保留一个" + group.title + "选项")
      group.options.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))
    }
    return { groups, foods }
  }

  const maxBytes = 3 * 1024 * 1024
  const foodColumns = ["名称", "类别", "口味", ...Object.values(titles),
    "展示标签", "基础文案1", "基础文案2", "基础文案3", "鼓励文案"]

  function validateArchive(bytes, zip) {
    check(bytes.length > 0 && bytes.length <= maxBytes, "请选择不超过 3 MB 的非空 .xlsx 文件")
    let size = 0
    let count = 0
    let workbookFound = false
    try {
      zip.unzipSync(bytes, { filter(entry) {
        size += entry.originalSize
        count++
        if (entry.name === "xl/workbook.xml") workbookFound = true
        check(size <= 24 * 1024 * 1024 && count <= 500, "工作簿解压后过大")
        check(!/vbaProject|^xl\/(embeddings|externalLinks)\//i.test(entry.name), "不支持宏、嵌入对象或外部工作簿")
        return false
      } })
    } catch (error) {
      if (/^[a-z]/i.test(error.message)) throw new Error("工作簿损坏或已加密，请使用标准 .xlsx 文件")
      throw error
    }
    check(workbookFound, "没有找到 Excel 工作簿，请使用标准 .xlsx 文件")
  }

  function normalizeFoodSheet(sheet) {
    const aliases = { 情绪标签:"情绪", 睡眠标签:"睡眠", 钱包标签:"钱包", 场景标签:"场景",
      减肥标签:"减肥状态", 风味标签:"展示标签" }
    const head = sheet.data.findIndex(row => row.includes("名称") && row.includes("口味"))
    check(head >= 0, "找不到菜单表头，请用下载的 Excel 模板填写")
    const labels = sheet.data[head].map(v => Object.hasOwn(aliases, v) ? aliases[v] : String(v ?? "").replace(/^基础文案\s+/, "基础文案"))
    for (const col of foodColumns) {
      check(labels.filter(v => v === col).length === 1, "菜单需要唯一的列「" + col + "」")
    }
    const cols = foodColumns.map(col => labels.indexOf(col))
    return sheet.data.slice(head + 1).map(row => cols.map(i => row[i] ?? null))
      .filter(row => row.some(v => v !== null && v !== ""))
  }

  const api = { maxBytes, foodColumns, normalizeFoodSheet, validateArchive, parseSheets }
  if (typeof module !== "undefined") module.exports = api
  else window.menuWorkbook = api
})()

const $ = selector => document.querySelector(selector)
const $$ = selector => [...document.querySelectorAll(selector)]
const screenFrame = $("#screen")
const dialog = $("#detail")
const icon = name => '<i data-lucide="' + name + '"></i>'
const esc = value => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;")
const chips = tags => '<div class="tags">' + tags.map(t => '<span class="chip">' + esc(t) + '</span>').join("") + '</div>'
const colors = { 辣味:"red", 甜口:"pink", 酸味:"yellow", 咸口:"blue", 清爽:"green",
  温热:"orange", 家常:"orange", 清淡:"green", 高快乐:"purple", 重口:"red", 苦味:"brown" }
const taste = t => t ? '<span class="taste ' + (Object.hasOwn(colors,t) ? colors[t] : "") + '">' + esc(t) + '</span>' : "无"
const kind = f => ({ activity:"活动", drink:"饮品" }[f.kind] || "食物")
const dishNames = [
  "", "板面", "火锅", "小蛋糕", "奶茶", "酸辣粉", "柠檬茶", "牛肉面", "黄焖鸡", "冰美式",
  "妈妈做的饭", "热粥", "炸鸡", "烧烤", "泡面", "轻食碗", "寿司", "三明治", "披萨", "布丁",
  "冰淇淋", "黑巧克力", "包子", "西瓜", "饭团"
]

function foodName(name) {
  const index = dishNames.indexOf(name)
  const thumb = index > 0
    ? '<span class="dish" style="--x:' + index % 5 * 25 + '%;--y:' + Math.floor(index / 5) * 25 + '%"></span>'
    : '<span class="dish generic"></span>'
  return '<div class="food-name">' + thumb + '<span>' + esc(name) + '</span></div>'
}

const online = document.documentElement.dataset.host === "pages"
const [viewName, shareQuery] = location.hash.slice(1).split("?")
const initialTab = ["algorithm", "rules", "options"].includes(viewName) ? viewName : "foods"
let catalog, revision = -1, tab = initialTab, page = 1, pageSize = 8, listed = []
let filters = {}, toastTimer, workbookVersion, importing = false
const model = {}
const phone = () => screenFrame.contentWindow.preview

function toast(message) {
  clearTimeout(toastTimer)
  $("#toast").textContent = message
  $("#toast").hidden = false
  toastTimer = setTimeout(() => { $("#toast").hidden = true }, 3000)
}

function loadData(content) {
  catalog = content
  const { groups, foods } = catalog
  const related = (key, tags) => foods.filter(f => tags.some(t => f.matchTags[key].includes(t)))
  const flatten = (list, getTags) => groups.flatMap(g => g[list].map(item => ({
    ...item, dimension: g.title, key: g.key, foods: related(g.key, getTags(item))
  })))
  model.foods = foods.map(f => ({...f, category:kind(f),
    search:[f.name, f.taste, kind(f), ...Object.values(f.matchTags).flat(), ...f.flavorTags].join(" ")}))
  model.options = flatten("options", o => o.tags)
  model.rules = flatten("rules", r => [r.tag])
  for (const row of [...model.options, ...model.rules]) {
    row.search = [row.dimension, row.label, row.tags?.join(" "), row.tag, row.primary, row.secondary].join(" ")
  }
  $$(".tabs button span").forEach(s => { s.textContent = model[s.parentElement.dataset.tab].length })
  if (dialog.open) dialog.close()
  phone().reset(catalog)
  changeTab(tab, true)
}

function changeTab(next, keep = false) {
  tab = next
  if (!keep) {
    page = 1
    filters = {}
    $("#search").value = ""
  }
  $$(".tabs button").forEach(b => {
    b.classList.toggle("active", b.dataset.tab === tab)
    b.setAttribute("aria-pressed", b.dataset.tab === tab)
  })
  $(".data").hidden = tab === "algorithm"
  $("#excel-tools").hidden = tab !== "foods"
  $("#upload").disabled = false
  $("#algorithm").hidden = tab !== "algorithm"
  if (tab === "algorithm") return renderAlgorithm()
  $("#search").placeholder = { foods:"搜索食物名称、口味或标签", options:"搜索选项或标签", rules:"搜索标签或口味" }[tab]
  $("#selectors").replaceChildren()
  const sets = tab === "foods" ? {category:"全部类别", taste:"全部口味"} : {dimension:"全部维度"}
  for (const [field, label] of Object.entries(sets)) {
    const box = document.createElement("label")
    box.className = "select"
    box.innerHTML = '<select aria-label="' + label + '"></select>' + icon("chevron-down")
    const select = box.firstChild
    select.add(new Option(label, ""))
    for (const entry of new Set(model[tab].map(row => row[field]))) select.add(new Option(entry, entry))
    select.value = filters[field] || ""
    if (!select.value) { delete filters[field]; select.value = "" }
    select.onchange = () => {
      filters[field] = select.value
      page = 1
      render()
    }
    $("#selectors").append(box)
  }
  render()
}

function columns(width) {
  const count = ["关联食物", "19%", r => r.foods.length + " 项"]
  if (tab === "options") return [
    ["维度","21%",r => esc(r.dimension)], ["选项文字","",r => esc(r.label)],
    ["匹配标签","32%",r => chips(r.tags)], ...(width >= 530 ? [count] : [])
  ]
  if (tab === "rules") return [
    ["维度","22%",r => esc(r.dimension)], ["标准标签","24%",r => esc(r.tag)],
    ["口味 / 倍率","", r => r.match ? r.match + " / " + r.miss :
      r.primary ? [r.primary,r.secondary].filter(Boolean).map(taste).join(" ") : "无"],
    ...(width >= 530 ? [count] : [])
  ]
  return [
    ["食物名称","16%", r => foodName(r.name)],
    ["口味","8.5%", r => taste(r.taste)],
    ["情绪标签","14%", r => chips(r.matchTags.emotion)],
    ...(width >= 700 ? [["睡眠标签","14%", r => chips(r.matchTags.sleep)]] : []),
    ...(width >= 540 ? [["场景标签","12%", r => chips(r.matchTags.scene)]] : []),
    ["减肥状态","12%", r => chips(r.matchTags.diet), "diet"],
    ["展示标签","", r => chips(r.flavorTags), "flavor"]
  ]
}

function render() {
  if (!catalog || tab === "algorithm") return
  const width = $(".table-box").clientWidth
  const height = parseFloat(getComputedStyle($(".data")).minHeight)
  const available = height - $(".filters").offsetHeight - $("footer").offsetHeight - 44
  const compact = tab === "foods" && width < 800
  $("table").classList.toggle("food-list", tab === "foods")
  $("table").classList.toggle("compact", compact)
  const rowHeight = tab === "foods" ? (compact ? 142 : 78) : (width < 700 ? 64 : 61)
  pageSize = Math.max(compact ? 4 : 5, Math.floor(available / rowHeight))
  $("table").style.setProperty("--row", Math.max(58, Math.floor(available / pageSize)) + "px")
  const search = $("#search").value.trim().toLowerCase()
  listed = model[tab].filter(row => row.search.toLowerCase().includes(search) &&
    Object.entries(filters).every(([key,value]) => !value || row[key] === value))
  const pages = Math.max(1, Math.ceil(listed.length / pageSize))
  page = Math.min(page, pages)
  const cols = columns(width)
  const start = (page - 1) * pageSize
  $("thead").innerHTML = "<tr>" + cols.map(([name,size]) => '<th style="width:' + size + '">' + name +
    '</th>').join("") + '<th style="width:' + (width < 540 ? 20 : 35) + 'px"></th></tr>'
  $("tbody").innerHTML = listed.slice(start,start + pageSize).map((r,i) =>
    '<tr tabindex="0" data-row="' + (start + i) + '">' +
    cols.map(([label,,cell,group], j) => {
      const caption = compact && j >= 2 ? '<span class="tag-label">' + label + '</span>' : ""
      return '<td class="' + (group || "") + '">' + caption + cell(r) + '</td>'
    }).join("") +
    '<td>' + icon("chevron-right") + '</td></tr>').join("")
  $("#empty").hidden = listed.length > 0
  $("#total").textContent = "共 " + listed.length + " 条"
  const button = (p, text, step = "") => '<button data-p="' + p + '" class="' +
    (step ? 'step' : p === page ? 'active' : '') + '" aria-label="' + (step || "第" + p + "页") + '"' +
    (p < 1 || p > pages ? " disabled" : "") + '>' + text + '</button>'
  let pagination = button(page-1, icon("chevron-left"), "上一页")
  const low = Math.max(2, Math.min(pages-3, page-1))
  let gap = false
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || (i >= low && i < low + 3) || pages <= 6) {
      pagination += button(i, i)
      gap = false
    } else if (!gap) {
      gap = true
      pagination += "<span>…</span>"
    }
  }
  $("#pager").innerHTML = pagination + button(page+1,icon("chevron-right"), "下一页")
  lucide.createIcons()
}

const line = (title,value) => '<div class="line"><span>' + esc(title) + '</span><div>' + value + '</div></div>'

function showDetail(row) {
  let html
  if (tab === "foods") {
    $("#detail-title").innerHTML = foodName(row.name)
    html = line("类别", kind(row)) + line("口味",taste(row.taste)) + "<h3>匹配标签</h3>" +
      catalog.groups.map(g => line(g.title, chips(row.matchTags[g.key]))).join("") +
      line("展示标签",chips(row.flavorTags)) + "<h3>基础文案</h3>" +
      row.baseCopy.map(text => "<p>" + esc(text) + "</p>").join("") +
      '<h3>鼓励文案</h3><p class="note">' + esc(row.encourageCopy) + '</p>'
  } else {
    $("#detail-title").textContent = row.label || row.tag
    html = line("维度",esc(row.dimension))
    if (row.label) html += line("匹配标签",chips(row.tags)) + line("排序",esc(row.order ?? "末尾"))
    if (row.primary || row.secondary) html += line("首选口味",taste(row.primary)) + line("次选口味",taste(row.secondary))
    if (row.match) html += line("命中倍率",row.match) + line("未命中倍率",row.miss)
    html += "<h3>关联食物（" + row.foods.length + "）</h3>" + chips(row.foods.map(f => f.name)) +
      '<button class="accent" id="try">' + icon("smartphone") + "在小程序中试选</button>"
  }
  $("#body").innerHTML = html
  if ($("#try")) $("#try").onclick = () => {
    dialog.close()
    switchPanel("preview")
    phone().selectOption(row.key, row.label || row.tag, tab === "rules")
  }
  lucide.createIcons()
  dialog.showModal()
  dialog.scrollTop = 0
}

function switchPanel(panel) {
  $("main").dataset.panel = panel
  $$(".mobile button").forEach(b => b.classList.toggle("active", b.dataset.panel === panel))
  if (panel === "library") render()
}

function zoom() {
  const on = $(".preview").classList.toggle("zoom")
  $("#expand").innerHTML = icon(on ? "minimize" : "maximize")
  $("#expand").title = on ? "缩小预览" : "放大预览"
  $("#expand").setAttribute("aria-label", $("#expand").title)
  lucide.createIcons()
}

window.pageChanged = (name, title) => {
  $("#back").hidden = name === "index"
  $("#page-title").textContent = title
  window.selectionChanged()
}
window.selectionChanged = () => {
  if (tab === "algorithm" && catalog) renderAlgorithm()
}

let busy = false
async function update(manual = false) {
  if (busy || importing) return
  busy = true
  if (manual) $("#sync").disabled = true
  try {
    const response = await fetch(manual ? "/api/sync" : "/api/state?since=" + revision,
      { method:manual ? "POST" : "GET", signal:AbortSignal.timeout(6000) })
    if (!response.ok) throw new Error()
    const state = await response.json()
    workbookVersion = state.version
    if (state.content && revision !== state.revision) {
      loadData(state.content)
      if (revision !== -1 && !manual) toast("已同步 Excel，预览已更新")
      revision = state.revision
    }
    const time = new Date(state.synced).toLocaleTimeString("zh-CN", {hour12:false})
    $("#status").textContent = state.error ? "同步失败" : "已同步 " + time
    $("#status").classList.toggle("bad", !!state.error)
    $("#error").hidden = !state.error
    $("#error").textContent = state.error ? state.error + "。已保留上次有效内容。" : ""
    if (manual && !state.error) toast("已同步 " + model.foods.length + " 项菜单、" + model.options.length + " 个选项")
  } catch (err) {
    console.error(err)
    $("#status").textContent = "连接中断"
    $("#status").classList.add("bad")
    $("#error").hidden = false
    $("#error").textContent = "暂时无法读取本地数据，正在重试。"
  } finally {
    busy = false
    $("#sync").disabled = false
  }
}

async function loadPublished() {
  try {
    const response = await fetch("./site.json", { cache: "no-cache" })
    if (!response.ok) throw new Error("无法载入菜单")
    const site = await response.json()
    loadData(site.content)
    $("#status").textContent = "在线版 " + site.version
    $("#share").disabled = false
    if (shareQuery) {
      const params = new URLSearchParams(shareQuery)
      if (!phone().restore(params)) {
        $("#error").hidden = false
        $("#error").textContent = "分享的选项已变更，当前显示默认选项。"
      } else if (params.get("version") !== site.version) {
        toast("已还原选项，目前使用新版菜单与算法")
      }
    }
    $("#share").onclick = async () => {
      const url = new URL(location.href)
      const params = phone().snapshot()
      params.set("version", site.version)
      url.hash = tab + "?" + params.toString()
      try {
        await navigator.clipboard.writeText(url.href)
        toast("已复制本次测试链接")
      } catch {
        window.prompt("本次测试链接", url.href)
      }
    }
  } catch (error) {
    console.error(error)
    $("#status").textContent = "加载失败"
    $("#status").classList.add("bad")
    $("#error").hidden = false
    $("#error").textContent = "无法载入在线预览，请刷新重试。"
  }
}

$("#excel").onclick = async () => {
  try {
    const response = await fetch("/api/open",{method:"POST"})
    const result = await response.json()
    toast(result.opened ? "已请求打开本地工作簿" : (result.path || "无法打开文件"))
  } catch { toast("无法连接本地预览") }
}
$("#sync").onclick = () => update(true)
setupExcel()
$("#back").onclick = () => phone().back()
$("#reset").onclick = () => { if (catalog) phone().reset(catalog) }
$("#expand").onclick = zoom
$("#search").oninput = () => { page = 1; render() }
$("#clear").onclick = () => changeTab(tab)
$("#close").onclick = () => dialog.close()
dialog.onclick = event => {
  if (event.target === dialog && !dialog.matches(":hover")) dialog.close()
}
$("tbody").onclick = event => {
  const row = event.target.closest("tr")
  if (row) showDetail(listed[row.dataset.row])
}
$("tbody").onkeydown = event => {
  if (["Enter"," "].includes(event.key)) { event.preventDefault();event.target.click() }
}
$("#pager").onclick = event => {
  const b = event.target.closest("button")
  if (b && !b.disabled) { page = Number(b.dataset.p);render() }
}
$$(".tabs button").forEach(b => { b.onclick = () => {
  if (!catalog) return
  history.replaceState(null, "", b.dataset.tab === "foods" ? location.pathname : "#" + b.dataset.tab)
  changeTab(b.dataset.tab)
} })
$$(".mobile button").forEach(b => { b.onclick = () => switchPanel(b.dataset.panel) })
function escapeZoom(e) {
  if (e.key === "Escape" && $(".zoom") && !dialog.open) zoom()
}
function clock() {
  $("#clock").textContent = new Date().toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",hour12:false})
}
clock()
setInterval(clock,30000)
lucide.createIcons()
if (tab !== "foods") switchPanel("library")
window.addEventListener("hashchange", () => location.reload())
window.addEventListener("resize", render)
window.addEventListener("keydown",escapeZoom)
screenFrame.onload = () => {
  screenFrame.contentWindow.addEventListener("keydown",escapeZoom)
  if (online) return loadPublished()
  update()
  setInterval(update,1700)
}
screenFrame.src = "./phone.html"

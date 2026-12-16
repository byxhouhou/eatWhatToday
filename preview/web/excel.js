// A menu-only upload changes the food rows, not the active options or tag rules.
function mergeMenu(template, rows, header) {
  const files = fflate.unzipSync(template)
  const xml = path => new DOMParser().parseFromString(fflate.strFromU8(files[path]), "application/xml")
  const save = (path, doc) => {
    files[path] = fflate.strToU8(new XMLSerializer().serializeToString(doc))
  }
  const nodes = (element, name) => Array.from(element.getElementsByTagNameNS("*", name))
  const sheet = nodes(xml("xl/workbook.xml"), "sheet").find(el => el.getAttribute("name") === "食物库")
  const id = Array.from(sheet.attributes).find(a => a.localName === "id").value
  const rel = nodes(xml("xl/_rels/workbook.xml.rels"), "Relationship").find(r => r.getAttribute("Id") === id)
  const path = new URL(rel.getAttribute("Target"), "https://example.invalid/xl/workbook.xml").pathname.slice(1)
  const doc = xml(path)
  const data = nodes(doc, "sheetData")[0]
  const oldRows = nodes(data, "row").filter(r => Number(r.getAttribute("r")) > 6)
  const styles = new Map(nodes(oldRows[0], "c").map(cell =>
    [cell.getAttribute("r").replace(/[0-9]+$/, ""), cell.getAttribute("s")]))
  const make = name => doc.createElementNS(data.namespaceURI, name)
  const columns = menuWorkbook.foodColumns.map(label => String.fromCharCode(65 + header.indexOf(label)))
  oldRows.forEach(row => row.remove())
  rows.forEach((values, index) => {
    const row = make("row")
    const number = index + 7
    row.setAttribute("r", number)
    values.map((value, i) => [columns[i], value]).sort(([a],[b]) => a.localeCompare(b)).forEach(([col,value]) => {
      const cell = make("c")
      cell.setAttribute("r", col + number)
      if (styles.get(col)) cell.setAttribute("s", styles.get(col))
      if (value != null) {
        cell.setAttribute("t", "inlineStr")
        const text = make("t")
        text.textContent = String(value)
        cell.appendChild(make("is")).appendChild(text)
      }
      row.appendChild(cell)
    })
    data.appendChild(row)
  })
  const resize = element => {
    if (element?.hasAttribute("ref")) {
      element.setAttribute("ref", element.getAttribute("ref").replace(/[0-9]+$/, rows.length + 6))
    }
  }
  resize(nodes(doc, "dimension")[0])
  resize(nodes(doc, "autoFilter")[0])
  save(path, doc)
  for (const file of Object.keys(files).filter(s => s.startsWith("xl/tables/") && s.endsWith(".xml"))) {
    const table = xml(file)
    if (table.documentElement.getAttribute("name") !== "Foods") continue
    resize(table.documentElement)
    resize(nodes(table, "autoFilter")[0])
    save(file, table)
  }
  return fflate.zipSync(files)
}

async function readSheets(bytes) {
  menuWorkbook.validateArchive(bytes, fflate)
  try {
    return await readXlsxFile(new Blob([bytes]))
  } catch {
    throw new Error("不能读取工作簿，请下载模板并使用未加密的 .xlsx 格式。")
  }
}

async function parseUpload(file) {
  if (!/\.xlsx$/i.test(file.name) || file.size > menuWorkbook.maxBytes) {
    throw new Error("请上传大小不超过 3 MB 的 .xlsx 文件。")
  }
  let bytes = new Uint8Array(await file.arrayBuffer())
  let sheets = await readSheets(bytes)
  const menuOnly = sheets.length === 1
  if (menuOnly) {
    const rows = menuWorkbook.normalizeFoodSheet(sheets[0])
    if (rows.length < 3) throw new Error("菜单至少需要三项食物或饮品。")
    const response = await fetch($("#download").href, { cache: "no-store" })
    if (!response.ok) throw new Error("未能获取当前模板，请刷新后重试")
    const template = new Uint8Array(await response.arrayBuffer())
    const base = await readSheets(template)
    const food = base.find(s => s.sheet === "食物库")
    if (!food) throw new Error("当前模板缺少食物库")
    bytes = mergeMenu(template, rows, food.data[5])
    sheets = await readSheets(bytes)
  }
  if (sheets.length !== 3) throw new Error("请使用单页菜单，或包含食物库、选项映射和标签规则的三页工作簿。")
  const content = menuWorkbook.parseSheets(sheets)
  if (menuOnly && JSON.stringify(content.groups) !== JSON.stringify(catalog.groups)) {
    throw new Error("当前规则已变化，请刷新页面后重新上传。")
  }
  return { bytes, content, menuOnly }
}

function describeImport(file, data) {
  const { content, menuOnly } = data
  const old = new Map(catalog.foods.map(f => [f.name, f]))
  const changes = { 新增: [], 修改: [], 移除: [] }
  for (const food of content.foods) {
    if (!old.has(food.name)) changes.新增.push(food.name)
    else if (JSON.stringify(old.get(food.name)) !== JSON.stringify(food)) changes.修改.push(food.name)
    old.delete(food.name)
  }
  changes.移除 = [...old.keys()]
  const summary = Object.entries(changes).map(([label, names]) =>
    names.length ? '<details><summary>' + label + ' ' + names.length + ' 项</summary><p>' +
      esc(names.join("、")) + '</p></details>' : "").join("")
  const changed = JSON.stringify(content.groups) !== JSON.stringify(catalog.groups)
  const note = online ? "仅在本页试用，刷新后恢复线上版。不会上传到 GitHub。" :
    "将备份并替换本地 Excel，同步到小程序。不会自动发布到 GitHub。"
  return '<strong>' + esc(file.name) + '</strong>食物库：' + catalog.foods.length + ' 项 → ' +
    content.foods.length + ' 项' + (summary || '<p>食物内容未变化</p>') +
    (menuOnly ? '<p>仅替换食物库，保留选项和规则。</p>' :
      '<p class="' + (changed ? "warn" : "") + '">选项映射和标签规则' +
      (changed ? "也有变化，将一并替换。" : "未变化。") + '</p>') +
    '<p>' + note + '</p>'
}

function setupExcel() {
  const dialog = $("#import-dialog")
  const input = $("#file")
  const confirm = $("#confirm-import")
  const info = $("#import-info")
  let staged, downloadUrl, published, attempt = 0
  const fail = message => {
    info.innerHTML = '<strong class="warn">未导入，原数据未变</strong><p>' + esc(message) + '</p>'
    confirm.hidden = true
  }
  $("#upload").onclick = () => input.click()
  $("#choose-again").onclick = () => { dialog.close(); input.click() }
  $("#cancel-import").onclick = () => dialog.close()
  $("#restore").onclick = () => {
    URL.revokeObjectURL(downloadUrl)
    downloadUrl = null
    $("#download").href = "./menu.xlsx"
    $("#draft").hidden = true
    $("#share").disabled = false
    $("#share").title = published.shareTitle
    $("#status").textContent = published.status
    $("#search").value = ""
    filters = {}
    page = 1
    loadData(published.content)
  }
  dialog.onclose = () => {
    if (dialog.open) return
    attempt++
    staged = null
  }
  input.onchange = async () => {
    const file = input.files[0]
    input.value = ""
    if (!file) return
    const id = ++attempt
    const expected = workbookVersion
    confirm.hidden = true
    info.textContent = "正在校验工作簿…"
    dialog.showModal()
    try {
      const data = await parseUpload(file)
      if (id !== attempt) return
      staged = { ...data, expected, name: file.name }
      info.innerHTML = describeImport(file, staged)
      confirm.textContent = online ? "在本页试用" : "确认导入"
      confirm.hidden = false
    } catch (error) {
      if (id === attempt) fail(error.message)
    }
  }
  dialog.oncancel = e => { if (importing) e.preventDefault() }
  confirm.onclick = async () => {
    if (!staged || importing) return
    importing = true
    const buttons = dialog.querySelectorAll("button")
    buttons.forEach(b => { b.disabled = true })
    try {
      let { content, bytes, expected, name } = staged
      if (online) {
        published ??= { content: catalog, status: $("#status").textContent, shareTitle: $("#share").title }
        if (downloadUrl) URL.revokeObjectURL(downloadUrl)
        downloadUrl = URL.createObjectURL(new Blob([bytes], { type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }))
        $("#download").href = downloadUrl
        $("#draft").hidden = false
        $("#draft span").textContent = "仅本页试用：" + name + "。刷新后恢复线上版。"
        $("#share").disabled = true
        $("#share").title = "试用数据不公开分享"
        $("#status").textContent = "本地试用"
      } else {
        const response = await fetch("./api/workbook", {
          method: "POST", headers: { "X-Menu-Version": expected || "" }, body: bytes
        })
        const state = await response.json()
        if (!response.ok) throw new Error(state.error)
        content = state.content
        revision = state.revision
        workbookVersion = state.version
      }
      dialog.close()
      $("#search").value = ""
      page = 1
      filters = {}
      loadData(content)
      if (!online) toast("已更新本地工作簿和小程序")
    } catch (error) {
      fail(error.message)
    } finally {
      importing = false
      buttons.forEach(b => { b.disabled = false })
    }
  }
}

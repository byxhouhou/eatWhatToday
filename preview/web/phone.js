// DOM adapter for the WXML subset used by these three pages.
const main = document.querySelector("main")
const stack = []
let mini

function mount(node, target, scope, expressions, inLoop = false) {
  const evaluate = value => value.replace(/\{\{(\d+)\}\}/g, (_, i) => expressions[i](scope))
  const read = value => expressions[value.slice(2, -2)](scope)
  if (node.nodeType === Node.TEXT_NODE) {
    target.append(evaluate(node.data))
    return
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return
  if (!inLoop && node.hasAttribute("wx:for")) {
    const item = node.getAttribute("wx:for-item") || "item"
    read(node.getAttribute("wx:for")).forEach((value, index) => {
      mount(node, target, { ...scope, [item]: value, index }, expressions, true)
    })
    return
  }
  if (node.hasAttribute("wx:if") && !read(node.getAttribute("wx:if"))) return
  if (node.hasAttribute("wx:else") && read(node.previousElementSibling.getAttribute("wx:if"))) return
  const el = document.createElement(node.localName)
  for (const { name, value } of node.attributes) {
    if (name === "bindtap") {
      const page = stack.at(-1).page
      el.addEventListener("click", event => page[value](event))
    } else if (!name.startsWith("wx:")) {
      el.setAttribute(name, evaluate(value))
    }
  }
  if (el.classList.contains("option")) {
    el.setAttribute("role", "radio")
    el.setAttribute("aria-checked", el.classList.contains("selected"))
    el.tabIndex = 0
    el.onkeydown = e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        el.click()
      }
    }
  }
  for (const child of node.childNodes) mount(child, el, scope, expressions)
  target.append(el)
}

function render() {
  const { page, view, name, scroll } = stack.at(-1)
  document.querySelector("#styles").textContent = view.css
  const template = document.createElement("template")
  template.innerHTML = view.html
  main.replaceChildren()
  for (const child of template.content.childNodes) mount(child, main, page.data, view.expressions)
  main.firstElementChild.scrollTop = scroll
  parent.pageChanged(name, view.title)
}

function setData(changes) {
  const page = stack.at(-1).page
  for (const [path, value] of Object.entries(changes)) {
    const [field, key] = path.split(".")
    if (key) page.data[field][key] = value
    else page.data[field] = value
  }
  if (page.loading) return
  if ("rollingText" in changes) {
    main.querySelector(".draw-subtitle").textContent = page.data.rollingText
  } else if (Object.keys(changes)[0].includes(".")) {
    for (const el of main.querySelectorAll(".option")) {
      const { key, value } = el.dataset
      const selected = (page.data.selections?.[key] ?? page.data.selectedTags?.[key]?.[0]) === value
      el.classList.toggle("selected", selected)
      el.setAttribute("aria-checked", selected)
    }
    parent.selectionChanged()
  } else render()
}

function openPage(name, options = {}) {
  if (stack.length) stack.at(-1).scroll = main.firstElementChild.scrollTop
  const { page: model, view } = mini.pages[name]
  const page = { ...model, data: structuredClone(model.data), setData, loading: true }
  stack.push({ name, page, view, scroll: 0 })
  page.onLoad?.(options)
  page.loading = false
  render()
}

function back() {
  if (stack.length > 1) stack.pop().page.onUnload?.()
  render()
}

function reset(content) {
  while (stack.length) stack.pop().page.onUnload?.()
  mini = createMini(content, {
    navigateTo({ url }) {
      const next = new URL(url, location.origin)
      const params = {}
      for (const [key, value] of next.searchParams) params[key] = encodeURIComponent(value)
      openPage(next.pathname.split("/").pop(), params)
    },
    navigateBack: back
  })
  openPage("index")
}

function selectOption(key, value, test) {
  while (stack.at(-1).name === "result" || (!test && stack.at(-1).name === "test")) back()
  if (test && stack.at(-1).name !== "test") openPage("test")
  const item = [...main.querySelectorAll(".option")].find(el =>
    el.dataset.key === key && el.dataset.value === value)
  if (item) {
    item.click()
    const scroller = main.firstElementChild
    scroller.scrollTo({ top: item.offsetTop - scroller.clientHeight / 3, behavior: "smooth" })
  }
}

function activeForm() {
  return stack.at(-1).name === "result" ? stack.at(-2) : stack.at(-1)
}

function snapshot() {
  const { name, page } = activeForm()
  const params = new URLSearchParams({ mode: name })
  for (const [key, value] of Object.entries(page.data.selectedTags || page.data.selections)) {
    params.set(key, Array.isArray(value) ? value[0] : value)
  }
  if (stack.at(-1).name === "result") params.set("draw", "1")
  return params
}

function restore(params) {
  const mode = params.get("mode")
  if (!["index", "test"].includes(mode)) return false
  const { optionGroups, tagGroups } = mini.pages[mode].page.data
  const groups = optionGroups || tagGroups
  if (!groups.every(g => g.options.includes(params.get(g.key)))) return false
  if (mode === "test") openPage("test")
  const { page } = activeForm()
  const values = page.data.selectedTags || page.data.selections
  for (const g of groups) {
    const value = params.get(g.key)
    values[g.key] = mode === "test" ? [value] : value
  }
  render()
  if (params.get("draw") === "1") page.goResult()
  return true
}

window.preview = { reset, back, selectOption, snapshot, restore, explain: () => mini.explain(activeForm().page.data) }

const { groups } = require("./content")

const tagDictionary = {}
groups.forEach(({ key, options }) => {
  const labels = Object.create(null)
  options.forEach(({ label, tags }) => { labels[label] = tags })
  tagDictionary[key] = labels
})

// Excel determines display order, including numeric labels such as "6".
function getGroups(test = false) {
  return groups.map(({ key, title, options, rules }) => ({
    key,
    title: test ? title + " tag" : title,
    options: test ? rules.map(r => r.tag) : options.map(o => o.label)
  }))
}

function getOptions() {
  return getGroups().reduce((result, group) => {
    result[group.key] = group.options
    return result
  }, {})
}

const exampleTags = { emotion: "烦躁", sleep: "小熬夜", wallet: "省钱", scene: "加班", diet: "明天开始" }

function getDefaults(test = false) {
  const result = {}
  getGroups(test).forEach(({ key, options }) => {
    const tag = exampleTags[key]
    result[key] = test ? [options.includes(tag) ? tag : options[0]] : options[0]
  })
  return result
}

function mapSelectionsToTags(selections) {
  const result = {}
  groups.forEach(({ key }) => {
    result[key] = tagDictionary[key][selections[key]] || []
  })
  return result
}

function getRules(key) {
  const result = Object.create(null)
  groups.find(group => group.key === key).rules.forEach(({ tag, ...rule }) => {
    result[tag] = rule
  })
  return result
}

module.exports = { tagDictionary, getOptions, getGroups, getDefaults, getRules, mapSelectionsToTags }

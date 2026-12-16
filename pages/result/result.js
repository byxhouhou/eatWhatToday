const { recommend, recommendByTags } = require("../../utils/recommendEngine")
const { buildCopy } = require("../../utils/copyBuilder")

const { getDefaults } = require("../../utils/tagDictionary")

Page({
  data: {
    revealed: false,
    rollingText: "正在洗牌",
    mainFood: {},
    copy: {},
    alternatives: []
  },

  onLoad(options) {
    const recommendation = options.tags
      ? recommendByTags(this.parseTags(options.tags), {})
      : recommend(this.parseSelections(options.selections))

    this.setData({
      mainFood: recommendation.main.food,
      copy: buildCopy(recommendation),
      alternatives: recommendation.alternatives.map((item) => item.food)
    })

    this.startDrawAnimation()
  },

  onUnload() {
    clearInterval(this.rollTimer)
    clearTimeout(this.revealTimer)
  },

  startDrawAnimation() {
    const rollingTexts = ["正在洗牌", "正在匹配口味", "正在计算状态", "正在揭晓"]
    let index = 0

    this.rollTimer = setInterval(() => {
      index = (index + 1) % rollingTexts.length
      this.setData({
        rollingText: rollingTexts[index]
      })
    }, 260)

    this.revealTimer = setTimeout(() => {
      clearInterval(this.rollTimer)
      this.setData({
        revealed: true
      })
    }, 1500)
  },

  parseSelections(rawSelections) {
    if (!rawSelections) {
      return getDefaults()
    }

    try {
      return JSON.parse(decodeURIComponent(rawSelections))
    } catch (error) {
      console.warn("选择结果解析失败", error)
      return getDefaults()
    }
  },

  parseTags(rawTags) {
    try {
      return JSON.parse(decodeURIComponent(rawTags))
    } catch (error) {
      console.warn("测试 tags 解析失败", error)
      return getDefaults(true)
    }
  },

  goBack() {
    wx.navigateBack()
  }
})

const { getGroups, getDefaults } = require("../../utils/tagDictionary")

Page({
  data: {
    optionGroups: getGroups(),
    selections: getDefaults()
  },

  onOptionTap(event) {
    const { key, value } = event.currentTarget.dataset

    this.setData({
      [`selections.${key}`]: value
    })
  },

  goResult() {
    const payload = encodeURIComponent(JSON.stringify(this.data.selections))

    wx.navigateTo({
      url: `/pages/result/result?selections=${payload}`
    })
  },

  goTest() {
    wx.navigateTo({
      url: "/pages/test/test"
    })
  }
})

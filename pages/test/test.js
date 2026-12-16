const { getGroups, getDefaults } = require("../../utils/tagDictionary")

Page({
  data: {
    tagGroups: getGroups(true),
    selectedTags: getDefaults(true)
  },

  onTagTap(event) {
    const { key, value } = event.currentTarget.dataset

    this.setData({
      [`selectedTags.${key}`]: [value]
    })
  },

  goResult() {
    const payload = encodeURIComponent(JSON.stringify(this.data.selectedTags))

    wx.navigateTo({
      url: `/pages/result/result?tags=${payload}`
    })
  }
})

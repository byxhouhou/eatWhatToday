function flattenUserTags(userTags) {
  return Object.keys(userTags).reduce((result, dimension) => {
    return result.concat(userTags[dimension] || [])
  }, [])
}

const stateCopyRules = [
  {
    tags: ["严重熬夜", "恢复模式"],
    copy: "今天的目标不是赢，是先恢复。"
  },
  {
    tags: ["省钱"],
    copy: "预算要守住，但这一顿也不能太委屈。"
  },
  {
    tags: ["减脂", "认真减脂"],
    copy: "控制饮食不是惩罚自己，是让身体更轻一点。"
  },
  {
    tags: ["烦躁", "生气"],
    copy: "先用一顿饭把火气按下来。"
  }
]

function buildStateCopy(userTags) {
  const tags = flattenUserTags(userTags)
  const matchedRule = stateCopyRules.find((rule) => {
    return rule.tags.some((tag) => tags.indexOf(tag) !== -1)
  })

  return matchedRule ? matchedRule.copy : "今天先把饭吃好，其他事情再处理。"
}

function buildReason(main) {
  const tags = flattenUserTags(main.matchedTags)
  const parts = []
  if (tags.length) {
    parts.push(`匹配到「${tags.join("、")}」。`)
  }
  if (main.tasteScore > 0) {
    parts.push(`「${main.food.taste}」符合你的口味偏好。`)
  }
  return parts.join("") || "可以从这项试起。"
}

function pickRandomCopy(copies) {
  if (Array.isArray(copies)) {
    return copies[Math.floor(Math.random() * copies.length)] || ""
  }

  return copies || ""
}

function buildCopy(recommendation) {
  const food = recommendation.main.food
  const stateCopy = buildStateCopy(recommendation.userTags)

  return {
    title: `今天适合：${food.name}`,
    reason: buildReason(recommendation.main),
    copy: `${pickRandomCopy(food.baseCopy)}${food.encourageCopy}${stateCopy}`,
    flavorTags: food.flavorTags
  }
}

module.exports = {
  buildCopy
}

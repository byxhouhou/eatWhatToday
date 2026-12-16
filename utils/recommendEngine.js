const foodDB = require("./foodDB")
const { mapSelectionsToTags, getRules } = require("./tagDictionary")
const tasteMap = require("./tasteMap")

const SCORE_DIMENSIONS = ["emotion", "sleep", "scene"]
const MATCH_DIMENSIONS = ["emotion", "sleep", "scene", "wallet", "diet"]
const WEIGHTS = {
  emotion: 15,
  sleep: 10,
  scene: 10,
  sceneFallback: 7,
  tastePrimary: 15,
  tasteSecondary: 8
}

const SCENE_FALLBACKS = { 加班: "工作日" }
const MAIN_PREFERENCE_RATIO = 0.8
const ALTERNATIVE_TASTE_RATIO = 0.8
const ALTERNATIVE_COUNT = 2

const BUDGET_MULTIPLIERS = getRules("wallet")
const SELF_CONTROL_MULTIPLIERS = getRules("diet")

function countMatchedTags(userTags, foodTags) {
  return userTags.filter((tag) => foodTags.indexOf(tag) !== -1)
}

function scoreScene(matchedSceneTags, userSceneTags) {
  const fallbackTags = userSceneTags.map((tag) => SCENE_FALLBACKS[tag])
  if (matchedSceneTags.some((tag) => !fallbackTags.includes(tag))) {
    return WEIGHTS.scene
  }
  return matchedSceneTags.length ? WEIGHTS.sceneFallback : 0
}

function scoreFood(food, userTags) {
  const matchedTags = {}
  MATCH_DIMENSIONS.forEach((dimension) => {
    const matches = countMatchedTags(userTags[dimension] || [], food.matchTags[dimension] || [])
    matchedTags[dimension] = matches
  })

  const sceneScore = scoreScene(matchedTags.scene, userTags.scene || [])
  const matchTagScore = SCORE_DIMENSIONS.reduce((score, dimension) => {
    const points = dimension === "scene"
      ? sceneScore
      : (matchedTags[dimension].length ? WEIGHTS[dimension] : 0)
    return score + points
  }, 0)
  const tasteScore = scoreTaste(food, userTags.emotion || [])
  const baseScore = matchTagScore + tasteScore
  const budgetMultiplier = scoreMultiplier(
    userTags.wallet || [],
    food.matchTags.wallet || [],
    BUDGET_MULTIPLIERS
  )
  const selfControlMultiplier = scoreMultiplier(
    userTags.diet || [],
    food.matchTags.diet || [],
    SELF_CONTROL_MULTIPLIERS
  )

  return {
    food,
    score: Math.round(baseScore * budgetMultiplier * selfControlMultiplier * 100) / 100,
    matchedTags,
    matchTagScore,
    sceneScore,
    tasteScore,
    baseScore,
    budgetMultiplier,
    selfControlMultiplier
  }
}

function scoreMultiplier(userTags, foodTags, rules) {
  if (!userTags.length) {
    return 1
  }

  const multipliers = userTags.map((tag) => {
    const rule = rules[tag]

    if (!rule) {
      return 1
    }

    return foodTags.indexOf(tag) !== -1 ? rule.match : rule.miss
  })

  return Math.min.apply(null, multipliers)
}

function scoreTaste(food, emotionTags) {
  return emotionTags.reduce((score, emotion) => {
    const rule = tasteMap[emotion]

    if (!rule) {
      return score
    }

    if (food.taste === rule.primary) {
      return Math.max(score, WEIGHTS.tastePrimary)
    }

    if (food.taste === rule.secondary) {
      return Math.max(score, WEIGHTS.tasteSecondary)
    }

    return score
  }, 0)
}

function flattenMatchedTags(matchedTags) {
  return MATCH_DIMENSIONS.reduce((result, dimension) => {
    return result.concat(matchedTags[dimension] || [])
  }, [])
}

function recommend(selections) {
  const userTags = mapSelectionsToTags(selections)
  return recommendByTags(userTags, selections)
}

function hashKey(key) {
  let hash = 2166136261
  for (let index = 0; index < key.length; index += 1) {
    hash = Math.imul(hash ^ key.charCodeAt(index), 16777619)
  }
  return hash >>> 0
}

function preferMatches(candidates, matches) {
  const preferred = candidates.filter(matches)
  return preferred.length ? preferred : candidates
}

function selectMain(pool, userTags, trace) {
  const minimumScore = pool[0].score * MAIN_PREFERENCE_RATIO
  let candidates = pool.filter((entry) => entry.score >= minimumScore)
  if (trace) {
    trace.pool = pool
    trace.minimumScore = minimumScore
    trace.shortlist = candidates
  }
  function prefer(label, matches) {
    const next = preferMatches(candidates, matches)
    if (trace) trace.steps.push({
      label, applied: next !== candidates, remaining: next.length,
      changedLeader: next[0] !== candidates[0]
    })
    candidates = next
  }
  if ((userTags.wallet || []).includes("省钱")) {
    prefer("省钱", (entry) => entry.matchedTags.wallet.includes("省钱"))
  }
  if ((userTags.diet || []).includes("认真减脂")) {
    prefer("认真减脂", (entry) => entry.matchedTags.diet.includes("认真减脂"))
  }
  prefer("直接命中场景", (entry) => entry.sceneScore === WEIGHTS.scene)
  prefer("命中场景", (entry) => entry.sceneScore > 0)
  return candidates[0]
}

function selectAlternatives(pool, main, preferredPool, trace) {
  const seenTastes = new Set([main.food.taste])
  const remaining = pool.filter((entry) => entry !== main)
  const alternatives = []

  while (alternatives.length < ALTERNATIVE_COUNT && remaining.length) {
    const candidates = preferMatches(remaining, (entry) => preferredPool.has(entry))
    const minimumScore = candidates[0].score * ALTERNATIVE_TASTE_RATIO
    const differentTaste = candidates.find((entry) =>
      entry.score >= minimumScore && !seenTastes.has(entry.food.taste))
    const chosen = differentTaste || candidates[0]
    if (trace) trace.rounds.push({
      minimumScore, differentTaste: !!differentTaste, dietFirst: candidates !== remaining
    })
    remaining.splice(remaining.indexOf(chosen), 1)
    alternatives.push(chosen)
    seenTastes.add(chosen.food.taste)
  }

  return alternatives
}

function recommendByTags(userTags, selections, trace) {
  const profile = JSON.stringify(MATCH_DIMENSIONS.map((dimension) =>
    (userTags[dimension] || []).slice().sort()))
  const ties = new Map(foodDB.map((food) => [food.name, hashKey(`${profile}:${food.name}`)]))
  const rankedFoods = foodDB.map((food) => scoreFood(food, userTags)).sort((a, b) =>
    b.score - a.score
    || b.sceneScore - a.sceneScore
    || b.matchTagScore - a.matchTagScore
    || ties.get(a.food.name) - ties.get(b.food.name)
    || a.food.name.localeCompare(b.food.name))

  const mainFoods = rankedFoods.filter((entry) => entry.food.kind !== "activity")
  const strictDietFoods = (userTags.diet || []).includes("认真减脂")
    ? mainFoods.filter(({ food }) =>
      food.kind !== "drink" && food.matchTags.diet.some((tag) => tag === "认真减脂" || tag === "减脂"))
    : []
  const main = selectMain(strictDietFoods.length ? strictDietFoods : mainFoods, userTags, trace)
  const alternativePool = rankedFoods.filter((entry) =>
    entry.food.kind !== "activity" || entry.matchedTags.emotion.length)
  const alternatives = selectAlternatives(alternativePool, main, new Set(strictDietFoods), trace)
  if (trace) {
    trace.ranking = rankedFoods
    trace.strictDiet = strictDietFoods.length > 0
  }

  return {
    selections,
    userTags,
    main,
    alternatives,
    rankedFoods: [main, ...alternatives],
    matchedTagList: flattenMatchedTags(main.matchedTags)
  }
}

// The workbench inspects the actual decision path without reimplementing the ranking.
function explain({ selections, selectedTags }) {
  const trace = { steps: [], rounds: [] }
  const result = recommendByTags(selectedTags || mapSelectionsToTags(selections), selections, trace)
  return {
    result, trace, weights: WEIGHTS,
    mainRatio: MAIN_PREFERENCE_RATIO, alternativeRatio: ALTERNATIVE_TASTE_RATIO
  }
}

module.exports = {
  explain,
  WEIGHTS,
  BUDGET_MULTIPLIERS,
  SELF_CONTROL_MULTIPLIERS,
  recommend,
  recommendByTags,
  scoreFood,
  scoreTaste,
  scoreMultiplier
}

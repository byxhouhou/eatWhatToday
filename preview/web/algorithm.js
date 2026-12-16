function renderAlgorithm() {
  const root = $("#algorithm")
  const { result, trace, weights, mainRatio, alternativeRatio } = phone().explain()
  const { main, userTags } = result
  const { ranking, pool, shortlist, steps, rounds } = trace
  const percent = n => Math.round(n * 100) + "%"
  const threshold = n => Number(n.toFixed(4))
  const rank = entry => ranking.indexOf(entry) + 1
  const decidingStep = steps.filter(step => step.changedLeader).at(-1)
  const mainReason = decidingStep ? "优先：" + decidingStep.label :
    (trace.strictDiet ? "减脂候选中排名第一" : "主推候选中排名第一")
  const opened = new Set([...root.querySelectorAll("details[open]")].map(d => d.id))
  const current = catalog.groups.map(g => '<span><small>' + esc(g.title) + '</small>' +
    esc(userTags[g.key].join("、")) + '</span>').join("")
  const row = (entry, i) => {
    const round = rounds[i - 1]
    const reason = !round ? mainReason :
      (round.dietFirst ? "减脂优先，" : "") + (round.differentTaste ? "新增口味" : "按分数递补") +
      "，门槛 " + threshold(round.minimumScore)
    return '<button class="pick" data-rank="' + rank(entry) + '">' +
      '<span class="role">' + (i === 0 ? "主推" : "备选 " + i) + '</span>' + foodName(entry.food.name) +
      '<span class="why">' + reason + '</span><span class="rank">总榜第 ' + rank(entry) +
      '</span><strong>' + entry.score.toFixed(2) + '</strong></button>'
  }
  const options = ranking.map((entry,i) => '<option value="' + (i+1) + '">' + (i+1) + ". " +
    esc(entry.food.name) + '</option>').join("")
  const path = steps.map(s => '<li>' + esc(s.label) + '：' +
    (s.applied ? "剩 " + s.remaining + " 项" : "无匹配，保留原名单") +
    (s.changedLeader ? "，首位发生变化" : "") + '</li>').join("")
  const rules = catalog.groups.filter(g => ["wallet","diet"].includes(g.key)).map(g =>
    '<div><h4>' + esc(g.title) + '（命中 / 未命中）</h4>' +
    g.rules.map(r => '<p>' + esc(r.tag) + '：' + r.match + ' / ' + r.miss + '</p>').join("") + '</div>'
  ).join("")
  root.innerHTML = `
    <div class="formula">
      <h2>最终分 =（情绪 + 睡眠 + 场景 + 口味）× 钱包倍率 × 减肥倍率</h2>
      <p>每个维度最多计一次，最终分四舍五入到两位小数。主推还要经过候选筛选。</p>
    </div>
    <div class="profile">${current}</div>
    <div class="picks">${result.rankedFoods.map(row).join("")}</div>
    <div class="score-area">
      <div class="score-head"><h3>得分拆解</h3>
        <label class="select"><select aria-label="查看食物得分">${options}</select>${icon("chevron-down")}</label>
      </div>
      <div id="breakdown" aria-live="polite"></div>
    </div>
    <details id="pool-info">
      <summary>主推筛选 <span>${pool.length} 项中，${shortlist.length} 项达到 ${percent(mainRatio)} 门槛</span></summary>
      <p>${trace.strictDiet ? "仅考虑有「减脂」或「认真减脂」标签的食物，不含饮品。" : "先排除活动，再对食物和饮品排序。"}
      最高分 ${pool[0].score.toFixed(2)} × ${percent(mainRatio)} = ${threshold(trace.minimumScore)}，达到门槛的候选按顺序筛选：</p>
      <ol>${path}</ol><p>剩余候选按原排名取第一项：${esc(main.food.name)}。</p>
    </details>
    <details id="weights">
      <summary>权重与倍率 <span>基础分最高 ${weights.emotion + weights.sleep + weights.scene + weights.tastePrimary} 分</span></summary>
      <p>情绪 ${weights.emotion} 分，睡眠 ${weights.sleep} 分，场景 ${weights.scene} 分。选择「加班」但只匹配「工作日」时，场景记 ${weights.sceneFallback} 分。</p>
      <p>口味独立于情绪标签。按情绪偏好，首选加 ${weights.tastePrimary} 分，次选加 ${weights.tasteSecondary} 分。多种情绪只取最高口味分。</p>
      <div class="multipliers">${rules}</div>
      <p>钱包和减肥各取本维度最小倍率，不连乘。没有对应规则时按 1 计算。</p>
    </details>
    <details id="policy">
      <summary>排序、备选与文案</summary>
      <p>总榜按最终分、场景分、情绪睡眠场景合计分依次降序。仍同分时，用标签组合和名称生成固定顺序，最后按名称排。</p>
      <p>主推不含活动。「认真减脂」优先限定在减脂食物中，没有合适食物时才放宽。达到候选最高分 ${percent(mainRatio)} 后，依次优先省钱、认真减脂、直接命中场景、任意场景命中。前两项仅在用户选择时生效，无匹配则跳过该步。</p>
      <p>去掉主推，活动须命中情绪才可备选。逐轮优先剩余的减脂候选，在本轮最高分的 ${percent(alternativeRatio)} 以上（含）优先选择未出现的口味，否则取本轮第一名。</p>
      <p>推荐理由来自主推实际命中的标签与口味。随机抽一句基础文案，再加鼓励文案和状态短句。展示标签不计分，抽卡不改变排名。</p>
    </details>`
  for (const detail of root.querySelectorAll("details")) detail.open = opened.has(detail.id)
  const select = root.querySelector("select")
  const picks = root.querySelectorAll(".pick")
  function inspect(n) {
    const entry = ranking[n - 1]
    const { matchedTags: hits, food } = entry
    const factors = [
      ["情绪", hits.emotion.length ? weights.emotion : 0, hits.emotion],
      ["睡眠", hits.sleep.length ? weights.sleep : 0, hits.sleep],
      ["场景", entry.sceneScore, hits.scene],
      ["口味", entry.tasteScore, [food.taste]],
      ["钱包", "×" + entry.budgetMultiplier, hits.wallet],
      ["减肥", "×" + entry.selfControlMultiplier, hits.diet]
    ]
    let status = "达到主推门槛"
    if (entry === main) status = "主推"
    else if (food.kind === "activity") status = hits.emotion.length ? "活动仅可备选" : "活动未命中情绪"
    else if (!pool.includes(entry)) status = "不在减脂候选中"
    else if (!shortlist.includes(entry)) status = "低于主推门槛"
    select.value = String(n)
    for (const pick of picks) pick.setAttribute("aria-pressed", pick.dataset.rank === select.value)
    $("#breakdown").innerHTML = '<div class="factors">' + factors.map(([label,value,tags]) =>
      '<div><small>' + label + '</small><strong>' + value + '</strong><small>' +
      (tags.length ? esc(tags.join("、")) : "未命中") + '</small></div>').join("") +
      '</div><div class="equation"><b>' + entry.baseScore + ' × ' + entry.budgetMultiplier + ' × ' +
      entry.selfControlMultiplier + ' = ' + entry.score.toFixed(2) + ' 分</b><span>' + status + '</span></div>'
  }
  select.onchange = () => inspect(Number(select.value))
  for (const pick of picks) pick.onclick = () => inspect(Number(pick.dataset.rank))
  inspect(rank(main))
  lucide.createIcons()
}

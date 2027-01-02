import {markProtocolScriptLeaves} from "./reader-protocol-editions.mjs";
const headings = [
  ["Design freeze", "设计冻结", "Frozen · 2026-08-27", "已冻结 · 2026-08-27", "Question, domain, controls, sampling principles, family rules, blind annotation, statistics and decision rules are immutable.", "问题、语义范围、对照、抽样原则、词族规则、盲标、统计和裁决规则均不可改动。"],
  ["Implementation freeze", "实施冻结", "Frozen · 2026-08-28", "已冻结 · 2026-08-28", "Source, preprocessing, exact power, Family Assignment and Sampling Manifests validate and are checksummed.", "来源、预处理、精确功效、词族分配和抽样清单均通过验证并已计算校验和。"],
  ["Blind annotation", "盲标", "Frozen · 360", "已冻结 · 360", "Exploratory machine-based blind annotation recorded 357/360 agreements and three adjudications.", "探索性机器盲标记录了 357／360 项一致及三项裁决。"],
  ["Primary result", "主结果", "Inconclusive", "不确定", "W 7/120 vs controls 9/240, RR = 1.556, Fisher p = 0.4185.", "W 组 7／120，对照组 9／240，RR = 1.556，Fisher p = 0.4185。"],
];
const targets = [
  ["A · Water", "A · 水", "Water, bodies of water, or the presence and state of water.", "水、水体，以及水的存在或状态。"],
  ["B · Wetness and contact", "B · 湿润与接触", "Wetness, soaking, washing, or direct water or liquid contact states and processes.", "湿润、浸泡、冲洗，以及直接与水或液体接触的状态和过程。"],
  ["C · Wave and flow", "C · 波动与流动", "Wave, flow, oscillation or undulating movement encoded by the lexical sense.", "词义直接编码的波动、流动、振荡或起伏运动。"],
];
const decisions = [
  ["Primary test", "主要检验", "Two-sided Fisher exact", "双侧 Fisher 精确检验", "Family-level analysis, α = .05. Report RR, RD and 95% intervals.", "词族层分析，α = .05。报告风险比、风险差和 95% 区间。"],
  ["Meaningful enrichment", "有意义的富集", "SESOI RR = 2.0", "最小有意义效应 RR = 2.0", "The planning reference RR = 3.0 is a planning input only.", "RR = 3.0 仅为规划参考值，不是成功阈值。"],
  ["Supported", "支持", "RR &gt; 1, CI excludes 1, p &lt; .05", "RR &gt; 1，置信区间不含 1，p &lt; .05", "All required conditions must hold.", "必须同时符合全部条件。"],
  ["Other outcomes", "其他结果", "Inconclusive / Not Supported / Invalid", "不确定／不支持／无效", "Every outcome remains publicly reportable.", "所有结果均可公开报告。"],
];
const render = t => `
<header class="hero">
<p class="eyebrow">UNI-EXP-002 · ${t("Unilanguage experimental research", "Unilanguage 实验研究 · 简体中文阅读版")}</p>
<h1>${t("W → WATER / WETNESS / WAVE-FLOW", "W → 水／湿润／波动与流动")}</h1>
<p>${t("Does W predict a semantic concentration across independent lexical families?", "W 是否在独立词汇家族层面预测语义集中？")}</p>
<p>${t("Design, implementation and annotation frozen at v1.0. Result frozen · Inconclusive.", "设计、实施和标注已冻结于 v1.0。结果已冻结 · 不确定。")}</p>
</header>
<section class="section"><h2>${t("Result Freeze v1.0 is complete", "结果已冻结于 v1.0")}</h2>
<dl>${headings.map(([en, zh, value, valueZh, text, textZh]) =>
  "<dt>" + t(en, zh) + "</dt><dd><strong>" + t(value, valueZh) + "</strong> · " + t(text, textZh) + "</dd>").join("")}</dl>
<p>${t("The design, implementation, machine blind annotation and result have separate freezes. Secondary analyses cannot override the inconclusive primary result.",
"设计、实施、机器盲标和结果已分别冻结。次要分析不得覆盖「不确定」这一主结论。")}</p></section>
<section class="section"><h2>${t("Research question: Family-level enrichment", "研究问题：词族层面的富集检验")}</h2>
<p class="formula">${t("P(Direct Target | W families) &gt; P(Direct Target | pooled controls)", "P(直接命中目标｜W 组词族) &gt; P(直接命中目标｜合并对照组)")}</p>
<p>${t("The experiment tests a distributional tendency in modern English. Whether W itself means water, its shape came from a wave, or the relevant words share an ancient source falls outside the test.",
"本实验检验现代英语词汇的统计分布倾向。W 本身是否表示水、字形是否来自水波、相关词是否具有共同远古来源，均不在检验范围内。")}</p></section>
<section class="section"><h2>${t("Primary semantic endpoint: Direct lexical meaning", "主要语义终点：词义直接命中")}</h2>
${targets.map(([en, zh, text, textZh]) => "<h3>" + t(en,zh) + "</h3><p>" + t(text,textZh) + "</p>").join("")}
<p class="boundary">${t("Primary codes: 1 = Direct Target, 2 = Associated or Borderline, 0 = Not Target, U = Unclear. The primary endpoint counts only code 1. Habitat, use, cultural association and simply being a liquid do not qualify.",
"主要编码：1＝直接命中目标，2＝相关或边界，0＝不命中，U＝不清楚。主要终点只计入编码 1。栖息地、用途、文化联想和仅属于液体均不符合条件。")}</p></section>
<section class="section"><h2>${t("Sampling and independence: At most one vote per family", "抽样与独立性：每个词族最多一票")}</h2>
<p>${t("Frozen target: local frozen SUBTLEX-US, 120 W families, 240 pooled control families, three frequency strata, master seed 20260827002.",
"冻结目标：本地冻结的 SUBTLEX-US、120 个 W 组词族、240 个合并对照词族、三个词频层，主随机种子为 20260827002。")}</p>
<p>${t("Collapse transparent derivatives and compounds inheriting the same target meaning. Count each documented near-level stem family once. Speculative deep historical relations do not require merging.",
"合并继承同一目标词义的透明派生词和复合词。有明确依据的近层词干家族只计一次，推测性的深历史关系不强制合并。")}</p></section>
<section class="section"><h2>${t("Hypothesis-blind independent annotation", "假说盲态独立标注")}</h2>
<p>${t("Before aggregate results, two annotators independently code standardized conventional senses in different randomized orders. They cannot see the hypothesis, groups, frequency strata, family contribution, aggregate counts or each other’s judgments. Preserve disagreements for a third hypothesis-blind adjudicator applying the same frozen rules.",
"在得出汇总结果之前，两名标注者按不同随机顺序独立编码标准化常规义项。他们看不到假说、组别、词频层、词族统计贡献、汇总计数或对方的判断。保留分歧并由第三名不了解假说的裁决者依据同一套冻结规则处理。")}</p>
<p class="boundary">${t("The judgments are independent and hypothesis-blind. Annotators can see the lemmas, so the procedure does not qualify as fully double-blind.",
"判断相互独立，并对假说设盲。标注者可以看到词元，因此该过程不属于完全双盲。")}</p></section>
<section class="section"><h2>${t("Primary decision: One test, four possible outcomes", "主要裁决：一项检验、四种可能结果")}</h2>
<dl>${decisions.map(([en,zh,value,valueZh,desc,descZh]) =>
  "<dt>" + t(en,zh) + "</dt><dd><strong>" + t(value,valueZh) + "</strong> · " + t(desc,descZh) + "</dd>").join("")}</dl></section>
<section class="section"><h2>${t("Read the immutable preregistration record", "阅读不可改写的预注册记录")}</h2>
<p>${t("Design v1.0 · Frozen August 27, 2026 · UNI-EXP-002", "设计 v1.0 · 2026 年 8 月 27 日冻结 · UNI-EXP-002")}</p>
<p>${t("The bilingual record separates design decisions from implementation artifacts. It preserves the No Rescue Rule and the rule to publish negative results.",
"双语记录将设计决定与实施材料分开，保留禁止事后挽救规则及公开负结果的规则。")}</p>
<ul><li><a href="002/preregistration.html">${t("View Preregistration v1.0", "查看预注册 v1.0")}</a></li>
<li><a href="002/implementation-status.html">${t("View implementation gate", "查看实施关卡")}</a></li>
<li><a href="002/results.html">${t("View Result Freeze v1.0", "查看结果冻结 v1.0")}</a></li></ul>
<p class="boundary">${t("Current result: Inconclusive. The experiment used exploratory machine-based blind annotation. Human double-blind validation remains outstanding.",
"当前主结论：不确定。实验采用探索性机器盲标注，真人双盲验证仍未完成。")}</p></section>`;

export const waterExperimentEdition = ["en", "zh-Hans"].map((lang, i) => {
  const body = render((en, zh) => i ? zh : en);
  return '<article lang="' + lang + '" data-reader-copy class="section">' + (i ? body : markProtocolScriptLeaves(body)) + "</article>";
}).join("\n");

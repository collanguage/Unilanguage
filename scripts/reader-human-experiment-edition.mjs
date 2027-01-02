import {markProtocolScriptLeaves} from "./reader-protocol-editions.mjs";
// Keep the paired prose and the numeric results from the archived overview.
const labels = {
  "Unilanguage Experimental Research · UNI-EXP-001A-R2": "Unilanguage 实验研究 · UNI-EXP-001A-R2",
  "M → HUMAN Semantic Association": "M → HUMAN 语义关联",
  "Preregistered · Round 2": "已预注册 · 第二轮",
  "Rules frozen": "规则已冻结",
  "Exploratory AI result published": "探索性 AI 结果已发布",
  "Human annotation pending": "真人标注待进行",
  "Exploratory AI Result": "探索性 AI 结果",
  "Inconclusive—human result still pending": "无法判断，真人结果仍待定",
  "Public-safe record": "可公开记录",
  "Current status": "当前状态",
  "AI-A: M 14.90% vs Controls 11.76%; risk difference +3.14 pp": "AI-A：M 组 14.90%，对照组 11.76%，风险差 +3.14 个百分点",
  "AI-B: M 15.49% vs Controls 11.96%; risk difference +3.53 pp": "AI-B：M 组 15.49%，对照组 11.96%，风险差 +3.53 个百分点",
  "Both 95% confidence intervals include zero": "两个 95% 置信区间均包含 0",
  "Evidence-family analysis preserves the positive direction": "按证据家族分析后，效应方向仍为正",
  "Research boundary": "研究范围",
  "Research question": "研究问题",
  "Does initial M predict HUMAN meaning?": "词首字母 M 能否预测 HUMAN 语义？",
  "Pilot study": "预试验",
  "Pilot summary": "预试验概况",
  "Completed": "已完成",
  "What the Pilot established": "预试验明确了什么",
  "Why a second round is necessary": "为何需要第二轮",
  "Round 2": "第二轮",
  "Preregistration status": "预注册状态",
  "Frozen · v1.0": "已冻结 · v1.0",
  "Version 1.0": "版本 1.0",
  "19 August 2026": "2026 年 8 月 19 日",
  "Author: Jinkai Liu": "作者：Jinkai Liu",
  "Primary rules are fixed before outcome inspection.": "主要规则在查看结果前固定。",
  "Version v1.0 · 2026-08-19 · Jinkai Liu · UNI-EXP-001A-R2 · Frozen / Preregistered. Future framework versions do not replace this record.": "版本 v1.0 · 2026-08-19 · Jinkai Liu · UNI-EXP-001A-R2 · 已冻结／已预注册。框架的后续版本不替代此记录。",
  "Formal hypotheses": "正式假说",
  "H₀ and H₁": "H₀ 与 H₁",
  "H₀ · Null hypothesis": "H₀ · 零假说",
  "H₁ · Research hypothesis": "H₁ · 研究假说",
  "Method": "方法",
  "Sampling and semantic coding": "抽样与语义编码",
  "Frequency-based sampling": "按词频抽样",
  "Evidence-family control": "证据家族控制",
  "Primary-sense rule": "主要义项规则",
  "Bias control": "偏差控制",
  "Blind annotation": "盲标",
  "What annotators see": "标注者可见内容",
  "Lexical item": "词项",
  "Standardized dictionary definition": "标准化词典释义",
  "Fixed semantic coding instructions": "固定的语义编码说明",
  "HUMAN, PERSON, PEOPLE, IDENTITY, HUMAN-ATTRIBUTE, and UNCERTAIN labels": "标签：HUMAN（人类）、PERSON（个人）、PEOPLE（人群）、IDENTITY（身份）、HUMAN-ATTRIBUTE（人类属性）及 UNCERTAIN（不确定）",
  "What annotators do not see": "标注者不可见内容",
  "The “M hypothesis” label": "「M 假说」标签",
  "The expected direction": "预期方向",
  "Pilot outcomes": "预试验结果",
  "Lists of supposed supporting words": "被视作支持案例的词表",
  "Counterexamples policy": "反例处理规则",
  "Non-supportive cases are data.": "不支持假说的案例同样是数据。",
  "Reporting standard": "报告标准",
  "Effect size and uncertainty first": "优先报告效应大小与不确定性",
  "Risk difference": "风险差",
  "Odds ratio": "优势比",
  "95% CI": "95% 置信区间",
  "p-value + N": "p 值与样本量 N",
  "Round 2 outcomes": "第二轮结果",
  "Inconclusive": "无法判断",
  "AI-A: 14.90% vs 11.76%": "AI-A：14.90% 对 11.76%",
  "AI-B: 15.49% vs 11.96%": "AI-B：15.49% 对 11.96%",
  "+3.14 pp": "+3.14 个百分点",
  "+3.53 pp": "+3.53 个百分点",
  "95% CI −1.05 to +7.33 · one-sided Fisher p=0.0835": "95% 置信区间 [−1.05, +7.33] · 单侧 Fisher 检验 p=0.0835",
  "95% CI −0.71 to +7.77 · one-sided Fisher p=0.0608": "95% 置信区间 [−0.71, +7.77] · 单侧 Fisher 检验 p=0.0608",
  "76/510 M vs 60/510 Controls · M 组与对照组": "M 组 76/510，对照组 60/510",
  "79/510 M vs 61/510 Controls · M 组与对照组": "M 组 79/510，对照组 61/510",
  "Decision record": "结论记录",
  "Human assessment remains pending": "真人评估仍待进行",
  "Preregistered human result pending": "预注册真人研究结果待定",
};

function renderEdition(original, locale) {
  const chinese = locale === "zh-Hans";
  let html = original.replace(/<(p|blockquote)(?![^>]*lang=)([^>]*)>((?:(?!<\/(?:p|blockquote)>)[\s\S])*)<\/\1>\s*<p class="(?:zh|subtitle-cn)" lang="zh-Hans">([\s\S]*?)<\/p>/gs,
    (_, tag, attributes, en, zh) => chinese ? "<p>" + zh + "</p>" : "<" + tag + attributes + ">" + en + "</" + tag + ">");
  if (!chinese) html = html.replace(/<p class="zh" lang="zh-Hans">[^<]*<\/p>/g, "");
  html = html.replace(/(\bid=")(results|assessment)"/g, '$1reading-' + locale + '-$2"');
  html = html.replace(/>([^<>]+)</g, (match, raw) => {
    const value = raw.trim();
    const divider = value.match(/ [·|] (?=[\p{Script=Han}])/u);
    if (chinese && Object.hasOwn(labels, value)) return ">" + labels[value] + "<";
    if (!divider) return match;
    return ">" + (chinese ? value.slice(divider.index + 3) : value.slice(0, divider.index)) + "<";
  });
  return '<div lang="' + locale + '" data-reader-copy>' + (chinese ? html : markProtocolScriptLeaves(html)) + '</div>';
}

export function humanExperimentEdition(source) {
  const original = source.match(/<main>([\s\S]*?)<\/main>/)?.[1];
  if (!original) throw new Error("Experiment 001A overview archive has changed");
  return ["en", "zh-Hans"].map(locale => renderEdition(original, locale)).join("\n");
}

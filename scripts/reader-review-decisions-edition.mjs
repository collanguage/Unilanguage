import { readFileSync } from "node:fs";
import { translateReviewText } from "./reader-review-translations.mjs";

const register = JSON.parse(readFileSync(new URL("../data/candidates/package-g-decision-register.v0.1.json", import.meta.url), "utf8"));
const fieldLabels = {
  candidate: "候选", "needs evidence": "需要证据", pending: "待定", reviewed: "已审核",
  "not eligible": "不具备发布资格", "not published": "未发表", eligible: "具备发布资格",
  "Pending decisions": "待定决定", Reviewed: "已审核", Published: "已发表",
  "awaiting human confirmation": "待人工确认", "blocked evidence gap": "因证据缺口受阻",
  decision_gate_initialized: "已初始化决定门槛", system: "系统",
  awaiting_human_review: "等待人工审核", package_f_evidence_gap_unresolved: "F 包证据缺口未解决",
};

function proseFields(record) {
  const { decision_record: decision, evidence_completeness: evidence, publication_gate: publication } = record;
  return [
    decision.status_reason, record.package_f_source.provisional_reason,
    evidence.eligibility_reason, publication.eligibility_reason,
    ...decision.remediation_required, ...record.audit_log.map(event => event.rationale),
    ...[...evidence.checks, ...decision.checklist, ...publication.checklist]
      .flatMap(check => [check.label, check.basis, check.evidence_reference]),
  ].filter(value => value && !/^CAND-[\w-]+$/.test(value));
}

export const decisionTranslations = new Map(Object.entries(fieldLabels));
for (const value of new Set(register.records.flatMap(proseFields))) {
  const translation = translateReviewText(value);
  if (!translation) throw new Error("Missing decision field translation: " + value);
  decisionTranslations.set(value, translation);
}

const staticPairs = [
  ["Package G v0.1 · Review Decision + Publication Gate", "G 包 v0.1 · 审核决定与发布门槛"],
  ["Decision is not publication.", "审核通过不等于发布。"],
  ["The fixed 19 Package F records now have a formal, auditable decision layer. This page is inspection-only: it cannot sign a review, grant eligibility, or publish a record.", "F 包的 19 条固定记录现有正式、可审计的决定层。此页仅供查阅，无法签署审核、授予资格或发布记录。"],
  ["Two independent gates · 两个独立门槛", "两个独立门槛", "Two independent gates"],
  ["<b>Reviewed</b> requires a named human, a rationale, and every evidence-standard check. <b>Published</b> additionally requires a release checklist and explicit human publication approval.", "已审核状态要求具名人工审核员、审核理由及全部证据标准检查。已发表状态还要求完成发布清单并获得明确的人工发布批准。", "The Reviewed status requires a named human, a rationale and completion of every evidence-standard check. The Published status additionally requires a release checklist and explicit human publication approval."],
  ["Gate model · 门槛模型", "门槛模型", "Gate model"],
  ["Package F intake", "F 包受理状态"],
  ["10 Candidate · 9 Needs Evidence", "10 条候选 · 9 条需要证据"],
  ["Human decision", "人工决定"],
  ["Pending / Reviewed / Needs Evidence / Rejected, with reason and audit record", "待定／已审核／需要证据／已驳回，并附理由及审计记录"],
  ["Publication gate", "发布门槛"],
  ["Eligibility checklist + explicit approval; never automatic", "需完成资格清单并获明确批准，流程不会自动推进"],
  ["<strong>Current state:</strong> no named reviewer or publisher approval exists. Therefore all 19 formal decisions are Pending, all 19 publication gates are Not Eligible, and 0 records are Published.", "当前还没有具名审核员或发布批准。因此 19 条正式决定全部待定，19 条均不具备发布资格，已发表 0 条。", "There is no named reviewer or publisher approval. All 19 formal decisions are Pending, all 19 are Not Eligible for publication, and 0 are Published."],
  ["Formal governance · 正式治理", "正式治理", "Formal governance"],
  ["Current register", "当前登记"],
  ["Loading decision data · 正在加载决策数据", "正在加载决策数据", "Loading decision data"],
  ["Fixed scope · 固定范围", "固定范围", "Fixed scope"],
  ["19 decision records", "19 条决定记录"],
  ["No new candidates · no Experiment 003 · no automatic promotion", "范围限于固定候选队列，不含实验 003，状态不会自动升级"],
  ["F intake · F 状态", "F 包受理状态", "F intake"],
  ["Find · 查找", "查找", "Find"],
  ["Package G v0.1 · Reviewed ≠ Published · Explicit human approval required", "G 包 v0.1 · 审核与发表为独立状态 · 需要明确的人工批准"],
];

const dynamicPairs = [
  ["Package F intake:", "F 包受理状态："],
  ["decision", "决定"], ["publication", "发布资格"], ["not published", "未发表"],
  ["Evidence completeness", "证据完整性"], ["Human decision gate", "人工决定门槛"],
  ["reviewer not assigned", "尚未指定审核员"], ["Remediation:", "所需补救措施："],
  ["Reviewed requires every check, evidence reference, rationale, reviewer, and date.", "已审核状态要求完成全部检查，并记录证据引用、理由、审核员与日期。"],
  ["Publication eligibility", "发布资格"], ["Publisher approval:", "发布批准："],
  ["absent · automatic promotion disabled", "尚未批准 · 不会自动升级"],
  ["Audit history", "审计记录"], ["Original decision record", "决定记录原文"],
  ["Decision data unavailable", "决策数据暂不可用"],
  ["No fallback decisions were generated.", "未生成替代决定。"],
  ["Decision register requires JavaScript.", "交互式决定登记库需要 JavaScript。"],
  ["Open the original records", "查看记录原文"],
];

export function localizeDecisionPage(html, bilingual, escapeHtml) {
  const replace = (old, value) => {
    if (!html.includes(old)) throw new Error("Decision interface text changed: " + old);
    html = html.replace(old, () => value);
  };
  replace("<html ", "<html data-reader-full-page ");
  replace('<p class="subtitle">审核通过不等于发布。</p>', "");
  for (const [original, zh, en = original] of staticPairs) replace(">" + original + "<", ">" + bilingual(en, zh) + "<");
  for (const [value, en, zh] of [["all", "All", "全部"], ["candidate", "Candidate", "候选"], ["needs_evidence", "Needs Evidence", "需要证据"]]) {
    replace('<option value="' + value + '">' + en, '<option value="' + value + '" data-reader-en="' + en + '" data-reader-zh="' + zh + '">' + en);
  }
  for (const [en, zh] of [["Gate rule", "门槛规则"], ["Decision summary", "决定概要"], ["Decision register filters", "决定登记筛选"]]) {
    replace('aria-label="' + en + '"', 'aria-label="' + en + '" data-reader-aria-en="' + en + '" data-reader-aria-zh="' + zh + '"');
  }
  replace('placeholder="word, reason, check…"', 'placeholder="word, reason, check…" data-reader-en="word, reason, check…" data-reader-zh="词语、理由、检查项目…"');
  replace("</main>", '<noscript><p>' + bilingual(...dynamicPairs.at(-2)) + ' <a href="data/candidates/package-g-decision-register.v0.1.json">' +
    bilingual(...dynamicPairs.at(-1)) + '</a></p></noscript></main>');
  html = html.replace(/<title>[\s\S]*?<\/title>/, '<title data-reader-en="Review Decisions | Unilanguage" data-reader-zh="审核决定 | Unilanguage">' + escapeHtml("Review Decisions | Unilanguage") + '</title>');
  return html;
}

export function localizeDecisionScript(source, bilingual) {
  const translatedLabels = Object.fromEntries(dynamicPairs.map(([en, zh]) => [en, bilingual(en, zh)]));
  const renderedFields = Object.fromEntries([...decisionTranslations].map(([en, zh]) => [en, bilingual(en, zh)]));
  const searchFields = Object.fromEntries(decisionTranslations);
  const replace = (old, value) => {
    if (!source.includes(old)) throw new Error("Decision renderer text changed: " + old);
    source = source.replace(old, () => value);
  };
  source = source.replaceAll(/\${escapeHtml\((item\.(?:label|basis|evidence_reference)|event\.(?:rationale|event_type|reason_code|actor\.actor_type)|code|decision\.status_reason|record\.package_f_source\.provisional_reason|(?:publication|evidence)\.eligibility_reason|intake\.replace\("_", " "\)|publication\.eligibility_status\.replace\("_", " "\)|evidence\.status\.replaceAll\("_", " "\)|item)\)}/g,
    (_, field) => '${field(' + field + ')}');
  // Status codes stay intact when used as CSS classes and machine identifiers.
  replace('>decision ${escapeHtml(decision.status)}', '>${labels.decision} ${field(decision.status)}');
  replace('>publication ${field(', '>${labels.publication} ${field(');
  replace('<strong>${escapeHtml(decision.status)}</strong>', '<strong>${field(decision.status)}</strong>');
  replace('escapeHtml(JSON.stringify(record).toLocaleLowerCase("en"))', 'escapeHtml(index(record))');
  const pairs = [
    ["Package F intake:", "Package F intake:"], [">not published<", "not published"],
    ["Evidence completeness · 证据完整性", "Evidence completeness"], ["Human decision gate · 人工决策门槛", "Human decision gate"],
    ["reviewer not assigned", "reviewer not assigned"], ["Remediation:", "Remediation:"],
    ["Publication eligibility · 发布资格", "Publication eligibility"], ["Publisher approval:", "Publisher approval:"],
    ["absent · automatic promotion disabled", "absent · automatic promotion disabled"], ["Audit history · 审计记录", "Audit history"],
    ["Reviewed requires every check, evidence reference, rationale, reviewer, and date.", "Reviewed requires every check, evidence reference, rationale, reviewer, and date."],
  ];
  for (const [old, key] of pairs) {
    const expression = '${labels[' + JSON.stringify(key) + ']}';
    if (old === ">not published<") replace(old, ">" + expression + "<");
    else replace(old, expression);
  }
  replace('</summary>${audit(record.audit_log)}</details>', '</summary>${audit(record.audit_log)}</details>' +
    '<details><summary>${labels["Original decision record"]}</summary><pre class="reader-source-record" lang="en">${escapeHtml(JSON.stringify(record, null, 2))}</pre></details>');
  replace('<span>${label}</span>', '<span>${field(label)}</span>');
  replace('decisionSummary").textContent = `${visible} shown · 19 Pending · 0 Reviewed · 0 Eligible · 0 Published`',
    'decisionSummary").innerHTML = `' + bilingual(
      '${visible} shown · 19 Pending · 0 Reviewed · 0 Eligible · 0 Published',
      '显示 ${visible} 条 · 待定 19 条 · 已审核 0 条 · 具备发布资格 0 条 · 已发表 0 条',
      value => value) + '`');
  replace('Decision data unavailable · 决策数据暂不可用', translatedLabels["Decision data unavailable"]);
  replace('No fallback decisions were generated.</p>', translatedLabels["No fallback decisions were generated."] + '</p>');
  replace("  let data;", '  let data;\n  const labels = ' + JSON.stringify(translatedLabels) + ';\n' +
    '  const fields = ' + JSON.stringify(renderedFields) + ';\n' +
    '  const searchFields = ' + JSON.stringify(searchFields) + ';\n' +
    '  const field = value => Object.hasOwn(fields, value) ? fields[value] : escapeHtml(value);\n' +
    '  const index = record => (JSON.stringify(record) + JSON.stringify(record, (_, v) => Object.hasOwn(searchFields, v) ? searchFields[v] : v)).toLowerCase();');
  return source;
}

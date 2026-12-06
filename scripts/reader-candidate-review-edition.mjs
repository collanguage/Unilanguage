import { readFileSync } from "node:fs";
import { translateReviewText } from "./reader-review-translations.mjs";
import { translateCandidateSource } from "./reader-candidate-review-translations.mjs";

const queue = JSON.parse(readFileSync(new URL("../data/candidates/package-f-review-queue.v0.1.json", import.meta.url), "utf8"));
function candidateFields(record) {
  const { scoped_analysis: analysis, provisional_assessment: assessment } = record;
  return [
    analysis.selected_sense, analysis.part_of_speech, analysis.claim_boundary,
    assessment.reason, assessment.review_status.replace("_", " "), assessment.confidence,
    ...record.counterexamples_uncertainties_conflicts,
    ...Object.values(record.evidence_tracks).flatMap(track => [track.status, track.supports, track.limits]),
    ...record.human_review.checklist.map(check => check.item),
    ...record.source_verification.flatMap(source => [
      source.source_type, source.locator, source.specific_location, source.version_info, source.verifiable_content,
      ...source.supports, ...source.does_not_support,
    ]),
  ].filter(text => !/^[\w./-]+\.(?:md|html)(?:#[\w-]+)?$/i.test(text));
}

export const candidateDisplayedTranslations = new Map();
for (const field of new Set(queue.records.flatMap(candidateFields))) {
  const text = translateReviewText(field) || translateCandidateSource(field);
  if (!text) throw new Error("Missing candidate review translation: " + field);
  candidateDisplayedTranslations.set(field, text);
}

const staticPairs = [
  ["Package F v0.1 · Source Verification + Human Review", "F 包 v0.1 · 来源核验与人工审核"],
  ["Review evidence, not resemblance.", "依据证据开展审核。"],
  ["This workspace contains exactly the 19 Package E candidates. Candidate and Needs Evidence are review-preparation states; neither means Reviewed or Published.", "本页面收录 E 包的 19 条候选。候选和需要证据均为审核准备状态，审核与发表各有独立门槛。"],
  ["Publication is a separate gate · 发布是独立门槛", "发布是独立门槛", "Publication is a separate gate"],
  ["No control on this page can publish a record. A named human reviewer must sign the review checklist first, and publication requires a later canonical-dataset change.", "本页仅供查阅。发布须先由具名人工审核员签署审核清单，再变更正式数据集。"],
  ["Workflow · 审核流程", "审核流程", "Workflow"],
  ["sources prepared; human decision pending", "来源已备齐，待人工决定"],
  ["Reviewed / Rejected / Needs Evidence", "已审核／已驳回／需要证据"],
  ["signed human decision only", "须有人工签署的决定"],
  ["separate higher-threshold release gate", "另行达到更严格的发布门槛"],
  ["<strong>Claim boundary:</strong> bilingual dictionary evidence can support a context-bound lexical equivalent. It does not prove common origin, borrowing, regular sound correspondence, a cognitive universal, or an Unilanguage hypothesis.", "主张边界：双语词典证据可支持语境限定的词义对应。共同起源、借用、规律音对应、认知普遍性及 Unilanguage 假说均须另行举证。", "Claim boundary: bilingual dictionary evidence can support a context-bound lexical equivalent. It does not prove common origin, borrowing, regular sound correspondence, a cognitive universal, or an Unilanguage hypothesis."],
  ["Open Package G decision and publication gates · 打开决策与发布门槛 →", "打开 G 包审核决定与发布门槛 →", "Open Package G decision and publication gates →"],
  ["Fixed queue · 固定队列", "固定队列", "Fixed queue"],
  ["19 candidate records", "19 条候选记录"],
  ["Loading verified review data · 正在加载核验数据", "正在加载核验数据", "Loading verified review data"],
  ["Status · 状态", "状态", "Status"], ["Find · 查找", "查找", "Find"],
  ["Package F v0.1 · 19 records only · No automatic review or publication", "F 包 v0.1 · 仅含 19 条记录 · 须人工审核和批准发布"],
];
const statuses = [["All", "全部"], ["Candidate", "候选"], ["Needs Evidence", "需要证据"], ["Reviewed", "已审核"], ["Rejected", "已驳回"]];
const scriptPairs = [
  ["Type · 类型", "Type", "类型"], ["Exact location · 具体出处", "Exact location", "具体出处"],
  ["Access / version · 访问／版本", "Access / version", "访问／版本"],
  ["Verifiable content · 可核验内容", "Verifiable content", "可核验内容"],
  ["Supports · 支持", "Supports", "支持"], ["Does not support · 不支持", "Does not support", "不支持"],
  ["Linguistic / etymological · 语言学／词源", "Linguistic / etymological", "语言学／词源"],
  ["Phonetic · 语音", "Phonetic", "语音"], ["Semantic / cognitive · 语义／认知", "Semantic / cognitive", "语义／认知"],
  ["Speculative association · 推测关联", "Speculative association", "推测关联"],
  [">confidence ", "Confidence", "置信度"], [">provisional level ", "Provisional level", "暂定层级"],
  ["not published", "Not published", "未发表"],
  ["Provisional decision · 暂定判断", "Provisional decision", "暂定判断"],
  ["Human decision:", "Human decision:", "人工决定："],
  ["pending · reviewer not assigned", "Pending · reviewer not assigned", "待定 · 尚未指定审核员"],
  ["Counterexamples / uncertainty / conflicts · 反例／不确定性／冲突", "Counterexamples / uncertainty / conflicts", "反例／不确定性／冲突"],
  ["Evidence tracks · 证据轨道", "Evidence tracks", "证据轨道"],
  ["Human checklist · 人工审核清单", "Human checklist", "人工审核清单"],
  ["Allowed decision:", "Allowed decision:", "可作出的决定："],
  ["Reviewed / Rejected / Needs Evidence. Published is separate.", "Reviewed / Rejected / Needs Evidence. Published is separate.", "已审核／已驳回／需要证据。发布另有独立门槛。"],
  ["Source verification · 来源核验", "Source verification", "来源核验"],
  ["Review data unavailable · 审核数据暂不可用", "Review data unavailable", "审核数据暂不可用"],
  ["No fallback records were generated.", "No fallback records were generated.", "未生成替代记录。"],
];

function replacer(get, set) {
  return (original, replacement) => {
    const current = get();
    if (!current.includes(original)) throw new Error("Candidate Review copy changed: " + original);
    set(current.replace(original, () => replacement));
  };
}

export function localizeCandidateReviewPage(html, bilingual) {
  const replace = replacer(() => html, value => { html = value; });
  replace("<html ", "<html data-reader-full-page ");
  replace('<p class="subtitle">核验证据，而不是凭相似感下结论。</p>', "");
  for (const [original, zh, en = original] of staticPairs) replace(">" + original + "<", ">" + bilingual(en, zh) + "<");
  for (const [en, zh] of statuses) {
    replace(">" + en + "</option>", ' data-reader-en="' + en + '" data-reader-zh="' + zh + '">' + en + "</option>");
  }
  for (const [en, zh] of [["Publication rule", "发布规则"], ["Review queue filters", "审核队列筛选"]]) {
    replace('aria-label="' + en + '"', 'aria-label="' + en + '" data-reader-aria-en="' + en + '" data-reader-aria-zh="' + zh + '"');
  }
  replace(">Candidate</strong>", ">" + bilingual("Candidate", "候选") + "</strong>");
  replace(">Published</strong>", ">" + bilingual("Published", "已发表") + "</strong>");
  replace('placeholder="word, mapping, source…"', 'placeholder="word, mapping, source…" data-reader-en="word, mapping, source…" data-reader-zh="词语、映射、来源…"');
  replace("</main>", '<noscript><p>' + bilingual("The interactive review queue requires JavaScript.", "交互式审核队列需要 JavaScript。") +
    ' <a href="data/candidates/package-f-review-queue.v0.1.json">' + bilingual("Open the original records", "查看记录原文") + '</a></p></noscript></main>');
  return html.replace(/<title>[\s\S]*?<\/title>/, '<title data-reader-en="Candidate Review | Unilanguage" data-reader-zh="候选审核 | Unilanguage">Candidate Review | Unilanguage</title>');
}

export function localizeCandidateReviewScript(source, bilingual) {
  const replace = replacer(() => source, value => { source = value; });
  source = source.replaceAll(/\${escapeHtml\((item(?:\.item)?|source\.(?:source_type|locator|specific_location|version_info|verifiable_content)|value\.(?:supports|limits)|record\.scoped_analysis\.(?:selected_sense|part_of_speech|claim_boundary)|assessment\.(?:reason|confidence)|statusLabel)\)}/g,
    (_, field) => '${field(' + field + ')}');
  replace('>${escapeHtml(value.status)}</span>', '>${field(value.status)}</span>');
  for (const [original, en, zh] of scriptPairs) {
    const label = bilingual(en, zh);
    // Track names are JavaScript strings, while headings are template HTML.
    if (original === "Review data unavailable · 审核数据暂不可用" || original === "No fallback records were generated.") {
      replace(original, label);
    } else if (["Linguistic / etymological", "Phonetic", "Semantic / cognitive", "Speculative association"].includes(en)) {
      replace(JSON.stringify(original), JSON.stringify(label));
    } else {
      replace(original, original.startsWith(">") ? ">" + label + " " : label);
    }
  }
  replace('escapeHtml(JSON.stringify(record).toLocaleLowerCase("en"))', 'escapeHtml(index(record))');
  replace('</div></details>\n    </article>', '</div></details>\n<details><summary>' + bilingual("Original candidate review record", "候选审核记录原文") +
    '</summary><pre class="reader-source-record" lang="en">${escapeHtml(JSON.stringify(record, null, 2))}</pre></details>\n    </article>');
  replace('queueSummary").textContent = `${visible} shown · ${data.status_summary.candidate} Candidate · ${data.status_summary.needs_evidence} Needs Evidence · 0 Reviewed · 0 Published`',
    'queueSummary").innerHTML = `' + bilingual(
      '${visible} shown · ${data.status_summary.candidate} Candidate · ${data.status_summary.needs_evidence} Needs Evidence · 0 Reviewed · 0 Published',
      '显示 ${visible} 条 · 候选 ${data.status_summary.candidate} 条 · 需要证据 ${data.status_summary.needs_evidence} 条 · 已审核 0 条 · 已发表 0 条',
      value => value) + '`');
  const fields = Object.fromEntries([...candidateDisplayedTranslations].map(([en, zh]) => [en, bilingual(en, zh)]));
  replace("  let data;", '  let data;\n  const fields = ' + JSON.stringify(fields) + ';\n' +
    '  const searchFields = ' + JSON.stringify(Object.fromEntries(candidateDisplayedTranslations)) + ';\n' +
    '  const field = value => Object.hasOwn(fields, value) ? fields[value] : escapeHtml(value);\n' +
    '  const index = record => (JSON.stringify(record) + JSON.stringify(record, (_, v) => Object.hasOwn(searchFields, v) ? searchFields[v] : v)).toLowerCase();');
  return source;
}

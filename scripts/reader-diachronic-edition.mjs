import { legacyMeaningsEnglish } from "./reader-legacy-meaning-translations.mjs";
import { englishStageFields, chineseStageFields } from "./reader-diachronic-fields.mjs";
import { readFileSync } from "node:fs";
import { diachronicReasons, englishStageReasons, sharedShortlists, featuredReasons, featuredLabels } from "./reader-diachronic-reasons.mjs";

const { entries } = JSON.parse(readFileSync(new URL("../data/language-book.v1.0.json", import.meta.url), "utf8"));
const pairs = [
  ["Stage candidate:", "阶段候选："], ["Semantic:", "语义："], ["Phonetic:", "语音："],
  ["Historical relation: not claimed", "历史关系：未提出主张"], ["Chinese Mapping:", "中文映射："],
  ["Research and evidence", "研究与证据"], ["Pending", "待定"], ["Not selected", "未选定"],
  ["None found (within recorded scope)", "在记录范围内未找到"], ["Candidates recorded", "已记录候选"],
  ["direct", "直接"], ["partial", "部分"], ["weak", "弱"], ["strong", "强"],
  ["not_evaluated", "未评估"], ["Low", "低"], ["Medium", "中"], ["Candidate", "候选"],
  ["Candidate · Medium partial sound", "候选 · 部分语音吻合度中等"],
  ["Candidate; semantic and phonetic evidence independently graded", "候选；语义证据与语音证据独立评级"],
  ["Candidate · Phonetic Fit = Low; historical sound not_evaluated", "候选 · 语音吻合度低；历史读音未评估"],
  ["Phonetic-Semantic Candidate · Low confidence", "音义候选 · 低置信度"],
  ["Candidate · Low confidence", "候选 · 低置信度"],
  ["Candidate · Phonetic Fit = Low (modern reference); historical sound not_evaluated", "候选 · 现代参照语音吻合度低；历史读音未评估"],
  ["Candidate · semantic support; historical sound Pending", "候选 · 有语义支持；历史读音待核"],
  ["Supported (translation only); cultural candidate separately D / Low", "有依据支持（仅译义）；文化候选另定为 D／低"],
  ["Candidate · Low confidence · phonetic fit weak; no evidence promotion", "候选 · 低置信度 · 语音吻合度弱，证据等级未提升"],
  ["yī + classifier + noun (dictionary forms; connected speech varies)", "yī ＋ 量词 ＋ 名词（词典词形；实际连读可变）"],
  ["Latin", "拉丁语"], ["Classical Latin", "古典拉丁语"], ["Greek", "希腊语"], ["Old Norse", "古诺尔斯语"],
  ["Modern English", "现代英语"], ["English", "英语"], ["French", "法语"], ["Old French", "古法语"],
  ["Late Latin", "晚期拉丁语"], ["Aramaic", "阿拉姆语"], ["Modern reference", "现代参照"],
  ["ASSEMBLY / GATHERING", "集会／聚集"], ["MARKET / COMMERCE", "市场／商业"],
  ["THREAD / WIRE / FILAMENT; contextual LINE / CONTINUITY", "线／金属丝／丝状物；语境中的线条／连续"],
  ...englishStageReasons, ...chineseStageFields,
];

export function localizeDiachronicReader(source, bilingual) {
  const fields = new Map(pairs.map(([en, zh]) => [en, bilingual(en, zh)]));
  for (const [zh, en] of [...diachronicReasons, ...englishStageFields, ...featuredReasons]) fields.set(zh, bilingual(en, zh));
  for (const [source, zh, en = source] of featuredLabels) fields.set(source, bilingual(en, zh));
  for (const slug of ["acumen", "media"]) {
    const entry = entries.find(record => record.slug === slug);
    const prose = entry.primary_mapping.meaning["zh-Hans"];
    const en = legacyMeaningsEnglish[slug];
    fields.set(prose, bilingual(en, prose));
  }
  for (const [slug, en] of sharedShortlists) {
    const model = entries.find(entry => entry.slug === slug)?.diachronic_semantic_mapping;
    for (const { candidates } of model?.mappings || []) {
      for (const { decision_reason: reason } of candidates || []) {
        if (reason?.endsWith(" Shortlist") && reason.startsWith(model.display_selection.reason)) {
          fields.set(reason, bilingual(en, reason));
        }
      }
    }
    if (model?.display_selection.reason && en) {
      fields.set(model.display_selection.reason, bilingual(en.replace(/ Shortlist\.$/, ""), model.display_selection.reason));
    }
  }
  const replace = (original, value) => {
    if (!source.includes(original)) throw new Error("Diachronic reader source changed: " + original);
    source = source.replace(original, () => value);
  };
  for (const field of [
    "s.meaning.gloss", "s.language.name", "s.period.label", "c.semantic_fit.fit", "c.phonetic_fit.fit",
    "c.decision_reason", "statusLabel(m.search.status)", "m.search.stop_reason", "f.status", "f.display_label",
  ]) replace('${esc(' + field + ')}', '${term(' + field + ')}');
  replace('${esc(e.legacy_migration ? e.diachronic_semantic_mapping.display_selection.reason : f.boundary[\'zh-Hans\'])}',
    '${term(e.legacy_migration ? e.diachronic_semantic_mapping.display_selection.reason : f.boundary[\'zh-Hans\'])}');
  for (const [original, label] of [
    ["Stage candidate: ", "Stage candidate:"], ["Semantic: ", "Semantic:"], ["Phonetic: ", "Phonetic:"],
    ["Historical Relation: Not claimed", "Historical relation: not claimed"], ["Chinese Mapping: ", "Chinese Mapping:"],
    ["Research / Evidence · 研究与证据", "Research and evidence"],
  ]) replace(original, fields.get(label) + (original.endsWith(" ") ? " " : ""));
  const stageLink = '<a href="${esc(researchUrl)}">' + fields.get("Research and evidence") + "</a>";
  replace(stageLink, '<details><summary>' + bilingual("Original stage wording", "阶段记录原文") + '</summary>' +
    '<p>${esc(s.meaning.gloss)} · ${esc(s.language.name)} · ${esc(s.period.label)}</p>' +
    '<p class="source-wording">${esc(c ? c.decision_reason : m.search.stop_reason)}</p></details>' + stageLink);
  replace("  function renderFeatured", "  const translated = " + JSON.stringify(Object.fromEntries(fields)) + ";\n" +
    "  const term = value => Object.hasOwn(translated, value) ? translated[value] : esc(value);\n  function renderFeatured");
  return source;
}

import {markProtocolScriptLeaves} from "./reader-protocol-editions.mjs";
// Build reader overviews from the same frozen records used by the Explorer.
import { readFileSync } from "node:fs";
import evidenceTranslations from "../js/reader-evidence-translations.js";
const data = JSON.parse(readFileSync(new URL("../data/language-book.v1.0.json", import.meta.url), "utf8"));
export const readerWordEntries = new Map(data.entries.map(entry => [entry.page, entry]));

const statuses = {
  Published: "已发表", Reviewed: "已审核", Draft: "草稿", Candidate: "候选",
  Supported: "有依据支持", Unrated: "未评级", "Not claimed": "未提出主张",
  Established: "已确立", Interpretive: "解释性", "Not evaluated": "未评估",
  Unestablished: "尚未确立", Rejected: "已驳回", Pending: "待定",
};
const categories = {
  Historical: "历史", "Phonetic-Semantic": "语音—语义", Cognitive: "认知", Speculative: "推测",
};
const confidence = { High: "高", Medium: "中", Low: "低", Unknown: "未知" };
const labels = [
  ["Entry status", "词条状态"], ["Mapping status", "映射状态"],
  ["Mapping level", "映射等级"], ["Historical relation", "历史关系"],
];

export function renderReaderWord(entry, escapeHtml, hasFullEdition = false) {
  const e = escapeHtml;
  const fields = [entry.entry_status, entry.mapping_status, entry.mapping_level, entry.historical_relation_status];
  const map = entry.primary_mapping;
  return ["en", "zh-Hans"].map((locale, index) => {
    const t = (en, zh) => index ? zh : en;
    const status = value => e(t(value, statuses[value] ?? value));
    const rows = labels.map((label, i) =>
      '<div><dt>' + label[index] + '</dt><dd>' + status(fields[i]) + '</dd></div>').join("");
    const tracks = Object.entries(entry.evidence).map(([category, record]) => {
      const grade = t(record.confidence, confidence[record.confidence] ?? record.confidence);
      const summary = record.summary;
      const translation = index && summary.en === summary["zh-Hans"] ? evidenceTranslations.get(summary.en) : null;
      const research = translation
        ? '<p>简体中文译文 · ' + e(translation) + '</p><details><summary>查看英文原文</summary><p lang="en">' +
          e(summary.en) + "</p></details>"
        : "<p>" + e(summary[locale]) + "</p>";
      return "<li><strong>" + e(t(category, categories[category] ?? category)) +
        "</strong> · " + status(record.status) + " · " + t("Confidence: ", "置信度：") + e(grade) + research + "</li>";
    }).join("");
    const description = map.gloss[locale];
    const body =
      '<p class="eyebrow">' + t("Language Book · Record overview", "语言书 · 词条导览") + '</p>' +
      '<h1>' + e(map.source.word) + '</h1><p>' + e(description) + '</p>' +
      '<p><strong>' + t("Recorded primary mapping", "已记录的主要映射") + '</strong> · ' +
      e(map.source.word) + " → " + e(map.target.word) + '</p><dl class="reader-record-status">' + rows + '</dl>' +
      "<h2>" + t("Evidence status by category", "各类别的证据状态") + "</h2><ul>" + tracks + "</ul>" +
      "<p>" + (hasFullEdition ? t("The full reading edition and original archive follow this overview.", "下方提供词条正文阅读版和原文存档。") : t("The overview uses the recorded gloss, evidence summaries and statuses. The archived entry below preserves the detailed research, sources and author’s text in their original languages.",
        "导览采用已收录的释义、证据摘要和状态。下方存档词条保留详细研究、来源和作者原文。")) + "</p>" +
      '<p><a href="../book.html#explorer">' + t("Open Language Book Explorer", "打开语言书浏览器") + '</a></p>';
    return '<article class="section" data-reader-copy lang="' + locale + '">' + (index ? body : markProtocolScriptLeaves(body)) + '</article>';
  }).join("\n");
}

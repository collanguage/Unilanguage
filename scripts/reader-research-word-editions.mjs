import { universeCopy } from "./reader-universe-word-copy.mjs";
import { manCopy } from "./reader-man-word-copy.mjs";
import { soundCopy } from "./reader-sound-word-copy.mjs";
import { languageCopy } from "./reader-language-word-copy.mjs";
import { advanceCopy, articleCopy } from "./reader-advance-article-word-copy.mjs";
import { atCopy, lightCopy } from "./reader-at-light-word-copy.mjs";
import { abackCopy } from "./reader-lexical-aback-copy.mjs";
import { abandonCopy } from "./reader-lexical-abandon-copy.mjs";
import { abashCopy, abbeyCopy } from "./reader-lexical-abash-abbey-copy.mjs";
import { abbreviateCopy, abbreviationCopy } from "./reader-lexical-abbreviate-copy.mjs";
import { abdomenCopy, abdominalCopy } from "./reader-lexical-abdomen-copy.mjs";
import { abdicateCopy } from "./reader-lexical-abdicate-copy.mjs";
import { aberrantCopy } from "./reader-lexical-aberrant-copy.mjs";
import { abeyanceCopy } from "./reader-lexical-abeyance-copy.mjs";
import { abhorCopy } from "./reader-lexical-abhor-copy.mjs";
import { aboundCopy, abridgeCopy } from "./reader-lexical-abound-abridge-copy.mjs";
import { absoluteCopy, generateCopy } from "./reader-lexical-absolute-generate-copy.mjs";
import { acumenCopy, alimentCopy } from "./reader-lexical-acumen-aliment-copy.mjs";
import { horizonCopy } from "./reader-lexical-horizon-copy.mjs";
import { horseCopy } from "./reader-lexical-horse-copy.mjs";
import { newCopy } from "./reader-lexical-new-copy.mjs";
import { mediaCopy } from "./reader-lexical-media-copy.mjs";
import { namchaCopy } from "./reader-lexical-namcha-copy.mjs";

const copies = new Map([
  ["universe", universeCopy], ["human", manCopy], ["sound", soundCopy], ["language", languageCopy],
  ["advance", advanceCopy], ["light", lightCopy], ["at", atCopy], ["a-indefinite-article", articleCopy],
  ["aback", abackCopy], ["abandon", abandonCopy], ["abash", abashCopy], ["abbey", abbeyCopy],
  ["abbreviate", abbreviateCopy], ["abbreviation", abbreviationCopy],
  ["abdomen", abdomenCopy], ["abdominal", abdominalCopy],
  ["abdicate", abdicateCopy], ["aberrant", aberrantCopy],
  ["abeyance", abeyanceCopy], ["abhor", abhorCopy], ["abound", aboundCopy], ["abridge", abridgeCopy],
  ["absolute", absoluteCopy], ["acumen", acumenCopy], ["aliment", alimentCopy], ["generate", generateCopy],
  ["horizon", horizonCopy], ["horse", horseCopy], ["new", newCopy],
  ["media", mediaCopy], ["namcha-barwa", namchaCopy],
]);

const researchLabels = {
  "Semantic Fit:": "语义吻合度：",
  "Phonetic Fit:": "语音吻合度：",
  "Semantic:": "语义：",
  "Phonetic:": "语音：",
  "Meaning:": "词义：",
  "Group:": "分组：",
  "Counterevidence:": "反证：",
  "Chinese Mapping:": "中文映射：",
  "Stage candidate:": "阶段候选：",
  "Migration baseline:": "迁移基线：",
  "onset:": "声母：",
  "vowel:": "元音：",
  "coda_other_consonants:": "韵尾及其他辅音：",
  "syllables:": "音节：",
  "prosody:": "韵律：",
};
const grades = {
  direct: "直接", partial: "部分", weak: "弱", mismatch: "不匹配", not_evaluated: "未评估",
  High: "高", Medium: "中", Low: "低", Unknown: "未知", None: "无",
};
const gradePattern = /\b(?:direct|partial|weak|mismatch|not_evaluated|High|Medium|Low|Unknown|None)\b/g;

function localizeResearchLabel(text) {
  const match = Object.keys(researchLabels).find(label => text.startsWith(label));
  if (!match) return text;
  let value = text.slice(match.length);
  if (/^(?:Semantic|Phonetic|onset|vowel|coda_|syllables|prosody)/.test(match)) {
    value = value.replace(gradePattern, grade => grades[grade]);
  }
  if (match === "Group:") {
    value = value.replace(/ · Priority: /, " · 优先级：")
      .replace(/ · (shortlist|rejected|reserved|semantic_control|sound_control) · /,
        (_, role) => " · " + groupRoles[role] + " · ");
  }
  return researchLabels[match] + value;
}

const groupRoles = {
  shortlist: "入围", rejected: "已驳回", reserved: "保留", semantic_control: "语义对照", sound_control: "语音对照",
};

const normalize = text => text.trim().replace(/\s+/g, " ");
export const hasResearchWordEdition = slug => copies.has(slug);

// The author pages already provide complete parallel literary passages.
// Preserve the authored markup in the chosen language, including verse breaks.
function selectLiteraryPairs(html, zh) {
  return html.replace(
    /<div class="literary-pair[^"]*">\s*<div lang="zh-Hans">([\s\S]*?)<\/div>\s*<div lang="en">([\s\S]*?)<\/div>\s*<\/div>/g,
    (original, chinese, english) => {
      const opening = original.slice(0, original.indexOf(">"));
      return opening + ' data-reader-literary-single><div lang="' + (zh ? "zh-Hans" : "en") + '">' +
        (zh ? chinese : english) + "</div></div>";
    }
  );
}

export function researchWordEdition(archive, slug) {
  const copy = copies.get(slug);
  const ids = [...archive.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  return ["en", "zh-Hans"].map(locale => {
    const zh = locale === "zh-Hans";
    let body = copy.parallel(selectLiteraryPairs(archive, zh), zh);
    const parts = copy.parts[locale];
    const phrases = new Map([...parts].reverse().concat(copy[locale]));
    body = body.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>|>([^<>]+)(?=<)/g, (node, source) => {
      if (source === undefined) {
        return '<p class="small" data-reader-source-note>' + (zh ? "原始结构化记录（保留源语言）" :
          "Original structured record (source languages retained)") + "</p>" + node;
      }
      const key = normalize(source);
      let translated = phrases.get(key);
      if (translated === undefined) {
        translated = key;
        for (const [from, to] of parts) translated = translated.replaceAll(from, to);
      }
      if (zh) translated = localizeResearchLabel(translated);
      return translated === key ? node : ">" + source.replace(/\S[\s\S]*\S|\S/, () => translated);
    });
    body = body.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi, "")
      .replace(/(<\/?)(h[2-5])\b/gi, (_, open, level) => open + "h" + (Number(level[1]) + 1));
    if (copy.imageLabels && !zh) {
      body = body.replace(/\balt="([^"]+)"/g, (attribute, label) =>
        copy.imageLabels.has(label) ? 'alt="' + copy.imageLabels.get(label) + '"' : attribute);
    }
    for (const id of ids) {
      const localized = "reading-" + locale + "-" + id;
      body = body.replaceAll('id="' + id + '"', 'id="' + localized + '"')
        .replaceAll('href="#' + id + '"', 'href="#' + localized + '"')
        .replace(/\b(aria-labelledby|aria-describedby|aria-controls)="([^"]+)"/g, (_, attribute, references) =>
          attribute + '="' + references.split(/\s+/).map(reference => reference === id ? localized : reference).join(" ") + '"');
    }
    return '<div class="reader-word-full" data-reader-copy lang="' + locale + '" data-reader-fragment-source><h2>' +
      copy.title[zh ? 1 : 0] + '</h2><p>' +
      (zh ? "简体中文阅读版。词形、来源题名及古籍引文保留原文；旧版研究保留其历史身份。" :
        "English reading edition. Recorded forms, source titles and classical quotations retain their original wording. Earlier research retains its historical status.") +
      '</p>' + body + '<p><a href="#word-source-archive">' +
      (zh ? "查看存档词条原文" : "View the original archived entry") + "</a></p></div>";
  }).join("\n");
}

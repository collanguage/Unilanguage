import { universeCopy } from "./reader-universe-word-copy.mjs";
import { manCopy } from "./reader-man-word-copy.mjs";
import { soundCopy } from "./reader-sound-word-copy.mjs";
import { languageCopy } from "./reader-language-word-copy.mjs";

const copies = new Map([
  ["universe", universeCopy], ["human", manCopy], ["sound", soundCopy], ["language", languageCopy],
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

export function researchWordEdition(archive, slug) {
  const copy = copies.get(slug);
  const ids = [...archive.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  return ["en", "zh-Hans"].map(locale => {
    const zh = locale === "zh-Hans";
    let body = copy.parallel(archive, zh);
    const phrases = new Map(copy[locale]);
    const parts = copy.parts[locale];
    body = body.replace(/>([^<>]+)</g, (node, source) => {
      const key = normalize(source);
      let translated = phrases.get(key);
      if (translated === undefined) {
        translated = key;
        for (const [from, to] of parts) translated = translated.replaceAll(from, to);
        if (zh) translated = localizeResearchLabel(translated);
      }
      return translated === key ? node : ">" + source.replace(/\S[\s\S]*\S|\S/, () => translated) + "<";
    });
    body = body.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi, "")
      .replace(/(<\/?)(h[2-5])\b/gi, (_, open, level) => open + "h" + (Number(level[1]) + 1));
    for (const id of ids) {
      const localized = "reading-" + locale + "-" + id;
      body = body.replaceAll('id="' + id + '"', 'id="' + localized + '"')
        .replaceAll('href="#' + id + '"', 'href="#' + localized + '"')
        .replace(/\b(aria-labelledby|aria-describedby)="([^"]+)"/g, (_, attribute, references) =>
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

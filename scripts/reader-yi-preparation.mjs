import { readFileSync } from "node:fs";

const register = JSON.parse(readFileSync(new URL("../data/yi-reader-preparation.json", import.meta.url), "utf8"));

export const yiPreparationTitle = ["Yi reader preparation", "彝文阅读准备", "Préparation de la lecture en yi"];
export const yiPreparationLink = ["Yi (translation pending)", "彝文（待翻译）", "Yi (traduction en attente)"];

const groups = [
  ["navigation", ["Navigation", "导航", "Navigation"]],
  ["home", ["Home", "首页", "Accueil"]],
  ["recommendation", ["Art recommendation form", "艺术推荐表单", "Formulaire de recommandation artistique"]],
];
const pending = ["Untranslated · native-speaker review pending", "待翻译 · 待母语者审校", "À traduire · révision par une personne de langue maternelle en attente"];

export function renderYiPreparation(copy, escapeHtml) {
  const sources = [
    ["National Ethnic Affairs Commission: overview of the Yi people (Chinese)", "国家民委：彝族概况（中文原文）", "Commission nationale des affaires ethniques : présentation des Yi (en chinois)", "https://www.neac.gov.cn/seac/ztzl/yz/gk.shtml"],
    ["Unicode 17.0 §18.7: Yi", "Unicode 17.0 第 18.7 节：彝文", "Unicode 17.0 §18.7 : yi", "https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-18/"],
    ["Unicode Yi Syllables chart", "Unicode 彝文音节字表", "Table des syllabes yi d’Unicode", "https://www.unicode.org/charts/PDF/UA000.pdf"],
    ["Nuosu SIL font license (SIL OFL)", "Nuosu SIL 字体许可（SIL OFL）", "Licence de la police Nuosu SIL (SIL OFL)", "fonts/yi-heritage-OFL.txt"],
  ];
  return `<section class="section yi-preparation" aria-labelledby="yi-preparation-title">
    <h1 id="yi-preparation-title">${copy(...yiPreparationTitle)}</h1>
    <p id="yi-preparation-status">${copy(
      "Translation pending. Yi is not an active reading mode. The five existing modes are available.",
      "彝文待翻译，阅读模式尚未开放。现有五种阅读模式可继续使用。",
      "Traduction en attente. Le mode de lecture en yi est indisponible. Les cinq modes actuels restent accessibles."
    )}</p>
    <p>${copy(
      "The first target is Standard Liangshan Yi (Nuosu), language tag ii. The initial register covers navigation, the homepage and the art recommendation form. A native speaker must review any proposed translation before publication.",
      "首期目标为规范凉山彝文（诺苏彝文），语言标签 ii。首批待译范围为导航、首页和艺术推荐表单。译文公开前须经母语者审校。",
      "La première cible est le yi standard du Liangshan (nuosu), étiquette ii. Le registre couvre la navigation, l’accueil et le formulaire de recommandation artistique. Une personne de langue maternelle doit réviser toute traduction avant sa publication."
    )}</p>
    <section aria-labelledby="yi-script-title">
      <h2 id="yi-script-title">${copy("Language and writing", "语言与文字", "Langue et écriture")}</h2>
      <p>${copy(
        "Yi and Chinese belong to the Sino-Tibetan language family. This linguistic relationship does not establish a common origin for Yi writing and Chinese characters. Standard Liangshan Yi is primarily a syllabary. The glyph samples display encoded syllables and do not establish pictographic meanings or a future space-language standard.",
        "彝语和汉语同属汉藏语系。这种语言亲缘关系不能证明彝文与汉字同源。规范凉山彝文主要是音节文字。以下字形仅展示编码音节，不能据此推断象形字义或未来航天语言标准。",
        "Le yi et le chinois appartiennent à la famille sino-tibétaine. Cette parenté linguistique n’établit pas une origine commune des écritures. Le yi standard du Liangshan est principalement un syllabaire. Les glyphes illustrent des syllabes codées, sans établir de sens pictographiques ni de future norme de langage spatial."
      )}</p>
      <ul class="yi-samples">
        <li><span class="yi-glyph" lang="ii">ꀀ</span> <code>U+A000</code> <span lang="en">YI SYLLABLE IT</span></li>
        <li><span class="yi-glyph" lang="ii">ꀁ</span> <code>U+A001</code> <span lang="en">YI SYLLABLE IX</span></li>
        <li><span class="yi-glyph" lang="ii">ꀂ</span> <code>U+A002</code> <span lang="en">YI SYLLABLE I</span></li>
      </ul>
      <p>${copy(
        "The locally bundled font subset covers the three samples shown here.",
        "本站随页面提供的本地字体子集覆盖上方三个示例字形。",
        "Le sous-ensemble de police fourni localement couvre les trois exemples ci-dessus."
      )}</p>
      <ul>${sources.map(([en, zh, fr, url]) => `<li><a href="${escapeHtml(url)}">${copy(en, zh, fr)}</a></li>`).join("")}</ul>
    </section>
    <section aria-labelledby="yi-queue-title">
      <h2 id="yi-queue-title">${copy("Translation register", "待译目录", "Registre de traduction")}</h2>
      <p>${copy("Source strings are preserved below. Use the keys when proposing wording.", "下方保留原文。提交译文建议时，可注明对应的键。", "Les textes sources sont conservés ci-dessous. Indiquez la clé si vous proposez une traduction.")}</p>
      ${groups.map(([prefix, title]) => `<details class="yi-preparation-queue">
        <summary>${copy(...title)}</summary>
        <ul>${register.items.filter(item => item.key.startsWith(prefix + ".")).map(item => `<li data-yi-key="${escapeHtml(item.key)}" data-yi-status="${escapeHtml(item.status)}">
          <code>${escapeHtml(item.key)}</code>
          <p>${copy(...pending)}</p>
          <p lang="en">${escapeHtml(item.source.en)}</p>
          <p lang="zh-Hans" data-reader-original-copy>${escapeHtml(item.source["zh-Hans"])}</p>
        </li>`).join("")}</ul>
      </details>`).join("")}
      <p><a href="data/yi-reader-preparation.json">${copy("View the register as JSON", "查看 JSON 待译目录", "Consulter le registre JSON")}</a></p>
    </section>
    <section aria-labelledby="yi-feedback-title">
      <h2 id="yi-feedback-title">${copy("Suggest wording or a correction", "提交译文或纠错建议", "Proposer une traduction ou une correction")}</h2>
      <p>${copy(
        "Use the existing feedback form. Include the key and any relevant source or regional usage. Suggestions go to private review. Publication requires separate permission and follows your chosen credit.",
        "请使用现有投稿表单，注明对应键，有出处或地区用法时可一并提供。建议先供私下审核，公开须征得单独同意，并按所选署名处理。",
        "Utilisez le formulaire existant. Indiquez la clé et, si possible, la source ou l’usage régional. L’examen est privé. La publication exige une autorisation distincte et respecte le nom choisi."
      )}</p>
      <p><a href="contribute.html">${copy("Open the general feedback form", "打开普通投稿表单", "Ouvrir le formulaire de contribution")}</a></p>
    </section>
  </section>`;
}

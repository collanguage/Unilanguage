import { readFileSync } from "node:fs";
import {renderYiTranslationResearch} from "./reader-yi-translation-research.mjs";
import { renderInternationalYi } from "./reader-yi-international.mjs";
import { scriptLocaleEnabled, scriptReadingCatalog } from "./reader-script-locales.mjs";

const yiEntries = Object.values(scriptReadingCatalog().metadata.ii);
const attestedCount = yiEntries.filter(e => e.status === "attested").length;
const draftCount = yiEntries.filter(e => e.status === "ai-draft").length;

const register = JSON.parse(readFileSync(new URL("../data/yi-reader-preparation.json", import.meta.url), "utf8"));

export const yiPreparationTitle = ["Sichuan Liangshan Yi", "四川规范凉山彝文", "Yi du Liangshan (Sichuan)"];
export const yiAttestedName = register.attestedName;

const groups = [
  ["navigation", ["Navigation", "导航", "Navigation"]],
  ["home", ["Home", "首页", "Accueil"]],
  ["recommendation", ["Art recommendation form", "艺术推荐表单", "Formulaire de recommandation artistique"]],
];
const pending = ["Untranslated · native-speaker review pending", "待翻译 · 待母语者审校", "À traduire · révision par une personne de langue maternelle en attente"];
const localeTitles = {en:["English", "英语", "Anglais"], zh:["Chinese", "汉语", "Chinois"], fr:["French", "法语", "Français"]};

export function renderYiPreparation(copy, escapeHtml) {
  const {attestedName} = register;
  const sections = [
    yiPreparationTitle,
    ["Introduction", "开篇说明", "Introduction"],
    ["Language and writing", "语言与文字", "Langue et écriture"],
    ["Encoding and sources", "编码与来源", "Codage et sources"],
    ["Yi vocabulary", "彝文词汇", "Vocabulaire yi"],
    ["Translation register", "待译目录", "Registre de traduction"],
    ["Feedback and contribution", "译文建议与投稿", "Suggestions et contributions"],
  ];
  const sources = [
    ["STEDT: index of Ma, Walters & Walters (2008), Nuosu Yi–Chinese–English Glossary (IPA; inferred written forms are drafts)", "STEDT：马林英等（2008）《彝汉英常用词词汇》索引（原始音标；推导字形属于初稿）", "STEDT : index du glossaire nuosu–chinois–anglais (2008 ; API, graphies déduites provisoires)", "https://stedtdb.johnblowe.com/gnis?lexicon.lgid=1962"],
    ["Liangshan Yi Lessons: phonetic and romanization guide", "凉山彝语课程：语音与拼音对照", "Cours de yi du Liangshan : phonétique et romanisation", "https://www.minzuyuyan.com/sites/default/files/pdfs/LiangshanYiLessonsUnicode.pdf"],
    ["Liangshan Yi–Chinese electronic lexicon (community entries)", "凉山规范彝文彝汉电子词典（含网友贡献词条）", "Lexique électronique yi du Liangshan–chinois (contributions)", "https://www.yixueyanjiu.com/dict/"],
    ["Standardized Yunnan Yi guide", "云南规范彝文专栏", "Guide du yi normalisé du Yunnan", "yunnan-yi.html"],
    ["History of the Yi script standardization plan (Chinese)", "中国民族文化资源库：《彝文规范方案》诞生的历史过程", "Histoire de la normalisation de l’écriture yi (en chinois)", "https://www.minwang.com.cn/mzwhzyk/674771/682248/682251/730974/index.html"],
    ["Sichuan Yi indexing proposal (L2/24-096, §10)", "四川彝文索引提案（L2/24-096，第 10 节）", "Proposition d’indexation du yi du Sichuan (L2/24-096, §10)", "https://www.unicode.org/L2/L2024/24096-sichuan-yi-index.pdf"],
    ["Yi name spelling in the Yi script article", "彝文名称写法（英文彝文条目）", "Graphie du nom yi dans l’article sur l’écriture yi", attestedName.source],
    ["Unicode 17.0 character data", "Unicode 17.0 字符数据", "Données de caractères Unicode 17.0", attestedName.codePointSource],
    ["National Ethnic Affairs Commission: overview of the Yi people (Chinese)", "国家民委：彝族概况（中文原文）", "Commission nationale des affaires ethniques : présentation des Yi (en chinois)", "https://www.neac.gov.cn/seac/ztzl/yz/gk.shtml"],
    ["Unicode 17.0 §18.7: Yi", "Unicode 17.0 第 18.7 节：彝文", "Unicode 17.0 §18.7 : yi", "https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-18/"],
    ["Unicode Yi Radicals chart", "Unicode 彝文部首字表", "Table des radicaux yi d’Unicode", "https://www.unicode.org/Public/17.0.0/charts/PDF/UA490.pdf"],
    ["Yi materials in the Unilanguage Heritage Registry", "本站符号遗产登记库的彝文资料", "Ressources yi du registre patrimonial d’Unilanguage", "space-language.html#heritage-yi"],
    ["Unicode Yi Syllables chart", "Unicode 彝文音节字表", "Table des syllabes yi d’Unicode", "https://www.unicode.org/Public/17.0.0/charts/PDF/UA000.pdf"],
    ["Nuosu SIL font license (SIL OFL)", "Nuosu SIL 字体许可（SIL OFL）", "Licence de la police Nuosu SIL (SIL OFL)", "fonts/yi-heritage-OFL.txt"],
  ];
  return `<section class="section yi-preparation" aria-labelledby="yi-preparation-title">
    <h1 id="yi-preparation-title">${copy(...yiPreparationTitle)} <span class="yi-reader-name" lang="ii">${escapeHtml(attestedName.text)}</span></h1>
    <p>${copy("Attested name for Yi writing. The page title and sections are awaiting translation.",
      "上方是有出处的彝文名称。本页标题与各栏译文仍待核对。",
      "Nom attesté de l’écriture yi. Le titre et les rubriques restent à traduire.")}</p>
    <p id="yi-preparation-status">${copy(
      "The Sichuan Yi draft is incomplete. Existing reading modes remain available.",
      "四川彝文初稿尚未完成。现有阅读模式可继续使用。",
      "La version provisoire du yi du Sichuan est incomplète. Les modes actuels restent accessibles."
    )}</p>
    <p>${copy(
      "The first target is Standard Liangshan Yi (Nuosu), language tag ii. The initial register covers navigation, the homepage and the art recommendation form. Draft translations may be read with a warning that they are unreviewed and may contain errors.",
      "首期目标为规范凉山彝文（诺苏彝文），语言标签 ii。首批待译范围为导航、首页和艺术推荐表单。初稿可以在明确标注未经审校、可能存在错误的情况下供读者参考。",
      "La première cible est le yi standard du Liangshan (nuosu), étiquette ii. Le registre couvre la navigation, l’accueil et le formulaire de recommandation artistique. Les traductions provisoires peuvent être lues avec un avertissement signalant leur absence de révision et les erreurs possibles."
    )}</p>
    <section aria-labelledby="yi-edition-purpose">
      <h2 id="yi-edition-purpose">${copy("Purpose of the Yi reading edition","彝文阅读版的目的","Objectif de l’édition de lecture en yi")}</h2>
      <p>${copy("The Yi reading edition makes the author's English–Chinese semantic research accessible to Yi readers. Translation does not imply that Yi participates in every proposed mapping. Separately, regional Yi vocabulary and writing traditions are research resources for exploring future shared symbolic communication, including possible space applications. No space-language standard or historical relationship is asserted by the translation.","彝文阅读版旨在让彝文读者阅读作者关于英汉可能共通语义的研究。翻译不意味着彝文参与每一项原有映射。地区彝语词汇、文字与传统另作独立研究资料，供探索未来共通符号交流（包括可能的航天应用）参考。译文不构成历史同源或航天语言标准的证明。","L’édition en yi rend accessibles les recherches sémantiques anglais-chinois de l’auteur. La traduction n’implique pas que le yi participe à chaque rapprochement proposé. Les lexiques et écritures régionaux sont des ressources distinctes pour explorer une communication symbolique commune future, y compris d’éventuelles applications spatiales. La traduction ne prouve ni parenté historique ni norme spatiale.")}</p>
    </section>
    <section id="yi-locale-names" aria-labelledby="yi-locale-names-title">
      <h2 id="yi-locale-names-title">${copy("Source-checked language names", "已核对来源的语言名称", "Noms de langues vérifiés dans la source")}</h2>
      <p>${copy("These three Yi names are recorded in Unicode CLDR locale data. They identify languages; they do not enable a complete Yi interface or provide translations for other headings.", "以下三个彝文名称已与 Unicode CLDR 本地化数据核对。它们表示语言名称，不代表完整彝文界面已经开放，也不用于推导其他栏目译文。", "Ces trois noms yi sont attestés dans les données Unicode CLDR. Ils désignent des langues et n’activent pas une interface complète en yi ni la traduction des autres rubriques.")}</p>
      <ul>${register.localeNames.items.map(item => `<li data-yi-locale="${escapeHtml(item.code)}">${copy(...localeTitles[item.code])}：<span class="yi-locale-name" lang="ii" data-reader-original-copy>${escapeHtml(item.text)}</span> <code>${escapeHtml(item.code)}</code></li>`).join("")}</ul>
      <p><a href="${escapeHtml(register.localeNames.source)}">${copy("Unicode CLDR: Sichuan Yi language names (ii.xml)", "Unicode CLDR：四川彝语语言名称（ii.xml）", "Unicode CLDR : noms de langues en yi du Sichuan (ii.xml)")}</a></p>
      <p>${copy("The Language Book Explorer, Search and comparison, Learning guides and other interface translations remain pending native-speaker review.", "语言书浏览器、检索与比较、学习导览及其他界面译文仍待翻译与母语者审校。", "Les traductions de l’explorateur du livre des langues, de la recherche et comparaison, des guides d’apprentissage et des autres éléments restent en attente de traduction et de révision par une personne de langue maternelle.")}</p>
    </section>
    <section aria-labelledby="yi-script-title">
      <h2 id="yi-script-title">${copy("Language and writing", "语言与文字", "Langue et écriture")}</h2>
      <p>${copy(
        "Yi and Chinese belong to the Sino-Tibetan language family. This linguistic relationship does not establish a common origin for Yi writing and Chinese characters. Standard Liangshan Yi is primarily a syllabary. The glyph samples display encoded syllables and do not establish pictographic meanings or a future space-language standard.",
        "彝语和汉语同属汉藏语系。这种语言亲缘关系不能证明彝文与汉字同源。规范凉山彝文主要是音节文字。以下字形仅展示编码音节，不能据此推断象形字义或未来航天语言标准。",
        "Le yi et le chinois appartiennent à la famille sino-tibétaine. Cette parenté linguistique n’établit pas une origine commune des écritures. Le yi standard du Liangshan est principalement un syllabaire. Les glyphes illustrent des syllabes codées, sans établir de sens pictographiques ni de future norme de langage spatial."
      )}</p>
      <p>${copy(
        "Unicode defines the Yi Syllables block (U+A000–U+A48F) and Yi Radicals block (U+A490–U+A4CF). The encoded standardized syllabary is for the Liangshan variety. The standard covers that variety specifically. Unicode character names identify encoded syllables in romanized form.",
        "Unicode 的彝文音节区块为 U+A000–U+A48F，彝文部首区块为 U+A490–U+A4CF。编码的规范音节文字适用于凉山方言。Unicode 字符名称用罗马字标识编码音节。",
        "Unicode définit les blocs Syllabes yi (U+A000–U+A48F) et Radicaux yi (U+A490–U+A4CF). Le syllabaire standard codé s’applique à la variété du Liangshan. Les noms Unicode identifient les syllabes codées sous une forme romanisée."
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
    <section aria-labelledby="yi-vocabulary-title">
      <h2 id="yi-vocabulary-title">${copy("Yi vocabulary in preparation","彝文词汇准备","Vocabulaire yi en préparation")}</h2>
      <p>${copy(`The working catalogue contains ${attestedCount} source-linked lexical or interface records and ${draftCount} AI-draft records. These counts are records, not unique words. Native-speaker review remains pending; historical archive glosses are available only in the draft reader edition.`,
        `工作目录已有 ${attestedCount} 项有出处的词汇或界面记录及 ${draftCount} 项 AI 初稿记录（记录数，不等于独立词数）。母语者审校仍待完成；历史词汇释义仅在阅读初稿版提供。`,
        `Le catalogue de travail contient ${attestedCount} entrées lexicales ou d’interface avec source et ${draftCount} brouillons IA. Il s’agit d’entrées, non de mots uniques. La révision par une personne de langue maternelle reste nécessaire ; les gloses historiques sont réservées à la version provisoire.`)}</p>
      ${scriptLocaleEnabled("ii") ? `<p><a href="legacy-language-book.html?ui=ii">${copy("Browse the historical vocabulary (draft edition)", "浏览历史词汇（初稿版）", "Consulter le vocabulaire historique (version provisoire)")}</a></p>
      <p><a href="data/reader-script-coverage-preview.json">${copy("Page-by-page translation coverage", "逐页翻译覆盖报告", "Couverture de traduction par page")}</a> · <a href="data/reader-script-queue-preview.json">${copy("Pending translation queue", "待译原文清单", "File des textes à traduire")}</a></p>
      <p>${copy("The inventory counts only marked source strings. Nested content, dynamic interfaces, historical notes and native review still need separate work.", "覆盖报告仅统计已标记的原文片段。嵌套内容、动态界面、历史原稿及母语者审校仍需另行处理。", "Le rapport ne compte que les segments sources balisés. Les contenus imbriqués, les interfaces dynamiques, les notes historiques et la révision native restent à traiter.")}</p>` : ""}
    </section>
    ${scriptLocaleEnabled("ii") ? "<!-- yi reader coverage summary -->" : ""}
    <section aria-labelledby="yi-queue-title">
      <h2 id="yi-queue-title">${copy("Translation register", "待译目录", "Registre de traduction")}</h2>
      <p>${copy("Source strings are preserved below. Use the keys when proposing wording.", "下方保留原文。提交译文建议时，可注明对应的键。", "Les textes sources sont conservés ci-dessous. Indiquez la clé si vous proposez une traduction.")}</p>
      <details class="yi-preparation-queue" id="yi-page-translation">
        <summary>${copy("This page’s translation queue", "本页待译清单", "Traductions en attente pour cette page")}</summary>
        <ul>${register.pagePending.map((key,index) => `<li><code>${escapeHtml(key)}</code> ${copy(...sections[index])} · ${copy(...pending)}</li>`).join("")}</ul>
      </details>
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
    ${renderInternationalYi(copy,escapeHtml)}
    ${renderYiTranslationResearch(copy,escapeHtml)}
    <section aria-labelledby="yi-feedback-title">
      <h2 id="yi-feedback-title">${copy("Suggest wording or a correction", "提交译文或纠错建议", "Proposer une traduction ou une correction")}</h2>
      <p>${copy(
        "Use the existing feedback form. Speakers and readers of Yi can suggest wording or send a source link. Include the key when relevant and identify the regional usage if known. Suggestions go to private review. Publication requires separate permission and follows your chosen credit.",
        "请使用现有投稿表单，欢迎懂彝文的使用者推荐译文或资料链接。有对应键或已知地区用法时，请一并注明。建议先供私下审核，公开须征得单独同意，并按所选署名处理。",
        "Utilisez le formulaire existant. Les personnes qui connaissent le yi peuvent proposer une traduction ou envoyer un lien. Indiquez la clé et l’usage régional lorsqu’ils sont connus. L’examen est privé. La publication exige une autorisation distincte et respecte le nom choisi."
      )}</p>
      <p><a href="contribute.html">${copy("Open the general feedback form", "打开普通投稿表单", "Ouvrir le formulaire de contribution")}</a></p>
    </section>
  </section>`;
}




import {renderUnifiedLanguageBook} from './reader-language-book-unified.mjs';
import {presentAuthorCollections} from './reader-author-presentation.mjs';
import {renderLibraryIndex, renderLibraryPage} from './reader-legacy-library.mjs';
import { renderLegacyVocabulary } from "./reader-legacy-vocabulary.mjs";
import { renderArchiveIndex, renderArchivePage, localizeLegacySourceLinks, legacyCitationDestinations } from "./reader-legacy-archive.mjs";
import { renderYunnanYi, yunnanYiTitle } from "./reader-yunnan-yi.mjs";
import { renderBookCommunity } from "./reader-book-community.mjs";
import { renderYiPreparation, yiPreparationTitle } from "./reader-yi-preparation.mjs";
import { artTitle, renderArtOverview, renderWordArt } from "./reader-art-associations.mjs";
import { inspirationCategoryLink, inspirationTitle, renderInspiration } from "./reader-inspiration.mjs";
import { contributionTitle, renderContributionPage } from "./reader-contribution.mjs";
import { frenchPhrases } from "./reader-french.mjs";
import { integrateScriptLocales } from "./reader-script-locales.mjs";
import { skyWordEdition } from "./reader-sky-word-edition.mjs";
import { hasResearchWordEdition, researchWordEdition } from "./reader-research-word-editions.mjs";
import { localizeDiachronicReader } from "./reader-diachronic-edition.mjs";
import { focusedWordEdition } from "./reader-focused-word-editions.mjs";
import { filWordEdition } from "./reader-fil-word-edition.mjs";
import { hasPipelineWordEdition, pipelineWordEdition } from "./reader-pipeline-word-editions.mjs";
import { hasStructuralWordEdition, structuralWordEdition } from "./reader-structural-word-editions.mjs";
import { applyReaderCollections, authorVocabulary, readerCollections, sortVocabulary, syncDictionaryAlphabet } from "./reader-collections.mjs";
import { localizeLegacyMapper } from "./reader-mapper-edition.mjs";
import { integrateDictionaryCardGroups, localizeDictionaryPage, localizeDictionaryScript, localizeSpecialDictionaryCard } from "./reader-dictionary-edition.mjs";
import { hypothesisLabEdition } from "./reader-hypothesis-lab-edition.mjs";
import { productionReaderTranslations } from "./reader-production-translations.mjs";
import { localizeCandidateReviewPage, localizeCandidateReviewScript } from "./reader-candidate-review-edition.mjs";
import { localizeDecisionPage, localizeDecisionScript } from "./reader-review-decisions-edition.mjs";
import { mappingFrameworkEdition } from "./reader-mapping-framework-edition.mjs";
import { humanExperimentEdition } from "./reader-human-experiment-edition.mjs";
import path from "node:path";
import { localizeReaderPage } from "./reader-localized-pages.mjs";
import { readerWordEntries, renderReaderWord } from "./reader-word-editions.mjs";
import { humanPreregistrationEdition } from "./reader-human-preregistration-edition.mjs";
import { skyEvaluationEdition } from "./reader-sky-edition.mjs";
import { waterPreregistrationEdition } from "./reader-water-preregistration-edition.mjs";
import { aiAnnotationEdition } from "./reader-ai-annotation-edition.mjs";
import { waterExperimentEdition } from "./reader-water-experiment-edition.mjs";
import { dataEdition, graphEdition } from "./reader-public-index-editions.mjs";
import { evidenceEdition, templateEdition } from "./reader-evidence-and-template-editions.mjs";
import { blindPipelineEdition } from "./reader-blind-pipeline-edition.mjs";
import { evaluationEdition } from "./reader-evaluation-edition.mjs";
import { objectReviewEdition } from "./reader-object-review-edition.mjs";
import { protocolEditions } from "./reader-protocol-editions.mjs";
import { languageIndexEditions } from "./reader-language-index-editions.mjs";
import { resultRecord, releaseRecord } from "./reader-experiment-results.mjs";
import { implementationRecord } from "./reader-experiment-implementation.mjs";
import { soundChapter } from "./reader-sound-chapter.mjs";
import { readerGuides, readerHeadings } from "./reader-guides.mjs";

const destinations = [
  ["index.html", "Home", "首页"],
  ["dictionary.html", "Dictionary", "词典", "Dictionnaire"],
  ["book.html", "Language Book Explorer", "语言书浏览器"],
  ["semantic-mapper.html", "Semantic Mapper", "语义映射器"],
  ["book.html#learning-title", "Learning", "学习导览"],
  ["space-language.html", "Space Language", "航天语言"],
  ["author-hub.html", "Jinkai Liu’s Language, Vocabulary & Ideas", "劉金凱语言词汇与思想", "Langue, vocabulaire et idées de Jinkai Liu"],
  ["app/", "App", "应用"],
];
const participationDestinations = [
  ["art-associations.html", ...artTitle],
  ["inspiration.html", ...inspirationTitle],
];
const bookScope = [
  "The interface and learning guides follow your language selection. Recorded forms, source titles and research text without a translation remain in their original languages.",
  "操作界面和学习导览随语言切换。已收录词形、来源标题及缺少译文的研究内容保留原文。",
];

function escapeHtml(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
  return value.replace(/[&<>"]/g, (character) => entities[character]);
}

function bilingual(english, chinese, renderText = escapeHtml, french) {
  return '<span data-reader-text' + (french ? ' data-reader-has-fr' : '') + '><span lang="en">' + renderText(english) +
    '</span><span class="reader-separator"> · </span><span lang="zh-Hans">' +
    renderText(chinese) + '</span>' + (french ? '<span lang="fr" data-reader-fr-copy>' + renderText(french) + '</span>' : '') + '</span>';
}

const artCopy = ([en, zh, fr]) => bilingual(en, zh, escapeHtml, fr);
const artEntries = sortVocabulary(
  authorVocabulary([...readerWordEntries.values()]),
  entry => entry.primary_mapping.source.word, entry => entry.id
);
const artPages = new Set(artEntries.map(entry => entry.page));

function homeBrowseGuide() {
  const copy = ([en, zh, fr]) => bilingual(en, zh, escapeHtml, fr);
  const cards = [
    ["book.html",
      ["Language Book Explorer", "语言书浏览器", "Explorateur du Livre des langues"],
      ["Search entries in the Language Book and compare meanings, proposed mappings and evidence side by side.",
        "检索语言书已收录的词条，并排比较词义、拟议映射和证据。",
        "Recherchez des entrées du livre des langues et comparez côte à côte les sens, les correspondances proposées et les éléments de preuve."]],
    ["collanguage.html",
      ["Jinkai Liu’s Vocabulary", "劉金凱词汇", "Collection lexicale de Jinkai Liu"],
      ["Browse Jinkai Liu’s vocabulary collection from A to Z and read the original entries.",
        "按 A–Z 浏览劉金凱署名的作者词汇集，阅读原词条。",
        "Parcourez de A à Z la collection de vocabulaire signée Jinkai Liu et lisez les entrées originales."]],
    ["semantic-mapper.html",
      ["Semantic Mapper", "语义映射器", "Cartographe sémantique"],
      ["Look up a recorded word form. See separate statuses for standard translations, proposed mappings, historical relationships and experiments. The Mapper distinguishes Language Book entries from unpublished records in the separate candidate collection.",
        "输入已收录的词形，分别查看通用译义、拟议映射、历史关系和实验状态。映射器区分语言书词条与独立候选库中的未发表记录。",
        "Saisissez une forme répertoriée pour consulter les statuts distincts de la traduction standard, des correspondances proposées, des liens historiques et des expériences. Le cartographe distingue les entrées du livre des langues des fiches inédites du corpus distinct des candidats."]],
  ];
  return `<section class="section home-browse-guide" aria-labelledby="home-browse-title">
    <h2 id="home-browse-title">${copy(["Where to start", "从哪里开始", "Par où commencer ?"])}</h2>
    <div class="cards home-browse-cards">
      ${cards.map(([href, title, description]) => `<article class="card">
        <h3><a href="${href}">${copy(title)}</a></h3>
        <p>${copy(description)}</p>
      </article>`).join("\n")}
    </div>
    <p class="small">${copy([
      "These tools share some records. Inclusion alone does not establish a common origin.",
      "这些入口共享部分资料。收录本身不能证明词语同源。",
      "Ces outils partagent certaines fiches. Leur inclusion ne suffit pas à établir une origine commune.",
    ])}</p>
  </section>`;
}

function homeSiteDirectory() {
  const copy = ([en, zh, fr]) => bilingual(en, zh, escapeHtml, fr);
  const sections = [
    ["dictionary.html", ["Dictionary", "词典", "Dictionnaire"], [
      "Browse the A–Z index of all Language Book entries and the separate candidate index. Follow each record to its status and sources.",
      "按 A–Z 查阅全部语言书词条和独立候选，查看记录状态和出处。",
      "Parcourez de A à Z les entrées du Livre des langues et l’index distinct des candidats, puis consultez leurs statuts et leurs sources.",
    ]],
    ["book.html", ["Language Book Explorer", "语言书浏览器", "Explorateur du Livre des langues"], [
      "Search in English, Chinese or French and compare two entries side by side.",
      "用英语、汉语或法语检索，并排比较两个词条。",
      "Recherchez en anglais, en chinois ou en français et comparez deux fiches côte à côte.",
    ]],
    ["semantic-mapper.html", ["Semantic Mapper", "语义映射器", "Cartographe sémantique"], [
      "Look up a word form and check the separate statuses of standard translations, proposed mappings, historical relationships and experiments.",
      "按词形查询，分别查看通用译义、拟议映射、历史关系和实验状态。",
      "Recherchez une forme et consultez séparément les statuts des traductions standard, des correspondances proposées, des liens historiques et des expériences.",
    ]],
    ["collanguage.html", ["Jinkai Liu’s Vocabulary", "劉金凱词汇", "Collection lexicale de Jinkai Liu"], [
      "Read records credited to Jinkai Liu and check the research status of each record separately.",
      "阅读劉金凱署名的词条，逐条查看各自的研究状态。",
      "Lisez les fiches attribuées à Jinkai Liu et consultez le statut de recherche propre à chacune.",
    ]],
    ["data-foundation.html", ["Data Foundation", "数据基础", "Fondations des données"], [
      "See how sources and records are structured and how Language Book entries differ from separate candidates.",
      "了解来源和记录怎样组织，以及语言书词条与独立候选的身份区别。",
      "Découvrez comment les sources et les fiches sont structurées, et comment distinguer les entrées du Livre des langues des candidats de l’index distinct.",
    ]],
    ["protocol.html", ["Protocol Book", "协议书", "Livre des protocoles"], [
      "Read the rules for recording and evaluating semantic mappings.",
      "查阅记录和评估语义映射的规则。",
      "Consultez les règles de documentation et d’évaluation des correspondances sémantiques.",
    ]],
    ["hypothesis-lab.html", ["Hypothesis Lab", "假说实验室", "Laboratoire d’hypothèses"], [
      "See which hypotheses are being tested, how to test them and what their evidence can support.",
      "了解待检验的假说、检验方法和证据能支持的范围。",
      "Découvrez les hypothèses à vérifier, les méthodes de mise à l’épreuve et la portée des éléments de preuve.",
    ]],
    ["translation-protocol.html", ["Translation Protocol Lab", "翻译协议实验室", "Laboratoire du protocole de traduction"], [
      "Explore translation experiments, methods and case evaluations.",
      "查阅翻译实验、方法与案例评测。",
      "Explorez les expériences de traduction, leurs méthodes et les évaluations de cas.",
    ]],
    ["graph.html", ["Knowledge Graph", "知识图谱", "Graphe de connaissances"], [
      "Follow links between recorded concepts and project pages. Check the linked entries and sources for the evidence behind each connection.",
      "沿图谱浏览已收录概念和相关页面，查阅关联词条与出处，核对每条连接的依据。",
      "Suivez les liens entre les concepts répertoriés et les pages du projet. Consultez les fiches et les sources associées pour vérifier les éléments qui étayent chaque lien.",
    ]],
    ["book.html#learning-title", ["Learning Guide", "学习导览", "Guide de lecture"], [
      "Find a suggested reading order for the entries, protocols and evaluation cases.",
      "按建议顺序阅读词条、协议和评测案例。",
      "Suivez un ordre de lecture conseillé pour les fiches, les protocoles et les études de cas.",
    ]],
    ["space-language.html", ["Space Language", "航天语言", "Langage spatial"], [
      "Explore symbol exercises, writing heritage, and shared research and discussion.",
      "了解符号实验、文字遗产与共同研究讨论。",
      "Découvrez les exercices sur les symboles, le patrimoine des écritures, la recherche collaborative et les échanges.",
    ]],
    ["app/", ["App", "应用", "Application"], [
      "Find installation instructions and a shortcut to word lookup.",
      "查看安装说明，快速进入词形检索。",
      "Consultez les instructions d’installation et accédez rapidement à la recherche de mots.",
    ]],
    ["art-associations.html", artTitle, [
      "Explore music and visual art through word entries and author proposals.",
      "从词条与作者提案出发，探索音乐与视觉艺术。",
      "Explorez la musique et les arts visuels à partir des mots et des propositions de l’auteur.",
    ]],
    ["inspiration.html", inspirationTitle, [
      "Learn about sharing unverified personal ideas under a pseudonym.",
      "了解如何用化名分享未验证的个人构想。",
      "Découvrez le partage sous pseudonyme d’idées personnelles non vérifiées.",
    ]],
    ["community-research.html", ["Community Research", "社区研究", "Recherche communautaire"], [
      "Read community studies published after editorial review with the author’s permission and chosen credit.",
      "阅读经编辑审核、获作者授权并按其意愿署名的社区研究。",
      "Lisez les recherches communautaires publiées après examen éditorial, avec l’accord et le nom choisi par l’auteur.",
    ]],
    ["research-contribute.html", ["Submit Research", "研究投稿", "Soumettre une recherche"], [
      "Send a study or paper link for private review. Publication requires your separate permission and chosen author credit.",
      "提交研究正文或论文链接供私下审核。公开须另行征得你的同意，并保留所选作者署名。",
      "Envoyez une étude ou un lien vers un article pour examen privé. La publication exige votre autorisation distincte et le nom d’auteur de votre choix.",
    ]],
    ["contribute.html", ["Online Contributions", "在线投稿", "Contributions en ligne"], [
      "Send suggestions for private review. Submissions are never published automatically.",
      "提交建议供私下审核。投稿不会自动发表。",
      "Envoyez des suggestions pour examen privé. Les contributions ne sont jamais publiées automatiquement.",
    ]],
  ];
  return `<section class="section home-site-directory" aria-labelledby="home-site-directory-title">
    <h2 id="home-site-directory-title">${copy(["Website Sections", "网站栏目说明", "Rubriques du site"])}</h2>
    <ul class="home-site-directory-list" role="list">
      ${sections.map(([href, title, description]) => `<li>
        <h3><a href="${href}">${copy(title)}</a></h3>
        <p>${copy(description)}</p>
      </li>`).join("\n")}
    </ul>
    <p class="small">${copy([
      "AI tools for mapping and evaluation are planned. There is no standalone AI tool on the site yet.",
      "用于映射和评估的人工智能工具仍在规划中，本站目前没有独立的人工智能工具。",
      "Des outils d’IA pour la mise en correspondance et l’évaluation sont envisagés. Le site ne propose pas encore d’outil d’IA autonome.",
    ])}</p>
  </section>`;
}

function homeParticipation() {
  const copy = ([en, zh, fr]) => bilingual(en, zh, escapeHtml, fr);
  const topics = [
    [["Vocabulary", "词汇与词条", "Vocabulaire et entrées"], [
      "For the dictionary, Language Book Explorer and Semantic Mapper, readers can suggest new words, report errors or add evidence for review before inclusion.",
      "词典、语言书浏览器和语义映射器接受新词建议、纠错和证据补充，经审核后决定是否收录。",
      "Pour le dictionnaire, l’explorateur et le cartographe, vous pouvez proposer des mots, de signaler des erreurs ou d’apporter des preuves examinées avant toute inclusion.",
    ]],
    [["Space language", "航天语言", "Langage spatial"], [
      "The Space Language Initiative and its discussion page welcome contributions about symbol and writing-system designs and how readers interpret them.",
      "航天语言计划及讨论版接受符号和文字设计建议，以及不同读者如何理解这些设计的反馈。",
      "L’initiative de langage spatial et sa page de discussion accueillent des propositions de symboles et de systèmes d’écriture, ainsi que des échanges sur leur interprétation.",
    ]],
    [["Research", "研究", "Recherche"], [
      "For the Protocol Book, Hypothesis Lab and other research pages, readers can supply sources, challenge claims or suggest tests. Accepted changes are documented.",
      "协议书、假说实验室等研究页接受来源补充、质疑和检验建议。采纳的修改会留记录。",
      "Pour le Livre des protocoles, le Laboratoire d’hypothèses et les autres pages de recherche, vous pouvez ajouter des sources, de contester des affirmations ou de proposer des tests. Les modifications retenues sont consignées.",
    ]],
    [["Jinkai Liu’s Vocabulary", "劉金凱词汇", "Collection lexicale de Jinkai Liu"], [
      "You can give feedback on Jinkai Liu’s collection. The original entries retain their author credit.",
      "欢迎对劉金凱词汇提供反馈。原词条保留原作者署名。",
      "Les retours sur la collection de Jinkai Liu sont les bienvenus. Les entrées originales conservent leur attribution à l’auteur.",
    ]],
  ];
  return `<section class="section home-participation" aria-labelledby="home-participation-title">
    <h2 id="home-participation-title">${copy(["How to contribute", "如何参与", "Comment contribuer ?"])}</h2>
    <p class="home-participation-status">${copy([
      "When Inspiration Square is open, you can preview and confirm a public share. Automated checks may send it to private review. Formal research submissions and editorial suggestions go to private review first.",
      "灵感广场开放时，你可以预览并确认公开分享，规则筛查触发时会转入私下待审。正式研究投稿和编辑建议先交由编辑私下审核。",
      "Lorsque la Place des idées est ouverte, vous pouvez prévisualiser et confirmer un partage public. Les contrôles automatiques peuvent l’orienter vers un examen privé. Les recherches et les suggestions éditoriales passent d’abord par un examen privé.",
    ])}</p>
    <div class="cards">
      ${topics.map(([title, description]) => `<article class="card">
        <h3>${copy(title)}</h3>
        <p>${copy(description)}</p>
      </article>`).join("\n")}
    </div>
    <p>${copy([
      "For editorial contributions selected for publication, we retain sources and follow your credit preferences. Inspiration Square accepts anonymous or pseudonymous shares. Keep sensitive personal information private.",
      "获选公开的编辑类投稿会保留来源，并按投稿者意愿署名。灵感广场可使用化名或匿名分享。请勿分享个人敏感信息。",
      "Pour les contributions éditoriales retenues, les sources sont conservées et vos préférences d’attribution sont respectées. Sur la Place des idées, le partage est possible sous pseudonyme ou anonymement. Gardez les données personnelles sensibles privées.",
    ])}</p>
    <p><a class="btn" href="inspiration.html#share-idea">${copy(["Visit Inspiration Square", "查看灵感广场", "Voir la Place des idées"])}</a></p>
    <p><a class="btn" href="contribute.html">${copy(["Open the contribution form", "打开在线投稿表单", "Ouvrir le formulaire de contribution"])}</a></p>
    <p><a href="community-research.html">${copy(["Community Research", "社区研究", "Recherche communautaire"])}</a>
    · <a href="research-contribute.html">${copy(["Submit Research", "研究投稿", "Soumettre une recherche"])}</a></p>
    <p><a href="space-language.html#community">${copy([
      "Try the offline space-language exercise",
      "试做航天语言离线练习",
      "Essayer l’exercice de langage spatial hors ligne",
    ])}</a></p>
  </section>`;
}

function readerAppearance() {
  const options = [
    ["navy", "Deep blue (default)", "深蓝（默认）"],
    ["light", "Light palette", "浅色"],
    ["warm", "Warm palette", "暖色"],
    ["abstract", "Abstract colors", "抽象彩色"],
    ["black", "Black", "黑色"],
  ];
  return '<label class="reader-appearance" hidden>' + bilingual("Appearance", "外观") +
    '<select data-reader-theme-picker>' + options.map(([value, en, zh]) =>
      '<option value="' + value + '" data-reader-en="' + en + '" data-reader-zh="' + zh + '">' + en + '</option>').join("") +
    '</select></label>';
}

// Only same-source destinations verified against the cited entry or chart.
const collectionViews = readerCollections(bilingual, escapeHtml);

const citationDestinations = Object.fromEntries([
  ["https://www.ccdi.gov.cn/lswhn/wenhua/wenyuan/201907/t20190719_27179.html", "https://m.ccdi.gov.cn/content/bf/8f/46779.html"],
  ["https://www.cnrtl.fr/etymologie/avance//1", "https://www.cnrtl.fr/etymologie/avance"],
  ["https://www.cnrtl.fr/etymologie/bande//1", "https://www.cnrtl.fr/etymologie/bande/nom"],
  ["https://www.cnrtl.fr/etymologie/dôme//1", "https://www.cnrtl.fr/etymologie/d%C3%B4me"],
  ["https://www.cnrtl.fr/etymologie/son/substantif", "https://www.cnrtl.fr/etymologie/son/nom"],
  ["https://www.cnrtl.fr/lexicographie/couvent", "https://www.cnrtl.fr/definition/couvent"],
  ["https://www.cnrtl.fr/lexicographie/fil", "https://www.cnrtl.fr/definition/fil"],
  ["https://www.unicode.org/charts/PDF/U12000.pdf", "https://www.unicode.org/Public/17.0.0/charts/PDF/U12000.pdf"],
  ["https://www.unicode.org/charts/PDF/U13000.pdf", "https://www.unicode.org/Public/17.0.0/charts/PDF/U13000.pdf"],
].map(([source, target]) => [new URL(source).href, target]));

const citationCheckDate = "2026-11-29";
const unavailable = ["Access unverified (HTTP 503)", "未能核验访问（HTTP 503）"];
const accepted = ["Page content unverified (HTTP 202)", "未能核验页面内容（HTTP 202）"];
const citationChecks = [
  ["https://wgyxy.hznu.edu.cn/upload/resources/file/2024/05/21/7831668.pdf",
    "Original PDF unavailable (HTTP 404). The journal provides the matching article’s abstract. The original excerpt could not be compared.",
    "原 PDF 链接不可用（HTTP 404）。期刊官网提供相符论文的摘要。原摘录未能比对。",
    "https://jfl.shisu.edu.cn/cn/article/id/764"],
  ["https://hyxx.ybu.edu.cn/__local/7/C2/B4/B9FFCC77DBF06FCD7ED14B8B6FF_46734805_83316.pdf", ...unavailable],
  ["https://doi.org/10.1093/OED/1334429577", ...accepted],
  ["https://www.degruyterbrill.com/document/doi/10.1515/9783110889598-002/html",
    "Publisher citation details located. Direct access returned HTTP 202 and the chapter text remains unverified.",
    "已找到出版方的引文信息。直接访问返回 HTTP 202，章节正文仍未核验。"],
  ["https://quod.lib.umich.edu/m/middle-english-dictionary/dictionary/MED24625",
    "Automated access denied (HTTP 403)", "自动核验请求被拒绝（HTTP 403）"],
  ["https://www.sciencedirect.com/science/article/pii/S0024384102001638",
    "Publisher abstract located; automated access blocked by the proxy", "已找到出版方摘要，自动访问受代理限制"],
];

function citationNote(en, zh, journal) {
  const date = bilingual("Checked", "核验日期") + ' <time datetime="' + citationCheckDate + '">' + citationCheckDate + '</time>';
  const related = journal ? ' <a href="' + journal + '">' + bilingual("Check the journal entry", "查看期刊官网记录") + '</a>' : "";
  return '<span data-citation-notice class="citation-notice"> ' + bilingual(en, zh) + ' ' + date + related + '</span>';
}

const citationNotices = Object.fromEntries(citationChecks.map(([url, ...fields]) =>
  [new URL(url).href, citationNote(...fields)]));

function repairCitationLinks(html) {
  return html.replace(/<a\b([^>]*?\bhref=)(["'])(https:\/\/[^"'\s]+)\2([^>]*)>([\s\S]*?)<\/a\s*>/gi,
    (match, before, quote, href, after, label) => {
      let normalized;
      try { normalized = new URL(href.replaceAll("&amp;", "&")).href; } catch { return match; }
      const replacement = citationDestinations[normalized];
      const note = citationNotices[normalized];
      if (replacement) return '<a' + before + quote + replacement + quote + after + '>' + label + '</a>';
      return note ? match + note : match;
    });
}

export function integrateReaderRoutes(source, publishedFiles) {
  const marker = "const readerRoutes = null;";
  if (!source.includes(marker)) throw new Error("Reader route marker changed");
  const files = new Set(publishedFiles.map(name => "/" + name));
  const routes = new Set();
  for (const file of files) {
    if (!file.endsWith(".html")) continue;
    const clean = file.slice(0, -".html".length);
    const aliases = [clean, clean + "/"];
    if (file.endsWith("/index.html")) {
      const directory = file.slice(0, -"index.html".length);
      aliases.push(directory, directory.replace(/\/$/, "") || "/");
    }
    routes.add(file);
    // A real asset at an alias takes precedence over the clean HTML route.
    for (const alias of aliases) {
      if (!files.has(alias)) routes.add(alias);
    }
  }
  return integrateScriptLocales(source.replace(marker, () => "const readerRoutes = new Set(" + JSON.stringify([...routes].sort()) + ");")
    .replace("const frenchPhrases = {};", () => "const frenchPhrases = " + JSON.stringify(frenchPhrases) + ";"));
}

export function integrateCitationDestinations(source) {
  // The same map and notes cover static pages and links rendered from frozen data.
  for (const [name, values] of Object.entries({ citationDestinations: {...citationDestinations, ...legacyCitationDestinations}, citationNotices })) {
    const marker = 'const ' + name + ' = {};';
    if (!source.includes(marker)) throw new Error("Reader citation marker changed: " + name);
    source = source.replace(marker, () => 'const ' + name + ' = ' + JSON.stringify(values) + ';');
  }
  return source;
}

const sharedPaths = new Set([...destinations, ...participationDestinations].map(([href]) => href).concat(["author-ideas.html","collanguage.html"]));
const utilityLabels = {
  "dictionary.html": ["Dictionary", "词典"],
  "candidate-review.html": ["Candidate Review", "候选审核"],
  "review-decisions.html": ["Review Decisions", "审核决定"],
  "search.html": ["Search", "检索"],
  "graph.html": ["Knowledge Graph", "知识图谱"],
  "protocol.html": ["Protocol Book", "协议书"],
  "data-foundation.html": ["Data Foundation", "数据基础"],
  "hypothesis-lab.html": ["Hypothesis Lab", "假说实验室"],
  "translation-protocol.html": ["UTP Lab", "翻译协议实验室"],
  "evidence-and-references.html": ["Evidence and references", "证据与参考资料"],
  "../002-w-water.html": ["Experiment 002", "实验 002"],
  "002-w-water.html": ["Experiment 002", "实验 002"],
  "../001a-m-human.html": ["Experiment 001A", "实验 001A"],
  "002/preregistration.html": ["Preregistration", "预注册"],
  "002/implementation-status.html": ["Implementation", "实施"],
  "002/results.html": ["Results", "结果"],
  "ai-annotation-record.html": ["AI Annotation Record", "AI 标注记录"],
  "evaluation-framework.html": ["Evaluation Framework", "评测框架"],
  "preregistration.html": ["Preregistration", "预注册"],
  "implementation-status.html": ["Implementation", "实施"],
  "results.html": ["Results", "结果"],
  "release.html": ["Public release", "公开发布"],
  "english.html": ["English semantic layer", "英语语义层"],
  "chinese.html": ["Chinese semantic layer", "中文语义层"],
  "french.html": ["French semantic layer", "法语语义层"],
};

function readerHeader(html, base) {
  return html.replace(/<header\b[^>]*>[\s\S]*?<\/header>/i, header => {
    const localLinks = content => Array.from(content.matchAll(/<a\b([^>]*\bhref="([^"]+)"[^>]*)>([\s\S]*?)<\/a\s*>/gi))
      .filter(([, , href]) => !sharedPaths.has(base ? (href.startsWith(base) ? href.slice(base.length) : href) : href))
      .map(([link, attributes, href]) => {
        const label = utilityLabels[base ? (href.startsWith(base) ? href.slice(base.length) : href) : href];
        return label ? "<a" + attributes + ">" + bilingual(...label) + "</a>" : link;
      }).join("\n");
    const utilities = (_, content) => {
      const links = localLinks(content);
      return links ? '<nav class="reader-utilities" aria-labelledby="reader-utilities-label">' +
        '<span id="reader-utilities-label" class="reader-visually-hidden">' +
        bilingual("Related resources", "相关资源") + '</span>' + links + '</nav>' : "";
    };
    return header.replace(/<nav\b[^>]*>([\s\S]*?)<\/nav>/i, utilities)
      .replace(/<div class="lang">([\s\S]*?)<\/div>/i, utilities);
  });
}

function originalMaterial(html) {
  const language = html.match(/<html\b[^>]*\blang=["']([^"']+)["']/i)?.[1].toLowerCase();
  const declared = language?.startsWith("zh") ? ["Chinese", "中文"] :
    language?.startsWith("en") ? ["English", "英语"] : null;
  const scope = declared
    ? [
      "The original page declares " + declared[0] + " as its language and may include passages in other languages. Translations are available where shown.",
      "原页面标注语言为" + declared[1] + "，部分段落可能使用其他语言。译文以页面所示为准。",
    ]
    : [
      "Research and archival material appears in its original languages. Translations are available where shown.",
      "研究与存档资料保留原有语言。译文以页面所示为准。",
    ];
  return '<p class="reader-original"><strong>' + bilingual("Original page material", "页面原有资料") +
    '</strong> ' + bilingual(...scope) + '</p>';
}

// Repair obsolete links in the published copy of archived pages.
function repairArchiveLinks(name, html) {
  if (["english.html", "chinese.html", "french.html"].includes(name)) {
    return html.replace(/href="dictionary\.html#(language|human|universe)"/g, (_, entry) =>
      'href="words/' + (entry === "human" ? "man" : entry) + '.html"');
  }
  if (name === "protocol/protocol.mapping-framework.html") {
    return html.replaceAll("sky.html#sky-discovery", "sky.html#archive-sky-discovery")
      .replaceAll("sky.html#sky-transformation", "sky.html#archive-sky-transformation")
      .replaceAll("universe.html#etymology", "universe.html#historical");
  }
  if (name === "words/language.html") {
    return html.replace('<a href="human.html">Human</a>', '<a href="man.html">Human</a>')
      .replace('<a href="knowledge.html">Knowledge</a>', 'Knowledge')
      .replace('<a href="time.html">Time</a>', 'Time');
  }
  if (name === "words/media.html") {
    return html.replace('<a href="../protocol/protocol.meaning.html">Meaning Protocol</a>', 'Meaning Protocol');
  }
  return html;
}

// Add the reader interface to the publication copy without editing frozen research HTML.
export function integrateSiteInterface(name, html, readerStylesheet = "css/reader-interface.css") {
  if (name === "chinese-choice.html" || name === "yi.html") return html;
  if (name === "app/index.html") return html.replace("<!-- reader appearance -->", readerAppearance())
    .replace('<button type="button" data-reader-language="bilingual"', '<button type="button" data-script-preview hidden data-reader-language="ii" aria-pressed="false"><span lang="ii">ꆈꌠꉙ</span> · 彝文预览</button><button type="button" data-script-preview hidden data-reader-language="bo" aria-pressed="false"><span lang="bo">བོད་ཡིག་</span> · 藏文预览</button><button type="button" data-reader-language="bilingual"');
  if (!name.endsWith(".html") || name.startsWith("templates/") || html.includes("data-reader-navigation")) return html;
  html = repairCitationLinks(repairArchiveLinks(name, localizeReaderPage(name, html)));
  html = applyReaderCollections(name, html, collectionViews);
  if (name === "index.html") html = html.replace("<!-- home browse guide -->", () => homeBrowseGuide() + homeSiteDirectory() + homeParticipation());
  if (name === "index.html") html = html.replace(/<p>(\s*Unilanguage builds rules, validated data and evaluation standards\s+for cross-language semantic mapping\.\s*)<\/p>/, '<p lang="en" data-script-source>$1</p>');
  if (name === "tibetan-preparation.html") html = html.replace('<div class="tibetan-hanzi" lang="zh-Hans"><span>藏</span><span>文</span></div>', '<svg class="tibetan-hanzi" viewBox="0 0 212 120" role="img" aria-label="藏文" lang="zh-Hans" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor"><path d="M4 12H100L96 20H4Z M25 5L34 8L31 29L26 37Z M67 5L76 8L72 29L65 34Z M12 35H91L85 42H22V75L14 98L5 105L12 77Z M28 44H61L57 50H36V80H62L58 87H28Z M37 54H60V69H37V63H53V59H37Z M44 48H49V56H44Z M44 68H50V81H44Z M63 25L73 28L72 47L78 70L89 86L97 90L101 77L103 94L98 116L91 98L78 88L69 70L63 49Z M83 44L91 49L80 70L56 92L46 96L70 72Z M81 26L91 30L87 35L79 30Z"/><path d="M152 5L165 12L159 24L151 17Z M113 25H207L200 33H113Z M137 34L146 36L153 50L166 65L184 77L204 83L196 92L183 87L164 76L147 58L139 45Z M175 34L185 37L176 55L163 70L144 84L115 96L120 88L142 76L158 62Z M119 82L126 80L124 100L120 113Z M194 86L201 84L198 103L194 116Z"/></g></svg>');
  if (name === "art-associations.html") {
    const [en, zh, fr] = artTitle.map(title => escapeHtml(title + " | Unilanguage"));
    html = html.replace("<!-- art associations -->", () => renderArtOverview(artEntries, artCopy, escapeHtml))
      .replace("<title>Art Associations | Unilanguage</title>",
        `<title data-reader-en="${en}" data-reader-zh="${zh}" data-reader-fr="${fr}">${en}</title>`);
  }
  if (name === "yunnan-yi.html") {
    const copy = (en, zh, fr) => bilingual(en, zh, escapeHtml, fr);
    const [en,zh,fr] = yunnanYiTitle.map(title => escapeHtml(title + " | Unilanguage"));
    html = html.replace("<!-- yunnan yi reader -->", () => renderYunnanYi(copy))
      .replace("<title>云南规范彝文 | Unilanguage</title>", `<title data-reader-en="${en}" data-reader-zh="${zh}" data-reader-fr="${fr}">${zh}</title>`);
  }
  if (name === "legacy-vocabulary.html") {
    html = html.replace(/(<main\b[^>]*>)[\s\S]*?(<\/main>)/, (_,open,close) => open + renderUnifiedLanguageBook() + close)
      .replace(/<title>[^<]*<\/title>/, '<title data-reader-en="Language Book · A–Z concise reading | Unilanguage" data-reader-zh="语言书 · A–Z 简洁阅读 | Unilanguage" data-reader-fr="Livre des langues · Lecture A–Z | Unilanguage">Language Book · A–Z concise reading | Unilanguage</title>');
  }
  if (name === "legacy-vocabulary-index.html" || name.startsWith("legacy-notes-")) {
    const copy = (en, zh, fr) => bilingual(en, zh, escapeHtml, fr);
    html = html.replace("<!-- legacy archive -->", () => name === "legacy-vocabulary-index.html" ?
      renderArchiveIndex(copy, escapeHtml) : renderArchivePage(name, copy, escapeHtml))
      .replace(/<title>[^<]*<\/title>/, '<title data-reader-en="Early vocabulary archive | Unilanguage" data-reader-zh="早期词汇留档 | Unilanguage" data-reader-fr="Archives du vocabulaire ancien | Unilanguage">Early vocabulary archive | Unilanguage</title>');
  }
  if (name === "legacy-library.html" || name.startsWith("legacy-article-")) {
    const copy = (en,zh,fr) => bilingual(en,zh,escapeHtml,fr);
    html = html.replace("<!-- legacy library -->", () => name === "legacy-library.html" ? renderLibraryIndex(copy,escapeHtml) : renderLibraryPage(name,copy,escapeHtml))
      .replace(/<title>[^<]*<\/title>/, '<title data-reader-en="Historical library | Unilanguage" data-reader-zh="旧站文章 | Unilanguage" data-reader-fr="Bibliothèque historique | Unilanguage">Historical library | Unilanguage</title>');
  }
  if (name === "yi-preparation.html") {
    const [en, zh, fr] = yiPreparationTitle.map(title => escapeHtml(title + " | Unilanguage"));
    html = html.replace("<!-- yi preparation -->", () => renderYiPreparation(
      (english, chinese, french) => bilingual(english, chinese, escapeHtml, french), escapeHtml
    )).replace("<title>Yi reader preparation | Unilanguage</title>",
      `<title data-reader-en="${en}" data-reader-zh="${zh}" data-reader-fr="${fr}">${en}</title>`);
  }
  const inspiration = name === "inspiration.html";
  const submissionTitle = inspiration ? inspirationTitle : contributionTitle(name);
  if (submissionTitle) {
    const [en, zh, fr] = submissionTitle.map(title => escapeHtml(title + " | Unilanguage"));
    html = html.replace("<!-- contribution content -->", () => inspiration ? renderInspiration(bilingual, escapeHtml) : renderContributionPage(name, bilingual, escapeHtml))
      .replace("<title>Unilanguage</title>", `<title data-reader-en="${en}" data-reader-zh="${zh}" data-reader-fr="${fr}">${en}</title>`);
    if (inspiration) {
      html = html.replace("</head>", '<script defer src="js/inspiration.js"></script>\n</head>');
    }
    if (["contribute.html", "research-contribute.html", "recommend-art.html"].includes(name)) {
      const script = name === "recommend-art.html" ? "js/contribution.js?flow=art-recommendation" : "js/contribution.js";
      html = html.replace("</head>", `<script defer src="${script}"></script>\n</head>`);
    }
  }
  const main = html.match(/<main\b[^>]*>/i);
  if (!main || !/<\/head>/i.test(html)) return html;
  const prefix = path.posix.relative(path.posix.dirname(name), ".");
  const base = prefix ? prefix + "/" : "";
  const currentPage = href => href === name ? ' aria-current="page"' :
    name === "space-discussion.html" && href === "space-language.html" ? ' aria-current="true"' :
    href === "author-hub.html" && (["author-ideas.html","collanguage.html","research-workbench.html"].includes(name) || name.startsWith("legacy-language-book") || name.startsWith("legacy-vocabulary") || name.startsWith("language-book-")) ? ' aria-current="true"' : "";
  const navLink = ([href, en, zh, fr], current = currentPage(href)) =>
    '<a href="' + base + href + '"' + current + '>' + bilingual(en, zh, escapeHtml, fr) + '</a>';
  const yiEntry = navLink(["yi-preparation.html", "Yi", "彝文", "Yi"], "");
  const tibetanEntry = '<a class="reader-tibetan-link" href="' + base + 'tibetan-preparation.html"' + currentPage("tibetan-preparation.html") +
    ' aria-label="Tibetan script · 藏文" data-reader-aria-en="Tibetan script" data-reader-aria-zh="藏文" data-reader-aria-fr="Écriture tibétaine">' +
    '<span class="tibetan-real" lang="bo">བོད་ཡིག་</span><svg class="tibetan-hanzi" viewBox="0 0 212 120" aria-hidden="true" lang="zh-Hans" xmlns="http://www.w3.org/2000/svg"><g fill="currentColor"><path d="M4 12H100L96 20H4Z M25 5L34 8L31 29L26 37Z M67 5L76 8L72 29L65 34Z M12 35H91L85 42H22V75L14 98L5 105L12 77Z M28 44H61L57 50H36V80H62L58 87H28Z M37 54H60V69H37V63H53V59H37Z M44 48H49V56H44Z M44 68H50V81H44Z M63 25L73 28L72 47L78 70L89 86L97 90L101 77L103 94L98 116L91 98L78 88L69 70L63 49Z M83 44L91 49L80 70L56 92L46 96L70 72Z M81 26L91 30L87 35L79 30Z"/><path d="M152 5L165 12L159 24L151 17Z M113 25H207L200 33H113Z M137 34L146 36L153 50L166 65L184 77L204 83L196 92L183 87L164 76L147 58L139 45Z M175 34L185 37L176 55L163 70L144 84L115 96L120 88L142 76L158 62Z M119 82L126 80L124 100L120 113Z M194 86L201 84L198 103L194 116Z"/></g></svg></a>';
  const yiRegions = name === "yi-preparation.html" || name === "yunnan-yi.html"
    ? '<span class="reader-yi-regions" role="group" aria-label="Yi regional resources · 彝文地区资料" ' +
      'data-reader-aria-en="Yi regional resources" data-reader-aria-zh="彝文地区资料" data-reader-aria-fr="Ressources régionales yi">' +
      navLink(["yi-preparation.html", "Sichuan", "四川", "Sichuan"]) +
      navLink(["yunnan-yi.html", "Yunnan", "云南", "Yunnan"]) + '</span>'
    : "";
  const readingLabel = bilingual("Reading navigation", "阅读导航", escapeHtml, "Navigation de lecture");
  const navigation = '<nav class="reader-navigation" data-reader-navigation aria-labelledby="reader-navigation-label">' +
    '<span id="reader-navigation-label" class="reader-visually-hidden">' +
    bilingual("Site navigation", "网站导航", escapeHtml, "Navigation du site") + '</span>' +
    '<div class="reader-navigation-reading" role="group" aria-labelledby="reader-reading-label">' +
    '<p class="reader-navigation-heading" id="reader-reading-label">' + readingLabel + '</p>' +
    '<button type="button" class="reader-navigation-toggle" aria-expanded="false" aria-controls="reader-navigation-links" hidden>' +
    readingLabel + '</button>' +
    '<div id="reader-navigation-links" class="reader-navigation-links">' + destinations.map(destination => navLink(destination)).join("\n") + '</div></div>' +
    '<div class="reader-navigation-participation" role="group" aria-labelledby="reader-participation-label">' +
    '<p class="reader-navigation-heading" id="reader-participation-label">' +
    bilingual("Participate and create", "参与与创作", escapeHtml, "Participer et créer") + '</p>' +
    '<div class="reader-participation-links"><details class="reader-submission-menu"><summary>' +
    bilingual("Contribute", "投稿", escapeHtml, "Contribuer") + '</summary><div class="reader-submission-links">' +
    navLink(["research-contribute.html", "Submit research", "研究投稿", "Soumettre une recherche"]) +
    navLink(["contribute.html", "Suggest words, corrections and more", "新词、纠错等投稿", "Proposer des mots, des corrections ou d’autres contributions"]) +
    '</div></details>' + participationDestinations.map(destination => navLink(destination)).join("\n") + '</div></div>' +
    '<div class="reader-navigation-preferences">' +
    '<span class="reader-language" role="group" aria-labelledby="reader-language-label" hidden>' +
    '<span id="reader-language-label" class="reader-navigation-heading">' +
    bilingual("Reading language", "阅读语言", escapeHtml, "Langue de lecture") + '</span>' +
    '<button type="button" data-reader-language="bilingual" aria-pressed="false"><span lang="en">Bilingual</span> <span lang="zh-Hans">中英双语</span></button>' +
    '<button type="button" lang="en" data-reader-language="en" aria-pressed="false">English</button>' +
    '<span class="reader-language-option">' +
    '<button type="button" lang="zh-Hans" data-reader-chinese aria-pressed="false">中文</button>' +
    '<span class="reader-chinese-variants" role="group" aria-label="中文" hidden>' +
    '<button type="button" lang="zh-Hans" data-reader-language="zh-Hans" aria-pressed="false">简体</button>' +
    '<button type="button" lang="zh-Hant" data-reader-language="zh-Hant" aria-pressed="false">繁體</button>' +
    '</span></span>' +
    '<button type="button" lang="fr" data-reader-language="fr" aria-pressed="false">Français</button>' +
    '<span class="reader-language-option"><span class="reader-yi-preparation-link">' + yiEntry + '</span>' + yiRegions +
    '</span>' + tibetanEntry + '<button type="button" data-script-preview hidden data-reader-language="ii" aria-pressed="false"><span lang="ii">ꆈꌠꉙ</span> · 彝文预览</button><button type="button" data-script-preview hidden data-reader-language="bo" aria-pressed="false"><span lang="bo">བོད་ཡིག་</span> · 藏文预览</button>' + '</span><noscript><p class="reader-yi-preparation-link">' + yiEntry +
    '</p>' + yiRegions + '<p>' + tibetanEntry + '</p></noscript>' + readerAppearance() + '</div></nav>' +
    '<p class="reader-original" lang="zh-Hant" data-reader-traditional-only>繁體模式轉換已本地化的介面與指定譯文。研究原文、詞形及來源名稱保留原樣。</p>' +
    (["book.html", "recommend-art.html"].includes(name) ? "" :
      '<p class="reader-original" lang="fr" data-reader-fr-copy>Les formes attestées, les titres cités et les passages sans traduction française restent dans leur langue d’origine.</p>');
  const collectionTitle = {
    "collanguage.html": ["Jinkai Liu’s Vocabulary", "劉金凱词汇"],
    "space-discussion.html": ["Space Language Discussion", "航天语言讨论版"],
  }[name];
  const guide = readerGuides[name];
  const overview = guide
    ? '<aside class="reader-guide" aria-labelledby="reader-guide-title"><p id="reader-guide-title"><strong>' +
      bilingual(...guide.heading) + '</strong></p><p>' + bilingual(...guide.text) + '</p></aside>'
    : "";
  const editions = {
    ...languageIndexEditions,
    ...protocolEditions,
    "hypothesis-lab.html": [hypothesisLabEdition, "Hypothesis Lab", "假说实验室"],
    "protocol/protocol.mapping-framework.html": [mappingFrameworkEdition, "Multidimensional Mapping Framework", "多维映射框架"],
    "experiments/001a-m-human.html": [humanExperimentEdition, "Experiment 001A · M → HUMAN", "实验 001A · M → HUMAN"],
    "experiments/001a/preregistration.html": [humanPreregistrationEdition, "Experiment 001A preregistration", "实验 001A 预注册"],
    "translation/sky.utp.html": [skyEvaluationEdition, "Sky Translation Evaluation", "Sky 翻译评测"],
    "experiments/002/preregistration.html": [waterPreregistrationEdition, "Experiment 002 preregistration", "实验 002 预注册"],
    "experiments/001a/ai-annotation-record.html": [aiAnnotationEdition, "Exploratory AI Blind Annotation", "探索性 AI 盲标"],
    "experiments/002-w-water.html": [waterExperimentEdition, "Experiment 002 · W and water", "实验 002 · W 与水"],
    "data-foundation.html": [dataEdition, "Data Foundation", "数据基础"],
    "graph.html": [graphEdition, "Knowledge Graph", "知识图谱"],
    "evidence-and-references.html": [evidenceEdition, "Evidence and References", "证据与引文"],
    "experiments/templates/blind-evaluation-pipeline-v1.0/index.html": [templateEdition, "Pipeline v1.0 Templates", "盲评标准流程 v1.0 模板包"],
    "methods/blind-evaluation-pipeline-v1.0.html": [blindPipelineEdition, "Blind Evaluation Pipeline v1.0", "盲评标准流程 v1.0"],
    "evaluation-framework.html": [evaluationEdition, "Hypothesis Evaluation Framework", "假说评测框架"],
    "object-review-method.html": [objectReviewEdition, "Object review method", "对象审核方法"],
    "protocol/protocol.sound.html": [soundChapter, "Sound Protocol", "声音协议"],
    "experiments/002/implementation-status.html": [implementationRecord, "Implementation Freeze v1.0", "实施冻结 v1.0"],
    "experiments/002/results.html": [resultRecord, "Experiment 002 results", "实验 002 结果"],
    "experiments/002/release.html": [releaseRecord, "Experiment 002 public release", "实验 002 公开发布"],
  };
  const [editionContent, ...editionTitle] = editions[name] ?? [];
  const edition = typeof editionContent === "function" ? editionContent(html) : editionContent;
  const word = readerWordEntries.get(name);
  const searchFallback = name === "search.html" ?
    '<noscript><p>' + bilingual("Search requires JavaScript. You can still browse the site’s pages.", "搜索需要 JavaScript。你仍可浏览站内页面。") +
    ' <a href="book.html#learning-title">' + bilingual("Learning guide", "学习导览") + '</a></p></noscript>' : "";
  const notes = name.startsWith("legacy-article-") || name === "legacy-library.html" || name.startsWith("legacy-notes-") || ["legacy-vocabulary-index.html", "legacy-vocabulary.html", "legacy-language-book.html", "space-language.html", "art-associations.html", "yi-preparation.html", "yunnan-yi.html", "author-hub.html", "author-ideas.html", "research-workbench.html"].includes(name) || collectionTitle || edition || word ? "" :
    name === "recommend-art.html" ? "" :
    name === "book.html" ? '<p class="reader-original">' + bilingual(...bookScope) + '</p>' :
    overview + (["index.html", "search.html"].includes(name) ? searchFallback : originalMaterial(html));
  let output = html.replace(main[0], () => main[0] + navigation + notes);
  if (edition) {
    output = html.replace("<html ", "<html data-reader-full-page ")
      .replace(/(<main\b[^>]*>)([\s\S]*?)<\/main>/i, (_, opener, original) =>
        opener + navigation + overview + edition + '<details data-reader-fragment-source class="section reader-source"><summary>' +
        (name.startsWith("protocol/") ? bilingual("View the original chapter", "查看章节原文") :
          bilingual("View the original page", "查看页面原文")) + "</summary>" +
        original + "</details></main>")
      .replace(/<footer class="footer">[\s\S]*?<\/footer>/i, () =>
        '<footer class="footer">Unilanguage · ' + bilingual(...editionTitle) + "</footer>");
    if (languageIndexEditions[name]) output = output.replace(/(<div class="logo-text">[\s\S]*?<p>)[^<]*(<\/p>)/i,
      (_, opener, closer) => opener + bilingual(...editionTitle) + closer);
    output = output.replace(/<footer class="site-footer">[\s\S]*?<\/footer>/i,
      () => '<footer class="site-footer">Unilanguage · ' + bilingual(...editionTitle) + "</footer>");
  }
  if (word) {
    const art = artPages.has(name) ? renderWordArt(word, artCopy, escapeHtml) : "";
    const jump = art ? '<p class="reader-guide"><a href="#art-associations">' + artCopy(artTitle) + '</a></p>' : "";
    const fullEdition = hasStructuralWordEdition(word.slug) ? structuralWordEdition :
      hasPipelineWordEdition(word.slug) ? pipelineWordEdition :
      word.slug === "sky" ? skyWordEdition :
      hasResearchWordEdition(word.slug) ? researchWordEdition :
      word.slug === "fil" ? archive => filWordEdition(archive, escapeHtml) :
      ["convent", "montrer", "marchand"].includes(word.slug) ? focusedWordEdition : null;
    output = html.replace(/<html\b/i, "<html data-reader-full-page")
      .replace(/(<main\b[^>]*>)([\s\S]*?)<\/main>/i, (_, opener, original) =>
        opener + navigation + jump + renderReaderWord(word, escapeHtml, Boolean(fullEdition)) +
        (fullEdition ? fullEdition(original, word.slug) : "") +
        '<details id="word-source-archive" class="section reader-source" data-reader-fragment-source><summary>' +
        bilingual("Read the original archived entry", "查看存档词条原文") + "</summary>" +
        original + "</details>" + art + "</main>");
  }
  if (collectionTitle || guide || edition || word || name === "book.html" || name === "space-language.html") output = readerHeader(output, base);

  if (collectionTitle) output = output.replace("<html ", "<html data-reader-full-page ");
  if (collectionTitle || guide || edition || word) {
    const [en, zh] = name === "index.html" ? ["Semantic Language Protocol", "语义语言协议"] :
      collectionTitle ? collectionTitle : edition ? editionTitle : word ?
      [word.primary_mapping.source.word + " · Language Book", word.primary_mapping.source.word + " · 语言书"] : guide.heading;
    output = output.replace(/<title>([\s\S]*?)<\/title>/i, (_, original) =>
      '<title data-reader-en="' + escapeHtml(en + " | Unilanguage") +
      '" data-reader-zh="' + escapeHtml(zh + " | Unilanguage") + '">' + original + '</title>');
  }
  output = output.replace(/<head\b[^>]*>/i, '$&\n<script defer src="' + base + 'js/reader-language.js"></script>')
    .replace(/<\/head>/i, '<link rel="stylesheet" href="' + base + readerStylesheet + '">\n</head>');

  const heading = readerHeadings[name];
  if (heading && !edition) {
    output = output.replace("<h1>" + heading[0] + "</h1>", () => "<h1>" +
      bilingual(heading[0].replace("&amp;", "&"), heading[1]) + "</h1>");
  }
  if (name === "graph.html") {
    output = output.replace("<p>Knowledge Graph</p>", () => "<p>" + bilingual("Knowledge Graph", "知识图谱") + "</p>");
  }
  if (name === "candidate-review.html") output = localizeCandidateReviewPage(readerHeader(output, base), bilingual);
  if (name === "review-decisions.html") output = localizeDecisionPage(readerHeader(output, base), bilingual, escapeHtml);
  if (name === "dictionary.html") {
    output = localizeDictionaryPage(output, bilingual).replace("Filter classified and public entries · 筛选分类与公开词条", () =>
      bilingual("Filter classified and public entries", "筛选分类与公开词条"))
      .replace("Product entry · 产品入口", () => bilingual("Open the Mapper", "打开语义映射器"))
      .replace("Enter a word · 输入一个词 →", () => bilingual("Enter a word →", "输入一个词 →"))
      .replace("Loading entries and candidates · 正在加载词条与候选", () =>
        bilingual("Loading entries and candidates", "正在加载词条与候选"))
      .replace('aria-label="Dictionary search"', 'aria-label="Dictionary search" data-reader-aria-en="Dictionary search" data-reader-aria-zh="搜索词典"')
      .replace('placeholder="at, 在, 爱, love, presence, light, 籁..."',
        'placeholder="at, love, sky" data-reader-en="For example: at, love, sky" data-reader-zh="例如：在、爱、天空"');
  }
  if (name === "semantic-mapper.html") {
    output = output.replace("<html ", "<html data-mapper-reader data-reader-full-page ")
      .replace('href="#mapperResult"', 'href="#mapperForm"')
      .replace('id="mapperForm"', 'id="mapperForm" tabindex="-1"')
      .replace("Skip to results · 跳到结果", () => bilingual("Skip to lookup", "跳到查询"))
      .replace("Language Book Entry Schema v1.0 · Semantic Mapper Data Foundation", () =>
        bilingual("Language Book Entry Schema v1.0 · Semantic Mapper Data Foundation", "语言书词条架构 v1.0 · 语义映射器数据基础"))
      .replace("See what is fact-backed, author-proposed or experimentally tested. · 一眼分辨来源事实、作者假说与实验结果。", () =>
        bilingual("See what is fact-backed, author-proposed or experimentally tested.", "分辨有来源支持的事实、作者提案和已检验的结论。"))
      .replace("One English word → one primary Chinese mapping → separate etymology → separate hypothesis → separate experiment. No layer inherits another layer's evidence status. · 一个英语词 → 一个主要汉语 Mapping → 独立词源 → 独立假说 → 独立实验；各层不共享或冒用证据身份。", () =>
        bilingual("One English word → one primary Chinese mapping → separate etymology → separate hypothesis → separate experiment. No layer inherits another layer's evidence status.",
          "一个英语词对应一个主要中文映射。词源、假说和实验各自记录，各层的证据状态彼此独立。"))
      .replace("Browse by Language｜按语言浏览", () => bilingual("Browse by language", "按语言浏览"))
      .replace("Different language forms may resolve to the same semantic record｜不同语言形式可映射到同一语义记录。<br>English and French: A–Z. Chinese: one concise form per record, in Xinhua-style stroke order｜英法词汇按字母排列；中文每条只显示一个简明解释，并按新华字典式笔画序排列。", () =>
        bilingual("Different forms can identify the same record. English and French are listed A–Z. Chinese uses recorded pinyin A–Z, ignoring tones for sorting and filing ü after u. Forms without a recorded reading are listed separately.",
          "不同词形可能对应同一条记录。英语和法语按 A–Z 排列。中文按已有拼音 A–Z 排列，声调不影响排序，ü 排在 u 后。没有已记录读音的词形单列。"))
      .replace(/(<div class="language-browse"[\s\S]*?)(\s*<\/form>)/, (_, browse, close) => close + browse)
      .replace("Semantic Mapper v1.0 · Entry, mapping, evidence, hypothesis, experiment and literature remain independent.", () =>
        bilingual("Semantic Mapper v1.0 · Entry, mapping, evidence, hypothesis, experiment and literature remain independent.",
          "语义映射器 v1.0 · 词条、映射、证据、假说、实验和文学内容分别记录。"))
      .replace("Loading versioned dataset · 正在加载版本化数据", () => bilingual("Loading versioned dataset", "正在加载数据集"))
      .replace("Enter a word.</h1>", () => bilingual("Enter a word.", "输入一个词。") + "</h1>")
      .replace("Word, proper name or recorded form · 词、专名或已记录形式", () =>
        bilingual("Word, proper name or recorded form", "词、专名或已记录形式"))
      .replace(">Map · 映射</button>", () => ">" + bilingual("Map", "映射") + "</button>")
      .replace('<section id="mapperState"', () => '<p class="reader-explorer-link"><a href="book.html#explorer">' +
        bilingual("Compare entries and evidence in the Language Book Explorer", "在语言书浏览器中比较词条与证据") +
        '</a></p><section id="mapperState"')
      .replace('placeholder="universe, universus, 斡, 涡, Namcha Barwa…"',
        'placeholder="universe, universus, 斡, 涡, Namcha Barwa…" data-reader-en="For example: universe, universus, Namcha Barwa" data-reader-zh="例如：宇宙、斡、涡、南迦巴瓦"')
      .replace("JavaScript is required · 需要 JavaScript", () => bilingual("JavaScript is required", "需要 JavaScript"))
      .replace('The canonical dataset remains available at <a href="data/language-book.v1.0.json">language-book.v1.0.json</a>. · Canonical 数据仍可通过该 JSON 文件查看.',
        () => '<a href="data/language-book.v1.0.json">' + bilingual("Open the original Language Book dataset", "查看语言书原始数据集") + '</a>')
      .replace('<script src="js/semantic-mapper.js?',  '<script defer src="js/semantic-mapper.js?');
  }
  const communityLink = category => inspirationCategoryLink(category,
    (en, zh, fr) => bilingual(en, zh, escapeHtml, fr));
  if (name === "book.html") {
    output = output.replace("</head>", '<script defer src="js/book-community.js"></script>\n</head>')
      .replace('<section class="panel book-section" aria-labelledby="learning-title">', learning =>
        renderBookCommunity((en,zh,fr) => bilingual(en,zh,escapeHtml,fr)) + learning);
  }
  if (["book.html", "art-associations.html"].includes(name)) {
    output = output.replace(/<\/h1>/i, headingEnd =>
      headingEnd + communityLink(name === "book.html" ? "vocabulary" : "music"));
  }
  if (name === "space-language.html") {
    for (const [section, category] of [["symbol-lab", "symbols"], ["heritage", "writing-design"]]) {
      const heading = new RegExp(`(<section [^>]*id="${section}"[^>]*>\\s*<h2[^>]*>[\\s\\S]*?<\\/h2>)`);
      output = output.replace(heading, full => full + communityLink(category));
    }
  }
  if (name === "space-language.html") {
    output = output.replace(/(<section id="heritage-yi-yunnan">\s*<h4>[\s\S]*?<\/h4>)/,
      heading => heading + '<p><a href="yunnan-yi.html">' + bilingual(
        "Read the standardized Yunnan Yi guide", "阅读云南规范彝文专栏", escapeHtml, "Lire le guide du yi normalisé du Yunnan") + '</a></p>');
  }
  const localizedProse = ["space-language.html", "space-discussion.html", "tibetan-preparation.html"].includes(name) ? " data-reader-hant-prose" : "";
  return localizeLegacySourceLinks(name, presentAuthorCollections(name, output.replace(/<main\b/i, "<main data-reader-layout" + localizedProse)));
}


// Keep the frozen Mapper source intact and localize the operational messages in the publication copy.
const templateText = value => value.split(/(\$\{[^}]+\})/g).map(part =>
  part.startsWith("${") ? part : escapeHtml(part)).join("");

export function integrateMapperMessages(source) {
  const messages = [
    ["No schema or classified word record · 暂无 schema／分类词条", "No schema or classified word record", "未找到已分类的词条"],
    ["No active production candidate or Language Book record for “${escapeHtml(query)}”.",
      "No active production candidate or Language Book record for “${escapeHtml(query)}”.",
      "未找到与「${escapeHtml(query)}」匹配的活跃候选或语言书词条。",
      "Aucun candidat actif ni fiche du Livre des langues pour « ${escapeHtml(query)} »."],
    ["No result is generated from missing data. Pending research objects outside Active Corpus are not resolved here or promoted. · 缺失数据不生成结论；Active 以外的 Pending 研究对象不在此升级。",
      "No result is generated from missing data. Pending research outside the active corpus remains pending.",
      "缺失数据不会生成结果。活跃语料库之外的待审研究仍保留原状态。"],
    ["Recorded identity unavailable · 指定身份不可用", "Recorded identity unavailable", "指定身份不可用"],
    ["No substitution is made for this domain / ID. · 不替换成其他词条。", "No substitution is made for this domain / ID.", "此类别和编号不会被替换成其他词条。"],
    ["Enter a recorded form. · 请输入已记录形式。", "Enter a recorded form.", "请输入已收录的词形。"],
    ["Dataset unavailable · 数据暂不可用", "Dataset unavailable", "数据暂不可用"],
  ];
  for (const [original, en, zh, fr] of messages) {
    if (!source.includes(original)) throw new Error("Mapper reader message changed: " + original);
    // These strings also occur in single-quoted JavaScript HTML literals.
    source = source.replace(original, () => bilingual(en, zh, value =>
      templateText(value).replaceAll('${escapeHtml(query)}', '<bdi data-reader-original-copy>${escapeHtml(query)}</bdi>'), fr));
  }
  const resultLabels = [
    ["Entry Status", "词条"], ["Translation Status", "翻译"], ["Mapping Summary", "映射摘要"],
    ["Four Independent Evidence Tracks", "四条独立证据轨"], ["Phonetic Observations", "语音观察"],
    ["Root-Level Semantic Operations", "词根级语义操作"], ["Semantic Structure", "语义结构"],
    ["Related Words", "关联词"], ["Hypotheses", "假说"], ["Experimental Validation", "实验验证"],
    ["Literary Layer", "文学层"], ["Sources, Media and Entry", "来源、媒体与词条"],
    ["Independent items", "独立对象"], ["Source refs", "来源"], ["Author Hypothesis", "作者假说"],
    ["Experimental Result", "实验结果"], ["Related Language Book records", "关联旧词条"],
    ["No hypothesis linked", "尚无关联假说"], ["No typed related words recorded", "未记录分类关联词"],
    ["Each track has its own status and confidence.", "每条轨道独立记录状态与置信度。"],
  ];
  for (const [en, zh] of resultLabels) {
    const original = en + " · " + zh;
    const translated = bilingual(en, zh);
    source = source.replaceAll(JSON.stringify(original), () => JSON.stringify(translated))
      .replaceAll(original, () => translated);
  }
  source = source.replace(
    '${escapeHtml(value.en)}<span lang="zh-Hans">${escapeHtml(value["zh-Hans"])}</span>',
    '<span data-reader-text><span lang="en">${escapeHtml(value.en)}</span>' +
    '<span class="reader-separator"> · </span><span lang="zh-Hans">${escapeHtml(value["zh-Hans"])}</span></span>',
  );
  const version = 'Language Book v${dataset?.dataset_version || "unavailable"} · ${published} published entries · ${sources.corpus ? production.activeRecords(sources.corpus).length : "unavailable"} separate production candidates (candidate / not_published)';
  if (!source.includes(version)) throw new Error("Mapper dataset status changed");
  return localizeLegacyMapper(source.replace("ui.version.textContent", "ui.version.innerHTML").replace(version, () => bilingual(
    'Language Book version: ${escapeHtml(dataset?.dataset_version || "unavailable")} · ${published} published entries · separate production candidates: ${sources.corpus ? production.activeRecords(sources.corpus).length : "unavailable"} (unpublished)',
    '语言书版本：${escapeHtml(dataset?.dataset_version || "不可用")} · 已发表词条 ${published} 条 · 独立生产候选：${sources.corpus ? production.activeRecords(sources.corpus).length : "不可用"}（未发表）',
    templateText,
    'Version du Livre des langues : ${escapeHtml(dataset?.dataset_version || "indisponible")} · Fiches publiées : ${published} · Candidats distincts non publiés : ${sources.corpus ? production.activeRecords(sources.corpus).length : "indisponible"}',
  )), bilingual);
}


// The legacy Search script is archived. Preserve the reader preference on its
// built-in page shortcuts in the publication copy.
export function integrateSearchNavigation(source) {
  const original = "route ? route.page : production.mapperUrl(query)";
  if (!source.includes(original)) throw new Error("Search shortcut changed");
  const dictionaryRenderer = "  function renderDictionary(entries, records, query, sources) {";
  if (!source.includes(dictionaryRenderer)) throw new Error("Dictionary renderer changed");
  source = source.replace(dictionaryRenderer, () => "  " + syncDictionaryAlphabet.toString() + "\n" + dictionaryRenderer + `
    syncDictionaryAlphabet(entries, records, query);`);
  return localizeDictionaryScript(integrateDictionaryCardGroups(source).replace(original,
    "route ? (globalThis.UnilanguageInterface?.url(route.page) ?? route.page) : production.mapperUrl(query)")
    .replace('const input = document.getElementById("searchInput"), message = document.getElementById("searchMessage");',
      'const input = document.getElementById("searchInput");')
    .replace("  let datasetPromise", `  let searchFeedback;
  function renderSearchFeedback() {
    const message = document.getElementById("searchMessage");
    if (!message || !searchFeedback) return;
    message.textContent = globalThis.UnilanguageInterface?.text(...searchFeedback) ?? searchFeedback.join(" · ");
  }
  document.addEventListener("reader-language-change", renderSearchFeedback);
  let datasetPromise`)
    .replace('if (message) message.textContent = "Please enter a word. · 请输入一个词。";', 'searchFeedback = ["Please enter a word.", "请输入一个词。"]; renderSearchFeedback();')
    .replace('if (message) message.textContent = "The schema dataset is unavailable. · Schema 数据暂不可用。";', 'searchFeedback = ["The dataset is unavailable.", "数据集暂不可用。"]; renderSearchFeedback();')
    .replace('message.textContent = `${entries.length} Language Book record(s) · ${sources.corpus ? records.length : "unavailable"} separate production candidate(s) (candidate / not_published)`',
      () => 'message.innerHTML = `' + bilingual(
        '${entries.length} Language Book records · separate unpublished candidates: ${sources.corpus ? records.length : "unavailable"}',
        '语言书词条 ${entries.length} 条 · 独立未发表候选：${sources.corpus ? records.length : "不可用"}',
        templateText,
        'Fiches du Livre des langues : ${entries.length} · Candidats distincts non publiés : ${sources.corpus ? records.length : "indisponible"}',
      ) + '`')
    .replace("Dataset unavailable · 数据暂不可用", () => bilingual("Dataset unavailable", "数据暂不可用")), bilingual);
}

// Shared candidate and identity cards are generated in both Mapper and Dictionary.
// Keep the recorded text and identifiers; translate the public interface labels.
export function integrateCandidateResultLabels(source) {
  const pairs = [
    ["Production Candidate", "生产候选"], ["Language Book", "语言书"],
    ["Language not recorded", "未记录语言"], ["Mapping type", "映射类型"],
    ["Scope", "限定义域"], ["Depth", "深度状态"], ["Phonetic Fit", "语音契合度"],
    ["Historical Relation", "历史关系"], ["Provenance", "来源记录"],
    ["Featured Mapping", "精选映射"], ["Candidate", "候选"], ["Pending", "待定"],
    ["Public source provenance", "公开来源记录"], ["Open in Mapper", "在映射器中打开"],
    ["Copy / reopen this candidate link", "复制／重新打开此候选链接"],
    ["Select a recorded identity", "请选择词条身份"],
    ["English", "英语"], ["Chinese", "中文"], ["French", "法语"],
    ["Original candidate notes", "候选说明原文"],
    ["candidate", "候选"], ["not_published", "未发表"], ["legacy", "既有语言书"],
    ["source-exact", "来源词形精确匹配"], ["retained-exact", "保留词形精确匹配"],
    ["primary-exact", "主要词形精确匹配"], ["related-form-exact", "关联词形精确匹配"],
    ["Not selected", "未选定"], ["Not claimed", "未提出主张"],
    ["Not applicable", "不适用"], ["Imported legacy / author unknown", "从旧记录导入／作者不详"],
    ["Low", "低"], ["Low; unchanged", "低，保持原等级"],
  ];
  const mapped = Object.fromEntries([...productionReaderTranslations(pairs)].map(([key, [en, zh]]) => [key, bilingual(en, zh)]));
  const insertion = '  const localizedLabels = ' + JSON.stringify(mapped) + ';\n' +
    '  const cardLabel = (label) => Object.hasOwn(localizedLabels, label) ? localizedLabels[label] : esc(label);\n';
  const availability = [
    'Production candidate data unavailable · 生产候选数据暂不可用：${esc(sources.candidateError)}. Candidate identity cannot be checked; any legacy result below is a separate record.',
    'Language Book unavailable · 旧词条数据暂不可用：${esc(sources.legacyError)}',
  ];
  const replace = (old, value) => {
    if (!source.includes(old)) throw new Error("Candidate result label changed: " + old);
    source = source.replace(old, () => value);
  };
  replace("  function availability(sources)", insertion + "  function availability(sources)");
  replace(availability[0], bilingual(
    "Production candidate data unavailable. Candidate identity cannot be checked. Any Language Book result below is a separate record.",
    "生产候选数据暂不可用，无法核对候选身份。下方如有语言书结果，属于独立记录。") +
    '<details><summary>' + bilingual("Technical error", "技术错误") + '</summary>${esc(sources.candidateError)}</details>');
  // Details cannot be nested in a paragraph; use a status block for the notice.
  replace('<p class="boundary" role="status">' + bilingual(
    "Production candidate data unavailable. Candidate identity cannot be checked. Any Language Book result below is a separate record.",
    "生产候选数据暂不可用，无法核对候选身份。下方如有语言书结果，属于独立记录。"),
    '<div class="boundary" role="status">' + bilingual(
    "Production candidate data unavailable. Candidate identity cannot be checked. Any Language Book result below is a separate record.",
    "生产候选数据暂不可用，无法核对候选身份。下方如有语言书结果，属于独立记录。"));
  replace('${esc(sources.candidateError)}</details></p>', '${esc(sources.candidateError)}</details></div>');
  replace(availability[1], bilingual("Language Book unavailable", "语言书数据暂不可用") + ' · ${esc(sources.legacyError)}');
  replace('["Scope · 限定义域", scope]', '["Scope", scope]');
  replace('${esc(label)}:</strong>', '${cardLabel(label)}:</strong>');
  replace('${esc(value)}</p>', '${cardLabel(value)}</p>');
  replace('${esc(record.review_status)} / ${esc(record.publication_status)}', '${cardLabel(record.review_status)} / ${cardLabel(record.publication_status)}');
  replace('${esc(c.domain)}', '${cardLabel(c.domain)}');
  replace('${esc(c.matchType)}', '${cardLabel(c.matchType)}');
  replace('Production Candidate · ${esc(record.candidate_id)} · ${esc(b.source_language || "Language not recorded")}', '${cardLabel("Production Candidate")} · ${esc(record.candidate_id)} · ${cardLabel(b.source_language || "Language not recorded")}');
  replace('Featured Mapping: ${featured ? "Candidate" : "Pending"}', '${cardLabel("Featured Mapping")}: ${cardLabel(featured ? "Candidate" : "Pending")}');
  replace('Editorial intake is not Published or proven historical cognacy. · 编辑接纳不等于已发表或历史同源已证。',
    bilingual("Editorial intake leaves publication and historical cognacy unestablished.", "编辑接纳不确立发表状态或历史同源。"));
  replace('Pending / evidence boundaries · 待核与证据边界', bilingual("Pending items and evidence boundaries", "待核内容与证据边界"));
  replace('<li>${esc(v)}</li>', '<li>${cardLabel(v)}</li>');
  replace('<p>${esc(v)}</p>', '<p>${cardLabel(v)}</p>');
  replace('<p class="small">Public source provenance:', '<details><summary>${cardLabel("Original candidate notes")}</summary>' +
    '<pre class="reader-source-record">${esc([...details.filter(([, value]) => value).map(([label, value]) => label + ": " + value), ...pending, ...displayList(b.research_record?.evidence_boundaries)].join("\\n"))}</pre></details>' +
    '<p class="small">Public source provenance:');
  replace('Public source provenance: ', '${cardLabel("Public source provenance")}: ');
  replace('${card ? "Open in Mapper" : "Copy / reopen this candidate link"}', '${cardLabel(card ? "Open in Mapper" : "Copy / reopen this candidate link")}');
  replace('Language Book · ${esc(entry.id)}', '${cardLabel("Language Book")} · ${esc(entry.id)}');
  replace('Query “${esc(query)}” matches a related form of ${esc(entry.slug.toUpperCase())}; this is not an independent Featured Mapping for the query. · 旧词条关联形式，不是此查询的独立 Featured Mapping。',
    bilingual('Query “${esc(query)}” matches a related form of ${esc(entry.slug.toUpperCase())}. The query has no independent Featured Mapping.',
      '查询「${esc(query)}」匹配 ${esc(entry.slug.toUpperCase())} 的关联词形。该查询没有独立精选映射。', templateText));
  replace('Select a recorded identity · 请选择词条身份', '${cardLabel("Select a recorded identity")}');
  return source;
}

export function integrateReviewDecisions(source) {
  return localizeDecisionScript(source, bilingual);
}

export function integrateCandidateReview(source) {
  return localizeCandidateReviewScript(source, bilingual);
}

export function integrateSpecialDictionaryCard(source, engine) {
  return localizeSpecialDictionaryCard(source, engine, bilingual);
}

export function integrateDiachronicReader(source) {
  return localizeDiachronicReader(source, bilingual);
}


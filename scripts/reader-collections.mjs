import {renderVocabularyCardCatalog,languageBadge,languageAttributes,languageFilter} from './reader-language-book-unified.mjs';
import { dictionaryLetter, renderCardLetterNavigation } from "./reader-dictionary-edition.mjs";
import { renderDiscussionIndex } from "./reader-discussion-index.mjs";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { recordedPinyin, pinyinKey } from "./reader-mapper-edition.mjs";

const { languageForms } = createRequire(import.meta.url)("../js/language-book-data.js");

const read = name => JSON.parse(readFileSync(new URL("../data/" + name, import.meta.url), "utf8"));
const dataset = read("language-book.v1.0.json");
const { entries } = dataset;
const { records } = read("candidates/production-corpus.v0.1.json");
const discussionManifest = read("space-discussion-index.v1.json");
const author = "Jinkai Liu";
const bookStates = {
  Published: ["Published", "已发表"],
  Reviewed: ["Reviewed", "已审核"],
  Draft: ["Draft", "草稿"],
};

const visibleCandidates = records.filter(record => record.review_status === "candidate" && record.publication_status === "not_published");

export function authorVocabulary(entries) {
  return entries.filter(entry => entry.author === author && entry.page && Object.hasOwn(bookStates, entry.entry_status));
}

export function sortVocabulary(records, form, id) {
  const alphabet = new Intl.Collator("en", { sensitivity: "base" });
  const hasLatinKey = value => /^[^\p{L}]*\p{Script=Latin}/u.test(value);
  return [...records].sort((a, b) => {
    const first = form(a);
    const second = form(b);
    const latinFirst = hasLatinKey(first);
    const latinSecond = hasLatinKey(second);
    return Number(latinSecond) - Number(latinFirst) ||
      (latinFirst ? alphabet.compare(first, second) : 0) ||
      id(a).localeCompare(id(b), "en");
  });
}

const entryForm = entry => entry.primary_mapping.source.word;
const entryId = entry => entry.id;
const authorEntries = sortVocabulary(authorVocabulary(entries), entryForm, entryId);

function dictionaryLanguageGroups() {
  const byId = new Map(entries.map(entry => [entry.id, entry]));
  const groups = languageForms(dataset);
  const sourceCodes = { English: "en", Chinese: "zh-Hans", French: "fr" };
  for (const group of groups) {
    group.forms = group.forms.filter(form => byId.get(form.recordId)?.page).map(form => {
      const entry = byId.get(form.recordId);
      const reading = group.code === "zh-Hans" ? recordedPinyin(entry, form.term) : "";
      return { id: entry.id, href: entry.page, term: form.term, reading, candidate: false };
    });
    for (const record of visibleCandidates) {
      if (sourceCodes[record.baseline_record?.source_language] !== group.code) continue;
      const params = new URLSearchParams({ q: record.source_word, domain: "candidate", candidateId: record.candidate_id });
      group.forms.push({ id: record.candidate_id, href: "semantic-mapper.html?" + params, term: record.source_word, reading: "", candidate: true });
    }
  }
  return groups;
}

function alphabetIndex(bilingual, escapeHtml) {
  const labels = { en: ["English", "英语"], "zh-Hans": ["Chinese by pinyin", "中文按拼音"], fr: ["French", "法语"] };
  const letters = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
  return '<section id="dictionary-alphabet" aria-labelledby="dictionary-alphabet-title"><h2 id="dictionary-alphabet-title">' +
    bilingual("Browse by letter", "按字母浏览") + '</h2><p>' +
    bilingual("Choose a language, then a letter. The filter applies to matching records. Chinese uses recorded pinyin and keeps tone marks in the display.",
      "先选语言，再选字母。索引随词典筛选更新。中文按已有拼音排列，显示时保留声调。") + '</p>' +
    dictionaryLanguageGroups().map(({ code, forms }) => {
      const label = bilingual(...labels[code]);
      const chinese = code === "zh-Hans";
      const keyFor = form => chinese ? pinyinKey(form.reading) : form.term.normalize("NFD").replace(/\p{M}/gu, "");
      const grouped = new Map();
      for (const form of sortVocabulary(forms, keyFor, form => form.id)) {
        const initial = keyFor(form)[0]?.toUpperCase();
        const letter = letters.includes(initial) ? initial : "other";
        if (!grouped.has(letter)) grouped.set(letter, []);
        grouped.get(letter).push(form);
      }
      const idFor = letter => "dictionary-letter-" + code + "-" + letter;
      const renderGroup = ([letter, rows]) => {
        const title = letter !== "other" ? letter : chinese
          ? bilingual("Pronunciation pending", "待补读音")
          : bilingual("Other recorded forms", "其他已记录词形");
        return '<section data-dictionary-letter-group="' + letter + '"><h4 tabindex="-1" id="' + idFor(letter) + '">' +
          title + '</h4><ul class="reader-vocabulary-list">' + rows.map(form =>
            '<li data-dictionary-record="' + escapeHtml(form.id) + '"><a href="' + escapeHtml(form.href) +
            '" lang="' + code + '">' + escapeHtml(form.term) + '</a>' +
            (form.reading ? ' <span lang="zh-Latn-pinyin">' + escapeHtml(form.reading) + '</span>' : "") +
            ' <small>' + (form.candidate ? bilingual("Production candidate", "生产候选") : bilingual("Language Book entry", "语言书词条")) +
            '</small></li>').join("") + '</ul></section>';
      };
      const nav = '<nav class="dictionary-letter-nav" aria-labelledby="' + idFor("nav") + '"><h3 id="' +
        idFor("nav") + '" class="reader-visually-hidden">' + label + ' A–Z</h3><ul>' + letters.map(letter =>
          '<li data-dictionary-letter="' + letter + '">' +
          (grouped.has(letter) ? '<a href="#' + idFor(letter) + '">' + letter + '</a>' : "") +
          '<span aria-hidden="true"' + (grouped.has(letter) ? ' hidden' : '') + '>' + letter + '</span></li>').join("") +
        '</ul></nav>';
      return '<details class="dictionary-index-language"><summary>' + label + '</summary>' + nav +
        '<p data-dictionary-letter-empty role="status" hidden>' + bilingual("No matching forms in this language.", "此语言没有匹配的词形。") +
        '</p>' + [...letters, "other"].filter(letter => grouped.has(letter))
          .map(letter => renderGroup([letter, grouped.get(letter)])).join("") + '</details>';
    }).join("") + '</section>';
}

export function syncDictionaryAlphabet(entries, records, query) {
  const index = document.getElementById("dictionary-alphabet");
  if (!index) return;
  const ids = query.trim() ? new Set([...entries.map(entry => entry.id), ...records.map(record => record.candidate_id)]) : null;
  for (const language of index.querySelectorAll(".dictionary-index-language")) {
    const active = new Set();
    for (const group of language.querySelectorAll("[data-dictionary-letter-group]")) {
      let visible = false;
      for (const row of group.querySelectorAll("[data-dictionary-record]")) {
        row.hidden = Boolean(ids && !ids.has(row.dataset.dictionaryRecord));
        visible ||= !row.hidden;
      }
      group.hidden = !visible;
      if (visible) active.add(group.dataset.dictionaryLetterGroup);
    }
    for (const cell of language.querySelectorAll("[data-dictionary-letter]")) {
      const enabled = active.has(cell.dataset.dictionaryLetter);
      const link = cell.querySelector("a");
      if (link) link.hidden = !enabled;
      cell.querySelector("span").hidden = enabled;
    }
    language.querySelector("[data-dictionary-letter-empty]").hidden = active.size > 0;
  }
}

export function readerCollections(bilingual, escapeHtml) {
  const text = (en, zh, fr) => bilingual(en, zh, escapeHtml, fr);
  const link = (href, en, zh) => '<a href="' + escapeHtml(href) + '">' + text(en, zh) + "</a>";
  const state = entry => text(...bookStates[entry.entry_status]);
  const prose = (en, zh, fr) => "<p>" + text(en, zh, fr) + "</p>";
  const heading = (level, en, zh) => "<h" + level + ">" + text(en, zh) + "</h" + level + ">";
  const sectionLink = (href, en, zh) => "<li>" + link(href, en, zh) + "</li>";

  const discussionFeed = renderDiscussionIndex(discussionManifest, entries, bilingual, escapeHtml);

  const form = entry => escapeHtml(entry.primary_mapping.source.word);
  const entryLink = entry => '<a href="' + escapeHtml(entry.page) + '">' + form(entry) + "</a>";
  const authorAlphabet = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", "other"];
  const authorGroups = new Map(authorAlphabet.map(letter => [letter, []]));
  for (const entry of authorEntries) authorGroups.get(dictionaryLetter(entryForm(entry))).push(entry);
  const authorLabel = letter => letter === "other" ? text("Other", "其他") : letter;
  const authorNavigation = renderCardLetterNavigation("collanguage-cards", authorAlphabet, authorGroups,
    text("Full cards by letter", "按字母浏览完整卡片"), authorLabel);
  const evidenceLabels = {
    Historical: "历史证据", "Phonetic-Semantic": "语音—语义证据", Cognitive: "认知证据", Speculative: "推测性证据",
    Established: "已确立", Candidate: "候选", Interpretive: "解释性", "Not evaluated": "未评估",
    "Not claimed": "未提出主张", Supported: "有依据支持", Unestablished: "尚未确立", Rejected: "已拒绝",
  };
  const evidenceTerm = value => Object.hasOwn(evidenceLabels, value) ? text(value, evidenceLabels[value]) : escapeHtml(value);
  // Keep the selection key in the source records and localize only the displayed name.
  const authorName = '<span data-collanguage-author data-reader-text><span lang="zh-Hans"><span lang="zh-Hant">劉金凱</span></span>' +
    '<span class="reader-separator"> · </span><span lang="en">' + escapeHtml(author) + '</span></span>';
  const authorCard = entry => {
    const { source, target, gloss } = entry.primary_mapping;
    const tracks = Object.entries(entry.evidence).map(([name, track]) =>
      `<li><strong>${evidenceTerm(name)}</strong> · ${evidenceTerm(track.status)}
        ${prose(track.summary.en, track.summary["zh-Hans"])}</li>`).join("");
    const ls = source.language === "English" ? ["en"] : source.language === "French" ? ["fr"] : [];
    return `<article class="card word-card" data-author-entry="${escapeHtml(entry.id)}" data-legacy-search="${escapeHtml([source.word,target.word,gloss.en,gloss["zh-Hans"]].join(" ").normalize("NFKC").toLowerCase())}"${languageAttributes(ls)}>
      <p>${languageBadge(ls)}</p>
      <h4>${escapeHtml(source.word)} ↔ ${escapeHtml(target.word)}</h4>
      <p class="label">${authorName} · ${state(entry)}</p>
      ${prose(gloss.en, gloss["zh-Hans"])}
      <details><summary>${text("Evidence tracks", "证据分类")}</summary><ul>${tracks}</ul></details>
      <p>${link(entry.page, "Read entry and sources →", "阅读词条与来源 →")}</p>
    </article>`;
  };
  const authorCards = [...authorGroups].filter(([, group]) => group.length).map(([letter, group]) =>
    `<section class="dictionary-card-group" data-formal-card-group aria-labelledby="collanguage-cards-${letter}">
      <h3 id="collanguage-cards-${letter}" tabindex="-1">${authorLabel(letter)}</h3>
      <div class="cards">${group.map(authorCard).join("")}</div></section>`).join("");
  const collection = '<header class="hero">' + heading(1, "Jinkai Liu’s Vocabulary", "劉金凱词汇") +
    '<p>' + authorName + ' · ' + text("Author vocabulary", "作者词汇集") + '</p>' +
    prose("Browse this author’s vocabulary entries in the Language Book. Entry status and research evidence are recorded separately on each entry page.", "这里汇集这位作者在语言书中的词条。词条状态与研究证据分别记录，可在各词条原页面查看。") +
    prose("Jinkai Liu coined the name Collanguage for a proposed language system that has yet to launch.",
      "「通语（Collanguage）」是劉金凱为构想中的语言体系创制的名称，该体系尚未推出。",
      "Jinkai Liu a créé le nom Collanguage pour un projet de système linguistique qui n’a pas encore été lancé.") +
    '</header><form class="legacy-search" role="search">'+languageFilter()+'<label for="legacy-query">'+text('Search vocabulary','搜索词汇')+'</label><input type="search" id="legacy-query" autocomplete="off"><button type="reset">'+text('Clear','清除')+'</button></form><p class="small">'+text('English and French show only their respective single-language records; shared spellings and uncertain forms have separate filters.','英语、法语栏目仅显示各自单列词汇；英法同形及其他／待核词汇单独筛选。语种标签为初步阅读分类。')+'</p><p>'+link('#all-vocabulary-cards','Browse all vocabulary cards A–Z ↓','浏览全部词汇卡片 A–Z ↓')+'</p><p data-legacy-empty hidden role="status">'+text('No matching vocabulary.','没有匹配的词汇。')+'</p><section class="section" id="author-entries">' + heading(2, "Full research cards", "完整研究卡片") +
    prose(authorEntries.length + " original full research cards.", "保留原有 " + authorEntries.length + " 张完整研究卡片。", "Fiches dans le Livre des langues actuel : " + authorEntries.length + ".") +
    authorNavigation + authorCards + '</section>' + renderVocabularyCardCatalog() +
    '<section class="section" id="author-candidates">' + heading(2, "Author-attributed candidates", "有明确作者归属的候选") +
    prose("There are no separately indexed production candidates with verified attribution to this author. Candidates with unconfirmed or other provenance appear in the Dictionary’s separate candidate index.", "独立生产候选中暂无经核实归于这位作者的条目。归属未确认或另有来源的候选可在词典的独立候选索引查看。") +
    '<ul>' + sectionLink("dictionary.html#candidate-index", "Browse production candidates", "浏览生产候选") +
    sectionLink("space-discussion.html", "Space Language Discussion", "航天语言讨论版") + '</ul></section>';

  const discussion = '<header class="hero">' + heading(1, "Space Language Discussion", "航天语言讨论版") +
    prose("Community discussion index · Unilanguage site editors", "社区讨论汇总 · Unilanguage 站点编辑") +
    prose("This index is for publicly shareable discussion about the Space Language Initiative and its vocabulary or symbols. Entries will identify their contributor and public source when available.", "此处汇集可以公开分享的航天共通语言计划讨论，包括词汇及符号。收录时会注明可公开的贡献者署名及来源。") + '</header>' +
    '<section class="section" id="community-discussions">' + heading(2, "Public discussions", "公开讨论") +
    (discussionFeed.discussions || prose("No attributed community discussions have been recorded in this index yet. The links below lead to project materials for discussion.", "目前尚未收录有署名的社区讨论。下方链接指向可供讨论的项目资料。")) +
    '<ul>' + sectionLink("space-language.html#symbol-lab", "Symbol Creation Lab", "共通符号创造实验室") +
    sectionLink("space-language.html#heritage", "Symbol Heritage Registry", "符号遗产登记库") +
    sectionLink("collanguage.html", "Jinkai Liu’s Vocabulary", "劉金凱词汇") + '</ul></section>' +
    '<section class="section" id="suggestions">' + heading(2, "Vocabulary suggestions awaiting review", "待审核词汇建议") +
    (discussionFeed.suggestions || prose("No community vocabulary suggestions are indexed yet.", "目前尚未收录社区词汇建议。")) +
    prose("Suggestions remain separate from Language Book entries and research evidence until individually reviewed.", "建议单独登记，经逐条审核后才能进入相应词条或证据记录。") +
    '<p>' + link("dictionary.html#discussion-index", "See how the Dictionary identifies discussion suggestions", "查看词典中讨论建议的分类") + '</p></section>' +
    '<section class="section" id="participation">' + heading(2, "How to take part", "如何参与") +
    prose("The site currently provides a read-only index. You can work offline and discuss findings in a public venue of your choice. You can cite a specific entry URL, state the sense or symbol you are discussing, and identify your sources and uncertainty.", "本站目前提供只读索引。你可以离线开展练习，并自主选择公开场合讨论。请附上具体词条链接，说明所讨论的义项或符号，并注明出处及不确定之处。") +
    prose("Share only material you have permission to publish. Get separate consent before sharing volunteer feedback, and omit personal details, private notes and identifying recordings.", "只分享你有权公开的材料。公开志愿者反馈前须另行征得同意，并省略个人信息、私人笔记及可识别身份的录音或影像。") +
    '<p>' + link("space-language.html#community", "Read the participation and privacy guidance", "阅读参与与隐私说明") + '</p></section>';

  function dictionaryIndex() {
    const byState = Object.keys(bookStates).map(key => {
      const group = sortVocabulary(entries.filter(entry => entry.entry_status === key && entry.page), entryForm, entryId);
      return '<section>' + heading(3, ...bookStates[key]) + '<ul class="reader-vocabulary-list">' +
        group.map(entry => '<li data-index-entry="' + escapeHtml(entry.id) + '">' + entryLink(entry) + "</li>").join("") + '</ul></section>';
    }).join("");
    const candidates = sortVocabulary(visibleCandidates, record => record.source_word, record => record.candidate_id);
    return '<details class="section reader-vocabulary-index" id="vocabulary-index" data-reader-fragment-source><summary>' + text("Browse the generated indexes (A–Z)", "浏览自动汇集的词汇索引（A–Z）") +
      '</summary><section id="yi-vocabulary-index"><h2>' + text("Yi vocabulary in preparation", "彝文词汇准备", "Vocabulaire yi en préparation") + '</h2>' +
      prose("No verified Yi word forms yet.", "暂无已核实的彝文词形。", "Aucune forme yi vérifiée pour le moment.") +
      '<p><a href="yi-preparation.html#yi-vocabulary-title">' + text("Open the Yi preparation page", "打开彝文准备页", "Ouvrir la page de préparation du yi") + '</a></p></section>' +
      alphabetIndex(bilingual, escapeHtml) + '<section id="language-book-index">' + heading(2, "Language Book entries", "语言书词条") +
      '<p>' + link("collanguage.html", "Browse Jinkai Liu’s Vocabulary", "浏览劉金凱词汇") + '</p>' + byState +
      '</section><section id="candidate-index">' + heading(2, "Production candidates", "生产候选") +
      prose("These candidates are unpublished and keep their recorded provenance. They have separate identities from Language Book entries.", "这些候选尚未发表，各自保留记录中的来源。候选身份与语言书词条分开。") +
      '<ul class="reader-vocabulary-list">' + candidates.map(record => {
        const params = new URLSearchParams({ q: record.source_word, domain: "candidate", candidateId: record.candidate_id });
        return '<li data-index-candidate="' + escapeHtml(record.candidate_id) + '"><a href="' +
          escapeHtml("semantic-mapper.html?" + params) + '">' + escapeHtml(record.source_word) + "</a></li>";
      }).join("") + '</ul></section><section id="discussion-index">' + heading(2, "Community vocabulary suggestions", "社区词汇建议") +
      (discussionFeed.vocabulary || prose("No suggestions are listed.", "目前暂无已收录的建议。")) +
      prose("Reviewed entries and unpublished candidates have their own indexes above.", "已审核词条及未发表候选分别列于上方索引。") +
      '<p>' + link("space-discussion.html#suggestions", "Space Language Discussion suggestions", "航天语言讨论版的词汇建议") + '</p></section></details>';
  }

  const home = '<section class="section reader-collection-links" aria-labelledby="collection-links-title"><h2 id="collection-links-title">' + text("Vocabulary and discussion", "词汇与讨论") + '</h2>' +
    '<ul>' + sectionLink("collanguage.html", "Jinkai Liu’s Vocabulary", "劉金凱词汇") +
    sectionLink("dictionary.html", "Dictionary", "词典") +
    sectionLink("space-discussion.html", "Space Language Discussion", "航天语言讨论版") + '</ul></section>';
  return { collection, discussion, dictionaryIndex, home };
}

export function applyReaderCollections(name, html, views) {
  if (name === "index.html") {
    const promotions = /<section class="(?:section|cards)">(?:(?!<section\b)[\s\S])*?<\/section>/g;
    html = html.replace(promotions, section =>
      /<h2>(?:Language Book · NEW|horizon ↔|ABHOR ↔|HORSE ·)/.test(section) ? "" : section);
    return html.replace("<!-- home browse guide -->", marker => marker + views.home);
  }
  if (name === "dictionary.html") return html.replace('<div class="cards" id="dictionaryGrid"', opener => views.dictionaryIndex() + opener);
  if (name === "collanguage.html") return html.replace('<article data-collanguage-collection></article>',
    () => '<article data-collanguage-collection data-legacy-vocabulary><p><a href="legacy-vocabulary.html">' +
      '<span data-reader-text data-reader-has-fr><span lang="en">Concise reading</span><span class="reader-separator"> · </span>' +
      '<span lang="zh-Hans">简洁阅读</span>' +
      '<span lang="fr" data-reader-fr-copy>Lecture concise</span></span>' +
      '</a></p>' + views.collection + '</article>');
  if (name === "space-discussion.html") return html.replace('<article data-space-discussion></article>',
    () => '<article data-space-discussion>' + views.discussion + '</article>');
  return html;
}

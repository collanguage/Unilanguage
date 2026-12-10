import { localizeAbhorMapper } from "./reader-abhor-mapper.mjs";
import { pipelineProse } from "./reader-pipeline-translations.mjs";
import { legacyMeaningsEnglish } from "./reader-legacy-meaning-translations.mjs";

const terms = {
  "Named Entity / Literary Entry": "专名／文学词条", "Named Entity · Place": "专名 · 地点",
  "Standard translation": "通用译义", "Active Association": "主动联系",
  "Cognitive / Pedagogical · NOT etymology": "认知／教学用途 · 不作词源证据",
  "Featured Mapping: Pending": "精选映射：待定", "Featured": "精选映射",
  "Featured Candidate": "精选候选", "Standard Meaning / Identity": "通用译义／身份",
  "Proper-name identity": "专名身份", "Modern Standard Mapping": "现代标准语义",
  "Historical stage": "历史阶段", "Author dialect observation": "作者方言观察",
  "Author-attested": "作者报告", "Author-attested Dialect Usage": "作者报告的方言用法", "Pending identification": "待确认", Low: "低", "Independent evidence": "独立证据",
  Entry: "词条", Mapping: "映射", Level: "层级", "Historical relation": "历史关系",
  "Literary layer": "文学层", "Read entry": "阅读词条", "Open in Mapper": "在语义映射器中打开",
  "Evidence Status": "证据状态", "Evidence boundaries": "证据边界",
  "Original research record, sources and counterinterpretation": "研究记录原文、来源与反向解释",
  "Full entry and literary layers": "完整词条与文学层", "Proper-name identity; Featured lexical mapping: Not applicable": "专名身份；词汇精选映射不适用",
  Interpretive: "解释性", "Tested-Inconclusive": "已检验，无法判断", Literary: "文学性",
  Published: "已发表", Reviewed: "已审核", Draft: "草稿", Candidate: "候选",
  Supported: "有依据支持", Unrated: "未评级", Pending: "待定", "Not claimed": "未提出主张",
  "Not present": "未收录", "Preserved from legacy note": "保留自旧笔记",
  "Source material / Active Association": "来源资料／主动联系", "Related literature in abdomen entry": "相关文学材料见 abdomen 词条",
  "Author text preserved": "保留作者文本", "Source material": "来源资料",
  "Author-proposed / Cognitive association": "作者提议／认知关联",
  "Individual Phonetic-Semantic Candidate": "单项语音—语义候选",
  "Limited Structural-Semantic Candidate": "有限结构—语义候选",
  "Phonetic Candidate": "语音候选",
  "Association source wording": "关联记录原文",
};

const associationHeadings = {
  INDIVIDUAL: ["Individual comparison", "单项比较"],
  HYPOTHESIS: ["Hypothesis", "假说"],
  EXPERIMENT: ["Experiment", "实验"],
  LEXICAL: ["Lexical meaning", "词汇意义"],
  LITERARY: ["Literary layer", "文学层"],
  STRUCTURAL: ["Structural comparison", "结构比较"],
  RELATION: ["Semantic relation", "语义关系"],
  PROTOCOL: ["Protocol", "协议"],
  SENSES: ["Recorded senses", "记录义项"],
  TRANSFORMATION: ["Transformation", "转换"],
  IDENTITY: ["Identity", "身份"],
  NAME: ["Name analysis", "名称分析"],
  PHONETIC: ["Phonetic observation", "语音观察"],
  CULTURAL: ["Cultural association", "文化关联"],
  AUTHOR: ["Author interpretation", "作者解释"],
  PHYSICAL: ["Physical sense", "物理义"],
  ABSTRACT: ["Abstract sense", "抽象义"],
  SYMBOLIC: ["Symbolic association", "符号关联"],
};

const secondPipelineNotes = {
  "Pending: individual sound observations, W↔F/H verification and Mainland printed entries. The frozen experiment is Inconclusive, not awaiting automatic promotion.": "单项语音观察、W↔F/H 核验及中国大陆纸本条目仍待核。冻结实验结论为不确定，不会自动上调。",
  "Featured Mapping: Pending. Semantic research value is independent of phonetic resemblance. Mainland print evidence remains Pending.": "精选映射待定。语义研究价值独立于语音相似。中国大陆纸本证据仍待核。",
  "Pending: Mainland printed dictionary/grammar entries, historical details, old sound tests, manuscript dates and some media provenance.": "中国大陆纸本词典及语法条目、历史细节、早期语音检验、手稿日期以及部分媒体出处仍待核。",
  "Featured Mapping: Pending. Mainland printed entries, sense dates, comprehension/structure-recovery experiments remain Pending.": "精选映射待定。中国大陆纸本条目、义项年代、理解及结构恢复实验仍待核。",
  "Pending: statutory geographic-name register, unique naming history, local pronunciation/transcription review, Tibetan native-speaker poem review, some sources and height discrepancies.": "法定地名登记、独立命名史、当地发音及转写复核、藏语母语者对诗作的审阅，以及部分来源和海拔差异仍待核。",
  "Pending: Mainland printed entries, ancient-text collation, period-specific day boundaries, independent phonetic/cultural experiments. Candidate D / Low / Draft remain unchanged.": "中国大陆纸本条目、古籍校勘、不同时期的一日分界及独立语音或文化实验仍待核。候选 D／低／草稿各状态保持原样。",
};

function bundle(bilingual) {
  return 'const readerTerms = ' + JSON.stringify(Object.fromEntries(Object.entries(terms).map(([en, zh]) => [en, bilingual(en, zh)]))) + ';\n' +
    '  const term = value => Object.hasOwn(readerTerms, value) ? readerTerms[value] : escReader(value);\n' +
    '  const pair = (en, zh) => `<span data-reader-text><span lang="en">${escReader(en)}</span><span class="reader-separator"> · </span><span lang="zh-Hans">${escReader(zh)}</span></span>`;\n';
}

function editor(source) {
  return {
    replace(original, replacement) {
      if (!source.includes(original)) throw new Error("Dictionary reader source changed: " + original);
      source = source.replace(original, () => replacement);
    },
    value: () => source,
  };
}

export function localizeDictionaryPage(html, bilingual) {
  const out = editor(html);
  const header = /<div class="pair"><div><p class="label">English<\/p><p>([^<]+)<\/p><\/div><div lang="zh-Hans"><p class="label">中文<\/p><p>([^<]+)<\/p><\/div><\/div>/.exec(html);
  if (!header) throw new Error("Dictionary introduction changed");
  out.replace(header[0], "<p>" + bilingual(header[1], header[2]) + "</p>");
  const paragraphs = [
    ["Language Book Data Foundation · 语言书数据基础", "Language Book Data Foundation", "语言书数据基础"],
    ["Language Book entries and separate production candidates · 旧词条与独立生产候选", "Language Book entries and separate production candidates", "语言书词条与独立生产候选"],
    ["<strong>Status separation · 状态分离：</strong> Published entries and mapping classifications are separate axes. LIGHT is Published while light → 籁 remains Candidate. AT · 在 · 爱 is a Published Literary Entry while at ↔ 在 remains Candidate and historical common origin is not claimed. Both now come from the same v1.0 schema without sharing evidence status. · 公开词条与映射分类属于不同状态轴：LIGHT 已发表而 light → 籁 仍为 Candidate；AT · 在 · 爱是已发表文学词条，而 at ↔ 在仍为 Candidate，且不主张历史同源。二者现由同一 v1.0 schema 提供，但不共享证据状态。",
      "An entry’s publication status and its mapping classification are independent. LIGHT is published and light → 籁 remains a candidate. AT · 在 · 爱 is a published literary entry. Its mapping at ↔ 在 remains a candidate, with no claim of common origin. Both use the v1.0 schema with independent evidence statuses.",
      "词条的发表状态与映射分类独立。LIGHT 已发表，light → 籁 仍为候选。AT · 在 · 爱是已发表的文学词条，at ↔ 在仍为候选，未主张历史同源。两者使用同一 v1.0 架构，各自记录证据状态。"],
    ["Unilanguage Language Book · Cross-language comparable semantic database · Hypotheses graded independently",
      "Unilanguage Language Book · Comparable cross-language semantic data · Independent hypothesis grades",
      "Unilanguage 语言书 · 可跨语言比较的语义数据 · 假说独立分级"],
  ];
  for (const [old, en, zh] of paragraphs) out.replace(old, bilingual(en, zh));
  out.replace(/<noscript><p class="boundary">[\s\S]*?<\/noscript>/.exec(html)[0],
    '<noscript><p class="boundary">' + bilingual("The interactive index requires JavaScript.", "交互式目录需要 JavaScript。") +
    ' <a href="data/language-book.v1.0.json">' + bilingual("Open the original Language Book dataset", "查看语言书原始数据集") +
    '</a></p></noscript>');
  out.replace('id="dictionaryGrid" aria-live="polite"', 'id="dictionaryGrid"');
  return out.value().replace("<html ", "<html data-reader-full-page ");
}

export function dictionaryLetter(word) {
  const initial = word.match(/\p{L}/u)?.[0];
  const folded = initial?.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase();
  return initial && /\p{Script=Latin}/u.test(initial) && /^[A-Z]$/.test(folded) ? folded : "other";
}

function dictionaryLabel(en, zh) {
  return `<span data-reader-text><span lang="en">${en}</span><span class="reader-separator"> · </span><span lang="zh-Hans">${zh}</span></span>`;
}

export function renderCardLetterNavigation(prefix, alphabet, groups, title, label) {
  return `<nav class="dictionary-letter-nav dictionary-card-navigation" aria-labelledby="${prefix}-nav-title">
    <h2 id="${prefix}-nav-title">${title}</h2><ul>${alphabet.map(letter =>
      `<li>${groups.get(letter).length
        ? `<a href="#${prefix}-${letter}">${label(letter)}</a>`
        : `<span>${label(letter)}</span>`}</li>`).join("")}</ul></nav>`;
}

function renderDictionaryGroups(cards) {
  const dictionaryAlphabet = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", "other"];
  const dictionaryOrder = new Intl.Collator("en", { sensitivity: "base" });
  const groups = new Map(dictionaryAlphabet.map(letter => [letter, []]));
  for (const card of cards) groups.get(dictionaryLetter(card.word)).push(card);

  const title = dictionaryLabel("Full cards by letter", "按字母浏览完整卡片");
  if (!cards.length) return `<section class="dictionary-card-navigation"><h2>${title}</h2>
    <p role="status">${dictionaryLabel("No matching cards.", "没有匹配的卡片。")}</p></section>`;

  const label = letter => letter === "other" ? dictionaryLabel("Other", "其他") : letter;
  const nav = renderCardLetterNavigation("dictionary-cards", dictionaryAlphabet, groups, title, label);

  const sections = [...groups].filter(([, cards]) => cards.length).map(([letter, cards]) => {
    const ordered = cards.sort((a, b) =>
      (letter !== "other" ? dictionaryOrder.compare(a.word, b.word) : 0) || a.id.localeCompare(b.id, "en"));
    const partitions = [
      ["candidate", dictionaryLabel("Production candidates", "未发表生产候选")],
      ["legacy", dictionaryLabel("Language Book entries", "语言书词条")],
    ];
    return `<section class="dictionary-card-group" aria-labelledby="dictionary-cards-${letter}">
      <h3 id="dictionary-cards-${letter}" tabindex="-1">${label(letter)}</h3>${partitions.map(([type, name]) => {
        const matching = ordered.filter(card => card.type === type);
        return matching.length ? `<div class="dictionary-card-partition"><h4>${name}</h4>
          <div class="cards">${matching.map(card => card.html.replace("<h2>", "<h5>").replace("</h2>", "</h5>")).join("")}</div></div>` : "";
      }).join("")}</section>`;
  });
  return nav + sections.join("");
}


export function integrateDictionaryCardGroups(source) {
  const out = editor(source);
  const signature = "  function renderDictionary(entries, records, query, sources) {";
  out.replace(signature, "  " + dictionaryLetter.toString() + "\n" + dictionaryLabel.toString() + "\n" +
    renderCardLetterNavigation.toString() + "\n" + renderDictionaryGroups.toString() + "\n" +
    "  function renderDictionary(entries, records, query, normalizedQuery, sources) {");
  out.replace('grid.innerHTML = production.availability(sources) + records.map(record => production.renderCandidate(record, true)).join("") + entries.map((entry) => {',
    `const candidates = records.map(record => ({
      word: record.source_word, id: record.candidate_id, type: "candidate",
      html: production.renderCandidate(record, true),
    }));
    const views = entries.map(entry => UnilanguageData.queryView(entry, normalizedQuery));
    const legacy = views.map((entry) => {`);
  out.replace('const entry = entries[index], identity', 'const entry = views[index], identity');
  out.replace('return html.replace(/href=', 'const markup = html.replace(/href=');
  out.replace('    }).join("");\n  }\n\n  async function filterDictionary',
    `      return { word: entries[index].primary_mapping.source.word, id: entry.id, type: "legacy", html: markup };
    });
    grid.innerHTML = production.availability(sources) + renderDictionaryGroups([...candidates, ...legacy]);
  }

  async function filterDictionary`);
  out.replace('renderDictionary(entries.map(entry => UnilanguageData.queryView(entry, term)), records, query, sources);',
    'renderDictionary(entries, records, query, term, sources);');
  out.replace('filterDictionary(); }); filterDictionary(); }', `filterDictionary(); }); filterDictionary().then(() => {
      const hash = location.hash;
      if (/^#dictionary-cards-(?:[A-Z]|other)$/.test(hash)) document.getElementById(hash.slice(1))?.scrollIntoView();
    }); }`);
  return out.value();
}

export function localizeDictionaryScript(source, bilingual) {
  const out = editor(source);
  out.replace("  function renderDictionary", "  const escReader = escapeHtml;\n  " + bundle(bilingual) +
    "  const englishMeanings = " + JSON.stringify(legacyMeaningsEnglish) + ";\n  function renderDictionary");
  out.replace("escapeHtml(UnilanguageDiachronic.headline(entry))", 'termHeadline(UnilanguageDiachronic.headline(entry))');
  out.replace("  function renderDictionary", '  const termHeadline = headline => {\n' +
    '    const pending = " · Featured Mapping: Pending";\n' +
    '    if (headline.endsWith(pending)) return escapeHtml(headline.slice(0, -pending.length)) + " · " + term("Featured Mapping: Pending");\n' +
    '    const featured = " · Featured: ";\n' +
    '    const parts = headline.split(featured);\n' +
    '    return parts.length === 2 ? escapeHtml(parts[0]) + " · " + term("Featured") + ": " + escapeHtml(parts[1]) : escapeHtml(headline);\n' +
    '  };\n  function renderDictionary');
  const replacements = [
    ['"Named Entity / Literary Entry · 专名／文学词条"', 'term("Named Entity / Literary Entry")'],
    ['<p>${escapeHtml(mapping.meaning.en)}</p><p lang="zh-Hans">${escapeHtml(mapping.meaning["zh-Hans"])}</p>',
      '<p data-reader-original-copy>${pair(englishMeanings[entry.slug] || mapping.meaning.en, mapping.meaning["zh-Hans"])}</p>'],
    ['Standard Translation · ${escapeHtml(entry.translation_status)}：', '${term("Standard translation")} · ${term(entry.translation_status)}: '],
    ['Active Association${featured', '${term("Active Association")}${featured'],
    ['${escapeHtml(entry.active_association_status)} · Cognitive / Pedagogical · NOT etymology', '${term(entry.active_association_status)} · ${term("Cognitive / Pedagogical · NOT etymology")}'],
    ['Standard translation · 通用翻译：', '${term("Standard translation")}:'],
    ['Entry ${escapeHtml(entry.entry_status)}', '${term("Entry")} ${term(entry.entry_status)}'],
    ['isNamedEntity ? "Named Entity · Place" : `Mapping ', 'isNamedEntity ? term("Named Entity · Place") : `${term("Mapping")} '],
    ['${escapeHtml(entry.mapping_status)} · Level ${escapeHtml(entry.mapping_level)}', '${term(entry.mapping_status)} · ${term("Level")} ${term(entry.mapping_level)}'],
    ['Historical relation · 历史关系：</strong> ${escapeHtml(entry.historical_relation_status)}', '${term("Historical relation")}:</strong> ${term(entry.historical_relation_status)}'],
    ['Literary layer · 文学层：</strong> ${escapeHtml(entry.literary_layer.status)}', '${term("Literary layer")}:</strong> ${term(entry.literary_layer.status)}'],
    ['Read entry · 阅读词条 →', '${term("Read entry")} →'],
    ['Open in Mapper · 在映射器中打开 →', '${term("Open in Mapper")} →'],
  ];
  for (const [old, value] of replacements) out.replace(old, value);
  return out.value();
}

export function localizeSpecialDictionaryCard(source, engine, bilingual) {
  const out = editor(source);
  const marker = engine === "pipeline" ? " function card(e)" : "  function card(e)";
  // The source helper renders archived articles as well. Localize the card only.
  const before = source.slice(0, source.indexOf(marker));
  const card = editor(source.slice(before.length));
  card.replace(marker, "  const escReader = esc;\n  " + bundle(bilingual) + "  " + marker.trimStart());
  if (engine === "pipeline") {
    card.replace('${esc(e.editorial_notes.at(-2).en)}', '${pair(e.editorial_notes.at(-2).en, notes[e.editorial_notes.at(-2).en] || e.editorial_notes.at(-2)["zh-Hans"])}');
    card.replace("  const escReader", "  const notes = " + JSON.stringify(secondPipelineNotes) + ";\n  const escReader");
    for (const [original, value] of [
      ["Featured Candidate: ", '${term("Featured Candidate")}: '],
      ["'Featured Mapping: Pending'", 'term("Featured Mapping: Pending")'],
      ["'Proper-name identity'", 'term("Proper-name identity")'],
      ["Standard Meaning / Identity: ", '${term("Standard Meaning / Identity")}: '],
      ["${esc(e.mapping_status)}", "${term(e.mapping_status)}"],
      ["Historical Relation: Not claimed", '${term("Historical relation")}: ${term("Not claimed")}'],
      ["Read entry →", '${term("Read entry")} →'],
      ["Open in Mapper →", '${term("Open in Mapper")} →'],
    ]) card.replace(original, value);
  } else {
    for (const [original, value] of [
      ["Modern Standard Mapping: ", '${term("Modern Standard Mapping")}: '],
      ["历史阶段：", '${term("Historical stage")}: '],
      ["作者方言观察：", '${term("Author dialect observation")}: '],
      ["Author-attested · Independent evidence", '${term("Author-attested")} · ${term("Independent evidence")}'],
      ["Entry ${esc(e.entry_status)}", '${term("Entry")} ${term(e.entry_status)}'],
      ["Historical Relation: ${esc(e.historical_relation_status)}", '${term("Historical relation")}: ${term(e.historical_relation_status)}'],
      ["Read entry · 阅读词条 →", '${term("Read entry")} →'],
      ["Open in Mapper · 在映射器中打开 →", '${term("Open in Mapper")} →'],
    ]) card.replace(original, value);
    for (const field of ["m.status", "h.status", "d.independent_dialect_evidence.status"]) {
      card.replace('${esc(' + field + ')}', '${term(' + field + ')}');
    }
  }
  out.replace(source.slice(before.length), card.value());
  return engine === "pipeline" ? localizePipelineMapper(out.value(), bilingual) : localizeAbhorMapper(out.value(), bilingual);
}

function localizePipelineMapper(source, bilingual) {
  const out = editor(source);
  const helpers = ' const pipelineProse = ' + JSON.stringify({ ...secondPipelineNotes, ...pipelineProse }) + ';\n' +
    ' const associationHeadings = ' + JSON.stringify(Object.fromEntries(
      Object.entries(associationHeadings).map(([id, labels]) => [id, bilingual(...labels)]),
    )) + ';\n' +
    ' const prose = (en, zh) => { const translated = pipelineProse[en];' +
    ' return Array.isArray(translated) ? pair(...translated) : pair(en, translated || zh || en); };\n';
  out.replace(" function render(e,prefix", helpers + " function render(e,prefix");
  const substitutions = [
    ["'Proper-name identity; Featured lexical mapping: Not applicable'", 'term("Proper-name identity; Featured lexical mapping: Not applicable")'],
    ["'Featured Mapping: Pending';", 'term("Featured Mapping: Pending");'],
    ["`Featured Candidate: ", '`${term("Featured Candidate")}: '],
    ['${esc(f.display_label)}', '${term(f.display_label)}'],
    ['${esc(a.association_id.split(\'-\').at(-1))}', '${associationHeadings[a.association_id.split(\'-\').at(-1)] || esc(a.association_id)}'],
    ["${esc(a.relation)}", "${prose(a.relation)}"],
    ['${esc(a.status)} · Historical Relation: Not claimed</p></section>', '${esc(a.status)} · Historical Relation: Not claimed</p>' +
      '<details><summary>${term("Association source wording")}</summary><p>${esc(a.relation)}</p></details></section>'],
    ["${esc(a.status)} · Historical Relation: Not claimed", '${term(a.status)} · ${term("Historical relation")}: ${term("Not claimed")}'],
    ["${esc(n.en)}", '${prose(n.en, n["zh-Hans"])}'],
    ["<strong>Standard Meaning / Identity</strong>", '<strong>${term("Standard Meaning / Identity")}</strong>'],
    ["Evidence Status: ${esc(e.mapping_status)}", '${term("Evidence Status")}: ${term(e.mapping_status)}'],
    ["(entry mapping only). Featured selection is editorial, not an evidence grade. Pending is a valid research result.", bilingual(
      "(entry mapping only). Featured selection is editorial. Pending is a valid research result.",
      "（仅指词条映射）。精选由编辑选定，证据单独评级。待定是有效的研究结果。")],
    ["Evidence boundaries / 证据边界", '${term("Evidence boundaries")}'],
    ["Research / Evidence / Counterinterpretation", '${term("Original research record, sources and counterinterpretation")}'],
    ["Full entry and literary layers →", '${term("Full entry and literary layers")} →'],
  ];
  for (const [old, value] of substitutions) out.replace(old, value);
  return out.value();
}

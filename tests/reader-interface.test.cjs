const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const data = require("../data/language-book.v1.0.json");
const { mapperUrl, resolve } = require("../js/production-candidate-data.js");

test("publication navigation supports nested pages and preserves archival text", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const source = '<html lang="en"><head></head><body><main>Archived text</main></body></html>';
  const output = integrateSiteInterface("experiments/002/results.html", source);
  assert.match(output, /href="\.\.\/\.\.\/book\.html#learning-title"/);
  assert.match(output, /src="\.\.\/\.\.\/js\/reader-language\.js"/);
  assert.match(output, /<details data-reader-fragment-source class="section reader-source">[\s\S]*?<\/summary>Archived text<\/details><\/main>/);
  assert.match(output, /View the original page/);
  assert.match(output, /查看页面原文/);
  assert.equal(integrateSiteInterface("templates/sample.html", source), source);
  assert.equal(integrateSiteInterface("experiments/002/results.html", output), output);
});

test("Mapper resolves recorded forms and reopens a chosen legacy identity", () => {
  const sign = structuredClone(data.entries.find((entry) => entry.slug === "sign"));
  sign.search_terms = [];
  const dataset = { entries: [sign] };
  const match = resolve(dataset, null, "signe");
  assert.equal(match.kind, "legacy");
  assert.equal(match.legacyId, sign.id);
  assert.equal(resolve(dataset, null, "signe", { domain: "legacy", legacyId: sign.id }).kind, "legacy");
  assert.equal(resolve(dataset, null, "signe", { domain: "legacy", legacyId: "wrong" }).kind, "invalid-identity");
});

test("Mapper result links keep the language and the selected identity", () => {
  globalThis.UnilanguageInterface = { language: "zh-Hans" };
  try {
    const url = new URL(mapperUrl("signe", { domain: "legacy", legacyId: "chosen" }), "https://example.test");
    assert.deepEqual(Object.fromEntries(url.searchParams), { q: "signe", ui: "zh-Hans", domain: "legacy", legacyId: "chosen" });
  } finally {
    delete globalThis.UnilanguageInterface;
  }
});

test("primary reader destinations distinguish localized pages from archive translation scope", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  for (const page of ["index", "semantic-mapper", "protocol", "translation-protocol", "hypothesis-lab", "dictionary", "search", "data-foundation", "evidence-and-references", "graph"]) {
    const name = page + ".html";
    const source = readFileSync(join(__dirname, "..", name), "utf8");
    const output = integrateSiteInterface(name, source);
    const guide = output.match(/<aside class="reader-guide".*?<\/aside>/s)?.[0];
    assert.match(guide, /lang="en"/, name);
    assert.match(guide, /lang="zh-Hans"/, name);
    if (["index", "search", "protocol", "translation-protocol", "hypothesis-lab", "dictionary", "semantic-mapper", "evidence-and-references", "data-foundation", "graph"].includes(page)) assert.match(output, /data-reader-full-page/, name);
    else assert.match(output, /译文以页面所示为准/, name);
  }
});

test("all 42 word routes present real bilingual glosses and retain archive fragment targets", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const { entries } = require("../data/language-book.v1.0.json");
  assert.equal(entries.length, 42);
  for (const entry of entries) {
    const source = readFileSync(join(__dirname, "..", entry.page), "utf8");
    const result = integrateSiteInterface(entry.page, source);
    assert.match(result, /<html data-reader-full-page/);
    for (const lang of ["en", "zh-Hans"]) {
      const edition = result.match(new RegExp('<article class="section" data-reader-copy lang="' + lang + '">([\\s\\S]*?)</article>'))?.[1];
      assert.ok(edition, entry.page + " " + lang);
      const gloss = entry.primary_mapping.gloss[lang].replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
      assert.ok(edition.includes("<p>" + gloss + "</p>"), entry.page + " " + lang);
    }
    const archive = result.split("data-reader-fragment-source>")[1];
    assert.ok(archive, entry.page);
    const ids = Array.from(source.matchAll(/\bid="([^"]+)"/g), item => item[0]);
    for (const id of ids) assert.ok(result.includes(id), entry.page + " " + id);
  }
});

test("the SPACE reading editions preserve all eight concepts, the protocol record and the archived chapter", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const name = "protocol/protocol.space.html";
  const source = readFileSync(join(__dirname, "..", name), "utf8");
  const output = integrateSiteInterface(name, source);
  const [english, chinese] = [...output.matchAll(/<article lang="(?:en|zh-Hans)" data-reader-copy>([\s\S]*?)<\/article>/g)].map(match => match[1]);
  for (const edition of [english, chinese]) {
    assert.equal([...edition.matchAll(/class="label">S[1-8]</g)].length, 8);
    assert.match(edition, /UNI-SPACE-001/);
    assert.match(edition, /1\.3 \/ 2026-08-07/);
    assert.equal([...edition.matchAll(/<tr><td>/g)].length, 6);
  }
  assert.match(english, /Expert review pending/);
  assert.match(chinese, /等待专家评审/);
  assert.match(output, /<details data-reader-fragment-source class="section reader-source">[\s\S]*?Collanguage hypothesis sky/);
});

test("Experiment 001A has both complete overviews with unchanged results and original anchors", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const path = "experiments/001a-m-human.html";
  const source = readFileSync(join(__dirname, "..", path), "utf8");
  const output = integrateSiteInterface(path, source);
  const [reading, archive] = output.split("<details data-reader-fragment-source");
  const [, english, chinese] = reading.split(/<div lang="(?:en|zh-Hans)" data-reader-copy>/);
  for (const edition of [english, chinese]) {
    assert.equal((edition.match(/<section /g) || []).length, 12);
    assert.match(edition, /p=0\.0835/);
    assert.match(edition, /p=0\.0608/);
    assert.match(edition, /001a\/preregistration\.html/);
  }
  assert.match(english, /Inconclusive—human result still pending/);
  assert.match(chinese, /无法判断，真人结果仍待定/);
  assert.match(chinese, /id="reading-zh-Hans-results"/);
  assert.match(archive, /id="results"/);
  assert.match(archive, /id="assessment"/);
});

test("the mapping framework editions preserve the seven hypotheses and link to their own locale", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const path = "protocol/protocol.mapping-framework.html";
  const source = readFileSync(join(__dirname, "..", path), "utf8");
  const html = integrateSiteInterface(path, source);
  const [reader, archive] = html.split("<details data-reader-fragment-source");
  const [, english, chinese] = reader.split(/<div class="reader-mapping-framework" lang="(?:en|zh-Hans)" data-reader-copy>/);
  for (const [locale, edition] of [["en", english], ["zh-Hans", chinese]]) {
    assert.equal((edition.match(/<details class="hypothesis-record"/g) || []).length, 7);
    assert.equal((edition.match(/<tr>/g) || []).length, 82);
    assert.ok(edition.includes('href="#reading-' + locale + '-diachronic"'));
    for (const [, id] of edition.matchAll(/aria-labelledby="([^"]+)"/g)) {
      assert.ok(edition.includes('id="' + id + '"'));
    }
    assert.equal((edition.match(/<a\b/g) || []).length, (edition.match(/<\/a>/g) || []).length);
  }
  assert.match(chinese, /评审状态/);
  assert.match(chinese, /拉丁语 WANDER／STRAY 的映射待定/);
  assert.match(english, /They do not constitute a mandatory borrowing path/);
  assert.match(archive, /id="diachronic"/);
});

test("all frozen decision records have translations for displayed governance prose", async () => {
  const { Script } = require("node:vm");
  const { integrateSiteInterface, integrateReviewDecisions } = await import("../scripts/integrate-site-interface.mjs");
  const register = require("../data/candidates/package-g-decision-register.v0.1.json");
  const dataPath = join(__dirname, "..", "js", "review-decisions.js");
  const htmlPath = join(__dirname, "..", "review-decisions.html");
  const script = integrateReviewDecisions(readFileSync(dataPath, "utf8"));
  const html = integrateSiteInterface("review-decisions.html", readFileSync(htmlPath, "utf8"));
  assert.doesNotThrow(() => new Script(script));
  assert.equal(register.records.length, 19);
  assert.match(script, /F 包记录了尚未解决的证据缺口/);
  assert.match(script, /词性拆分/);
  assert.match(script, /class="reader-source-record" lang="en"/);
  assert.match(html, /data-reader-zh="需要证据"/);
  assert.match(html, /<noscript>[\s\S]*?package-g-decision-register\.v0\.1\.json/);
});

test("Candidate Review localizes all prose across 19 frozen records and retains recorded forms", async () => {
  const { Script } = require("node:vm");
  const { integrateSiteInterface, integrateCandidateReview } = await import("../scripts/integrate-site-interface.mjs");
  const { candidateDisplayedTranslations } = await import("../scripts/reader-candidate-review-edition.mjs");
  const queue = require("../data/candidates/package-f-review-queue.v0.1.json");
  const script = integrateCandidateReview(readFileSync(join(__dirname, "../js/candidate-review.js"), "utf8"));
  const html = integrateSiteInterface("candidate-review.html", readFileSync(join(__dirname, "../candidate-review.html"), "utf8"));
  assert.doesNotThrow(() => new Script(script));
  assert.equal(queue.records.length, 19);
  assert.equal(candidateDisplayedTranslations.size, 205);
  assert.match(script, /法语候选词形：vers le haut／en haut/);
  assert.match(script, /class="reader-source-record" lang="en"/);
  assert.match(html, /data-reader-zh="需要证据"/);
});

test("all 54 active candidate cards preserve identity and expose bilingual prose and original notes", async () => {
  const { runInNewContext } = require("node:vm");
  const { integrateCandidateResultLabels } = await import("../scripts/integrate-site-interface.mjs");
  const source = readFileSync(join(__dirname, "../js/production-candidate-data.js"), "utf8");
  const sandbox = { URLSearchParams, UnilanguageData: require("../js/language-book-data.js") };
  runInNewContext(integrateCandidateResultLabels(source), sandbox);
  const corpus = require("../data/candidates/production-corpus.v0.1.json");
  const { activeRecords, renderCandidate } = sandbox.UnilanguageCandidates;
  assert.equal(activeRecords(corpus).length, 54);
  for (const record of activeRecords(corpus)) {
    for (const isDictionary of [false, true]) {
      const html = renderCandidate(record, isDictionary);
      assert.ok(html.includes('data-candidate-id="' + record.candidate_id + '"'));
      assert.ok(html.includes("candidateId=" + encodeURIComponent(record.candidate_id)));
      assert.match(html, /待核内容与证据边界/);
      assert.match(html, /候选说明原文/);
      assert.match(html, /未发表/);
      assert.doesNotMatch(html, />undefined<|>null<|\[object Object\]/);
    }
  }
});

test("Hypothesis Lab retains scope, methods, test values and both distinct observations in each edition", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const path = "hypothesis-lab.html";
  const result = integrateSiteInterface(path, readFileSync(join(__dirname, "..", path), "utf8"));
  const [editions, original] = result.split("<details data-reader-fragment-source");
  const [, english, chinese] = editions.split(/<article class="reader-hypothesis-lab" lang="(?:en|zh-Hans)" data-reader-copy>/);
  for (const edition of [english, chinese]) {
    assert.equal((edition.match(/<section /g) || []).length, 11);
    assert.equal((edition.match(/<tr>/g) || []).length, 37);
    assert.match(edition, /RR=1\.556/);
    assert.match(edition, /Fisher p=\.4185/);
    assert.match(edition, /dictionary\/moon/);
    assert.match(edition, /man ↔ 氓 méng \/ máng/);
    assert.match(edition, /man \/mæn\/ ↔ 男 nán/);
  }
  assert.match(chinese, /状态规则：/);
  assert.match(chinese, /有文献记录的日耳曼语继承词族/);
  assert.match(english, /chiefly in 流氓/);
  assert.match(original, /id="uni-sound-mn-001"/);
});

test("Vocabulary display order ignores case, breaks same-form ties by ID and places non-Latin forms last", async () => {
  const { sortVocabulary } = await import("../scripts/reader-collections.mjs");
  const input = [
    ["z", "time"], ["d", "六十四卦"], ["c", "containment"],
    ["b", "aB"], ["a", "AB"], ["e", "aba"], ["f", "Namcha Barwa"],
  ];
  const original = input.slice();
  assert.deepEqual(
    sortVocabulary(input, record => record[1], record => record[0]).map(record => record[0]),
    ["a", "b", "e", "c", "f", "z", "d"],
  );
  assert.deepEqual(input, original);
});

test("Dictionary publication localizes every card renderer and retains normal search routing", async () => {
  const { Script } = require("node:vm");
  const { integrateSearchNavigation, integrateSpecialDictionaryCard } = await import("../scripts/integrate-site-interface.mjs");
  const source = file => readFileSync(join(__dirname, "../js", file), "utf8");
  const search = integrateSearchNavigation(source("search.js"));
  const pipeline = integrateSpecialDictionaryCard(source("second-pipeline.js"), "pipeline");
  const abhor = integrateSpecialDictionaryCard(source("abhor-reader-layers.js"), "abhor");
  for (const program of [search, pipeline, abhor]) assert.doesNotThrow(() => new Script(program));
  assert.match(search, /organ\/speech polysemy of Latin lingua/);
  assert.match(pipeline, /法定地名登记/);
  assert.match(abhor, /term\("Author dialect observation"\)/);
  assert.match(search, /production\.mapperUrl\(entry\.primary_mapping\.source\.word,identity\)/);
});

test("Mapper publication keeps evidence states and adds localized source and pilot copy", async () => {
  const { Script, runInNewContext } = require("node:vm");
  const { integrateMapperMessages, integrateSpecialDictionaryCard } = await import("../scripts/integrate-site-interface.mjs");
  const source = file => readFileSync(join(__dirname, "../js", file), "utf8");
  const mapper = integrateMapperMessages(source("semantic-mapper.js"));
  assert.doesNotThrow(() => new Script(mapper));
  assert.match(mapper, /organ\/speech polysemy of Latin lingua/);
  assert.match(mapper, /尚未验证为认知规律/);
  const context = {};
  runInNewContext(integrateSpecialDictionaryCard(source("second-pipeline.js"), "pipeline"), context);
  const { entries } = require("../data/language-book.v1.0.json");
  const pipeline = context.UnilanguageSecondPipeline;
  for (const entry of entries.filter(pipeline.isPilot)) {
    const html = pipeline.render(entry);
    assert.match(html, /研究记录原文、来源与反向解释/);
    assert.match(html, /证据状态/);
    assert.match(html, /&quot;evidence&quot;/);
    assert.doesNotMatch(html, /\[object Object\]/);
  }
});

test("author ownership, automatic dictionary index, and discussion are independent", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const { authorVocabulary } = await import("../scripts/reader-collections.mjs");
  const { entries } = require("../data/language-book.v1.0.json");
  const home = integrateSiteInterface("index.html", readFileSync(join(__dirname, "../index.html"), "utf8"));
  const collection = integrateSiteInterface("collanguage.html", readFileSync(join(__dirname, "../collanguage.html"), "utf8"));
  const dictionary = integrateSiteInterface("dictionary.html", readFileSync(join(__dirname, "../dictionary.html"), "utf8"));
  const discussion = integrateSiteInterface("space-discussion.html", readFileSync(join(__dirname, "../space-discussion.html"), "utf8"));
  const mislabeled = [undefined, "", "劉金凱", "An external contributor"].map(author => ({ ...entries[0], author }));
  assert.deepEqual(authorVocabulary(mislabeled), []);
  assert.equal((collection.match(/data-author-entry=/g) || []).length, authorVocabulary(entries).length);
  const name = '<span data-collanguage-author data-reader-text><span lang="zh-Hans"><span lang="zh-Hant">劉金凱</span></span>' +
    '<span class="reader-separator"> · </span><span lang="en">Jinkai Liu</span></span>';
  assert.equal(collection.split(name).length - 1, authorVocabulary(entries).length + 1);
  assert.ok(authorVocabulary(entries).every(entry => entry.author === "Jinkai Liu"));
  assert.match(collection, /刘金凯思想与研究/);
  assert.doesNotMatch(collection.replaceAll("刘金凯思想与研究", ""), /刘金凯|刘金凱|劉金凯/);
  for (const slug of ["new", "horizon", "abhor", "horse"]) {
    assert.ok(collection.includes('href="words/' + slug + '.html"'));
    assert.ok(!home.includes('href="words/' + slug + '.html"'));
  }
  assert.equal((dictionary.match(/data-index-entry=/g) || []).length, 42);
  assert.equal((dictionary.match(/data-index-candidate=/g) || []).length, 54);
  assert.match(dictionary, /id="discussion-index"/);
  assert.match(discussion, /No attributed community discussions/);
  assert.doesNotMatch(discussion, /<form\b/);
});

test("structured full word editions retain all ten sections and their complete archival research objects", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  for (const [slug, historicalForm, reference] of [
    ["above", "abufan", "REF-MW-ABOVE"], ["form", "furme", "REF-MW-FARM"],
    ["press", "premere", "REF-CNRTL-PRESSER"], ["sign", "signum", "REF-CNRTL-COGNITION"],
  ]) {
    const page = "words/" + slug + ".html";
    const source = readFileSync(join(__dirname, "..", page), "utf8");
    const result = integrateSiteInterface(page, source);
    const editions = [...result.matchAll(/<article class="reader-word-full" data-reader-copy lang="([^"]+)">([\s\S]*?)<\/article>/g)];
    assert.equal(editions.length, 2, slug);
    for (const [, locale, edition] of editions) {
      assert.equal((edition.match(/<section class="word-section section">/g) || []).length, 10, slug + " " + locale);
      assert.ok(edition.includes(historicalForm), slug);
      assert.ok(edition.includes(reference), slug);
      assert.match(edition, /href="#word-source-archive"/);
    }
    assert.match(editions[1][2], /中国大陆纸本证据仍待核/);
    assert.ok(result.includes(source.match(/<pre\b[^>]*>[\s\S]*?<\/pre>/)[0]));
  }
});

test("WATER and FIGURE full readers preserve research boundaries and the source record", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  for (const [slug, sectionCount, sourceId, scope] of [
    ["water", 4, "SRC-EXP-002-PRIMARY", "结论不确定"],
    ["figure", 3, "REF-CNRTL-FIGURE", "理解及结构恢复实验仍待核"],
  ]) {
    const page = "words/" + slug + ".html";
    const source = readFileSync(join(__dirname, "..", page), "utf8");
    const result = integrateSiteInterface(page, source);
    const editions = [...result.matchAll(/<article class="reader-word-full" data-reader-copy lang="([^"]+)">([\s\S]*?)<\/article>/g)];
    assert.equal(editions.length, 2);
    for (const [, locale, edition] of editions) {
      assert.equal((edition.match(/<section\b/g) || []).length, sectionCount, slug + " " + locale);
      assert.ok(edition.includes(sourceId), slug);
    }
    assert.ok(editions[1][2].includes(scope), slug);
    assert.ok(result.includes(source.match(/<pre\b[^>]*>[\s\S]*?<\/pre>/)[0]));
  }
});

test("FIL preserves five independent candidate or control assessments and archival evidence anchors", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const path = "words/fil.html";
  const source = readFileSync(join(__dirname, "..", path), "utf8");
  const html = integrateSiteInterface(path, source);
  for (const locale of ["en", "zh-Hans"]) {
    const table = html.match(new RegExp('id="reading-' + locale + '-research-evidence"[^>]*>[\\s\\S]*?</tbody>'))[0];
    assert.equal((table.match(/<th scope="row">/g) || []).length, 5);
    assert.match(table, /肥 féi/);
    assert.match(table, /细丝 xì sī/);
  }
  assert.match(html, /id="research-evidence"/);
  assert.match(html, /id="word-source-archive"/);
  assert.match(html, /语音对照／已驳回/);
  assert.match(html, /Sound control \/ rejected/);
});

test("the public discussion manifest feeds the Dictionary without admitting suggestions as reviewed entries", async () => {
  const { renderDiscussionIndex } = await import("../scripts/reader-discussion-index.mjs");
  const index = { discussions: [{
    id: "test-topic", publication_authorized: true, editorial_review: "confirmed", public_credit: "Example public byline", public_source: "https://example.org/discussion",
    title: { en: "Example topic", "zh-Hans": "示例主题" },
    summary: { en: "Example public summary", "zh-Hans": "示例公开摘要" },
  }], vocabulary_suggestions: [{
    id: "test-form", publication_authorized: true, editorial_review: "confirmed", discussion_id: "test-topic", status: "pending_review", form: "example",
    proposed_sense: { en: "Example meaning", "zh-Hans": "示例义项" },
  }] };
  const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  const text = (en, zh, renderText = escape) => renderText(en) + "｜" + renderText(zh);
  const render = () => renderDiscussionIndex(index, [], text, escape);
  const output = render();
  assert.match(output.discussions, /Example public byline/);
  assert.match(output.suggestions, /href="#discussion-test-topic"/);
  assert.match(output.vocabulary, /space-discussion\.html#suggestion-test-form/);
  assert.match(output.vocabulary, /Pending review｜待审核/);
  assert.doesNotMatch(output.vocabulary, /words\//);
  for (const field of [index.discussions[0].title, index.discussions[0].summary, index.vocabulary_suggestions[0].proposed_sense]) {
    field.en = "<b>markup & text</b>";
    field["zh-Hans"] = "<b>标记</b>";
  }
  const escaped = render();
  assert.equal((escaped.discussions.match(/&lt;b&gt;markup &amp; text&lt;\/b&gt;/g) || []).length, 2);
  assert.match(escaped.suggestions, /&lt;b&gt;标记&lt;\/b&gt;/);
  assert.doesNotMatch(escaped.discussions + escaped.suggestions, /<b>/);
  const { publicationFileAllowed } = await import("../scripts/publication-file-policy.mjs");
  assert.equal(publicationFileAllowed("data/space-discussion-index.v1.json"), false);
  index.discussions[0].publication_authorized = false;
  assert.throws(render, /Invalid public discussion record/);
  index.discussions[0].publication_authorized = true;
  delete index.vocabulary_suggestions[0].editorial_review;
  assert.throws(render, /Invalid pending vocabulary suggestion/);
  index.vocabulary_suggestions[0].editorial_review = "confirmed";
  index.vocabulary_suggestions[0].status = "reviewed";
  assert.throws(render, /Invalid pending vocabulary suggestion/);
  index.vocabulary_suggestions[0].status = "pending_review";
  index.discussions[0].public_source = "javascript:alert(1)";
  assert.throws(render, /Invalid public discussion record/);
});

test("focused reading editions retain historical stages, controls and archived source anchors", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  for (const [slug, forms, historical] of [
    ["convent", ["会 huì", "聚 jù", "合 hé", "困 kùn", "修道院 xiūdàoyuàn"], /conventio/],
    ["montrer", ["示 shì", "显 xiǎn", "指 zhǐ", "梦 mèng", "展示 zhǎn shì"], /monstrare/],
    ["marchand", ["贸 mào", "商 shāng", "贩 fàn", "马 mǎ", "商人 shāng rén"], /\*mercatare \/ \*mercatantem/],
  ]) {
    const route = "words/" + slug + ".html";
    const source = readFileSync(join(__dirname, "..", route), "utf8");
    const output = integrateSiteInterface(route, source);
    for (const locale of ["en", "zh-Hans"]) {
      const edition = output.split('<article class="reader-word-full" data-reader-copy lang="' + locale + '">')[1];
      const research = edition.split('id="reading-' + locale + '-research-evidence"')[1].split("</tbody>")[0];
      assert.equal((research.match(/<tr>/g) || []).length, 6, slug);
      for (const form of forms) assert.ok(research.includes(form), form);
      assert.match(edition, historical);
    }
    assert.match(output, /获批范围限于有条件实施/);
    assert.match(output, /id="research-evidence"/);
    assert.match(output, /id="word-source-archive"/);
  }
});

test("Mapper stage cards retain forms and evidence status while offering a translated decision", async () => {
  const { runInNewContext } = require("node:vm");
  const { integrateDiachronicReader } = await import("../scripts/integrate-site-interface.mjs");
  const source = readFileSync(join(__dirname, "..", "js", "diachronic-mapping.js"), "utf8");
  const sandbox = {};
  runInNewContext(integrateDiachronicReader(source), sandbox);
  const render = slug => sandbox.UnilanguageDiachronic.renderCards(data.entries.find(x => x.slug === slug), "words/" + slug + ".html#research");
  const convent = render("convent");
  assert.equal((convent.match(/data-stage="CV2"/g) || []).length, 2);
  assert.match(convent, /仅进入语义候选短名单，精选映射仍待定/);
  assert.match(convent, /语音：/);
  assert.match(convent, /未评估/);
  assert.match(convent, /words\/convent\.html#research/);
  assert.match(render("abandon"), /Old French pronunciation is still pending/);
  assert.match(render("sky"), /not the cited word’s first attestation/);
  assert.match(render("montrer"), /法兰西学院记录的拼式自 1740 年沿用至今/);
  assert.match(render("marchand"), /商人／经销者（名词）/);
  const mapper = sandbox.UnilanguageDiachronic;
  for (const entry of data.entries.filter(mapper.featured)) {
    const result = mapper.renderFeatured(entry);
    assert.match(result, /class="featured-mapping-label"><span data-reader-text>/, entry.slug);
    assert.match(result, /class="featured-boundary"><span data-reader-text>/, entry.slug);
  }
  for (const entry of data.entries.filter(mapper.isPilot)) {
    const model = entry.diachronic_semantic_mapping;
    const cards = render(entry.slug);
    for (const card of model.display_selection.stage_cards) {
      const mapping = model.mappings.find(item => item.stage_mapping_id === card.stage_mapping_ref);
      const candidate = mapping.candidates.find(item => item.candidate_id === card.candidate_ref);
      const reason = candidate?.decision_reason || mapping.search.stop_reason;
      assert.ok(reason, entry.slug);
      assert.doesNotMatch(cards, new RegExp("<p>" + reason.replace(/[.*+?^\${}()|[\]\\]/g, "\\$&") + "</p>"), entry.slug);
    }
  }
});

test("SKY readers retain tables, all candidate records, authored prose identity and archived anchors", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const route = "words/sky.html";
  const source = readFileSync(join(__dirname, "..", route), "utf8");
  const output = integrateSiteInterface(route, source);
  const current = output.split('<details id="word-source-archive"')[0];
  const [english, chinese] = current.split('<div class="reader-word-full" data-reader-copy lang="zh-Hans">');
  const original = source.match(/<main\b[^>]*>([\s\S]+?)<\/main>/)[1];
  const count = (text, pattern) => [...text.matchAll(pattern)].length;
  for (const [locale, edition] of [["en", english], ["zh-Hans", chinese]]) {
    assert.equal(count(edition, /<tr>/g), count(original, /<tr>/g), locale + " table rows");
    for (const number of ["01", "02", "03", "04", "05", "06", "07", "08"]) {
      assert.match(edition, new RegExp("SKY-" + number + " "), locale);
    }
    for (const landmark of ["archive-literary", "archive-yijing", "archive-evidence", "research", "references"]) {
      assert.ok(edition.includes('id="reading-' + locale + '-' + landmark + '"'));
      assert.ok(output.includes('id="' + landmark + '"'));
    }
    assert.match(edition, /TC3-SKY-SRC-11/);
    assert.match(edition, /UNI-SKY-001/);
  }
  assert.match(english, /English literary translation/);
  assert.match(english, /Standing on a mountain/);
  assert.match(chinese, /作者原文 · 简体字转写/);
  assert.match(chinese, /站在山上向天空仰望，觉得天上的白云在游走/);
  assert.match(output, /站在山上向天空仰望，覺得天上的白雲在遊走/);
});

test("UNIVERSE, MAN, SOUND and LANGUAGE retain research structure and an exact source archive", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const words = [
    ["universe", "UNIVERSE", /the universe is a poem/i, /作者原始假说/],
    ["man", "MAN", /94\s*\/\s*100/, /94\s*[／/]\s*100/],
    ["sound", "SOUND", /It was frozen music/, /那是凝固的音乐/],
    ["language", "LANGUAGE", /lexical stream of consciousness/i, /词汇意识流/],
  ];
  for (const [slug, name, enText, zhText] of words) {
    const route = "words/" + slug + ".html";
    const source = readFileSync(join(__dirname, "..", route), "utf8");
    const original = source.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1]
      .replaceAll("https://www.cnrtl.fr/etymologie/son/substantif", "https://www.cnrtl.fr/etymologie/son/nom")
      .replace('<a href="human.html">Human</a>', '<a href="man.html">Human</a>')
      .replace('<a href="knowledge.html">Knowledge</a>', "Knowledge")
      .replace('<a href="time.html">Time</a>', "Time");
    const output = integrateSiteInterface(route, source);
    const [readers, archive] = output.split('<details id="word-source-archive"');
    const withoutNotices = archive.replace(/<span data-citation-notice[^>]*>[\s\S]*?<\/time><\/span>/g, "");
    assert.ok(withoutNotices.includes(original), name + " original with existing citation repairs");
    const [en, zh] = readers.split('<div class="reader-word-full" data-reader-copy lang="zh-Hans" data-reader-fragment-source>');
    assert.ok(en.includes(name + " reading edition"));
    assert.ok(zh.includes(name + " 词条阅读版"));
    assert.match(en, enText);
    assert.match(zh, zhText);
    const sourceIds = [...original.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    const sourceLinks = [...new Set([...original.matchAll(/href="(https:\/\/[^"]+)"/g)].map(match => match[1]))];
    const archiveOnly = slug === "universe" ? new Set([
      "https://ctext.org/dictionary.pl?char=%E6%96%A1&amp;if=en",
      "https://ctext.org/dictionary.pl?char=%E6%B8%A6&amp;if=en",
      "https://ctext.org/text.pl?if=gb&amp;node=3206",
    ]) : new Set();
    for (const [locale, body] of [["en", en], ["zh-Hans", zh]]) {
      for (const id of sourceIds) assert.ok(body.includes('id="reading-' + locale + '-' + id + '"'), name + " " + id);
      for (const link of sourceLinks) {
        assert.equal(body.includes('href="' + link + '"'), !archiveOnly.has(link), name + " " + link);
      }
      for (const tag of ["section", "article", "table", "tr"]) {
        const pattern = new RegExp("<" + tag + "\\b", "g");
        assert.equal([...body.slice(body.indexOf('<div class="reader-word-full"') + 1).matchAll(pattern)].length,
          [...original.matchAll(pattern)].length, name + " " + locale + " " + tag);
      }
    }
  }
});

test("ADVANCE, LIGHT, AT and A/AN retain literary versions and research provenance", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const rows = [
    ["advance", "ADVANCE", /Research Candidate, limited to going/, /朝另一个位置移动/],
    ["light", "LIGHT", /Music of Heaven, Like Light/, /我在念诵那永远不落幕的光明/],
    ["at", "AT", /When I first met you, you shimmered with light/, /第一次遇见你的时候，你闪闪地发着光/],
    ["a-indefinite-article", "A/AN", /conditioned allomorphs/, /条件异形/],
  ];
  for (const [slug, title, enText, zhText] of rows) {
    const route = "words/" + slug + ".html";
    const source = readFileSync(join(__dirname, "..", route), "utf8");
    const original = source.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
    const [readers, archive] = integrateSiteInterface(route, source).split('<details id="word-source-archive"');
    const [, en, zh] = readers.split(/<div class="reader-word-full" data-reader-copy lang="(?:en|zh-Hans)" data-reader-fragment-source>/);
    for (const [locale, body, sample] of [["en", en, enText], ["zh-Hans", zh, zhText]]) {
      assert.ok(body.startsWith("<h2>" + title));
      assert.match(body, sample);
      for (const [, id] of original.matchAll(/\bid="([^"]+)"/g)) {
        assert.ok(body.includes('id="reading-' + locale + '-' + id + '"'), slug + " " + id);
        assert.ok(archive.includes('id="' + id + '"'), slug + " source " + id);
      }
      for (const tag of ["section", "article", "table", "tr", "figure", "img"]) {
        const pattern = new RegExp("<" + tag + "\\b", "g");
        assert.equal([...body.matchAll(pattern)].length, [...original.matchAll(pattern)].length, slug + " " + tag);
      }
      for (const [pre] of original.matchAll(/<pre\b[^>]*>[\s\S]*?<\/pre>/g)) {
        assert.ok(body.includes(pre), slug + " raw evidence retained");
      }
      const pairCount = [...original.matchAll(/class="literary-pair\b/g)].length;
      assert.equal([...body.matchAll(/data-reader-literary-single/g)].length, pairCount, slug + " complete literary pairs");
      for (const [pair] of original.matchAll(/<div class="literary-pair[^"]*">\s*<div lang="zh-Hans">[\s\S]*?<\/div>\s*<div lang="en">[\s\S]*?<\/div>\s*<\/div>/g)) {
        const selected = pair.match(new RegExp('<div lang="' + locale + '">([\\s\\S]*?)</div>'))[1];
        for (const [paragraph] of selected.matchAll(/<p(?: class="literary-lede")?>[\s\S]*?<\/p>/g)) {
          assert.ok(body.includes(paragraph), slug + " " + locale + " literary paragraph or verse");
        }
      }
    }
    assert.match(archive, zhText.source === "条件异形" ? /<details/ : zhText);
  }
});

test("Ten early A entries retain both readings, archival anchors and evidence structure", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const entries = [
    ["aback", /you are the bearers of civilization/, /文明在你背后/, "A12"],
    ["abandon", /Full author addendum/, /作者补充全文/, "REF-CNRTL-ABANDON"],
    ["abash", /By building bridges between languages/, /架起語言之間的橋梁/, "B2-A-PA"],
    ["abbey", /rosebuds grow/, /生长出玫瑰蓓蕾/, "B2-B-BA"],
    ["abbreviate", /a tangible change of shape/, /可感的形态变化/, "LATIN-BREVIS"],
    ["abbreviation", /the act or result of shortening/, /缩略行为或结果/, "LATIN-BREVIS"],
    ["abdicate", /one gives orders/, /在位者发号施令/, "REF-MW-ABDICATE"],
    ["abdomen", /holding hunger, breath, growth/, /收藏着饥饿、呼吸、成长/, "LATIN-ABDOMEN"],
    ["abdominal", /a related literary proposition/, /关联文学命题/, "REF-CAMBRIDGE-ABDOMINAL"],
    ["aberrant", /a goose’s mistaken call/, /家鹅的讹音/, "REF-MW-ERR"],
  ];
  for (const [slug, english, chinese, reference] of entries) {
    const path = "words/" + slug + ".html";
    const frozen = readFileSync(join(__dirname, "..", path), "utf8");
    const original = frozen.match(/<main\b[^>]*>([\s\S]+?)<\/main>/)[1];
    const [readers, archive] = integrateSiteInterface(path, frozen).split('<details id="word-source-archive"');
    const [, en, zh] = readers.split(/<div class="reader-word-full" data-reader-copy lang="(?:en|zh-Hans)" data-reader-fragment-source>/);
    assert.match(en, english);
    assert.match(zh, chinese);
    for (const [locale, body] of [["en", en], ["zh-Hans", zh]]) {
      assert.ok(body.includes(reference), slug + " source " + reference);
      for (const [, id] of original.matchAll(/\bid="([^"]+)"/g)) {
        assert.ok(body.includes('id="reading-' + locale + '-' + id + '"'), slug + " reader " + id);
        assert.ok(archive.includes('id="' + id + '"'), slug + " archive " + id);
      }
      for (const tag of ["section", "article", "details", "table", "tr"]) {
        const pattern = new RegExp("<" + tag + "\\b", "g");
        assert.equal([...body.matchAll(pattern)].length, [...original.matchAll(pattern)].length, slug + " " + tag);
      }
    }
    if (slug === "abash") assert.match(zh, /lang="zh-Hant"/);
  }
});

test("The final thirteen readings preserve source anchors and localize poem controls", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const slugs = [
    "abeyance", "abhor", "abound", "abridge", "absolute", "acumen", "aliment",
    "generate", "horizon", "horse", "media", "namcha-barwa", "new",
  ];
  const corpus = JSON.parse(readFileSync(join(__dirname, "../data/language-book.v1.0.json"), "utf8"));
  assert.equal(corpus.entries.length, 42);
  for (const { page } of corpus.entries) {
    const source = readFileSync(join(__dirname, "..", page), "utf8");
    const localized = integrateSiteInterface(page, source);
    assert.deepEqual([...localized.matchAll(/class="reader-word-full" data-reader-copy lang="([^"]+)"/g)]
      .map(match => match[1]), ["en", "zh-Hans"], page);
  }
  for (const slug of slugs) {
    const path = "words/" + slug + ".html";
    const frozen = readFileSync(join(__dirname, "..", path), "utf8");
    const original = frozen.match(/<main\b[^>]*>([\s\S]+?)<\/main>/)[1];
    const [readers, archive] = integrateSiteInterface(path, frozen).split('<details id="word-source-archive"');
    const [, en, zh] = readers.split(/<div class="reader-word-full" data-reader-copy lang="(?:en|zh-Hans)" data-reader-fragment-source>/);
    assert.ok(en && zh && archive, slug);
    for (const [, id] of original.matchAll(/\bid="([^"]+)"/g)) {
      assert.ok(en.includes('id="reading-en-' + id + '"'), slug + " English " + id);
      assert.ok(zh.includes('id="reading-zh-Hans-' + id + '"'), slug + " Chinese " + id);
      assert.ok(archive.includes('id="' + id + '"'), slug + " archive " + id);
    }
    if (slug === "namcha-barwa") {
      assert.match(en, /id="reading-en-poem-tab-en"[^>]+aria-selected="true" aria-controls="reading-en-poem-panel-en"/);
      assert.match(zh, /id="reading-zh-Hans-poem-tab-zh"[^>]+aria-selected="true" aria-controls="reading-zh-Hans-poem-panel-zh"/);
      assert.match(archive, /aria-controls="poem-panel-zh"/);
    }
    if (slug === "new") {
      assert.match(en, /<p lang="en">Build bridges between languages/);
      assert.doesNotMatch(en, /<p lang="zh-Hans">架起语言之间的桥梁/);
      assert.match(zh, /<p lang="zh-Hans">架起语言之间的桥梁/);
      assert.doesNotMatch(zh, /<p(?: lang="en")?>Build bridges between languages/);
    }
  }
});

test("Specialized Mapper associations localize headings and disclose original wording", async () => {
  const { runInNewContext } = require("node:vm");
  const { integrateSpecialDictionaryCard, integrateDiachronicReader } = await import("../scripts/integrate-site-interface.mjs");
  const root = join(__dirname, "..");
  const dataset = JSON.parse(readFileSync(join(root, "data/language-book.v1.0.json"), "utf8"));
  const source = readFileSync(join(root, "js/second-pipeline.js"), "utf8");
  const runtime = {};
  runInNewContext(integrateSpecialDictionaryCard(source, "pipeline"), runtime);
  const namcha = dataset.entries.find(entry => entry.slug === "namcha-barwa");
  const rendered = runtime.UnilanguageSecondPipeline.render(namcha);
  assert.match(rendered, /<h3>.*lang="en">Name analysis<.*lang="zh-Hans">名称分析</);
  assert.match(rendered, /<details><summary>.*关联记录原文.*<\/summary><p>/);
  assert.ok(rendered.includes(namcha.semantic_associations[0].relation));
  assert.match(rendered, /<pre style="white-space:pre-wrap;overflow-wrap:anywhere">/);
  const abhor = dataset.entries.find(entry => entry.slug === "abhor");
  const abhorSource = readFileSync(join(root, "js/abhor-reader-layers.js"), "utf8");
  runInNewContext(integrateSpecialDictionaryCard(abhorSource, "abhor"), runtime);
  const abhorResult = runtime.UnilanguageAbhorReader.render(abhor, "mapper");
  assert.match(abhorResult, /<details><summary>.*作者记录原文.*<\/summary><p lang="zh-Hans">/);
  assert.ok(abhorResult.includes(abhor.dialectal_affective_semantic_candidate.author_attested_usage.reported_meaning));
  const stagesSource = readFileSync(join(root, "js/diachronic-mapping.js"), "utf8");
  runInNewContext(integrateDiachronicReader(stagesSource), runtime);
  const abeyance = dataset.entries.find(entry => entry.slug === "abeyance");
  const stages = runtime.UnilanguageDiachronic.renderCards(abeyance, "words/abeyance.html#research");
  assert.match(stages, /<details><summary>.*阶段记录原文.*<\/summary>/);
  assert.match(stages, /href="words\/abeyance\.html#research"/);
});

test("SOUND reading editions distinguish the verified scope of the twenty named sources", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const route = "words/sound.html";
  const output = integrateSiteInterface(route, readFileSync(join(__dirname, "..", route), "utf8"));
  const firstSource = /<p data-sound-source-scope>([^<]+)<\/p><p><a [^>]+>Merriam-Webster: sound<\/a> · PF-SOUND-01<\/p>/g;
  const notes = [...output.matchAll(firstSource)].map(match => match[1]);
  assert.equal(notes.length, 2);
  assert.match(notes[0], /PF-SOUND-02 covers the modern auditory noun/);
  assert.match(notes[1], /PF-SOUND-06 为线上辞书摘要/);
  assert.match(notes[1], /纸本、历史音值及拟议英汉词根关系均未在本次核查中验证/);
  assert.doesNotMatch(output, /href="https:\/\/www\.cnrtl\.fr\/etymologie\/son\/substantif"/);
  assert.match(output, /href="https:\/\/www\.cnrtl\.fr\/etymologie\/son\/nom">CNRTL: son<\/a> · PF-SOUND-03/);
});

test("SKY reading editions qualify dictionary evidence and cite the classical passages directly", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const route = "words/sky.html";
  const archive = readFileSync(join(__dirname, "..", route), "utf8");
  const output = integrateSiteInterface(route, archive);
  const notes = [...output.matchAll(/<p data-sky-source-scope>([^<]+)<\/p>/g)].map(match => match[1]);
  assert.equal(notes.length, 2);
  assert.match(notes[0], /do not date the order of the Middle English senses.*do not establish cross-language cognacy/);
  assert.match(notes[1], /不能确定中古英语各义的先后.*不确立跨语言同源关系/);
  assert.equal((output.match(/>Wikisource: Zhouyi, Qian<\/a>|>维基文库：《周易·乾》<\/a>/g) || []).length, 2);
  assert.equal((output.match(/>Wikisource: Book of Jin, Treatise on Astronomy, quoting the Zhoubi school<\/a>|>维基文库：《晋书·天文志》引周髀家说<\/a>/g) || []).length, 4);
  assert.equal((output.match(/https:\/\/ctext\.org\/dictionary\.pl\?char=/g) || []).length, 2);
  assert.equal((output.match(/https:\/\/ctext\.org\/book-of-changes\/qian/g) || []).length, 1);
  assert.match(output, /href="https:\/\/www\.zdic\.net\/hans\/天空">Han Dian: 天空<\/a>/);
  assert.match(output, /href="https:\/\/www\.zdic\.net\/hans\/天空">汉典：天空<\/a>/);
});

test("UNIVERSE keeps blocked URLs in the archive and scopes readable citations in both editions", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const route = "words/universe.html";
  const archive = readFileSync(join(__dirname, "..", route), "utf8");
  const rendered = integrateSiteInterface(route, archive);
  const [reading, archived] = rendered.split('<details id="word-source-archive"');
  const notes = [...reading.matchAll(/<p data-universe-source-scope>([^<]+)<\/p>/g)].map(match => match[1]);
  assert.equal(notes.length, 2);
  assert.match(notes[0], /historical sound fit remains unevaluated.*cognacy is established/i);
  assert.match(notes[1], /历史语音吻合度未评估.*同源关系均未确立/);
  const lists = [...reading.matchAll(/<ol class="source-list">([\s\S]*?)<\/ol>/g)].map(match => match[1]);
  assert.equal(lists.length, 2);
  for (const list of lists) {
    assert.equal((list.match(/<li id=/g) || []).length, 13);
    assert.equal((list.match(/href="https:/g) || []).length, 16);
    assert.match(list, /https:\/\/zh\.wikisource\.org\/wiki\/%E6%B7%AE%E5%8D%97%E5%AD%90\/%E9%BD%8A%E4%BF%97%E8%A8%93/);
  }
  assert.doesNotMatch(reading, /href="https:\/\/ctext\.org\//);
  assert.equal((archived.match(/href="https:\/\/ctext\.org\//g) || []).length, 3);
});

test("Space Language unifies reader navigation and retains the individual sections and discussion route", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const page = route => integrateSiteInterface(route, readFileSync(join(__dirname, "..", route), "utf8"));
  for (const route of ["index.html", "space-language.html", "space-discussion.html", "words/sky.html"]) {
    const nav = page(route).match(/<div id="reader-navigation-links"[^>]*>([\s\S]*?)<\/div>/)[1];
    assert.equal((nav.match(/href="(?:\.\.\/)?space-language\.html"/g) || []).length, 1);
    const destinations = [...nav.matchAll(/href="(?:\.\.\/)?([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(destinations.slice(-2), ["author-hub.html", "app/"]);
    assert.equal(destinations.length, 8);
    assert.equal(destinations.filter(link => link === "author-hub.html").length, 1);
    assert.doesNotMatch(nav, /href="(?:\.\.\/)?(?:author-ideas|collanguage)\.html"/);
    assert.equal(destinations.filter(link => link === "dictionary.html").length, 1);
    assert.doesNotMatch(nav, /art-associations|inspiration/);
    const participation = page(route).match(/<div class="reader-participation-links">([\s\S]*?)<div class="reader-navigation-preferences">/)[1];
    assert.match(participation, /art-associations\.html/);
    assert.match(participation, /inspiration\.html/);
    assert.equal(destinations.filter(link => link === "collanguage.html").length, 0);
    assert.match(nav, />Space Language<\/span>.*>航天语言<\/span>/);
    assert.doesNotMatch(nav, /space-discussion\.html|Space Language Initiative/);
    if (route === "space-language.html") assert.match(nav, /href="space-language\.html" aria-current="page"/);
    if (route === "space-discussion.html") assert.match(nav, /href="space-language\.html" aria-current="true"/);
  }

  const contents = page("space-language.html").match(/<nav[^>]*aria-labelledby="initiative-sections-nav"[^>]*>([\s\S]*?)<\/nav>/)[1];
  assert.deepEqual([...contents.matchAll(/<a href="([^"]+)"/g)].map(match => match[1]),
    ["#initiative", "#symbol-lab", "#community", "space-discussion.html", "#heritage"]);
  assert.match(page("space-discussion.html"), /目前尚未收录社区词汇建议/);
});


test("Author ideas preserve source labels, separate AI analysis and expose every research topic", async () => {
 const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
 const source = readFileSync(join(__dirname, "../author-ideas.html"), "utf8");
 const result = integrateSiteInterface("author-ideas.html", source);
 assert.equal((result.match(/data-idea-card/g)||[]).length, 12);
 assert.equal((result.match(/data-reader-original-copy/g)||[]).length, 59);
 assert.equal((result.match(/data-research-supplement/g)||[]).length, 20);
 assert.match(result, /research-workbench\.html#sets/);
 assert.match(result, /research-workbench\.html#coinage/);
 assert.match(result, /已有编辑整理摘要（非逐字原稿）/);
 assert.match(result, /AI 分析与限制/);
 assert.match(result, /href="author-hub.html" aria-current="true"/);
 for (const v of [1,2,3,4]) assert.match(result, new RegExp("href=\"legacy-language-book-"+v+"\\.html"));
 for (const [,id] of source.matchAll(/href="#([a-z-]+)"/g)) assert.ok(source.includes('id="'+id+'"'));
 assert.match(source, /perform表演，好表格/);
 assert.match(source, /demcrat，半治/);
});


test("combined author navigation preserves vocabulary, ideas and tool destinations",async()=>{
 const {integrateSiteInterface}=await import("../scripts/integrate-site-interface.mjs");
 const hub=integrateSiteInterface("author-hub.html",readFileSync(join(__dirname,"../author-hub.html"),"utf8"));
 assert.match(hub,/href="author-hub.html" aria-current="page"/);
 assert.match(hub,/劉金凱语言词汇与思想/);
 for(const target of ["collanguage.html","author-ideas.html","research-workbench.html#sets","research-workbench.html#coinage","research-workbench.html#properties"])assert.ok(hub.includes('href="'+target+'"'));
});

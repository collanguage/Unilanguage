const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const { entries } = require("../data/language-book.v1.0.json");

test("every author entry exposes an independent art section and does not inherit the author proposal", async () => {
  const { integrateSiteInterface } = await import("../scripts/integrate-site-interface.mjs");
  const authorEntries = entries.filter(entry => entry.author === "Jinkai Liu" && entry.page);
  assert.equal(authorEntries.length, 42);
  const overview = integrateSiteInterface("art-associations.html", readFileSync("art-associations.html", "utf8"));
  for (const entry of authorEntries) {
    const file = readFileSync(entry.page, "utf8");
    const page = integrateSiteInterface(entry.page, file);
    const art = page.match(/<section id="art-associations"[\s\S]+?(?=<\/main>)/g);
    assert.equal(art?.length, 1, entry.page);
    assert.match(art[0], /暂未选定音乐作品/);
    assert.match(art[0], /暂未选定画作或其他视觉作品/);
    assert.doesNotMatch(art[0], /Bilitis|data-art-platform-search|<(audio|video|iframe)\b/);
    assert.ok(page.includes('href="#art-associations"'));
    assert.ok(overview.includes('href="' + entry.page + '#art-associations"'));
  }
  const independentPage = integrateSiteInterface("words/unrecorded.html", '<html><head></head><main><h1>Other</h1></main></html>');
  assert.doesNotMatch(independentPage, /id="art-associations"/);
  assert.match(overview, /id="bilitis"[\s\S]*Francis Lai[\s\S]*劉金凱/);
  assert.match(overview, /cb38562554c/);
  assert.match(overview, /NtFrgMAC0BE/);
  assert.match(overview, /1541355245/);
  const search = overview.match(/<section data-art-platform-search[\s\S]*?<\/section>/)[0];
  assert.match(search, /have not verified a specific listing/);
  assert.match(search, /尚未核验两家平台/);
  assert.match(search, /aucune fiche précise/);
  assert.match(search, /<code lang="en">Bilitis Francis Lai<\/code>/);
  assert.deepEqual([...search.matchAll(/href="([^"]+)"/g)].map(([, href]) => href),
    ["https://y.qq.com/", "https://music.163.com/"]);
  assert.doesNotMatch(overview, /<(audio|video|iframe)\b/);
});

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const mapping = require('../data/legacy-archive/source-link-mapping.json');

test('source links resolve exact archived identities and preserve original provenance', async () => {
  const {archiveRecords, archivePages, localizeLegacySourceLinks} = await import('../scripts/reader-legacy-archive.mjs');
  assert.equal(mapping.length, 19);
  for (const source of mapping) {
    const record = archiveRecords.find(record => record.id === source.record_id);
    assert.equal(record.source_html_sha256, source.source_html_sha256);
    const page = archivePages.find(page => page.entries.some(record => record.id === source.record_id));
    const input = '<a class="source" href="' + source.source_url + '">Original source</a>';
    const html = localizeLegacySourceLinks('words/aback.html', input);
    assert.ok(html.includes('href="../' + page.name + '#legacy-entry-' + source.record_id + '"'));
    assert.ok(html.includes('data-legacy-original-url="' + source.source_url + '"'));
    assert.equal(localizeLegacySourceLinks('words/aback.html', html), html);
    assert.ok(localizeLegacySourceLinks('index.html', input).includes('href="' + page.name));
  }
  const unknown = '<a href="https://languagesbook.com/glossary/not-in-snapshot/">Unknown</a>';
  assert.equal(localizeLegacySourceLinks('words/aback.html', unknown), unknown);
  const text = '<p>Source URL: ' + mapping[0].source_url + '</p>';
  assert.equal(localizeLegacySourceLinks('index.html', text), text);
});

test('dynamic references from frozen data use the same local source destinations', async () => {
  const {integrateCitationDestinations} = await import('../scripts/integrate-site-interface.mjs');
  const {archiveRecords} = await import('../scripts/reader-legacy-archive.mjs');
  const source = integrateCitationDestinations(fs.readFileSync('js/reader-language.js', 'utf8'));
  const destinations = JSON.parse(source.match(/const citationDestinations = (.*);/)[1]);
  const dataset = JSON.parse(fs.readFileSync('data/language-book.v1.0.json', 'utf8'));
  const urls = new Set(dataset.entries.flatMap(entry => entry.references.map(ref => ref.url)).filter(url => url?.startsWith('https://languagesbook.com/')));
  assert.equal(urls.size, 19);
  for (const url of urls) {
    const target = destinations[new URL(url).href];
    assert.match(target, /^\/legacy-notes-a-\d+\.html#legacy-entry-\d+$/);
    const id = target.split('#legacy-entry-')[1];
    assert.ok(archiveRecords.some(record => record.id === id));
  }
});

test('first dynamic source rewrite preserves language, theme and fragment without storage', async () => {
  const {legacyCitationDestinations} = await import('../scripts/reader-legacy-archive.mjs');
  const source = fs.readFileSync('js/reader-language.js', 'utf8');
  const functionSource = source.slice(source.indexOf('  function readerUrl('), source.indexOf('  function isChineseChoice('));
  const context = {URL, location:new URL('https://language.vu/semantic-mapper?q=aback&ui=fr&theme=warm'),
    language:'fr', themeParameter:()=>'warm', citationDestinations:legacyCitationDestinations,
    readerRoutes:new Set(Object.values(legacyCitationDestinations).map(target => target.split('#')[0]))};
  vm.createContext(context);vm.runInContext(functionSource,context);
  const result = new URL(context.readerUrl('https://languagesbook.com/glossary/a-5/'));
  assert.equal(result.origin,'https://language.vu');assert.equal(result.searchParams.get('ui'),'fr');
  assert.equal(result.searchParams.get('theme'),'warm');assert.equal(result.hash,'#legacy-entry-11411');
  assert.equal(context.readerUrl('https://example.org/source'),'https://example.org/source');
});

test('rendered research source links use local archives without changing frozen research data', async () => {
  const {integrateSiteInterface} = await import('../scripts/integrate-site-interface.mjs');
  const frozenBefore = fs.readFileSync('data/language-book.v1.0.json', 'utf8');
  for (const slug of ['aback','abandon','abash','abbreviate','abbreviation','abdicate','aberrant','abeyance','abhor','above','at']) {
    const name = 'words/' + slug + '.html';
    const html = integrateSiteInterface(name, fs.readFileSync(name, 'utf8'));
    assert.ok(!/href=["']https?:\/\/(?:www\.)?languagesbook\.com\//.test(html), slug);
    assert.match(html, /data-legacy-original-url=/);
    assert.match(html, /href="\.\.\/legacy-notes-a-\d+\.html#legacy-entry-\d+"/);
  }
  assert.equal(fs.readFileSync('data/language-book.v1.0.json', 'utf8'), frozenBefore);
});

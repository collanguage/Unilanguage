const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const data = require('../data/legacy-vocabulary.v1.json');

test('archive samples retain authorship, source identity and separate research links', () => {
  assert.equal(data.entries.length, 12);
  assert.equal(new Set(data.entries.map(e => e.id)).size, 12);
  assert.deepEqual(data.entries.map(e => e.word), data.entries.map(e => e.word).sort());
  for (const entry of data.entries) {
    assert.equal(entry.author, '劉金凱');
    assert.ok(entry.original_title && entry.original_text);
    assert.match(entry.source_url, /^https:\/\/languagesbook.com\/glossary\//);
    assert.match(entry.source_html_sha256, /^[a-f0-9]{64}$/);
    if (entry.research_page) assert.ok(fs.existsSync(entry.research_page));
  }
});

test('built reader contains compact groups, native disclosures, localized scope and protected originals', async () => {
  const { integrateSiteInterface } = await import('../scripts/integrate-site-interface.mjs');
  const output = integrateSiteInterface('legacy-vocabulary.html', fs.readFileSync('legacy-vocabulary.html', 'utf8'));
  const archive = integrateSiteInterface('legacy-vocabulary-index.html', fs.readFileSync('legacy-vocabulary-index.html', 'utf8'));
  assert.equal((archive.match(/<li data-legacy-search=/g) || []).length, 2573);
  assert.match(archive, /2,428/);
  assert.match(archive, /non vérifiées/);
  assert.equal((output.match(/data-legacy-search=/g) || []).length, 3177);
  assert.equal((output.match(/class="legacy-source"/g) || []).length, 3664);
  assert.match(output, /142/);
  assert.ok(!output.includes("12 条旧稿"));
  assert.match(output, /href="#legacy-S"/);
  assert.match(output, /id="legacy-S" tabindex="-1"/);
  assert.match(output, /未经验证/);
  assert.match(output, /non vérifiée/);
  assert.match(output, /data-reader-original-copy/);
  assert.match(output, /legacy-notes-s-/);
  assert.ok(!output.includes('<!-- legacy vocabulary -->'));
  assert.equal(integrateSiteInterface('legacy-vocabulary.html', output), output);
  const collection = integrateSiteInterface('collanguage.html', fs.readFileSync('collanguage.html', 'utf8'));
  assert.match(collection, /href="legacy-vocabulary.html"/);
});

test('filter searches original notes, hides empty groups and reset restores letters', () => {
  const listeners = {};
  const cards = ['sound violin', 'water river'].map(value => ({dataset:{legacySearch:value}, hidden:false}));
  const links = [{hidden:false}, {hidden:false}];
  const groups = cards.map((card, i) => ({dataset:{legacyGroup:['S','W'][i]}, querySelectorAll:() => [card]}));
  const input = {value:'', addEventListener:(name, cb) => {listeners[name]=cb;}, focus:()=>{}};
  const empty = {hidden:true};
  const form = {addEventListener:(name, cb) => {listeners[name]=cb;}};
  const root = {querySelectorAll:selector => selector === '[data-legacy-search]' ? cards : selector === '[data-legacy-group]' ? groups : [],
    querySelector:selector => selector === '#legacy-query' ? input : selector === 'form' ? form : selector === '[data-legacy-empty]' ? empty : selector === '[data-vocab-filter]' ? null : links[selector.includes('S') ? 0 : 1]};
  vm.runInNewContext(fs.readFileSync('js/legacy-vocabulary.js', 'utf8'), {document:{querySelector:()=>root}});
  input.value='Violin'; listeners.input();
  assert.deepEqual(cards.map(c => c.hidden), [false,true]);
  assert.equal(groups[1].hidden, true);
  assert.equal(links[1].hidden, true);
  input.value='missing'; listeners.input(); assert.equal(empty.hidden, false);
  listeners.reset(); assert.ok(cards.every(c => !c.hidden)); assert.ok(links.every(c => !c.hidden));
});

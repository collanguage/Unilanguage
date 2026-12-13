const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
test('legacy research preserves exact archive text, local identities and draft boundary',async()=>{
 const {legacyResearch,renderLegacyResearch}=await import('../scripts/reader-legacy-research.mjs');
 const {archiveRecords}=await import('../scripts/reader-legacy-archive.mjs');
 const formal=require('../data/language-book.v1.0.json');
 assert.equal(formal.entries.length,42);
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
 const html=renderLegacyResearch((en,zh)=>zh,esc);
 assert.equal(legacyResearch.entries.length,3);
 for(const entry of legacyResearch.entries){
  const original=archiveRecords.find(r=>r.id===entry.legacy_id);
  assert.ok(original && !original.pending.length);
  assert.ok(!formal.entries.some(e=>e.slug===entry.word));
  assert.ok(html.includes(esc(original.original_text)));
  assert.ok(html.includes('#legacy-entry-'+entry.legacy_id));
  assert.ok(html.includes('id="legacy-research-'+entry.word+'"'));
  assert.equal(entry.status,'Research draft');
  assert.equal(Object.keys(entry.evidence).length,4);
  assert.ok(entry.sources.every(s=>s.url.startsWith('https:') && s.scope));
 }
 assert.ok(html.includes('尚未纳入正式'));
 assert.ok(html.includes('劉金凱'));
 assert.equal((html.match(/<h4>/g)||[]).length,30);
});
test('research is reachable in the language book and from archive cards',async()=>{
 const {integrateSiteInterface}=await import('../scripts/integrate-site-interface.mjs');
 const {renderLegacyVocabulary}=await import('../scripts/reader-legacy-vocabulary.mjs');
 const html=integrateSiteInterface('book.html',fs.readFileSync('book.html','utf8'));
 assert.ok(html.includes('id="legacy-research"'));
 const cards=renderLegacyVocabulary((en,zh)=>zh,s=>s);
 for(const w of ['abide','advice','aglow'])assert.ok(cards.includes('book.html#legacy-research-'+w));
});

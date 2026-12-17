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
 assert.equal(legacyResearch.entries.length,18);
 for(const entry of legacyResearch.entries){
  const original=archiveRecords.find(r=>r.id===entry.legacy_id);
  assert.ok(original && !original.pending.length);
  assert.equal(original.author,'劉金凱');
  assert.equal(entry.original_author,original.author);
  assert.equal(entry.archive_snapshot.source_html_sha256,original.source_html_sha256);
  assert.equal(entry.archive_snapshot.source_modified,original.source_modified);
  assert.ok(html.includes(esc(original.original_title)));
  assert.ok(html.includes('id="research-'+entry.word+'-meaning"'));
  assert.ok(html.includes('id="research-'+entry.word+'-history"'));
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
 assert.equal((html.match(/<h4>/g)||[]).length,legacyResearch.entries.length*10);
});
test('research is reachable in the language book and from archive cards',async()=>{
 const {integrateSiteInterface}=await import('../scripts/integrate-site-interface.mjs');
 const {renderLegacyVocabulary}=await import('../scripts/reader-legacy-vocabulary.mjs');
 const {archiveRecords}=await import('../scripts/reader-legacy-archive.mjs');
 const {legacyResearch}=await import('../scripts/reader-legacy-research.mjs');
 const html=integrateSiteInterface('book.html',fs.readFileSync('book.html','utf8'));
 assert.ok(html.includes('id="legacy-research"'));
 const ids=new Set(legacyResearch.entries.map(e=>e.legacy_id));
 const cards=renderLegacyVocabulary((en,zh)=>zh,s=>s,archiveRecords.filter(r=>ids.has(r.id)),true);
 for(const w of ['abide','advice','affectionate','affluent','after','again','aggregate','agile','agitate','aglow','agony','agree','aid','air','alive','always','animal','answer'])assert.ok(cards.includes('book.html#legacy-research-'+w));
});

test('batch reconciliation covers every archive identity once and retains empty bodies',async()=>{
 const {archiveRecords,archivePages}=await import('../scripts/reader-legacy-archive.mjs');
 const {legacyResearch}=await import('../scripts/reader-legacy-research.mjs');
 const rec=require('../data/batches/legacy-research-reconciliation.v1.json');
 const lists=Object.values(rec).filter(Array.isArray);
 const deferred=lists.find(xs=>xs.length>2000);
 const ids=[...rec.records.map(r=>r.archive_id),...deferred];
 assert.equal(ids.length,2573);
 assert.equal(new Set(ids).size,2573);
 assert.equal(archiveRecords.filter(r=>r.pending.includes('empty-original-body')).length,142);
 assert.equal(rec.counts.empty_originals,142);
 assert.equal(rec.counts.remaining_unmatched,2510);
 for(const e of legacyResearch.entries){
  const r=rec.records.find(r=>r.archive_id===e.legacy_id);
  const page=archivePages.find(p=>p.entries.some(x=>x.id===e.legacy_id));
  assert.equal(r.research_draft,e.word);
  assert.equal(r.archive_path,page.name+'#legacy-entry-'+e.legacy_id);
 }
 assert.ok(deferred.includes('36635')); // afraid remains an empty original, not invented prose
});

test('Book 4 overlaps cross-link originals without treating an alias as independent evidence',async()=>{
 const {languageBook4Notes,renderLanguageBook4}=await import('../scripts/reader-language-book-4.mjs');
 const {legacyResearch,renderLegacyResearch}=await import('../scripts/reader-legacy-research.mjs');
 const {findLegacyResearchOverlap:find}=await import('../scripts/legacy-research-overlap.mjs');
 const audit=require('../data/batches/legacy-research-book4-overlap.v1.json');
 assert.equal(languageBook4Notes.length,349);
 const observed=legacyResearch.entries.flatMap(e=>find(e.word,languageBook4Notes).map(r=>({word:e.word,archive_id:e.legacy_id,group_id:r.id,head:r.head})));
 assert.deepEqual(audit.matches,observed);
 assert.deepEqual(observed,[{word:'aid',archive_id:'11249',group_id:'lb4-aide',head:'aide'}]);
 assert.equal(find('AI',languageBook4Notes).some(r=>r.id==='lb4-aide'),false);
 const html=renderLegacyResearch((en,zh)=>zh,s=>s);
 assert.ok(html.includes('language-book-4-analysis.html#lb4-aide'));
 assert.ok(html.includes('同一关联，不作独立证据'));
 assert.ok(renderLanguageBook4('language-book-4-analysis.html').includes('book.html#legacy-research-aid'));
 for(const word of ['always','animal','answer'])assert.equal(find(word,languageBook4Notes).length,0);
});

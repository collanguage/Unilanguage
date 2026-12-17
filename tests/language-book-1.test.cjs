const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
test('LB1 supplemental groups preserve evidence boundaries and reciprocal anchors',async()=>{
 const {languageBook1Notes:rows,languageBook1Files:files,integrateLanguageBook1:integrate}=await import('../scripts/reader-language-book-1.mjs');
 const source=JSON.parse(fs.readFileSync('data/language-book-1-notes.json','utf8'));
 assert.equal(rows.length,source.counts.groups);
 const deferred=["animal-call","bagua-encoding","consonantal-skeleton","cultural-semantics","language-philosophy","learning-path","literature-music","multimedia-roadmap","observer-relative-semantics","participatory-language","property-space","religious-number-symbolism","sampling-information","semantic-axiom","semantic-encoding","semantic-family-mapping","semantic-grammar","semantic-polarity","semantic-transformation","space-script","space-time-language","tibetan-transcription","weather-time-metaphor","word-creation"];
 assert.ok(rows.every(r=>!deferred.includes(r.head)), 'vocabulary-only release must exclude deferred standalone proposals');
 assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
 assert.equal(rows.filter(r=>r.archiveHead||r.volume4Head||r.volume2Head).length,source.counts.eitherHead);
 const [legacy,analysis]=files.map(f=>integrate(f,fs.readFileSync(f,'utf8')));
 for(const page of [legacy,analysis]){
  assert.equal((page.match(/data-legacy-search=/g)||[]).length,rows.length);
  for(const head of deferred)assert.ok(!page.includes('id="lb1-'+head+'"'));
 }
 for(const row of rows){
  assert.ok(row.en&&row.zh&&row.related&&row.analysisEn&&row.analysisZh);
  assert.ok(legacy.includes('id="'+row.id+'"'));
  assert.ok(analysis.includes('id="'+row.id+'"'));
  assert.ok(legacy.includes('href="'+files[1]+'#'+row.id+'"'));
  assert.ok(analysis.includes('href="'+files[0]+'#'+row.id+'"'));
  for(const m of [...row.archiveMatches,...row.volume4Matches,...row.volume2Matches])assert.ok(analysis.includes('href="'+m.href+'"'));
 }
 assert.ok(analysis.includes('不主张历史同源'));
 assert.ok(analysis.includes('辞书及词源待核'));
 for(const f of ['book.html','legacy-vocabulary.html','legacy-vocabulary-index.html'])for(const page of files)assert.ok(fs.readFileSync(f,'utf8').includes(page));
});
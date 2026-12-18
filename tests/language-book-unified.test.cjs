const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
test('Unified concise reading retains every public source record and all existing analysis destinations',async()=>{
 const {unifiedRows:rows,mergedGroups,mergedStats,historicalRows,headwordKey,integrateUnifiedLanguageBook:integrate}=await import('../scripts/reader-language-book-unified.mjs');
 assert.equal(rows.length,1086);
 assert.deepEqual([1,2,3,4].map(n=>rows.filter(r=>r.volume===n).length),[241,143,353,349]);
 const name='legacy-language-book.html';
 const page=integrate(name,fs.readFileSync(name,'utf8'));
 assert.deepEqual(mergedStats,{sources:3659,historical:2573,supplement:1086,headwords:3175,repeated:414});
 assert.equal((page.match(/data-legacy-search=/g)||[]).length,mergedStats.headwords);
 assert.equal((page.match(/class="legacy-source"/g)||[]).length,mergedStats.sources);
 assert.equal(new Set(mergedGroups.map(g=>g.key)).size,mergedStats.headwords);
 assert.equal(new Set(mergedGroups.flatMap(g=>g.sources.map(s=>s.id))).size,mergedStats.sources);
 for(const group of mergedGroups)assert.ok(group.sources.every(r=>headwordKey(r.head)===group.key));
 assert.notEqual(headwordKey('tâche'),headwordKey('tache'));
 assert.notEqual(headwordKey('-ine'),headwordKey('ine'));
 assert.equal(headwordKey(' E\u0301COLE '),headwordKey('école'));
 for(const h of ['but','pour','effect'])assert.ok(mergedGroups.find(g=>g.key===h).sources.length>=4);
 for(const r of historicalRows){
  assert.ok(page.includes('id="'+r.id+'"'));
  assert.ok(page.includes('href="'+r.target+'"'));
 }
 assert.ok(page.includes('142 条正文原本为空'));
 assert.ok(page.includes('3 条外部转载暂不复制'));
 assert.equal((page.match(/id="legacy-query"/g)||[]).length,1);
 assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
 for(const row of rows){
  assert.ok(page.includes('id="'+row.id+'"'));
  assert.ok(page.includes('href="legacy-language-book-'+row.volume+'.html#'+row.id+'"'));
  if(row.volume===3) assert.ok(!row.card.includes('language-book-3-analysis.html'));
  else assert.ok(page.includes('href="language-book-'+row.volume+'-analysis.html#'+row.id+'"'));
 }
 assert.ok(!page.includes('<!-- unified language book -->'));
 assert.equal(integrate('other.html','unchanged'),'unchanged');
});
test('One main entry on each archive landing, with old destinations retained',()=>{
 for(const name of ['legacy-vocabulary.html','legacy-vocabulary-index.html','book.html']){
  const html=fs.readFileSync(name,'utf8');
  assert.equal((html.match(/href="legacy-language-book.html"/g)||[]).length,1);
  for(const n of [1,2,3,4]) assert.ok(html.includes('href="legacy-language-book-'+n+'.html"'));
  assert.ok(html.includes('<details><summary>'));
 }
 assert.ok(fs.readFileSync('sitemap.xml','utf8').includes('/legacy-language-book.html'));
});

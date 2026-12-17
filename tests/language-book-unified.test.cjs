const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
test('Unified concise reading retains every public source record and all existing analysis destinations',async()=>{
 const {unifiedRows:rows,integrateUnifiedLanguageBook:integrate}=await import('../scripts/reader-language-book-unified.mjs');
 assert.equal(rows.length,1086);
 assert.deepEqual([1,2,3,4].map(n=>rows.filter(r=>r.volume===n).length),[241,143,353,349]);
 const name='legacy-language-book.html';
 const page=integrate(name,fs.readFileSync(name,'utf8'));
 assert.equal((page.match(/data-legacy-search=/g)||[]).length,rows.length);
 assert.equal((page.match(/id="legacy-query"/g)||[]).length,1);
 assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
 for(const row of rows){
  assert.ok(page.includes('id="'+row.id+'"'));
  assert.ok(row.card.includes('href="legacy-language-book-'+row.volume+'.html#'+row.id+'"'));
  if(row.volume===3) assert.ok(!row.card.includes('language-book-3-analysis.html'));
  else assert.ok(row.card.includes('href="language-book-'+row.volume+'-analysis.html#'+row.id+'"'));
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

const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
test('Language Book 3 isolates 211 supplemental groups with reciprocal A–Z reading links',async()=>{
  const {languageBook3Notes:notes,languageBook3Files:files,integrateLanguageBook3:integrate}=await import('../scripts/reader-language-book-3.mjs');
  assert.equal(notes.length,211);
  assert.equal(new Set(notes.map(r=>r.id)).size,notes.length);
  assert.equal(notes.filter(r=>r.refs.length).length,11);
  const [legacy,analysis]=files.map(file=>integrate(file,fs.readFileSync(file,'utf8')));
  for(const [content,other] of [[legacy,files[1]],[analysis,files[0]]]){
    assert.equal((content.match(/data-legacy-search=/g)||[]).length,notes.length);
    assert.equal((content.match(/data-lb3-creative>/g)||[]).length,3);
    for(const row of notes){
      assert.ok(content.includes('id="'+row.id+'"'));
      assert.ok(content.includes('href="'+other+'#'+row.id+'"'));
    }
    for(const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')
      assert.ok(notes.some(n=>n.letter===letter)?content.includes('data-legacy-letter="'+letter+'"'):content.includes('<span aria-disabled="true">'+letter+'</span>'));
    assert.ok(content.includes('不主张历史同源'));
    assert.ok(!content.includes('<!-- language book 3 -->'));
    assert.ok(content.includes('data-reader-full-page'));
  }
  for(const head of ['effect','diagnostic','ignition','potable','céder','procureur','signe','spectacle','voir','composer','perfect'])
    assert.ok(notes.find(r=>r.head===head)?.refs.length);
  assert.ok(analysis.includes('辞书/词源待核'));
  assert.ok(legacy.includes('编辑整理')||legacy.includes('摘要'));
  assert.ok(analysis.includes('不替代任何当代语言'));
  for(const [word,creative] of [['perform','好表格'],['perfect','好行为'],['spectacle','壮光（spectacular / spectaculaire）']]){
    const row=notes.find(r=>r.head===word);
    assert.equal(row.creative,creative);assert.equal(row.track,'D');assert.notEqual(row.zh,row.creative);
  }
  for(const alias of ['diveriste','bracelt','souvetain','nautfrage','好表格','好行为','壮光','意识','数','八卦']){
    assert.ok(analysis.includes(alias),alias);
  }
});
test('Language Book 3 is connected from existing reader entry points without replacing Book 4',()=>{
 for(const file of ['book.html','legacy-vocabulary.html','legacy-vocabulary-index.html','sitemap.xml']){
  const content=fs.readFileSync(file,'utf8');
  for(const href of ['legacy-language-book-3.html','language-book-3-analysis.html','legacy-language-book-4.html','language-book-4-analysis.html'])
   assert.ok(content.includes(href),file+' '+href);
 }
 const build=fs.readFileSync('scripts/publication-build.mjs','utf8');
 assert.ok(build.includes('integrateLanguageBook3(name,integrateLanguageBook4(name,'));
 assert.ok(build.includes('tests/language-book-3.test.cjs'));
});

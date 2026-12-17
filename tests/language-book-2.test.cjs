const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
test('Language Book 2 keeps supplementary notes distinct and cross-links every row', async()=>{
  const {languageBook2Notes:notes, languageBook2Files:files, integrateLanguageBook2:integrate}=await import('../scripts/reader-language-book-2.mjs');
  assert.ok(notes.length===143);
  const [legacy,analysis]=files.map(file=>integrate(file,fs.readFileSync(file,'utf8')));
  assert.equal((legacy.match(/data-legacy-search=/g)||[]).length,notes.length);
  assert.equal((analysis.match(/data-legacy-search=/g)||[]).length,notes.length);
  for (const row of notes) {
    for (const [content, other] of [[legacy,files[1]],[analysis,files[0]]]) {
      assert.ok(content.includes('id="'+row.id+'"'));
      assert.ok(content.includes('href="'+other+'#'+row.id+'"'));
    }
    assert.ok(analysis.includes('不主张历史同源'));
    if(row.existing) assert.ok(analysis.includes('href="words/'+row.existing+'.html"'));
  }
  for(const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')
    assert.ok(notes.some(n=>n.letter===letter)?analysis.includes('data-legacy-letter="'+letter+'"'):analysis.includes('<span aria-disabled="true">'+letter+'</span>'));
  for(const head of ['finance','apply','vide','sign','valid','maintain','jour','parole','réseau','pompier','poignard','depuis','mill','lors','instant','député','cap','éclater','company','abordable','jeu'])
    assert.ok(notes.find(r=>r.head===head)?.refs.length);
  assert.ok(analysis.includes('辞书/词源待核'));
  assert.ok(legacy.includes('摘要')); for(const model of ['set-to-set','observer-relative','semantic-cube','bagua']) assert.ok(analysis.includes('id="'+model+'"'));
  assert.ok(!legacy.includes('<!-- language book 2 -->'));
  assert.ok(!analysis.includes('<!-- language book 2 -->'));
});

const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..');
const data=JSON.parse(fs.readFileSync(path.join(root,'data/yi-reader-preparation.json'),'utf8'));
const escape=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
test('CLDR language names retain source paths and do not approve pending translations',()=>{
 assert.equal(data.localeNames.status,'source-verified');
 assert.match(data.localeNames.source,/unicode-org\/cldr\//);
 assert.deepEqual(data.localeNames.items.map(x=>[x.code,x.text]),[['en','ꑱꇩꉙ'],['zh','ꍏꇩꉙ'],['fr','ꃔꇩꉙ']]);
 for(const item of data.localeNames.items)assert.equal(item.path,`localeDisplayNames/languages/language[@type='${item.code}']`);
 assert.equal(data.items.length,11);
 for(const item of data.items){assert.equal(item.translation,null);assert.equal(item.status,'untranslated');assert.equal(item.nativeReview,'pending');}
});
test('preparation renderer preserves all three names, language tags and source in each authored locale',async()=>{
 const {renderYiPreparation}=await import(pathToFileURL(path.join(root,'scripts/reader-yi-preparation.mjs')));
 for(let locale=0;locale<3;locale++){
  const html=renderYiPreparation((...values)=>escape(values[locale]),escape);
  for(const item of data.localeNames.items)assert.ok(html.includes(`lang="ii" data-reader-original-copy>${item.text}</span>`));
  assert.equal((html.match(/data-yi-locale=/g)||[]).length,3);
  assert.ok(html.includes('id="yi-locale-names-title"'));
  assert.ok(html.includes(data.localeNames.source));
  assert.ok(html.includes('id="yi-preparation-status"'));
  assert.equal((html.match(/data-yi-status="untranslated"/g)||[]).length,11);
  assert.ok(!/<form|<iframe|fetch\(/.test(html));
 }
});
test('bundled Yi font matches upstream bytes and keeps OFL attribution',()=>{
 const font=fs.readFileSync(path.join(root,'fonts/yi-interface-noto.ttf'));
 assert.equal(createHash('sha1').update(Buffer.from(`blob ${font.length}\0`)).update(font).digest('hex'),'e4b5cd63898cc578a0725ad2533032ab22a259e7');
 assert.match(fs.readFileSync(path.join(root,'fonts/yi-interface-OFL.txt'),'utf8'),/SIL OPEN FONT LICENSE/);
 const css=fs.readFileSync(path.join(root,'css/yi-heritage.css'),'utf8');
 assert.ok(css.includes('../fonts/yi-interface-noto.ttf'));
 assert.ok(!css.includes('fonts.googleapis.com'));
});


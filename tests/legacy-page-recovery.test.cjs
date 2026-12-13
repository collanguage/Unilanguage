const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');
test('ten API-empty pages are recovered as six historical texts, three directories and one utility',async()=>{
 const {libraryArticles:a,libraryManifest:m,libraryPages:p,renderLibraryPage}=await import('../scripts/reader-legacy-library.mjs');
 const r=m.rendered_page_recovery;assert.equal(r.total,10);assert.equal(r.body_pages,6);assert.equal(r.directory_pages,3);assert.equal(r.utility_pages,1);
 assert.equal(a.filter(x=>x.status==='empty-public-body').length,0);assert.equal(a.filter(x=>x.rendered_source).length,10);
 assert.ok(a.find(x=>x.id==='15').text.includes('陶醉于学习语言'));assert.ok(a.find(x=>x.id==='19').text.includes('仅仅是一种探索'));
 assert.ok(!a.find(x=>x.id==='14').text.includes('Consectetur'));assert.ok(a.find(x=>x.id==='16').text.includes('$10'));
 assert.equal(a.find(x=>x.id==='20562').text,'');assert.equal(a.find(x=>x.id==='20562').status,'utility-replaced');
 assert.equal(a.find(x=>x.id==='18').links.length,18);
 for(const id of ['29','406'])assert.equal(a.find(x=>x.id===id).recovered_links.length,20);assert.equal(a.find(x=>x.id==='12').recovered_links.length,10);
 const t=(en,zh)=>zh,e=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
 for(const x of a.filter(x=>x.rendered_source)){
  assert.match(x.rendered_source.html_sha256,/^[a-f0-9]{64}$/);
  const html=renderLibraryPage(p.find(y=>y.article.id===x.id).name,t,e);assert.ok(!/<form\b|<iframe\b|<input\b/.test(html));assert.ok(!/href="https?:\/\/(?:dictionary\.)?(?:languagesbook.com|collanguage.org)/.test(html));
  if(x.id==='16')assert.match(html,/不是当前报价/);
 }
});
test('classical poem and external photo attribution are not assigned to the site author or treated as image permission',async()=>{
 const {libraryArticles:a,articleImageReferences:r}=await import('../scripts/reader-legacy-library.mjs');const x=a.find(x=>x.id==='24211');
 assert.equal(x.verified_quotations[0].author,'Heinrich Heine');assert.equal(x.verified_quotations[0].restored_source_characters,586);
 assert.ok(x.text.includes('Auf Flügeln des Gesanges'));assert.ok(!x.text.includes('亲爱的请随我前往 去到那恒河的边上'));
 const photo=r.find(x=>x.source_url.includes('33162053293'));assert.equal(photo.creator,'Jean-François N.');assert.equal(photo.rights_status,'permission-required');assert.equal(photo.migration_status,'reference-only-no-embed');
 const art=r.find(x=>x.host==='displate.com');assert.equal(art.creator,'Jill Battaglia');assert.equal(art.rights_status,'unconfirmed');
 const {archiveRecords}=await import('../scripts/reader-legacy-archive.mjs');assert.equal(archiveRecords.filter(x=>x.pending.includes('empty-original-body')).length,142);
});

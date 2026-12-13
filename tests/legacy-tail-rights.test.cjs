const test=require('node:test');const assert=require('node:assert/strict');
test('reviewed A-list keeps author text through the end while withholding 25 exact source intervals',async()=>{
 const {libraryArticles:a,renderLibraryPage,libraryPages:p}=await import('../scripts/reader-legacy-library.mjs');const x=a.find(x=>x.id==='24211');
 assert.equal(x.status,'reviewed-excerpts');assert.equal(x.reviewed_paragraphs,1513);assert.equal(x.omitted_ranges.length,25);
 assert.equal(x.source_spans.reduce((n,[a,z])=>n+z-a,0),175170);assert.ok(x.text.endsWith('a.zur n. [国cui]翠；蓝色。'));
 assert.ok(!x.text.includes('窗前是棵正值开花期的樱桃树'));assert.ok(x.text.includes('Auf Flügeln des Gesanges, Herzliebchen'));assert.equal(x.verified_quotations[0].author,'Heinrich Heine');assert.ok(!x.text.includes('This is what our Zen practice is about'));
 for(const o of x.omitted_ranges){assert.ok(o.reason);assert.ok(x.source_spans.every(([a,z])=>z<=o.start||a>=o.end));}
 const t=(en,zh)=>zh,e=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
 const h=renderLibraryPage(p.find(p=>p.article.id==='24211').name,t,e);assert.match(h,/25 处/);assert.match(h,/133,897/);assert.match(h,/id="legacy-article-review"/);assert.match(h,/来源|原段落/);
});
test('media review never upgrades unknown rights and distinguishes external backups from permission',async()=>{
 const {libraryMedia:m,articleImageReferences:r,libraryManifest:x,renderLibraryIndex}=await import('../scripts/reader-legacy-library.mjs');
 assert.equal(m.length,131);assert.equal(m.filter(e=>e.rights_status==='unconfirmed').length,131);
 assert.ok(m.every(e=>e.rights_note&&e.rights_category&&e.permission_evidence.length===0&&e.migration_status==='backup-only-rights-unverified'));
 assert.equal(r.length,64);assert.equal(r.filter(e=>e.backup_status==='saved').length,19);assert.equal(r.filter(e=>e.backup_status==='unavailable').length,45);
 assert.ok(r.every(e=>['unconfirmed','permission-required'].includes(e.rights_status)&&e.migration_status==='reference-only-no-embed'));
 assert.equal(x.external_article_images.occurrences,69);assert.equal(x.media_rights_review.confirmed_for_republication,0);
 const h=renderLibraryIndex((en,zh)=>zh,String);assert.match(h,/0 份已确认可转载/);assert.match(h,/131 份仍未确认/);assert.match(h,/142 条空正文/);assert.equal(/<img\b|<iframe\b/.test(h),false);
});

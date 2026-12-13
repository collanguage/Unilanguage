const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');
test('105 long-note reviews cover exact source spans and preserve 142 empty-body identities',async()=>{
 const {archiveRecords:r,archiveReviews:v,archiveManifest:m}=await import('../scripts/reader-legacy-archive.mjs');
 assert.equal(v.length,105);assert.equal(new Set(v.map(e=>e.id)).size,105);
 assert.deepEqual(m.review_decisions,{'quotation-held':3,'author-excerpt':30,'author-original':71,'classical-quotation':1});
 assert.equal(r.filter(e=>e.pending.includes('empty-original-body')).length,142);
 assert.equal(r.filter(e=>e.pending.includes('quotation-source-review')).length,3);
 for(const e of v){
  assert.match(e.source_html_sha256,/^[a-f0-9]{64}$/);assert.ok(e.review_note);
  assert.ok(e.source_spans.every(([a,z])=>Number.isInteger(a)&&Number.isInteger(z)&&a>=0&&z>a));
  assert.equal(!!e.original_text,!!e.source_spans.length);
 }
 assert.equal(r.find(e=>e.id==='36344').original_text.includes('Lama编译歌词'),false);
 assert.equal(r.find(e=>e.id==='11297').original_text.includes('early 15c.'),false);
 assert.ok(r.find(e=>e.id==='20812').source_credit.includes('省庵'));
});
test('historic library preserves 30 identities, exact article pagination and 131 media checksums',async()=>{
 const {libraryArticles:a,libraryPages:p,libraryMedia:m,renderLibraryIndex,renderLibraryPage}=await import('../scripts/reader-legacy-library.mjs');
 const e=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');const t=(en,zh)=>zh;
 assert.equal(a.length,30);assert.equal(a.filter(x=>x.type==='article').length,19);assert.equal(a.filter(x=>x.status==='empty-public-body').length,0);
 for(const x of a){assert.equal(p.filter(y=>y.article.id===x.id).map(y=>y.body).join(''),x.text);assert.match(x.source_html_sha256,/^[a-f0-9]{64}$/);}
 assert.equal(m.length,131);assert.equal(new Set(m.map(x=>x.id)).size,131);
 for(const x of m){assert.equal(x.status,'saved');assert.match(x.sha256,/^[a-f0-9]{64}$/);assert.ok(x.bytes>0);}
 const html=renderLibraryIndex(t,e);assert.equal((html.match(/<li>/g)||[]).length,19);assert.ok(!html.includes('本轮核对'));assert.ok(!html.includes('<header>'));assert.ok(!html.includes('id="media"'));assert.ok(!html.includes('展开 131 份文件清单'));assert.equal(html.includes('<img'),false);
 for(const x of p){const h=renderLibraryPage(x.name,t,e);assert.match(h,/劉金凱/);assert.equal(/href="https?:\/\/(?:www\.)?languagesbook.com/.test(h),false);}
 assert.ok(p.every(x=>Array.from(x.body).length<=6500));
});

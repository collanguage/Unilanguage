const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');

test('complete archive accounts for every source identity without promotion or duplicate IDs',async()=>{
  const {archiveRecords:r,archiveManifest:m,archivePages:p,archiveLetter}=await import('../scripts/reader-legacy-archive.mjs');
  assert.equal(r.length,2573); assert.equal(new Set(r.map(e=>e.id)).size,2573);
  assert.equal(r.filter(e=>e.original_text).length,m.body_migrated);
  assert.equal(r.filter(e=>e.pending.length).length,m.pending_total);
  assert.equal(m.old_site_shutdown_ready,false);
  assert.equal(p.flatMap(e=>e.entries).length,2573);
  assert.ok(p.every(e=>e.entries.length>0&&e.entries.length<=50));
  assert.equal(archiveLetter('école'),'E');assert.equal(archiveLetter('œil'),'O');assert.equal(archiveLetter('汉语'),'#');
  for(const e of r){
    assert.equal(e.author,'劉金凱');assert.match(e.source_html_sha256,/^[a-f0-9]{64}$/);
    if(e.pending.length)assert.equal(e.original_text,'');
    if(e.research_page)assert.ok(fs.existsSync(e.research_page));
    assert.ok(e.art_links.every(u=>/^https?:\/\//.test(u)&&!u.includes('languagesbook.com')));
  }
});

test('archive index links all records to bounded static pages and preserves original titles',async()=>{
  const {archiveRecords:r,archivePages:p}=await import('../scripts/reader-legacy-archive.mjs');
  const {integrateSiteInterface:render}=await import('../scripts/integrate-site-interface.mjs');
  const source=fs.readFileSync('legacy-vocabulary-index.html','utf8');
  const index=render('legacy-vocabulary-index.html',source);
  assert.equal((index.match(/<li data-legacy-search=/g)||[]).length,2573);
  assert.match(index,/2,428/);assert.match(index,/142/);assert.match(index,/legacy-library.html/);
  const targets=new Set(p.flatMap(page=>page.entries.map(e=>page.name+'#legacy-entry-'+e.id)));
  assert.equal(targets.size,2573);
  for(const match of index.matchAll(/href="(legacy-notes-[^"]+)"/g))assert.ok(targets.has(match[1]));
  for(const page of p){
    const html=render(page.name,source);
    assert.equal((html.match(/class="legacy-card"/g)||[]).length,page.entries.length);
    assert.ok(!/href="https?:\/\/(?:dictionary\.)?(?:languagesbook\.com|collanguage\.org)/.test(html));
    assert.match(html,/原文在本站留档/);
    for(const e of page.entries)assert.ok(html.includes('id="legacy-entry-'+e.id+'"'));
  }
  assert.equal(r.length,targets.size);
});

test('sample cards no longer depend on a live old-site original link',async()=>{
  const {integrateSiteInterface:render}=await import('../scripts/integrate-site-interface.mjs');
  const html=render('legacy-vocabulary.html',fs.readFileSync('legacy-vocabulary.html','utf8'));
  assert.ok(!html.includes('查看旧站原页'));
  assert.ok(!/href="https?:\/\/languagesbook.com/.test(html));
  assert.match(html,/legacy-library.html/);
  assert.equal((html.match(/class="legacy-source"/g)||[]).length,3659);
  assert.equal((html.match(/data-legacy-search=/g)||[]).length,3175);
  assert.match(html,/legacy-vocabulary-index.html/);
  assert.match(fs.readFileSync('scripts/publication-build.mjs','utf8'),/for\(const page of archivePages\)/);
});

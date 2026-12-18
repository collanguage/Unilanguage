const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
test('Unified concise reading retains every public source record and all existing analysis destinations',async()=>{
 const {unifiedRows:rows,mergedGroups,mergedStats,historicalRows,headwordKey,integrateUnifiedLanguageBook:integrate}=await import('../scripts/reader-language-book-unified.mjs');
 assert.equal(rows.length,1091);
 assert.deepEqual([1,2,3,4].map(n=>rows.filter(r=>r.volume===n).length),[241,143,358,349]);
 const name='legacy-language-book.html';
 const page=integrate(name,fs.readFileSync(name,'utf8'));
 assert.deepEqual(mergedStats,{sources:3664,historical:2573,supplement:1091,headwords:3177,repeated:417});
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

test('Author Chinese correspondence is separate, visible and traceable to the public source',async()=>{
 const {mergedGroups,historicalRows,unifiedRows}=await import('../scripts/reader-language-book-unified.mjs');
 const {archiveRecords}=await import('../scripts/reader-legacy-archive.mjs');
 const {archiveLexicalCues,recoveredBook3,renderArchiveMapping,book3AuthorGroups,book3GroupsFor}=await import('../scripts/reader-author-mapping.mjs');
 const {renderLanguageBook2}=await import('../scripts/reader-language-book-2.mjs');
 const exact=renderLanguageBook2('language-book-2-analysis.html');
 const card=exact.match(/<article class="legacy-card"[^>]*><h3 id="lb2-aboutissement"[\s\S]*?<\/article>/)[0];
 assert.ok(card.includes('成果；末端；绗缝'));
 assert.ok(card.includes('boutis ↔ 被子'));
 assert.ok(card.includes('L’aboutissement成果，boutis被子，bout结尾'));
 assert.ok(card.indexOf('boutis ↔ 被子')<card.indexOf('映射依据与限制'));
 assert.ok(!card.includes('<details>'));
 assert.equal(Object.keys(recoveredBook3).length,3);
 assert.equal(book3AuthorGroups.length,154);
 assert.equal(new Set(book3AuthorGroups.map(g=>g.id)).size,154);
 assert.equal(new Set(book3AuthorGroups.flatMap(g=>g.heads)).size,355);
 assert.ok(book3GroupsFor('spectacular').some(g=>g.source.includes('spectaculair可以对应壮光的')));
 assert.ok(book3GroupsFor('susciter').some(g=>g.source==='suscite唤起，cite引用，饲司伺词伺刺激慈磁场。'));
 assert.ok(book3GroupsFor('potentiel').some(g=>g.source.includes('罐关官管观馆灌棺惯')));
 assert.ok(book3GroupsFor('ploy').some(g=>g.source==='ploy策略，loi，略lue。'));
 assert.equal(book3GroupsFor('information').length,0);
 assert.ok(!book3AuthorGroups.some(g=>g.source.includes('齐志军老师')||g.source.includes('印第安女孩子')));
 for(const g of book3AuthorGroups)for(const head of g.heads)assert.ok(unifiedRows.some(r=>r.volume===3&&r.head===head&&r.card.includes('data-author-group="'+g.id+'"')));
 for(const r of unifiedRows)assert.ok(r.card.includes('class="author-mapping"'),r.id);
 for(const r of historicalRows)assert.ok(r.card.includes('class="author-mapping"'),r.id);
 for(const e of archiveRecords) {
   for(const cue of archiveLexicalCues(e))assert.ok(e.original_text.includes(cue));
   if(e.decision==='quotation-held')assert.equal(archiveLexicalCues(e).length,0);
 }
 assert.ok(mergedGroups.find(g=>g.key==='perform').sources.some(s=>s.card.includes('好表格')));
 assert.ok(mergedGroups.find(g=>g.key==='perfect').sources.some(s=>s.card.includes('好行为')));
 assert.ok(mergedGroups.find(g=>g.key==='spectacular').sources.some(s=>s.card.includes('壮光')));
 const basic=archiveRecords.find(e=>e.word==='basic'&&e.original_title.includes('卑'));
 assert.ok(renderArchiveMapping(basic).includes('卑'));
});

test('Every unified headword has an independent archive card and the same language label in both modes',async()=>{
 const {mergedGroups,languageCounts,headwordLanguages,renderVocabularyCardCatalog,renderUnifiedLanguageBook}=await import('../scripts/reader-language-book-unified.mjs');
 const cards=renderVocabularyCardCatalog(), concise=renderUnifiedLanguageBook();
 assert.equal((cards.match(/data-vocabulary-card=/g)||[]).length,3177);
 assert.equal((cards.match(/data-vocab-languages=/g)||[]).length,3177);
 assert.equal((concise.match(/data-vocab-languages=/g)||[]).length,3177);
 assert.equal(languageCounts.en+languageCounts.fr-languageCounts.both+languageCounts.other,3177);
 for(const g of mergedGroups){
   const anchor='legacy-language-book.html#word-'+Buffer.from(g.key).toString('hex');
   assert.ok(cards.includes('href="'+anchor+'"'),g.key);
 }
 for(const [h,ls] of [['sky',['en']],['aboutissement',['fr']],['but',['en','fr']],['pour',['en','fr']],['marchand',['fr']]])assert.deepEqual(headwordLanguages(h),ls);
 assert.ok(cards.includes('作者汉语对应与词群线索'));
 assert.ok(cards.includes('壮光'));
 assert.ok(cards.includes('好表格')||concise.includes('好表格'));
 assert.ok(concise.includes('data-vocab-filter'));
});

test('Language controls combine with text search and reset on both card and concise modes',()=>{
 const vm=require('node:vm');
 for(const formal of [false,true]){
  const handlers={};
  const cards=[['en','sky'],['fr','avenir'],['en fr','but'],['other','naacal']].map(([lang,search])=>({dataset:{vocabLanguages:lang,legacySearch:search},hidden:false}));
  const group={dataset:{legacyGroup:'A'},querySelectorAll:()=>cards,hidden:false};
  const link={hidden:false}, empty={hidden:true};
  const formalGroup={querySelectorAll:()=>cards,querySelector:()=>null,hidden:false};
  const input={value:'',addEventListener:(event,cb)=>handlers[event]=cb,focus(){}};
  const radio={value:'all',checked:true};
  const field={querySelector:()=>radio,addEventListener:(event,cb)=>handlers[event]=cb};
  const form={addEventListener:(event,cb)=>handlers[event]=cb};
  const root={querySelector:s=>s==='#legacy-query'?input:s==='[data-vocab-filter]'?field:s==='form'?form:s==='[data-legacy-empty]'?empty:link,
   querySelectorAll:s=>s==='[data-legacy-search]'?cards:s==='[data-legacy-group]'?[group]:s==='[data-formal-card-group]'&&formal?[formalGroup]:[]};
  vm.runInNewContext(fs.readFileSync('js/legacy-vocabulary.js','utf8'),{document:{querySelector:()=>root}});
  for(const [value,shown] of [['en',[0]],['fr',[1]],['both',[2]],['other',[3]],['all',[0,1,2,3]]]){
   radio.value=value;handlers.change();
   assert.deepEqual(cards.flatMap((c,i)=>c.hidden?[]:[i]),shown);
  }
  radio.value='fr';input.value='sky';handlers.input();
  assert.ok(group.hidden&&link.hidden&&!empty.hidden);
  if(formal)assert.ok(formalGroup.hidden);
  radio.value='all';handlers.reset();
  assert.ok(cards.every(c=>!c.hidden)&&!group.hidden&&!link.hidden&&empty.hidden);
 }
});


test('Reader localization marks French alternatives and preserves original headwords and author cues',async()=>{
 const {renderUnifiedLanguageBook,renderVocabularyCardCatalog}=await import('../scripts/reader-language-book-unified.mjs');
 const {renderLanguageBook3Vocabulary}=await import('../scripts/reader-language-book-3-vocabulary.mjs');
 for(const page of [renderUnifiedLanguageBook(),renderVocabularyCardCatalog(),renderLanguageBook3Vocabulary()]){
   assert.ok(page.includes('data-reader-has-fr'));
   assert.ok(page.includes('<span lang="fr" data-reader-fr-copy>'));
   assert.ok(!page.includes('<span lang="fr">'));
   assert.ok(page.includes('data-reader-original-copy'));
 }
 const page=renderUnifiedLanguageBook();
 assert.ok(page.includes('<span lang="zh-Hans">语言书 · A–Z 简洁阅读</span><span lang="fr" data-reader-fr-copy>'));
 const cards=renderVocabularyCardCatalog();
 assert.ok(cards.includes('boutis ↔ 被子'));
 assert.ok(cards.includes('好表格'));
});

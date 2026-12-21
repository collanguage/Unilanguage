const test=require('node:test');
const assert=require('node:assert/strict');
const load=()=>import('../scripts/reader-author-presentation.mjs');
const copy=(en,zh,fr)=>'<span data-reader-text data-reader-has-fr><span lang="en">'+en+'</span><span class="reader-separator"> · </span><span lang="zh-Hans">'+zh+'</span><span lang="fr" data-reader-fr-copy>'+fr+'</span></span>';
test('personal concise reading exposes explicit single-language modes including both Chinese scripts',async()=>{
 const {presentAuthorCollections}=await load();
 const title=copy('Language Book · A–Z concise reading','语言书 · A–Z 简洁阅读','Livre des langues · Lecture A–Z');
 const html=presentAuthorCollections('legacy-vocabulary.html','<article class="legacy-vocabulary" data-legacy-vocabulary><header><h1>'+title+'</h1><p>Jinkai Liu · 刘金凯 · 3177</p></header></article>');
 assert.match(html,/刘金凯词汇 · A–Z 简洁阅读/);
 for(const m of ['zh-Hans','zh-Hant','en','fr','bilingual'])assert.match(html,new RegExp('data-reader-language="'+m+'"'));
 assert.match(html,/<span lang="zh-Hans">刘金凯<\/span>/);
});
test('numbered record labels change but original passages, identifiers and website book stay intact',async()=>{
 const {presentAuthorCollections}=await load();
 const raw='<blockquote data-reader-original-copy>语言书1 Language Book 1</blockquote><p data-reader-original-copy>语言书2</p>';
 const source='<a href="legacy-language-book-1.html#lb1-test">'+copy('Language Book 1','语言书1','Livre des langues 1')+'</a>'+raw;
 const html=presentAuthorCollections('author-ideas.html',source);
 assert.match(html,/<span lang="zh-Hans">记录<\/span>/);assert.match(html,/<span lang="en">Record<\/span>/);assert.match(html,/<span lang="fr" data-reader-fr-copy>Note<\/span>/);
 assert.ok(html.includes(raw));assert.ok(html.includes('legacy-language-book-1.html#lb1-test'));
 assert.equal(presentAuthorCollections('book.html',source),source);
});
test('one index link in author hub and supplement accessible inside topic list',async()=>{
 const {presentAuthorCollections}=await load();
 const hub='<p><a href="author-ideas.html">阅读思想与研究索引</a></p><p><a href="author-ideas.html#volumes-2-4">补充研究</a></p>';
 const h=presentAuthorCollections('author-hub.html',hub);
 assert.equal((h.match(/href="author-ideas\.html/g)||[]).length,1);
 const supplement='<section id="volumes-2-4">补充原文</section>';
 const i=presentAuthorCollections('author-ideas.html','<nav aria-label="Research topics"><ol><li>Theme</li></ol></nav>'+supplement);
 assert.match(i,/<li><a href="#volumes-2-4">/);assert.ok(i.includes(supplement));
});

test('all numbered author labels and ranges become unnumbered, preserving links and raw text',async()=>{
 const {presentAuthorCollections}=await load();
 const source=copy('Language Books 1–4','语言书1–4','Livres 1–4')+copy('Author record 2','记录2','Note 2')+copy('Supplement: Books 2 and 4','记录2与4补充研究','notes 2 et 4')+copy('Related Language Book 4 groups','相关语言书4组','Note 4')+copy('Source volume','来源卷','Source')+'<blockquote data-reader-original-copy>记录3 语言书1</blockquote>';
 for(const page of ['author-hub.html','author-ideas.html','collanguage.html','legacy-language-book.html','legacy-vocabulary.html','legacy-language-book-1.html','language-book-2-analysis.html','research-workbench.html']){
  const h=presentAuthorCollections(page,source);
  assert.doesNotMatch(h.split('<blockquote')[0],/(?:记录|Record|Note|Book|Livre)\s*[1-4]/i);
  assert.ok(h.includes('<blockquote data-reader-original-copy>记录3 语言书1</blockquote>'));
 }
});

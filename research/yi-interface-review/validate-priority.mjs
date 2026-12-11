import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=name=>JSON.parse(fs.readFileSync(new URL(name,import.meta.url),'utf8'));
const data=read('./priority-catalog.json');
assert.equal(data.releaseReady,false);
assert.equal(data.targetLanguage,'ii');
assert.equal(data.interfaceAudit.releaseReady,false);
assert.equal(data.interfaceAudit.newConfirmedInterfaceTranslations,0);
assert.equal(data.interfaceAudit.localeLabels.length,3);
assert.deepEqual(data.interfaceAudit.localeLabels.map(x=>[x.code,x.ii]),[['en','ꑱꇩꉙ'],['zh','ꍏꇩꉙ'],['fr','ꃔꇩꉙ']]);
assert.ok(data.interfaceAudit.localeLabels.every(x=>x.source==='unicode-cldr-ii'&&x.status==='source-verified'&&x.path));
assert.equal(data.interfaceAudit.controlVocabulary.length,2);
for(const term of data.interfaceAudit.controlVocabulary){assert.equal(term.approved,false);assert.equal(term.applyToControls,false);assert.ok(term.pdfPage>term.printedPage);assert.equal(term.status,'attested-component');}
assert.equal(data.interfaceAudit.headings.length,4);
for(const heading of data.interfaceAudit.headings){const item=data.items.find(i=>i.sourceZh===heading.zh);assert.ok(item,heading.zh);if(heading.zh==='词典'){assert.equal(item.translation,'ꅇꍝ');assert.equal(heading.translation,item.translation);assert.equal(heading.approved,false);assert.deepEqual(item.sourceIds,['tufs-vocabulary-2025']);}else{assert.equal(heading.translation,null);assert.equal(heading.status,'untranslated');assert.equal(item.translation,null);}}
assert.equal(data.teachingResearch.candidates.length,3);
assert.ok(data.teachingResearch.candidates.every(t=>!t.approved&&!t.applyToWholePhrases&&t.use==='component-only'));
for(const heading of ['语言书浏览器','学习导览','阅读导航']){const item=data.items.find(i=>i.sourceZh===heading);assert.equal(item.translation,null);assert.equal(item.status,'untranslated');}
assert.equal(data.dictionaryAudit.newDictionaryVerifiedTranslations,0);
assert.ok(data.dictionaryAudit.priorityLookups.every(x=>x.dictionaryEntryVerified===false));
assert.ok(data.dictionaryAudit.sources.every(x=>x.quotedEntryPages.length===0));
assert.equal(new Set(data.items.map(x=>x.key)).size,data.items.length);
const texts=new Set(data.items.map(x=>x.sourceZh));
const home=data.items.find(x=>x.sourceZh==='首页');assert.equal(home.translation,'ꀨꏾꌠ');assert.deepEqual(home.sourceIds,['people-yi']);
assert.ok(data.glossary.find(x=>x.zh==='首页').alternatives.some(x=>x.ii==='ꂴꏾꌠ'));
assert.equal(data.glossary.filter(x=>x.source==='people-yi').length,2);
for(const id of ['people-yi','xcc-terminology','xcc-dictionary','neac-script'])assert.ok(data.sources.some(x=>x.id===id));
for(const label of ['首页','语言书浏览器','检索与比较','社区词条','没有匹配词条。请尝试其他词形或语言。','无法加载语言书浏览器。请重新加载页面，或浏览词典。','历史','语音—语义','认知','推测','来源 · 标题保留原文'])assert.ok(texts.has(label),label);
for(const page of read('./page-capture.json'))for(const row of page.rows)if(/[\u3400-\u9fff]/.test(row.zh||''))assert.ok(texts.has(row.zh.trim()),row.zh);
for(const item of data.items){assert.ok(item.occurrences.length);assert.notEqual(item.status,'reviewed');if(item.translation){assert.equal(item.status,'attested-candidate');assert.ok(item.sourceIds.length);assert.ok(/待/.test(item.review));assert.match(item.translation,/^[\uA000-\uA48F]+$/u);}else assert.equal(item.status,'untranslated');}
assert.equal(data.coverage.all42RecordsAndStatesAudited,false);
const preview=fs.readFileSync(new URL('./preview.html',import.meta.url),'utf8');assert.ok(!/<form|fetch\(|XMLHttpRequest/.test(preview));
console.log(JSON.stringify({passed:true,sourceItems:data.items.length,attestedCandidates:data.items.filter(x=>x.translation).length,glossaryCandidates:data.glossary.length,reviewed:0,releaseReady:false}));


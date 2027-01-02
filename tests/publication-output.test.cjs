const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
test('Publication output: cached dist is preserved and new output contains no stale files',async()=>{
 const {preparePublicationOutput}=await import('../scripts/prepare-publication-output.mjs');
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-output-test-'));
 const out=preparePublicationOutput(root);fs.writeFileSync(path.join(out,'stale.txt'),'old release');
 assert.equal(preparePublicationOutput(root),out);assert.deepEqual(fs.readdirSync(out),[]);
 const backups=fs.readdirSync(root).filter(n=>n.startsWith('.publication-backup-'));assert.equal(backups.length,1);
 assert.equal(fs.readFileSync(path.join(root,backups[0],'dist/stale.txt'),'utf8'),'old release');
});
test('Publication output: refuses a file in place of output',async()=>{
 const {preparePublicationOutput}=await import('../scripts/prepare-publication-output.mjs');
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-output-test-'));fs.writeFileSync(path.join(root,'dist'),'preserve');
 assert.throws(()=>preparePublicationOutput(root),/unexpected/);assert.equal(fs.readFileSync(path.join(root,'dist'),'utf8'),'preserve');
});
test('Publication output: refuses a linked directory without moving its contents',async()=>{
 const {preparePublicationOutput}=await import('../scripts/prepare-publication-output.mjs');
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-output-test-')),outside=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-output-target-'));
 fs.writeFileSync(path.join(outside,'preserve.txt'),'not output');fs.symlinkSync(outside,path.join(root,'dist'),process.platform==='win32'?'junction':'dir');
 assert.throws(()=>preparePublicationOutput(root),/unexpected/);assert.equal(fs.readFileSync(path.join(outside,'preserve.txt'),'utf8'),'not output');
});
test('Publication output: editorial scaffolds are excluded, reader research resources are included',async()=>{
 const {publicationFileAllowed}=await import('../scripts/publication-file-policy.mjs');
 for(const name of ['evidence-and-references','language','protocol','utp']) {
  assert.equal(publicationFileAllowed('templates/'+name+'-template.html'),false);
 }
 assert.equal(publicationFileAllowed('experiments/templates/blind-evaluation-pipeline-v1.0/index.html'),true);
 assert.equal(publicationFileAllowed('words/sky.html'),true);
 assert.equal(publicationFileAllowed('docs/research/tier-c-batch3-freeze.md'),true);
});

test('Script editions: source-backed seed and production gate',async()=>{
 const {scriptLocales,scriptPreviewEnabled,integrateScriptLocales}=await import('../scripts/reader-script-locales.mjs');
 const phrases=scriptLocales();
 assert.equal(phrases.ii.Home,'ꂴꏾꌠ');
 assert.equal(phrases.bo.Dictionary,'ཚིག་མཛོད།');
 assert.deepEqual(phrases['yi-yunnan'],{});
 assert.equal(phrases.ii.Dictionary,'ꅇꌫꏦ');
  const {scriptLocaleMetadata}=await import('../scripts/reader-script-locales.mjs');
  const metadata=scriptLocaleMetadata();
  assert.equal(metadata.ii.Dictionary.status,'ai-draft');
  assert.equal(metadata.ii.Dictionary.nativeReview,'pending');
  assert.equal(metadata.ii.Read.status,'attested');
  assert.match(metadata.ii.Read.source,/icu\.repo\.nii\.ac\.jp/);
 assert.equal(scriptPreviewEnabled('production'),false);
 assert.equal(scriptPreviewEnabled('deploy-preview'),true);
 const source=fs.readFileSync(path.join(__dirname,'../js/reader-language.js'),'utf8');
 assert.match(integrateScriptLocales(source,'production'),/const scriptLocalePreview = false;/);
 assert.match(integrateScriptLocales(source,'deploy-preview'),/const scriptLocalePreview = true;/);
});
test('Script editions: route coverage never declares a page translated',async()=>{
 const {scriptRouteInventory}=await import('../scripts/reader-script-coverage.mjs');
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-script-preview-'));
 fs.mkdirSync(path.join(root,'words'));
 fs.writeFileSync(path.join(root,'index.html'),'<nav data-reader-navigation><span data-reader-en="Home">Home</span></nav>');
 fs.writeFileSync(path.join(root,'words','water.html'),'<nav data-reader-navigation><span data-reader-en="Dictionary">Dictionary</span></nav>');
 fs.writeFileSync(path.join(root,'unrelated.html'),'<p>Non-reader</p>');
 const report=scriptRouteInventory(root);
 assert.equal(report.routeCount,2);
 assert.equal(report.routes[0].locales.ii.matchedAttributeKeys,1);
 assert.equal(report.routes[0].locales['yi-yunnan'].pendingMarkedUnits,1);
 assert.equal(report.routes[1].locales.ii.matchedAttributeKeys,1);
  assert.equal(report.routes[1].locales.ii.aiDraftUnits,1);
  assert.equal(report.routes[1].locales.ii.attestedUnits,0);
 assert.ok(report.routes.every(route=>Object.values(route.locales).every(locale=>locale.status==='incomplete')));
 fs.rmSync(root,{recursive:true,force:true});
});

test('Script editions: queue tracks marked prose and deduplicates source units',async()=>{
 const {scriptRouteInventory}=await import('../scripts/reader-script-coverage.mjs');
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-script-queue-'));
 try {
   fs.writeFileSync(path.join(root,'index.html'),'<nav data-reader-navigation><span data-reader-text><span lang="en">Word</span></span></nav><p lang="en" data-script-source> Rules &amp;   data </p>');
   fs.writeFileSync(path.join(root,'book.html'),'<nav data-reader-navigation><span data-reader-en="Word">Word</span></nav>');
   const report=scriptRouteInventory(root);
   assert.equal(report.uniqueMarkedUnits,2);
   assert.equal(report.queue.find(x=>x.source==='Word').pages.length,2);
   assert.equal(report.queue.find(x=>x.source==='Rules & data').locales.bo,'pending');
   assert.equal(report.queue.find(x=>x.source==='Word').priority,1);
   assert.equal(report.queue.find(x=>x.source==='Word').provenance.ii.status,'attested');
   assert.equal(report.queue.find(x=>x.source==='Rules & data').provenance.bo.status,'pending');
 } finally { fs.rmSync(root,{recursive:true,force:true}); }
});


test('Script editions: distinct regional routes and honest fallback',()=>{
 const source=fs.readFileSync(path.join(__dirname,'../js/reader-language.js'),'utf8');
 const nav=fs.readFileSync(path.join(__dirname,'../scripts/integrate-site-interface.mjs'),'utf8');
 assert.match(nav,/data-reader-language="yi-yunnan"/);
 assert.match(nav,/四川彝文/);
 assert.match(nav,/云南彝文/);
 assert.match(source,/本版本所有页面未经审校，可能存在翻译错误/);
 assert.match(source,/不以四川彝文代替/);
 assert.match(source,/language === "yi-yunnan" \? "zh-Hans" : language/);
});

test('Script editions: Yunnan dictionary IDs are references rather than encoded translations',()=>{
 const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-script-locales.json'),'utf8'));
 const y=catalog.locales['yi-yunnan'];
 assert.equal(y.entries.length,0);
 assert.deepEqual(y.referenceRecords.map(r=>r.id),['D0-03107','D0-03408']);
 assert.ok(y.referenceRecords.every(r=>r.status==='reference-only'&&r.glyphEncoding==='pending'&&r.source.includes('22183')));
});

test('Script editions: font candidates stay reference-only and distinct from the provincial standard',async()=>{
 const {renderYunnanYi}=await import('../scripts/reader-yunnan-yi.mjs');
 const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-script-locales.json'),'utf8'));
 const candidates=catalog.locales['yi-yunnan'].fontCandidates;
 assert.equal(candidates.length,4);
 assert.equal(candidates[0].standard,'provincial');
 assert.match(candidates[1].standard,/not provincial standard/);
 assert.ok(candidates.every(c=>c.status==='reference-only'));
 assert.ok(candidates.slice(0,2).every(c=>c.fontLicense==='unverified'&&c.characterMap==='unverified'));
 assert.match(candidates[2].fontLicense,/restrictive embedded font notice/);
 assert.match(candidates[2].characterMap,/4226 private-use/);
 assert.match(candidates[3].standard,/not provincial standard/);
 assert.match(candidates[3].fontLicense,/unverified/);
 assert.match(candidates[3].characterMap,/3100 private-use/);
 const rendered=renderYunnanYi((_en,zh)=>zh);
 assert.match(rendered,/候选字库与编码验证/);
 assert.match(rendered,/当前尚未接入字库/);
 assert.match(rendered,/SouthernYi\.ttf/);
 assert.match(rendered,/打开在线字词典/);
 assert.doesNotMatch(rendered,/<style.*@font-face/s);
});

test('Script editions: dictionary and historical glyph leads are reference only',async()=>{
 const {renderYunnanYi}=await import('../scripts/reader-yunnan-yi.mjs');
 const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-script-locales.json'),'utf8'));
 const resources=catalog.locales['yi-yunnan'].researchResources;
 assert.equal(resources.length,9);
 assert.ok(resources.every(r=>r.status==='reference-only'&&r.source.startsWith('https://')));
 assert.match(resources[2].scope,/not provincial standard/);
 assert.match(resources[3].scope,/Hangul/);
 assert.match(resources[5].scope,/not the character-set book or font/);
 assert.match(resources[6].scope,/No provincial glyph mapping established/);
 assert.match(resources[7].scope,/open for review/);
 assert.equal(catalog.locales['yi-yunnan'].entries.length,0);
 const page=renderYunnanYi((_en,zh)=>zh);
 assert.match(page,/滇南古彝文在线字词典/);
 assert.match(page,/并非字表正文/);
 assert.match(page,/民语有声词典/);
 assert.match(page,/云南民族大学：民族语言专业词典库/);
 assert.match(page,/京都大学人文科学研究所/);
 assert.match(page,/古彝文提案仍待评议/);
 assert.match(page,/OFL 1.1 开源字库/);
 assert.match(page,/不是云南省规范字符集/);
});

test('Script editions: provincial standard table IDs are not glyph encodings',async()=>{
 const {renderYunnanYi}=await import('../scripts/reader-yunnan-yi.mjs');
 const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-script-locales.json'),'utf8'));
 const y=catalog.locales['yi-yunnan'];
 const refs=y.standardTableReferences;
 assert.equal(refs.length,35);
 assert.equal(new Set(refs.map(r=>r.id)).size,refs.length);
 assert.ok(refs.every(r=>/^YN2020-\d{4}$/.test(r.id)&&r.reading&&r.meaningZh&&r.meaningEn&&r.meaningFr&&r.status==='reference-only'&&r.glyphEncoding==='pending'&&r.glyphVisualReview==='pending'&&r.source.startsWith('https://www.ynmyw.cn/')));
 assert.equal(y.entries.length,0);
 const rendered=renderYunnanYi((_en,zh)=>zh);
 assert.match(rendered,/云南规范字表：读音与释义索引/);
 assert.match(rendered,/YN2020-0014/);
 assert.match(rendered,/YN2020-0057/);
 assert.match(rendered,/18000 余条/);
 assert.equal(y.dictionaryEditionNote.fullText,"not acquired");
 assert.equal(y.dictionaryEditionNote.reuseRights,"unverified");
 assert.match(rendered,/字形待核/);
});

test('Script editions: research prose and practical lexical additions preserve draft boundaries',async()=>{
 const {scriptLocaleMetadata,scriptLocales}=await import('../scripts/reader-script-locales.mjs');
 const entries=scriptLocales(), metadata=scriptLocaleMetadata();
 const prose='A cube is a candidate visualization, not an established linguistic law. Define dimensions before comparing alternative models.';
 assert.match(entries.bo[prose],/[\u0f00-\u0fff]/u);
 assert.equal(metadata.bo[prose].status,'ai-draft');
 assert.equal(metadata.bo[prose].nativeReview,'pending');
 assert.equal(entries.ii.Knife,'ꅅꃅ');
 assert.equal(metadata.ii.Knife.status,'attested');
 assert.match(metadata.ii.Knife.source,/lesson_09/);
 assert.deepEqual(entries['yi-yunnan'],{});
});

test('Script editions: author gloss keys retain their distinct provenance',async()=>{
 const {scriptLocaleMetadata,scriptLocales,scriptPreviewEnabled}=await import('../scripts/reader-script-locales.mjs');
 const entries=scriptLocales(), metadata=scriptLocaleMetadata();
 assert.equal(entries.ii.wheat,entries.ii.Wheat);
 assert.equal(metadata.ii.wheat.status,'attested');
 assert.match(metadata.ii.wheat.sourceDetail,/no independent new attestation/);
 assert.equal(entries.ii['history; story'],entries.ii.History+'；'+entries.ii.Story);
 assert.equal(metadata.ii['history; story'].status,'ai-draft');
 for(const key of ['light; light (French)','meet; admit']){
  assert.match(entries.bo[key],/[\u0f00-\u0fff]/u);
  assert.equal(metadata.bo[key].status,'ai-draft');
  assert.equal(metadata.bo[key].nativeReview,'pending');
  assert.equal(metadata.bo[key].source,undefined);
 }
 assert.deepEqual(entries['yi-yunnan'],{});
 assert.equal(scriptPreviewEnabled('production'),false);
});

test('Script editions: remaining author gloss drafts and CLDR lexical labels remain distinct',async()=>{
 const {scriptLocaleMetadata,scriptLocales,scriptPreviewEnabled}=await import('../scripts/reader-script-locales.mjs');
 const entries=scriptLocales(),metadata=scriptLocaleMetadata();
 for(const key of ['gravitational attraction; gravity; weight','vote; vow; voice; word; world','read; surpass; delight; moon disk']){
  assert.match(entries.bo[key],/[\u0f00-\u0fff]/u);
  assert.equal(metadata.bo[key].status,'ai-draft');
  assert.equal(metadata.bo[key].nativeReview,'pending');
 }
 assert.equal(entries.ii.World,'ꋧꃅ');
 assert.equal(entries.ii['Yi script'],'ꆈꌠꁱꂷ');
 assert.match(metadata.ii.World.source,/cldr\/charts\/48/);
 assert.deepEqual(entries['yi-yunnan'],{});
 assert.equal(scriptPreviewEnabled('production'),false);
});

test('Script editions: all record-one vocabulary glosses have a Tibetan seed',async()=>{
 const {scriptLocales}=await import('../scripts/reader-script-locales.mjs');
 const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/language-book-1-notes.json'),'utf8'));
 const phrases=scriptLocales();
 assert.equal(catalog.rows.length,241);
 assert.ok(catalog.rows.every(row=>Object.hasOwn(phrases.bo,row.en)));
});

test('Script editions: record-two glosses and attested practical Yi vocabulary',async()=>{
 const {scriptLocales,scriptLocaleMetadata}=await import('../scripts/reader-script-locales.mjs');
 const phrases=scriptLocales(), metadata=scriptLocaleMetadata();
 const rows=fs.readFileSync(path.join(__dirname,'../data/language-book-2-notes.tsv'),'utf8').split(/\r?\n/).filter(l=>l.trim()&&!l.startsWith('#')).map(l=>l.split('|'));
 assert.equal(rows.length,143);
 assert.ok(rows.every(row=>Object.hasOwn(phrases.bo,row[2])));
 assert.equal(metadata.bo['connect; work together'].status,'ai-draft');
 assert.equal(phrases.ii.salt,'ꋂ');
 assert.equal(phrases.ii.skin,'ꑅꎸ');
 assert.match(metadata.ii.salt.source,/5359/);
 assert.deepEqual(phrases['yi-yunnan'],{});
});

test('Script editions: record-three gloss keys are complete as draft seeds, not complete pages',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptPreviewEnabled}=await import('../scripts/reader-script-locales.mjs');
 const phrases=scriptLocales(), metadata=scriptLocaleMetadata();
 const rows=fs.readFileSync(path.join(__dirname,'../data/language-book-3-vocabulary.tsv'),'utf8').split(/\r?\n/).filter(l=>l.trim()&&!l.startsWith('#')).map(l=>l.split('|'));
 assert.equal(rows.length,358);
 assert.ok(rows.every(row=>Object.hasOwn(phrases.bo,row[1])));
 assert.equal(metadata.bo['stereolithography'].status,'ai-draft');
 assert.equal(phrases.ii.tree,'ꌩ');
 assert.equal(phrases.ii.see,'ꊌꂿ');
 assert.match(metadata.ii.tree.source,/5359/);
 assert.deepEqual(phrases['yi-yunnan'],{});
 assert.equal(scriptPreviewEnabled('production'),false);
});

test('Script editions: record-four gloss seeds complete, release remains gated',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptPreviewEnabled}=await import('../scripts/reader-script-locales.mjs');
 const phrases=scriptLocales(), metadata=scriptLocaleMetadata();
 const rows=fs.readFileSync(path.join(__dirname,'../data/language-book-4-notes.tsv'),'utf8').split(/\r?\n/).filter(l=>l.trim()&&!l.startsWith('#')).map(l=>l.split('|'));
 assert.equal(rows.length,349);
 assert.ok(rows.every(row=>Object.hasOwn(phrases.bo,row[2])));
 assert.ok(rows.every(row=>metadata.bo[row[2]]));
 assert.deepEqual(phrases['yi-yunnan'],{});
 assert.equal(scriptPreviewEnabled('production'),false);
});

test('Script editions: historical Tibetan glosses respect source identity, review and preview gate',async()=>{
 const {historicalTibetanGloss}=await import('../scripts/reader-script-locales.mjs');
 const dir=path.join(__dirname,'../data/legacy-archive');
 const read=name=>JSON.parse(fs.readFileSync(path.join(dir,name),'utf8'));
 const manifest=read('manifest.json');
 const reviews=new Map(manifest.reviews.flatMap(read).map(r=>[r.id,r]));
 const rows=manifest.parts.flatMap(read).map(r=>({...r,...reviews.get(r.id)}));
 const matches=rows.filter(r=>historicalTibetanGloss(r,'deploy-preview'));
 assert.equal(rows.length,2573);
 assert.equal(matches.length,1703);
 assert.ok(matches.every(r=>/[\u0F00-\u0FFF]/u.test(historicalTibetanGloss(r,'deploy-preview'))));
 assert.ok(rows.every(r=>historicalTibetanGloss(r,'production')===null));
 const source=matches.find(r=>r.id==='2075');
 assert.equal(historicalTibetanGloss(source,'deploy-preview'),'ཆུ།');
 assert.equal(historicalTibetanGloss({...source,original_title:'another sense'},'deploy-preview'),null);
 assert.equal(historicalTibetanGloss({...source,decision:'quotation-held'},'deploy-preview'),null);
 assert.equal(historicalTibetanGloss({...source,pending:['pending']},'deploy-preview'),null);
});

test('Script editions: historical Liangshan senses use attested keys, not Yunnan glyphs',async()=>{
 const {historicalYiGloss,scriptLocaleMetadata,scriptLocales}=await import('../scripts/reader-script-locales.mjs');
 const dir=path.join(__dirname,'../data/legacy-archive');
 const read=name=>JSON.parse(fs.readFileSync(path.join(dir,name),'utf8'));
 const manifest=read('manifest.json');
 const reviews=new Map(manifest.reviews.flatMap(read).map(r=>[r.id,r]));
 const rows=manifest.parts.flatMap(read).map(r=>({...r,...reviews.get(r.id)}));
 const matches=rows.filter(r=>historicalYiGloss(r,'deploy-preview'));
 assert.equal(matches.length,219);
 assert.ok(matches.every(r=>/[\uA000-\uA48F]/u.test(historicalYiGloss(r,'deploy-preview'))));
 assert.ok(rows.every(r=>historicalYiGloss(r,'production')===null));
 const source=matches.find(r=>r.id==='2075');
 assert.equal(historicalYiGloss(source,'deploy-preview'),'ꒉ');
 assert.equal(historicalYiGloss({...source,original_title:'different sense'},'deploy-preview'),null);
 assert.equal(historicalYiGloss({...source,decision:'quotation-held'},'deploy-preview'),null);
 assert.equal(historicalYiGloss(rows.find(r=>r.id==='21030'),'deploy-preview'),null); // foot as length, not body
 assert.deepEqual(scriptLocales()['yi-yunnan'],{});
 assert.equal(scriptLocaleMetadata().bo['Set-to-set mapping'].status,'ai-draft');
 assert.equal(scriptLocaleMetadata().bo['Open the Chinese coinage tool'].nativeReview,'pending');
});

test('Script editions: new lexical recordings and bilingual research drafts preserve provenance',async()=>{
 const {scriptLocaleMetadata,scriptLocales}=await import('../scripts/reader-script-locales.mjs');
 const m=scriptLocaleMetadata(),p=scriptLocales();
 assert.equal(p.ii.rabbit,'ꀋꆪ');
 assert.match(m.ii.rabbit.sourceDetail,/11581/);
 assert.equal(m.ii.rabbit.status,'attested');
 assert.equal(m.ii.rabbit.nativeReview,'pending');
 assert.equal(m.bo['A/U transformation is a design proposal, not alphabet history.'].status,'ai-draft');
 assert.match(p.bo['A/U transformation is a design proposal, not alphabet history.'],/ལོ་རྒྱུས་མིན/);
 assert.deepEqual(p['yi-yunnan'],{});
});

test('Script editions: phase eighteen source senses and research drafts',async()=>{
 const {scriptLocales,scriptLocaleMetadata,historicalYiGloss}=await import('../scripts/reader-script-locales.mjs');
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(p.ii.door,'ꀃꈈ'); assert.match(m.ii.door.sourceDetail,/12273/);
 assert.equal(p.ii['bat (animal)'],'ꉌꇑ'); assert.match(m.ii['bat (animal)'].sourceDetail,/11657/);
 assert.equal(historicalYiGloss({id:'31593',word:'bat',original_title:'bat，蝙蝠。蝙bian'},'deploy-preview'),p.ii['bat (animal)']);
 assert.equal(historicalYiGloss({id:'31593',word:'bat',original_title:'bat，球棒'},'deploy-preview'),null);
 assert.equal(m.bo['Bagua and binary coding'].status,'ai-draft');
 assert.equal(m.bo['Bagua and binary coding'].nativeReview,'pending');
 assert.deepEqual(p['yi-yunnan'],{});
});

test('Script editions: phase nineteen garments and pending Yunnan research portal',async()=>{
 const {scriptLocales,scriptLocaleMetadata,historicalYiGloss}=await import('../scripts/reader-script-locales.mjs');
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(p.ii.hat,'ꀎꇓ'); assert.match(m.ii.hat.sourceDetail,/12323/);
 assert.equal(p.ii.sleeve,'ꀂꄁꇇ'); assert.equal(m.ii.sleeve.status,'attested');
 assert.equal(historicalYiGloss({id:'3297',word:'cap',original_title:'cap，帽子'},'deploy-preview'),p.ii.hat);
 assert.equal(historicalYiGloss({id:'3297',word:'cap',original_title:'cap，上限'},'deploy-preview'),null);
 assert.equal(m.bo['Adding a letter or syllable can yield unrelated words; these examples serve as a counterexample control set.'].status,'ai-draft');
 const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-script-locales.json'),'utf8'));
 const portal=catalog.locales['yi-yunnan'].researchResources.find(r=>r.source.includes('/1335.htm'));
 assert.equal(portal.status,'reference-only'); assert.match(portal.access,/内容更新中/);
 assert.deepEqual(p['yi-yunnan'],{});
});

test('Script editions: independent production readiness never promotes the other editions',async()=>{
 const {scriptEnabledModes,integrateScriptLocales}=await import('../scripts/reader-script-locales.mjs');
 const ready={status:'ready',coverageComplete:true,siteTestsPassed:true,onlinePreviewVerified:true,evidenceRevision:'a'.repeat(40)};
 assert.deepEqual(scriptEnabledModes('production'),[]);
 assert.deepEqual(scriptEnabledModes('production',{bo:ready}),['bo']);
 assert.deepEqual(scriptEnabledModes('production',{ii:ready}),['ii']);
 assert.deepEqual(scriptEnabledModes('production',{bo:ready,ii:ready,'yi-yunnan':ready}),['ii','bo']);
 for(const key of ['coverageComplete','siteTestsPassed','onlinePreviewVerified']) assert.deepEqual(scriptEnabledModes('production',{bo:{...ready,[key]:false}}),[]);
 assert.deepEqual(scriptEnabledModes('production',{bo:{...ready,evidenceRevision:'invalid'}}),[]);
 assert.deepEqual(scriptEnabledModes('deploy-preview'),['ii','yi-yunnan','bo']);
 const source=fs.readFileSync(path.join(__dirname,'../js/reader-language.js'),'utf8');
 const actual=integrateScriptLocales(source,'production');
 assert.match(actual,/const scriptLocaleEnabledModes = \[\];/);
 assert.match(actual,/const scriptLocalePhrases = \{\};/);
 assert.match(integrateScriptLocales(source,'deploy-preview'),/const scriptLocaleEnabledModes = \["ii","yi-yunnan","bo"\];/);
});

test('Script editions: exact-source batch import is atomic, deduplicated and never grants release',async()=>{
 const {prepareScriptBatch,applyScriptBatch,scriptRouteInventory}=await import('../scripts/reader-script-coverage.mjs');
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-batch-'));
 try {
  fs.writeFileSync(path.join(root,'index.html'),'<nav data-reader-navigation><span data-reader-en="Batch test source">Batch test source</span></nav>');
  fs.writeFileSync(path.join(root,'book.html'),'<nav data-reader-navigation><span data-reader-en="Batch test source">Batch test source</span><span data-reader-en="Another source">Another source</span></nav>');
  const {queue}=scriptRouteInventory(root);
  const batch=prepareScriptBatch(queue,'bo',1);
  assert.equal(batch.units.length,1); assert.equal(batch.units[0].source,'Batch test source');
  assert.equal(batch.units[0].pages.length,2);
  const original=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-script-locales.json'),'utf8'));
  const row={id:batch.units[0].id,source:batch.units[0].source,text:'དཔེ།'};
  const next=applyScriptBatch(original,batch,[row]);
  assert.equal(next.locales.bo.entries.length,original.locales.bo.entries.length+1);
  assert.equal(next.locales.bo.entries.at(-1).status,'ai-draft');
  assert.deepEqual(next.releaseReadiness,original.releaseReadiness);
  assert.deepEqual(next.locales.ii,original.locales.ii);
  assert.throws(()=>applyScriptBatch(next,batch,[row]),/already translated/);
  assert.throws(()=>applyScriptBatch(original,batch,[row,{...row,text:'གཞན།'}]),/duplicate/);
  assert.throws(()=>applyScriptBatch(original,batch,[{...row,source:'changed'}]),/stale/);
  assert.throws(()=>applyScriptBatch(original,batch,[{...row,text:'ꀃꈈ'}]),/wrong|Invalid/);
  assert.throws(()=>prepareScriptBatch(queue,'yi-yunnan',10),/Unsupported/);
  assert.throws(()=>prepareScriptBatch(queue,'bo',501),/Invalid batch size/);
  assert.equal(original.locales.bo.entries.some(e=>e.en===row.source),false);
 } finally {fs.rmSync(root,{recursive:true,force:true});}
});

test('Script editions: live queue main-page additions and source-safe display',async()=>{
 const {scriptLocales,scriptLocaleMetadata}=await import('../scripts/reader-script-locales.mjs');
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(p.bo['Open the Mapper'],'དོན་སྦྱོར་ལག་ཆ་ཁ་ཕྱེ།');
 assert.equal(m.bo['Open the Mapper'].status,'ai-draft');
 assert.equal(m.bo['JavaScript is required'].nativeReview,'pending');
 assert.equal(p.ii.shoes,'ꑬꅮ'); assert.match(m.ii.shoes.sourceDetail,/12359/);
 assert.equal(p.ii.soup,'ꒉ'); assert.match(m.ii.soup.sourceDetail,/12404/);
 const css=fs.readFileSync(path.join(__dirname,'../css/reader-interface.css'),'utf8');
 assert.match(css,/\[data-reader-language="bo"\] \[data-script-prose-translated~="bo"\]/);
 assert.match(css,/\[data-reader-language="ii"\] \[data-script-prose-translated~="ii"\]/);
 assert.match(css,/\.hero \.pair > div:first-child:has/);
 assert.deepEqual(p['yi-yunnan'],{});
});

test('Script editions: phase twenty-two reader drafts and tool senses',async()=>{
 const {scriptLocales,scriptLocaleMetadata}=await import('../scripts/reader-script-locales.mjs');
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(m.bo['From shape to semantic unit'].status,'ai-draft');
 assert.equal(m.bo['Language Book search'].nativeReview,'pending');
 assert.equal(p.ii.hammer,'ꇁꄵ');assert.match(m.ii.hammer.sourceDetail,/12449/);
 assert.equal(p.ii.rope,'ꏣꀨ');assert.equal(m.ii.rope.status,'attested');
 assert.deepEqual(p['yi-yunnan'],{});
});

test('Script editions: main-page batch 23 and household lexical provenance',async()=>{
 const {scriptLocales,scriptLocaleMetadata,historicalYiGloss}=await import('../scripts/reader-script-locales.mjs');
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(m.bo['Try the Symbol Creation Lab'].status,'ai-draft');
 assert.equal(m.bo['Vocabulary suggestions awaiting review'].nativeReview,'pending');
 assert.equal(p.ii.bridge,'ꋒ');assert.match(m.ii.bridge.sourceDetail,/12584/);
 assert.equal(p.ii.scissors,'ꑐꄉ');assert.equal(m.ii.scissors.status,'attested');
 assert.equal(historicalYiGloss({id:'5094',word:'chair',original_title:'chair，肉。骸hai'},'deploy-preview'),'ꎸ');
 assert.deepEqual(p['yi-yunnan'],{});
});

test('Script editions: batch 24 submission and review text, lexical provenance',async()=>{
 const {scriptLocales,scriptLocaleMetadata,historicalYiGloss}=await import('../scripts/reader-script-locales.mjs');
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(m.bo['Confirm private review'].status,'ai-draft');
 assert.equal(m.bo['Allow anonymous publication after review'].nativeReview,'pending');
 assert.equal(p.ii['written character'],'ꁱꂷ');assert.match(m.ii['written character'].sourceDetail,/12605/);
 assert.equal(p.ii['error'],'ꆹꑽ');assert.equal(m.ii.error.status,'attested');
 assert.equal(historicalYiGloss({id:'9890',word:'son',original_title:'son，仔。仔zai'},'deploy-preview'),'ꌺ');
 assert.deepEqual(p['yi-yunnan'],{});
});

test('Script editions: batch 25 Tibetan heritage and historical lexical sense provenance',async()=>{
 const {scriptLocales,scriptLocaleMetadata,historicalTibetanGloss,historicalYiGloss}=await import('../scripts/reader-script-locales.mjs');
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(m.bo['Tibetan writing | Unilanguage'].status,'ai-draft');
 assert.equal(m.bo['Tibetan writing | Unilanguage'].nativeReview,'pending');
 assert.equal(historicalTibetanGloss({id:'3337',word:'lotus',original_title:'lotus，莲花'},'deploy-preview'),'པད་མ།');
 assert.equal(historicalTibetanGloss({id:'3337',word:'lotus',original_title:'lotus，莲花'},'production'),null);
 assert.equal(historicalYiGloss({id:'5434',word:'lait',original_title:'lait，奶。奶nai'},'deploy-preview'),p.ii.Milk);
 assert.equal(historicalYiGloss({id:'5434',word:'lait',original_title:'lait，奶。奶nai',pending:['review']},'deploy-preview'),null);
 assert.deepEqual(p['yi-yunnan'],{});
});

test('Script editions: batch 26 historical senses and script-resource labels preserve preview boundaries',async()=>{
 const {scriptLocales,scriptLocaleMetadata,historicalTibetanGloss,historicalYiGloss}=await import('../scripts/reader-script-locales.mjs');
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(m.bo['Yunnan dictionary reference register'].status,'ai-draft');
 assert.equal(m.bo['Yunnan dictionary reference register'].nativeReview,'pending');
 assert.equal(historicalTibetanGloss({id:'2232',word:'impermanence',original_title:'Impermanence，无常。常有'},'deploy-preview'),'མི་རྟག་པ།');
 assert.equal(historicalTibetanGloss({id:'2232',word:'impermanence',original_title:'Impermanence，无常。常有'},'production'),null);
 assert.equal(historicalYiGloss({id:'14202',word:'droit',original_title:'droit，右。堕duo'},'deploy-preview'),p.ii.Right);
 assert.equal(historicalYiGloss({id:'14202',word:'droit',original_title:'droit，右。堕duo',pending:['review']},'deploy-preview'),null);
 assert.deepEqual(p['yi-yunnan'],{});
});

test('Script editions: batch 27 historical glosses remain source-bound and preview-only',async()=>{
 const {historicalTibetanGloss,historicalYiGloss,scriptLocales,scriptLocaleMetadata}=await import('../scripts/reader-script-locales.mjs');
 const p=scriptLocales(),m=scriptLocaleMetadata();
 const star={id:'3608',word:'star',original_title:'Star，星。哒da'};
 assert.equal(historicalTibetanGloss(star,'deploy-preview'),'སྐར་མ།');
 assert.equal(historicalYiGloss(star,'deploy-preview'),p.ii.Star);
 assert.equal(m.ii.Star.status,'attested');
 assert.match(m.ii.Star.sourceDetail,/11255/);
 for(const fn of [historicalTibetanGloss,historicalYiGloss]){
  assert.equal(fn(star,'production'),null);
  assert.equal(fn({...star,original_title:'Star，名人'},'deploy-preview'),null);
  assert.equal(fn({...star,word:'starlet'},'deploy-preview'),null);
  assert.equal(fn({...star,pending:['review']},'deploy-preview'),null);
  assert.equal(fn({...star,decision:'quotation-held'},'deploy-preview'),null);
 }
 // No inferred translation when a lexical distinction is unresolved.
 assert.equal(historicalYiGloss({id:'817',word:'alcohol',original_title:'alcohol，酒jiou'},'deploy-preview'),null);
 assert.deepEqual(p['yi-yunnan'],{});
});

test('Script editions: compact reading menu keeps regional choices gated and heritage links separate',async()=>{
 const nav=fs.readFileSync(path.join(__dirname,'../scripts/integrate-site-interface.mjs'),'utf8');
 const source=fs.readFileSync(path.join(__dirname,'../js/reader-language.js'),'utf8');
 const css=fs.readFileSync(path.join(__dirname,'../css/reader-interface.css'),'utf8');
 const options=nav.slice(nav.indexOf('const scriptOptions ='),nav.indexOf('const readingLabel ='));
 assert.match(options,/data-script-fallback="yi"/);
 assert.match(options,/data-script-yi-picker hidden/);
 assert.match(options,/data-reader-yi aria-pressed="false">彝文/);
 assert.match(options,/class="reader-yi-variants"[^>]* hidden/);
 for(const mode of ['ii','yi-yunnan','bo']){
  assert.equal(options.split('data-reader-language="'+mode+'"').length-1,1);
  assert.match(options,new RegExp('data-script-preview hidden data-reader-language="'+mode+'"'));
 }
 assert.match(options,/data-script-fallback="bo"/);
 assert.match(options,/data-reader-language="bo"[^>]*>.*tibetanLabel/);
 const menu=nav.slice(nav.indexOf("'<span class=\"reader-language\" role="),nav.indexOf(" + readerAppearance()",nav.indexOf("'<span class=\"reader-language\" role=")));
 assert.match(menu,/scriptOptions \+ '<\/span><noscript>/);
 assert.doesNotMatch(menu.slice(0,menu.indexOf('<noscript>')),/yiRegions/);
 assert.match(source,/if \(yiVariants\) yiVariants.hidden = !isYi \|\| enabledYiModes.length < 2/);
 assert.match(source,/if \(yiPicker\) yiPicker.hidden = enabledYiModes.length === 0/);
 assert.match(source,/element.dataset.scriptFallback === "yi" \? enabledYiModes.length > 0 : enabledScriptModes.has\("bo"\)/);
 assert.match(source,/if \(lastYiMode\) select\(lastYiMode\)/);
 assert.match(source,/resource.href = readerUrl\(/);
 assert.match(css,/\.reader-language \[data-script-fallback\]\[hidden\]/);
 assert.match(css,/\.reader-language \.reader-yi-variants\[hidden\]/);
 const {scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 assert.deepEqual(scriptEnabledModes('production'),[]);
 assert.deepEqual(scriptEnabledModes('deploy-preview'),['ii','yi-yunnan','bo']);
});

test('Script editions: batch 28 source-linked Yi glosses retain distinct evidence and original sense',async()=>{
 const {historicalYiEvidence,historicalYiGloss}=await import('../scripts/reader-script-locales.mjs');
 const examples=[['984','goose','Goose，大雁。鸿鹄hu','goose'],['6310','language','language，语言。朗lang','Language'],['16447','enseignant','enseignant，老师。神shen士','Teacher']];
 for(const [id,word,original_title,key] of examples){
  const r={id,word,original_title},e=historicalYiEvidence(r,'deploy-preview');
  assert.equal(e.key,key);assert.equal(e.status,'attested');assert.equal(e.nativeReview,'pending');assert.match(e.source,/^https:\/\//);
  assert.ok(e.sourceDetail);assert.equal(historicalYiGloss(r,'deploy-preview'),e.text);
  assert.equal(historicalYiEvidence({...r,original_title:'unrelated'},'deploy-preview'),null);
  assert.equal(historicalYiEvidence(r,'production'),null);
 }
 const source=fs.readFileSync(path.join(__dirname,'../scripts/reader-language-book-unified.mjs'),'utf8');
 assert.match(source,/historicalYiMarkup\(yiEvidence\)/);assert.match(source,/esc\(evidence.source\)/);assert.match(source,/待母语者审校/);
 const {renderYiPreparation}=await import('../scripts/reader-yi-preparation.mjs');
 const html=renderYiPreparation((en,zh,fr)=>[en,zh,fr].join(' / '),String);
 assert.match(html,/465 项有出处/);assert.match(html,/795 项 AI 初稿/);assert.match(html,/记录数，不等于独立词数/);
 assert.doesNotMatch(html,/暂时没有已核实的彝文词形/);
});

test('Script editions: batch 29 exact UI draft terms and independent lexical evidence',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(p.ii['Protocol Book'],'ꏤꄯꒉ');
 assert.equal(m.ii['Protocol Book'].status,'ai-draft');
 assert.equal(m.ii['Protocol Book'].nativeReview,'pending');
 assert.match(m.ii['Protocol Book'].sourceDetail,/Rule, Book/);
 assert.equal(p.ii['Black'],'ꀉꆈ');
 assert.equal(m.ii.Black.status,'attested');
 assert.match(m.ii.Black.source,/wiktionary/);
 assert.equal(p.ii['Search and compare'],'ꎹꌋꆀꏣ');
 assert.deepEqual(p['yi-yunnan'],{});
 assert.deepEqual(scriptEnabledModes('production'),[]);
 const {scriptRouteInventory,prepareScriptBatch,applyScriptBatch}=await import('../scripts/reader-script-coverage.mjs');
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-ui29-'));
 try{
  const page=s=>'<nav data-reader-navigation><span data-reader-en="'+s+'">'+s+'</span></nav>';
  fs.writeFileSync(path.join(root,'index.html'),page('Black')+page('Protocol Book'));
  fs.writeFileSync(path.join(root,'book.html'),page('Protocol Book')+page('Pending example'));
  fs.writeFileSync(path.join(root,'dictionary.html'),page('Pending example')+page('Another missing item'));
  const r=scriptRouteInventory(root);
  assert.equal(r.summary.ii.translatedUniqueUnits,2);
  assert.equal(r.summary.ii.pendingUniqueUnits,2);
  assert.equal(r.summary.ii.matchedPageUnits,3);
  assert.equal(r.summary.ii.status,'incomplete');
  const batch=prepareScriptBatch(r.queue,'ii',1);
  assert.equal(batch.units[0].source,'Pending example');
  const original=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-script-locales.json'),'utf8'));
  const existing=r.queue.find(x=>x.source==='Black');
  assert.throws(()=>applyScriptBatch(original,{version:1,language:'ii',units:[existing]},[{id:existing.id,source:'Black',text:'ꀉꆈ'}]),/already translated/);
 }finally{fs.rmSync(root,{recursive:true,force:true})}
});

test('Script editions: batch 30 source IPA drafts and exact case aliases',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(p.ii['Appearance'],'ꐛꄟ');
 assert.equal(p.ii['Research analysis'],'ꎥꃪ');
 assert.equal(p.ii['egg'],p.ii['Egg']);
 assert.equal(m.ii.egg.status,'attested');
 assert.equal(m.ii.egg.source,m.ii.Egg.source);
 for(const key of ['Research','Meaning','Choose','Translate','Other','Blue','Light blue','Appearance','Idea','Send']){
  assert.equal(m.ii[key].status,'ai-draft');
  assert.equal(m.ii[key].nativeReview,'pending');
  assert.match(m.ii[key].sourceDetail,/STEDT record \d+; source IPA/);
  assert.match(m.ii[key].sourceDetail,/not a directly attested written form/);
 }
 assert.match(p.ii['Jinkai Liu’s Language, Vocabulary & Ideas'],/^Jinkai Liu · /);
 assert.deepEqual(p['yi-yunnan'],{});
 assert.deepEqual(scriptEnabledModes('production'),[]);
 const {scriptRouteInventory}=await import('../scripts/reader-script-coverage.mjs');
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-ui30-'));
 try{
  const page=s=>'<nav data-reader-navigation><span data-reader-en="'+s+'">'+s+'</span></nav>';
  fs.writeFileSync(path.join(root,'index.html'),page('Appearance')+page('Submit research'));
  fs.writeFileSync(path.join(root,'book.html'),page('Appearance')+page('Untranslated example'));
  const result=scriptRouteInventory(root).summary.ii;
  assert.equal(result.translatedUniqueUnits,2);
  assert.equal(result.matchedPageUnits,3);
  assert.equal(result.pendingUniqueUnits,1);
  assert.equal(result.status,'incomplete');
 }finally{fs.rmSync(root,{recursive:true,force:true})}
});

test('Script editions: batch 31 source-bound navigation drafts and historical glossary',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptEnabledModes,historicalYiEvidence}=await import('../scripts/reader-script-locales.mjs');
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(p.ii.Clear,'ꍀ');
 assert.equal(p.ii['Participate and create'],'ꐊꌋꆀꁧꀿ');
 assert.match(m.ii.Clear.sourceDetail,/STEDT record 463959; source IPA/);
 for(const key of ['Clear','Previous','Next','Participate and create','Historical library','Articles','Concise reading','Source record']){
  assert.equal(m.ii[key].status,'ai-draft');
  assert.equal(m.ii[key].nativeReview,'pending');
 }
 for(const key of ['Historical archive · unverified','Historical original text · unverified']){
  assert.match(p.ii[key],/ · unverified$/);
  assert.match(m.ii[key].sourceDetail,/warning is deliberately retained/);
 }
 const entries=[['5247','description','description，描述','Description'],['22875','god','God，上帝','God'],['15990','black','black，黑色','Black'],['1167','nom','nom，名字','Name'],['605','chien','chien，犬','Dog']];
 for(const [id,word,original_title,key] of entries){
  const r={id,word,original_title},e=historicalYiEvidence(r,'deploy-preview');
  assert.equal(e.key,key);assert.equal(e.status,'attested');assert.ok(e.source);
  assert.equal(historicalYiEvidence({...r,original_title:'unrelated'},'deploy-preview'),null);
  assert.equal(historicalYiEvidence({...r,pending:['source']},'deploy-preview'),null);
  assert.equal(historicalYiEvidence(r,'production'),null);
 }
 assert.deepEqual(p['yi-yunnan'],{});
 assert.deepEqual(scriptEnabledModes('production'),[]);
 const {scriptRouteInventory}=await import('../scripts/reader-script-coverage.mjs');
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-ui31-'));
 try{
  const page=s=>'<nav data-reader-navigation><span data-reader-en="'+s+'">'+s+'</span></nav>';
  fs.writeFileSync(path.join(root,'book.html'),page('Next')+page('Previous'));
  fs.writeFileSync(path.join(root,'index.html'),page('Participate and create')+page('Next'));
  const r=scriptRouteInventory(root).summary.ii;
  assert.equal(r.matchedPageUnits,4);assert.equal(r.translatedUniqueUnits,3);
  assert.equal(r.status,'incomplete');
 }finally{fs.rmSync(root,{recursive:true,force:true})}
});

test('Script editions: batch 32 navigation labels, source-specific region and short body drafts',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(p.ii.Yunnan,'ꒊꆈ');
 assert.match(m.ii.Yunnan.sourceDetail,/STEDT record 464766; source IPA/);
 assert.match(m.ii.Yunnan.sourceDetail,/not a Yunnan standardized Yi glyph mapping/);
 assert.match(p.ii['Yunnan Yi'],/云南彝文/);
 assert.equal(m.ii['Yunnan Yi'].coverageKind,'partial');
 assert.equal(p.ii['Semantic Mapper'],'ꄜꐨꏣꌬꅍ');
 assert.equal(m.ii.App.coverageKind,'partial');
 assert.match(p.ii['Original title (may contain ordinary meanings and proposed correspondences)'],/may contain ordinary meanings and proposed correspondences/);
 assert.equal(m.ii['Original title (may contain ordinary meanings and proposed correspondences)'].coverageKind,'partial');
 for(const key of ['Where to start','Read the original archived entry','Browse all 2,573 archive records','Browse Jinkai Liu’s vocabulary collection from A to Z and read the original entries.']){
  assert.equal(m.ii[key].status,'ai-draft');
  assert.equal(m.ii[key].nativeReview,'pending');
  assert.equal(m.ii[key].contentKind,'body-draft');
 }
 assert.match(p.ii['Browse all 2,573 archive records'],/2,573/);
 assert.deepEqual(p['yi-yunnan'],{});
 assert.deepEqual(scriptEnabledModes('production'),[]);
 const {scriptRouteInventory}=await import('../scripts/reader-script-coverage.mjs');
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-ui32-'));
 try{
  const page=s=>'<nav data-reader-navigation><span data-reader-en="'+s+'">'+s+'</span></nav>';
  fs.writeFileSync(path.join(root,'index.html'),page('App')+page('Where to start'));
  fs.writeFileSync(path.join(root,'book.html'),page('App')+page('Not yet translated'));
  const {summary,queue}=scriptRouteInventory(root),r=summary.ii;
  assert.equal(r.translatedUniqueUnits,2);
  assert.equal(r.matchedPageUnits,3);
  assert.equal(r.partialUniqueUnits,1);
  assert.equal(r.partialPageUnits,2);
  assert.equal(r.bodyDraftUniqueUnits,1);
  assert.equal(r.bodyDraftPageUnits,1);
  assert.equal(queue.find(x=>x.source==='App').provenance.ii.coverageKind,'partial');
  assert.equal(r.status,'incomplete');
  assert.equal(summary['yi-yunnan'].matchedPageUnits,0);
 }finally{fs.rmSync(root,{recursive:true,force:true})}
});

test('Script editions: batch 33 core reader drafts retain exact partial source and gates',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-interface-batch33.json'),'utf8'));
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(batch.entries.length,47);
 assert.equal(batch.entries.filter(e=>e.coverageKind==='partial').length,28);
 for(const e of batch.entries){
  assert.equal(p.ii[e.en],e.text);
  assert.equal(m.ii[e.en].status,'ai-draft');
  assert.equal(m.ii[e.en].nativeReview,'pending');
  assert.equal(m.ii[e.en].contentKind,'body-draft');
  assert.match(e.sourceDetail,/previously registered Liangshan lexical keys/);
  if(e.coverageKind==='partial') assert.ok(e.text.endsWith(' · '+e.en),e.en);
 }
 assert.deepEqual(p['yi-yunnan'],{});
 assert.deepEqual(scriptEnabledModes('production'),[]);
 const {scriptRouteInventory}=await import('../scripts/reader-script-coverage.mjs');
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-ui33-'));
 try{
  fs.writeFileSync(path.join(root,'index.html'),'<nav data-reader-navigation></nav><p data-reader-copy lang="en">Read the rules for recording and evaluating semantic mappings.</p><p data-reader-copy lang="en">Language, a system.</p>');
  const {summary}=scriptRouteInventory(root);
  assert.equal(summary.ii.matchedPageUnits,2);
  assert.equal(summary.ii.partialPageUnits,1);
  assert.equal(summary.ii.bodyDraftPageUnits,2);
  assert.equal(summary['yi-yunnan'].matchedPageUnits,0);
 }finally{fs.rmSync(root,{recursive:true,force:true})}
});

test('Script editions: batch 34 source-preserving archive and reader drafts',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptEnabledModes,historicalYiEvidence}=await import('../scripts/reader-script-locales.mjs');
 const {scriptRouteInventory}=await import('../scripts/reader-script-coverage.mjs');
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-interface-batch34.json'),'utf8'));
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(batch.entries.length,40);
 assert.equal(batch.entries.filter(e=>e.coverageKind==='partial').length,31);
 for(const e of batch.entries){
  assert.equal(p.ii[e.en],e.text);
  assert.equal(m.ii[e.en].status,'ai-draft');assert.equal(m.ii[e.en].nativeReview,'pending');
  assert.equal(m.ii[e.en].contentKind,'body-draft');assert.ok(e.sourceDetail);
  if(e.coverageKind==='partial') assert.ok(e.text.endsWith(' · '+e.en),e.en);
 }
 const archive=fs.readdirSync(path.join(__dirname,'../data/legacy-archive')).filter(f=>/^part-.*json$/.test(f)).flatMap(f=>JSON.parse(fs.readFileSync(path.join(__dirname,'../data/legacy-archive',f),'utf8')));
 for(const [id,key] of [['5613','road'],['17445','boat'],['14376','Foot']]){
  const r=archive.find(e=>e.id===id);assert.ok(r);
  const e=historicalYiEvidence(r,'deploy-preview');
  assert.equal(e.text,p.ii[key]);assert.equal(e.status,'attested');assert.ok(e.sourceDetail);
  assert.equal(historicalYiEvidence({...r,original_title:'unrelated'},'deploy-preview'),null);
  assert.equal(historicalYiEvidence({...r,decision:'quotation-held'},'deploy-preview'),null);
  assert.equal(historicalYiEvidence(r,'production'),null);
 }
 assert.deepEqual(p['yi-yunnan'],{});assert.deepEqual(scriptEnabledModes('production'),[]);
 const source=fs.readFileSync(path.join(__dirname,'../js/reader-language.js'),'utf8');
 assert.match(source,/function appendPartialDraft/);assert.match(source,/original.lang = "en"/);assert.match(source,/gloss.lang = "ii"/);
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-ui34-'));
 try{
  fs.writeFileSync(path.join(root,'index.html'),'<nav data-reader-navigation></nav><p data-reader-copy lang="en">No music selected yet.</p><p data-reader-copy lang="en">Painting and visual art</p>');
  const {summary}=scriptRouteInventory(root);assert.equal(summary.ii.matchedPageUnits,2);
  assert.equal(summary.ii.partialPageUnits,1);assert.equal(summary.ii.nonPartialMatchedPageUnits,1);
 }finally{fs.rmSync(root,{recursive:true,force:true})}
});

test('Script editions: batch 35 volume-specific source senses and card-index provenance',async()=>{
 const {volumeYiEvidence,renderVolumeYiGloss}=await import('../scripts/reader-yi-volume-glosses.mjs');
 const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-volume-glosses-batch35.json'),'utf8'));
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-interface-batch35.json'),'utf8'));
 const {scriptLocaleMetadata,scriptLocales,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const m=scriptLocaleMetadata(),p=scriptLocales();
 assert.equal(reg.entries.length,56);
 assert.equal(batch.entries.length,25);
 assert.equal(batch.entries.filter(e=>e.coverageKind==='partial').length,14);
 for(const e of batch.entries){
  assert.equal(p.ii[e.en],e.text);assert.equal(m.ii[e.en].status,'ai-draft');
  if(e.coverageKind==='partial')assert.ok(e.text.endsWith(' · '+e.en));
 }
 for(const cue of reg.entries){
  const e=volumeYiEvidence(cue.volume,cue,'deploy-preview');
  assert.equal(e.key,cue.key);assert.equal(e.text,p.ii[cue.key]);assert.equal(e.status,'attested');
  assert.equal(e.nativeReview,'pending');assert.match(e.source,/^https:\/\//);
  assert.equal(volumeYiEvidence(cue.volume,{...cue,en:'different'},'deploy-preview'),null);
  assert.equal(volumeYiEvidence(cue.volume,{...cue,zh:'不同义项'},'deploy-preview'),null);
  assert.equal(volumeYiEvidence(cue.volume,cue,'production'),null);
  assert.equal(renderVolumeYiGloss(cue.volume,cue,'production'),'');
 }
 assert.deepEqual(p['yi-yunnan'],{});assert.deepEqual(scriptEnabledModes('production'),[]);
 // Exercise actual volume renderers and both aggregate views under independent build contexts.
 const {spawnSync}=require('node:child_process');
 const program=`
 import assert from 'node:assert/strict';
 import {unifiedRows,historicalRows,renderVocabularyCardCatalog,renderUnifiedLanguageBook} from './scripts/reader-language-book-unified.mjs';
 import {renderLanguageBook1} from './scripts/reader-language-book-1.mjs';
 import {renderLanguageBook2} from './scripts/reader-language-book-2.mjs';
 import {renderLanguageBook3Vocabulary} from './scripts/reader-language-book-3-vocabulary.mjs';
 import {renderLanguageBook4} from './scripts/reader-language-book-4.mjs';
 const preview=process.env.CONTEXT==='deploy-preview';
 const n=html=>(html.match(/data-reader-volume-yi=/g)||[]).length;
 const volumes=[renderLanguageBook1('legacy-language-book-1.html'),renderLanguageBook2('legacy-language-book-2.html'),renderLanguageBook3Vocabulary(),renderLanguageBook4('legacy-language-book-4.html')];
 assert.deepEqual(volumes.map(n),preview?[71,24,25,47]:[0,0,0,0]);
 assert.equal(unifiedRows.filter(r=>r.volumeYiEvidence).length,preview?167:0);
 const book=renderUnifiedLanguageBook(),catalog=renderVocabularyCardCatalog();
 assert.equal(n(book),preview?167:0);assert.equal(n(catalog),preview?167:0);
 assert.ok(!catalog.includes('href="undefined"'));
 if(preview){assert.ok(historicalRows.filter(r=>r.historicalYiEvidence).length===219);assert.match(catalog,/对应义项/);assert.match(catalog,/词形来源/);}
 `;
 for(const context of ['deploy-preview','production']){
  const result=spawnSync(process.execPath,['--input-type=module','-e',program],{cwd:path.join(__dirname,'..'),env:{...process.env,CONTEXT:context},encoding:'utf8'});
  assert.equal(result.status,0,result.stderr||result.stdout);
 }
});

test('Script editions: batch 36 group senses and historical notice partial glosses',async()=>{
 const {volumeYiEvidence,renderVolumeYiGloss}=await import('../scripts/reader-yi-volume-glosses.mjs');
 const {scriptLocaleMetadata,scriptLocales}=await import('../scripts/reader-script-locales.mjs');
 const reg=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-volume-glosses-batch36.json'),'utf8'));
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-interface-batch36.json'),'utf8'));
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(reg.entries.length,111);
 for(const cue of reg.entries){
  const e=volumeYiEvidence(cue.volume,cue,'deploy-preview');
  assert.equal(e.groupSense,true);assert.equal(e.status,'attested');assert.equal(e.text,p.ii[cue.key]);assert.equal(e.nativeReview,'pending');
  assert.ok(cue.en.includes(cue.scopeEn));assert.ok(cue.zh.includes(cue.scopeZh));
  assert.match(renderVolumeYiGloss(cue.volume,cue,'deploy-preview'),/非整词翻译/);
  assert.equal(volumeYiEvidence(cue.volume,{...cue,en:cue.en+' changed'},'deploy-preview'),null);
  assert.equal(renderVolumeYiGloss(cue.volume,cue,'production'),'');
 }
 for(const e of batch.entries){
  assert.equal(p.ii[e.en],e.text);assert.equal(m.ii[e.en].status,'ai-draft');assert.equal(m.ii[e.en].nativeReview,'pending');assert.equal(m.ii[e.en].coverageKind,'partial');assert.ok(e.text.endsWith(' · '+e.en));
 }
 assert.deepEqual(p['yi-yunnan'],{});
});

test('Script editions: batch 37 core reader prose retains exact source and review boundaries',async()=>{
 const {scriptLocaleMetadata,scriptLocales,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const {scriptRouteInventory}=await import('../scripts/reader-script-coverage.mjs');
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-interface-batch37.json'),'utf8'));
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(batch.entries.length,52);assert.equal(batch.entries.filter(e=>e.coverageKind==='partial').length,49);
 assert.equal(new Set(batch.entries.map(e=>e.en)).size,52);
 for(const e of batch.entries){
  assert.equal(p.ii[e.en],e.text);
  assert.equal(m.ii[e.en].status,'ai-draft');assert.equal(m.ii[e.en].nativeReview,'pending');
  assert.equal(m.ii[e.en].contentKind,'body-draft');assert.match(e.sourceDetail,/Previously registered Liangshan terms/);
  if(e.coverageKind==='partial'){assert.ok(e.text.endsWith(' · '+e.en));assert.match(e.sourceDetail,/not a continuous translation/);}
 }
 assert.deepEqual(p['yi-yunnan'],{});assert.deepEqual(scriptEnabledModes('production'),[]);
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-ui37-'));
 try{
  fs.writeFileSync(path.join(root,'index.html'),'<nav data-reader-navigation></nav><p lang="en" data-script-source>Unilanguage builds rules, validated data and evaluation standards for cross-language semantic mapping.</p><p data-reader-copy lang="en">Cultural meaning</p>');
  const {summary}=scriptRouteInventory(root);
  assert.equal(summary.ii.matchedPageUnits,2);
  assert.equal(summary.ii.partialPageUnits,1);
  assert.equal(summary.ii.nonPartialMatchedPageUnits,1);
  assert.equal(summary.ii.bodyDraftPageUnits,2);
 }finally{fs.rmSync(root,{recursive:true,force:true})}
});

test('Script editions: batch 38 generated protocol leaves connect existing and new drafts without altering original articles',async()=>{
 const {markProtocolScriptLeaves}=await import('../scripts/reader-protocol-editions.mjs');
 const {scriptLocales,scriptLocaleMetadata,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-interface-batch38.json'),'utf8'));
 const p=scriptLocales(),m=scriptLocaleMetadata();
 assert.equal(batch.entries.length,44);assert.equal(batch.entries.filter(e=>e.coverageKind==='partial').length,41);
 for(const e of batch.entries){
  assert.equal(p.ii[e.en],e.text);assert.equal(m.ii[e.en].nativeReview,'pending');assert.equal(m.ii[e.en].status,'ai-draft');
  if(e.coverageKind==='partial')assert.ok(e.text.endsWith(' · '+e.en));
 }
 const source='<h3 id="meaning">Cultural meaning</h3><p>Unmatched original</p><p lang="zh-Hans">中文</p><p><a href="/book.html">Cultural meaning</a></p><p data-reader-original-copy>Cultural meaning</p>';
 const marked=markProtocolScriptLeaves(source,'deploy-preview');
 assert.match(marked,/<h3 id="meaning"><span data-reader-text><span lang="en">Cultural meaning<\/span><\/span><\/h3>/);
 assert.match(marked,/<a href="\/book.html"><span data-reader-text>/);
 assert.match(marked,/<p data-reader-original-copy>Cultural meaning<\/p>/);
 assert.match(marked,/<p>Unmatched original<\/p>/);
 assert.equal(markProtocolScriptLeaves(source,'production'),source);
 assert.deepEqual(p['yi-yunnan'],{});assert.deepEqual(scriptEnabledModes('production'),[]);
 const {spawnSync}=require('node:child_process');
 const program=`
 import assert from 'node:assert/strict';
 import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
 import {protocolEditions} from './scripts/reader-protocol-editions.mjs';
 import {scriptRouteInventory} from './scripts/reader-script-coverage.mjs';
 const batch=JSON.parse(fs.readFileSync('data/reader-yi-interface-batch37.json','utf8'));
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-b38-'));
 try{
  for(const [name,[body]] of Object.entries(protocolEditions)){
   const dest=path.join(root,name);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,'<nav data-reader-navigation></nav>'+body);
   assert.match(body,/<article lang="zh-Hans" data-reader-copy>/);
   if(process.env.CONTEXT==='production')assert.ok(!body.includes('data-reader-text'));
  }
  const inv=scriptRouteInventory(root), keys=new Set(inv.queue.map(u=>u.source));
  assert.equal(batch.entries.slice(29).filter(e=>keys.has(e.en)).length,process.env.CONTEXT==='deploy-preview'?19:0);
 }finally{fs.rmSync(root,{recursive:true,force:true})}
 `;
 for(const context of ['deploy-preview','production']){
  const r=spawnSync(process.execPath,['--input-type=module','-e',program],{cwd:path.join(__dirname,'..'),env:{...process.env,CONTEXT:context},encoding:'utf8'});
  assert.equal(r.status,0,r.stderr||r.stdout);
 }
});

test('Script editions: batch 39 dictionary and archive glosses plus paired research article integration',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const p=scriptLocales(),m=scriptLocaleMetadata();
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-interface-batch39.json'),'utf8'));
 assert.equal(batch.entries.length,67);assert.equal(batch.entries.filter(e=>e.coverageKind==='partial').length,59);
 for(const e of batch.entries){
  assert.equal(p.ii[e.en],e.text);assert.equal(m.ii[e.en].status,'ai-draft');assert.equal(m.ii[e.en].nativeReview,'pending');
  if(e.coverageKind==='partial') assert.ok(e.text.endsWith(' · '+e.en));
 }
 assert.deepEqual(p['yi-yunnan'],{});assert.deepEqual(scriptEnabledModes('production'),[]);
 const js=fs.readFileSync(path.join(__dirname,'../js/reader-language.js'),'utf8');assert.match(js,/Partial glosses accompany complete source text/);
 const {spawnSync}=require('node:child_process');
 const program=`
 import assert from 'node:assert/strict';
 import fs from 'node:fs';
 import {dataEdition,graphEdition} from './scripts/reader-public-index-editions.mjs';
 import {hypothesisLabEdition} from './scripts/reader-hypothesis-lab-edition.mjs';
 const preview=process.env.CONTEXT==='deploy-preview';
 const has=(body,source)=>body.includes('<span lang="en">'+source+'</span>');
 const source='hypothesis-lab.html';
 const fixture='<main><article><h2>Operating Principles</h2><a href="protocol.html"><strong>Protocol Book</strong>Defines rules and evidence structures.</a>'+['uni-vowel-direction-001','uni-sound-gkh-001','uni-sound-m-001','uni-sound-mn-001','uni-sound-v-001','workflow'].map(id=>'<section class="section" id="'+id+'"><p>Source intact</p></section>').join('')+'</article></main>';
 const hypothesis=hypothesisLabEdition(fs.existsSync(source)?fs.readFileSync(source,'utf8'):fixture);
 assert.equal(has(hypothesis,'Operating Principles'),preview);
 assert.equal(has(hypothesis,'Defines rules and evidence structures.'),preview);
 assert.equal(has(dataEdition,'Mapping and hypothesis'),preview);
 assert.equal(has(dataEdition,'Evidence and history'),preview);
 assert.match(hypothesis,/lang="zh-Hans" data-reader-copy/);
 assert.match(dataEdition,/lang="zh-Hans" data-reader-copy/);
 assert.equal(graphEdition.includes('data-reader-text'),preview);
 `;
 for(const context of ['deploy-preview','production']){
  const r=spawnSync(process.execPath,['--input-type=module','-e',program],{cwd:path.join(__dirname,'..'),env:{...process.env,CONTEXT:context},encoding:'utf8'});
  assert.equal(r.status,0,r.stderr||r.stdout);
 }
});

test('Script editions: batch 40 research pages retain English with partial Yi glosses and production lock',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-interface-batch40.json'),'utf8'));
 assert.equal(batch.entries.length,47);
 const p=scriptLocales(),m=scriptLocaleMetadata();
 for(const e of batch.entries){
  assert.equal(p.ii[e.en],e.text);assert.equal(m.ii[e.en].status,'ai-draft');
  assert.equal(m.ii[e.en].nativeReview,'pending');assert.equal(m.ii[e.en].coverageKind,'partial');
  assert.ok(e.text.endsWith(' · '+e.en));
 }
 assert.deepEqual(p['yi-yunnan'],{});assert.deepEqual(scriptEnabledModes('production'),[]);
 const {spawnSync}=require('node:child_process');
 const program=`
 import assert from 'node:assert/strict';
 import fs from 'node:fs';
 import {graphEdition} from './scripts/reader-public-index-editions.mjs';
 import {soundChapter} from './scripts/reader-sound-chapter.mjs';
 import {mappingFrameworkEdition} from './scripts/reader-mapping-framework-edition.mjs';
 import {evidenceEdition,templateEdition} from './scripts/reader-evidence-and-template-editions.mjs';
 const preview=process.env.CONTEXT==='deploy-preview';
 const source='protocol/protocol.mapping-framework.html';
 const real=fs.existsSync(source);
 const framework=mappingFrameworkEdition(real?fs.readFileSync(source,'utf8'):'<main><h2 id="framework">Framework Map<span lang="zh-Hans">框架图</span></h2></main>');
 const bodies=[graphEdition,soundChapter,framework,evidenceEdition];
 for(const body of bodies){
  assert.equal(body.includes('data-reader-text'),preview);
  assert.match(body,/lang="zh-Hans" data-reader-copy/);
 }
 assert.ok(!templateEdition.includes('data-reader-text'));
 const batch=JSON.parse(fs.readFileSync('./data/reader-yi-interface-batch40.json','utf8'));
 if(real && preview) for(const e of batch.entries) assert.ok(bodies.some(b=>b.includes('<span lang="en">'+e.en+'</span>')),e.en);
 assert.equal(framework.includes('data-reader-text><span lang="en">Framework Map</span>'),preview);
 `;
 for(const context of ['deploy-preview','production']){
  const r=spawnSync(process.execPath,['--input-type=module','-e',program],{cwd:path.join(__dirname,'..'),env:{...process.env,CONTEXT:context},encoding:'utf8'});
  assert.equal(r.status,0,r.stderr||r.stdout);
 }
});

test('Script editions: batch 41 preserves public experiment results and Language Book source overviews',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-interface-batch41.json'),'utf8'));
 assert.equal(batch.entries.length,50);
 const p=scriptLocales(),m=scriptLocaleMetadata();
 for(const e of batch.entries){
  assert.equal(p.ii[e.en],e.text);assert.equal(m.ii[e.en].status,'ai-draft');
  assert.equal(m.ii[e.en].nativeReview,'pending');assert.equal(m.ii[e.en].coverageKind,'partial');
  assert.ok(e.text.endsWith(' · '+e.en));
 }
 assert.deepEqual(p['yi-yunnan'],{});assert.deepEqual(scriptEnabledModes('production'),[]);
 const {spawnSync}=require('node:child_process');
 const program=`
 import assert from 'node:assert/strict';
 import fs from 'node:fs';
 import {humanExperimentEdition} from './scripts/reader-human-experiment-edition.mjs';
 import {waterExperimentEdition} from './scripts/reader-water-experiment-edition.mjs';
 import {resultRecord,releaseRecord} from './scripts/reader-experiment-results.mjs';
 import {renderReaderWord,readerWordEntries} from './scripts/reader-word-editions.mjs';
 const preview=process.env.CONTEXT==='deploy-preview';
 const source='experiments/001a-m-human.html';
 const real=fs.existsSync(source);
 const human=humanExperimentEdition(real?fs.readFileSync(source,'utf8'):'<main><h2>Research question</h2><p>Does initial M predict HUMAN meaning?</p></main>');
 const escape=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const entries=[...readerWordEntries.values()];
 const words=entries.flatMap(e=>[renderReaderWord(e,escape,true),renderReaderWord(e,escape,false)]);
 for(const body of [human,waterExperimentEdition,resultRecord,releaseRecord,...words]){
  assert.equal(body.includes('data-reader-text'),preview);
  assert.match(body,/lang="zh-Hans"/);
 }
 assert.match(resultRecord,/0\\.4185/);
 assert.match(resultRecord,/357\\/360/);
 assert.match(resultRecord,/inconclusive/i);
 assert.match(releaseRecord,/private blind-ID mapping/);
 assert.match(waterExperimentEdition,/Human double-blind validation remains outstanding/);
 assert.ok(!resultRecord.includes('data-script-partial'));
 if(real&&preview) for(const e of JSON.parse(fs.readFileSync('./data/reader-yi-interface-batch41.json','utf8')).entries)
  assert.ok([human,waterExperimentEdition,resultRecord,releaseRecord,...words].some(b=>b.includes('<span lang="en">'+escape(e.en)+'</span>')),e.en);
 `;
 for(const context of ['deploy-preview','production']){
  const r=spawnSync(process.execPath,['--input-type=module','-e',program],{cwd:path.join(__dirname,'..'),env:{...process.env,CONTEXT:context},encoding:'utf8'});
  assert.equal(r.status,0,r.stderr||r.stdout);
 }
});

test('Script editions: batch 42 marks only exact public research copy and preserves preregistration and result boundaries',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-interface-batch42.json'),'utf8'));
 assert.equal(batch.entries.length,55);
 const p=scriptLocales(),m=scriptLocaleMetadata();
 for(const e of batch.entries){
  assert.equal(p.ii[e.en],e.text);
  assert.equal(m.ii[e.en].status,'ai-draft');
  assert.equal(m.ii[e.en].nativeReview,'pending');
  assert.equal(m.ii[e.en].coverageKind,'partial');
  assert.ok(e.text.endsWith(' · '+e.en));
 }
 assert.deepEqual(p['yi-yunnan'],{});assert.deepEqual(scriptEnabledModes('production'),[]);
 const {spawnSync}=require('node:child_process');
 const program=`
 import assert from 'node:assert/strict';
 import fs from 'node:fs';
 import {humanPreregistrationEdition} from './scripts/reader-human-preregistration-edition.mjs';
 import {waterPreregistrationEdition} from './scripts/reader-water-preregistration-edition.mjs';
 import {aiAnnotationEdition} from './scripts/reader-ai-annotation-edition.mjs';
 import {blindPipelineEdition} from './scripts/reader-blind-pipeline-edition.mjs';
 import {implementationRecord} from './scripts/reader-experiment-implementation.mjs';
 const preview=process.env.CONTEXT==='deploy-preview';
 const human=humanPreregistrationEdition(fs.readFileSync('experiments/001a/preregistration.html','utf8'));
 const water=waterPreregistrationEdition(fs.readFileSync('experiments/002/preregistration.html','utf8'));
 const bodies=[human,water,aiAnnotationEdition,blindPipelineEdition,implementationRecord];
 for(const body of bodies){
  assert.equal(body.includes('data-reader-text'),preview);
  assert.match(body,/lang="zh-Hans"/);
 }
 assert.match(human,/reading-en-s31/);
 assert.match(water,/reading-en-s20/);
 assert.match(aiAnnotationEdition,/81\\.18%/);
 assert.match(aiAnnotationEdition,/human annotation is pending/i);
 assert.match(aiAnnotationEdition,/row-level mappings remain private/);
 assert.match(implementationRecord,/20260827002/);
 if(preview)for(const e of JSON.parse(fs.readFileSync('./data/reader-yi-interface-batch42.json','utf8')).entries)
  assert.ok(bodies.some(b=>b.includes('<span lang="en">'+e.en+'</span>')),e.en);
 `;
 for(const context of ['deploy-preview','production']){
  const r=spawnSync(process.execPath,['--input-type=module','-e',program],{cwd:path.join(__dirname,'..'),env:{...process.env,CONTEXT:context},encoding:'utf8'});
  assert.equal(r.status,0,r.stderr||r.stdout);
 }
});

test('Script editions: gap audit separately counts unmarked reader text and excludes archived and marked text',async()=>{
 const {unmarkedEnglishReaderFragments,scriptRouteInventory}=await import('../scripts/reader-script-coverage.mjs');
 const fixture='<main data-reader-navigation><article lang="en" data-reader-copy><h2>Language</h2><p>Missing <a href="source.html">source link</a> prose.</p><p>Missing</p><p><span data-reader-text><span lang="en">Covered text</span></span></p><p data-reader-en="Read">Marked attribute</p><details data-reader-fragment-source><p>Archived source</p></details><p lang="zh-Hans">Non-English edition</p><p class="formula">Not prose</p><p><code>CODE TEXT</code> Actual prose.</p></article><p>Outside reader</p></main>';
 assert.deepEqual(unmarkedEnglishReaderFragments(fixture),['Language','Missing','source link','prose.','Actual prose.']);
 const root=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'yi-gaps-'));
 try{
  fs.writeFileSync(path.join(root,'test.html'),fixture);
  const r=scriptRouteInventory(root);
  assert.equal(r.gapAudit.pagesWithUnmarkedEnglish,1);
  assert.equal(r.gapAudit.uniqueUnmarkedFragments,5);
  assert.equal(r.gapAudit.unmarkedPageFragments,5);
  assert.ok(r.gapAudit.unmarkedPageFragmentsWithYiSeed>=1);
  assert.equal(r.routes[0].unmarkedEnglishReaderFragments,5);
  assert.ok(!JSON.stringify(r.gapAudit).includes('Actual prose'));
  assert.ok(!r.queue.some(unit=>unit.source==='Actual prose.'));
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});

test('Script editions: batch 43 extends only independent Yunnan references and supports local search',async()=>{
 const {standardTableReferences,renderYunnanYi}=await import('../scripts/reader-yunnan-yi.mjs');
 const {scriptLocales,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-script-locales.json'),'utf8'));
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/yunnan-yi-reference-batch43.json'),'utf8'));
 assert.equal(batch.entries.length,52);
 assert.equal(standardTableReferences.length,87);
 assert.equal(new Set(standardTableReferences.map(r=>r.id)).size,87);
 assert.equal(catalog.locales['yi-yunnan'].entries.length,0);
 assert.deepEqual(scriptLocales()['yi-yunnan'],{});
 assert.deepEqual(scriptEnabledModes('production'),[]);
 for(const record of batch.entries){
  assert.equal(record.status,'reference-only');
  assert.equal(record.glyphEncoding,'pending');
  assert.equal(record.glyphVisualReview,'pending');
  assert.match(record.sourceDetail,/indexed text only/);
  assert.ok(!/[\uA000-\uA4CF\uE000-\uF8FF]/u.test(record.reading));
 }
 const page=renderYunnanYi((_en,zh)=>zh);
 assert.match(page,/字表参考记录：87 条；已核实数字字形：0/);
 assert.match(page,/按词义、国际音标读音或字表编号查询/);
 assert.match(page,/YN2020-0098/);
 assert.match(page,/js\/yunnan-yi-references\.js/);
 assert.equal((page.match(/<li data-yunnan-ref=/g)||[]).length,87);
 assert.doesNotMatch(page,/@font-face|[\uE000-\uF8FF]/u);
 const {matches}=require('../js/yunnan-yi-references.js');
 const example='YN2020-0098 me²¹ 山 mountain montagne';
 assert.ok(matches(example,'山'));
 assert.ok(matches(example,'ME21'));
 assert.ok(matches(example,'YN2020-0098 mountain'));
 assert.ok(matches(example,''));
 assert.ok(!matches(example,'water'));
 assert.ok(!matches(example,'me55'));
});

test('Script editions: batch 44 preserves separate provincial, historical and regional evidence',async()=>{
 const {evidence,validateYunnanEvidence,renderYunnanEvidence}=await import('../scripts/reader-yunnan-yi-evidence.mjs');
 const {standardTableReferences,renderYunnanYi}=await import('../scripts/reader-yunnan-yi.mjs');
 assert.equal(validateYunnanEvidence(evidence),true);
 assert.equal(standardTableReferences.length,87);
 assert.equal(evidence.historicalSources.length,7);
 assert.equal(evidence.regionalLexicalReferences.length,6);
 const page=renderYunnanYi((_en,zh)=>zh);
 assert.match(page,/2024 版逐字对应/);
 assert.match(page,/0 \/ 2536/);
 assert.match(page,/FRBNF31569352/);
 assert.match(page,/EAP081\/2/);
 assert.match(page,/ʐɒ⁵⁵le²¹/);
 assert.equal((page.match(/data-yunnan-historical-source=/g)||[]).length,7);
 assert.equal((page.match(/data-yunnan-regional-reference=/g)||[]).length,6);
 assert.equal((page.match(/<li data-yunnan-ref=/g)||[]).length,87);
 assert.doesNotMatch(page,/@font-face|[\uE000-\uF8FF]/u);
 assert.doesNotMatch(renderYunnanEvidence((_en,zh)=>zh,87),/87 \/ 2536/);
 const invalid=structuredClone(evidence);
 invalid.provincialRepertoire.webRedistribution='approved';
 assert.throws(()=>validateYunnanEvidence(invalid),/unsupported font assertion/);
 const wrong=structuredClone(evidence);
 wrong.regionalLexicalReferences[0].reading='ꀀ';
 assert.throws(()=>validateYunnanEvidence(wrong),/unsupported glyph/);
 const duplicate=structuredClone(evidence);
 duplicate.historicalSources.push(duplicate.historicalSources[0]);
 assert.throws(()=>validateYunnanEvidence(duplicate),/Invalid evidence identifier/);
});

test('Script editions: batch 45 core protocol reader drafts remain scoped to exact sources and overseas resources stay separate',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const {internationalYi,validateInternationalYi}=await import('../scripts/reader-yi-international.mjs');
 const {renderYiPreparation}=await import('../scripts/reader-yi-preparation.mjs');
 const p=scriptLocales(),m=scriptLocaleMetadata();
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-interface-batch45.json'),'utf8'));
 assert.equal(batch.entries.length,88);
 assert.equal(batch.entries.filter(e=>e.coverageKind==='partial').length,82);
 for(const e of batch.entries){
  assert.equal(p.ii[e.en],e.text);
  assert.equal(m.ii[e.en].nativeReview,'pending');
  assert.equal(m.ii[e.en].status,'ai-draft');
  if(e.coverageKind==='partial')assert.ok(e.text.endsWith(' · '+e.en));
 }
 assert.deepEqual(p['yi-yunnan'],{});
 assert.deepEqual(scriptEnabledModes('production'),[]);
 assert.equal(validateInternationalYi(internationalYi),true);
 assert.equal(internationalYi.entries.length,5);
 const html=renderYiPreparation((_en,zh)=>zh,String);
 assert.match(html,/翻译不意味着彝文参与每一项原有映射/);
 assert.match(html,/中国以外的彝文研究资料/);
 assert.equal((html.match(/data-yi-overseas-source=/g)||[]).length,5);
 assert.match(html,/不据此断言今天不存在/);
 const {spawnSync}=require('node:child_process');
 const program=`
 import assert from 'node:assert/strict';
 import fs from 'node:fs';
 import {protocolEditions} from './scripts/reader-protocol-editions.mjs';
 import {graphEdition,dataEdition} from './scripts/reader-public-index-editions.mjs';
 const html=[...Object.values(protocolEditions).map(x=>x[0]),graphEdition,dataEdition].join('');
 const preview=process.env.CONTEXT==='deploy-preview';
 const batch=JSON.parse(fs.readFileSync('./data/reader-yi-interface-batch45.json','utf8'));
 for(const e of batch.entries){
  if(preview)assert.ok(html.includes('<span lang="en">'+e.en+'</span>'),e.en);
  else assert.ok(!html.includes('<span lang="en">'+e.en+'</span>'),e.en);
 }
 assert.match(html,/sky ↔ 盖/);
 assert.match(html,/Historical cognacy is not established/);
 `;
 for(const context of ['deploy-preview','production']){
  const r=spawnSync(process.execPath,['--input-type=module','-e',program],{cwd:path.join(__dirname,'..'),env:{...process.env,CONTEXT:context},encoding:'utf8'});
  assert.equal(r.status,0,r.stderr||r.stdout);
 }
});

test('Script editions: batch 46 data and word readers preserve evidence; corpus references are not ingested',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const {renderYiPreparation}=await import('../scripts/reader-yi-preparation.mjs');
 const b=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-interface-batch46.json'),'utf8'));
 assert.equal(b.entries.length,71);
 assert.equal(b.entries.filter(e=>e.coverageKind==='partial').length,67);
 const p=scriptLocales(),m=scriptLocaleMetadata();
 for(const e of b.entries){assert.equal(p.ii[e.en],e.text);assert.equal(m.ii[e.en].nativeReview,'pending');if(e.coverageKind==='partial')assert.ok(e.text.endsWith(' · '+e.en))}
 assert.deepEqual(p['yi-yunnan'],{});assert.deepEqual(scriptEnabledModes('production'),[]);
 const html=renderYiPreparation((_en,zh)=>zh,String);
 assert.equal((html.match(/data-yi-translation-source=/g)||[]).length,11);
 assert.match(html,/测试集不用于译文训练/);
 const {spawnSync}=require('node:child_process');
 const code=`
 import fs from 'node:fs';
 import assert from 'node:assert/strict';
 import {dataEdition} from './scripts/reader-public-index-editions.mjs';
 import {readerWordEntries,renderReaderWord} from './scripts/reader-word-editions.mjs';
 const escape=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const all=dataEdition+[...readerWordEntries.values()].map(x=>renderReaderWord(x,escape,false)).join('');
 for(const r of JSON.parse(fs.readFileSync('data/reader-yi-interface-batch46.json')).entries)if(process.env.CONTEXT==='deploy-preview')assert.ok(all.includes('<span lang="en">'+escape(r.en)+'</span>'),r.en);
 assert.match(all,/19 Pending, 0 Reviewed/);
 assert.match(all,/light ↔ 籁 remains Candidate/);
 `;
 for(const context of ['deploy-preview','production']){const r=spawnSync(process.execPath,['--input-type=module','-e',code],{cwd:path.join(__dirname,'..'),env:{...process.env,CONTEXT:context},encoding:'utf8'});assert.equal(r.status,0,r.stderr||r.stdout)}
});


test('Script editions: batch 47 reader controls and supplementary learning resources remain provisional',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const {renderYiPreparation}=await import('../scripts/reader-yi-preparation.mjs');
 const {yiTranslationResearch}=await import('../scripts/reader-yi-translation-research.mjs');
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-interface-batch47.json'),'utf8'));
 assert.equal(batch.entries.length,21);
 assert.equal(batch.entries.filter(e=>e.coverageKind==='partial').length,6);
 const p=scriptLocales(),m=scriptLocaleMetadata();
 for(const e of batch.entries){assert.equal(p.ii[e.en],e.text);assert.equal(m.ii[e.en].nativeReview,'pending');assert.equal(m.ii[e.en].status,'ai-draft');if(e.coverageKind==='partial')assert.ok(e.text.endsWith(' · '+e.en));}
 assert.deepEqual(p['yi-yunnan'],{});assert.deepEqual(scriptEnabledModes('production'),[]);
 assert.equal(yiTranslationResearch.entries.length,11);
 assert.ok(yiTranslationResearch.entries.every(e=>e.usage==='research-reference-only'));
 const html=renderYiPreparation((en,zh,fr)=>en,String);
 assert.match(html,/600 Phrases in the Liangshan Yi Dialect/);
 const files=['reader-yi-preparation.mjs','reader-yi-translation-research.mjs','reader-yi-international.mjs','reader-yunnan-yi.mjs','reader-protocol-editions.mjs'];
 const source=files.map(f=>fs.readFileSync(path.join(__dirname,'../scripts',f),'utf8')).join('\n');
 for(const e of batch.entries) assert.ok(source.includes('"'+e.en+'"'),e.en);
});


test('Script editions: batch 48 sound chapter retains source and shows separate coverage worklist',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptEnabledModes}=await import('../scripts/reader-script-locales.mjs');
 const {soundChapter}=await import('../scripts/reader-sound-chapter.mjs');
 const {writeScriptRouteInventory}=await import('../scripts/reader-script-coverage.mjs');
 const b=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-interface-batch48.json'),'utf8'));
 assert.equal(b.entries.length,16);
 const p=scriptLocales(),m=scriptLocaleMetadata();
 for(const e of b.entries){assert.equal(p.ii[e.en],e.text);assert.equal(m.ii[e.en].nativeReview,'pending');assert.ok(soundChapter.includes(e.en));if(e.coverageKind==='partial')assert.ok(e.text.endsWith(' · '+e.en));}
 assert.deepEqual(p['yi-yunnan'],{});assert.deepEqual(scriptEnabledModes('production'),[]);
 const root=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'yi-worklist-'));
 try{
  fs.mkdirSync(path.join(root,'data'));
  fs.writeFileSync(path.join(root,'index.html'),'<main data-reader-navigation><span data-reader-en="Sound Protocol">Sound Protocol</span><span data-reader-en="Memory">Memory</span><span data-reader-en="Untranslated sentence">Untranslated sentence</span></main>');
  fs.writeFileSync(path.join(root,'yi-preparation.html'),'<main data-reader-navigation><!-- yi reader coverage summary --></main>');
  writeScriptRouteInventory(root);
  const report=JSON.parse(fs.readFileSync(path.join(root,'data/reader-script-coverage-preview.json'),'utf8'));
  const h=fs.readFileSync(path.join(root,'yi-preparation.html'),'utf8');
  assert.equal(report.summary.ii.nonPartialMatchedPageUnits,1);assert.equal(report.summary.ii.partialPageUnits,1);assert.equal(report.summary.ii.pendingPageUnits,1);
  assert.match(h,/index\.html\?ui=ii/);assert.match(h,/Non-partial/);assert.match(h,/不等于全文/);assert.doesNotMatch(h,/<!-- yi reader coverage summary -->/);
  assert.match(h,/<td>3<\/td><td>1<\/td><td>1<\/td><td>1<\/td><td>0<\/td>/);
 } finally{fs.rmSync(root,{recursive:true,force:true});}
});


test('Script editions: batch 49 aligns exact bilingual body units and excludes source archives, conflicts and already complete drafts',async()=>{
 const {collectYiBodyPairs,buildYiBodyQueue,selectYiBodyBatch}=await import('../scripts/reader-yi-body-queue.mjs');
 const {scriptLocales,scriptLocaleMetadata}=await import('../scripts/reader-script-locales.mjs');
 const {unifiedRows}=await import('../scripts/reader-language-book-unified.mjs');
 const {markProtocolScriptLeaves}=await import('../scripts/reader-protocol-editions.mjs');
 const {createHash}=require('node:crypto');
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-interface-batch49.json'),'utf8'));
 assert.equal(batch.entries.length,11);
 for(const e of batch.entries){assert.ok(unifiedRows.some(r=>r.summaryEn===e.en));assert.equal(scriptLocales().ii[e.en],e.text);assert.equal(scriptLocaleMetadata().ii[e.en].nativeReview,'pending');}
 const wrapped=(en,zh)=>'<p><span data-reader-text><span lang="en">'+en+'</span><span class="reader-separator"> · </span><span lang="zh-Hans">'+zh+'</span></span></p>';
 const long='This is a complete English source sentence for the public reader.';
 const html=wrapped(long,'这是公开阅读正文。')+wrapped('Short meaning','简短词义')+wrapped('Different meaning','一个含义')+wrapped('Different meaning','另一个含义')+'<section data-reader-original-copy>'+wrapped('Archived source','不翻译')+'</section><details data-reader-fragment-source>'+wrapped('Hidden source','保留')+'</details>';
 const pairs=collectYiBodyPairs(html,'index.html');assert.equal(pairs.length,4);assert.deepEqual(collectYiBodyPairs(html,'archive/example.html'),[]);
 const units=[long,'Short meaning','Different meaning'].map(source=>({source,pages:['index.html'],priority:1,locales:{ii:source==='Short meaning'?'seed-available':'pending'},provenance:{ii:source==='Short meaning'?{coverageKind:'partial'}:{}}}));
 const q=buildYiBodyQueue(pairs,units);assert.equal(q.units.length,2);assert.equal(q.ambiguousSourcesExcluded,1);assert.equal(q.units[0].kind,'prose-candidate');assert.equal(q.units[1].state,'refine-partial');assert.equal(selectYiBodyBatch(q,1).units.length,1);
 assert.throws(()=>selectYiBodyBatch({...q,units:[{...q.units[0],zh:'错误'}]},1),/Invalid Yi body source/);
 assert.match(markProtocolScriptLeaves('<li>Document established phonetic and historical facts separately.</li>','deploy-preview'),/data-reader-text/);
 assert.doesNotMatch(markProtocolScriptLeaves('<li>Document established phonetic and historical facts separately.</li>','production'),/data-reader-text/);
});

test('Script editions: batch 50 preview-only sentence drafts preserve exact bilingual originals and previous partial entries',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptReadingCatalog,applyYiSentenceDrafts,integrateScriptLocales}=await import('../scripts/reader-script-locales.mjs');
 const {graphEdition}=await import('../scripts/reader-public-index-editions.mjs');
 const {renderYiPreparation}=await import('../scripts/reader-yi-preparation.mjs');
 const {scriptRouteInventory,renderYiReaderCoverage}=await import('../scripts/reader-script-coverage.mjs');
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-sentence-drafts-batch50.json'),'utf8'));
 const base=scriptLocales(),m=scriptLocaleMetadata(),reading=scriptReadingCatalog(),prod=scriptReadingCatalog('production');
 const prep=renderYiPreparation((en,zh,fr)=>en+' | '+zh+' | '+fr,String);
 const home=fs.readFileSync(path.join(__dirname,'../scripts/integrate-site-interface.mjs'),'utf8');
 assert.equal(batch.entries.length,11);
 assert.deepEqual(prod.phrases,base);
 assert.deepEqual(reading.phrases['yi-yunnan'],{});
 assert.deepEqual(reading.phrases.bo,base.bo);
 assert.equal(Object.keys(reading.phrases.ii).length,Object.keys(base.ii).length+5);
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'unilanguage-sentence-preview-'));
 try{
  for(const e of batch.entries){
   const source=e.page==='graph.html'?graphEdition:e.page==='index.html'?home:prep;
   assert.ok(source.includes(e.en),e.en);
   assert.ok(source.includes(e.zh),e.zh);
   assert.equal(base.ii[e.en]??null,e.previous);
   if(e.previous!==null)assert.equal(m.ii[e.en].coverageKind,'partial');
   assert.equal(reading.phrases.ii[e.en],e.draft+' · '+e.en);
   assert.equal(reading.metadata.ii[e.en].sentenceDraft,true);
   assert.equal(reading.metadata.ii[e.en].coverageKind,'partial');
   assert.equal(reading.metadata.ii[e.en].nativeReview,'pending');
  }
  for(const page of ['index.html','graph.html','yi-preparation.html']){
   const html='<nav data-reader-navigation></nav>'+batch.entries.filter(e=>e.page===page).map(e=>'<p><span data-reader-text><span lang="en">'+e.en+'</span><span class="reader-separator"> · </span><span lang="zh-Hans">'+e.zh+'</span></span></p>').join('');
   fs.writeFileSync(path.join(root,page),html);
  }
  const report=scriptRouteInventory(root);
  assert.equal(report.summary.ii.sentenceDraftUniqueUnits,11);
  assert.equal(report.summary.ii.partialPageUnits,11);
  assert.equal(report.summary.ii.nonPartialMatchedPageUnits,0);
  assert.match(renderYiReaderCoverage(report),/simplified sentence drafts: <strong>11</);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
 const altered=structuredClone(batch);altered.entries[0].zh+='变化';
 assert.throws(()=>applyYiSentenceDrafts(scriptLocales(),scriptLocaleMetadata(),altered),/Invalid or stale/);
 const stale=structuredClone(batch);stale.entries[0].previous=null;
 assert.throws(()=>applyYiSentenceDrafts(scriptLocales(),scriptLocaleMetadata(),stale),/Invalid or stale/);
 const source=fs.readFileSync(path.join(__dirname,'../js/reader-language.js'),'utf8');
 const preview=integrateScriptLocales(source,'deploy-preview');
 assert.ok(preview.includes(batch.entries[0].draft));
 assert.ok(!integrateScriptLocales(source,'production').includes(batch.entries[0].draft));
});

test('Script editions: batch 51 extends source-bound sentences, retains original evidence, and schedules new prose ahead of sentence refinements',async()=>{
 const {scriptLocales,scriptLocaleMetadata,scriptReadingCatalog,integrateScriptLocales}=await import('../scripts/reader-script-locales.mjs');
 const {collectYiBodyPairs,buildYiBodyQueue,selectYiBodyBatch}=await import('../scripts/reader-yi-body-queue.mjs');
 const {protocolEditions}=await import('../scripts/reader-protocol-editions.mjs');
 const {soundChapter}=await import('../scripts/reader-sound-chapter.mjs');
 const {renderYiPreparation}=await import('../scripts/reader-yi-preparation.mjs');
 const batch=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/reader-yi-sentence-drafts-batch51.json'),'utf8'));
 const base=scriptLocales(),reading=scriptReadingCatalog(),prod=scriptReadingCatalog('production');
 const prep=renderYiPreparation((en,zh)=>en+' | '+zh,String);
 const pages={'protocol/protocol.space.html':protocolEditions['protocol/protocol.space.html'][0],'protocol/protocol.sound.html':soundChapter,'yi-preparation.html':prep};
 assert.equal(batch.entries.length,22);
 assert.equal(batch.entries.filter(e=>e.previous===null).length,3);
 for(const e of batch.entries){
  assert.ok(pages[e.page].includes(e.en),e.en);assert.ok(pages[e.page].includes(e.zh),e.zh);
  assert.equal(base.ii[e.en]??null,e.previous);
  assert.equal(reading.phrases.ii[e.en],e.draft+' · '+e.en);
  assert.equal(reading.metadata.ii[e.en].sentenceDraft,true);
  assert.equal(reading.metadata.ii[e.en].coverageKind,'partial');
  assert.equal(reading.metadata.ii[e.en].nativeReview,'pending');
 }
 assert.deepEqual(prod.phrases,base);
 assert.deepEqual(reading.phrases['yi-yunnan'],{});
 assert.deepEqual(reading.phrases.bo,base.bo);
 const pair=(en,zh,extra='')=>'<article lang="en" data-reader-copy><section><p><span data-reader-text><span lang="en">'+en+'</span></span></p></section></article><article lang="zh-Hans" data-reader-copy><section><p>'+zh+'</p>'+extra+'</section></article>';
 const a='A long exact source sentence already has a simplified reading draft.',b='A different exact source sentence with no draft needs work now.';
 const p1=pair(a,'已有简译的长句。'),p2=pair(b,'未翻译的长句。');
 const pairs=[...collectYiBodyPairs(p1,'graph.html'),...collectYiBodyPairs(p2,'graph.html')];
 assert.equal(pairs.length,2);
 assert.deepEqual(collectYiBodyPairs(pair(a,'已有简译。','<p>额外段落</p>'),'graph.html'),[]);
 assert.deepEqual(collectYiBodyPairs(p1,'words/sky.html'),[]);
 const units=[{source:a,pages:['graph.html'],priority:1,locales:{ii:'seed-available'},provenance:{ii:{coverageKind:'partial',sentenceDraft:true}}},{source:b,pages:['graph.html'],priority:1,locales:{ii:'pending'},provenance:{ii:{}}}];
 const q=buildYiBodyQueue(pairs,units);
 assert.equal(q.units[0].source,b);assert.equal(q.units[1].state,'refine-sentence');assert.equal(selectYiBodyBatch(q,2).units.length,2);
 const source=fs.readFileSync(path.join(__dirname,'../js/reader-language.js'),'utf8');
 assert.ok(integrateScriptLocales(source,'deploy-preview').includes('ꂷꉐꐛ。'));
 assert.ok(!integrateScriptLocales(source,'production').includes('ꂷꉐꐛ。'));
});

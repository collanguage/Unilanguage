const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const lab=require("../js/research-workbench.js");
test("sets retain unique normalized ordered members without guessing character boundaries",()=>{
 assert.deepEqual(lab.parseSet("apply, appliquer；apply\n éclat, e\u0301clat "),["apply","appliquer","éclat"]);
 assert.deepEqual(lab.parseSet("根、干\n立方体"),["根","干","立方体"]);
 assert.throws(()=>lab.parseSet(Array.from({length:13},(_,i)=>"t"+i).join(",")),/limit/);
 assert.throws(()=>lab.parseSet("a".repeat(81)),/limit/);
});
test("candidate links are independent; editing a pair preserves others; removed endpoints prune only their links",()=>{
 let l=lab.setLink([],"apply","赖","sound","candidate only");
 l=lab.setLink(l,"apply","来","contrast","different sense");
 l=lab.setLink(l,"apply","赖","meaning","new reason");
 assert.equal(l.length,2);assert.equal(l.find(x=>x.right==="赖").type,"meaning");
 assert.equal(l.find(x=>x.right==="来").type,"contrast");
 assert.equal(lab.keepLinks(l,["apply"],["赖"]).length,1);
 assert.throws(()=>lab.setLink(l,"apply","赖","verified","fake"),/link/);
 assert.throws(()=>lab.setLink(l,"apply","赖","sound"," "),/link/);
});
test("presets keep explicit editorial attribution, language information and immutable source note provenance",()=>{
 assert.equal(lab.SETS.length,12);
 for(const s of lab.SETS){
   const text=fs.readFileSync(path.join(__dirname,"../data/language-book-"+s.v+"-notes.tsv"),"utf8");
   const row=text.split(/\r?\n/).find(l=>l.startsWith(s.k+"|")).split("|");
   assert.equal(s.source,row[4]);assert.equal(s.analysisZh,row[6]);
   assert.ok(s.left.length<=12&&s.right.length<=12);
   for(const a of s.left)assert.ok(s.memberLanguages[a]);
   for(const l of s.links){assert.ok(s.left.includes(l.left));assert.ok(s.right.includes(l.right));assert.equal(l.origin,"editor-example");assert.ok(Object.hasOwn(lab.TYPES,l.type));}
 }
 assert.ok(lab.SETS.some(s=>s.links.some(l=>l.type==="contrast")));
});
test("coinage protects conventional gloss, author reference and reader draft status",()=>{
 const e=lab.COINS[0]; const data={lang:e.lang,word:e.word,gloss:e.gloss,candidate:e.candidate,meaning:"test rationale"};
 const c=lab.makeCoin(data,e);assert.equal(c.gloss,e.gloss);assert.equal(c.candidate,"好表格");
 assert.equal(c.evidence,"unverified");assert.equal(c.origin,"reader-draft");
 assert.equal(c.reference.quote,e.quote);
 const edited=lab.makeCoin({...data,candidate:"新表达"},e);assert.equal(edited.reference.candidate,e.candidate);
 assert.equal(edited.candidate,"新表达");assert.equal(lab.makeCoin(data,null).reference,null);
 assert.throws(()=>lab.makeCoin({...data,candidate:"abc"},e),/required/);
 assert.throws(()=>lab.makeCoin({...data,meaning:""},e),/reason/);
 assert.throws(()=>lab.makeCoin({...data,gloss:""},e),/required/);
 assert.equal(lab.exportRecord("coinage",{cards:[c]}).publication_status,"unpublished");
});
test("research tools are linked in author index; input and download are local-only",async()=>{
 const {integrateSiteInterface}=await import("../scripts/integrate-site-interface.mjs");
 const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
 const out=integrateSiteInterface("research-workbench.html",read("research-workbench.html"));
 for(const id of ["sets","coinage","matrix","link-type","coin-form","export-set","export-coins"])assert.match(out,new RegExp('id="'+id+'"'));
 assert.match(out,/data-reader-navigation/);assert.match(out,/js\/research-workbench.js/);
 assert.match(read("author-ideas.html"),/research-workbench\.html#sets/);
 assert.match(read("author-ideas.html"),/research-workbench\.html#coinage/);
 assert.match(read("sitemap.xml"),/research-workbench\.html/);
 assert.doesNotMatch(read("js/research-workbench.js"),/\b(fetch|XMLHttpRequest|localStorage|sessionStorage|sendBeacon)\s*\(/);
});

test("catalog is generated from public sources without inventing links",async()=>{
 const {researchCatalog,catalogCounts,catalogScript,splitCues}=await import("../scripts/research-catalog.mjs");
 assert.deepEqual([catalogCounts[1],catalogCounts[2],catalogCounts[3],catalogCounts[4]],[241,143,154,349]);
 assert.ok(catalogCounts[0]>0&&catalogCounts[0]<2573);
 assert.equal(new Set(researchCatalog.map(x=>x.id)).size,researchCatalog.length);
 const row=researchCatalog.find(x=>x.id==="lb2-aboutissement");
 assert.ok(row.left.includes("boutis")&&row.right.includes("被子"));assert.match(row.source,/boutis被子/);
 const selected=lab.selectedSource(row,["boutis"],["被子"]);assert.deepEqual(selected.links,[]);assert.equal(selected.source,row.source);
 assert.throws(()=>lab.selectedSource(row,["unrelated"],["被子"]));
 assert.ok(lab.catalogSearch(researchCatalog,"被子","2").includes(row));
 assert.equal(lab.catalogSearch(researchCatalog,"","records").length,887);
 assert.ok(lab.catalogSearch(researchCatalog,"被子","records").includes(row));
 assert.deepEqual(splitCues("apply; 赖 lai; A / B; 汉字群"),{left:["apply","A","B"],right:["赖","汉字群"]});
 assert.ok(!researchCatalog.some(x=>x.id==="archive-36353"));
 assert.ok(catalogScript().startsWith("window.UnilanguageResearchCatalog="));
});
test("cube has three independent axes, eight exact vertices and separate multi-tag Bagua classification",()=>{
 const r=lab.propertyDraft("left","flow",["0","1","0"],["坎","巽","坎"],"流动联想");
 assert.deepEqual(r.tags,["坎","巽"]);assert.equal(lab.vertexFor(r.axes),"010");
 assert.equal(lab.vertexFor(["0","","1"]),null);assert.equal(lab.BAGUA.length,8);
 assert.throws(()=>lab.propertyDraft("left","flow",["","",""],[],"no class"));
 assert.throws(()=>lab.propertyDraft("left","flow",["0","1","0"],["假"],"bad tag"));
 assert.throws(()=>lab.propertyDraft("left","flow",["0","1","0"],[],""));
 assert.deepEqual(lab.keepProperties([r],["flow"],[]),[r]);assert.deepEqual(lab.keepProperties([r],[],["flow"]),[]);
 const c=lab.makeCoin({lang:"fr",word:"boutis",gloss:"绗缝",candidate:"被子",meaning:"reader selection"},{word:"boutis",candidate:"被子",source:"Book 2",sourceKind:"reader-selected-source-cue",quote:"boutis被子"});
 assert.match(c.reference.distinction,/not an author proposal/);
});

test("curated source references remain separate from evaluated links and match public excerpts",async()=>{
 const {researchCatalog}=await import("../scripts/research-catalog.mjs");
 assert.equal(researchCatalog.reduce((sum,r)=>sum+(r.authorPairs?.length||0),0),30);
 for(const row of researchCatalog)for(const pair of row.authorPairs||[]){
  assert.ok(row.source.includes(pair.quote));
  assert.ok(row.left.includes(pair.left)&&row.right.includes(pair.right));
  assert.equal(pair.status,"unreviewed");
  assert.equal(pair.origin,row.sourceKind==="original-excerpt"?"author-source-reference":"editorial-source-reference");
  const selected=lab.selectedSource(row,[pair.left],[pair.right]);
  assert.deepEqual(selected.links,[]);
  assert.ok(selected.authorPairs.includes(pair));
 }
 const r=researchCatalog.find(r=>r.id==="lb3-author-077");
 assert.equal(r.propertyReferences[0].tag,"乾");
 assert.equal(r.propertyReferences[0].member,"father");
 assert.equal(r.propertyReferences[0].status,"unreviewed");
 assert.equal(researchCatalog.reduce((sum,r)=>sum+(r.propertyReferences?.length||0),0),3);
 const row=researchCatalog.find(r=>r.id==="lb2-aboutissement");
 assert.equal(lab.sourcePairs(row,["aboutissement"],["被子"]).length,0);
 assert.equal(lab.sourcePairs(row,["boutis"],["被子"])[0].origin,"editorial-source-reference");
});

test("remaining 655 records have a coverage ledger and source-anchored lexical cues only",async()=>{
 const {archivePages}=await import("../scripts/reader-legacy-archive.mjs");
 const {archiveLexicalCues,archiveRecoveredCues,archiveRecoveryRows,renderArchiveMapping}=await import("../scripts/reader-author-mapping.mjs");
 const {researchCatalog,catalogCounts}=await import("../scripts/research-catalog.mjs");
 const entries=archivePages.flatMap(p=>p.entries);
 const missing=entries.filter(e=>!archiveLexicalCues(e).length);
 assert.equal(entries.length,2573);assert.equal(missing.length,655);
 assert.equal(archiveRecoveryRows.length,409);
 assert.ok(archiveRecoveryRows.every(r=>r.status==="recovered"&&missing.some(e=>e.id===r.id)));
 assert.equal(archiveRecoveryRows.reduce((n,r)=>n+r.cues.length,0),453);
 assert.equal(archiveRecoveryRows.reduce((n,r)=>n+new Set(r.cues.map(c=>c.right)).size,0),444);
 assert.equal(catalogCounts[0],2327);assert.equal(researchCatalog.length,3214);
 for(const e of missing){
  const ledger=archiveRecoveryRows.find(r=>r.id===e.id), cues=archiveRecoveredCues(e), row=researchCatalog.find(r=>r.id==="archive-"+e.id);
  assert.equal(Boolean(row),ledger?.status==="recovered");
  if(!row){assert.equal(cues.length,0);continue;}
  assert.equal(row.sourceKind,"archive-recovered-cue");assert.equal(row.status,"unreviewed-source-cues");
  for(const c of cues){assert.ok(row.source.includes(c.quote));assert.ok(row.right.includes(c.right));assert.ok((c.location==="title"?e.original_title:e.original_text).includes(c.quote));}
  assert.equal(row.authorPairs,undefined);assert.deepEqual(lab.selectedSource(row,row.left,row.right.slice(0,12)).links,[]);
 }
 const sky=entries.find(e=>e.id==="826");assert.match(renderArchiveMapping(sky),/盖gai/);
 assert.equal(researchCatalog.find(r=>r.id==="archive-4337").right[0],"甭");
 assert.ok(!researchCatalog.some(r=>r.id==="archive-11186"));
 for(const [id,word] of [["12281","果"],["15917","迈"],["8848","掌"],["36395","比"],["36397","比"]]){
  const row=researchCatalog.find(r=>r.id==="archive-"+id);assert.ok(row.right.includes(word));
 }
 assert.equal(missing.filter(e=>!archiveRecoveredCues(e).length).length,246);
});

test("unified search indexes displayed lexical fields, never whole archive bodies",async()=>{
 const {historicalRows,mergedStats}=await import("../scripts/reader-language-book-unified.mjs");
 const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 assert.equal(historicalRows.length,2573);
 assert.equal(mergedStats.headwords,3177);assert.equal(mergedStats.sources,3664);
 for(const row of historicalRows)assert.equal(row.search,esc([row.head,row.summary,row.proposal].join(" ").normalize("NFKC").toLocaleLowerCase()));
 assert.match(historicalRows.find(r=>r.id==="legacy-entry-826").search,/盖gai/);
});

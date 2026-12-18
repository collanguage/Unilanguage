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
test("research tools are linked in both author index and mapper; input and download are local-only",async()=>{
 const {integrateSiteInterface}=await import("../scripts/integrate-site-interface.mjs");
 const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
 const out=integrateSiteInterface("research-workbench.html",read("research-workbench.html"));
 for(const id of ["sets","coinage","matrix","link-type","coin-form","export-set","export-coins"])assert.match(out,new RegExp('id="'+id+'"'));
 assert.match(out,/data-reader-navigation/);assert.match(out,/js\/research-workbench.js/);
 assert.match(read("author-ideas.html"),/research-workbench\.html#sets/);
 assert.match(read("author-ideas.html"),/research-workbench\.html#coinage/);
 assert.match(read("semantic-mapper.html"),/research-workbench\.html#sets/);
 assert.match(read("sitemap.xml"),/research-workbench\.html/);
 assert.doesNotMatch(read("js/research-workbench.js"),/\b(fetch|XMLHttpRequest|localStorage|sessionStorage|sendBeacon)\s*\(/);
});

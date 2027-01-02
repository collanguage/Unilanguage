// Exact bilingual body units, produced from public generated reader HTML.
// No model, network, private sources, or original archives are accessed.
import { createHash } from "node:crypto";
const hash = text => createHash("sha256").update(text).digest("hex");
const decode = text => text.replace(/&(?:amp|quot|apos|lt|gt|nbsp|#\d+|#x[\da-f]+);/gi,e=>{
 const named={"&amp;":"&","&quot;":'"',"&apos;":"'","&lt;":"<","&gt;":">","&nbsp;":" "};
 if(Object.hasOwn(named,e))return named[e];
 const hex=/^&#x/i.test(e),n=Number.parseInt(e.slice(hex?3:2,-1),hex?16:10);
 return Number.isInteger(n)&&n>=0&&n<=0x10ffff?String.fromCodePoint(n):e;
}).trim().replace(/\s+/g," ");
const safeRoute = page => /^(?:index|book|dictionary|semantic-mapper|space-language|protocol|translation-protocol|graph|hypothesis-lab|yi-preparation|legacy-language-book(?:-[1-4])?|language-book-[124]-analysis|legacy-language-book-3-vocabulary)\.html$/.test(page) || /^(?:protocol|words|translation)\/[a-zA-Z0-9_.-]+\.html$/.test(page);
// Only paired plain paragraph spans or adjacent same-level plain reader paragraphs.
// Drop entire original-copy regions and details containing archived source; no guessing alignment.
export function collectYiBodyPairs(html,page) {
 if(!safeRoute(page))return [];
 const pairs=[];
 const blocked=/<(?:script|style|pre|code|details|template)\b[^>]*>[\s\S]*?<\/(?:script|style|pre|code|details|template)>/gi;
 const clean=html.replace(blocked,"");
 // Use a lightweight stack to reject all descendants of original-copy regions.
 const stack=[];let filtered="";
 for(const [token] of clean.matchAll(/<\/?[a-z][\w:-]*(?:[^<>"']|"[^"]*"|'[^']*')*>|[^<]+|</gi)){
   const t=/^<(\/)?([a-z][\w:-]*)([^]*)>$/i.exec(token);
   if(t){
     const [,close,name,attrs]=t,tag=name.toLowerCase();
     if(close){const i=stack.findLastIndex(r=>r.tag===tag);if(i>=0){if(!stack.at(-1)?.blocked)filtered+=token;stack.length=i;}continue;}
     const denied=Boolean(stack.at(-1)?.blocked||/\bdata-reader-(?:original-copy|fragment-source)\b/.test(attrs));
     if(!denied)filtered+=token;
     if(!/^(?:area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/.test(tag)&&!attrs.endsWith("/"))stack.push({tag,blocked:denied});
   }else if(!stack.at(-1)?.blocked)filtered+=token;
 }
 const add=(a,b)=>{
   const en=decode(a),zh=decode(b);
   if(!/[A-Za-z]{2,}/.test(en)||!/\p{Script=Han}/u.test(zh)||en===zh||en.length>3000||zh.length>3000)return;
   pairs.push({id:hash(en+"\u0000"+zh),source:en,zh,page,kind:en.length>=45&&/[.!?]$/.test(en)?"prose-candidate":"short-body"});
 };
 const inline=/<p(?:\s[^<>]*)?>\s*<span\b[^>]*\bdata-reader-text(?=[\s>])[^>]*>\s*<span lang="en">([^<>]+)<\/span>\s*<span class="reader-separator"[^>]*>[^<>]*<\/span>\s*<span lang="zh-Hans">([^<>]+)<\/span>(?:\s*<span lang="fr"[^>]*>[^<>]*<\/span>)?\s*<\/span>\s*<\/p>/g;
 for(const m of filtered.matchAll(inline))add(m[1],m[2]);
 const adj=/<p lang="en" data-reader-copy>([^<>]+)<\/p>\s*<p lang="zh-Hans" data-reader-copy>([^<>]+)<\/p>/g;
 for(const m of filtered.matchAll(adj))add(m[1],m[2]);
 // The following generated bilingual article editions are emitted from a
 // common template. For these only, structurally identical trees permit
 // direct paragraph/list/table-leaf pairing. No positional alignment of
 // archival, mixed, or structurally divergent pages.
 if(["graph.html","protocol/protocol.sound.html","protocol/protocol.space.html"].includes(page)){
   const articles=[...filtered.matchAll(/<article lang="(en|zh-Hans)" data-reader-copy>([\s\S]*?)<\/article>/g)];
   if(articles.length===2&&articles[0][1]==="en"&&articles[1][1]==="zh-Hans"){
     const unwrap=body=>body.replace(/<span data-reader-text><span lang="en">([^<>]+)<\/span><\/span>/g,"$1");
     const en=unwrap(articles[0][2]),zh=articles[1][2];
     const signature=body=>[...body.matchAll(/<(\/?[a-z][a-z0-9]*)\b[^<>]*>/gi)].map(m=>m[1].toLowerCase()).join("|");
     if(signature(en)===signature(zh)){
       const leaves=body=>[...body.matchAll(/<(p|li|td)(?:\s[^<>]*)?>([\s\S]*?)<\/\1>/g)];
       const a=leaves(en),b=leaves(zh);
       if(a.length===b.length&&a.every((m,i)=>m[1]===b[i][1])){
         for(let i=0;i<a.length;i++)if(!/[<>]/.test(a[i][2]+b[i][2]))add(a[i][2],b[i][2]);
       }
     }
   }
 }
 return pairs;
}
export function buildYiBodyQueue(pairs,units) {
 const bySource=new Map(units.map(u=>[u.source,u])), seen=new Map(), conflicts=new Set();
 for(const item of pairs){
   const u=bySource.get(item.source);
   if(!u||!safeRoute(item.page)||!u.pages.includes(item.page)||item.id!==hash(item.source+"\u0000"+item.zh))continue;
   const partial=u.provenance?.ii?.coverageKind==="partial";
   if(u.locales?.ii!=="pending"&&!partial)continue;
   if(seen.has(item.source)&&seen.get(item.source).zh!==item.zh){conflicts.add(item.source);continue;}
   if(!seen.has(item.source))seen.set(item.source,{id:item.id,source:item.source,zh:item.zh,kind:item.kind,pages:[],priority:u.priority,state:partial?(u.provenance?.ii?.sentenceDraft?"refine-sentence":"refine-partial"):"pending"});
   const row=seen.get(item.source);if(!row.pages.includes(item.page))row.pages.push(item.page);
 }
 const output=[...seen.values()].filter(u=>!conflicts.has(u.source)).sort((a,b)=>(a.kind==="prose-candidate"?0:1)-(b.kind==="prose-candidate"?0:1)||(a.state==="refine-sentence"?1:0)-(b.state==="refine-sentence"?1:0)||a.priority-b.priority||b.pages.length-a.pages.length||a.source.localeCompare(b.source));
 return {version:1,language:"ii",scope:"Exact aligned public English/Chinese paragraphs and short body definitions only. No archives, mixed markup, ambiguous alignment, or complete existing drafts. Research queue, not translation output.",ambiguousSourcesExcluded:conflicts.size,units:output};
}
export function selectYiBodyBatch(queue,limit=100){
 if(queue?.version!==1||queue.language!=="ii"||!Array.isArray(queue.units)||!Number.isSafeInteger(limit)||limit<1||limit>500)throw Error("Invalid Yi body queue");
 const seen=new Set();
 for(const u of queue.units){
   if(typeof u.source!=="string"||typeof u.zh!=="string"||u.id!==hash(u.source+"\u0000"+u.zh)||seen.has(u.id)||!Array.isArray(u.pages)||!u.pages.length||!u.pages.every(safeRoute)||!["pending","refine-partial","refine-sentence"].includes(u.state))throw Error("Invalid Yi body source");
   seen.add(u.id);
 }
 return {...queue,units:queue.units.slice(0,limit)};
}

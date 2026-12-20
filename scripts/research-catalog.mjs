import {attachSourceReferences} from './research-source-references.mjs';
import {readFileSync} from 'node:fs';
import {languageBook1Notes} from './reader-language-book-1.mjs';
import {languageBook2Notes} from './reader-language-book-2.mjs';
import {languageBook4Notes} from './reader-language-book-4.mjs';
import {languageBook3Vocabulary} from './reader-language-book-3-vocabulary.mjs';
import {book1Original,book3AuthorGroups,archiveLexicalCues,archiveRecoveredCues} from './reader-author-mapping.mjs';
import {archivePages} from './reader-legacy-archive.mjs';
const index=JSON.parse(readFileSync(new URL('../data/language-book-headword-languages.json',import.meta.url),'utf8')).headwords;
const unique=a=>[...new Set(a.map(x=>x.trim().normalize('NFC')).filter(Boolean))];
const tokens=s=>String(s||'').split(/[;；、,，/↔]+/u).map(x=>x.trim());
const latin=s=>/^[\p{Script=Latin}][\p{Script=Latin}\p{M} '-]{0,59}$/u.test(s);
const han=s=>/^[\p{Script=Han}]{1,24}(?:\s*[a-zA-Züà-ǜ]{1,12})?$/u.test(s);
const hanValue=s=>s.match(/^\p{Script=Han}+/u)?.[0]||'';
export function splitCues(s){return {left:unique(tokens(s).filter(latin)),right:unique(tokens(s).filter(han).map(hanValue))};}
const langs=words=>Object.fromEntries(words.map(w=>[w,(index[w.toLowerCase()]||[]).map(x=>x.toUpperCase()).join('/')||'']));
function record(r){return {...r,left:unique(r.left),right:unique(r.right),memberLanguages:langs(unique(r.left)),status:'unreviewed-source-cues'};}
const b3heads=new Map(languageBook3Vocabulary.map(r=>[r.head,r]));
const volumes=[...[[1,languageBook1Notes],[2,languageBook2Notes],[4,languageBook4Notes]].flatMap(([v,rows])=>rows.map(r=>{
 const cues=splitCues(r.related);
 const extra=v===2&&r.head==='aboutissement'?['被子']:[];
 return record({id:r.id,v,k:r.head,left:[r.head,...cues.left],right:[...cues.right,...extra],cue:r.related,source:v===1?book1Original[r.head]||r.related:r.note,
 sourceKind:v===1&&book1Original[r.head]?'original-excerpt':'editorial-condensation',href:'legacy-language-book-'+v+'.html#'+r.id,analysisEn:r.analysisEn,analysisZh:r.analysisZh,glossEn:r.en,glossZh:r.zh,track:r.track});
})),...book3AuthorGroups.map(g=>{
 const cues=splitCues(g.proposal);
 const head=b3heads.get(g.heads[0]);
 return record({id:g.id,v:3,k:g.heads.join(' / '),left:[...g.heads,...cues.left],right:cues.right,cue:g.proposal,source:g.source,sourceKind:'original-excerpt',href:'legacy-language-book-3.html#'+head.id,analysisEn:g.en,analysisZh:g.zh,glossEn:head.en,glossZh:head.zh,glossHead:head.head,track:''});
})];
// Only previously public, explicitly labelled Chinese lexical cues. Never copy body/title or infer pairs from prose.
const archive=archivePages.flatMap(p=>p.entries.flatMap(e=>{
 const cues=archiveLexicalCues(e);
 if(!cues.length){
  const recovered=archiveRecoveredCues(e);
  if(!recovered.length)return [];
  const source=unique(recovered.map(c=>c.quote)).join('；');
  // Explicit additional foreign members in selected mixed titles; no pair is inferred.
  const foreignExtras={'36518':['empty','example'],'14753':['année'],'34407':['angry'],'36639':['port'],'35560':['stream'],'36509':['sol'],'32831':['over'],'16168':['ampère']};
  const extra=(foreignExtras[e.id]||[]).filter(w=>e.original_title.includes(w));
  return [record({id:'archive-'+e.id,v:0,k:e.word,left:[e.word,...extra],right:recovered.map(c=>c.right),cue:source,source,sourceKind:'archive-recovered-cue',href:p.name+'#legacy-entry-'+e.id,analysisEn:'Recovered from the author’s original title or short labelled body excerpt. Sound, meaning or mnemonic association; ordinary glosses may overlap. No historical relation or evaluated link is asserted.',analysisZh:'从作者原稿标题或正文短标签补录。属于音义或记忆联想线索，也可能与普通释义重合；不主张历史同源，不是已评估映射。',glossEn:'',glossZh:'',track:''})];
 }
 const right=unique(cues.flatMap(c=>[...c.matchAll(/([\p{Script=Han}]{1,24})\s*【[^】]{1,50}】/gu)].map(m=>m[1])));
 return [record({id:'archive-'+e.id,v:0,k:e.word,left:[e.word],right,cue:cues.join('；'),source:cues.join('；'),sourceKind:'archive-labelled-cue',href:p.name+'#legacy-entry-'+e.id,analysisEn:'Consult the source and its research limits. A labelled cue does not establish a pair.',analysisZh:'请查阅原稿及研究限制。标注的汉语线索不能直接证明对应关系。',glossEn:'',glossZh:'',track:''})];
}));
export const researchCatalog=attachSourceReferences([...volumes,...archive]).sort((a,b)=>a.k.localeCompare(b.k,'en')||a.v-b.v||a.id.localeCompare(b.id));
if(new Set(researchCatalog.map(r=>r.id)).size!==researchCatalog.length)throw Error('Duplicate research source ID');
export const catalogCounts=Object.fromEntries([0,1,2,3,4].map(v=>[v,researchCatalog.filter(r=>r.v===v).length]));
export function catalogScript(){return 'window.UnilanguageResearchCatalog='+JSON.stringify({schema:'unilanguage-research-catalog-v1',counts:catalogCounts,records:researchCatalog}).replaceAll('<','\\u003c')+';\n';}

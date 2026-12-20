import {readFileSync} from 'node:fs';
// A source-preserving layer, not an automatic declaration of cross-language equivalence.
// Only existing public lexical records and specifically recovered author lexical proposals.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const copy=(en,zh,fr)=>'<span data-reader-text'+(fr?' data-reader-has-fr':'')+'><span lang="en">'+esc(en)+'</span><span class="reader-separator" aria-hidden="true"> · </span><span lang="zh-Hans">'+esc(zh)+'</span>'+(fr?'<span lang="fr" data-reader-fr-copy>'+esc(fr)+'</span>':'')+'</span>';
const han=s=>/\p{Script=Han}/u.test(s||'');
const original=s=>'<p class="legacy-short" data-reader-original-copy>'+esc(s)+'</p>';
const heading=()=>'<h4>'+copy('Unilanguage Mapping · Jinkai Liu’s proposed Chinese correspondences','共通语言对应 · 刘金凯提出的汉语对应及联想','Correspondances Unilanguage · propositions de Jinkai Liu')+'</h4>';
const pending=()=>'<p class="small">'+copy('Author proposal / source cues · unreviewed; not a dictionary definition or proof of shared origin.','作者提案／原稿线索 · 未审核；不是规范释义或同源证明。','Proposition / indices de l’auteur · non vérifiés ; ni définition standard ni preuve d’origine commune.')+'</p>';
const box=(body,status=pending())=>'<section class="author-mapping" aria-label="Unilanguage Mapping / 共通语言对应">'+heading()+body+status+'</section>';
// Explicitly retrieved from author conversation; do not backfill all 353 edited glosses as proposals.
export const recoveredBook3=Object.freeze({
 perform:{proposal:'perform → 好表格',source:'Language Book 3 discussion / 语言书3讨论，2026-12-17',en:'A proposed future Chinese rendering, not the current sense “execute / perform”. Its structure and pronunciation remain speculative.',zh:'面向未来的汉语创造性转写，并非常规义“执行／表演”。音义结构仍为待核设想。'},
 perfect:{proposal:'perfect → 好行为',source:'Language Book 3 discussion / 语言书3讨论，2026-12-17',en:'A creative rendering; distinguish it from the conventional adjective “complete / flawless”. No historical relation is asserted.',zh:'创造性转写，须与“完美的／完善的”常规词义区分，不主张历史同源。'},
 spectacular:{proposal:'spectaculair → 壮光（原稿拼写；规范词形 spectacular / spectaculaire）',source:'Language Book 3 notes / 语言书3原稿检索，2026-12-17',en:'The proposal evokes visual brilliance. It is a creative association, not an established translation or etymology.',zh:'该提案联想到视觉光彩，是创造性联想，并非已确立翻译或词源。'}
});
// Source ordered groups preserve one excerpt and one bilingual editorial assessment per group.
// Multiple indexed headwords may reference the same group; no source duplication in the data file.
export const book3AuthorGroups=readFileSync(new URL('../data/language-book-3-author-mappings.tsv',import.meta.url),'utf8')
 .split(/\r?\n/).filter(l=>l&&!l.startsWith('#')).map((line,i)=>{
  const parts=line.split('|');
  if(parts.length!==5||parts.some(x=>!x.trim()))throw Error('Invalid Book 3 author group '+(i+1));
  const [headwords,proposal,source,en,zh]=parts;
  return {id:'lb3-author-'+String(i+1).padStart(3,'0'),heads:headwords.split(';'),proposal,source,en,zh};
 });
const book3Index=new Map();
for(const group of book3AuthorGroups)for(const head of group.heads){
 if(!book3Index.has(head))book3Index.set(head,[]);
 book3Index.get(head).push(group);
}
export function book3GroupsFor(head){return book3Index.get(head)||[];}
const book3Discussion=head=>recoveredBook3[head]&&head!=='spectacular'?recoveredBook3[head]:null;
export const book3MappingStats={groups:book3AuthorGroups.length,sourceHeads:book3Index.size,discussion:2};
// Exact snippets from the supplied Book 1 conversation, supplementing the older related-form condensation.
export const book1Original=Object.freeze({
 abandon:'abandon，放弃。甭beng。ban与甭同音。最好写成，abandon，放弃。甭beng。ban，禁止，与甭beng相同辅音。',
 advantage:'advantage英语，法语avantage。vantage，以往的，即先进的。',
 cloud:'cloud雲，cloud大概与劳动有关，雲总是动的，或者与辽阔有关，或者与楼箩筐有关。或者与扣有关。雲yun与抑郁yu有关',
 democrat:'可以转化英语词为汉字，但是需要创作新词，例如demcrat，半治，suggest，下给。',
 suggest:'可以转化英语词为汉字，但是需要创作新词，例如demcrat，半治，suggest，下给。',
 food:'food口头福，有食物为福',
 sky:'四盖，世界是你们的，sky天下',
 for:'for，four是一样的，风之。法语four炉子',
 health:'health，和，中医认为阴阳和为健康',
 key:'key启子',
 room:'room容，from',
 semantic:'semantic语义，寓意，语言就是一个房间，语寓',
 generate:'金gen，根gen，generate',
 lier:'lier阅读，不理你，不阅读你',
 future:'futre，法语。未来是无。',
 early:'early，耳先听',
 left:'left来lai',
 line:'line拦',
 lead:'lead立者',
 fresh:'fresh，fish，鲜',
 season:'season，海的儿子',
 ship:'ship艄公',
 team:'team，屉',
 deal:'deal递',
 'regress':'regress，归',
 type:'typeA胎，从A胎出来',
 'place':'place帕旮旯',
 'station':'station，xiong，类似新西兰毛利人古代打仗，喊声，想象意思'
});
export function bookMappingText(volume,r){
 if(volume===3) return [...book3GroupsFor(r.head).flatMap(g=>[g.proposal,g.source,g.en,g.zh]),book3Discussion(r.head)?.proposal||''].join(' ');
 return [volume===1?book1Original[r.head]:'',volume===1?r.related:r.note,r.related].filter(Boolean).join(' ');
}
export function renderBookMapping(volume,r){
 if(volume===3){
  const groups=book3GroupsFor(r.head), discussion=book3Discussion(r.head);
  if(!groups.length&&!discussion)return box('<p class="small">'+copy('Original author correspondence not yet recovered.','作者汉语对应原稿待恢复。','Correspondance originale à retrouver.')+'</p>','');
  const items=groups.map(g=>'<div class="author-mapping-note" data-author-group="'+esc(g.id)+'"><p class="small">'+copy('Author correspondence / lexical cue (editorial index)','作者对应与词群线索（编辑索引）','Correspondance / indice lexical (index éditorial)')+'</p>'+original(g.proposal)+
   '<p class="small">'+copy('Original excerpt · Book 3','原稿片段 · 语言书3','Extrait original · volume 3')+' · '+esc(g.id)+'</p>'+original(g.source)+
   '<h5>'+copy('Editorial analysis','编辑分析','Analyse éditoriale')+'</h5><p lang="en" data-reader-copy>'+esc(g.en)+'</p><p lang="zh-Hans" data-reader-copy>'+esc(g.zh)+'</p></div>');
  if(discussion)items.push(original(discussion.proposal)+'<p class="small">'+esc(discussion.source)+'</p><h5>'+copy('Editorial analysis','编辑分析','Analyse éditoriale')+'</h5><p lang="en" data-reader-copy>'+esc(discussion.en)+'</p><p lang="zh-Hans" data-reader-copy>'+esc(discussion.zh)+'</p>');
  return box(items.join('<hr>'));
 }
 if(volume===1)return box((book1Original[r.head]?'<p class="small">'+copy('Recovered original excerpt','已恢复原文片段','Extrait original retrouvé')+'</p>'+original(book1Original[r.head]):'')+
  '<p class="small">'+copy('Related forms and Chinese associations transcribed in the existing record (condensed; not a verbatim note)','既有记录中的关联词群及汉语联想（整理摘要，非逐字原稿）','Formes et associations relevées (résumé non littéral)')+'</p>'+original(r.related));
 return box((volume===2&&r.head==='aboutissement'?original('boutis ↔ 被子'):'')+'<p class="small">'+copy('Author note, condensed in the existing record; includes both ordinary senses and proposed associations','既有作者原稿整理摘要；同时含常规词义及作者联想','Note condensée : sens ordinaires et associations proposées')+'</p>'+original(r.note));
}
// Extract only explicitly labelled Chinese lexical segments, not arbitrary prose or poetry.
// Source fields are already reviewed for republication; held material is never extracted.
export function archiveLexicalCues(e){
 if(e.decision==='quotation-held'||!e.original_text)return [];
 const markers=/(?:^|\s)(?:漢語|汉语|中文)\s*[:：]?\s*/gu;
 const stops=/\s+(?:英語|英语|法語|法语|粵語|粤语|备注|備註|注释|註釋|例文|例句|詩歌|诗歌|詩文|诗文|文章|解说|解說|解释|解釋|叙述|敘述|说明|說明|文学|文學|音乐|音樂|歌詞|歌词|参考|參考)(?=\s|[:：]|$)/u;
 const found=[];
 for(const m of e.original_text.matchAll(markers)){
  const rest=e.original_text.slice(m.index+m[0].length);
  const part=rest.split(stops,1)[0].trim();
  // Long/mixed unstructured prose stays at its source; no arbitrarily truncated pairing.
  if(part.length>0&&part.length<=260&&han(part)&&!found.includes(part))found.push(part);
 }
 return found;
}
// Supplemental title and short labelled-body recovery, reviewed as source cues only.
export const archiveRecoveryRows=JSON.parse(readFileSync(new URL('../data/archive-correspondence-recovery.json',import.meta.url),'utf8')).rows;
const recoveryIndex=new Map(archiveRecoveryRows.map(r=>[r.id,r]));
export function archiveRecoveredCues(e){
 const row=recoveryIndex.get(e.id);
 if(!row)return [];
 if(row.status!=='recovered'||e.author!=='劉金凱'||![undefined,'author-original','author-excerpt'].includes(e.decision))throw Error('Excluded archive source '+e.id);
 const labels=[...(e.original_text||'').matchAll(/(?:^|\s)(?:漢語|汉语|中文)\s*[:：]?\s*([\p{Script=Han}]{1,16}\s*【[^】]{1,30}】)/gu)].map(m=>m[1]);
 const cues=row.cues;
 for(const c of cues){
  if(!/^\p{Script=Han}{1,16}$/u.test(c.right)||c.quote.length>15||! /^[\p{Script=Han}\p{Script=Latin}\p{M}，。 【】 -]+$/u.test(c.quote)||!c.quote.includes(c.right)||!(c.location==='title'?(e.original_title||'').includes(c.quote):c.location==='body-label'&&labels.includes(c.quote)))throw Error('Invalid archive recovery '+e.id);
 }
 return cues;
}
export function renderArchiveMapping(e){
 if(e.decision==='quotation-held')return box(original(e.original_title)+'<p>'+copy('Third-party material withheld; no author mapping inferred.','外部转载暂不复制；不推定作者对应。','Texte tiers exclu ; aucune correspondance attribuée.')+'</p>','');
 const clues=archiveLexicalCues(e), recovered=archiveRecoveredCues(e);
 const body=('<p class="small">'+copy('Original title (may contain ordinary meanings and proposed correspondences)','原稿标题（可能兼含常规词义及作者对应）','Titre original (sens usuels et correspondances éventuelles)')+'</p>'+original(e.original_title))+
  (clues.length?'<p class="small">'+copy('Explicitly labelled Chinese lexical excerpts · automatic source selection; individual verification pending','原文明确标注的汉语词汇片段 · 按标签提取，逐条待核','Extraits lexicaux chinois explicitement étiquetés · sélection automatique à vérifier')+'</p>'+clues.map(original).join(''):'');
 const supplement=recovered.length?'<h5>'+copy('Recovered author lexical cues (title / labelled body)','补录作者词汇线索（标题／正文标签）','Indices lexicaux retrouvés')+'</h5>'+[...new Set(recovered.map(c=>c.quote))].map(original).join('')+'<p class="small">'+copy('Editorial analysis: these are source-preserving sound, meaning or memory associations. A title clue may repeat an ordinary definition; it is not independently verified.','编辑分析：保留作者音义或记忆联想；标题线索也可能重复普通释义，未经独立核验。','Analyse : associations lexicales non vérifiées.')+'</p>':'';
 return box((body+supplement)||'<p>'+copy('No structured Chinese correspondence recovered; consult the original source where available.','暂未恢复结构化汉语对应；如有原文，请查阅原稿。','Aucune correspondance structurée retrouvée ; consulter la source.')+'</p>');
}


import {readFileSync} from 'node:fs';
import {archiveRecords, archivePages} from './reader-legacy-archive.mjs';
import {languageBook4Notes} from './reader-language-book-4.mjs';
import {findLegacyResearchOverlap} from './legacy-research-overlap.mjs';
export const legacyResearch = JSON.parse(readFileSync(new URL('../data/legacy-research.v1.json',import.meta.url),'utf8'));
export function renderLegacyResearch(copy, escape) {
  const t = value => copy(value.en,value['zh-Hans'],value.fr);
  const label = (en,zh,fr) => copy(en,zh,fr);
  return '<section class="panel book-section" id="legacy-research" aria-labelledby="legacy-research-title"><h2 id="legacy-research-title">' + label('Research on migrated vocabulary','旧稿词汇研究','Recherche sur le vocabulaire migré') + '</h2><p>' + label(`${legacyResearch.entries.length} research drafts with independently checked English sources. They are not accepted entries in the 42-record dataset or Mapper comparison. Chinese evidence and proposed sound links remain pending.`, `分批整理的 ${legacyResearch.entries.length} 条研究草稿，已独立核对英语来源。尚未纳入正式的 42 条数据集或映射器比较；汉语证据及拟议音义联系仍待核验。`, `${legacyResearch.entries.length} projets de recherche avec sources anglaises vérifiées. Ils ne font pas partie des 42 entrées ni de la comparaison du cartographe ; les preuves chinoises restent à vérifier.`) + '</p><nav aria-label="Research drafts">' + legacyResearch.entries.map(e=>'<a href="#legacy-research-'+e.word+'">'+escape(e.word)+'</a>').join(' · ') + '</nav>' + legacyResearch.entries.map(e=>{
    const original=archiveRecords.find(r=>r.id===e.legacy_id);
    if(!original?.original_text || original.pending.length || original.author !== '劉金凱') throw Error('Missing eligible archive text: '+e.legacy_id);
    const page=archivePages.find(p=>p.entries.some(r=>r.id===e.legacy_id));
    const source = id => ' <a href="#research-'+e.word+'-'+id+'">['+id+']</a>';
    const section=(title,body)=>'<h4>'+label(...title)+'</h4>'+body;
    const related = findLegacyResearchOverlap(e.word,languageBook4Notes).map(r=>'<p><a href="language-book-4-analysis.html#'+escape(r.id)+'">'+label('Related Book 4 summary: ','相关《语言书4》摘要：','Résumé associé du Livre 4 : ')+escape(r.head)+'</a> · '+label('Same association; not independent evidence','同一关联，不作独立证据','Même association, pas une preuve indépendante')+'</p>').join('');
    return '<article id="legacy-research-'+e.word+'"><h3 lang="en">'+escape(e.word)+'</h3><p><span lang="zh-Hant" data-reader-original-copy>劉金凱</span> · '+label('Original note; research draft, not peer reviewed','原稿署名；研究草稿，未经同行审校','Note originale ; projet de recherche sans évaluation par les pairs')+'</p><p>'+escape(e.part_of_speech)+'</p><p>'+t(e.meaning)+source('meaning')+'</p>'+related+'<details><summary>'+label('Read research and original','展开原文与研究','Lire la note et la recherche')+'</summary>'+
      section(['1. Original and literary context','1. 原文与文学情境','1. Note originale et contexte'], '<p lang="zh-Hans" data-reader-original-copy>'+escape(original.original_title)+'</p><p lang="zh-Hans" data-reader-original-copy>'+escape(original.original_text)+'</p><p><a href="'+page.name+'#legacy-entry-'+e.legacy_id+'">'+label('Local original archive','本站原文留档','Archive originale locale')+'</a></p>')+
      section(['2. Basic meaning','2. 基本词义','2. Sens de base'],'<p>'+t(e.meaning)+source('meaning')+'</p>')+
      section(['3. Multilingual comparison','3. 多语言比较','3. Comparaison multilingue'],'<p>'+label('Chinese and French glosses here are editorial translations of the checked English sense, not historical attestations or verified Chinese dictionary quotations.','这里的中文与法语释义是对已核英语词义的编辑译文，不是历史书证，也不是已核实的汉语辞书引文。','Les gloses chinoises et françaises sont des traductions éditoriales du sens anglais, pas des attestations historiques.')+'</p>')+
      section(['4. English history','4. 英语词史','4. Histoire du mot anglais'],'<p>'+t(e.history)+source('history')+'</p>')+
      section(['5. Proposed mapping','5. 拟议映射','5. Correspondance proposée'],'<p>'+label('The original Chinese association is retained as a low-confidence candidate; featured mapping pending. No common origin claimed.','原稿中的汉语联想保留为低置信度候选；精选映射待定，不主张同源。','L’association chinoise reste une hypothèse de faible confiance ; aucune origine commune n’est affirmée.')+'</p>')+
      section(['6. Justification and four evidence tracks','6. 理据与四类证据','6. Justification et quatre catégories de preuves'],'<p>'+t(e.correction)+source('meaning')+'</p><ul>'+[
      ['Historical: English history only','历史：仅英语词史得到来源支持','Historique : histoire anglaise seulement'],
      ['Phonetic-semantic: candidate, low confidence; Chinese evidence pending','语音—语义：候选，低置信度；汉语证据待核验','Phonétique-sémantique : hypothèse, faible confiance'],
      ['Cognitive: interpretive; art is not etymology','认知：解释性；艺术不是词源证据','Cognitif : interprétation ; l’art ne prouve pas l’étymologie'],
      ['Speculative: unestablished; no experiment performed','推测：尚未确立；未实施实验','Spéculatif : non établi ; aucune expérience effectuée']
      ].map(v=>'<li>'+label(...v)+'</li>').join('')+'</ul>')+
      section(['7. Protocol context','7. 协议关联','7. Contexte du protocole'],'<p><a href="protocol.html">'+label('Protocol Book: interpretation, not independent evidence','协议书：解释框架，不作为独立证据','Livre du protocole : cadre interprétatif')+'</a></p>')+
      section(['8. Translation testing','8. 翻译检验','8. Évaluation de traduction'],'<p>'+label('No experiment or benchmark result yet. Compare literal meaning with the proposed mnemonic using blinded controls.','尚无实验或评测结果。后续以盲法对照比较通用词义与拟议记忆联想。','Aucun résultat expérimental ; prévoir des comparaisons à l’aveugle.')+'</p>')+
      section(['9. Example and art','9. 例句与艺术联想','9. Exemple et art'],'<p>'+t(e.example)+'</p><p>'+t(e.art)+'</p>')+
      section(['10. Review and sources','10. 审校与来源','10. Révision et sources'],'<p>'+label('Chinese dictionary verification, regular sound correspondences and editorial acceptance remain pending.','汉语辞书核验、规律音变对应和编辑接纳仍待完成。','La vérification chinoise et la validation éditoriale restent à faire.')+'</p><p><a href="research-contribute.html">'+label('Submit corrections or evidence','提交纠错或证据','Proposer des corrections ou des preuves')+'</a></p><ol>'+e.sources.map(s=>'<li id="research-'+e.word+'-'+s.id+'"><a href="'+escape(s.url)+'">'+escape(s.title)+'</a> · '+escape(s.accessed)+(s.access_status?' · '+label('Indexed excerpt only; full page unavailable','仅取得索引摘录，正文页面不可访问','Extrait indexé seulement ; page inaccessible'):'')+'</li>').join('')+'</ol>')+
      '</details></article>';
  }).join('')+'</section>';
}

import {readFileSync} from "node:fs";
export const yiTranslationResearch=JSON.parse(readFileSync(new URL("../data/yi-translation-research-batch46.json",import.meta.url),"utf8"));
const supplemental=JSON.parse(readFileSync(new URL("../data/yi-translation-research-batch47.json",import.meta.url),"utf8"));
if(supplemental.version!==1||!Array.isArray(supplemental.entries))throw Error("Invalid Yi research supplement");
yiTranslationResearch.entries.push(...supplemental.entries);
const batch49=JSON.parse(readFileSync(new URL("../data/yi-translation-research-batch49.json",import.meta.url),"utf8"));
if(batch49.version!==1||!Array.isArray(batch49.entries))throw Error("Invalid Yi research supplement");
yiTranslationResearch.entries.push(...batch49.entries);
const ids=new Set();
for(const r of yiTranslationResearch.entries){
 if(!r.id||ids.has(r.id)||!r.title||!/^https:\/\//.test(r.source)||!/^https:\/\//.test(r.resource)||r.usage!=="research-reference-only"||!r.rights||r.note?.length!==3)throw Error("Invalid Yi research reference");
 ids.add(r.id);
}
export function renderYiTranslationResearch(copy,esc){
 return `<section aria-labelledby="yi-translation-research-title"><h2 id="yi-translation-research-title">${copy("Translation and grammar research","彝文翻译与语法研究资料","Ressources de traduction et de grammaire")}</h2>
 <p>${copy("Sources to consult when drafting continuous sentences. This register does not claim that a machine translator, corpus or model has been integrated. Review data rights before any import; keep evaluation data separate.","用于探索连续句子翻译的参考资料。仅登记来源，未接入机器翻译模型或语料；导入前应核查许可，评测材料须独立。","Références pour la rédaction de phrases. Aucun modèle ou corpus importé ; vérifier les droits et isoler les données d’évaluation.")}</p>
 <ul>${yiTranslationResearch.entries.map(r=>`<li data-yi-translation-source="${esc(r.id)}"><a href="${esc(r.source)}" data-reader-original-copy>${esc(r.title)}</a> · <a href="${esc(r.resource)}">${copy("Resource","资料入口","Ressource")}</a><p>${copy(...r.note)} · <span data-reader-original-copy>${esc(r.rights)}</span></p></li>`).join("")}</ul></section>`;
}

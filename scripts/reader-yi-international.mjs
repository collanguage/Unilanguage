import {readFileSync} from "node:fs";
export const internationalYi = JSON.parse(readFileSync(new URL("../data/yi-international-sources-batch45.json",import.meta.url),"utf8"));
export function validateInternationalYi(data){
  if(data.version!==1||!Array.isArray(data.entries))throw Error("Invalid Yi international research catalogue");
  const ids=new Set();
  for(const r of data.entries){
    if(!r.id||ids.has(r.id)||!r.title||!r.country||!r.region||!r.institution||!/^https:\/\//.test(r.source)||!Array.isArray(r.note)||r.note.length!==3||
      !["catalogue-only","research-only","reference-link"].includes(r.access)||!["catalogue-reference","secondary-research"].includes(r.evidence)||
      !["manuscript-collection","educational-collection","spoken-language-research"].includes(r.kind)||/[<>]|[\uE000-\uF8FF]/u.test(JSON.stringify(r)))
       throw Error("Invalid international source record");
    ids.add(r.id);
  }
  return true;
}
validateInternationalYi(internationalYi);
export function renderInternationalYi(copy,esc){
  const countries={France:["France","法国","France"],Japan:["Japan","日本","Japon"],"United Kingdom":["United Kingdom","英国","Royaume-Uni"]};
  const access={"catalogue-only":["Catalogue only","仅书目","Notice seule"],"research-only":["Research consultation only","仅供研究查阅","Consultation de recherche"],"reference-link":["Reference link","研究参考","Lien de référence"]};
  return `<section id="yi-international-research" aria-labelledby="yi-international-title">
   <h2 id="yi-international-title">${copy("International Yi research resources","中国以外的彝文研究资料","Ressources internationales de recherche sur le yi")}</h2>
   <p>${copy("The location of a holding institution is separate from the language variety and origin of the material. These links are research references, not evidence that Yi scripts are equivalent; no manuscript images or dictionary content are redistributed.","海外收藏机构所在地与文献原产地、语言方言分开记录。以下仅为独立研究资料，不用于推定不同彝文字形等同，也未再分发原件图像或词典正文。","Le lieu de conservation est distinct de l’origine et de la variété linguistique. Ces liens sont des références de recherche, pas une preuve d’équivalence des écritures ; aucune image de manuscrit ni contenu de dictionnaire n’est redistribué.")}</p>
   <ul>${internationalYi.entries.map(r=>`<li data-yi-overseas-source="${esc(r.id)}"><strong>${copy(...countries[r.country])}</strong> · <a href="${esc(r.source)}" data-reader-original-copy>${esc(r.title)}</a> · <span data-reader-original-copy>${esc(r.institution)} · ${esc(r.region)}</span><p>${copy(...r.note)} · ${copy(...access[r.access])}</p></li>`).join("")}</ul>
   <p><a href="yunnan-yi.html#yunnan-historical-register">${copy("Yunnan historical source register","云南传统彝文历史资料索引","Registre des sources historiques du Yunnan")}</a></p>
  </section>`;
}

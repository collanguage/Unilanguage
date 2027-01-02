import {readFileSync} from "node:fs";
export const evidence = JSON.parse(readFileSync(new URL("../data/yunnan-yi-evidence-batch44.json",import.meta.url),"utf8"));
const esc = value => String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
export function validateYunnanEvidence(data) {
  const p=data.provincialRepertoire;
  if(data.version!==1 || p.edition!==2024 || p.total!==2536 || p.semantic!==2188 || p.phonetic!==348 || p.semantic+p.phonetic!==p.total || p.radicals!==99 ||
    p.fontFile!=="not-obtained" || p.webRedistribution!=="unverified" || p.editionCrosswalk!=="not-obtained") throw Error("Invalid provincial repertoire or unsupported font assertion");
  const ids=new Set();
  for(const r of [...data.historicalSources,...data.regionalLexicalReferences]){
    if(!r.id || ids.has(r.id) || !/^https:\/\//.test(r.source) || /[\uA000-\uA4CF\uE000-\uF8FF]|[<>]/u.test(JSON.stringify(r))) throw Error("Invalid evidence identifier, source or unsupported glyph");
    ids.add(r.id);
  }
  for(const r of data.historicalSources) if(!r.title || !r.region || !r.locator || r.evidence!=="bibliographic" || !["catalogue-only","research-only","reference-link"].includes(r.access)) throw Error("Invalid historical source");
  for(const r of data.regionalLexicalReferences) if(!["Sani [Nyi]","Yi (Sani)"].includes(r.variety) || !r.reading || !r.sourceDetail || !r.meaningZh || !r.meaningEn || !r.meaningFr || r.evidence!=="secondary-lexical-reference" || r.glyphStatus!=="unmapped") throw Error("Invalid regional lexical reference");
  return true;
}
validateYunnanEvidence(evidence);

export function renderYunnanEvidence(copy,referenceCount){
  const p=evidence.provincialRepertoire;
  const access={
    "catalogue-only":["Catalogue reference only","仅登记书目","Notice bibliographique uniquement"],
    "research-only":["Research consultation only","仅供研究查阅","Consultation de recherche uniquement"],
    "reference-link":["Reference link","研究参考链接","Lien de référence"]
  };
  return `<section aria-labelledby="yunnan-coverage-status">
  <h2 id="yunnan-coverage-status">${copy("Provincial repertoire and encoding status","省规范字符集与编码进度","Répertoire provincial et état du codage")}</h2>
  <dl>
    <dt>${copy("2024 repertoire","2024 年字表","Répertoire de 2024")}</dt><dd>${p.total} (${p.semantic} ${copy("semantic","表意","sémantiques")} / ${p.phonetic} ${copy("phonetic","表音","phonétiques")}) · ${p.radicals} ${copy("radicals","部首","radicaux")}</dd>
    <dt>${copy("2020 numbered references","2020 版序号参考记录","Références numérotées de 2020")}</dt><dd>${referenceCount}</dd>
    <dt>${copy("Verified correspondences to the 2024 edition","已核实的 2024 版逐字对应","Correspondances vérifiées avec l’édition de 2024")}</dt><dd>0 / ${p.total}</dd>
    <dt>${copy("Official font v1.1","官方字库 1.1 版","Police officielle v1.1")}</dt><dd>${copy("File and web reuse authorization not obtained","尚未取得字库文件及网站使用许可","Fichier et autorisation web non obtenus")}</dd>
  </dl>
  <p>${copy("The earlier reference numbers cannot be promoted to 2024 identifiers without an edition crosswalk. Source counts do not measure translation coverage.","未取得版本对照表前，不将旧版参考编号直接认定为 2024 年版编号。资料统计不等于网页翻译进度。","Sans table de correspondance entre éditions, les anciens numéros ne deviennent pas des identifiants de 2024. Ces chiffres ne mesurent pas la traduction du site.")}</p>
  <p><a href="${esc(p.source)}">${copy("Publication notice","出版公告","Annonce de publication")}</a> · <a href="${esc(p.fontNotice)}">${copy("Font notice","字库公告","Annonce de la police")}</a></p>
  </section>
  <section aria-labelledby="yunnan-historical-register">
  <h2 id="yunnan-historical-register">${copy("Historical dictionary and manuscript register","历史词典与手稿来源登记","Registre des dictionnaires et manuscrits historiques")}</h2>
  <p>${copy("These records locate editions and collections. No pages, glyph images or transcriptions are copied. The two Vial records refer to the same 1909 work; the manuscript catalogues retain their distinct localities and access limits.","这些记录用于查找版本及馆藏，不复制页面、字形图或转写。Vial 的两条登记是同一部1909年词典的不同馆藏线索；手稿按地区及查阅限制分别登记。","Ces notices localisent des éditions et fonds. Aucune page, image de caractère ou transcription n’est reproduite. Les deux notices Vial concernent le même ouvrage de 1909 ; les fonds gardent leur localité et leurs conditions d’accès.")}</p>
  <ul>${evidence.historicalSources.map(r=>`<li data-yunnan-historical-source="${esc(r.id)}"><a href="${esc(r.source)}" data-reader-original-copy>${esc(r.title)}</a> · <span data-reader-original-copy>${esc(r.region)} · ${esc(r.date)} · ${esc(r.locator)}</span> · ${copy(...access[r.access])}</li>`).join("")}</ul>
  </section>
  <section aria-labelledby="yunnan-regional-lexical">
  <h2 id="yunnan-regional-lexical">${copy("Regional Sani lexical references","撒尼语地区词汇参考","Références lexicales régionales sani")}</h2>
  <p>${copy("Secondary lexical attestations from STEDT, kept separately from the provincial standard and the Sichuan reader. IPA readings follow the cited records; meanings are glosses, not character assignments or claims of cognacy.","据STEDT收录的二手词汇资料，独立于云南省规范字表及四川阅读版。国际音标保留来源读音，释义仅供词汇对照，不是字形编码或同源词结论。","Attestations lexicales secondaires de STEDT, distinctes du standard provincial et du lecteur du Sichuan. Les lectures API suivent les références ; les sens ne constituent ni un codage ni une affirmation de parenté.")}</p>
  <ul>${evidence.regionalLexicalReferences.map(r=>`<li data-yunnan-regional-reference="${esc(r.id)}"><a href="${esc(r.source)}" data-reader-original-copy>${esc(r.reading)}</a> · ${copy(r.meaningEn,r.meaningZh,r.meaningFr)} · <span data-reader-original-copy>${esc(r.variety)} · ${esc(r.sourceDetail)}</span> · ${copy("Glyph unmapped","字形未对应","Glyphe non associé")}</li>`).join("")}</ul>
  </section>`;
}

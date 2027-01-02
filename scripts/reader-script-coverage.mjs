import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { scriptLocales, scriptReadingCatalog } from "./reader-script-locales.mjs";
import {collectYiBodyPairs,buildYiBodyQueue} from "./reader-yi-body-queue.mjs";
const decode = text => text.replace(/&(?:amp|quot|apos|lt|gt|nbsp|#\d+|#x[\da-f]+);/gi, entity => {
  const named = {"&amp;":"&","&quot;":'"',"&apos;":"'","&lt;":"<","&gt;":">","&nbsp;":" "};
  if (Object.hasOwn(named,entity)) return named[entity];
  const hex = /^&#x/i.test(entity);
  const n = Number.parseInt(entity.slice(hex ? 3 : 2,-1),hex ? 16 : 10);
  return Number.isInteger(n) && n >= 0 && n <= 0x10ffff ? String.fromCodePoint(n) : entity;
}).trim().replace(/\s+/g," ");
// A second, intentionally conservative inventory of unmarked English reader text.
// Count candidate text fragments, not paragraphs or completed translations.
// Exclude archived original details, marked wrappers, foreign-language spans,
// code/equations, script/style content. No raw gap text is written to the report.
export function unmarkedEnglishReaderFragments(html) {
  const fragments = new Set(), stack = [];
  const voids = new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]);
  const textTags = new Set(["p","h1","h2","h3","h4","h5","h6","li","dt","dd","td","th","a","label","button","summary","figcaption","blockquote"]);
  const exclude = new Set(["script","style","pre","code","svg","math","textarea","template","noscript"]);
  const attr = (attrs,name) => new RegExp("(?:^|\\s)"+name+"(?=\\s|=|/|$)","i").test(attrs);
  const document = html.replace(/<!--[^]*?-->|<(script|style|textarea|template|noscript)\b[^>]*>[^]*?<\/\1\s*>/gi,"");
  const lex = /<\/?[a-z][\w:-]*(?:[^<>"']|"[^"]*"|'[^']*')*>|<![^>]*>|[^<]+|</gi;
  for (const [token] of document.matchAll(lex)) {
    if (token.startsWith("<")) {
      const tag = /^<(\/)?([a-z][\w:-]*)([^]*)>$/i.exec(token);
      if (!tag) continue;
      const [,closing,raw,attrs] = tag, name=raw.toLowerCase();
      if (closing) {
        const index=stack.findLastIndex(item=>item.name===name);
        if(index>=0) stack.length=index;
        continue;
      }
      if(voids.has(name)||/\/\s*$/.test(attrs))continue;
      const parent=stack.at(-1);
      const lang=/(?:^|\s)lang\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(attrs);
      const locale=(lang?.[1]??lang?.[2]??lang?.[3]??parent?.locale??"").toLowerCase();
      const marked=parent?.marked||attr(attrs,"data-reader-text")||attr(attrs,"data-reader-en")||attr(attrs,"data-script-source");
      const root=attr(attrs,"data-reader-copy")&&locale==="en";
      const blocked=parent?.blocked||exclude.has(name)||(name==="details"&&attr(attrs,"data-reader-fragment-source"))||
        /(?:^|\s)class\s*=\s*["'][^"']*\b(?:formula|equation)\b/i.test(attrs);
      stack.push({name,locale,reader:root||parent?.reader,marked,blocked,text:textTags.has(name)||parent?.text});
      continue;
    }
    const active=stack.at(-1);
    if(!active?.reader||active.locale!=="en"||active.marked||active.blocked||!active.text)continue;
    const source=decode(token);
    if(/[A-Za-z]{2,}/.test(source))fragments.add(source);
  }
  return [...fragments];
}
export function scriptRouteInventory(out) {
  const routes = [], units = new Map(), unmarked = new Set(), bodyPairs = [];
  const {phrases:locales,metadata}=scriptReadingCatalog();
  // Home first, then shared interfaces, then lexical/card archives, then research/ideas.
  const priority = name => name === "index.html" ? 1 :
    /^(?:words|library|archive|legacy-library|legacy-vocabulary)\//.test(name) ||
    /^(?:legacy-vocabulary|collanguage|language-book-\d|author-correspondences)/.test(name) ? 3 :
    /(?:ideas|research)/.test(name) ? 4 : 2;
  function walk(dir) {
    for (const item of readdirSync(dir, {withFileTypes:true})) {
      const file = path.join(dir,item.name);
      if (item.isDirectory()) { walk(file); continue; }
      if (!item.isFile() || !file.endsWith(".html")) continue;
      const html = readFileSync(file,"utf8");
      if (!/data-reader-navigation/.test(html)) continue;
      const name = path.relative(out,file).split(path.sep).join("/");
      bodyPairs.push(...collectYiBodyPairs(html,name));
      const direct = Array.from(html.matchAll(/\bdata-reader-en="([^"]+)"/g), m => decode(m[1]));
      const inline = Array.from(html.matchAll(/<span\b[^>]*\bdata-reader-text(?=[\s>])[^>]*>\s*<span\b[^>]*lang="en"[^>]*>([^<]+)<\/span>/g),m=>decode(m[1]));
      const prose = Array.from(html.matchAll(/<([a-z][a-z0-9]*)\b(?=[^>]*\bdata-(?:reader-copy|script-source)\b)(?=[^>]*\blang="en")[^>]*>([^<]+)<\/\1>/g),m=>decode(m[2]));
      const gaps = unmarkedEnglishReaderFragments(html);
      for (const gap of gaps) unmarked.add(gap);
      const labels = [...new Set(direct.filter(Boolean))];
      const sources = [...new Set([...labels,...inline,...prose].filter(Boolean))];
      for(const source of sources) {
        if(!units.has(source)) units.set(source,{id:createHash("sha256").update(source).digest("hex"),source,pages:[],priority:priority(name),locales:Object.fromEntries(Object.keys(locales).map(lang=>[lang,Object.hasOwn(locales[lang],source)?"seed-available":"pending"])),provenance:Object.fromEntries(Object.keys(locales).map(lang=>[lang,metadata[lang][source]??{status:"pending",nativeReview:"pending"}]))});
        const unit=units.get(source);
        unit.pages.push(name);
        unit.priority=Math.min(unit.priority,priority(name));
      }
      routes.push({page:name,priority:priority(name),explicitAttributeKeys:labels.length,markedSourceUnits:sources.length,
        unmarkedEnglishReaderFragments:gaps.length, unmarkedWithYiSeed:gaps.filter(gap=>Object.hasOwn(locales.ii,gap)).length,
        locales:Object.fromEntries(Object.keys(locales).map(lang=>[lang,{
          matchedAttributeKeys:labels.filter(key=>Object.hasOwn(locales[lang],key)).length,
          matchedMarkedUnits:sources.filter(key=>Object.hasOwn(locales[lang],key)).length,
          attestedUnits:sources.filter(key=>metadata[lang][key]?.status==="attested").length,
          aiDraftUnits:sources.filter(key=>metadata[lang][key]?.status==="ai-draft").length,
          partialMarkedUnits:sources.filter(key=>metadata[lang][key]?.coverageKind==="partial").length,
          bodyDraftMarkedUnits:sources.filter(key=>metadata[lang][key]?.contentKind==="body-draft").length,
          pendingMarkedUnits:sources.filter(key=>!Object.hasOwn(locales[lang],key)).length,
          status:"incomplete",nativeReview:"pending"
        }]))});
    }
  }
  walk(out);
  const queue=[...units.values()].sort((a,b)=>a.priority-b.priority||a.source.localeCompare(b.source));
  const summary = Object.fromEntries(Object.keys(locales).map(lang => [lang, {
    translatedUniqueUnits: queue.filter(unit => unit.locales[lang] === "seed-available").length,
    pendingUniqueUnits: queue.filter(unit => unit.locales[lang] === "pending").length,
    partialUniqueUnits: queue.filter(unit => unit.provenance[lang]?.coverageKind === "partial").length,
    partialPageUnits: routes.reduce((n,route) => n + route.locales[lang].partialMarkedUnits, 0),
    bodyDraftUniqueUnits: queue.filter(unit => unit.provenance[lang]?.contentKind === "body-draft").length,
    sentenceDraftUniqueUnits: queue.filter(unit => unit.provenance[lang]?.sentenceDraft===true).length,
    bodyDraftPageUnits: routes.reduce((n,route) => n + route.locales[lang].bodyDraftMarkedUnits, 0),
    matchedPageUnits: routes.reduce((n,route) => n + route.locales[lang].matchedMarkedUnits, 0),
    nonPartialMatchedPageUnits: routes.reduce((n,route) => n + route.locales[lang].matchedMarkedUnits - route.locales[lang].partialMarkedUnits, 0),
    pendingPageUnits: routes.reduce((n,route) => n + route.locales[lang].pendingMarkedUnits, 0),
    pagesWithMarkedCoverage: routes.filter(route => route.locales[lang].matchedMarkedUnits > 0).length,
    status: "incomplete", nativeReview: "pending"
  }]));
  const gapAudit = {scope:"Distinct static English text fragments per page within explicitly English reader copies, including nested markup. This is a conservative review queue count, not a count of required translations: it can include proper names, citation labels and technical acronyms, and excludes non-reader regions, raw archives, code, formulas and dynamic content. No raw gap text is published.", pagesWithUnmarkedEnglish:routes.filter(r=>r.unmarkedEnglishReaderFragments>0).length, unmarkedPageFragments:routes.reduce((n,r)=>n+r.unmarkedEnglishReaderFragments,0), uniqueUnmarkedFragments:unmarked.size, unmarkedPageFragmentsWithYiSeed:routes.reduce((n,r)=>n+r.unmarkedWithYiSeed,0)};
  const bodyQueue=buildYiBodyQueue(bodyPairs,queue);
  return {summary,gapAudit,bodyQueue,scope:"Generated reader-navigation pages; only simple marked English attributes, inline spans and prose are inventoried. Matched units include drafts and explicitly partial labels; partial and tagged body drafts are separately counted. Unmarked paragraphs, nested markup, dynamic forms, lexical content and review remain incomplete.",routeCount:routes.length,uniqueMarkedUnits:queue.length, routes:routes.sort((a,b)=>a.page.localeCompare(b.page)),queue};
}
// Render after the inventory is calculated; the progress table itself is not a translation target.
// The report only describes inventoried source units. It never signals release readiness.
export function renderYiReaderCoverage(report) {
  const escape = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const safePage = p => typeof p === "string" && /^[a-zA-Z0-9_/-]+(?:\.[a-zA-Z0-9_-]+)*\.html$/.test(p) && !p.startsWith("/") && !p.split("/").includes("..");
  const s = report.summary.ii, n = v => Number.isSafeInteger(v) && v >= 0 ? v : 0;
  const routes = report.routes.filter(r => safePage(r.page) && r.priority<=2).sort((a,b)=>a.priority-b.priority || (b.locales.ii.pendingMarkedUnits+b.locales.ii.partialMarkedUnits+b.unmarkedEnglishReaderFragments)-(a.locales.ii.pendingMarkedUnits+a.locales.ii.partialMarkedUnits+a.unmarkedEnglishReaderFragments) || a.page.localeCompare(b.page)).slice(0,20);
  const rows = routes.map(r=>{const y=r.locales.ii;return `<tr><th scope="row"><a href="${escape(r.page)}?ui=ii">${escape(r.page)}</a></th><td>${n(r.markedSourceUnits)}</td><td>${n(y.matchedMarkedUnits-y.partialMarkedUnits)}</td><td>${n(y.partialMarkedUnits)}</td><td>${n(y.pendingMarkedUnits)}</td><td>${n(r.unmarkedEnglishReaderFragments)}</td></tr>`;}).join("");
  return `<section id="yi-reader-coverage" aria-labelledby="yi-reader-coverage-title" data-reader-original-copy>
    <h2 id="yi-reader-coverage-title">彝文阅读进度 · Yi reader progress</h2>
    <p>已扫描页面 / inventoried pages: <strong>${n(report.routeCount)}</strong>；有匹配记录的页面 / pages with matches: <strong>${n(s.pagesWithMarkedCoverage)}</strong>。</p>
    <p>已标记的逐页片段 / marked page units: <strong>${n(s.matchedPageUnits+s.pendingPageUnits)}</strong>；非部分匹配（含初稿及词汇，不等于全文） / non-partial matches: <strong>${n(s.nonPartialMatchedPageUnits)}</strong>；辅助释义 / partial: <strong>${n(s.partialPageUnits)}</strong>；待译 / pending: <strong>${n(s.pendingPageUnits)}</strong>。</p>
    <p>另外发现未标记英文片段 / unmarked English fragments: <strong>${n(report.gapAudit.unmarkedPageFragments)}</strong>。可能含专名、引用或技术名称，需独立核查；动态正文和原文存档不在完整覆盖统计内。 Native review, dynamic text and archived prose remain outside completion claims.</p>
    <p>汉英正文配对 / aligned body queue: <strong>${n(report.yiBodyQueue?.units)}</strong>；连续正文候选 / prose candidates: <strong>${n(report.yiBodyQueue?.proseCandidates)}</strong>；辅助释义待深化 / partial refinements: <strong>${n(report.yiBodyQueue?.partialRefinements)}</strong>。 <a href="data/reader-yi-body-queue-preview.json">正文批次清单 / body queue</a>（仍待翻译或深化，不等于全文；已有句子式简译会单独排队）。</p>
    <p>句子式简译初稿 / simplified sentence drafts: <strong>${n(s.sentenceDraftUniqueUnits)}</strong>（仍属部分翻译，保留原文，未经母语审校）。</p>
    <h3>优先页面待译清单 · Priority page worklist</h3>
    <div class="table-scroll" style="overflow-x:auto"><table><thead><tr><th scope="col">页面 / Page</th><th scope="col">标记 / Marked</th><th scope="col">非部分匹配 / Non-partial</th><th scope="col">部分 / Partial</th><th scope="col">待译 / Pending</th><th scope="col">未标记 / Unmarked</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p>仅显示最多20个优先页面。完整明细见 <a href="data/reader-script-coverage-preview.json">覆盖报告 / coverage report</a>。该表不表示正式发布就绪。</p>
  </section>`;
}
export function writeScriptRouteInventory(out) {
  const {queue,bodyQueue,...report}=scriptRouteInventory(out);
  report.yiBodyQueue={units:bodyQueue.units.length,proseCandidates:bodyQueue.units.filter(u=>u.kind==="prose-candidate").length,partialRefinements:bodyQueue.units.filter(u=>u.state==="refine-partial"||u.state==="refine-sentence").length,previousSentenceDrafts:bodyQueue.units.filter(u=>u.state==="refine-sentence").length,ambiguousSourcesExcluded:bodyQueue.ambiguousSourcesExcluded};
  writeFileSync(path.join(out,"data","reader-yi-body-queue-preview.json"),JSON.stringify(bodyQueue,null,2)+"\n");
  writeFileSync(path.join(out,"data","reader-script-coverage-preview.json"),JSON.stringify(report,null,2)+"\n");
  writeFileSync(path.join(out,"data","reader-script-queue-preview.json"),JSON.stringify({scope:report.scope,units:queue},null,2)+"\n");
  const preparation=path.join(out,"yi-preparation.html");
  // Only a preview template can contain this marker. Preserve all original page content.
  try {
    const html=readFileSync(preparation,"utf8");
    if(html.includes("<!-- yi reader coverage summary -->"))writeFileSync(preparation,html.replace("<!-- yi reader coverage summary -->",()=>renderYiReaderCoverage(report)));
  } catch(error) { if(error.code!=="ENOENT")throw error; }
  console.log("Script translation preview route inventory:",report.routeCount,"pages;",queue.length,"marked source units; no draft edition is complete.");
}


// Batches are exact-source keyed and intentionally limited to public reader copy.
// Translation runs outside the build. Applying a batch never changes release flags.
export function prepareScriptBatch(queue, language, limit = 100) {
  if (!["bo","ii"].includes(language)) throw Error("Unsupported batch language");
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 500) throw Error("Invalid batch size");
  if (!Array.isArray(queue)) throw Error("Missing reader queue");
  const seen = new Set();
  const units = [];
  for (const unit of [...queue].sort((a,b)=>a.priority-b.priority||(b.pages?.length??0)-(a.pages?.length??0)||a.source.localeCompare(b.source))) {
    if (typeof unit.source !== "string" || unit.id !== createHash("sha256").update(unit.source).digest("hex") ||
        !Array.isArray(unit.pages) || !unit.pages.length || seen.has(unit.id)) throw Error("Invalid or duplicate source unit");
    seen.add(unit.id);
    if (unit.locales?.[language] !== "pending") continue;
    if (units.length < limit) units.push({id:unit.id,source:unit.source,pages:unit.pages,priority:unit.priority});
  }
  return {version:1,language,units};
}
export function applyScriptBatch(catalog, batch, results) {
  if (batch?.version !== 1 || !["bo","ii"].includes(batch.language) || !Array.isArray(batch.units) ||
      !Array.isArray(results) || !results.length) throw Error("Invalid translation batch");
  const language=batch.language, native=language==="bo"?/[\u0F00-\u0FFF]/u:/[\uA000-\uA48F]/u;
  const allowed=new Map();
  for (const unit of batch.units) {
    if (typeof unit.source!=="string" || !unit.source.trim() || unit.id!==createHash("sha256").update(unit.source).digest("hex") || allowed.has(unit.id))
      throw Error("Invalid batch source identity");
    allowed.set(unit.id,unit.source);
  }
  const next=structuredClone(catalog), additions=next.locales[language].entries;
  const keys=new Set([...additions.map(x=>x.en),...Object.keys(scriptReadingCatalog().phrases[language])]), used=new Set();
  for (const row of results) {
    const source=allowed.get(row.id);
    if (!source || source!==row.source || used.has(row.id) || keys.has(source) ||
        typeof row.text!=="string" || !native.test(row.text) || row.text===source ||
        /[<>]/.test(row.text) || (language==="ii" && /[\u0F00-\u0FFF]/u.test(row.text)) ||
        (language==="bo" && /[\uA000-\uA48F]/u.test(row.text)))
      throw Error("Invalid, stale, duplicate or already translated result");
    used.add(row.id); keys.add(source);
    additions.push({en:source,text:row.text.trim(),status:"ai-draft",source:null,nativeReview:"pending",sourceDetail:"Exact-source batch translation of public reader copy; contextual and native review pending."});
  }
  next.version++;
  return next;
}

import { readFileSync } from "node:fs";
const catalog = JSON.parse(readFileSync(new URL("../data/reader-script-locales.json", import.meta.url), "utf8"));
export function scriptLocales() {
  const result = {};
  for (const [lang, locale] of Object.entries(catalog.locales)) {
    const seen = new Set();
    result[lang] = {};
    if (lang === "yi-yunnan" && locale.entries.length) throw Error("Yunnan glyph mapping must be verified before adding entries");
    const native = lang === "ii" ? /[\uA000-\uA48F]/u : /[\u0F00-\u0FFF]/u;
    for (const entry of locale.entries) {
      if (!entry.en || !native.test(entry.text) || seen.has(entry.en) ||
          !["attested", "ai-draft"].includes(entry.status) || entry.nativeReview !== "pending" ||
          (entry.status === "attested" && !entry.source?.startsWith("https://"))) {
        throw Error("Invalid script translation seed: " + lang + " / " + entry.en);
      }
      seen.add(entry.en);
      result[lang][entry.en] = entry.text;
    }
  }
  return result;
}
// The preview inventory exposes provenance separately from the displayed text.
export function scriptLocaleMetadata() {
  scriptLocales(); // validate catalog before exporting metadata
  return Object.fromEntries(Object.entries(catalog.locales).map(([lang, locale]) => [lang,
    Object.fromEntries(locale.entries.map(({en,status,nativeReview,source,sourceDetail}) => [en,
      {status,nativeReview,...(source ? {source} : {}),...(sourceDetail ? {sourceDetail} : {})}]))
  ]));
}
export function scriptPreviewEnabled(context = process.env.CONTEXT) {
  // Draft editions stay in preview until the translation work is ready for public release.
  return context === "deploy-preview";
}
export function integrateScriptLocales(source, context) {
  const marker = "const scriptLocalePhrases = {};";
  const gate = "const scriptLocalePreview = false;";
  if (!source.includes(marker) || !source.includes(gate)) throw Error("Script locale integration markers changed");
  return source.replace(marker, () => "const scriptLocalePhrases = " + JSON.stringify(scriptLocales()) + ";")
    .replace(gate, () => "const scriptLocalePreview = " + scriptPreviewEnabled(context) + ";");
}


// Explicit historical record IDs and source-title cues; ordinary glosses only, never author-note translations.
const historicalBo = {"24527":["land","land，土地","ས་གཞི།"],"7139":["line","line，联线","ཐིག"],"899":["listen","listen，听","ཉན་པ།"],"14786":["mayor","mayor，市长","གྲོང་སྤྱི།"],"3025":["message","message，信息","འཕྲིན་བརྡ།"],"3090":["moment","moment，瞬间","སྐད་ཅིག"],"14978":["note","note，筆记","ཟིན་བྲིས།"],"3193":["open","open，开","ཁ་ཕྱེ་བ།"],"3928":["pass","pass，通过","བརྒྱུད་པ།"],"16469":["passion","passion，热情","དགའ་མོས།"],"3333":["place","place，地盘","གནས་ས།"],"2924":["promise","promise，保证","ཁས་ལེན།"],"23826":["question","question，問题","དྲི་བ།"],"10785":["rescue","rescue，救援","སྐྱོབ་རོགས།"],"11677":["rest","rest，歇xie","ངལ་གསོ།"],"1231":["rose","rose，玫瑰花","སེ་མེ་ཏོག"],"2920":["see","see，看见","མཐོང་བ།"],"3206":["send","send，送","གཏོང་བ།"],"22210":["skin","skin，皮肤","པགས་པ།"],"826":["sky","sky，天","ནམ་མཁའ།"],"23438":["speed","speed，速度","མགྱོགས་ཚད།"],"36395":["speed","speed，速度","མགྱོགས་ཚད།"],"2110":["believe","believe，相信","ཡིད་ཆེས་པ།"],"15578":["boat","boat，船","གྲུ།"],"4255":["chain","chain，链","ལྕགས་ཐག"],"31798":["color","color，颜色","ཁ་དོག"],"1239":["create","create，创造","གསར་སྐྲུན།"],"15393":["cycle","cycle，循环","འཁོར་རྒྱུན།"],"11164":["desert","desert，荒漠","བྱེ་ཐང་།"],"16395":["door","door，门","སྒོ།"],"10846":["duration","duration，期间","དུས་ཡུན།"],"1169":["ear","ear，耳er","རྣ་བ།"],"22296":["equip","equip，装备","སྒྲིག་ཆས་སྤྲོད་པ།"],"22190":["exchange","exchange，交换","བརྗེ་རེས་"],"18612":["exist","exist，存在","ཡོད་པ།"],"5314":["face","face，脸","གདོང་།"],"36375":["fear","fear，畏惧","སྐྲག་པ།"],"22235":["fire","fire，火","མེ།"],"975":["fly","fly，飞","འཕུར་བ།"],"11620":["food","food，食物","ཟས།"],"5370":["future","future，将来","མ་འོངས་པ།"],"4626":["guide","guide，指南","སྣེ་ཁྲིད་ལམ་སྟོན།"],"494":["happy","happy, 幸福","དགའ་བ།"],"3238":["hope","hope，希望","རེ་བ།"],"2828":["imagination","imagination，想象","ཡིད་ཀྱི་འཆར་སྣང་།"],"3637":["imagine","imagine，想象","ཡིད་ལ་བསམ་པ།"],"11208":["add","add，加","ཁ་སྣོན་བྱེད་པ།"],"11228":["advice","advice，建议","བསླབ་བྱ།"],"12226":["agree","agree，同意","མོས་མཐུན།"],"11332":["annoy","annoy，烦扰","སུན་པོ་བཟོ་བ།"],"11663":["support","support，支持","རྒྱབ་སྐྱོར།"],"1237":["think","think","བསམ་པ།"],"5660":["thousand","thousand，千","སྟོང་།"],"876":["tree","tree，树","ཤིང་། ལྗོན་ཤིང་།"],"14909":["voice","voice，嗓音","སྐད་སྒྲ།"],"22205":["wall","wall，墙","གྱང་།"],"2075":["water","water，水","ཆུ།"]};
export function historicalTibetanGloss(record, context = process.env.CONTEXT) {
  if (!scriptPreviewEnabled(context) || record.pending?.length || record.decision === "quotation-held") return null;
  const cue = historicalBo[String(record.id)];
  if (!cue || cue[0] !== record.word || !record.original_title?.startsWith(cue[1])) return null;
  return cue[2];
}

import { semanticStructureTranslations, originalChineseStructures } from "./reader-semantic-structure-translations.mjs";
import { legacyMeaningsEnglish } from "./reader-legacy-meaning-translations.mjs";

const terms = {
  Historical: "历史", "Phonetic-Semantic": "语音—语义", Cognitive: "认知", Speculative: "推测",
  Published: "已发表", Reviewed: "已审核", Draft: "草稿", Candidate: "候选", Supported: "有依据支持",
  Established: "已确立", "Not evaluated": "未评估", Unestablished: "尚未确立", "Not claimed": "未提出主张",
  Interpretive: "解释性", Rejected: "已驳回", Unrated: "未评级", Unknown: "未知",
  Pending: "待定", "Under review": "审核中", "Speculative/Testable": "推测／可检验",
  "Phonetic-Semantic Candidate": "语音—语义候选", "Rejected / Raw Research": "已驳回／原始研究",
  Untested: "未检验", "Tested-Inconclusive": "已检验，无法判断", "Planned / Not run": "已规划／未进行",
  High: "高", Medium: "中", Low: "低", low: "低", "English / Romanized name": "英语／罗马字转写名",
  English: "英语", French: "法语", Chinese: "中文", "Chinese name": "中文名称",
  "Not present": "未收录", "Preserved from legacy note": "保留自旧笔记",
  "Source material / Active Association": "来源资料／主动联系",
  "Related literature in abdomen entry": "相关文学材料见 abdomen 词条",
  "Author text preserved": "保留作者文本", "Source material": "来源资料",
  "Author-proposed / Cognitive association": "作者提议／认知关联",
  "not linked": "未关联", "A–Z": "按字母顺序", "Stroke order": "按笔画顺序",
  "production candidate": "生产候选", "standard-translation": "通用译义",
  "Candidate / scoped comparison; legacy observations in Research": "候选／限定比较；旧观察保留于研究资料",
  "Layered: Established + Interpretive": "分层：已确立＋解释性",
  "Reviewed comparison; Featured Pending": "比较已审核；精选映射待定",
  "Historical semantic abstraction; independent of consonant-group mapping": "历史语义抽象；独立于辅音组映射",
  "Source-backed history; cross-language candidate remains limited": "历史有来源支持；跨语言候选仍有范围限制",
  "Candidate; fire imagery separately classified": "候选；火的意象另行分类",
  ONE: "一", "TURN / TURNED": "转动／转过", "WHOLE / ENTIRE / ALL TOGETHER": "整体／全部／合在一起",
};

const extra = [
  ["Standard semantic mapping; Featured is independently selected.", "通用语义映射，精选映射另行选定。"],
  ["English light (brightness) ← Middle English light ← Old English lēoht/līht, inherited Germanic; deeper reconstructed *leuk- family. French lumière ← Christian Latin luminaria (plural of luminare), related to lumen. Latin lux is a related family member, NOT an intermediate ancestor of lumière. Chinese 籁 has its own instrument/sound senses.", "英语 light（亮光）← 中古英语 light ← 古英语 lēoht/līht，属日耳曼语继承词，更深层为重构的 *leuk- 词族。法语 lumière ← 基督教拉丁语 luminaria（luminare 的复数），与 lumen 有关。拉丁语 lux 属于相关词族，未进入 lumière 的中间祖先链。汉字「籁」有自身的乐器及声音义。"],
  ["light /laɪt/ and 籁 lài show limited segmental resemblance; brightness and sound differ. French lumière /ly.mjɛʁ/ is a separate, weaker phonetic observation. No Featured winner or historical relation follows.", "light /laɪt/ 和「籁」lài 的音段有限相似，亮光与声音分属不同意义。法语 lumière /ly.mjɛʁ/ 属于独立、较弱的语音观察。未据此选出精选映射或推断历史关系。"],
  ["The author’s LIGHT ↔ SOUND / MUSIC association is literary motivation, not a validated cognitive law.", "作者的 LIGHT ↔ SOUND／MUSIC 联想属于文学动机，尚未验证为认知规律。"],
  ["Rejected / Raw Research: 甲 jiǎ, Cantonese gaap3, has no supported ONE/indefinite-article mapping. The legacy gaa3 reading is unverified; exact original locality/audio Pending.", "已驳回／原始研究：「甲」jiǎ，粤语 gaap3，与 ONE 或不定冠词的映射没有支持。旧记录中的 gaa3 尚未核验，确切原始地点和音频待核。"],
  ["Numeral, classifier and indefiniteness remain separate. a teacher → 老师：可以不出现“一”。 三个人 / 这个人都有量词“个”，不能推出“个”等于a。 Numeral、classifier、indefiniteness分别处理；不声称两种语言具有相同语法化年表。", "数词、量词和不定性分开处理。a teacher → 老师，可以不出现「一」。「三个人」和「这个人」均有量词「个」，无法据此得出「个」等于 a。未主张两种语言具有相同语法化年表。"],
  ["Old English abufan (a- + bufan; bufan from be- + ufan) → Middle English above/aboven → above. Over is a related Germanic comparison, not an intervening ancestor.", "古英语 abufan（a- + bufan；bufan 源自 be- + ufan）→ 中古英语 above/aboven → above。over 是相关的日耳曼语比较项，未进入中间祖先链。"],
  ["Latin forma → Anglo-French furme/forme → Middle English forme → English form. Farm instead follows ferme/fermer ← Latin firmare/firmus; it is not a stage in this form lineage.", "拉丁语 forma → 盎格鲁法语 furme/forme → 中古英语 forme → 英语 form。farm 属于 ferme/fermer ← 拉丁语 firmare/firmus 的另一条历史链。"],
  ["horse → 马 → 午 → 火", "马（horse）→ 马 → 午 → 火"],
  ["Latin premere / its frequentative pressare → Anglo-French presser → English press. French pression is a related nominal branch, not an obligatory ancestor. The enlistment homograph (press into service) has a separate prest history and is outside this selected lexical identity.", "拉丁语 premere 及其反复体 pressare → 盎格鲁法语 presser → 英语 press。法语 pression 是相关名词旁支，无须设为祖先。征募义同形词（press into service）另有 prest 历史，超出所选词汇身份。"],
  ["Noun: Latin signum → Anglo-French signe → Middle English signe → sign. Verb: Latin signare, derived from signum, → Anglo-French signer → English sign. Cognition follows Latin cognitio; the observed ign/ogn strings do not establish a shared root here. Deeper signum etymology remains uncertain.", "名词：拉丁语 signum → 盎格鲁法语 signe → 中古英语 signe → sign。动词：由 signum 派生的拉丁语 signare → 盎格鲁法语 signer → 英语 sign。cognition 来自拉丁语 cognitio；观察到的 ign/ogn 字符串在此不足以确立共同词根。signum 更深层词源仍不确定。"],
];

const interfaceLabels = [
  ["Source refs · 来源：", "Source references:", "来源引用："], ["References · 参考：", "References:", "参考："],
  ["Media · 媒体：", "Media:", "媒体："], ["Author · 作者：", "Author:", "作者："],
  ["Author source/raw note · 作者原始研究笔记", "Author source or raw note", "作者原始研究笔记"],
  ["Open published/editorial page · 打开词条页面 →", "Open the entry page →", "打开词条页面 →"],
  ["Type · 类型：", "Type:", "类型："], ["Supporting cases · 支持案例：", "Supporting cases:", "支持案例："],
  ["Counterexamples / limits · 反例／边界：", "Counterexamples and limits:", "反例与边界："],
  ["Experiment · 实验：", "Experiment:", "实验："], ["Result · 结果：", "Result:", "结果："],
  ["Open record · 查看记录 →", "Open record →", "查看记录 →"],
  ["Etymological relation · 词源关系", "Etymological relation", "词源关系"],
  ["Semantic/speculative association · 语义／推测联想", "Semantic or speculative association", "语义或推测联想"],
  ["Relation type · 关系类型：", "Relation type:", "关系类型："], ["Family · 词族：", "Family:", "词族："],
  ["Standard translation · 标准翻译", "Standard translation", "通用译义"],
  ["Latin decomposition · 拉丁语拆解", "Latin decomposition", "拉丁语拆解"],
  ["Semantic primitives · 语义原语", "Semantic primitives", "语义原语"],
  ["Chinese structural candidates · 汉语结构候选", "Chinese structural candidates", "汉语结构候选"],
  ["Geometry / Cognitive · 几何／认知", "Geometry and cognition", "几何与认知"],
  ["Traditional Chinese · 中文传统构词", "Traditional Chinese construction", "中文传统构词"],
  ["Reader note · 读者说明：", "Reader note:", "读者说明："],
  ["Named Entity / Literary Entry · 专名／文学词条", "Named Entity / Literary Entry", "专名／文学词条"],
  ["Language Book Entry · 语言书词条", "Language Book Entry", "语言书词条"],
  ["Named Entity Forms · 专名形式", "Named Entity Forms", "专名形式"],
  ["Primary Mapping · 主要 Mapping", "Primary Mapping", "主要映射"],
  ["Forms identify the same proper-named place; reported name meanings remain source-attributed evidence. · 不同形式指向同一专名地点；名称释义保留来源归属。", "Forms identify the same named place. Name meanings retain source attribution.", "各形式指向同一个专名地点，名称释义保留出处。"],
  ["One source word → one primary Chinese mapping. Historical etymology is not embedded here. · 一个来源词 → 一个主要汉语 Mapping；历史词源不嵌入此对象。", "One source word has one primary Chinese mapping. Historical etymology is recorded separately.", "每个来源词有一个主要中文映射，历史词源另行记录。"],
  ["Mapping Status · 映射", "Mapping status", "映射状态"], ["Mapping Level · 层级", "Mapping level", "映射层级"],
  ["Historical Relation · 历史关系", "Historical relation", "历史关系"],
  ["Modern-form observations do not establish regular sound change or cognacy. · 现代词形观察不建立规律音变或同源关系。", "Modern forms alone do not establish regular sound change or cognacy.", "仅凭现代词形不能确立规律音变或同源关系。"],
  ["Observation · 观察", "Observation", "观察"], ["No phonetic observation recorded · 未记录语音观察", "No phonetic observation recorded", "未记录语音观察"],
  ["Translation, documented morphology, semantic candidates and cognitive geometry stay independently labelled. · 翻译、可证构词、语义候选与认知几何保持独立标记。", "Translation, documented morphology, semantic candidates and cognitive geometry have independent labels.", "翻译、可证构词、语义候选及认知几何分别标注。"],
  ["A comparable conceptual model, independently classified. · 可计算比较的概念模型，独立分类。", "A comparable conceptual model with its own classification.", "可比较的概念模型，独立分类。"],
  ["Etymological relations and semantic/speculative associations carry different labels. Similar spelling is not a root. · 词源关系与语义／推测联想使用不同标签；拼写相似不等于同根。", "Etymological relations and semantic or speculative associations have separate labels. Spelling resemblance alone does not establish a root.", "词源关系与语义或推测联想分别标注。拼写相似不能单独证明同根。"],
  ["Consonantal, root, vowel and other candidate rules remain individually graded. · 辅音、词根、元音及其他候选规则逐条分级。", "Consonantal, root, vowel and other candidate rules are graded individually.", "辅音、词根、元音及其他候选规则逐条分级。"],
  ["An experiment tests a linked hypothesis; it does not inherit publication status. · 实验检验关联假说，不继承发表状态。", "An experiment tests a linked hypothesis and has its own publication status.", "实验检验关联假说，发表状态独立记录。"],
  ["Not tested; absence is not negative evidence. · 尚未测试；没有实验不等于反证。", "Untested. There is no experimental result to count as negative evidence.", "尚未检验，当前没有可作为反证的实验结果。"],
  ["Literature is preserved and searchable, but explicitly excluded from historical evidence. · 文学内容被保留并可检索，但明确排除于历史证据之外。", "Literature remains searchable and is excluded from historical evidence.", "文学内容保留且可检索，排除于历史证据之外。"],
  ["No proposition recorded · 未记录命题", "No proposition recorded", "未记录命题"],
  ["Prose · 散文：", "Prose:", "散文："], ["Poem/lyrics · 诗／歌词：", "Poems or lyrics:", "诗或歌词："],
  ["Archive · 档案：", "Archive:", "档案："], ["Historical evidence: no", "Historical evidence: no", "历史证据：无"],
  ["Unknown provenance remains unknown; it is never guessed. · 未知来源保持 unknown，不作猜测。", "Unknown provenance stays explicitly marked as unknown.", "未知来源明确标为未知。"],
  ["Research tracks / source history · 独立研究轨与源语词史", "Research tracks and source history", "独立研究轨与源语词史"],
  ["Counterexamples / Literature · 反例与文学层", "Counterexamples and literature", "反例与文学层"],
  ["Sources / original observations · 来源与原始观察", "Sources and original observations", "来源与原始观察"],
];

export function recordedPinyin(entry, term) {
  const historical = entry.legacy?.primary_chinese_mapping;
  const featured = entry.featured_mapping;
  const readings = [
    ...(entry.languages || []).filter(form => form.code === "zh-Hans"),
    entry.primary_mapping?.target,
    { word: featured?.target, pronunciation: featured?.reading },
    { word: historical?.chinese_form, pronunciation: historical?.pinyin },
  ];
  for (const form of readings) {
    if (!form?.word || !form.pronunciation) continue;
    const words = form.word.split(/\s*[／/]\s*/);
    const index = words.indexOf(term);
    const pronunciations = form.pronunciation.split(/\s*[／/]\s*/);
    if (index < 0 || (words.length > 1 && words.length !== pronunciations.length)) continue;
    const reading = pronunciations[index].split(/\s*[(\[]/)[0].trim();
    if (!/^(?:not|unknown|unrecorded|pending)\b/i.test(reading) && pinyinKey(reading)) return reading;
  }
  return "";
}

export function pinyinKey(reading) {
  const key = reading.toLowerCase().normalize("NFD")
    .replace(/u\u0308/g, "v")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\s'’·.…-]/g, "");
  return /^[a-z]+$/.test(key) ? key : "";
}

function renderReaderLanguageBrowse() {
  const groups = dataset ? UnilanguageData.languageForms(dataset) : [];
  const byId = new Map((dataset?.entries || []).map(entry => [entry.id, entry]));
  for (const record of production.activeRecords(sources.corpus)) {
    const code = ({ English: "en", French: "fr" })[record.baseline_record?.source_language];
    const group = groups.find(item => item.code === code);
    if (group && !group.forms.some(form => UnilanguageData.normalize(form.term) === UnilanguageData.normalize(record.source_word))) {
      group.forms.push({ term: record.source_word, role: "production candidate", slug: record.candidate_id });
    }
  }

  const renderButtons = forms => '<div class="language-form-list">' + forms.map(form => {
    const identity = production.resolve(dataset, sources.corpus, form.term).candidateId || form.slug;
    const reading = form.reading ? ' <small lang="zh-Latn-pinyin">' + escapeHtml(form.reading) + '</small>' : "";
    return '<button type="button" data-language-form="' + escapeHtml(form.term) +
      '" title="' + escapeHtml(identity) + " · " + escapeHtml(form.role) + '">' + escapeHtml(form.term) + reading + '</button>';
  }).join("") + "</div>";
  ui.languageGroups.innerHTML = groups.map(group => {
    const chinese = group.code === "zh-Hans";
    const alphabet = new Intl.Collator(chinese ? "en" : group.code, { sensitivity: "base" });
    const forms = group.forms.map(form => {
      const reading = chinese ? recordedPinyin(byId.get(form.recordId), form.term) : "";
      return { ...form, reading, key: chinese ? pinyinKey(reading) : form.term };
    });
    const ordered = forms.filter(form => form.key).sort((a, b) =>
      alphabet.compare(a.key, b.key) || (a.recordId || a.slug).localeCompare(b.recordId || b.slug, "en"));
    const missing = forms.filter(form => !form.key).sort((a, b) => a.recordId.localeCompare(b.recordId, "en"));
    const id = "language-" + group.code;
    const alphabetLetters = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
    const byLetter = new Map();
    for (const form of ordered) {
      const initial = form.key.normalize("NFD").replace(/\p{M}/gu, "").trim()[0]?.toUpperCase();
      const letter = alphabetLetters.includes(initial) ? initial : "other";
      if (!byLetter.has(letter)) byLetter.set(letter, []);
      byLetter.get(letter).push(form);
    }
    const anchor = letter => "mapper-letter-" + group.code + "-" + letter;
    const navigation = '<nav class="mapper-letter-nav" aria-labelledby="' + id + '-nav"><h4 class="reader-visually-hidden" id="' +
      id + '-nav">' + term(group.label) + ' A–Z</h4><ul>' + alphabetLetters.map(letter =>
        '<li>' + (byLetter.has(letter)
          ? '<a href="#' + anchor(letter) + '">' + letter + '</a>'
          : '<span aria-hidden="true">' + letter + '</span>') + '</li>').join("") + '</ul></nav>';
    const letterGroups = [...alphabetLetters, "other"].filter(letter => byLetter.has(letter)).map(letter =>
      '<div class="mapper-letter-group"><h4 id="' + anchor(letter) + '" tabindex="-1">' +
      (letter === "other" ? term("Other recorded forms") : letter) + '</h4>' + renderButtons(byLetter.get(letter)) + '</div>').join("");
    return '<section class="language-group" aria-labelledby="' + id + '"><h3 id="' + id + '">' +
      term(group.label) + '<small>' + term(chinese ? "Pinyin A–Z" : "A–Z") + '</small></h3>' +
      navigation + letterGroups + (missing.length ? '<div class="language-missing" role="group" aria-labelledby="' + id +
        '-missing"><h4 id="' + id + '-missing">' + term("Pronunciation pending") + '</h4>' + renderButtons(missing) + '</div>' : "") +
      '</section>';
  }).join("");
  ui.languageGroups.querySelectorAll("[data-language-form]").forEach(button =>
    button.addEventListener("click", () => runLookup(button.dataset.languageForm)));
}

export function localizeLegacyMapper(source, bilingual) {
  for (const [old, en, zh] of interfaceLabels) {
    const html = bilingual(en, zh);
    source = source.replaceAll(JSON.stringify(old), () => JSON.stringify(html))
      .replaceAll(old, () => html);
  }
  const original = 'const localized = (value) => value ? `<span data-reader-text><span lang="en">${escapeHtml(value.en)}</span><span class="reader-separator"> · </span><span lang="zh-Hans">${escapeHtml(value["zh-Hans"])}</span></span>` : "Unknown · 未知";';
  if (!source.includes(original)) throw new Error("Mapper localized-prose renderer changed");
  source = source.replace(original, () => [
    "const readerTerms = " + JSON.stringify(Object.fromEntries([
      ...Object.entries(terms).map(([en, zh]) => [en, bilingual(en, zh)]),
      ["English｜英语", bilingual("English", "英语")],
      ["中文｜Chinese", bilingual("Chinese", "中文")],
      ["Français｜法语", bilingual("French", "法语")],
      ["Pinyin A–Z", bilingual("Pinyin A–Z", "按拼音 A–Z")],
      ["Pronunciation pending", bilingual("Pronunciation pending", "待补读音")],
      ["Other recorded forms", bilingual("Other recorded forms", "其他已记录词形")],
      ...semanticStructureTranslations.map(([key, [en, zh]]) => [key, bilingual(en, zh)]),
      ...[...originalChineseStructures].map(([zh, en]) => [zh, bilingual(en, zh)]),
    ])) + ";",
    "  const readerProse = " + JSON.stringify(Object.fromEntries(extra)) + ";",
    "  const englishMeanings = " + JSON.stringify(legacyMeaningsEnglish) + ";",
    '  const term = value => Object.hasOwn(readerTerms, value) ? readerTerms[value] : escapeHtml(value);',
    '  const localized = value => {',
    '    if (!value) return term("Unknown");',
    '    const zh = value.en === value["zh-Hans"] ? readerProse[value.en] || value["zh-Hans"] : value["zh-Hans"];',
    '    return `<span data-reader-text${zh === value["zh-Hans"] ? " data-reader-original-copy" : ""}><span lang="en">${escapeHtml(value.en)}</span><span class="reader-separator"> · </span><span lang="zh-Hans">${escapeHtml(zh)}</span></span>`;',
    '  };',
  ].join("\n"));
  source = source.replace("localized(mapping.meaning)", 'localized({ ...mapping.meaning, en: englishMeanings[entry.slug] || mapping.meaning.en })');
  source = source.replaceAll(/\${escapeHtml\((track\.(?:status|confidence)|item\.(?:status|confidence|primitive)|(?:literature|entry\.semantic_structure|entry\.source)\.status|mapping\.(?:source|target)\.language|group\.(?:label|sortLabel)|entry\.entry_status|value|name)\)}/g,
    (_, field) => '${term(' + field + ')}');
  source = source.replace('${escapeHtml(entry.semantic_structure.relation)}', '${term(entry.semantic_structure.relation)}');
  source = source.replaceAll('${escapeHtml(item.status || "Not evaluated")}', '${term(item.status || "Not evaluated")}')
    .replaceAll('${escapeHtml(item.confidence || "Unknown")}', '${term(item.confidence || "Unknown")}');
  const browse = /  function renderLanguageBrowse\(\) \{[\s\S]*?\n  \}/;
  if (!browse.test(source)) throw new Error("Mapper language index renderer changed");
  const lookupHistory = 'const url = new URL(production.mapperUrl(query, identity), window.location.href); history.replaceState(null, "", url);';
  if (!source.includes(lookupHistory)) throw new Error("Mapper lookup history changed");
  source = source.replace(lookupHistory, `const url = new URL(production.mapperUrl(query, identity), window.location.href);
    const hash = window.location.hash;
    if (hash.startsWith("#mapper-letter-") && document.getElementById(hash.slice(1))) url.hash = hash;
    history.replaceState(null, "", url);`);
  const initLookup = 'runLookup(params.has("q") ? params.get("q") : "at", {domain:params.get("domain"), candidateId:params.get("candidateId"), legacyId:params.get("legacyId")});';
  if (!source.includes(initLookup)) throw new Error("Mapper initialization lookup changed");
  source = source.replace(initLookup, initLookup + `
      if (window.location.hash.startsWith("#mapper-letter-")) {
        document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
      }`);
  return source.replace(browse, () => [recordedPinyin, pinyinKey, renderReaderLanguageBrowse]
    .map(render => render.toString()).join("\n").replace("function renderReaderLanguageBrowse(", "function renderLanguageBrowse("));
}

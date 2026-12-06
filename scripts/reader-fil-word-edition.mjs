// The FIL archive keeps the printed-source gaps and the two independent
// assessments for each of its five rows. Links and exact lexical forms are
// extracted from the archived entry while the surrounding prose is localized.
const rows = [
  ["线 xiàn", "A thin, flexible strand made from silk, cotton, hemp, metal or similar material.", "细长柔软的丝、棉、麻、金属等制成物",
    "Candidate / shortlisted", "候选／入围", "Direct", "直接",
    "Weak. French /f/ and Mandarin x /ɕ/, /i/ and /jɛn/, and final /l/ and /n/ differ. Both are one syllable.", "弱。法语 /f/ 与普通话 x /ɕ/、/i/ 与 /jɛn/、词尾 /l/ 与 /n/ 均有差异。两者均为单音节。",
    "Geometric lines and routes depend on construction. The candidate does not cover every metaphorical sense of fil.", "几何线、线路等另按构式；不覆盖 fil 全部隐喻。"],
  ["丝 sī", "Silk or a fine filament.", "蚕丝；丝状细物",
    "Candidate / shortlisted", "候选／入围", "Partial", "部分",
    "Weak. /f/ differs from /s/. French /i/ differs from the Mandarin syllabic apical vowel. Final /l/ is absent.", "弱。/f/ 和 /s/ 有别；法语 /i/ 与普通话舌尖元音有别，并且后者无词尾 /l/。",
    "Silk is a subtype of material and does not translate every use of fil.", "蚕丝是材料子类，不能将每个 fil 都译为「丝」。"],
  ["缕 lǚ", "Thread or a long, slender strand.", "线；细长线状物",
    "Candidate / reserved", "候选／保留", "Direct", "直接",
    "Weak. Mandarin initial /l/ is not a positional match for French final /l/. /y/ differs from /i/ and /f/ is absent.", "弱。普通话词首 /l/ 与法语词尾 /l/ 的位置不同；/y/ 与 /i/ 有别，并且普通话词形无 /f/。",
    "Compare the noun sense. The classifier function in 一缕 does not automatically transfer to fil.", "比较名词义。「一缕」的量词功能不能无条件移给 fil。"],
  ["肥 féi", "Containing much fat or fat in build.", "脂肪多；肥胖",
    "Sound control / rejected", "语音对照／已驳回", "Mismatch", "不匹配",
    "Partial. Only /f/ is shared; /ei/ differs from /i/ and French /l/ is unmatched.", "部分。仅共享 /f/；/ei/ 与 /i/ 有别，法语 /l/ 无对应。",
    "The initial /f/ does not establish THREAD meaning.", "同有词首 /f/ 不提供 THREAD 语义依据。"],
  ["细丝 xì sī", "A thin filament.", "细的丝状物",
    "Meaning control / reserved", "语义对照／保留", "Partial", "部分",
    "Weak. Two Mandarin syllables versus one French syllable, with no matching /f/ or final /l/.", "弱。普通话为双音节，法语为单音节；/f/ 和词尾 /l/ 无对应。",
    "Compositional meaning. Covers fine filaments only, excluding wire and other figurative senses.", "组合义，仅涵盖细丝子类，不涵盖金属丝或其他隐喻义。"],
];

const stages = [
  ["filum", "Latin · Classical Latin. THREAD / FILAMENT. Literal and figurative uses. Mediated evidence of an attested form. Chinese mapping not selected.", "拉丁语 · 古典拉丁语。线／丝状物，有字面用法及隐喻用法。书证通过间接来源查阅。未选定中文映射。"],
  ["fil", "Old French · Attested by the 12th century. THREAD / fine strand and medieval figurative sequence or continuity. Mediated evidence of an attested form. Chinese mapping not selected.", "古法语 · 12 世纪已有书证。线／细丝，中世纪已有表示先后或连续的隐喻义。书证通过间接来源查阅。未选定中文映射。"],
  ["fil", "French · Modern reference. THREAD / WIRE / FILAMENT. LINE / CONTINUITY in context. Mediated evidence of an attested form.", "法语 · 现代参照。线／金属丝／丝状物；特定语境表示线条／连续。书证通过间接来源查阅。"],
];

const trace = [
  "Focused review on 2026-09-20. The specific online entries or word histories were checked; some CNRTL history was obtained from indexed text. No historical IPA is supplied without a source.",
  "2026-09-20 专项核验。核对具体在线条目或词史；部分 CNRTL 词史通过索引文本查阅。不提供没有来源的历史国际音标。",
];
const mainland = [
  "Modern reading and scoped sense via a mediated online source. The exact Mainland print edition, page and earliest attestation are pending. The 國語辭典 section is excluded.",
  "现代读音及限定词义经在线资料间接查阅。中国大陆纸本的确切版次、页码及最早书证待核。未采用「國語辭典」栏目。",
];

export function filWordEdition(archive, escapeHtml) {
  const records = [...archive.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)];
  const originalLink = (label, text = label) => {
    const href = records.find(item => item[2] === label)?.[1];
    if (!href) throw new Error("FIL archive source changed: " + label);
    return '<a href="' + escapeHtml(href.replaceAll("&amp;", "&")) + '">' + text + "</a>";
  };
  return ["en", "zh-Hans"].map((locale, index) => {
    const t = (en, zh) => index ? zh : en;
    const p = (en, zh) => "<p>" + t(en, zh) + "</p>";
    const section = (en, zh, body) => '<section class="word-section section"><h3>' + t(en, zh) + "</h3>" + body + "</section>";
    const candidateTable = '<div class="table-wrap"><table><thead><tr>' +
      ["Chinese form｜中文词形", "Stage / sense｜阶段与义项", "Role / decision｜角色及决定", "Semantic fit｜语义契合度", "Phonetic fit｜语音契合度", "Limits｜限制"]
        .map(label => "<th>" + label.split("｜")[index] + "</th>").join("") + '</tr></thead><tbody>' +
      rows.map(([form, en, zh, roleEn, roleZh, semEn, semZh, phEn, phZh, scopeEn, scopeZh]) =>
        '<tr><th scope="row">' + form + "</th>" + ["FL3 · " + t(en, zh), t(roleEn, roleZh), t(semEn, semZh), t(phEn, phZh), t(scopeEn, scopeZh)]
          .map(cell => "<td>" + cell + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";
    const history = "<ol>" + stages.map(([form, en, zh]) => "<li><strong>" + form + "</strong> — " + t(en, zh) + "</li>").join("") + "</ol>";
    const sourceList = "<ul>" +
      ["CNRTL/TLFi: fil", "CNRTL/TLFi: filière", "Académie française: fille"].map(label => "<li>" + originalLink(label) + " — " + trace[index] + "</li>").join("") +
      "<li>" + t("Final Tier D Batch 1 — focused Discovery and editorial freeze. Codex delegated review limited to approved conditional implementation scope and provides no independent historical proof.",
        "最终 D 层第 1 批 — 专项发现与编辑冻结。Codex 受托审查限于获批的有条件实施范围，不构成独立历史证据。") + "</li>" +
      ["线", "丝", "缕", "肥"].map(form => "<li>" + originalLink("汉典：" + form + "（基本／详细解释）") + " — " + mainland[index] + "</li>").join("") +
      "<li>" + t("Editorial semantic control: 细丝. Compositional comparison for the standard translation. A dedicated printed entry is pending.",
        "编辑语义对照：细丝。作为通用译义的组合语义对照，专门的纸本条目待核。") + "</li></ul>";
    const roots = p("fil comes from filum. filière was derived from fil. fille comes from filia and belongs outside the THREAD chronology. 线, 丝 and 缕 have distinct usage limits.",
      "fil 源于 filum，filière 派生自 fil。fille 源于 filia，女孩义不进入「线」的历史链。线、丝、缕各有用法限制。");
    const id = "reading-" + locale + "-research-evidence";
    const picks = ["线 xiàn", "丝 sī"].map((form, item) => '<article class="classification-object diachronic-stage-card" data-stage="FL3">' +
      "<h4>fil · " + t("THREAD / WIRE / FILAMENT; LINE / CONTINUITY in context", "线／金属丝／丝状物；语境中的线条／连续") + "</h4>" +
      p("French · Modern reference", "法语 · 现代参照") + "<p><strong>" + t("Stage candidate: ", "阶段候选：") + form + "</strong></p>" +
      p("Semantic fit: " + (item ? "partial" : "direct") + " · Phonetic fit: weak · Historical relation: not claimed",
        "语义契合度：" + (item ? "部分" : "直接") + " · 语音契合度：弱 · 历史关系未提出主张") +
      p("Semantic shortlist only. Featured mapping remains pending.", "仅列入语义候选短名单；精选映射仍待定。") +
      '<p><a href="#' + id + '">' + t("Research and evidence", "研究与证据") + "</a></p></article>").join("");
    return '<article class="reader-word-full" data-reader-copy lang="' + locale + '"><h2>' + t("FIL full entry", "FIL 词条正文") + "</h2>" +
      p("Language Book · Focused Lexical Review · Featured mapping pending · Historical relation not claimed", "语言书 · 专项词汇审核 · 精选映射待定 · 历史关系未提出主张") +
      section("① Literary introduction / author observation", "① 文学导入／作者原始观察",
        '<details><summary>' + t("Original observation", "作者原始观察") + '</summary><p lang="zh-Hans">fil线，filiere行业，fille女孩。</p>' +
        (index ? "" : "<p>Translation: fil, thread; filiere, sector; fille, girl.</p>") +
        p("Retained as research provenance. No literary work was added and the observation is not a verified etymology.", "保留为研究出处。此处未新增文学作品，作者观察不计作已核词源。") + "</details>") +
      section("② Basic meaning", "② 基本词义", p("Standard translation: 线／丝, by context. Thread, wire or a long, thin strand. Lexical identity: French fil.",
        "通用译义：线／丝，依语境。可指线、金属丝或细长的丝状物。词汇身份：法语 fil。")) +
      section("③ Multilingual mapping", "③ 多语言对应", p("fil → 线／丝 depending on context. Historical cognacy is not claimed.", "fil → 线／丝，译法依语境。未主张历史同源。")) +
      section("④ Etymology", "④ 词源", roots + '<details><summary>' + t("Historical stages", "完整历史阶段") + '</summary>' + history + '</details>') +
      section("⑤ Multidimensional mapping", "⑤ 多维映射", p("Featured mapping remains pending as a research result.", "精选映射待定，此为研究状态。") + picks) +
      section("⑥ Mapping justification", "⑥ 映射论证", p("Consider meaning first. A consonant-group match is separate from the evidence score. Historical relation: not claimed.", "先定语义。辅音组匹配与证据评分分开。历史关系未提出主张。") +
        p("Modern Chinese senses rely on mediated online evidence. Mainland print editions, pages and earliest attestations are pending. Historical pronunciation is pending where transcription is unavailable.",
          "现代汉语义项采用间接在线证据。中国大陆纸本版次、页码和最早书证待核。缺少来源转写时，历史读音待核。") +
        '<details id="' + id + '" data-reader-fragment-source><summary>' + t("Research, evidence and controls", "研究、证据与对照") + '</summary>' + candidateTable + roots +
        p("Exact print evidence and historical sounds have not been obtained. Zdic basic and detailed explanations are online reproductions. Its 國語辭典 section is excluded. Historical IPA and Chinese diachronic attestations are not supplied without evidence.",
          "尚未取得确切纸本证据及历史音值。汉典基本和详细解释仅作在线转引，未采用其「國語辭典」栏目。不补写无依据的历史国际音标或汉语历时书证。") +
        sourceList + "<p>" + originalLink("Full record and original research archive", t("Full record and original research archive", "完整记录与研究原文存档")) + " · " +
        originalLink("Focused Discovery / Freeze", t("Focused Discovery and freeze", "专项发现及冻结记录")) + "</p></details>") +
      section("⑦ Protocol references", "⑦ 协议依据", "<p>" + originalLink("Mapping Framework", t("Mapping Framework", "多维映射框架")) + " · " +
        originalLink("Sound Protocol", t("Sound Protocol", "声音协议")) + t(". Candidate generation alone supplies no historical proof.", "。产生候选不能单独证明历史关系。") + "</p>") +
      section("⑧ Translation Protocol", "⑧ 翻译协议", p("Translate the actual modern sense first: 线／丝 as appropriate. Historical comparisons and rejected observations do not substitute for the ordinary translation.",
        "优先翻译实际现代义项，按语境采用「线／丝」。历史阶段比较与已驳回的观察不能替代通用译义。")) +
      section("⑨ Examples", "⑨ 例句", '<p lang="fr">Un fil de cuivre.</p><p lang="zh-Hans">一根铜丝。</p>' +
        (index ? "" : "<p>A copper wire.</p>") + p("Editorial illustration, not a historical attestation.", "编辑示例，不作历史书证。")) +
      section("⑩ Community", "⑩ 社区共创", p("Contributions may include a precise print dictionary entry or an independently supported sound comparison. Pending evidence stays open until verified.",
        "欢迎提供准确的纸本词典条目或有独立依据的语音比较。待定证据需核验后才能确认。")) +
      '<p><a href="#word-source-archive">' + t("View the original archived entry", "查看存档词条原文") + "</a></p></article>";
  }).join("\n");
}

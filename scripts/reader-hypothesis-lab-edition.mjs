import {scriptLocaleEnabled} from "./reader-script-locales.mjs";
import {markProtocolScriptLeaves} from "./reader-protocol-editions.mjs";
const localizedText = new Map([
  ["Hypothesis Lab", "假说实验室"],
  ["Engineering uncertainty into testable structures", "把不确定性转化为可检验的结构"],
  ["M / M–N / Vowels / GKH / V", "M／M–N／元音／GKH／V"],
  ["UNI-SOUND-M-001 · M—Measurement—Moon", "UNI-SOUND-M-001 · M—测量—月亮"],
  ["Supported Core + Experimental Extension", "有支持的核心＋实验性延伸"],
  ["Historical Relation · Established / Supported", "历史关系 · 已确立／有支持"],
  ["Phonetic-Semantic Tendency · 语音—语义倾向 · Experimental", "语音—语义倾向 · 实验性"],
  ["a → open / outward candidate", "a → 开放／向外候选"],
  ["i / u / o → inward, closed or other tendencies?", "i／u／o → 向内、闭合或其他倾向？"],
  ["a → 阳; i / u / o → 阴?", "a → 阳；i／u／o → 阴？"],
  ["Perception, production and symbolism", "感知、发音与象征"],
  ["Track 1", "轨道 1"], ["Track 2", "轨道 2"], ["Track 3", "轨道 3"], ["Track 4", "轨道 4"],
  ["META", "元数据"],
  ["Unilanguage research responsibilities", "Unilanguage 研究职责"],
  ["Hypothesis review workflow", "假说评审流程"],
]);

const pairedNotes = [
  ["English <em>moon</em> and <em>month</em> belong to a documented inherited Germanic word family. Historical dictionary evidence connects Old English <em>mōna</em> “moon” with <em>mōnath</em> “month,” reflecting the long-standing use of lunar cycles to organize time.",
    "英语 <em>moon</em> 和 <em>month</em> 属于有文献记录的日耳曼语继承词族。历史词典证据将古英语 <em>mōna</em>「月亮」与 <em>mōnath</em>「月份」联系起来，反映以月相周期安排时间的悠久做法。"],
  ["Reference: Merriam-Webster dictionary histories for <a href=\"https://www.merriam-webster.com/dictionary/moon\">moon</a> and <a href=\"https://www.merriam-webster.com/dictionary/month\">month</a>. The reference supports the lexical relationship; it does not support the larger M semantic-field claim.",
    "来源：Merriam-Webster 词典的 <a href=\"https://www.merriam-webster.com/dictionary/moon\">moon</a> 与 <a href=\"https://www.merriam-webster.com/dictionary/month\">month</a> 词史。它们支持这一词汇关系，未给出更广泛 M 语义场主张的证据。"],
  ["The forms show a strong semantic overlap and a compact syllable resemblance. The proposed initial <em>m ↔ n</em> relation is experimental; no historical relationship is inferred.",
    "两种词形有明显的语义重叠，短音节也相似。拟议的词首 <em>m ↔ n</em> 对应属于实验性主张，未据此推断历史关系。"],
  ["The experimental claim is that initial M may recur in words involving measurement, cycles, quantity, boundaries or time. Measure, meter, mete, mode, meal, mile and medicine are candidates awaiting tests. They remain separate from the documented moon/month relationship and cannot by themselves establish a shared origin or universal semantic rule.",
    "实验性主张是：M 首音可能反复呈现与测量、循环、数量、边界或时间相关的语义倾向。measure、meter、mete、mode、meal、mile、medicine 等词只能作为待检验的候选样本；它们与 moon／month 的有据历史关系必须严格分开，也不能自行证明共同来源或普遍语义规律。"],
  ["Initial m, a similar vowel, and the final nasal n↔ŋ give a testable structural resemblance. The reading meaning ‘the people’ is chiefly méng. The phonetically closer máng occurs chiefly in 流氓. This mismatch must be retained as counterevidence and a limitation.",
    "词首 m、近似元音与词尾鼻音 n↔ŋ 构成可检验的结构相似；但表示“百姓”的读音主要是 méng，更近音的 máng 主要见于“流氓”。这项错位必须计入反证与限制。"],
];

// Locate separators outside inline elements, where the archive puts the two prose versions.
function splitPair(value, chinese) {
  const text = value.replace(/<(a|em|strong|span)\b[^>]*>[\s\S]*?<\/\1>/g, markup => " ".repeat(markup.length));
  const separator = /｜| · (?=(?:[“「]|[\p{Script=Han}])|(?:[A-Z/ 0-9–—a-z]+[、／\p{Script=Han}]))/u.exec(text);
  if (!separator) return value;
  const left = value.slice(0, separator.index);
  const right = value.slice(separator.index + separator[0].length);
  if (!chinese) return left;
  const record = left.match(/^UNI-[\w-]+ · /);
  const missingLinks = [...left.matchAll(/<a href="([^"]+)"[^>]*>[\s\S]*?<\/a>/g)]
    .filter(([, href]) => !right.includes('href="' + href + '"')).map(match => match[0]);
  return (record?.[0] ?? "") + right + (missingLinks.length ? " (" + missingLinks.join(" · ") + ")" : "");
}

function groupSoundRecords(html, locale) {
  const zh = locale === "zh-Hans";
  const records = [
    ["uni-vowel-direction-001", ["A", "I", "O", "U"]],
    ["uni-sound-gkh-001", ["G", "H", "K"]],
    ["uni-sound-m-001", ["M"]],
    ["uni-sound-mn-001", ["M", "N"]],
    ["uni-sound-v-001", ["V"]],
  ];
  const groups = new Map();
  const jumps = new Map();
  for (const [id, [primary, ...related]] of records) {
    const record = html.match(new RegExp('<section class="section" id="reading-' + locale + '-' + id + '">[\\s\\S]*?<\\/section>'))?.[0] ||
      html.match(new RegExp('<article class="card">\\s*<p class="label">[^<]*<\\/p>\\s*<h3>' + id.toUpperCase() + '<\\/h3>[\\s\\S]*?<\\/article>'))?.[0];
    if (!record) throw new Error("Missing sound research record: " + id);
    const target = "reading-" + locale + "-sound-letter-" + primary;
    const recordTarget = "reading-" + locale + "-" + id;
    html = html.replace(record, "");
    groups.set(primary, (groups.get(primary) || "") + (record.startsWith("<article")
      ? record.replace('<article class="card">', '<article class="card" id="' + recordTarget + '">')
      : record));
    jumps.set(primary, target);
    for (const letter of related) jumps.set(letter, recordTarget);
  }
  html = html.replace(/\s*<h3>(?:Reserved Sound Records|预留声音记录)<\/h3>\s*<div class="cards">\s*<\/div>/, "");
  const label = zh ? "声音研究字母目录（A–Z）" : "Sound research index (A–Z)";
  const navigation = '<nav class="reader-sound-index section" aria-label="' + label + '"><h2>' +
    label + '</h2><ul>' + [...jumps.keys()].sort().map(letter => '<li><a href="#' +
      jumps.get(letter) + '">' + letter + '</a></li>').join("") + '</ul></nav>';
  const grouped = [...groups].map(([letter, content]) => {
    const id = "reading-" + locale + "-sound-letter-" + letter;
    return '<div class="reader-sound-group" id="' + id + '" role="group" aria-labelledby="' + id +
      '-title"><h2 id="' + id + '-title">' + letter + '</h2>' + content + '</div>';
  }).join("");
  return html.replace('<section class="section" id="reading-' + locale + '-workflow">',
    () => navigation + grouped + '<section class="section" id="reading-' + locale + '-workflow">');
}

function render(archive, locale) {
  const zh = locale === "zh-Hans";
  let html = archive.replace(/(<div class="pair">)\s*<div>([\s\S]*?)<\/div>\s*<div lang="zh-Hans">([\s\S]*?)<\/div>\s*<\/div>/g,
    (_, opener, en, chinese) => {
      if (en.includes("moon ↔ month") || en.includes("man /mæn/ ↔ 男 nán")) {
        let both = opener + "<div>" + en + "</div><div>" + chinese + "</div></div>";
        for (const [enNote, zhNote] of pairedNotes) both = zh ? both.replace(enNote, zhNote) : both.replace(zhNote, enNote);
        return both;
      }
      return "<div>" + (zh ? chinese : en) + "</div>";
    });
  html = html.replace(/<(p|blockquote)(\s[^>]*|)>((?:(?!<\/(?:p|blockquote)>)[\s\S])*)<\/\1>\s*<\1 lang="zh-Hans">([\s\S]*?)<\/\1>/g,
    (_, tag, attributes, en, chinese) => "<" + tag + attributes + ">" + (zh ? chinese : en) + "</" + tag + ">");
  html = html.replace(/(<(p|div) class="boundary">)(<strong>[^<]*<\/strong>)((?:(?!<\/\2>)[\s\S])*?) · <span lang="zh-Hans">([\s\S]*?)<\/span>((?:(?!<\/\2>)[\s\S])*?)<\/\2>/g,
    (_, opener, tag, title, en, chinese, trailing) => {
      const href = en.match(/<a href="experiments\/002-w-water.html">[^<]+<\/a>/)?.[0];
      return opener + title + " " + (zh ? (href ? href + " " : "") + chinese : en.trim()) + trailing + "</" + tag + ">";
    });
  for (const tag of ["strong", "span", "th", "td", "h1", "h2", "h3", "h4", "p", "a"]) {
    const matcher = new RegExp("(<" + tag + "\\b[^>]*>)([\\s\\S]*?)(<\\/" + tag + ">)", "g");
    html = html.replace(matcher, (original, opener, value, closer) => {
      if (value === "假说实验室 · Engineering uncertainty into testable structures") {
        return opener + (zh ? localizedText.get("Engineering uncertainty into testable structures") : "Engineering uncertainty into testable structures") + closer;
      }
      if (value.startsWith("Version 1.1 · Methodology")) {
        return opener + (zh ? "版本 1.1 · 方法论与三条正式记录 · 2026-08-18" : "Version 1.1 · Methodology and Three Active Records · 2026-08-18") + closer;
      }
      if (zh && localizedText.has(value)) return opener + localizedText.get(value) + closer;
      if (!zh && value === "Phonetic-Semantic Tendency · 语音—语义倾向 · Experimental") return opener + "Phonetic-Semantic Tendency · Experimental" + closer;
      if (tag === "a" && value.includes("<strong>") && !value.includes("<br")) return original;
      const parts = value.split(/(<br\s*\/?\s*>)/g);
      return opener + parts.map(part => part.startsWith("<br") ? part : splitPair(part, zh)).join("") + closer;
    });
  }
  if (zh) {
    html = html.replace("设计、实施、机器盲标和结果均已冻结。", "设计、实施、机器盲标和结果均已冻结至 v1.0。");
    html = html.replace('<p class="boundary">计算检验可以先于共识开始', '<p class="boundary"><strong>状态规则：</strong>计算检验可以先于共识开始');
  }
  // The navigation tiles have a paired heading and a separate paired description.
  html = html.replace(/(<strong>[^<]+<\/strong>)([^<>]+? · [^<>]+)(?=<\/(?:a|div)>)/g,
    (_, heading, description) => heading + splitPair(description, zh));
  for (const [en, chinese] of localizedText) if (zh) html = html.replaceAll('aria-label="' + en + '"', 'aria-label="' + chinese + '"');
  html = html.replace(/\bid="([^"]+)"/g, (_, id) => 'id="reading-' + locale + "-" + id + '"');
  let generated = groupSoundRecords(html, locale);
  if (!zh && scriptLocaleEnabled("ii")) {
    // Only these current responsibility/workflow descriptions are nested beside labels.
    // Avoid wrapping authored notes, citations, and any unrecognized text.
    const labels = [
      "Defines rules and evidence structures.",
      "Preserves word entries and documented cases.",
      "Registers unsettled but testable hypotheses.",
      "Tests mappings in real translation contexts.",
    ];
    for (const label of labels) {
      const marked = '<span data-reader-text><span lang="en">' + label + '</span></span>';
      for (const closing of ["</a>", "</div>"])
        generated = generated.replace("</strong>" + label + closing, "</strong>" + marked + closing);
    }
    generated = generated.replace("<span>Evidence tracks and boundaries</span>", '<span data-reader-text><span lang="en">Evidence tracks and boundaries</span></span>');
  }
  return '<article class="reader-hypothesis-lab" lang="' + locale + '" data-reader-copy>' + (zh ? generated : markProtocolScriptLeaves(generated)) + "</article>";
}

export function hypothesisLabEdition(source) {
  const archive = source.match(/<main>\s*<article>([\s\S]*?)<\/article>\s*<\/main>/)?.[1];
  if (!archive) throw new Error("Hypothesis Lab archive has changed");
  return ["en", "zh-Hans"].map(locale => render(archive, locale)).join("\n");
}

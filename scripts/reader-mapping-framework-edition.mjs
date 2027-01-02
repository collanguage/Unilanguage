import {markProtocolScriptLeaves} from "./reader-protocol-editions.mjs";
const labels = {
  "Collanguage / Unilanguage · Research Protocol": "Collanguage / Unilanguage · 研究协议",
  "Framework sections": "框架章节",
  "Cultural semantic evolution process": "文化语义演化过程",
  "Lexical Cube dimensions": "词汇立方体维度",
  "Framework to evaluation workflow": "从框架到评估的工作流程",
  "Hypothesis ID": "假说编号",
};

function readEdition(archive, locale) {
  const chinese = locale === "zh-Hans";
  let html = archive.replace(/<(h[1-6]|p|li|small|td|th|figcaption|a|strong)(\s[^>]*|)>((?:(?!<\/?\1\b)[\s\S])*?)<span (?:class="zh" )?lang="zh-Hans">((?:(?!<\/span>)[\s\S])*)<\/span>\s*<\/\1>/g,
    (_, tag, attributes, en, zh) => {
      let content = chinese ? zh : en.replace(/<br\s*\/?\s*>\s*$/i, "");
      const section = en.match(/^(\d+(?:\.\d+)*\.?)\s/);
      if (chinese && tag.startsWith("h") && section) content = section[1] + " " + content;
      return "<" + tag + attributes + ">" + content + "</" + tag + ">";
    });
  html = html.replace(/<(summary|th|td|h[1-6]|a|span)(\s[^>]*|)>((?:(?!<\/?\1\b)[\s\S])*?)<\/\1>/g,
    (original, tag, attributes, content) => {
      // An anchor may have its own translated label inside a paired cell.
      // Mask its markup and text when looking for the cell's separator.
      const plain = content.replace(/<a\b[^>]*>[\s\S]*?<\/a>/g, link => " ".repeat(link.length));
      const separator = /｜| · (?=[“\p{Script=Han}])/u.exec(plain);
      let value = chinese ? labels[content] : undefined;
      if (!value && separator) {
        const left = content.slice(0, separator.index);
        value = chinese ? content.slice(separator.index + separator[0].length) : left;
        const record = left.match(/^[A-Z]+(?:-[A-Z]+)*-\d+ · /);
        if (chinese && record) value = record[0] + value;
        if (chinese && !value.includes("<a ")) {
          const link = left.match(/<a\b[^>]*>[\s\S]+?<\/a>/);
          if (link) value += " (" + link[0] + ")";
        }
      }
      return value ? "<" + tag + attributes + ">" + value + "</" + tag + ">" : original;
    });
  html = html.replace(
    /<p><a href="..\/words\/aberrant.html#mapping">[^<]+<\/a>。以下是可能核验的层次清单，并非每个词必须经过的借入路线。<\/p>/,
    () => '<p><a href="../words/aberrant.html#mapping">' + (chinese
      ? "首批正式示范案例之一：ABERRANT 的现代对应为偏，精选映射为 ERR／ERROR ↔ 讹，拉丁语 WANDER／STRAY 的映射待定。</a>以下是可能核验的层次清单，并非每个词必须经过的借入路线。"
      : "An early formal case: ABERRANT maps to 偏 in its modern sense, with ERR / ERROR ↔ 讹 featured and Latin WANDER / STRAY pending.</a> The following layers may be checked. They do not constitute a mandatory borrowing path for each word.")
      + "</p>");
  if (chinese) {
    for (const [en, zh] of Object.entries(labels)) {
      html = html.replaceAll(">" + en + "<", ">" + zh + "<").replaceAll('aria-label="' + en + '"', 'aria-label="' + zh + '"');
    }
  }
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  html = html.replace(/\b(id|href|aria-labelledby)="(#?)([^"]+)"/g, (original, attribute, hash, id) =>
    ids.has(id) && (attribute !== "href" || hash) ? attribute + '="' + hash + "reading-" + locale + "-" + id + '"' : original);
  return '<div class="reader-mapping-framework" lang="' + locale + '" data-reader-copy>' + (chinese ? html : markProtocolScriptLeaves(html)) + "</div>";
}

export function mappingFrameworkEdition(source) {
  const archive = source.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  if (!archive) throw new Error("Mapping Framework archive has changed");
  return ["en", "zh-Hans"].map(locale => readEdition(archive, locale)).join("\n");
}

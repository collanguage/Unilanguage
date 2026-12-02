const targets = [
  ["A · Mapping", "A · 映射", "Record one primary Chinese mapping. Secondary mappings are independent. Standard equivalence and an author proposal have separate identities.", "记录一个主要汉语映射。次要映射各自独立。通用对应和作者提案分别记录身份。"],
  ["B · Author rationale", "B · 作者理由", "Preserve the author’s reason for proposing the mapping. It remains the author’s reasoning.", "保留作者提出映射的理由，并以作者推理的身份记录。"],
  ["C · Etymology", "C · 词源", "Check each historical link with dictionary or scholarly evidence. Similarity cannot fill a gap in the historical chain.", "逐一用词典或学术证据核对历史链。相似性无法填补历史链的缺环。"],
  ["D · Hypothesis", "D · 假说", "Require accurate phonetic categories, a testable scope, evidence, counterevidence and calibrated confidence.", "要求准确的语音类别、可检验的范围、证据、反证和经过校准的置信度。"],
  ["E · Other note", "E · 其他笔记", "Keep the status Needs Classification if a reliable category cannot yet be assigned.", "尚无法可靠归类的材料保持「待分类」状态。"],
  ["F · Experiment", "F · 实验", "Require an executed test, explicit conditions, results and status, and a link back to the tested hypothesis.", "要求实验已实际执行，明确记录条件、结果和状态，并链接到被检验的假说。"],
  ["G · Reviews", "G · 审核", "Sign Source Verification and AI Review separately for each object. Neither is inherited from the word record.", "针对每个对象分别签署来源核验和 AI 审核。两者均不继承词条状态。"],
];
const findings = [
  ["Historical claim", "历史主张", "LANGUAGE etymology", "LANGUAGE 的词源", "Source-backed", "有来源支持",
    "English language ← Middle English langage/language ← Old French langage ← Old French langue ← Latin lingua.",
    "英语 language ← 中古英语 langage／language ← 古法语 langage ← 古法语 langue ← 拉丁语 lingua。", "language"],
  ["Author hypothesis", "作者假说", "W ↔ F/H", "W ↔ F/H", "Disputed as stated", "当前表述有争议",
    "In IPA classification, W and F do not form a voicing pair. A historical correspondence requires repeated evidence specific to the languages involved.",
    "按国际音标分类，W 与 F 并不构成一对仅清浊有别的音。任何历史对应都需要涉及语言中的多次证据。", "water"],
  ["Writing history", "文字史", "L glyph lineage", "L 字形谱系", "Precise origin disputed", "具体起源有争议",
    "The Egyptian-contact context and later alphabetic transmission are supported. The specific proposed Egyptian source sign for lamed/L remains unsettled.",
    "埃及接触背景及后来的字母传播有证据支持。拟议的 lamed／L 具体埃及源符号仍无定论。"],
  ["Sound semantics", "声音语义", "L inherent meaning", "L 的固有意义", "Needs Verification", "待核验",
    "A historical letter name or pictorial proposal does not demonstrate that modern English L words carry a semantic value.",
    "历史字母名称或象形提案无法证明现代英语的 L 词承载某种语义值。"],
];
const requirements = [
  ["Correct evidence-object identity", "对象身份正确"],
  ["Direct claim-to-source fit", "来源直接支持对象的具体主张"],
  ["Support and non-support boundaries", "记录支持和不支持的范围"],
  ["Counterevidence and alternatives", "保留反证与替代解释"],
  ["All applicable type-specific checks", "完成对应类型的所有适用检查"],
  ["Reviewer ID, timestamp, rationale and cited IDs", "记录审核者编号、时间、理由及引用编号"],
];
const render = t => `
<header class="hero">
  <p class="eyebrow">Package G.2 · ${t("Method active, reviews not executed", "方法已启用，审核尚未执行")}</p>
  <h1>${t("Review each object independently", "逐项审核对象")}</h1>
  <p class="subtitle">${t("Source verification ≠ AI review ≠ publication", "来源核验 ≠ AI 审核 ≠ 发布 · 简体中文译文")}</p>
  <p class="boundary">${t("This page defines a method and reports source verification for WATER and LANGUAGE. The 19-record queue has no final decision here. No calibration object is marked Reviewed or Published.",
    "本页定义方法并报告 WATER 与 LANGUAGE 的来源核验结果。本页未对 19 条队列记录作出最终决定，校准对象均未标记为已审核或已发表。")}</p>
  <p>${t("AI reviews: 0 · Publications: 0", "AI 审核：0 · 发布：0")}</p>
</header>
<section class="section"><h2>${t("Seven review targets", "七类审核对象")}</h2>
  <div class="cards">${targets.map(([en, zh, text, translated]) =>
    "<section class='card'><h3>" + t(en, zh) + "</h3><p>" + t(text, translated) + "</p></section>").join("")}</div>
</section>
<section class="section"><h2>${t("Calibration findings", "校准核验结果")}</h2>
  <div class="cards">${findings.map(([type, typeZh, title, titleZh, status, statusZh, en, zh, word]) =>
    "<section class='card'><p class='label'>" + t(type, typeZh) + "</p><h3>" + t(title, titleZh) + "</h3><p>" +
    t(status, statusZh) + " · " + t("AI Not Reviewed", "尚未经过 AI 审核") + "</p><p>" + t(en, zh) + "</p>" +
    (word ? '<p><a href="semantic-mapper.html?q=' + word + '">' + t("Open layered record →", "打开分层记录 →") + '</a></p>' : "") +
    "</section>").join("")}</div>
</section>
<section class="section"><h2>${t("AI review decision rule", "AI 审核决策规则")}</h2>
  <h3>${t("Required before Reviewed-by-AI", "标记为已由 AI 审核前的要求")}</h3>
  <ul>${requirements.map(([en, zh]) => "<li>" + t(en, zh) + "</li>").join("")}</ul>
  <p class="boundary">${t("Reviewed-by-AI cannot publish a record. Publication requires the separate Package G checklist and explicit approval from a human publisher.",
    "标记为已由 AI 审核不会发布记录。发布仍需独立的 Package G 清单及人工发布者明确批准。")}</p>
</section>
<section class="section"><h2>${t("Machine-readable method", "机器可读方法")}</h2>
  <p><a href="data/review/object-review-rubric.g2.v0.1.json">${t("Open rubric JSON →", "打开规则 JSON →")}</a></p>
  <p><a href="docs/product/package-g2-source-verification-v0.1.md">${t("Open source dossier →", "打开来源档案 →")}</a></p>
</section>`;

export const objectReviewEdition = ["en", "zh-Hans"].map((lang, i) =>
  '<article lang="' + lang + '" data-reader-copy>' + render((en, zh) => i ? zh : en) + "</article>").join("\n");

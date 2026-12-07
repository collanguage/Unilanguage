import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

export const communityTitle = ["Community Research", "社区研究", "Recherche communautaire"];

export function publicResearchDigest(record) {
  return createHash("sha256").update(JSON.stringify([
    record.id, record.language, record.title, record.abstract, record.material, record.credit, record.sources,
  ])).digest("hex");
}

export function validResearchUrl(value) {
  if (typeof value !== "string" || value.length > 1500 || !/^https?:\/\/[^\s]+$/.test(value)) return false;
  try {
    const url = new URL(value);
    return Boolean(url.hostname && !url.username && !url.password);
  } catch {
    return false;
  }
}

const fields = "abstract,approval,credit,id,language,material,sources,title";
const text = (value, maximum) => typeof value === "string" && value.trim().length > 0 && value.length <= maximum;

export function validateCommunityResearch(records) {
  if (!Array.isArray(records)) throw new Error("Community research manifest must be an array.");
  const ids = new Set();
  for (const [index, record] of records.entries()) {
    const fail = () => { throw new Error(`Community research item ${index + 1} is not cleared for publication.`); };
    if (Object.keys(record ?? {}).sort().join(",") !== fields ||
        !text(record.id, 80) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.id) || ids.has(record.id) ||
        !["en", "zh-Hans", "fr"].includes(record.language) ||
        !text(record.title, 120) || !text(record.abstract, 3000) || !text(record.material, 12000) ||
        !text(record.credit, 80) || !Array.isArray(record.sources) || !record.sources.every(validResearchUrl) ||
        (/^\S+:\/\/\S+$/.test(record.material) && !validResearchUrl(record.material))) fail();

    const approval = record.approval;
    if (Object.keys(approval ?? {}).sort().join(",") !== "authorConsent,consentRef,editor,reviewedContent,reviewedOn" ||
        approval.authorConsent !== "explicit-credited-publication" ||
        !/^cr-[a-z0-9-]{4,60}$/.test(approval.consentRef) ||
        !text(approval.editor, 80) || !/^\d{4}-\d{2}-\d{2}$/.test(approval.reviewedOn) ||
        approval.reviewedContent !== publicResearchDigest(record)) fail();
    ids.add(record.id);
  }
  return records;
}

export function readCommunityResearch() {
  const manifest = new URL("../data/community-research-public.json", import.meta.url);
  return validateCommunityResearch(JSON.parse(readFileSync(manifest, "utf8")));
}

export function renderCommunityResearch(localized, escapeHtml) {
  const copy = (en, zh, fr) => localized(en, zh, escapeHtml, fr);
  const records = readCommunityResearch();
  return `<section class="section contribution-page">
    <h1>${copy(...communityTitle)}</h1>
    <p>${copy("Read research shared with the author’s permission and credited as requested. The entries present their authors’ research. Their conclusions are unverified here and do not enter the Dictionary automatically.",
      "这里收录经作者同意公开并按其意愿署名的研究。内容代表作者的研究观点，结论尚未经本站证实，也不会自动进入词典。",
      "Lisez les recherches que les auteurs ont autorisé à publier sous le nom de leur choix. Les conclusions restent non vérifiées ici et ne sont pas intégrées automatiquement au dictionnaire.")}</p>
    <p><a class="btn" href="research-contribute.html">${copy("Submit research for private review", "提交研究供私下审核", "Soumettre une recherche pour examen privé")}</a></p>
    <h2>${copy("Published research", "已公开研究", "Recherches publiées")}</h2>
    ${records.length ? records.map(record => `<article class="card" lang="${record.language}">
      <h3>${escapeHtml(record.title)}</h3>
      <p><strong>${escapeHtml(record.credit)}</strong></p>
      <p>${escapeHtml(record.abstract)}</p>
      <p class="community-research-material">${validResearchUrl(record.material)
        ? `<a href="${escapeHtml(record.material)}" rel="noreferrer">${escapeHtml(record.material)}</a>`
        : escapeHtml(record.material)}</p>
      ${record.sources.length ? `<ul>${record.sources.map(url => `<li><a href="${escapeHtml(url)}" rel="noreferrer">${escapeHtml(url)}</a></li>`).join("")}</ul>` : ""}
    </article>`).join("") : `<p>${copy("No community research has been published here yet.", "目前尚无公开的社区研究。", "Aucune recherche communautaire n’a encore été publiée ici.")}</p>`}
  </section>`;
}

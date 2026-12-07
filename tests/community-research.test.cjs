const assert = require("node:assert/strict");
const { test } = require("node:test");
const { execFileSync } = require("node:child_process");
const { mkdtempSync, writeFileSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");

test("community research rejects pending, unsigned and changed publications", async () => {
  const { validateCommunityResearch, publicResearchDigest, readCommunityResearch } =
    await import("../scripts/community-research.mjs");
  const { publicationFileAllowed } = await import("../scripts/publication-file-policy.mjs");
  const record = {
    id: "sample", language: "en", title: "Review fixture", abstract: "Synthetic summary",
    material: "https://example.org/paper", credit: "Sky Researcher", sources: ["https://example.org/source"],
    approval: {authorConsent: "explicit-credited-publication", consentRef: "cr-test-001",
      reviewedOn: "2026-12-06", editor: "editor"},
  };
  record.approval.reviewedContent = publicResearchDigest(record);
  assert.deepEqual(validateCommunityResearch([record]), [record]);
  for (const edit of [
    item => delete item.approval,
    item => { item.approval.authorConsent = "review-only"; },
    item => { item.approval.editor = ""; },
    item => { item.approval.consentRef = ""; },
    item => { item.credit = "  "; },
    item => { item.credit = "Different pseudonym"; },
    item => { item.abstract = "Changed after approval"; },
    item => { item.material = "javascript://example.org"; },
    item => { item.sources = ["https://user:pass@example.org"]; },
    item => { item.email = "private@example.invalid"; },
  ]) {
    const item = structuredClone(record);
    edit(item);
    assert.throws(() => validateCommunityResearch([item]), /not cleared/);
  }
  assert.throws(() => validateCommunityResearch([record, record]), /not cleared/);
  assert.equal(publicationFileAllowed("data/community-research-public.json"), false);
  assert.equal(publicationFileAllowed("scripts/triage-community-research.py"), false);
  readCommunityResearch();
});

test("private triage prints only mechanical flags and never submission content", () => {
  const root = mkdtempSync(join(tmpdir(), "unilanguage-triage-"));
  try {
    const fixture = join(root, "private.csv");
    writeFileSync(fixture, "subject,description,material,credit,sources,review-consent,publication-consent\n" +
      "SECRET_TITLE,SECRET_ABSTRACT,https://example.org/paper,SECRET_NAME,ftp://example.org,yes,\n" +
      "SECRET_TITLE,SECRET_ABSTRACT,https://example.org/paper,SECRET_NAME,,yes,yes\n");
    const report = execFileSync("python3", ["scripts/triage-community-research.py", fixture], { encoding: "utf8" });
    assert.match(report, /Row 1: malformed-source, private-only/);
    assert.match(report, /Row 2: possible-duplicate/);
    assert.doesNotMatch(report, /SECRET_|example\.org/);
  } finally {
    rmSync(root, {recursive: true});
  }
});

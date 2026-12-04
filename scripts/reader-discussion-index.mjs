// The publication manifest contains only editor-approved public material.
// Pending suggestions stay in this index, outside the lexical datasets.
const localizedValue = value => ["en", "zh-Hans"].every(locale =>
  typeof value?.[locale] === "string" && value[locale].trim().length > 0);
const validId = value => typeof value === "string" && /^[a-z][a-z0-9-]*$/.test(value);

const approved = item => item?.publication_authorized === true && item.editorial_review === "confirmed";

function publicUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function discussionIndexRecords(index, entryIds = new Set()) {
  const discussionIds = new Set();
  const suggestionIds = new Set();
  if (!Array.isArray(index.discussions) || !Array.isArray(index.vocabulary_suggestions)) {
    throw new Error("Invalid public discussion index");
  }
  for (const item of index.discussions) {
    if (!approved(item) || !validId(item.id) || discussionIds.has(item.id) ||
      typeof item.public_credit !== "string" || !item.public_credit.trim() ||
      !publicUrl(item.public_source) || !localizedValue(item.title) || !localizedValue(item.summary)) {
      throw new Error("Invalid public discussion record: " + item.id);
    }
    discussionIds.add(item.id);
  }
  for (const item of index.vocabulary_suggestions) {
    if (!approved(item) || !validId(item.id) || suggestionIds.has(item.id) || !discussionIds.has(item.discussion_id) ||
      item.status !== "pending_review" || typeof item.form !== "string" || !item.form.trim() ||
      !localizedValue(item.proposed_sense) || (item.related_entry_id && !entryIds.has(item.related_entry_id))) {
      throw new Error("Invalid pending vocabulary suggestion: " + item.id);
    }
    suggestionIds.add(item.id);
  }
  return index;
}

export function renderDiscussionIndex(index, entries, bilingual, escapeHtml) {
  const entriesById = new Map(entries.map(entry => [entry.id, entry]));
  const manifest = discussionIndexRecords(index, new Set(entriesById.keys()));
  const local = value => bilingual(value.en, value["zh-Hans"], escapeHtml);
  const publicLink = (href, label) => '<a href="' + escapeHtml(href) + '">' + label + "</a>";
  const discussions = manifest.discussions.map(item =>
    '<article class="classification-object" id="discussion-' + escapeHtml(item.id) + '"><h3>' + local(item.title) +
    "</h3><p>" + bilingual("Contributor:", "贡献者：") + " " + escapeHtml(item.public_credit) +
    "</p><p>" + local(item.summary) + "</p><p>" +
    publicLink(item.public_source, bilingual("Public source", "公开出处")) + "</p></article>").join("");
  const suggestionLink = id => publicLink("#discussion-" + id, bilingual("Source discussion", "出处讨论"));
  const suggestions = manifest.vocabulary_suggestions.map(item => {
    const related = entriesById.get(item.related_entry_id);
    const entryLink = related ? " · " + publicLink(related.page, bilingual("Related Language Book entry", "相关语言书词条")) : "";
    return '<article class="classification-object" id="suggestion-' + escapeHtml(item.id) + '"><h3>' +
      escapeHtml(item.form) + "</h3><p>" + local(item.proposed_sense) + "</p><p>" +
      bilingual("Pending review", "待审核") + " · " + suggestionLink(item.discussion_id) + entryLink + "</p></article>";
  }).join("");
  const vocabulary = manifest.vocabulary_suggestions.length ? '<ul class="reader-vocabulary-list">' +
    manifest.vocabulary_suggestions.map(item => '<li>' +
      publicLink("space-discussion.html#suggestion-" + item.id, escapeHtml(item.form)) +
      " · " + bilingual("Pending review", "待审核") + "</li>").join("") + "</ul>" : "";
  return { discussions, suggestions, vocabulary };
}

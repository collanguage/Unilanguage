export const artTitle = ["Art Associations", "艺术联想", "Associations artistiques"];

const separation = [
  "Artistic associations explore how music and visual art can evoke ideas in language and space semantics. They are separate from translation, etymology, research evidence and recognized Space Language symbols.",
  "艺术联想探索音乐与视觉艺术如何唤起语言和航天语义中的观念。艺术联想独立于标准译词、词源、研究证据和已认可的航天语言符号。",
  "Les associations artistiques explorent comment la musique et les arts visuels évoquent des idées liées au langage et à la sémantique spatiale. Elles sont distinctes des traductions, de l’étymologie, des preuves scientifiques et des symboles reconnus du langage spatial.",
];
const media = [
  ["music", ["Music", "音乐", "Musique"], ["No music selected yet.", "暂未选定音乐作品。", "Aucune œuvre musicale sélectionnée pour le moment."]],
  ["visual", ["Painting and visual art", "绘画与视觉艺术", "Peinture et arts visuels"], ["No visual work selected yet.", "暂未选定画作或其他视觉作品。", "Aucune œuvre visuelle sélectionnée pour le moment."]],
];

// Curated associations are independent of the language-book and evidence data.
const wordWorks = new Map();
const authorProposal = {
  title: 'Bilitis ／ <span lang="zh-Hans">跸 bì</span>',
  works: [{
    medium: "music",
    title: "Bilitis (Original Movie Soundtrack)",
    creator: "Francis Lai",
    recommender: '<span lang="zh-Hant">劉金凱</span> (Jinkai Liu)',
    reason: [
      "Jinkai Liu proposed pairing Bilitis with 跸 bì and selected the film score as the musical association. He has not supplied a further rationale for the pairing.",
      "劉金凱提出将 Bilitis 与「跸 bì」并置，并选用电影配乐作为音乐联想。提案人尚未提供进一步的关联理由。",
      "Jinkai Liu propose de rapprocher Bilitis de 跸 bì et a choisi la bande originale du film comme association musicale. Il n’a pas communiqué de justification plus détaillée.",
    ],
    sources: [
      ["Bibliothèque nationale de France", "https://catalogue.bnf.fr/ark:/12148/cb38562554c"],
      ["YouTube", "https://www.youtube.com/watch?v=NtFrgMAC0BE"],
      ["Apple Music", "https://music.apple.com/us/album/bilitis-original-movie-soundtrack/1541355245"],
    ],
    platformSearch: {
      query: "Bilitis Francis Lai",
      platforms: [
        [["QQ Music", "QQ 音乐", "QQ Music"], "https://y.qq.com/"],
        [["NetEase Cloud Music", "网易云音乐", "NetEase Cloud Music"], "https://music.163.com/"],
      ],
    },
  }],
};

function renderPlatformSearch({ query, platforms }, copy, escapeHtml) {
  return `<section data-art-platform-search aria-labelledby="bilitis-platform-search-title">
    <h5 id="bilitis-platform-search-title">${copy([
      "Search on mainland Chinese music platforms", "大陆音乐平台检索", "Rechercher sur les plateformes musicales de Chine continentale",
    ])}</h5>
    <p>${copy([
      "These links open the platforms. We have not verified a specific listing for Francis Lai’s original film score on either service.",
      "以下为平台检索入口。尚未核验两家平台上有 Francis Lai 电影原声的具体曲目或专辑。",
      "Ces liens ouvrent les plateformes. Sur ces deux services, aucune fiche précise de la bande originale composée par Francis Lai n’a été vérifiée.",
    ])}</p>
    <p>${copy([
      "Copy this search term", "可复制的检索词", "Terme de recherche à copier",
    ])} · <code lang="en">${escapeHtml(query)}</code></p>
    <ul>${platforms.map(([label, url]) => `<li><a href="${escapeHtml(url)}">${copy(label)}</a></li>`).join("")}</ul>
  </section>`;
}

function renderMedia(works, copy, escapeHtml) {
  return media.map(([medium, heading, empty]) => {
    const selected = works.filter(work => work.medium === medium);
    return `<section class="card"><h3>${copy(heading)}</h3>
      ${selected.length ? selected.map(work => `<article>
        <h4>${escapeHtml(work.title)}</h4>
        <dl>
          <dt>${copy(["Creator", "创作者", "Créateur"])}</dt><dd>${escapeHtml(work.creator)}</dd>
          <dt>${copy(["Recommended by", "推荐者", "Recommandé par"])}</dt><dd>${work.recommender}</dd>
          <dt>${copy(["Reason for the association", "关联理由", "Motif de l’association"])}</dt><dd>${copy(work.reason)}</dd>
          <dt>${copy(["Work sources", "作品来源", "Sources de l’œuvre"])}</dt>
          <dd><ul>${work.sources.map(([label, url]) => `<li><a href="${escapeHtml(url)}">${escapeHtml(label)}</a></li>`).join("")}</ul></dd>
        </dl>
        ${work.platformSearch ? renderPlatformSearch(work.platformSearch, copy, escapeHtml) : ""}
      </article>`).join("") : `<p>${copy(empty)}</p>`}
    </section>`;
  }).join("");
}

function suggest(base, copy) {
  return `<p><a href="${base}contribute.html?kind=art-association#art-suggestion">${copy([
    "Suggest an artwork for private review", "私下投稿推荐作品", "Proposer une œuvre pour examen privé",
  ])}</a></p>`;
}

export function renderWordArt(entry, copy, escapeHtml) {
  return `<section id="art-associations" class="section" aria-labelledby="word-art-title">
    <h2 id="word-art-title">${copy(artTitle)}</h2>
    <p>${copy(separation)}</p>
    ${renderMedia(wordWorks.get(entry.id) ?? [], copy, escapeHtml)}
    <p><a href="../art-associations.html">${copy(["Browse art proposals", "浏览艺术联想提案", "Voir les propositions artistiques"])}</a></p>
    ${suggest("../", copy)}
  </section>`;
}

export function renderArtOverview(entries, copy, escapeHtml) {
  return `<section class="section" aria-labelledby="art-title">
    <h1 id="art-title">${copy(artTitle)}</h1>
    <p>${copy(separation)}</p>
    <article id="bilitis" class="section" aria-labelledby="bilitis-title">
      <h2 id="bilitis-title">${authorProposal.title}</h2>
      <p>${copy(["Author’s artistic proposal", "作者艺术联想提案", "Proposition artistique de l’auteur"])}</p>
      ${renderMedia(authorProposal.works, copy, escapeHtml)}
    </article>
    ${suggest("", copy)}
    <section aria-labelledby="art-word-index">
      <h2 id="art-word-index">${copy(["Art by Language Book entry", "按语言书词条浏览艺术联想", "Voir les associations par entrée du Livre des langues"])}</h2>
      <ul>${entries.map(entry => `<li><a href="${escapeHtml(entry.page)}#art-associations">${escapeHtml(entry.primary_mapping.source.word)}</a></li>`).join("")}</ul>
    </section>
  </section>`;
}

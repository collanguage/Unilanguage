export function renderBookCommunity(copy) {
  const messages = {
    loading: ["Loading community entries…", "正在加载社区词条…", "Chargement des entrées communautaires…"],
    empty: ["No public community vocabulary shares yet.", "暂无公开的社区词汇分享。", "Aucun partage public de vocabulaire pour le moment."],
    unavailable: ["Community entries could not be loaded. You can retry or visit Inspiration Square.", "暂时无法加载社区词条。你可以重试或前往灵感广场。", "Impossible de charger les entrées. Réessayez ou consultez la Place des idées."],
    label: ["User share · Unverified", "用户分享 · 未经验证", "Partage utilisateur · Non vérifié"],
    anonymous: ["Anonymous visitor", "匿名访客", "Visiteur anonyme"],
    untitled: ["Untitled share", "未命名分享", "Partage sans titre"],
    source: ["Open source or work link", "打开来源或作品链接", "Ouvrir le lien vers la source ou l’œuvre"],
    "no-source": ["No source link supplied.", "未提供来源链接。", "Aucun lien source fourni."],
    "invalid-source": ["The supplied link is unavailable.", "提供的链接不可用。", "Le lien fourni est indisponible."],
  };
  return `<section class="panel book-section" id="community-vocabulary" aria-labelledby="community-vocabulary-title">
    <h2 id="community-vocabulary-title">${copy("Community vocabulary entries","社区词条","Entrées de vocabulaire communautaires")}</h2>
    <p>${copy("Public vocabulary shares from Inspiration Square appear here. They are separate from the Language Book’s formal entries, search and evidence comparison.",
      "这里展示灵感广场已公开的词汇分享，独立于语言书的正式词条、检索和证据比较。",
      "Les partages publics de vocabulaire de la Place des idées apparaissent ici, séparément des entrées officielles, de la recherche et de la comparaison des sources du Livre des langues.")}</p>
    <p><a href="inspiration.html?category=vocabulary#public-shares">${copy("Browse vocabulary shares in Inspiration Square","前往灵感广场查看词汇分享","Parcourir les partages de vocabulaire sur la Place des idées")}</a></p>
    <div data-book-community-ui hidden>
      <button type="button" data-book-community-refresh>${copy("Refresh community entries","刷新社区词条","Actualiser les entrées communautaires")}</button>
      <p data-book-community-status role="status"></p>
      <div data-book-community-items class="book-community-items"></div>
    </div>
    <noscript><p>${copy("JavaScript is required to load community entries here. The link above opens Inspiration Square.","此处需要 JavaScript 才能加载社区词条。上方链接可前往灵感广场。","JavaScript est nécessaire pour charger les entrées ici. Le lien ci-dessus ouvre la Place des idées.")}</p></noscript>
    ${Object.entries(messages).map(([key, words]) => `<template data-community-message="${key}">${copy(...words)}</template>`).join("")}
  </section>`;
}

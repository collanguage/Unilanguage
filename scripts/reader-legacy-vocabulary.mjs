import { readFileSync } from "node:fs";

const researchDrafts = JSON.parse(readFileSync(new URL('../data/legacy-research.v1.json', import.meta.url), 'utf8')).entries;
export const legacyVocabulary = JSON.parse(readFileSync(new URL("../data/legacy-vocabulary.v1.json", import.meta.url), "utf8"));

export function renderLegacyVocabulary(text, escape, entries = legacyVocabulary.entries, archivePage = false) {
  const letter = word => {
    const first = word.normalize('NFKD').replace(/\p{M}/gu, '').replace(/^œ/i, 'o').replace(/^æ/i, 'a')[0]?.toUpperCase();
    return /^[A-Z]$/.test(first || '') ? first : '#';
  };
  const letters = [...new Set(entries.map(e => letter(e.word)))];
  const copy = (en, zh, fr) => text(en, zh, fr);
  const p = (en, zh, fr) => '<p>' + copy(en, zh, fr) + '</p>';
  const label = copy("Author’s early notes · unverified", "作者早期探索 · 未经验证", "Notes anciennes de l’auteur · non vérifiées");
  return '<article class="legacy-vocabulary" data-legacy-vocabulary>' +
    '<header><p><a href="collanguage.html">' + copy("Jinkai Liu’s Vocabulary", "劉金凱词汇", "Vocabulaire de Jinkai Liu") + '</a></p>' +
    '<h1>' + copy("Concise reading", "简洁阅读", "Lecture concise") + '</h1>' +
    (archivePage ? '<p><a href="legacy-vocabulary.html">' + copy("Browse all 2,573 archive records", "浏览全部 2,573 条旧稿记录", "Parcourir les 2 573 notices archivées") + '</a></p>' : '<p><a href="legacy-vocabulary.html">' + copy("Browse the complete archive index", "浏览全部旧稿索引", "Parcourir l’index complet des archives") + '</a></p>') +
    (archivePage ? p("A page of original archive notes. Missing or mixed-source text remains explicitly pending.", "本页为旧稿原文留档。原文缺失或混合来源待核对的记录均有标记。", "Une page de notes archivées. Les textes manquants ou de sources mixtes restent explicitement en attente.") : p("Twelve samples from languagesbook.com. Read the short author notes first; open the originals, art associations and research scope when needed.", "选自 languagesbook.com 的 12 条旧稿。先看短句，原文、艺术联想和研究说明按需展开。", "Douze extraits de languagesbook.com. Les notes courtes sont suivies des originaux, des associations artistiques et des limites de recherche à déplier.")) +
    p("Original wording is preserved, with whitespace normalized. These are author proposals, not verified dictionary definitions or established etymologies.", "保留旧稿用字，排版空白已整理。这些是作者探索，不等于规范词典释义或已证实的词源。", "Le texte d’origine est conservé, avec espaces normalisés. Il s’agit de propositions de l’auteur, pas de définitions vérifiées ni d’étymologies établies.") + '</header>' +
    '<form class="legacy-search" role="search"><label for="legacy-query">' + copy("Find a word or an original phrase", "查找词汇或原文片段", "Chercher un mot ou une phrase d’origine") + '</label><input id="legacy-query" type="search" autocomplete="off" aria-controls="legacy-groups"><button type="reset">' + copy("Clear", "清除", "Effacer") + '</button></form>' +
    '<p data-legacy-empty hidden role="status">' + copy("No matching notes. Clear the search to browse this page.", "没有匹配的旧稿。清除搜索可浏览本页全部记录。", "Aucune note correspondante. Effacez la recherche pour parcourir cette page.") + '</p>' +
    '<nav class="legacy-alphabet" aria-label="A–Z">' + [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", ...(letters.includes('#') ? ['#'] : [])].map(l => letters.includes(l) ? '<a href="#legacy-' + l + '" data-legacy-letter="' + l + '">' + l + '</a>' : '<span aria-disabled="true">' + l + '</span>').join('') + '</nav>' +
    '<div id="legacy-groups">' + letters.map(letter => '<section class="legacy-group" data-legacy-group="' + letter + '"><h2 id="legacy-' + letter + '" tabindex="-1">' + letter + '</h2>' +
      entries.filter(e => {
        const first = e.word.normalize('NFKD').replace(/\p{M}/gu, '').replace(/^œ/i, 'o').replace(/^æ/i, 'a')[0]?.toUpperCase();
        return (/^[A-Z]$/.test(first || '') ? first : '#') === letter;
      }).map(e => {
        const id = 'legacy-entry-' + e.id;
        const draft = researchDrafts.find(r => r.legacy_id === e.id);
        return '<article class="legacy-card" id="' + id + '" data-legacy-search="' + escape([e.word, e.original_title, e.original_text].join(' ').normalize('NFKC').toLocaleLowerCase()) + '">' +
          '<h3 lang="' + (e.word === 'soleil' ? 'fr' : 'en') + '">' + escape(e.word === 'aegean sea' ? 'Aegean Sea' : e.word) + '</h3>' +
          '<p class="legacy-short" lang="zh-Hans" data-reader-original-copy>' + escape(e.original_title) + '</p>' +
          '<p class="legacy-credit"><span lang="zh-Hant" data-reader-original-copy>劉金凱</span> · ' + (e.decision === 'quotation-held' ? copy("Old-site collected material · external reprint · unverified", "旧站收录 · 外部转载 · 未经验证", "Document recueilli sur l’ancien site · reprise externe · non vérifié") : label) + '</p>' +
          '<details><summary>' + copy("Original author note", "展开旧稿原文", "Note originale de l’auteur") + '</summary>' +
          (e.original_text ?
            (e.decision === 'author-excerpt' ? p("Author excerpt: third-party quotations are omitted. The complete source is retained in the local backup.", "作者文字摘录：外部引文未复制，完整来源记录保存在本地备份。", "Extrait de l’auteur : les citations tierces sont omises. La source complète reste dans la sauvegarde locale.") : '') +
            (e.source_credit ? '<p>' + copy("Classical quotation, separately credited: ", "古典引文，单独署名：", "Citation classique, attribution distincte : ") + '<span data-reader-original-copy>' + escape(e.source_credit) + '</span></p>' : '') +
            '<p class="legacy-original-text" lang="zh-Hans" data-reader-original-copy>' + escape(e.original_text) + '</p>' :
            e.pending?.includes('empty-original-body') ? p("The original body was empty in the public source. Its title and source identity are preserved; no text has been invented.", "公开来源中的原稿正文为空。保留标题和来源编号，不补写正文。", "Le texte source public était vide. Le titre et l’identifiant sont conservés ; aucun texte n’est inventé.") :
            p("This record explicitly contains third-party material whose source or republication permission is unconfirmed. It is preserved in the local backup, not copied here.", "原稿为外部转载，出处或转载许可尚未核实。完整记录保存在本地备份，本页不复制其正文。", "Cette notice contient un texte tiers dont la source ou l’autorisation reste à vérifier. Il est conservé dans la sauvegarde locale, sans reproduction ici.")) +
          ((e.omitted_source || (e.decision === 'quotation-held' && e.review_note)) ? '<p>' + copy("Omitted source material: ", "省略来源说明：", "Sources omises : ") + '<span lang="zh-Hans" data-reader-original-copy>' + escape(e.omitted_source || e.review_note) + '</span></p>' : '') +
          '<p>' + (e.pending?.length ? copy("Source identity preserved · record", "来源身份保留 · 记录", "Identité source conservée · notice") : copy("Original or author excerpt preserved on this site · source record", "原文在本站留档（含标注的作者摘录）· 来源记录", "Original ou extrait de l’auteur conservé sur ce site · notice source")) + ' <code>' + escape(e.id) + '</code></p></details>' +
          '<details><summary>' + copy("Art associations", "艺术联想", "Associations artistiques") + '</summary>' +
          (e.art_note ? '<p lang="zh-Hans" data-reader-original-copy>' + escape(e.art_note) + '</p>' : e.art_links.length ? p("Music links recorded in the original note are listed below.", "以下保留原稿记录的音乐链接。", "Les liens musicaux de la note originale figurent ci-dessous.") : p("No particular music or artwork was specified in this original note.", "这条旧稿尚未指定具体音乐或画作。", "Cette note ne désigne aucune musique ni œuvre particulière.")) +
          e.art_links.map(url => '<p><a href="' + escape(url) + '">' + copy("Music link from the original note", "原稿音乐链接", "Lien musical de la note originale") + '</a></p>').join('') +
          (e.art_links.length ? p("The linked version and availability have not been reverified. Art associations do not establish linguistic relationships.", "链接版本及可访问性尚未重新核验。艺术联想不构成语言关系的证据。", "La version et la disponibilité du lien restent à vérifier. Une association artistique n’établit pas de parenté linguistique.") : '') + '</details>' +
          '<details><summary>' + copy("Research evidence and limits", "研究证据与边界", "Preuves et limites de recherche") + '</summary>' +
          p("The original association is retained as an author note. Its pronunciation, definitions and historical claims have not been independently checked in this sample. Similar sounds alone do not demonstrate common origin.", "这里保留的是作者旧稿联想，本样稿尚未独立核实其中的读音、释义及历史断言。声音相似本身不能证明同源。", "L’association originale est une note de l’auteur. Prononciation, définitions et affirmations historiques n’ont pas été vérifiées indépendamment ici. Une ressemblance sonore ne prouve pas une origine commune.") +
          (draft ? '<p><a href="book.html#legacy-research-' + escape(draft.word) + '">' + copy('Read the Language Book research draft', '阅读语言书研究草稿', 'Lire le projet de recherche du Livre des langues') + '</a></p>' : '') +
          (e.research_page ? '<p><a href="' + escape(e.research_page) + '">' + copy("Open the separate Language Book entry and its evidence", "另看语言书词条及其证据", "Voir l’entrée distincte du Livre des langues et ses sources") + '</a></p>' : p("No separate research entry is linked in this sample.", "本样稿未链接独立研究词条。", "Aucune entrée de recherche distincte n’est liée ici.")) + '</details></article>';
      }).join('') + '</section>').join('') + '</div></article>';
}

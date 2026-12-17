const categoryLabels = {
  all: ["All topics", "全部主题", "Tous les thèmes"],
  vocabulary: ["Vocabulary", "词汇", "Vocabulaire"],
  symbols: ["Symbols", "符号", "Symboles"],
  music: ["Music", "音乐", "Musique"],
  "writing-design": ["Writing design", "文字设计", "Conception de l’écriture"],
  other: ["Other ideas", "其他灵感", "Autres idées"],
};

export function inspirationCategoryLink(category, copy) {
  const label = {
    vocabulary: ["Community vocabulary shares", "查看社区分享：词汇", "Voir les partages de la communauté sur le vocabulaire"],
    symbols: ["Community symbol shares", "查看社区分享：符号", "Voir les partages de la communauté sur les symboles"],
    music: ["Community music shares", "查看社区分享：音乐", "Voir les partages musicaux de la communauté"],
    "writing-design": ["Community writing-design shares", "查看社区分享：文字设计", "Voir les partages sur la conception de l’écriture"],
  }[category];
  return `<p class="community-share-link"><a href="inspiration.html?category=${category}#public-shares">${copy(...label)}</a></p>`;
}

export const inspirationTitle = ["Inspiration Square", "灵感广场", "Place des idées"];

export function renderInspiration(localized, escapeHtml) {
  const t = (en, zh, fr) => localized(en, zh, escapeHtml, fr);
  const messages = {
    loading: ["Loading…", "正在加载…", "Chargement…"],
    "empty-category": ["No public shares in this topic yet.", "这个主题暂无公开分享。", "Aucun partage public dans ce thème pour le moment."],
    ...Object.fromEntries(Object.entries(categoryLabels).map(([key, label]) => ["category-"+key,label])),
    empty: ["No public ideas yet.", "暂无公开灵感。", "Aucune idée publique pour le moment."],
    label: ["User share · Unverified", "用户分享 · 未经验证", "Partage utilisateur · Non vérifié"],
    preview: ["Review the content, attribution and any link below, then confirm publication.", "请预览下方的内容、署名及所填链接，再确认公开。", "Vérifiez le contenu, la signature et le lien éventuel, puis confirmez la publication."],
    published: ["Your idea is public.", "你的灵感已公开。", "Votre idée est publique."],
    held: ["Your idea is held for review. It is not public.", "你的灵感已转入待检查，当前未公开。", "Votre idée est en attente d’examen et reste privée."],
    withdrawn: ["Withdrawn from the public list.", "已从公开列表撤回。", "Retirée de la liste publique."],
    reported: ["Report sent for private review.", "举报已送交私下检查。", "Signalement transmis pour examen privé."],
    anonymous: ["Anonymous visitor", "匿名访客", "Visiteur anonyme"],
    music: ["Music", "音乐", "Musique"],
    art: ["Visual art", "画作", "Arts visuels"],
    relation: ["Explain the connection to space language in 240 characters or fewer.", "请用不超过 240 字说明作品与航天语言的关联。", "Expliquez le lien avec le langage spatial en 240 caractères au maximum."],
    "relation-label": ["Connection to space language", "与航天语言的关联", "Lien avec le langage spatial"],
    "publish-button": ["Confirm publication", "确认公开", "Confirmer la publication"],
    "review-button": ["Confirm private review", "确认送交私下审核", "Confirmer l’envoi pour examen privé"],
    "preview-held": ["This version will be held privately for review if you confirm. You can revise it first.", "确认后，此版本将进入私下待审。你也可以先修改。", "Si vous confirmez, cette version sera mise en attente d’un examen privé. Vous pouvez d’abord la modifier."],
    "owner-held": ["This share is currently held for private review.", "此分享当前正在私下待审。", "Ce partage est en attente d’un examen privé."],
    "work-link": ["Open external work link", "打开外部作品链接", "Ouvrir le lien externe vers l’œuvre"],
    link: ["Enter a public HTTP or HTTPS work link without credentials or a custom port.", "请输入公开的 HTTP 或 HTTPS 作品链接，网址不得含账号凭据或自定义端口。", "Saisissez un lien HTTP ou HTTPS public, sans identifiants ni port personnalisé."],
    report: ["Report this idea", "举报此灵感", "Signaler cette idée"],
    invalid: ["Check the required fields and length limits.", "请核对必填项与长度限制。", "Vérifiez les champs obligatoires et les limites de longueur."],
    disabled: ["Public sharing is currently closed.", "公开分享当前未开放。", "Le partage public est actuellement fermé."],
    credential: ["The editing code is invalid or the idea is unavailable.", "编辑凭据无效，或灵感已不可用。", "Le code est invalide ou l’idée n’est plus disponible."],
    conflict: ["The share or service state changed. Preview again, or reload the share before editing.", "分享或服务状态已变化。请重新预览，或重新加载分享后再编辑。", "Le partage ou l’état du service a changé. Relancez l’aperçu ou rechargez le partage avant de le modifier."],
    duplicate: ["A matching idea or report already exists.", "已存在相同灵感或举报。", "Une idée ou un signalement identique existe déjà."],
    "content-duplicate": ["This text or work link matches an existing record. Change the title or text for a text share, or use a different work link, then preview again.",
      "文字或作品链接与保留记录重复。文字分享请修改标题或正文，作品分享请更换链接，然后重新预览。",
      "Le texte ou le lien correspond à un partage déjà enregistré. Modifiez le titre ou le texte, ou utilisez un autre lien, puis relancez l’aperçu."],
    "entry-exists": ["This editing code already belongs to a share. Use Edit or withdraw to check it before trying again.",
      "此编辑凭据已对应一条分享。请先用「修改或撤回」核对，再决定是否重试。",
      "Ce code de modification est déjà associé à un partage. Vérifiez-le via « Modifier ou retirer » avant de réessayer."],
    "report-duplicate": ["This report was already sent or the report limit for this share was reached.",
      "此举报已提交，或该分享已达到举报上限。",
      "Ce signalement a déjà été envoyé ou le nombre maximal de signalements pour ce partage est atteint."],
    limit: ["A usage limit was reached. Try again later.", "已达到使用上限，请稍后再试。", "Une limite d’utilisation est atteinte. Réessayez plus tard."],
    "code-copied": ["Copied. Keep the code somewhere private.", "已复制。请保存在只有你能访问的地方。", "Code copié. Conservez-le dans un endroit privé."],
    "copy-manually": ["Copy the selected code manually.", "请手动复制已选中的凭据。", "Copiez manuellement le code sélectionné."],
    "save-code": ["Save your private editing code and check the saved-code box before continuing.",
      "请保存私有编辑凭据，并勾选「我已保存私有编辑凭据」后继续。",
      "Conservez votre code privé et cochez la case correspondante avant de continuer."],
    confirm: ["Preview again and confirm the exact text.", "请重新预览并确认将要公开的文字。", "Prévisualisez à nouveau et confirmez le texte exact."],
    missing: ["The idea is no longer public.", "此灵感已不再公开。", "Cette idée n’est plus publique."],
    unavailable: ["Could not confirm the request. Your inputs are still here. Refresh the list or use the saved code before retrying.", "未能确认请求，输入仍在本页。重试前请刷新列表，或用已保存的凭据查看。", "Impossible de confirmer la demande. Vos saisies sont conservées. Actualisez la liste ou utilisez votre code avant de réessayer."],
  };
  return `<section class="section contribution-page inspiration-page" data-inspiration-disabled>
    <h1>${t(...inspirationTitle)}</h1>
    <p>${t("Share a short idea or a link to music or visual art. Leave the pseudonym blank to appear as an anonymous visitor. Public shares are unverified and kept separate from research submissions and the Dictionary.",
      "分享简短想法，或分享音乐、画作链接。化名留空时显示为匿名访客。公开内容属于未验证的用户分享，独立于研究投稿和词典。",
      "Partagez une idée courte ou un lien vers une musique ou une œuvre visuelle. Sans pseudonyme, votre partage apparaît sous le nom Visiteur anonyme. Les partages publics restent non vérifiés et séparés des recherches soumises et du dictionnaire.")}</p>
    <p data-share-shortcut hidden><a class="btn" href="#share-idea">${t("Start a share", "开始分享灵感", "Commencer un partage")}</a></p>
    <p>${t("Anyone can see a published share. Do not include private information or links with secret access codes. The square does not load linked media. Opening a work link takes you to another site.",
      "任何人都能看到公开分享。请勿提供私人信息或带秘密访问码的链接。广场不会自动加载外部媒体，打开作品链接将前往其他网站。",
      "Tout le monde peut voir un partage publié. Évitez les informations privées et les liens contenant un code d’accès secret. La Place ne charge pas les médias externes. Ouvrir un lien vous conduit sur un autre site.")}</p>
    <section class="inspiration-rules" aria-labelledby="inspiration-rules-title">
      <h2 id="inspiration-rules-title">${t("Sharing rules and review", "分享责任与筛查", "Règles de partage et examen")}</h2>
      <p>${t("Inspiration Square is for ideas about language in space, including vocabulary, symbols, sound and cross-language communication. For music and visual art, briefly explain the connection. A creative interpretation is welcome without a formal academic argument.",
        "灵感广场讨论航天共通语言，可涉及词汇、符号、声音和跨语言表达。分享音乐或画作时，请简短说明关联，可以提出创意联想，无需学术论证。",
        "La Place explore le langage dans l’espace, notamment le vocabulaire, les symboles, les sons et la communication entre langues. Pour une musique ou une œuvre visuelle, expliquez brièvement le lien. Une interprétation créative suffit, sans démonstration académique.")}</p>
      <p>${t("User shares express their authors’ views and carry no academic endorsement from the site. Authors are responsible for the sources, permissions and accuracy of their submissions. Share only material you have the right to share. Keep sensitive personal information private.",
        "用户分享代表作者个人观点，本站不作学术认证。作者对提交内容的来源、权利和真实性负责。请勿提交侵权内容或个人敏感信息。",
        "Les partages expriment le point de vue de leurs auteurs et ne reçoivent aucune validation académique du site. Les auteurs répondent des sources, des droits et de l’exactitude de leurs contributions. Partagez uniquement ce que vous êtes autorisé à partager et gardez les données personnelles sensibles privées.")}</p>
      <p>${t("Automatic rules check length, duplicates, disallowed URLs and signs of spam or exposed private information. Flagged or unclear submissions can be held privately for review. The site can restrict or remove shares under these rules and review reports. Nothing here excludes responsibilities required by applicable law.",
        "自动规则检查长度、重复、禁用网址，以及垃圾内容或疑似隐私泄露的迹象。发现可疑或不明确的内容时，可先转入私下待审。本站可依规则限制或移除分享并处理举报。此说明不排除适用法律要求承担的责任。",
        "Des règles automatiques vérifient la longueur, les doublons, les URL interdites et certains signes de pourriel ou de divulgation de données privées. Les contenus signalés ou incertains peuvent être examinés en privé. Le site peut restreindre ou retirer des partages selon ces règles et examiner les signalements. Les responsabilités prévues par le droit applicable demeurent.")}</p>
      <p>${t("AI screening is currently off. These checks do not verify rights, accuracy or academic merit.",
        "目前未接入 AI 筛选。规则筛查不核验来源权利、内容真实性或学术价值。",
        "Le filtrage par IA est désactivé. Ces contrôles ne vérifient ni les droits, ni l’exactitude, ni la valeur académique.")}</p>
    </section>
    <p><a href="research-contribute.html">${t("Submit research for private review", "研究投稿（私下待审）", "Soumettre une recherche pour examen privé")}</a></p>
    <p class="inspiration-disabled">${t("The shared square is not open on this site yet.", "本站的共享灵感广场尚未开放。", "La place partagée n’est pas encore ouverte sur ce site.")}</p>
    <p class="inspiration-demo">${t("Local demonstration · Fictional example", "本地演示 · 虚构示例", "Démonstration locale · Exemple fictif")}</p>
    <noscript><p>${t("JavaScript is required to browse or use the shared square.", "浏览或使用共享广场需要 JavaScript。", "JavaScript est nécessaire pour consulter ou utiliser la place partagée.")}</p></noscript>
    <div data-inspiration-ui hidden>
      <details id="share-idea">
        <summary>${t("Share an idea", "分享灵感", "Partager une idée")}</summary>
        <form method="post" data-draft>
          <label>${t("Share type", "分享类型", "Type de partage")}
            <select name="kind">
              <option value="text" data-reader-en="Short text" data-reader-zh="简短文字" data-reader-fr="Texte court">Short text · 简短文字</option>
              <option value="music" data-reader-en="Music link" data-reader-zh="音乐链接" data-reader-fr="Lien musical">Music link · 音乐链接</option>
              <option value="art" data-reader-en="Visual art link" data-reader-zh="画作链接" data-reader-fr="Lien vers une œuvre visuelle">Visual art link · 画作链接</option>
            </select>
          </label>
          <label>${t("Pseudonym (optional)", "化名（选填）", "Pseudonyme (facultatif)")}<input name="alias" maxlength="32" autocomplete="off"></label>
          <label data-work-link hidden>${t("Public work link (required for music or art)", "公开作品链接（音乐或画作必填）", "Lien public vers l’œuvre (obligatoire pour une musique ou une œuvre visuelle)")}
            <input name="link" type="url" maxlength="1500" autocomplete="off" inputmode="url" placeholder="https://…" disabled>
          </label>
          <label data-work-relation hidden>${t("Connection to space language (required for music or art)", "与航天语言的关联（音乐或画作必填）", "Lien avec le langage spatial (obligatoire pour une musique ou une œuvre visuelle)")}
            <textarea name="relation" maxlength="240" rows="2" aria-describedby="inspiration-relation-help" disabled></textarea>
            <span id="inspiration-relation-help">${t("For example, relate a sound, symbol or word to communication in space.", "例如，说明某种声音、符号或词汇怎样启发航天交流。", "Par exemple, reliez un son, un symbole ou un mot à la communication dans l’espace.")}</span>
          </label>
          <label>${t("Title (optional)", "标题（选填）", "Titre (facultatif)")}<input name="title" maxlength="80" autocomplete="off"></label>
          <label>${t("Text (required for a text share)", "正文（文字分享必填）", "Texte (obligatoire pour un partage textuel)")}<textarea name="body" required maxlength="1200" rows="5"></textarea></label>
          <p>${t("Use plain text and keep sensitive details private. Reports or clear abuse indicators may hide an idea pending human review.",
            "请使用纯文本，勿公开敏感信息。收到举报或出现明显滥用迹象时，灵感可能暂时隐藏，等待人工检查。",
            "Utilisez du texte brut et gardez les données sensibles privées. Des signalements ou des signes manifestes d’abus peuvent masquer une idée dans l’attente d’un examen humain.")}</p>
          <button type="submit">${t("Preview", "预览", "Prévisualiser")}</button>
          <button type="button" data-command="cancel" hidden>${t("Cancel editing", "取消编辑", "Annuler la modification")}</button>
        </form>
        <form method="post" data-preview hidden>
          <h3 tabindex="-1">${t("Public preview", "公开预览", "Aperçu public")}</h3>
          <div data-preview-content></div>
          <p data-preview-screening role="status"></p>
          <details data-credential-result hidden>
            <summary>${t("Save your private editing code before publishing", "公开前请保存私有编辑凭据", "Conservez votre code privé avant de publier")}</summary>
            <p>${t("Keep it private. It lets you edit or withdraw even if the confirmation is lost. The site cannot recover the code.",
              "请私下保存。即使没有收到发布确认，也可凭它修改或撤回。本站无法找回凭据。",
              "Gardez-le privé. Il permet de modifier ou retirer l’idée même si la confirmation se perd. Le site ne peut pas récupérer ce code.")}</p>
            <label>${t("Private editing code", "私有编辑凭据", "Code de modification privé")}<input data-credential-output spellcheck="false" readonly autocomplete="off"></label>
            <button type="button" data-command="copy-code">${t("Copy private code", "复制私有凭据", "Copier le code privé")}</button>
            <p data-copy-status role="status"></p>
          </details>
          <label class="contribution-consent" data-save-code hidden><input name="saved" type="checkbox">
            ${t("I saved the private code.", "我已保存私有编辑凭据。", "J’ai conservé le code privé.")}</label>
          <label class="contribution-consent"><input name="confirmed" type="checkbox" required>
            ${t("I explicitly agree to make this previewed content, attribution, work link and explanation where provided public.", "我明确同意公开预览中所示的内容、署名、所填作品链接及关联说明。", "J’autorise explicitement la publication du contenu, de la signature, du lien éventuel et de son explication affichés dans cet aperçu.")}</label>
          <button type="submit">${t("Confirm publication", "确认公开", "Confirmer la publication")}</button>
        </form>
      </details>
      <p data-inspiration-status role="status" aria-atomic="true" tabindex="-1"></p>
      <details>
        <summary>${t("Edit or withdraw", "修改或撤回", "Modifier ou retirer")}</summary>
        <form method="post" data-manage>
          <label>${t("Private editing code", "私有编辑凭据", "Code de modification privé")}<input name="code" type="password" required maxlength="68" autocomplete="off"></label>
          <button type="submit">${t("Load my idea", "加载我的灵感", "Charger mon idée")}</button>
        </form>
        <form method="post" data-withdraw hidden>
          <label class="contribution-consent"><input type="checkbox" required>
            ${t("Remove this idea from public view.", "确认将此灵感从公开列表撤回。", "Retirer cette idée de la vue publique.")}</label>
          <button type="submit">${t("Withdraw this idea", "撤回此灵感", "Retirer cette idée")}</button>
        </form>
      </details>
      <h2 id="public-shares">${t("Public ideas", "公开灵感", "Idées publiques")}</h2>
      <p>${t("Topic labels are assigned from the share type and matching terms. A share may have several labels. These labels help you browse community posts.",
        "主题标签按分享类型和匹配到的词语自动添加。一条分享可有多个标签，便于浏览社区内容。",
        "Les thèmes sont attribués selon le type de partage et les termes repérés. Chaque partage peut avoir plusieurs thèmes pour faciliter la navigation.")}</p>
      <label class="inspiration-filter">${t("Filter public shares by topic", "按主题筛选公开分享", "Filtrer les partages publics par thème")}
        <select data-inspiration-filter>
          ${Object.entries(categoryLabels).map(([key, [en,zh,fr]]) => `<option value="${key}" data-reader-en="${escapeHtml(en)}" data-reader-zh="${escapeHtml(zh)}" data-reader-fr="${escapeHtml(fr)}">${escapeHtml(en+" · "+zh)}</option>`).join("")}
        </select>
      </label>
      <button type="button" data-command="refresh">${t("Refresh list", "刷新列表", "Actualiser la liste")}</button>
      <div data-feed-status role="status"></div>
      <div data-feed class="inspiration-feed"></div>
      <form method="post" data-report hidden>
        <h3 tabindex="-1">${t("Private report", "私下举报", "Signalement privé")}</h3>
        <label for="inspiration-report-reason">${t("Reason (do not include personal information)", "原因（请勿提供个人信息）", "Motif (sans données personnelles)")}</label>
        <textarea id="inspiration-report-reason" name="reason" required maxlength="240" rows="3"></textarea>
        <button type="submit">${t("Send private report", "发送私下举报", "Envoyer le signalement privé")}</button>
        <button type="button" data-command="cancel-report">${t("Cancel report", "取消举报", "Annuler le signalement")}</button>
      </form>
    </div>
    ${Object.entries(messages).map(([key, phrase]) => `<template data-idea-message="${key}">${t(...phrase)}</template>`).join("")}
  </section>`;
}

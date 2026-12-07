export const inspirationTitle = ["Inspiration Square", "灵感广场", "Place des idées"];

export function renderInspiration(localized, escapeHtml) {
  const t = (en, zh, fr) => localized(en, zh, escapeHtml, fr);
  const messages = {
    loading: ["Loading…", "正在加载…", "Chargement…"],
    empty: ["No public ideas yet.", "暂无公开灵感。", "Aucune idée publique pour le moment."],
    label: ["Personal idea · Unverified", "个人构想 · 未验证", "Idée personnelle · Non vérifiée"],
    preview: ["Review the exact text below, then confirm publication.", "请预览下方内容，再确认公开。", "Relisez le texte ci-dessous, puis confirmez la publication."],
    published: ["Your idea is public.", "你的灵感已公开。", "Votre idée est publique."],
    held: ["Your idea is held for review. It is not public.", "你的灵感已转入待检查，当前未公开。", "Votre idée est en attente d’examen et reste privée."],
    withdrawn: ["Withdrawn from the public list.", "已从公开列表撤回。", "Retirée de la liste publique."],
    reported: ["Report sent for private review.", "举报已送交私下检查。", "Signalement transmis pour examen privé."],
    report: ["Report this idea", "举报此灵感", "Signaler cette idée"],
    invalid: ["Check the required fields and length limits.", "请核对必填项与长度限制。", "Vérifiez les champs obligatoires et les limites de longueur."],
    credential: ["The editing code is invalid or the idea is unavailable.", "编辑凭据无效，或灵感已不可用。", "Le code est invalide ou l’idée n’est plus disponible."],
    conflict: ["The idea has changed. Load it again before editing.", "灵感已变更。请重新加载后再编辑。", "L’idée a changé. Rechargez-la avant de la modifier."],
    duplicate: ["A matching idea or report already exists.", "已存在相同灵感或举报。", "Une idée ou un signalement identique existe déjà."],
    limit: ["A usage limit was reached. Try again later.", "已达到使用上限，请稍后再试。", "Une limite d’utilisation est atteinte. Réessayez plus tard."],
    confirm: ["Preview again and confirm the exact text.", "请重新预览并确认将要公开的文字。", "Prévisualisez à nouveau et confirmez le texte exact."],
    missing: ["The idea is no longer public.", "此灵感已不再公开。", "Cette idée n’est plus publique."],
    unavailable: ["Could not confirm the request. Your inputs are still here. Refresh the list or use the saved code before retrying.", "未能确认请求，输入仍在本页。重试前请刷新列表，或用已保存的凭据查看。", "Impossible de confirmer la demande. Vos saisies sont conservées. Actualisez la liste ou utilisez votre code avant de réessayer."],
  };
  return `<section class="section contribution-page inspiration-page" data-inspiration-disabled>
    <h1>${t(...inspirationTitle)}</h1>
    <p>${t("Share a short idea under a pseudonym. A title is optional. Public ideas are unverified and kept separate from research submissions and the Dictionary.",
      "用化名分享一段短想法，标题选填。公开灵感属于未验证的想法，独立于研究投稿和词典。",
      "Partagez une idée courte sous pseudonyme. Le titre est facultatif. Les idées publiques restent non vérifiées et séparées des recherches soumises et du dictionnaire.")}</p>
    <p><a href="research-contribute.html">${t("Submit research for private review", "研究投稿（私下待审）", "Soumettre une recherche pour examen privé")}</a></p>
    <p class="inspiration-disabled">${t("The shared square is not open on this site yet.", "本站的共享灵感广场尚未开放。", "La place partagée n’est pas encore ouverte sur ce site.")}</p>
    <p class="inspiration-demo">${t("Local demonstration · Fictional example", "本地演示 · 虚构示例", "Démonstration locale · Exemple fictif")}</p>
    <noscript><p>${t("JavaScript is required to browse or use the shared square.", "浏览或使用共享广场需要 JavaScript。", "JavaScript est nécessaire pour consulter ou utiliser la place partagée.")}</p></noscript>
    <div data-inspiration-ui hidden>
      <details id="share-idea">
        <summary>${t("Share an idea", "分享灵感", "Partager une idée")}</summary>
        <form data-draft>
          <label>${t("Pseudonym", "化名", "Pseudonyme")}<input name="alias" required maxlength="32" autocomplete="off"></label>
          <label>${t("Title (optional)", "标题（选填）", "Titre (facultatif)")}<input name="title" maxlength="80" autocomplete="off"></label>
          <label>${t("Idea", "想法正文", "Texte de l’idée")}<textarea name="body" required maxlength="1200" rows="5"></textarea></label>
          <p>${t("Use plain text and keep sensitive details private. Reports or clear abuse indicators may hide an idea pending human review.",
            "请使用纯文本，勿公开敏感信息。收到举报或出现明显滥用迹象时，灵感可能暂时隐藏，等待人工检查。",
            "Utilisez du texte brut et gardez les données sensibles privées. Des signalements ou des signes manifestes d’abus peuvent masquer une idée dans l’attente d’un examen humain.")}</p>
          <button type="submit">${t("Preview", "预览", "Prévisualiser")}</button>
          <button type="button" data-command="cancel" hidden>${t("Cancel editing", "取消编辑", "Annuler la modification")}</button>
        </form>
        <form data-preview hidden>
          <h3 tabindex="-1">${t("Public preview", "公开预览", "Aperçu public")}</h3>
          <div data-preview-content></div>
          <details data-credential-result hidden>
            <summary>${t("Save your private editing code before publishing", "公开前请保存私有编辑凭据", "Conservez votre code privé avant de publier")}</summary>
            <p>${t("Keep it private. It lets you edit or withdraw even if the confirmation is lost. The site cannot recover the code.",
              "请私下保存。即使没有收到发布确认，也可凭它修改或撤回。本站无法找回凭据。",
              "Gardez-le privé. Il permet de modifier ou retirer l’idée même si la confirmation se perd. Le site ne peut pas récupérer ce code.")}</p>
            <label>${t("Private editing code", "私有编辑凭据", "Code de modification privé")}<input data-credential-output readonly autocomplete="off"></label>
            <label class="contribution-consent"><input name="saved" type="checkbox">
              ${t("I saved the private code.", "我已保存私有编辑凭据。", "J’ai conservé le code privé.")}</label>
          </details>
          <label class="contribution-consent"><input name="confirmed" type="checkbox" required>
            ${t("I agree to publish this exact text with the pseudonym shown.", "我同意以所示化名公开这份确切文字。", "J’autorise la publication de ce texte exact sous le pseudonyme affiché.")}</label>
          <button type="submit">${t("Confirm publication", "确认公开", "Confirmer la publication")}</button>
        </form>
      </details>
      <h2>${t("Public ideas", "公开灵感", "Idées publiques")}</h2>
      <button type="button" data-command="refresh">${t("Refresh list", "刷新列表", "Actualiser la liste")}</button>
      <div data-feed-status role="status"></div>
      <div data-feed class="inspiration-feed"></div>
      <details>
        <summary>${t("Edit or withdraw", "修改或撤回", "Modifier ou retirer")}</summary>
        <form data-manage>
          <label>${t("Private editing code", "私有编辑凭据", "Code de modification privé")}<input name="code" type="password" required maxlength="68" autocomplete="off"></label>
          <button type="submit">${t("Load my idea", "加载我的灵感", "Charger mon idée")}</button>
        </form>
        <form data-withdraw hidden>
          <label class="contribution-consent"><input type="checkbox" required>
            ${t("Remove this idea from public view.", "确认将此灵感从公开列表撤回。", "Retirer cette idée de la vue publique.")}</label>
          <button type="submit">${t("Withdraw this idea", "撤回此灵感", "Retirer cette idée")}</button>
        </form>
      </details>
      <form data-report hidden>
        <h3 tabindex="-1">${t("Private report", "私下举报", "Signalement privé")}</h3>
        <label>${t("Reason (do not include personal information)", "原因（请勿提供个人信息）", "Motif (sans données personnelles)")}</label>
        <textarea name="reason" required maxlength="240" rows="3"
          aria-label="Report reason" data-reader-aria-en="Report reason" data-reader-aria-zh="举报原因" data-reader-aria-fr="Motif du signalement"></textarea>
        <button type="submit">${t("Send private report", "发送私下举报", "Envoyer le signalement privé")}</button>
        <button type="button" data-command="cancel-report">${t("Cancel report", "取消举报", "Annuler le signalement")}</button>
      </form>
      <p data-inspiration-status role="status" aria-atomic="true" tabindex="-1"></p>
    </div>
    ${Object.entries(messages).map(([key, phrase]) => `<template data-idea-message="${key}">${t(...phrase)}</template>`).join("")}
  </section>`;
}

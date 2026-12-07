const pageTitles = {
  "contribute.html": ["Submit a contribution", "在线投稿", "Envoyer une contribution"],
  "contribution-thanks.html": ["Thank you for contributing", "感谢参与", "Merci pour votre contribution"],
};

export function contributionTitle(name) {
  return pageTitles[name];
}

export function renderContributionPage(name, localized, escapeHtml) {
  const copy = (...strings) => localized(...strings.slice(0, 2), escapeHtml, strings[2]);
  const heading = `<h1>${copy(...pageTitles[name])}</h1>`;
  if (name === "contribution-thanks.html") {
    return `<section class="section contribution-page" data-contribution-receipt>
      ${heading}
      <p>${copy(
        "If you arrived here after submitting, your contribution is intended for private editorial review. Opening this page directly does not send a contribution.",
        "如果你在提交后到达这里，投稿将供编辑私下审核。直接打开本页不会发送投稿。",
        "Si vous arrivez ici après un envoi, votre contribution est destinée à une revue éditoriale privée. Ouvrir cette page directement ne transmet rien."
      )}</p>
      <p><a href="index.html">${copy("Return to the homepage", "返回首页", "Revenir à l’accueil")}</a></p>
    </section>`;
  }

  const option = (value, en, zh, fr) =>
    `<option value="${value}" data-reader-en="${escapeHtml(en)}" data-reader-zh="${escapeHtml(zh)}" data-reader-fr="${escapeHtml(fr)}"${value ? "" : " disabled selected"}>${escapeHtml(en + " · " + zh)}</option>`;
  const privacy = copy(
    "Your submission goes to Netlify Forms for review by authorized site administrators. Email is optional and stays private. Do not include sensitive personal information or material you lack permission to share. Permission to publish does not guarantee acceptance or a reply.",
    "投稿由 Netlify Forms 接收，供有权限的站点管理员审核。电子邮件选填且不公开。请勿提供个人敏感信息或无权分享的材料。授权公开也不保证收录或回复。",
    "Netlify Forms reçoit votre contribution pour examen par les administrateurs autorisés. L’adresse électronique est facultative et reste privée. N’incluez aucune donnée personnelle sensible ni contenu que vous n’êtes pas autorisé à partager. L’autorisation de publier ne garantit ni acceptation ni réponse."
  );
  return `<section class="section contribution-page">
    ${heading}
    <p id="contribution-privacy">${privacy}</p>
    <form name="reader-contribution" method="POST" action="/contribution-thanks.html"
      data-netlify="true" netlify-honeypot="website" aria-describedby="contribution-privacy">
      <input type="hidden" name="form-name" value="reader-contribution">
      <div hidden><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div>
      <div class="contribution-grid">
        <label>${copy("Section (required)", "栏目（必填）", "Rubrique (obligatoire)")}
          <select name="section" required>
            ${option("", "Choose a section", "选择栏目", "Choisir une rubrique")}
            ${option("vocabulary", "Dictionary, Explorer or Mapper", "词典、语言书浏览器或映射器", "Dictionnaire, explorateur ou cartographe")}
            ${option("space", "Space language: design or discussion", "航天语言：设计或讨论", "Langage spatial : conception ou discussion")}
            ${option("research", "Research: protocols or hypotheses", "研究：协议或假说", "Recherche : protocoles ou hypothèses")}
            ${option("collanguage", "Feedback on Jinkai Liu’s Vocabulary", "劉金凱词汇反馈", "Retour sur le vocabulaire de Jinkai Liu")}
          </select>
        </label>
        <label>${copy("Contribution type (required)", "投稿类型（必填）", "Type de contribution (obligatoire)")}
          <select name="kind" required>
            ${option("", "Choose a type", "选择类型", "Choisir un type")}
            ${option("new-word", "New word", "新词建议", "Nouveau mot")}
            ${option("correction", "Correction", "纠错", "Correction")}
            ${option("evidence", "Evidence", "证据补充", "Éléments de preuve")}
            ${option("design", "Design", "设计建议", "Proposition de conception")}
            ${option("other", "Other feedback", "其他反馈", "Autre retour")}
          </select>
        </label>
      </div>
      <label>${copy("Title or word form (required)", "标题或词形（必填）", "Titre ou forme du mot (obligatoire)")}
        <input name="subject" required maxlength="120" pattern=".*[^\\s].*" autocomplete="off">
      </label>
      <label>${copy("Description (required, up to 3,000 characters)", "说明（必填，最多 3,000 字符）", "Description (obligatoire, 3 000 caractères maximum)")}
        <textarea name="description" required maxlength="3000" rows="5"></textarea>
      </label>
      <label>${copy("Source URLs (optional)", "来源网址（选填）", "URL des sources (facultatif)")}
        <input name="sources" type="text" maxlength="1500" inputmode="url" autocapitalize="none" autocomplete="off"
          pattern="https?:\\/\\/[^\\s]+(\\s+https?:\\/\\/[^\\s]+)*" aria-describedby="contribution-sources-help">
      </label>
      <p class="small" id="contribution-sources-help">${copy(
        "Enter HTTP or HTTPS URLs separated by spaces. The form records them as text.",
        "仅填写 HTTP 或 HTTPS 网址，多个网址用空格分隔。表单只按文本记录。",
        "Saisissez des URL HTTP ou HTTPS séparées par des espaces. Le formulaire les enregistre comme texte."
      )}</p>
      <div class="contribution-grid">
        <label>${copy("Display name or pseudonym (optional)", "署名或化名（选填）", "Nom à afficher ou pseudonyme (facultatif)")}
          <input name="credit" maxlength="80" autocomplete="off">
        </label>
        <label>${copy("Private contact email (optional)", "联系邮箱（选填，不公开）", "Adresse électronique privée (facultatif)")}
          <input name="email" type="email" maxlength="254" autocomplete="email">
        </label>
      </div>
      <fieldset>
        <legend>${copy("Publication preference", "公开偏好", "Préférence de publication")}</legend>
        <label><input type="radio" name="publication" value="private" checked required>
          ${copy("Private feedback only", "仅私下反馈", "Retour privé uniquement")}</label>
        <label><input type="radio" name="publication" value="anonymous">
          ${copy("Allow anonymous publication after review", "允许审核后匿名公开", "Autoriser une publication anonyme après examen")}</label>
        <label><input type="radio" name="publication" value="credited">
          ${copy("Allow publication after review with my chosen credit", "允许审核后按我选择的署名公开", "Autoriser une publication après examen sous le nom choisi")}</label>
      </fieldset>
      <label class="contribution-consent"><input type="checkbox" name="review-consent" value="yes" required>
        ${copy(
          "I agree that Netlify may receive my submission and authorized site administrators may process it for review (required).",
          "我同意 Netlify 接收投稿，并由有权限的站点管理员处理和审核（必选）。",
          "J’accepte que Netlify reçoive ma contribution et que les administrateurs autorisés la traitent pour examen (obligatoire)."
        )}</label>
      <button type="submit">${copy("Send contribution", "发送投稿", "Envoyer la contribution")}</button>
      <div class="contribution-status" role="status" aria-live="polite" aria-atomic="true">
        <p data-contribution-status="sending" hidden>${copy("Sending…", "正在发送…", "Envoi en cours…")}</p>
        <p data-contribution-status="offline" hidden>${copy("You’re offline. Reconnect to send. Nothing is queued.", "当前离线。请联网后发送，投稿不会排队。", "Vous êtes hors ligne. Reconnectez-vous pour envoyer. Aucun envoi n’est mis en attente.")}</p>
        <p data-contribution-status="error" hidden>${copy("Delivery could not be confirmed. Your text is still here. Check your connection before trying again.", "未能确认投稿送达。已填写内容仍在本页，请检查连接后再试。", "La réception n’a pas pu être confirmée. Votre texte est toujours ici. Vérifiez votre connexion avant de réessayer.")}</p>
        <p data-contribution-status="timeout" hidden>${copy("The server did not reply in time. Your submission may have arrived. Please avoid sending it again right away.", "服务器响应超时，投稿可能已送达。请不要立即重复发送。", "Le serveur n’a pas répondu à temps. Votre contribution a peut-être été reçue. Évitez de la renvoyer immédiatement.")}</p>
        <p data-contribution-status="invalid" hidden>${copy("Enter a description and check that each source is a valid HTTP or HTTPS URL.", "请填写说明，并检查来源网址是否均为有效的 HTTP 或 HTTPS 网址。", "Saisissez une description et vérifiez que chaque source est une URL HTTP ou HTTPS valide.")}</p>
        <p data-contribution-status="success" hidden>${copy("Submission accepted for review.", "投稿已接收，等待审核。", "Contribution reçue pour examen.")}</p>
      </div>
      <noscript><p>${copy("Submitting opens the response page. If the submission is rejected, use your browser’s Back button to return to the form.", "发送后会打开响应页面。如发送被拒，请用浏览器的返回按钮回到表单。", "L’envoi ouvre la page de réponse. Si l’envoi est rejeté, utilisez le bouton Retour du navigateur pour revenir au formulaire.")}</p></noscript>
    </form>
  </section>`;
}

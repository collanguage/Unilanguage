import { communityTitle, renderCommunityResearch } from "./community-research.mjs";

const pageTitles = {
  "community-research.html": communityTitle,
  "research-contribute.html": ["Submit research", "研究投稿", "Soumettre une recherche"],
  "contribute.html": ["Submit a contribution", "在线投稿", "Envoyer une contribution"],
  "contribution-thanks.html": ["Thank you for contributing", "感谢参与", "Merci pour votre contribution"],
};

export function contributionTitle(name) {
  return pageTitles[name];
}

export function renderContributionPage(name, localized, escapeHtml) {
  const copy = (...strings) => localized(...strings.slice(0, 2), escapeHtml, strings[2]);
  if (name === "community-research.html") return renderCommunityResearch(localized, escapeHtml);
  const research = name === "research-contribute.html";
  const formName = research ? "community-research" : "reader-contribution";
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
    ${research ? `<p>${copy("Submissions stay private while awaiting review. If no editor is available, a submission remains pending. Automatic checks can flag missing fields, duplicates, lengths and URL formatting. An editor must confirm before anything is published.",
      "投稿在待审期间保持私下可见。无人审核时继续待审。机器只辅助检查缺项、重复、长度和网址格式，公开前须由编辑人工确认。",
      "Les envois restent privés tant qu’ils sont en attente. Sans responsable disponible, ils restent en attente. Des contrôles automatiques peuvent signaler des champs manquants, des doublons, des longueurs ou des URL mal formées. La publication exige une confirmation éditoriale.")}</p>` : `<p><a href="research-contribute.html">${copy("Submitting a study or paper? Use the research form.", "提交研究正文或论文？使用研究投稿表单。", "Pour une étude ou un article, utilisez le formulaire de recherche.")}</a></p>`}
    ${research ? "" : `<p id="art-suggestion">${copy(
      "For an art association, choose Art association and name the word or proposal, artwork title, creator, source link and reason for suggesting it. An editor reviews it privately. Public use requires separate publication permission.",
      "推荐作品时，请选择「艺术联想」，填写相关词条或提案、作品名、创作者、来源链接和推荐理由。建议由编辑私下审核，公开须另行授权。",
      "Pour proposer une œuvre, choisissez Association artistique et indiquez le mot ou la proposition, le titre, le créateur, le lien source et votre motif. L’examen est privé. Toute publication exige une autorisation distincte."
    )}</p>`}
    <form data-reader-contribution name="${formName}" method="POST" action="/contribution-thanks.html"
      data-netlify="true" netlify-honeypot="website" aria-describedby="contribution-privacy">
      <input type="hidden" name="form-name" value="${formName}">
      <div hidden><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div>
      ${research ? "" : `<div class="contribution-grid">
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
            ${option("art-association", "Art association", "艺术联想", "Association artistique")}
            ${option("design", "Design", "设计建议", "Proposition de conception")}
            ${option("other", "Other feedback", "其他反馈", "Autre retour")}
          </select>
        </label>
      </div>`}
      <label>${research ? copy("Research title (required)", "研究标题（必填）", "Titre de la recherche (obligatoire)") : copy("Title or word form (required)", "标题或词形（必填）", "Titre ou forme du mot (obligatoire)")}
        <input name="subject" required maxlength="120" pattern=".*[^\\s].*" autocomplete="off">
      </label>
      <label>${research ? copy("Abstract (required)", "研究摘要（必填）", "Résumé (obligatoire)") : copy("Description (required, up to 3,000 characters)", "说明（必填，最多 3,000 字符）", "Description (obligatoire, 3 000 caractères maximum)")}
        <textarea name="description" required maxlength="3000" rows="5"></textarea>
      </label>
      ${research ? `<label>${copy("Research text or paper URL (required)", "研究正文或论文网址（必填）", "Texte de recherche ou URL de l’article (obligatoire)")}
        <textarea name="material" required maxlength="12000" rows="7"></textarea>
      </label>
      <p class="small">${copy("Paste the text or enter a single HTTP or HTTPS link. Links are stored as text and are not fetched.",
        "可粘贴正文或填写一个 HTTP 或 HTTPS 网址。网址仅作为文本记录。",
        "Collez le texte ou saisissez un seul lien HTTP ou HTTPS. Les adresses sont enregistrées comme texte, sans consultation automatique.")}</p>` : ""}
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
        <label>${research ? copy("Author credit or pseudonym (required)", "作者署名或化名（必填）", "Nom d’auteur ou pseudonyme (obligatoire)") : copy("Display name or pseudonym (optional)", "署名或化名（选填）", "Nom à afficher ou pseudonyme (facultatif)")}
          <input name="credit" maxlength="80" autocomplete="off"${research ? ' required pattern=".*[^\\s].*"' : ""}>
        </label>
        <label>${copy("Private contact email (optional)", "联系邮箱（选填，不公开）", "Adresse électronique privée (facultatif)")}
          <input name="email" type="email" maxlength="254" autocomplete="email">
        </label>
      </div>
      ${research ? `<label class="contribution-consent"><input type="checkbox" name="publication-consent" value="yes">
        ${copy("I explicitly allow publication of this research and its sources with my chosen author credit after editorial review (optional). Leave unchecked for private review only.",
          "我明确同意经人工审核后，按我选择的作者署名公开此研究及其来源（选填）。不勾选即仅供私下审核。",
          "J’autorise explicitement, après examen éditorial, la publication de cette recherche et de ses sources sous le nom d’auteur choisi (facultatif). Laissez cette case décochée pour un examen uniquement privé.")}</label>` : `<fieldset>
        <legend>${copy("Publication preference", "公开偏好", "Préférence de publication")}</legend>
        <label><input type="radio" name="publication" value="private" checked required>
          ${copy("Private feedback only", "仅私下反馈", "Retour privé uniquement")}</label>
        <label><input type="radio" name="publication" value="anonymous">
          ${copy("Allow anonymous publication after review", "允许审核后匿名公开", "Autoriser une publication anonyme après examen")}</label>
        <label><input type="radio" name="publication" value="credited">
          ${copy("Allow publication after review with my chosen credit", "允许审核后按我选择的署名公开", "Autoriser une publication après examen sous le nom choisi")}</label>
      </fieldset>`}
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
        ${research ? `<p data-contribution-status="invalid-material" hidden>${copy("Enter research text or a valid HTTP or HTTPS paper URL.", "请填写研究正文或有效的 HTTP 或 HTTPS 论文网址。", "Saisissez le texte de recherche ou une URL HTTP ou HTTPS valide.")}</p>` : ""}
        <p data-contribution-status="success" hidden>${copy("Submission accepted for review.", "投稿已接收，等待审核。", "Contribution reçue pour examen.")}</p>
      </div>
      <noscript><p>${copy("Submitting opens the response page. If the submission is rejected, use your browser’s Back button to return to the form.", "发送后会打开响应页面。如发送被拒，请用浏览器的返回按钮回到表单。", "L’envoi ouvre la page de réponse. Si l’envoi est rejeté, utilisez le bouton Retour du navigateur pour revenir au formulaire.")}</p></noscript>
    </form>
  </section>`;
}

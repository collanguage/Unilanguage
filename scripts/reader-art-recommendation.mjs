export const recommendationTitle = ["Recommend music or art", "推荐音乐或画作", "Recommander une musique ou une œuvre d’art"];

const fields = [
  ["source", ["Work link (required)", "作品链接（必填）", "Lien vers l’œuvre (obligatoire)"]],
  ["credit", ["Name or pseudonym (optional)", "署名或化名（选填）", "Nom ou pseudonyme (facultatif)"]],
  ["subject", ["Work title (optional)", "作品名（选填）", "Titre de l’œuvre (facultatif)"]],
  ["description", ["Related word or reason (optional)", "关联词条或理由（选填）", "Mot associé ou raison (facultatif)"]],
];

export function renderArtRecommendation(copy) {
  return `<section class="section contribution-page art-recommendation">
    <h1>${copy(...recommendationTitle)}</h1>
    <p><a href="inspiration.html#share-art">${copy(
      "Share a music or art link publicly in Inspiration Square",
      "在灵感广场公开分享音乐或画作链接",
      "Partager publiquement un lien musical ou artistique sur la Place des idées"
    )}</a></p>
    <p id="art-review-privacy">${copy(
      "Netlify Forms receives your recommendation for private review by authorized editors. Sending it does not publish it. Publication requires separate permission and uses the credit you choose.",
      "推荐由 Netlify Forms 接收，仅供授权编辑私下整理。提交后不会立即公开。公开须另行取得同意，并保留你选择的署名。",
      "Netlify Forms reçoit votre recommandation pour examen privé par les responsables autorisés. L’envoi ne la publie pas. La publication exige une autorisation distincte et respecte le nom choisi."
    )}</p>
    <form data-reader-contribution data-art-recommendation name="art-recommendation" method="POST"
      action="/contribution-thanks.html" data-netlify="true" netlify-honeypot="website" aria-describedby="art-review-privacy">
      <input type="hidden" name="form-name" value="art-recommendation">
      <div hidden><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div>
      <div data-art-editor>
        <label>${copy(...fields[0][1])}
          <input name="source" type="url" required maxlength="1500" inputmode="url" autocapitalize="none"
            autocomplete="off" pattern="https?:\\/\\/[^\\s\\/@?#]+(?:[\\/?#][^\\s]*)?" placeholder="https://…">
        </label>
        <label>${copy(...fields[1][1])}<input name="credit" maxlength="80" autocomplete="off"></label>
        <label>${copy(...fields[2][1])}<input name="subject" maxlength="120"></label>
        <label>${copy(...fields[3][1])}<textarea name="description" maxlength="1000" rows="2"></textarea></label>
        <label class="contribution-consent">
          <input type="checkbox" name="publication-consent" value="yes">
          ${copy(
            "I allow editors to publish this recommendation after review with my chosen credit, or anonymously if I leave it blank.",
            "我同意编辑审核后按所选署名公开此推荐。若未填写署名，则匿名公开。",
            "J’autorise la publication après examen sous le nom choisi, ou de façon anonyme si je ne renseigne aucun nom."
          )}
        </label>
      </div>
      <button type="submit" data-art-preview-button hidden>${copy("Preview recommendation", "预览推荐", "Prévisualiser")}</button>
      <section data-art-preview hidden aria-labelledby="art-preview-title">
        <h2 id="art-preview-title" tabindex="-1">${copy("Recommendation preview", "推荐预览", "Aperçu de la recommandation")}</h2>
        <p>${copy("Nothing has been sent. Links are shown as text.", "尚未发送。作品链接仅以文本显示。", "Rien n’a été envoyé. Les liens sont affichés sous forme de texte.")}</p>
        <dl>${fields.map(([key, labels]) => `<div data-art-preview-field="${key}" hidden><dt>${copy(...labels)}</dt><dd></dd></div>`).join("")}</dl>
        <p data-art-preview-private>${copy("Private review only", "仅供私下整理", "Examen privé uniquement")}</p>
        <p data-art-preview-permission hidden>${copy("Publication permitted after review with the chosen credit or anonymously if blank", "已同意审核后按所选署名公开，署名留空则匿名", "Publication autorisée après examen sous le nom choisi, ou anonymement si aucun nom n’est indiqué")}</p>
        <button type="button" data-art-edit>${copy("Edit recommendation", "返回修改", "Modifier la recommandation")}</button>
      </section>
      <button type="submit" data-art-send>${copy("Send for private review", "发送供私下整理", "Envoyer pour examen privé")}</button>
      <div class="contribution-status" role="status" aria-live="polite" aria-atomic="true">
        <p data-contribution-status="sending" hidden>${copy("Sending…", "正在发送…", "Envoi en cours…")}</p>
        <p data-contribution-status="offline" hidden>${copy("You’re offline. Nothing is queued.", "当前离线，推荐不会排队发送。", "Vous êtes hors ligne. Aucun envoi n’est mis en attente.")}</p>
        <p data-contribution-status="invalid" hidden>${copy("Enter a valid HTTP or HTTPS work link.", "请输入有效的 HTTP 或 HTTPS 作品链接。", "Saisissez un lien HTTP ou HTTPS valide.")}</p>
        <p data-contribution-status="error" hidden>${copy("Delivery could not be confirmed. Your recommendation is still here.", "未能确认送达。推荐内容仍在本页。", "La réception n’a pas pu être confirmée. Votre recommandation est toujours ici.")}</p>
        <p data-contribution-status="timeout" hidden>${copy("The request timed out. It may have arrived. Please avoid sending it again right away.", "服务器响应超时，推荐可能已送达。请勿立即重复发送。", "Le délai a expiré. La recommandation a peut-être été reçue. Évitez de la renvoyer immédiatement.")}</p>
      </div>
      <noscript><p>${copy("Preview requires JavaScript. You can still send this recommendation for private review.", "预览需要 JavaScript。你仍可发送推荐供私下整理。", "L’aperçu nécessite JavaScript. Vous pouvez toujours envoyer la recommandation pour examen privé.")}</p></noscript>
    </form>
  </section>`;
}

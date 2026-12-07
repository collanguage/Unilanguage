(function () {
  const form = document.querySelector('form[data-reader-contribution]');
  if (!form) return;

  const kind = form.elements.namedItem("kind");
  if (kind && !kind.value && new URL(location.href).searchParams.get("kind") === "art-association") {
    kind.value = "art-association";
  }

  const art = form.hasAttribute("data-art-recommendation");
  const submit = form.querySelector(art ? "[data-art-send]" : 'button[type="submit"]');
  const messages = form.querySelectorAll("[data-contribution-status]");
  let sending = false;

  function showStatus(status) {
    for (const message of messages) message.hidden = message.dataset.contributionStatus !== status;
  }

  function validSource(value) {
    if (!/^https?:\/\//.test(value)) return false;
    try {
      const url = new URL(value);
      return !!url.hostname && !url.username && !url.password;
    } catch {
      return false;
    }
  }

  const editor = form.querySelector("[data-art-editor]");
  const preview = form.querySelector("[data-art-preview]");
  const previewButton = form.querySelector("[data-art-preview-button]");
  if (art) {
    previewButton.hidden = false;
    submit.hidden = true;
    form.querySelector("[data-art-edit]").addEventListener("click", () => {
      if (sending) return;
      editor.hidden = false;
      previewButton.hidden = false;
      preview.hidden = true;
      submit.hidden = true;
      showStatus("");
      form.elements.source.focus();
    });
  }

  function showArtPreview(fields) {
    for (const row of preview.querySelectorAll("[data-art-preview-field]")) {
      const value = fields.get(row.dataset.artPreviewField).trim();
      row.querySelector("dd").textContent = value;
      row.hidden = !value;
    }
    const allowed = fields.get("publication-consent") === "yes";
    preview.querySelector("[data-art-preview-private]").hidden = allowed;
    preview.querySelector("[data-art-preview-permission]").hidden = !allowed;
    editor.hidden = true;
    previewButton.hidden = true;
    preview.hidden = false;
    submit.hidden = false;
    showStatus("");
    preview.querySelector("h2").focus();
  }

  window.addEventListener("offline", () => { if (!sending) showStatus("offline"); });
  window.addEventListener("online", () => { if (!sending) showStatus(""); });
  if (!navigator.onLine) showStatus("offline");

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (sending) return;
    if ((!art || !preview.hidden) && !navigator.onLine) {
      showStatus("offline");
      return;
    }
    const fields = new FormData(form);
    if (art) {
      if (!validSource(fields.get("source"))) {
        showStatus("invalid");
        form.elements.source.focus();
        return;
      }
      if (preview.hidden) {
        showArtPreview(fields);
        return;
      }
    } else {
      const sources = fields.get("sources").trim();
      const description = form.elements.description;
      const invalid = !description.value.trim() ? description :
        sources && !sources.split(/\s+/).every(validSource) ? form.elements.sources : null;
      if (invalid) {
        showStatus("invalid");
        invalid.focus();
        return;
      }
    }
    const material = form.elements.material;
    const researchText = material?.value.trim();
    if (material && (!researchText || (/^\S+:\/\/\S+$/.test(researchText) && !validSource(researchText)))) {
      showStatus("invalid-material");
      material.focus();
      return;
    }

    sending = true;
    submit.disabled = true;
    const edit = preview?.querySelector("[data-art-edit]");
    if (edit) edit.disabled = true;
    showStatus("sending");
    const action = new URL(form.action);
    try {
      const endpoint = art ? "/recommend-art.html" : material ? "/research-contribute.html" : "/contribute.html";
      const response = await fetch(endpoint, {
        method: "POST",
        mode: "same-origin",
        cache: "no-store",
        signal: AbortSignal.timeout(20000),
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(fields).toString(),
      });
      if (response.ok && new URL(response.url).origin === location.origin) {
        form.reset();
        showStatus("success");
        location.assign(window.UnilanguageInterface?.url(action.href) ?? action.href);
        return;
      }
      showStatus("error");
    } catch (error) {
      showStatus(error.name === "TimeoutError" ? "timeout" : "error");
    }
    sending = false;
    submit.disabled = false;
    if (edit) edit.disabled = false;
  });
})();

(function () {
  const form = document.querySelector('form[data-reader-contribution]');
  if (!form) return;

  const kind = form.elements.namedItem("kind");
  if (kind && !kind.value && new URL(location.href).searchParams.get("kind") === "art-association") {
    kind.value = "art-association";
  }

  const submit = form.querySelector('button[type="submit"]');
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

  window.addEventListener("offline", () => { if (!sending) showStatus("offline"); });
  window.addEventListener("online", () => { if (!sending) showStatus(""); });
  if (!navigator.onLine) showStatus("offline");

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (sending) return;
    if (!navigator.onLine) {
      showStatus("offline");
      return;
    }

    const fields = new FormData(form);
    const sources = fields.get("sources").trim();
    const description = form.elements.description;
    const sourceInput = form.elements.sources;
    const invalid = !description.value.trim() ? description :
      sources && !sources.split(/\s+/).every(validSource) ? sourceInput : null;
    if (invalid) {
      showStatus("invalid");
      invalid.focus();
      return;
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
    showStatus("sending");
    const action = new URL(form.action);
    try {
      const response = await fetch(material ? "/research-contribute.html" : "/contribute.html", {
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
  });
})();

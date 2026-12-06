(function () {
  const form = document.querySelector('form[name="reader-contribution"]');
  if (!form) return;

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

    sending = true;
    submit.disabled = true;
    showStatus("sending");
    const action = new URL(form.action);
    // POST to the detected form document. A static echo of it has no receipt marker.
    const endpoint = new URL("/contribute.html", action);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        mode: "same-origin",
        cache: "no-store",
        signal: AbortSignal.timeout(20000),
        body: new URLSearchParams(fields),
      });
      const receipt = response.ok &&
        new URL(response.url).origin === action.origin &&
        new DOMParser().parseFromString(await response.text(), "text/html")
          .querySelector("[data-contribution-receipt]");
      if (!receipt) {
        showStatus("error");
        return;
      }
      form.reset();
      showStatus("success");
      location.assign(window.UnilanguageInterface?.url(action.href) ?? action.href);
    } catch {
      showStatus(navigator.onLine ? "error" : "offline");
    } finally {
      sending = false;
      submit.disabled = false;
    }
  });
})();

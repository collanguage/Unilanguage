(() => {
  const page = document.querySelector("[data-inspiration-enabled]");
  if (!page) return;

  const find = selector => page.querySelector(selector);
  const ui = find("[data-inspiration-ui]");
  const draft = find("[data-draft]");
  const previewForm = find("[data-preview]");
  const manager = find("[data-manage]");
  const withdrawal = find("[data-withdraw]");
  const reportForm = find("[data-report]");
  const credentialResult = find("[data-credential-result]");
  const feed = find("[data-feed]");
  const status = find("[data-inspiration-status]");
  const templates = new Map(Array.from(page.querySelectorAll("template[data-idea-message]"),
    template => [template.dataset.ideaMessage, template]));
  const message = key => templates.get(key)?.content.cloneNode(true);
  let draftApproval, owner, reportedId, pending;
  let refreshVersion = 0;

  function show(target, key) {
    target.replaceChildren(...(key ? [message(key) ?? message("unavailable")] : []));
  }

  async function request(input) {
    const response = await fetch("/api/inspiration", input ? {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(input),
      cache:"no-store", signal:AbortSignal.timeout(12000),
    } : {cache:"no-store", signal:AbortSignal.timeout(12000)});
    const data = await response.json();
    if (!response.ok) throw new Error(data.code);
    return data;
  }

  function article(item, withReport = false) {
    const node = document.createElement("article");
    node.className = "card";
    const label = document.createElement("p");
    show(label,"label");
    const title = document.createElement("h3");
    title.textContent = item.title;
    const alias = document.createElement("p");
    alias.textContent = item.alias;
    const body = document.createElement("p");
    body.className = "inspiration-text";
    body.textContent = item.body;
    node.append(label,title,alias,body);
    if (withReport) {
      const button = document.createElement("button");
      button.type = "button";
      show(button,"report");
      button.addEventListener("click", () => {
        if (pending) return;
        reportedId = item.id;
        reportForm.hidden = false;
        reportForm.reset();
        reportForm.elements.reason.focus();
      });
      node.append(button);
    }
    return node;
  }

  async function refresh() {
    const version = ++refreshVersion;
    show(find("[data-feed-status]"), "loading");
    feed.replaceChildren();
    try {
      const {items} = await request();
      if (version !== refreshVersion) return;
      feed.replaceChildren(...items.map(item => article(item,true)));
      show(find("[data-feed-status]"), items.length ? "" : "empty");
    } catch {
      if (version === refreshVersion) show(find("[data-feed-status]"), "unavailable");
    }
  }

  function invalidate() {
    draftApproval = null;
    previewForm.hidden = true;
    previewForm.reset();
  }

  function resetDraft() {
    owner = null;
    invalidate();
    withdrawal.hidden = true;
    withdrawal.reset();
    draft.reset();
    draft.elements.alias.readOnly = false;
    find('[data-command="cancel"]').hidden = true;
  }

  function submit(form, action) {
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (pending) return;
      pending = true;
      event.submitter?.setAttribute("disabled", "");
      show(status,"loading");
      try { await action(); }
      catch (error) { show(status,error.message); status.focus(); }
      finally {
        event.submitter?.removeAttribute("disabled");
        pending = false;
      }
    });
  }

  draft.addEventListener("input", invalidate);
  submit(draft, async () => {
    const fields = Object.fromEntries(new FormData(draft));
    const existing = owner;
    const {item,proof} = await request({action:"preview", ...fields, ...existing});
    const current = Object.fromEntries(new FormData(draft));
    if (owner !== existing || Object.keys(fields).some(key => fields[key] !== current[key])) {
      show(status,"confirm");
      return;
    }
    draftApproval = {...fields,...existing,proof};
    find("[data-preview-content]").replaceChildren(article(item));
    previewForm.hidden = false;
    previewForm.querySelector("h3").focus();
    show(status,"preview");
  });

  submit(previewForm, async () => {
    if (!draftApproval || !previewForm.elements.confirmed.checked) throw new Error("confirm");
    const result = await request({action:"publish",...draftApproval,confirmed:true});
    resetDraft();
    if (result.credential) {
      find("[data-credential-output]").value = result.item.id + "." + result.credential;
      credentialResult.hidden = false;
      credentialResult.querySelector("h3").focus();
    }
    show(status,result.held ? "held" : "published");
    await refresh();
  });

  submit(manager, async () => {
    const [id,credential,extra] = manager.elements.code.value.trim().split(".");
    if (extra !== undefined || !id || !credential) throw new Error("credential");
    const {item} = await request({action:"manage",id,credential});
    resetDraft();
    owner = {id,credential,version:item.version};
    manager.reset();
    draft.elements.title.value = item.title;
    draft.elements.body.value = item.body;
    draft.elements.alias.value = item.alias;
    draft.elements.alias.readOnly = true;
    draft.closest("details").open = true;
    withdrawal.hidden = false;
    find('[data-command="cancel"]').hidden = false;
    draft.elements.title.focus();
    show(status,"");
  });

  submit(withdrawal, async () => {
    if (!owner) throw new Error("credential");
    await request({action:"withdraw", ...owner});
    resetDraft();
    find("[data-credential-output]").value = "";
    credentialResult.hidden = true;
    show(status,"withdrawn");
    status.focus();
    await refresh();
  });

  submit(reportForm, async () => {
    await request({action:"report",id:reportedId,reason:reportForm.elements.reason.value});
    reportForm.reset();
    reportForm.hidden = true;
    show(status,"reported");
    status.focus();
    await refresh();
  });

  find('[data-command="cancel"]').addEventListener("click", () => {
    if (pending) return;
    resetDraft();
    draft.elements.alias.focus();
  });
  find('[data-command="cancel-report"]').addEventListener("click", () => {
    if (pending) return;
    reportForm.reset();
    reportForm.hidden = true;
    find('[data-command="refresh"]').focus();
  });
  find('[data-command="refresh"]').addEventListener("click", refresh);
  window.addEventListener("pagehide", () => {
    find("[data-credential-output]").value = "";
    credentialResult.hidden = true;
    manager.reset();
    resetDraft();
  });
  window.addEventListener("pageshow", event => { if (event.persisted) refresh(); });
  ui.hidden = false;
  refresh();
})();

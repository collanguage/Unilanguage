// Search only the independent Yunnan reference index. No guessed glyphs or network lookup.
(function () {
  "use strict";
  function normalize(value) {
    return String(value).normalize("NFKC").toLowerCase().trim().replace(/\s+/g, " ");
  }
  function matches(reference, query) {
    const text = normalize(reference);
    return normalize(query).split(" ").filter(Boolean).every(term => text.includes(term));
  }
  if (typeof module !== "undefined" && module.exports) module.exports = {matches};
  if (typeof document === "undefined") return;
  function initialize() {
    const controls = document.querySelector("[data-yunnan-reference-search]");
    const list = document.getElementById("yunnan-reference-list");
    if (!controls || !list) return;
    const input = document.getElementById("yunnan-reference-query");
    const count = controls.querySelector("[data-yunnan-search-count]");
    const clear = controls.querySelector("[data-yunnan-search-clear]");
    const rows = [...list.querySelectorAll("[data-yunnan-ref]")];
    if (!input || !count || !clear || !rows.length) return;
    const update = () => {
      let visible = 0;
      for (const row of rows) {
        const show = matches(row.dataset.yunnanRef, input.value);
        row.hidden = !show;
        if (show) visible++;
      }
      count.textContent = String(visible);
    };
    input.addEventListener("input", update);
    clear.addEventListener("click", () => { input.value = ""; update(); input.focus(); });
    update();
    controls.hidden = false;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, {once:true});
  else initialize();
})();

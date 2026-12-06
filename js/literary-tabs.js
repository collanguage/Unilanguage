(() => {
  const tablists = document.querySelectorAll("[data-literary-tabs]");
  const parallelTabs = new Map();

  tablists.forEach((tablist) => {
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const panels = tabs
      .map((tab) => document.getElementById(tab.getAttribute("aria-controls")))
      .filter(Boolean);

    const select = (nextTab, focus = false) => {
      tabs.forEach((tab) => {
        const selected = tab === nextTab;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== nextTab.getAttribute("aria-controls");
      });
      if (focus) nextTab.focus();
    };

    function choose(tab, focus = false) {
      select(tab, focus);
      const key = sourcePanel(tab);
      for (const selectPeer of parallelTabs.get(key) || []) selectPeer(tab);
    }

    function sourcePanel(tab) {
      const panel = tab.getAttribute("aria-controls");
      return /^reading-(?:en|zh-Hans)-/.test(panel)
        ? panel.replace(/^reading-(?:en|zh-Hans)-/, "")
        : null;
    }

    tabs.forEach((tab, index) => {
      const key = sourcePanel(tab);
      if (key) {
        if (!parallelTabs.has(key)) parallelTabs.set(key, []);
        parallelTabs.get(key).push(active => {
          if (active !== tab) select(tab);
        });
      }
      tab.addEventListener("click", () => choose(tab));
      tab.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        let nextIndex = index;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabs.length - 1;
        choose(tabs[nextIndex], true);
      });
    });

    const initial = tabs.find((tab) => tab.getAttribute("aria-selected") === "true") || tabs[0];
    if (initial) select(initial);
  });
})();

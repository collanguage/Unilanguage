(() => {
  const root = document.querySelector('[data-legacy-vocabulary]');
  if (!root) return;
  const input = root.querySelector('#legacy-query');
  const cards = [...root.querySelectorAll('[data-legacy-search]')];
  const filter = () => {
    const query = input.value.normalize('NFKC').toLocaleLowerCase().trim();
    cards.forEach(card => { card.hidden = !card.dataset.legacySearch.includes(query); });
    root.querySelectorAll('[data-legacy-group]').forEach(group => {
      const empty = ![...group.querySelectorAll('[data-legacy-search]')].some(card => !card.hidden);
      group.hidden = empty;
      const link = root.querySelector('[data-legacy-letter="' + group.dataset.legacyGroup + '"]');
      link.hidden = empty;
    });
    root.querySelector('[data-legacy-empty]').hidden = cards.some(card => !card.hidden);
  };
  input.addEventListener('input', filter);
  root.querySelector('form').addEventListener('submit', event => event.preventDefault());
  root.querySelector('form').addEventListener('reset', () => { input.value = ''; filter(); input.focus(); });
})();

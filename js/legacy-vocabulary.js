(() => {
  const root = document.querySelector('[data-legacy-vocabulary]');
  if (!root) return;
  const input = root.querySelector('#legacy-query');
  const cards = [...root.querySelectorAll('[data-legacy-search]')];
  const language = root.querySelector('[data-vocab-filter]');
  const filter = () => {
    const query = input.value.normalize('NFKC').toLocaleLowerCase().trim();
    cards.forEach(card => {
      const ls = (card.dataset.vocabLanguages || '').split(' ');
      const selected = language?.querySelector('input:checked')?.value || 'all';
      const matches = selected === 'all' || (selected === 'both' ? ls.includes('en') && ls.includes('fr') : ls.length === 1 && ls[0] === selected);
      card.hidden = !matches || !card.dataset.legacySearch.includes(query);
    });
    root.querySelectorAll('[data-formal-card-group]').forEach(group => {
      group.hidden = ![...group.querySelectorAll('[data-legacy-search]')].some(card => !card.hidden);
      const heading = group.querySelector('h3[id]');
      const link = heading && root.querySelector('a[href="#'+heading.id+'"]');
      if (link) link.hidden = group.hidden;
    });
    root.querySelectorAll('[data-legacy-group]').forEach(group => {
      const empty = ![...group.querySelectorAll('[data-legacy-search]')].some(card => !card.hidden);
      group.hidden = empty;
      const link = root.querySelector('[data-legacy-letter="' + group.dataset.legacyGroup + '"]');
      if (link) link.hidden = empty;
    });
    root.querySelector('[data-legacy-empty]').hidden = cards.some(card => !card.hidden);
  };
  input.addEventListener('input', filter);
  language?.addEventListener('change', filter);
  root.querySelector('form').addEventListener('submit', event => event.preventDefault());
  root.querySelector('form').addEventListener('reset', () => { input.value = ''; if (language) language.querySelector('input[value=all]').checked = true; filter(); input.focus(); });
})();

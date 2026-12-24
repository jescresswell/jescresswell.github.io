const printButton = document.querySelector('[data-print]');
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener('click', () => window.print());
  let closed = [];
  window.addEventListener('beforeprint', () => {
    closed = document.querySelectorAll('.cv details:not([open])');
    closed.forEach(section => section.open = true);
  });
  window.addEventListener('afterprint', () => closed.forEach(section => section.open = false));
}

const copyCitation = document.querySelector('[data-copy-citation]');
if (copyCitation) {
  const bibtex = copyCitation.closest('.citation').querySelector('pre');
  const label = copyCitation.querySelector('span');
  const defaultLabel = label.textContent;
  let resetLabel;
  copyCitation.hidden = false;
  copyCitation.addEventListener('click', async () => {
    clearTimeout(resetLabel);
    try {
      await navigator.clipboard.writeText(bibtex.textContent);
      bibtex.hidden = true;
      label.textContent = 'Copied';
    } catch {
      // Clipboard access can be blocked by browser permissions or an insecure origin.
      bibtex.hidden = false;
      bibtex.focus();
      window.getSelection().selectAllChildren(bibtex);
      label.textContent = 'Selected for manual copy';
    }
    resetLabel = setTimeout(() => { label.textContent = defaultLabel; }, 3000);
  });
}

const filters = document.querySelector('.filters');
if (filters) {
  const input = filters.querySelector('input');
  const year = filters.querySelector('select');
  const status = filters.querySelector('[role="status"]');
  const empty = document.querySelector('.empty');
  const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const groups = Array.from(document.querySelectorAll('.year-group'), section => ({
    section,
    entries: Array.from(section.querySelectorAll('.entry'), entry => ({
      entry, text: normalize([entry.textContent, entry.dataset.venue, section.dataset.year].join(' '))
    }))
  }));

  function filterEntries() {
    const terms = normalize(input.value.trim()).split(/\s+/);
    let count = 0;
    for (const { section, entries } of groups) {
      const matchingYear = !year.value || section.dataset.year === year.value;
      const before = count;
      for (const { entry, text } of entries) {
        entry.hidden = !matchingYear || !terms.every(term => text.includes(term));
        if (!entry.hidden) count++;
      }
      section.hidden = before === count;
    }
    const kind = status.dataset.kind;
    status.textContent = count + ' ' + (count === 1 ? kind.slice(0, -1) : kind);
    empty.hidden = count > 0;
  }

  input.addEventListener('input', filterEntries);
  year.addEventListener('change', filterEntries);
  empty.querySelector('button').addEventListener('click', () => {
    input.value = year.value = '';
    filterEntries();
    input.focus();
  });
  filters.hidden = false;
  window.addEventListener('pageshow', filterEntries);
  filterEntries();
}

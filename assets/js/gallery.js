const search = document.querySelector('.gallery-search');
const query = search.querySelector('input');
const count = search.querySelector('[role="status"]');
const noResults = document.querySelector('.gallery-empty');
const viewer = document.querySelector('.bird-viewer');
const art = viewer.querySelector('.viewer-art');
const previous = viewer.querySelector('.viewer-prev');
const next = viewer.querySelector('.viewer-next');

// Match common and scientific names, including searches like "red eyed" or "bewicks".
const simplify = text => text.toLowerCase().replace(/['’]/g, '').replace(/-/g, ' ');
const drawings = Array.from(document.querySelectorAll('.gallery-grid li'), item => ({
  item,
  name: simplify(item.textContent),
  figure: item.querySelector('figure')
}));
let matches = drawings;
let current;

function searchBirds() {
  const terms = simplify(query.value).trim().split(/\s+/);
  matches = drawings.filter(({ item, name }) => {
    item.hidden = !terms.every(term => name.includes(term));
    return !item.hidden;
  });
  count.textContent = matches.length + (matches.length === 1 ? ' bird' : ' birds');
  noResults.hidden = matches.length !== 0;
}

search.hidden = false;
query.addEventListener('input', searchBirds);
window.addEventListener('pageshow', searchBirds);
noResults.querySelector('button').addEventListener('click', () => {
  query.value = '';
  searchBirds();
  query.focus();
});

function showDrawing(index) {
  current = (index + matches.length) % matches.length;
  const figure = matches[current].figure.cloneNode(true);
  figure.querySelector('img').loading = 'eager';
  art.replaceChildren(figure);
  previous.hidden = next.hidden = matches.length === 1;
}

// The links open the original artwork if the browser doesn't support dialogs.
if (viewer.showModal) {
  drawings.forEach(drawing => {
    const link = drawing.item.querySelector('a');
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showDrawing(matches.indexOf(drawing));
      viewer.showModal();
    });
  });
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  previous.addEventListener('click', () => showDrawing(current - 1));
  next.addEventListener('click', () => showDrawing(current + 1));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showDrawing(current - 1);
    if (event.key === 'ArrowRight') showDrawing(current + 1);
  });
}

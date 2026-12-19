const regions = Array.from(document.querySelectorAll('.bird-region'));
const regionLinks = document.querySelectorAll('.bird-regions a');
const search = document.querySelector('.bird-search');
const query = search.querySelector('input');
const count = search.querySelector('[role="status"]');
const noResults = document.querySelector('.bird-empty');
const viewer = document.querySelector('.bird-viewer');
const art = viewer.querySelector('.viewer-art');
const previous = viewer.querySelector('.viewer-prev');
const next = viewer.querySelector('.viewer-next');

// Match common and scientific names, including searches like "red eyed" or "bewicks".
const simplify = text => text.toLowerCase().replace(/['’]/g, '').replace(/-/g, ' ');
const drawings = Array.from(document.querySelectorAll('.bird-grid li'), item => ({
  item,
  region: item.closest('.bird-region'),
  name: simplify(item.textContent),
  figure: item.querySelector('figure')
}));
let activeRegion;
let matches;
let current;

function searchBirds() {
  const terms = simplify(query.value).trim().split(/\s+/);
  matches = drawings.filter(({ item, region, name }) => {
    if (region !== activeRegion) return false;
    item.hidden = !terms.every(term => name.includes(term));
    return !item.hidden;
  });
  count.textContent = query.value.trim() ? matches.length + (matches.length === 1 ? ' bird' : ' birds') : '';
  noResults.hidden = matches.length !== 0;
}

// Without JavaScript, the links jump to the headings in the full list.
function selectRegion() {
  // Keep the current selection when following the site's skip or back-to-top links.
  const target = regions.find(region => '#' + region.id === location.hash)
    || (location.hash && activeRegion) || regions[0];
  if (!target) return;
  if (activeRegion && target !== activeRegion) {
    if (viewer.open) viewer.close();
    query.value = '';
  }
  activeRegion = target;
  for (const region of regions) {
    region.hidden = region !== activeRegion;
    region.querySelector('h2').hidden = true;
  }
  for (const link of regionLinks) {
    if (link.hash === '#' + activeRegion.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  searchBirds();
}

selectRegion();
search.hidden = !activeRegion;
query.addEventListener('input', searchBirds);
window.addEventListener('hashchange', selectRegion);
window.addEventListener('pageshow', selectRegion);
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

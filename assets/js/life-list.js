const allRegions = document.querySelector('.bird-regions button');
const regionLinks = Array.from(document.querySelectorAll('.bird-regions a'));
const results = document.querySelector('.bird-results');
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
let activeRegion = regionFromHash();
let searchAll = true;
let matches;
let current;

function regionFromHash() {
  return regionLinks.find(link => link.hash === location.hash) || regionLinks[0];
}

function searchBirds() {
  const text = simplify(query.value).trim();
  const terms = text.split(/\s+/);
  const acrossRegions = Boolean(text && searchAll);
  const totals = new Map();
  matches = [];
  let total = 0;
  for (const drawing of drawings) {
    const { item, region, name } = drawing;
    item.hidden = !terms.every(term => name.includes(term));
    if (item.hidden) continue;
    total++;
    totals.set(region, (totals.get(region) || 0) + 1);
    if (acrossRegions || activeRegion.hash === '#' + region.id) matches.push(drawing);
  }
  // Combine matches into a single grid without moving or duplicating the figures.
  results.classList.toggle('bird-grid', acrossRegions);
  allRegions.hidden = !text;
  allRegions.querySelector('span').textContent = total;
  allRegions.setAttribute('aria-pressed', String(acrossRegions));
  for (const link of regionLinks) {
    const region = document.getElementById(link.hash.slice(1));
    const size = totals.get(region) || 0;
    const selected = !acrossRegions && link === activeRegion;
    region.hidden = !size || !(acrossRegions || selected);
    region.querySelector('h2').hidden = true;
    link.querySelector('span').textContent = size;
    if (selected) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  count.textContent = text ? matches.length + (matches.length === 1 ? ' bird' : ' birds') : '';
  noResults.hidden = matches.length !== 0;
}

// Without JavaScript, the links jump to the headings in the full list.
function selectRegion() {
  if (location.hash === '#main' || location.hash === '#top') return;
  if (viewer.open) viewer.close();
  activeRegion = regionFromHash();
  searchAll = false;
  searchBirds();
}

function searchEverywhere() {
  searchAll = true;
  searchBirds();
}

searchBirds();
search.hidden = !activeRegion;
query.addEventListener('input', searchEverywhere);
allRegions.addEventListener('click', searchEverywhere);
for (const link of regionLinks) {
  // Clicking the current fragment again does not fire hashchange.
  link.addEventListener('click', event => {
    if (link.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      selectRegion();
    }
  });
}
window.addEventListener('hashchange', selectRegion);
window.addEventListener('pageshow', searchBirds);
noResults.querySelector('button').addEventListener('click', () => {
  query.value = '';
  searchBirds();
  query.focus();
});

function showDrawing(index) {
  current = (index + matches.length) % matches.length;
  const figure = matches[current].figure.cloneNode(true);
  const image = figure.querySelector('img');
  image.removeAttribute('srcset');
  image.removeAttribute('sizes');
  image.loading = 'eager';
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

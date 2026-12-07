// Search the site index and make the image map responsive.
const search = document.getElementById('siteSearch');
if (search) {
  const items = [...document.querySelectorAll('#siteResults li')];
  function filterPages() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    items.forEach(item => {
      item.hidden = !item.textContent.toLowerCase().includes(query);
      if (!item.hidden) count++;
    });
    document.getElementById('searchCount').textContent = count + ' page(s) found';
  }
  search.addEventListener('input', filterPages);
  filterPages();
}
const mapImage = document.querySelector('img[usemap="#studyMap"]');
if (mapImage) {
  const areas = [...document.querySelectorAll('map[name="studyMap"] area')];
  const coords = areas.map(area => area.coords.split(',').map(Number));
  function resizeMap() {
    const scale = mapImage.clientWidth / 760;
    if (scale) areas.forEach((area, i) => area.coords = coords[i].map(n => Math.round(n * scale)).join(','));
  }
  mapImage.addEventListener('load', resizeMap);
  window.addEventListener('resize', resizeMap);
  resizeMap();
}
const toggle = document.querySelector('.text-toggle');
if (toggle) {
  function applyTextOnly(on) {
    document.body.classList.toggle('text-only', on);
    toggle.setAttribute('aria-pressed', String(on));
    toggle.textContent = on ? 'Show full design' : 'Text-only view';
  }
  try { applyTextOnly(localStorage.getItem('textOnly') === 'yes'); } catch (_) {}
  toggle.addEventListener('click', () => {
    const on = !document.body.classList.contains('text-only');
    applyTextOnly(on);
    try { localStorage.setItem('textOnly', on ? 'yes' : 'no'); } catch (_) {}
  });
}

// Filter cards without changing the original content.
document.querySelectorAll('[data-filter-group]').forEach(function (controls) {
  const group = controls.dataset.filterGroup;
  const cards = document.querySelectorAll('[data-group="' + group + '"]');
  controls.querySelectorAll('button').forEach(function (button) {
    button.addEventListener('click', function () {
      controls.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      cards.forEach(card => {
        card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
      });
    });
  });
});

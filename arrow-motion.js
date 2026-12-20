// Navigation arrows use the same timing as the approved preview.
const restingArrow = '<span class="motion-arrow-rest" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M4 28L27 5M13 5h14v14"/></svg></span>';

const arrowGuides = {
  card: '<svg viewBox="0 0 280 220"><path pathLength="1" d="M16 216L248 28"/><path pathLength="1" d="M248 28L204 36"/><path pathLength="1" d="M248 28L238 72"/></svg>',
  row: '<svg viewBox="0 14 150 132"><path pathLength="1" d="M7 109L126 14"/><path pathLength="1" d="M126 14L101 17"/><path pathLength="1" d="M126 14L121 39"/></svg>',
  diagonal: '<svg viewBox="0 0 100 100"><path pathLength="1" d="M8 92L92 8"/><path pathLength="1" d="M92 8H66"/><path pathLength="1" d="M92 8V34"/></svg>',
  hero: '<svg viewBox="0 0 150 100"><path pathLength="1" d="M8 92L132 16"/><path pathLength="1" d="M132 16L98 17"/><path pathLength="1" d="M132 16L122 49"/></svg>',
};

function addMotionArrow(host, kind, legacyArrow, guide = arrowGuides[kind]) {
  host.querySelectorAll(legacyArrow).forEach(arrow => arrow.remove());
  host.classList.add('motion-arrow', `motion-arrow-${kind}`);
  host.insertAdjacentHTML('beforeend', `${restingArrow}<span class="motion-arrow-guide" aria-hidden="true">${guide}</span>`);
}

document.querySelectorAll('.entry-actions > *, .path-grid > .path').forEach(card => {
  addMotionArrow(card, 'card', '.entry-arrow, .entry-arrow-rest, .path-arrow, .path-arrow-rest, .path-guide');
});

document.querySelectorAll('.practice-entry').forEach(row => {
  addMotionArrow(row, 'row', '.correction-entry-arrow');
});

document.querySelectorAll('.index-links > a, .practice-option, .practice-mode-picker nav > a').forEach(row => {
  addMotionArrow(row, 'row', 'i, .index-guide');
});

document.querySelectorAll('.notes-scope > a').forEach(link => {
  addMotionArrow(link, 'row', 'i', arrowGuides.diagonal);
});

document.querySelectorAll('.entry-row').forEach(row => {
  const link = row.querySelector(':scope > a');
  if (!link || !link.textContent.trimEnd().endsWith('↗')) return;
  link.textContent = link.textContent.replace(/\s*↗$/, '');
  addMotionArrow(row, 'row', '.emerging-guide');
});

document.querySelectorAll('.library-cta > a').forEach(link => {
  addMotionArrow(link, 'row', ':scope > span[aria-hidden="true"]');
});

document.querySelectorAll('.practice-empty').forEach(link => {
  link.textContent = link.textContent.replace(/\s*↗$/, '');
  addMotionArrow(link, 'row', 'i');
});

const heroArrow = document.querySelector('.hero-path-trigger');
if (heroArrow) addMotionArrow(heroArrow, 'hero', 'svg');

function animatePronunciationLayout(viewer, rows, update, animate = true) {
  if (!animate || mobilePronunciationLayout.matches || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update();
    return;
  }

  const visible = !viewer.hidden;
  const snapshots = Array.from(rows, row => ({
    row,
    before: row.getBoundingClientRect(),
    items: Array.from(row.querySelectorAll(':scope > span, :scope > small, :scope > p, :scope > strong > button'),
      item => ({ item, before: item.getBoundingClientRect() })),
  }));

  for (const { row, items } of snapshots) {
    row.getAnimations().filter(animation => animation.id === 'pronunciation-layout').forEach(animation => animation.cancel());
    for (const { item } of items) {
      item.getAnimations().filter(animation => animation.id === 'pronunciation-layout').forEach(animation => animation.cancel());
    }
  }
  update();

  for (const { items } of snapshots) {
    for (const entry of items) entry.after = entry.item.getBoundingClientRect();
  }

  const timing = { duration: 340, easing: 'cubic-bezier(.22,.72,.26,1)', id: 'pronunciation-layout' };
  for (const { row, before, items } of snapshots) {
    const after = row.getBoundingClientRect();
    if (!before.width || !after.width) continue;
    const dx = before.x - after.x;
    const dy = before.y - after.y;
    const scale = before.width / after.width;
    if (Math.abs(dx) + Math.abs(dy) + Math.abs(before.width - after.width) > .5) {
      row.animate([
        { transformOrigin: 'top left', transform: `translate(${dx}px, ${dy}px) scaleX(${scale})` },
        { transformOrigin: 'top left', transform: 'none' },
      ], timing);
    }
    for (const { item, before: itemBefore, after: itemAfter } of items) {
      const x = (itemBefore.x - before.x) / scale - (itemAfter.x - after.x);
      const y = itemBefore.y - before.y - (itemAfter.y - after.y);
      item.animate([
        { transformOrigin: 'top left', transform: `translate(${x}px, ${y}px) scaleX(${1 / scale})` },
        { transformOrigin: 'top left', transform: 'none' },
      ], timing);
    }
  }

  if (!visible && !viewer.hidden) {
    viewer.animate([
      { opacity: 0, clipPath: 'inset(0 100% 0 0)', translate: '10px 0' },
      { opacity: 1, clipPath: 'inset(0 0 0 0)', translate: '0 0' },
    ], timing);
  }
}

const mobilePronunciationLayout = matchMedia('(max-width: 760px)');

function placePronunciationViewer(viewer, activeRow) {
  const home = document.createComment('pronunciation viewer position');
  viewer.before(home);
  const position = () => {
    const row = mobilePronunciationLayout.matches && !viewer.hidden ? activeRow() : null;
    const anchor = row || home;
    if (anchor.nextElementSibling !== viewer) anchor.after(viewer);
  };
  mobilePronunciationLayout.addEventListener('change', position);
  return position;
}

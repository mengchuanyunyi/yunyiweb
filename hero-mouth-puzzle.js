const puzzle = document.querySelector('.mouth-puzzle');
const impact = document.querySelector('.mouth-puzzle-impact');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const tip = matchMedia('(hover: hover) and (pointer: fine)');
const rings = [...impact.querySelectorAll('.mouth-puzzle-ring')];
const warmClip = impact.querySelector('#puzzle-wave-warm path');
const blueClip = impact.querySelector('#puzzle-wave-blue path');
const blueSurfaces = [...document.querySelectorAll('.sound-band')];
const title = document.querySelector('.home-hero .hero-title h1');
const titleLayer = document.createElement('div');
titleLayer.className = 'hero-title mouth-puzzle-title-layer';
titleLayer.setAttribute('aria-hidden', 'true');
const whiteTitle = title.cloneNode(true);
whiteTitle.querySelector('.hero-word-outline')?.remove();
titleLayer.append(whiteTitle);
document.body.append(titleLayer);
let waveFrame = 0;
titleLayer.hidden = true;

function revealWhiteTitle(waveBands) {
  titleLayer.hidden = waveBands.length === 0;
  if (titleLayer.hidden) return;
  const { left, top, width } = title.getBoundingClientRect();
  whiteTitle.style.left = left + 'px';
  whiteTitle.style.top = top + 'px';
  whiteTitle.style.width = width + 'px';
  const mask = waveBands.join(',');
  titleLayer.style.maskImage = mask;
  titleLayer.style.webkitMaskImage = mask;
}

function startWaves(x, y, resetOnEnd) {
  cancelAnimationFrame(waveFrame);
  rings.forEach(ring => ring.removeAttribute('data-drawing'));
  const started = performance.now();
  const delays = [145, 320, 495];
  const duration = 1260;
  const boxPath = (left, top, right, bottom) => `M${left} ${top}H${right}V${bottom}H${left}Z`;

  function draw(now) {
    const elapsed = now - started;
    const width = impact.clientWidth;
    const height = impact.clientHeight;
    const stroke = Math.max(48, Math.min(100, width * .064));
    const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) + stroke;
    const cutouts = blueSurfaces.map(surface => surface.getBoundingClientRect())
      .filter(box => box.bottom > 0 && box.top < height)
      .map(box => boxPath(Math.max(box.left, 0), Math.max(box.top, 0), Math.min(box.right, width), Math.min(box.bottom, height))).join('');
    warmClip.setAttribute('d', boxPath(0, 0, width, height) + cutouts);
    blueClip.setAttribute('d', cutouts);

    const waveBands = [];
    rings.forEach((ring, index) => {
      const progress = (elapsed - delays[index % 3]) / duration;
      const visible = progress > 0 && progress < 1;
      ring.toggleAttribute('data-drawing', visible);
      if (!visible) return;
      const expansion = 1 - (1 - progress) ** 1.55;
      ring.setAttribute('cx', x);
      ring.setAttribute('cy', y);
      const radius = 14 + reach * expansion;
      ring.setAttribute('r', radius);
      ring.setAttribute('stroke-width', stroke);
      if (index < delays.length) {
        const inner = Math.max(0, radius - stroke / 2);
        const outer = radius + stroke / 2;
        waveBands.push(`radial-gradient(circle at ${x}px ${y}px, transparent ${inner}px, black ${inner}px ${outer}px, transparent ${outer}px)`);
      }
    });
    revealWhiteTitle(waveBands);

    if (elapsed < delays.at(-1) + duration) waveFrame = requestAnimationFrame(draw);
    else {
      document.body.classList.remove('puzzle-impact');
      if (resetOnEnd) unsetDock();
    }
  }

  waveFrame = requestAnimationFrame(draw);
}

function unsetDock() {
  puzzle.classList.remove('is-docked');
  puzzle.setAttribute('aria-pressed', 'false');
  document.body.classList.remove('puzzle-cursor-seated');
}

function seatMouth(dx = 0, dy = 0, isPointer = false) {
  if (puzzle.classList.contains('is-docked')) return;
  const bounds = puzzle.getBoundingClientRect();
  puzzle.style.setProperty('--snap-x', dx + 'px');
  puzzle.style.setProperty('--snap-y', dy + 'px');
  puzzle.classList.add('is-docked');
  puzzle.setAttribute('aria-pressed', 'true');
  if (isPointer) document.body.classList.add('puzzle-cursor-seated');
  if (reduced.matches) return;
  if (document.body.classList.contains('puzzle-impact')) {
    document.body.classList.remove('puzzle-impact');
    void impact.offsetWidth;
  }

  document.body.classList.add('puzzle-impact');
  startWaves(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2, !isPointer);
}

puzzle.addEventListener('pointermove', event => {
  if (!tip.matches || event.pointerType === 'touch') return;
  const bounds = puzzle.getBoundingClientRect();
  const dx = event.clientX - bounds.left - bounds.width / 2;
  const dy = event.clientY - bounds.top - bounds.height / 2;
  if ((dx / 24) ** 2 + (dy / 17) ** 2 <= 1) seatMouth(dx, dy, true);
  else if ((dx / 29) ** 2 + (dy / 22) ** 2 > 1) unsetDock();
});
puzzle.addEventListener('pointerleave', event => { if (event.pointerType !== 'touch') unsetDock(); });
puzzle.addEventListener('click', event => {
  if (tip.matches && event.pointerType === 'mouse' && puzzle.classList.contains('is-docked')) return;
  if (puzzle.classList.contains('is-docked')) {
    unsetDock();
    if (reduced.matches) return;
    void puzzle.offsetWidth;
  }
  seatMouth();
});
reduced.addEventListener('change', () => {
  if (!reduced.matches) return;
  cancelAnimationFrame(waveFrame);
  rings.forEach(ring => ring.removeAttribute('data-drawing'));
  revealWhiteTitle([]);
  document.body.classList.remove('puzzle-impact');
});
puzzle.addEventListener('keydown', event => { if (event.key === 'Escape') unsetDock(); });
document.addEventListener('pointerdown', event => { if (!puzzle.contains(event.target)) unsetDock(); });

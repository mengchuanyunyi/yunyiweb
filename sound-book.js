const soundBookTrack = document.querySelector('#sound-book-track');

if (soundBookTrack) {
  const pairs = [
    [
      { character: '资', initial: 'z', final: 'ī', focus: 'initial', label: '平舌音', word: '资料' },
      { character: '织', initial: 'zh', final: 'ī', focus: 'initial', label: '翘舌音', word: '织布' }
    ],
    [
      { character: '今', initial: 'j', final: 'īn', focus: 'final', label: '前鼻音', word: '今天' },
      { character: '京', initial: 'j', final: 'īng', focus: 'final', label: '后鼻音', word: '北京' }
    ],
    [
      { character: '南', initial: 'n', final: 'án', focus: 'initial', label: '鼻音', word: '南方' },
      { character: '蓝', initial: 'l', final: 'án', focus: 'initial', label: '边音', word: '蓝色' }
    ],
    [
      { character: '福', initial: 'f', final: 'ú', focus: 'initial', label: '唇齿音', word: '福气' },
      { character: '胡', initial: 'h', final: 'ú', focus: 'initial', label: '舌根音', word: '胡同' }
    ]
  ];
  const progress = document.querySelector('#sound-book-progress');
  const motion = {
    distance: 35,
    exitDuration: 280,
    enterDuration: 400,
    glyphDelay: 45,
    easing: 'cubic-bezier(0.65, 0, 0.25, 1)'
  };
  const page = `
    <div class="sound-book-page">
      <div class="sound-book-category">
        <span class="sound-book-label"></span>
        <div class="sound-book-viewport"><span class="sound-book-contrast" lang="zh-Latn"></span></div>
      </div>
      <div class="sound-book-viewport sound-book-glyph"><strong class="glyph"></strong></div>
      <div class="sound-book-reading">
        <div class="sound-book-staff">
          <svg class="sound-book-lines" viewBox="0 0 216 156" aria-hidden="true">
            <path d="M0 12H216 M0 58H216 M0 104H216 M0 150H216" />
          </svg>
          <div class="sound-book-viewport">
            <div class="py">
              <svg viewBox="0 0 216 156" role="img" lang="zh-Latn">
                <text x="108" y="104" text-anchor="middle"><tspan class="sound-book-initial"></tspan><tspan class="sound-book-final"></tspan></text>
              </svg>
            </div>
          </div>
        </div>
        <span class="sound-book-word"></span>
      </div>
    </div>`;

  soundBookTrack.innerHTML = `<div class="sound-book">${page.repeat(2)}</div>`;
  const spread = soundBookTrack.firstElementChild;
  const columns = [...spread.querySelectorAll('.sound-book-page')];
  const movingElements = [...spread.querySelectorAll('.glyph, .py, .sound-book-contrast')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let isAnimating = false;

  function updateContent(nextIndex) {
    const pair = pairs[nextIndex];
    columns.forEach((column, side) => {
      const item = pair[side];
      column.querySelector('.sound-book-label').textContent = item.label;
      column.querySelector('.sound-book-contrast').textContent = item[item.focus]
        .normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC');
      column.querySelector('.glyph').textContent = item.character;
      column.querySelector('.py svg').setAttribute('aria-label', item.initial + item.final);
      for (const segment of ['initial', 'final']) {
        const text = column.querySelector(`.sound-book-${segment}`);
        text.textContent = item[segment];
        text.classList.toggle('is-contrast', item.focus === segment);
      }
      column.querySelector('.sound-book-word').textContent = item.word;
    });
    spread.setAttribute('aria-label', `第 ${nextIndex + 1} 组：${pair[0].character}和${pair[1].character}`);
    progress.textContent = `${String(nextIndex + 1).padStart(2, '0')} / ${String(pairs.length).padStart(2, '0')}`;
    index = nextIndex;
  }

  function animateText(from, to, duration) {
    return movingElements.map(element => element.animate([
      { transform: `translateY(${from}px)`, opacity: from === 0 ? 1 : 0 },
      { transform: `translateY(${to}px)`, opacity: to === 0 ? 1 : 0 }
    ], {
      duration,
      delay: element.classList.contains('glyph') ? motion.glyphDelay : 0,
      easing: motion.easing,
      fill: 'both'
    }));
  }

  async function advance() {
    if (isAnimating || document.hidden) return;
    isAnimating = true;
    const nextIndex = (index + 1) % pairs.length;
    let exit = [];
    let enter = [];
    try {
      if (reducedMotion.matches || typeof movingElements[0].animate !== 'function') {
        updateContent(nextIndex);
        return;
      }
      exit = animateText(0, -motion.distance, motion.exitDuration);
      await Promise.all(exit.map(animation => animation.finished));
      updateContent(nextIndex);
      enter = animateText(motion.distance, 0, motion.enterDuration);
      exit.forEach(animation => animation.cancel());
      await Promise.all(enter.map(animation => animation.finished));
    } finally {
      exit.forEach(animation => animation.cancel());
      enter.forEach(animation => animation.cancel());
      isAnimating = false;
    }
  }

  updateContent(0);
  window.setInterval(advance, 4100);
}

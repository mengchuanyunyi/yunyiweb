const narrowTextLayout = matchMedia('(max-width: 760px)');
const readingArea = document.querySelector('main');
const readingText = 'p, .articulation-figure figcaption i, .sound-contrast i';
const protectedText = '.semantic-unit, .mobile-phrase, .semantic-list-item, .mobile-text-unit, [aria-hidden="true"], button, script, style, svg';
const wordSegmenter = typeof Intl.Segmenter === 'function'
  ? new Intl.Segmenter('zh-CN', { granularity: 'word' })
  : null;

const hanWord = /^\p{Script=Han}{2,}$/u;
const paragraphTail = /\p{Script=Han}{2}[。！？；，、：…）》」』”’]*\s*$/u;
const listSeparators = { dot: /( · )/u, enumeration: /(、)/u };
const teachingVocabulary = new Set([
  '整体认读音节', '零声母音节', '最小对立词', '平舌与翘舌', '送气与不送气',
  '前后鼻音', '前鼻韵母', '后鼻韵母', '前鼻音', '后鼻音', '连读变调',
  '上齿龈', '舌尖前音', '舌尖中音', '舌尖后音', '舌面前部', '唇齿音', '舌根音',
  '发音部位', '发音位置', '发音方法', '发音修正', '拼音基础', '拼写规则',
  '隔音符号', '普通话', '长沙话', '声带振动', '软腭', '建立', '之间'
]);

for (const list of readingArea?.querySelectorAll('[data-semantic-list]') ?? []) {
  const separator = listSeparators[list.dataset.semanticList];
  if (!separator || list.children.length) continue;
  const parts = list.textContent.split(separator);
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < parts.length; i += 2) {
    const item = document.createElement('span');
    const word = parts[i];
    const punctuation = parts[i + 1] ?? '';
    const attached = punctuation.trimEnd();
    item.className = 'semantic-list-item';
    item.textContent = word + attached;
    fragment.append(item, punctuation.slice(attached.length));
    if (hanWord.test(word)) teachingVocabulary.add(word);
  }
  list.replaceChildren(fragment);
}

const teachingTerms = new RegExp(
  [...teachingVocabulary].sort((a, b) => b.length - a.length).join('|'),
  'gu'
);
const pinyinComparison = /\p{Script=Latin}[\p{Script=Latin}\p{Mark}]*(?:[ \t]*[／/][ \t]*\p{Script=Latin}[\p{Script=Latin}\p{Mark}]*)+/gu;

function keepTextTogether(node, keepEnding) {
  const { data } = node;
  const segments = [...data.matchAll(teachingTerms), ...data.matchAll(pinyinComparison)]
    .map(match => ({ start: match.index, end: match.index + match[0].length }));

  if (wordSegmenter) {
    for (const { segment, index } of wordSegmenter.segment(data)) {
      const end = index + segment.length;
      if (hanWord.test(segment) && !segments.some(unit => index < unit.end && end > unit.start)) {
        segments.push({ start: index, end });
      }
    }
  }

  const tail = keepEnding ? data.match(paragraphTail) : null;
  if (tail) {
    const firstWord = segments.find(unit => unit.start < tail.index && unit.end > tail.index);
    const start = firstWord?.start ?? tail.index;
    for (let i = segments.length - 1; i >= 0; i--) {
      if (segments[i].start >= start) segments.splice(i, 1);
    }
    segments.push({ start, end: data.length });
  }

  if (!segments.length) return;
  const fragment = document.createDocumentFragment();
  let offset = 0;
  segments.sort((a, b) => a.start - b.start);
  for (const { start, end } of segments) {
    fragment.append(data.slice(offset, start));
    const unit = document.createElement('span');
    unit.className = 'mobile-text-unit';
    unit.textContent = data.slice(start, end);
    fragment.append(unit);
    offset = end;
  }
  fragment.append(data.slice(offset));
  node.replaceWith(fragment);
}

function keepReadingTextTogether(block) {
  // Preserve layouts that position their children as individual grid or flex items.
  if (/grid|flex/.test(getComputedStyle(block).display)) return;
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, {
    acceptNode: node => node.data.trim() && !node.parentElement.closest('[aria-hidden="true"]')
      ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    if (node.parentElement.closest(protectedText)) continue;
    keepTextTogether(node, node === nodes.at(-1));
  }
}

if (readingArea) {
  const changes = { childList: true, characterData: true, subtree: true };
  const observer = new MutationObserver(records => {
    const blocks = new Set();
    for (const record of records) {
      const target = record.target.nodeType === Node.ELEMENT_NODE ? record.target : record.target.parentElement;
      const block = target?.closest(readingText);
      if (block) blocks.add(block);
      for (const node of record.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        if (node.matches(readingText)) blocks.add(node);
        node.querySelectorAll(readingText).forEach(child => blocks.add(child));
      }
    }
    observer.disconnect();
    blocks.forEach(keepReadingTextTogether);
    observer.observe(readingArea, changes);
  });

  function updateReadingLayout() {
    observer.disconnect();
    if (narrowTextLayout.matches) {
      readingArea.querySelectorAll(readingText).forEach(keepReadingTextTogether);
      observer.observe(readingArea, changes);
    } else {
      const parents = new Set();
      for (const unit of readingArea.querySelectorAll('.mobile-text-unit')) {
        parents.add(unit.parentElement);
        unit.replaceWith(...unit.childNodes);
      }
      parents.forEach(parent => parent.normalize());
    }
  }
  narrowTextLayout.addEventListener('change', updateReadingLayout);
  updateReadingLayout();
}

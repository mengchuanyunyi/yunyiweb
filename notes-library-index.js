const compactNotes = matchMedia('(max-width: 760px)');

function addLibraryIndex(container, panels, getLabel, label, before) {
  const index = document.createElement('div');
  index.className = 'notes-library-index';
  index.role = 'group';
  index.setAttribute('aria-label', label);
  index.hidden = true;
  let selected = panels[0];

  const entries = panels.map((panel, position) => {
    panel.id ||= `${container.closest('section[id]').id}-entry-${position + 1}`;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = getLabel(panel);
    button.setAttribute('aria-controls', panel.id);
    button.addEventListener('click', () => {
      selected = panel;
      updateIndex();
    });
    index.append(button);
    return { panel, button };
  });

  function updateIndex() {
    const compact = compactNotes.matches;
    index.hidden = !compact;
    container.classList.toggle('has-library-index', compact);
    for (const { panel, button } of entries) {
      const isSelected = panel === selected;
      panel.hidden = compact && !isSelected;
      button.setAttribute('aria-expanded', String(isSelected));
    }
  }

  container.insertBefore(index, before);
  compactNotes.addEventListener('change', updateIndex);
  updateIndex();
}

const polyphones = document.querySelector('#polyphones');
addLibraryIndex(
  polyphones,
  [...polyphones.querySelectorAll(':scope > .polyphone-entry')],
  panel => panel.querySelector('.character-mark strong').textContent.trim(),
  '选择多音字',
  polyphones.querySelector('.polyphone-guide')
);

const tongueList = document.querySelector('.tongue-list');
addLibraryIndex(
  tongueList,
  [...tongueList.querySelectorAll(':scope > section')],
  panel => panel.querySelector('h3').firstChild.textContent.trim(),
  '选择绕口令专题',
  tongueList.firstElementChild
);

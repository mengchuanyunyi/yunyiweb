if(!document.querySelector('link[href*="mouth-cursor.css"]')){const mouthCursorStyles=document.createElement('link');mouthCursorStyles.rel='stylesheet';mouthCursorStyles.href='mouth-cursor.css?v=20261124-11';document.head.append(mouthCursorStyles)}
if(!document.querySelector('script[src*="mouth-cursor.js"]')){const mouthCursorScript=document.createElement('script');mouthCursorScript.src='mouth-cursor.js?v=20261124-12';document.body.append(mouthCursorScript)}
history.scrollRestoration = 'manual';
window.addEventListener('pageshow', () => {
  const homeSection = document.documentElement.classList.contains('skip-launch')
    && document.getElementById(location.hash.slice(1));
  if (!homeSection) requestAnimationFrame(() => window.scrollTo(0, 0));
});
const directionStyles=document.createElement('link');directionStyles.rel='stylesheet';directionStyles.href='directional-system.css';document.head.append(directionStyles);const directionOrientation=document.createElement('link');directionOrientation.rel='stylesheet';directionOrientation.href='directional-orientation.css';document.head.append(directionOrientation);const latestAdjustments=document.createElement('link');latestAdjustments.rel='stylesheet';latestAdjustments.href='latest-adjustments.css';document.head.append(latestAdjustments);const motionAlignment=document.createElement('link');motionAlignment.rel='stylesheet';motionAlignment.href='motion-alignment.css';document.head.append(motionAlignment);const pinyinSpacing=document.createElement('link');pinyinSpacing.rel='stylesheet';pinyinSpacing.href='pinyin-spacing.css';document.head.append(pinyinSpacing);const defaultPinyinGap=document.createElement('link');defaultPinyinGap.rel='stylesheet';defaultPinyinGap.href='default-pinyin-gap.css';document.head.append(defaultPinyinGap);const entryHoverFix=document.createElement('link');entryHoverFix.rel='stylesheet';entryHoverFix.href='entry-hover-fix.css';document.head.append(entryHoverFix);const soundControlSize=document.createElement('link');soundControlSize.rel='stylesheet';soundControlSize.href='sound-control-size.css';document.head.append(soundControlSize);
document.querySelectorAll('.entry-row').forEach(row=>{const action=row.querySelector(':scope>a,:scope>button');if(!action)return;row.addEventListener('click',event=>{if(event.target.closest('a,button'))return;action.click()})});
const scrollAction=document.querySelector('.text-action');if(scrollAction){scrollAction.classList.add('direction-host');scrollAction.insertAdjacentHTML('beforeend','<span class="direction-guide" aria-hidden="true"><svg viewBox="0 0 62 140"><path d="M31 -10V114"/><path d="M16 96L31 114L46 96"/></svg></span>')}
document.querySelectorAll('[data-notice]').forEach(button=>button.addEventListener('click',()=>{document.querySelector('.inline-notice').textContent=button.dataset.notice}));
const topicButtons=[...document.querySelectorAll('.topic-buttons button')];
topicButtons.forEach(button=>button.addEventListener('click',()=>{button.classList.toggle('active');document.querySelector('#topic-count').textContent=topicButtons.filter(item=>item.classList.contains('active')).length}));

const grid=document.querySelector('.hanzi-grid');
if(grid){
  const tools=document.querySelector('.character-tools');
  const orderRow=document.createElement('div');orderRow.className='tool-row';orderRow.innerHTML='<span>排列</span><div class="segmented order-control"><button class="active" data-order="ordered">顺序</button><button data-order="shuffle">乱序</button></div>';tools.insertBefore(orderRow,tools.querySelector('.final-filter'));
  const closeExpandedCard = () => {
    const expanded = grid.querySelector('.hanzi.is-expanded');
    if (!expanded) return;
    expanded.classList.remove('is-expanded', 'pinned');
    expanded.setAttribute('aria-expanded', 'false');
  };
  const toggleCard = card => {
    const wasExpanded = card.classList.contains('is-expanded');
    closeExpandedCard();
    if (!wasExpanded) {
      card.classList.add('is-expanded', 'pinned');
      card.setAttribute('aria-expanded', 'true');
    }
  };
  function bindHanzi() {
    grid.querySelectorAll('.hanzi').forEach(card => {
      card.addEventListener('click', () => toggleCard(card));
      card.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggleCard(card);
        }
      });
    });
  }
  bindHanzi();
  document.querySelectorAll('[data-control="pinyin"] button').forEach(button=>button.addEventListener('click',()=>{button.closest('[data-control]').querySelectorAll('button').forEach(item=>item.classList.toggle('active',item===button));grid.dataset.pinyin=button.dataset.value}));
  const finalButtons=[...document.querySelectorAll('.filter-category button[data-final],.filter-category button[data-groups-any],.category-tab')];
  const selectedGroups=button=>button.dataset.groupsAny?.split(' ')||[button.dataset.final||'all'];
  const matchesGroups=(item,groups)=>groups.includes('all')||groups.some(group=>(item.dataset.groups||'').split(' ').includes(group));
  const applyCharacterFilter=button=>{const groups=selectedGroups(button);grid.querySelectorAll('.hanzi').forEach(item=>{const own=(item.dataset.groups||'').split(' ');item.hidden=!matchesGroups(item,groups);const focus=groups.find(group=>own.includes(group))||own[0];item.querySelector('.hanzi-focus').textContent=practiceFocusLabels[focus]||focus});closeExpandedCard()};
  const categories=[...document.querySelectorAll('.filter-category')];
  const globalAll=document.querySelector('.global-show-all');
  const showEveryCharacter=()=>document.querySelectorAll('.hanzi').forEach(item=>item.hidden=false);
  const categoryTabs=[...document.querySelectorAll('.category-tab')];
  const setCategoryState=(category,expanded)=>{category.hidden=!expanded};
  const clearFilterState=()=>{finalButtons.forEach(item=>item.classList.remove('active'));categoryTabs.forEach(item=>item.setAttribute('aria-selected','false'));globalAll?.classList.remove('active');globalAll?.setAttribute('aria-selected','false')};
  finalButtons.forEach(button=>button.addEventListener('click',()=>{clearFilterState();button.classList.add('active');const target=button.dataset.categoryTarget,category=target?categories.find(item=>item.dataset.category===target):button.closest('.filter-category');categories.forEach(item=>setCategoryState(item,item===category));const categoryTab=target?button:categoryTabs.find(item=>item.dataset.categoryTarget===category?.dataset.category);if(categoryTab){categoryTab.classList.add('active');categoryTab.setAttribute('aria-selected','true')}applyCharacterFilter(button)}));
  globalAll?.addEventListener('click',()=>{clearFilterState();globalAll.classList.add('active');globalAll.setAttribute('aria-selected','true');categories.forEach(item=>setCategoryState(item,false));showEveryCharacter();closeExpandedCard()});
  document.querySelectorAll('[data-order]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-order]').forEach(item=>item.classList.toggle('active',item===button));if(button.dataset.order==='ordered'){renderCharacters(orderedCharacters)}else{const shuffled=[...orderedCharacters];for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]]}renderCharacters(shuffled)}bindHanzi();const activeFilter=document.querySelector('.filter-category button.active')||document.querySelector('.filter-tabs button.active');if(activeFilter)applyCharacterFilter(activeFilter)}));
  const characterParams=new URLSearchParams(location.search);const requestedGroups=characterParams.get('groups')?.split(',').join(' ');if(requestedGroups){clearFilterState();categories.forEach(item=>setCategoryState(item,false));const preset=finalButtons.find(button=>button.dataset.groupsAny===requestedGroups);if(preset){preset.click()}else{const requested=requestedGroups.split(' '),category=categories.find(item=>requested.every(group=>item.querySelector(`[data-final="${group}"]`)));if(category)setCategoryState(category,true);applyCharacterFilter({dataset:{groupsAny:requestedGroups}})}}else{globalAll?.classList.add('active');globalAll?.setAttribute('aria-selected','true');categories.forEach(item=>setCategoryState(item,false));showEveryCharacter();closeExpandedCard()}if(characterParams.get('order')==='shuffle')document.querySelector('[data-order="shuffle"]')?.click();
  const firstVisibleCard = grid.querySelector('.hanzi:not([hidden])');
  if (firstVisibleCard) toggleCard(firstVisibleCard);
}

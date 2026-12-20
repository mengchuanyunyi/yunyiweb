const checkPool=[
  {id:'zi',word:'汉字',target:'字',kind:'声母',answer:'z',pinyin:'zì',topic:'平翘舌音'},
  {id:'zhi',word:'知识',target:'知',kind:'声母',answer:'zh',pinyin:'zhī',topic:'平翘舌音'},
  {id:'cao',word:'草地',target:'草',kind:'声母',answer:'c',pinyin:'cǎo',topic:'平翘舌音'},
  {id:'chi',word:'吃饭',target:'吃',kind:'声母',answer:'ch',pinyin:'chī',topic:'平翘舌音'},
  {id:'si',word:'四方',target:'四',kind:'声母',answer:'s',pinyin:'sì',topic:'平翘舌音'},
  {id:'shi',word:'时间',target:'时',kind:'声母',answer:'sh',pinyin:'shí',topic:'平翘舌音'},
  {id:'niu',word:'牛奶',target:'牛',kind:'声母',answer:'n',pinyin:'niú',topic:'边音与鼻音'},
  {id:'liu',word:'流水',target:'流',kind:'声母',answer:'l',pinyin:'liú',topic:'边音与鼻音'},
  {id:'fa',word:'发光',target:'发',kind:'声母',answer:'f',pinyin:'fā',topic:'其他发音'},
  {id:'hua',word:'花朵',target:'花',kind:'声母',answer:'h',pinyin:'huā',topic:'其他发音'},
  {id:'jin',word:'今天',target:'今',kind:'韵母',answer:'in',pinyin:'jīn',topic:'前后鼻音'},
  {id:'jing',word:'北京',target:'京',kind:'韵母',answer:'ing',pinyin:'jīng',topic:'前后鼻音'},
  {id:'ben',word:'书本',target:'本',kind:'韵母',answer:'en',pinyin:'běn',topic:'前后鼻音'},
  {id:'feng',word:'吹风',target:'风',kind:'韵母',answer:'eng',pinyin:'fēng',topic:'前后鼻音'},
  {id:'an',word:'安全',target:'安',kind:'韵母',answer:'an',pinyin:'ān',topic:'前后鼻音'},
  {id:'ang',word:'昂首',target:'昂',kind:'韵母',answer:'ang',pinyin:'áng',topic:'前后鼻音'},
  {id:'zhong',word:'中国',target:'中',kind:'韵母',answer:'ong',pinyin:'zhōng',topic:'前后鼻音'},
  {id:'kou',word:'口音',target:'口',kind:'韵母',answer:'ou',pinyin:'kǒu',topic:'易混韵母'},
  {id:'guo',word:'国家',target:'国',kind:'韵母',answer:'uo',pinyin:'guó',topic:'易混韵母'},
  {id:'xie',word:'鞋子',target:'鞋',kind:'韵母',answer:'ie',pinyin:'xié',topic:'易混韵母'},
  {id:'shan',word:'山水',target:'山',kind:'声母',answer:'sh',pinyin:'shān',topic:'平翘舌音'},
  {id:'san',word:'三天',target:'三',kind:'声母',answer:'s',pinyin:'sān',topic:'平翘舌音'},
  {id:'lin',word:'树林',target:'林',kind:'韵母',answer:'in',pinyin:'lín',topic:'前后鼻音'},
  {id:'ling',word:'铃声',target:'铃',kind:'韵母',answer:'ing',pinyin:'líng',topic:'前后鼻音'},
  {id:'pen',word:'花盆',target:'盆',kind:'韵母',answer:'en',pinyin:'pén',topic:'前后鼻音'},
  {id:'peng',word:'朋友',target:'朋',kind:'韵母',answer:'eng',pinyin:'péng',topic:'前后鼻音'},
  {id:'ban',word:'班级',target:'班',kind:'韵母',answer:'an',pinyin:'bān',topic:'前后鼻音'},
  {id:'bang',word:'帮忙',target:'帮',kind:'韵母',answer:'ang',pinyin:'bāng',topic:'前后鼻音'},
  {id:'long',word:'隆重',target:'隆',kind:'声母',answer:'l',pinyin:'lóng',topic:'边音与鼻音'},
  {id:'nong',word:'农田',target:'农',kind:'声母',answer:'n',pinyin:'nóng',topic:'边音与鼻音'},
  {id:'zhao',word:'招呼',target:'招',kind:'声母',answer:'zh',pinyin:'zhāo',topic:'平翘舌音'},
  {id:'zao',word:'早晨',target:'早',kind:'声母',answer:'z',pinyin:'zǎo',topic:'平翘舌音'},
  {id:'baizhi',word:'白纸',target:'白',kind:'声母',answer:'b',pinyin:'bái',wordPinyin:'baizhi',group:'b / p'},
  {id:'paobu',word:'跑步',target:'跑',kind:'声母',answer:'p',pinyin:'pǎo',wordPinyin:'paobu',group:'b / p'},
  {id:'ditu',word:'地图',target:'地',kind:'声母',answer:'d',pinyin:'dì',wordPinyin:'ditu',group:'d / t'},
  {id:'tideng',word:'提灯',target:'提',kind:'声母',answer:'t',pinyin:'tí',wordPinyin:'tideng',group:'d / t'},
  {id:'dagu',word:'大鼓',target:'鼓',kind:'声母',answer:'g',pinyin:'gǔ',wordPinyin:'dagu',group:'g / k'},
  {id:'kaimen',word:'开门',target:'开',kind:'声母',answer:'k',pinyin:'kāi',wordPinyin:'kaimen',group:'g / k'},
  {id:'jihui',word:'机会',target:'机',kind:'声母',answer:'j',pinyin:'jī',wordPinyin:'jihui',group:'j / q'},
  {id:'qitian',word:'七天',target:'七',kind:'声母',answer:'q',pinyin:'qī',wordPinyin:'qitian',group:'j / q'},
  {id:'malu',word:'马路',target:'路',kind:'韵母',answer:'u',pinyin:'lù',wordPinyin:'malu',group:'u / ü'},
  {id:'lvse',word:'绿色',target:'绿',kind:'韵母',answer:'ü',pinyin:'lǜ',wordPinyin:'lvse',group:'u / ü'},
  {id:'erduo',word:'耳朵',target:'耳',kind:'韵母',answer:'er',pinyin:'ěr',wordPinyin:'erduo',group:'特殊韵母'},
  {id:'taiyang',word:'太阳',target:'太',kind:'韵母',answer:'ai',pinyin:'tài',wordPinyin:'taiyang',group:'复韵母'}
];
const wholeWordPinyin={zi:'hanzi',zhi:'zhishi',cao:'caodi',chi:'chifan',si:'sifang',shi:'shijian',niu:'niunai',liu:'liushui',fa:'faguang',hua:'huaduo',jin:'jintian',jing:'beijing',ben:'shuben',feng:'chuifeng',an:'anquan',ang:'angshou',zhong:'zhongguo',kou:'kouyin',guo:'guojia',xie:'xiezi',shan:'shanshui',san:'santian',lin:'shulin',ling:'lingsheng',pen:'huapen',peng:'pengyou',ban:'banji',bang:'bangmang',long:'longzhong',nong:'nongtian',zhao:'zhaohu',zao:'zaochen'};

const checkGroup = {
  in: 'in / ing', ing: 'in / ing', en: 'en / eng', eng: 'en / eng',
  an: 'an / ang', ang: 'an / ang', ong: 'eng / ong',
  n: 'n / l', l: 'n / l', z: 'z / zh', zh: 'z / zh', c: 'c / ch', ch: 'c / ch',
  s: 's / sh', sh: 's / sh', f: 'f / h', h: 'f / h', ou: 'u / ou', ie: 'ie / üe'
};
const curriculumByGroup = new Map(quizCurriculum.map(unit => [unit.group, unit]));
const diagnosticFocuses = [
  ['in 韵母', 'in / ing', 'fill', 'in'],
  ['ing 韵母', 'in / ing', 'fill', 'ing'],
  ['en 韵母', 'en / eng', 'fill', 'en'],
  ['eng 韵母', 'en / eng', 'fill', 'eng'],
  ['an 韵母', 'an / ang', 'fill', 'an'],
  ['ang 韵母', 'an / ang', 'fill', 'ang'],
  ['eng（与 ong 对照）', 'eng / ong', 'choice', 'eng'],
  ['ong（与 eng 对照）', 'eng / ong', 'fill', 'ong'],
  ['边音与鼻音 n / l', 'n / l', 'fill'],
  ['平翘舌 z / zh', 'z / zh', 'choice'],
  ['平翘舌 c / ch', 'c / ch', 'choice'],
  ['平翘舌 s / sh', 's / sh', 'choice'],
  ['唇齿音与舌根音 f / h', 'f / h', 'fill'],
  ['舌面音 j / q / x', 'j / q / x', 'choice'],
  ['送气辨析 b / p', 'b / p', 'choice'],
  ['送气辨析 d / t', 'd / t', 'fill'],
  ['送气辨析 g / k', 'g / k', 'choice'],
  ['送气辨析 j / q', 'j / q', 'choice'],
  ['送气辨析 z / c', 'z / c', 'choice'],
  ['送气辨析 zh / ch', 'zh / ch', 'choice'],
  ['易混韵母 u / ü', 'u / ü', 'fill'],
  ['易混韵母 i / ü', 'i / ü', 'choice'],
  ['易混韵母 u / ou', 'u / ou', 'choice'],
  ['易混韵母 ie / üe', 'ie / üe', 'choice'],
  ['带介音的完整韵母 uang', 'an / ang', 'fill', 'uang']
];
const diagnosticTypes = ['choice', 'fill'];
const toneMarks = {
  a:'āáǎà', o:'ōóǒò', e:'ēéěè', i:'īíǐì', u:'ūúǔù', ü:'ǖǘǚǜ'
};

function quizReadingLink(group) {
  if (curriculumByGroup.has(group)) return curriculumByGroup.get(group).link;
  const topic = Object.keys(practiceTopics).find(key =>
    practiceTopics[key].items.some(([name]) => name === group));
  if (topic === 'nasal') return `nasal-an-ang.html?pair=${group.replace(' / ', '-')}`;
  if (topic) return `topic-detail.html?topic=${topic}&pair=${encodeURIComponent(group)}`;
  return 'basics.html#finals';
}

function shuffleQuiz(items) {
  const order = [...items];
  for (let index = order.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [order[index], order[swap]] = [order[swap], order[index]];
  }
  return order;
}

const quizForm = document.querySelector('#self-check-form');
if (quizForm) {
  const daily = quizForm.dataset.mode === 'practice';
  const settings = document.querySelector('#quiz-settings');
  const filters = settings?.querySelector('#quiz-filters');
  const parameter = new URLSearchParams(location.search);
  const quizBank = makeQuizBank(checkPool.map(item => ({
    ...item, group:item.group || checkGroup[item.answer] || item.topic,
    wordPinyin:item.wordPinyin || wholeWordPinyin[item.id]
  }))).filter(item => item.state === 'active');
  const quizList = quizForm.querySelector('#check-list');
  const quizStatus = quizForm.querySelector('#check-status');
  const resultActions = quizForm.querySelector('.check-result-actions');
  const submit = quizForm.querySelector('[type="submit"]');
  const progress = document.querySelector('#quiz-progress');
  const groups = [...new Set(quizBank.map(item => item.group))];
  const categories = [
    ['nasal','前后鼻音对比',['an / ang','en / eng','in / ing','eng / ong']],
    ['initial','声母对比',['z / zh','c / ch','s / sh','n / l','f / h','j / q / x','b / p','d / t','g / k','j / q','z / c','zh / ch']],
    ['final','易混韵母对比',['u / ü','u / ou','ie / üe','i / ü']],
    ['rules','拼音基础与书写',[]]
  ];
  const consonantAndVowelGroups = new Set(categories.flatMap(([, , entries]) => entries));
  categories.at(-1)[2].push(...groups.filter(group => !consonantAndVowelGroups.has(group)));
  let selection = {mode:'mixed', category:'nasal', group:'', sound:'', type:'choice'};
  let activeSelection = selection;
  let batch = [];
  let states = new Map();
  let marked = false;
  const roundFocus = new Map();
  let recent = [];
  let dragged = null;
  if (daily) {
    try {
      const history = JSON.parse(sessionStorage.getItem('zijue-quiz-recent') || '[]');
      if (Array.isArray(history)) recent = history.slice(0, 48);
    } catch {}
  }

  function filterButton(kind, value, label, selected, group = '') {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.dataset.quizChoice = kind;
    button.dataset.value = value;
    if (group) button.dataset.group = group;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
    return button;
  }

  function filterRow(title, buttons) {
    const row = document.createElement('div');
    row.className = 'filter-global';
    const label = document.createElement('span');
    label.textContent = title;
    const choices = document.createElement('div');
    choices.className = 'filter-tabs';
    choices.setAttribute('role', 'group');
    choices.setAttribute('aria-label', title);
    choices.append(...buttons);
    row.append(label, choices);
    return row;
  }

  function renderFilters() {
    settings.querySelectorAll('[data-quiz-choice="mode"]').forEach(button => {
      const selected = button.dataset.value === selection.mode;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    filters.replaceChildren();
    filters.hidden = selection.mode === 'mixed';
    if (filters.hidden) return;
    if (selection.mode === 'type') {
      filters.append(filterRow('题型', Object.entries(quizTypes).map(([key,label]) =>
        filterButton('type',key,label,key === selection.type))));
      return;
    }

    const [, title, entries] = categories.find(([key]) => key === selection.category);
    const buttons = categories.map(([key,label]) =>
      filterButton('category',key,label,key === selection.category));
    filters.append(filterRow('发音专题', buttons));
    const grid = document.createElement('div');
    grid.className = 'comparison-filter';
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', title);
    for (const group of entries.filter(entry => groups.includes(entry))) {
      const row = document.createElement('div');
      row.className = 'comparison-group';
      const label = document.createElement('span');
      label.textContent = group;
      const choices = document.createElement('div');
      choices.setAttribute('role','group');
      choices.setAttribute('aria-label', group);
      choices.append(filterButton('group',group,'全部',selection.group === group && !selection.sound));
      for (const sound of group.split(' / ').filter(value =>
        quizBank.some(item => item.group === group && ['choice','fill'].includes(item.type) && item.answer === value))) {
        if (sound !== group) choices.append(filterButton('sound',sound,sound,selection.group === group && selection.sound === sound,group));
      }
      row.append(label, choices);
      grid.append(row);
    }
    filters.append(grid);
  }

  function matchPracticeSelection(item, chosen) {
    if (chosen.mode === 'mixed') return true;
    if (chosen.mode === 'type') return item.type === chosen.type;
    if (!chosen.group) return categories.find(([key]) => key === chosen.category)[2].includes(item.group);
    return item.group === chosen.group && (!chosen.sound ||
      (['choice','fill'].includes(item.type) && item.answer === chosen.sound));
  }

  function startRound(focus = false) {
    const questions = [];
    roundFocus.clear();
    const shownWords = new Set();
    const prior = new Set(recent);
    const recentGroups = new Set(recent.slice(0,12).map(id => quizBank.find(item => item.id === id)?.group));
    const pick = candidates => {
      const available = candidates.filter(item => !questions.includes(item));
      const varied = available.filter(item => !item.word || !shownWords.has(item.word));
      const current = varied.length ? varied : available;
      const fresh = current.filter(item => !prior.has(item.id));
      const pool = fresh.length ? fresh : current;
      if (!pool.length) return;
      const weights = pool.map(item => {
        const base = quizTopics[item.group]?.[1] || 1;
        const repeated = questions.some(question => question.group === item.group);
        const exposure = daily && recentGroups.has(item.group) ? 0.5 : 1;
        return base * (repeated ? 0.4 : 1) * exposure;
      });
      let remaining = Math.random() * weights.reduce((sum, weight) => sum + weight, 0);
      const item = pool.find((_, index) => (remaining -= weights[index]) < 0) || pool.at(-1);
      questions.push(item);
      shownWords.add(item.word);
      return item;
    };

    if (!daily) {
      for (const [label, group, type, answer] of diagnosticFocuses) {
        const candidates = quizBank.filter(item => item.type === type && item.group === group &&
          (answer === undefined || item.answer === answer));
        const picked = pick(candidates);
        if (picked) roundFocus.set(picked.id, label);
      }
      batch = diagnosticTypes.flatMap(type => shuffleQuiz(questions.filter(item => item.type === type)));
    } else {
      const pool = quizBank.filter(item => matchPracticeSelection(item,activeSelection));
      if (activeSelection.mode === 'mixed') {
        for (const type of Object.keys(quizTypes)) pick(pool.filter(item => item.type === type));
      }
      const length = Math.min(12, pool.length);
      while (questions.length < length) pick(pool);
      batch = shuffleQuiz(questions);
    }
    states = new Map(batch.map(item => [item.id, {slots:[], assignment:new Map(), selected:null}]));
    marked = false;
    dragged = null;
    const rowMarkup = batch.map(renderQuestion);
    if (daily) {
      quizList.innerHTML = rowMarkup.join('');
    } else {
      quizList.innerHTML = diagnosticTypes.map(type => {
        const rows = rowMarkup.filter((_, index) => batch[index].type === type).join('');
        return `<section class="quiz-section" aria-label="${quizTypes[type]}"><h2>${quizTypes[type]}</h2>${rows}</section>`;
      }).join('');
    }
    quizStatus.replaceChildren();
    resultActions.hidden = true;
    submit.hidden = false;
    if (progress) {
      const {mode,category,group,sound,type} = activeSelection;
      const topic = group ? [group,sound].filter(Boolean).join(' · ') : categories.find(([key]) => key === category)[1];
      const label = mode === 'topic' ? topic : mode === 'type' ? quizTypes[type] : '';
      progress.textContent = `${label ? label + ' · ' : ''}本轮 ${batch.length} 题`;
    }
    if (focus) quizList.querySelector('.check-item :is(input,button)')?.focus();
  }

  function renderQuestion(item, index) {
    const targetIndex = item.target ? Array.from(item.word).indexOf(item.target) : -1;
    const targetStyle = targetIndex === -1 ? '' : ` style="--target-index:${targetIndex}"`;
    const answerName = `quiz-answer-${index}`;
    let controls;
    if (item.type === 'fill') {
      controls = `<label for="${answerName}">拼音字母（不标调，V 可代替 ü）</label>
        <div class="quiz-fill">${item.initial ? `<span lang="zh-Latn">${item.initial}</span>` : ''}
          <input id="${answerName}" name="${answerName}" type="text" aria-label="${item.word}：${item.prompt}"
            autocomplete="off" autocapitalize="off" spellcheck="false" lang="en"></div>`;
    } else if (item.type === 'sort') {
      controls = `<div class="quiz-sort">
        <div class="quiz-tiles" data-sort-pool role="group" aria-label="待归类汉字">
          ${shuffleQuiz(Object.keys(item.answer)).map(character =>
            `<button type="button" draggable="true" data-character="${character}" aria-pressed="false">${character}</button>`).join('')}
        </div>
        <div class="quiz-bins">${item.bins.map(bin =>
          `<div class="quiz-bin" data-bin="${bin}"><button type="button" data-place="${bin}" aria-label="放到 ${bin}">${bin}</button><div class="quiz-tiles" data-sort-destination></div></div>`).join('')}</div>
        <small>先选字，再点类别。也可以拖动汉字。</small>
      </div>`;
    } else if (item.type === 'build') {
      states.get(item.id).tiles = shuffleQuiz(item.tiles);
      controls = `<div class="quiz-build">
        <div class="quiz-slots quiz-tiles" role="group" aria-label="拼写槽位"></div>
        <div class="quiz-tiles">${states.get(item.id).tiles.map((tile, tileIndex) =>
          `<button type="button" data-tile="${tileIndex}" lang="zh-Latn">${tile}</button>`).join('')}</div>
        <div class="quiz-tools"><button type="button" data-build-action="undo" disabled>撤回</button><button type="button" data-build-action="clear" disabled>清空</button></div>
      </div>`;
    } else {
      const tone = item.type === 'tone';
      const singleVowel = tone && [...item.syllable].filter(letter => toneMarks[letter]).length === 1;
      const choosePosition = tone && !singleVowel;
      let options;
      if (singleVowel) {
        const position = Number(item.answer);
        const marks = [...toneMarks[item.syllable[position]]];
        options = marks.map((mark,index) => [
          index + 1 === item.tone ? item.answer : `tone-${index + 1}`,
          item.syllable.slice(0,position) + mark + item.syllable.slice(position + 1)
        ]);
      } else if (choosePosition) {
        options = [...item.syllable].map((letter,position) =>
          toneMarks[letter] ? [String(position),letter] : [null,letter]);
      } else {
        options = (item.type === 'judge' ? item.options : shuffleQuiz(item.options)).map(option => [option,option]);
      }
      controls = `<div class="${choosePosition ? 'quiz-tone' : 'check-choices'}" role="group" aria-label="${item.prompt}">
        ${options.map(([value, label]) => value === null ? `<span lang="zh-Latn">${label}</span>` :
          `<label><input type="radio" name="${answerName}" value="${value}"${choosePosition ? ` data-mark="${toneMarks[label][item.tone - 1]}" data-plain="${label}" aria-label="标在 ${label} 上"` : ''}><span lang="${item.type==='judge'?'zh-CN':'zh-Latn'}">${label}</span></label>`).join('')}
      </div>`;
    }
    const promptText = item.prompt.replace(
      /韵母辨析组|完整韵母|正确拼写|前鼻韵母|后鼻韵母|整体认读音节|特殊韵母|单韵母|复韵母|字母卡片|（不标调）|第 \d 声/g,
      '<span class="quiz-phrase">$&</span>'
    );
    const wide = ['sort','build','tone'].includes(item.type);
    const short = (item.type === 'choice' || item.type === 'fill') &&
      item.word.length <= 2 && (!item.options || item.options.length <= 3);
    return `<div class="check-item quiz-item${wide ? ' quiz-item--wide' : ''}${short ? ' quiz-item--short' : ''}" data-id="${item.id}" data-type="${item.type}">
      <span class="check-number">${String(index + 1).padStart(2,'0')}</span>
      <div class="check-prompt">
        ${item.word ? `<span class="check-word${targetIndex === -1 ? ' check-word--choice' : ''}${item.word.length > 3 ? ' check-word--rule' : ''}"${targetStyle}>${item.word}</span>` : ''}
        <span class="check-kind">${daily ? `<b>${quizTypes[item.type]}</b> · ` : ''}${promptText}</span>
      </div>
      <div class="check-answer">${controls}</div>
      <div class="check-feedback" hidden></div>
    </div>`;
  }

  function placeCharacter(row, character, bin) {
    const state = states.get(row.dataset.id);
    const button = [...row.querySelectorAll('[data-character]')].find(item => item.dataset.character === character);
    const destination = [...row.querySelectorAll('[data-bin]')].find(item => item.dataset.bin === bin);
    if (!button || !destination) return;
    destination.querySelector('[data-sort-destination]').append(button);
    state.assignment.set(character, bin);
    state.selected = null;
    button.setAttribute('aria-pressed', 'false');
    row.querySelector('[data-character][aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
  }

  function updateBuild(row, state) {
    const slot = row.querySelector('.quiz-slots');
    slot.replaceChildren(...state.slots.map(index => {
      const tile = document.createElement('span');
      tile.lang = 'zh-Latn';
      tile.textContent = state.tiles[index];
      return tile;
    }));
    row.querySelectorAll('[data-tile]').forEach((tile,index) => {
      tile.disabled = state.slots.includes(index);
    });
    row.querySelectorAll('[data-build-action]').forEach(button => {button.disabled = !state.slots.length;});
    return slot.lastElementChild;
  }

  quizList.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || marked) return;
    const row = button.closest('.quiz-item');
    if (!row) return;
    const state = states.get(row.dataset.id);
    if (button.hasAttribute('data-character')) {
      const selected = button.getAttribute('aria-pressed') === 'true';
      row.querySelector('[data-character][aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
      state.selected = selected ? null : button.dataset.character;
      button.setAttribute('aria-pressed', String(!selected));
    } else if (button.hasAttribute('data-place') && state.selected) {
      placeCharacter(row, state.selected, button.dataset.place);
    } else if (button.hasAttribute('data-tile')) {
      const start = button.getBoundingClientRect();
      const index = Number(button.dataset.tile);
      state.slots.push(index);
      const tile = updateBuild(row,state);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const end = tile.getBoundingClientRect();
        tile.animate([{transform:`translate(${start.x-end.x}px,${start.y-end.y}px)`}, {transform:'none'}],
          {duration:220,easing:'ease-out'});
      }
      (row.querySelector('[data-tile]:enabled') || row.querySelector('[data-build-action]')).focus({preventScroll:true});
    } else if (button.hasAttribute('data-build-action')) {
      if (button.dataset.buildAction === 'undo') state.slots.pop();
      else state.slots.length = 0;
      updateBuild(row,state);
      if (button.disabled) row.querySelector('[data-tile]:enabled')?.focus({preventScroll:true});
    }
  });

  quizList.addEventListener('dragstart', event => {
    const button = event.target.closest('[data-character]');
    if (marked || !button) return;
    dragged = {row:button.closest('.quiz-item'), character:button.dataset.character};
    event.dataTransfer.setData('text/plain', dragged.character);
    event.dataTransfer.effectAllowed = 'move';
  });
  quizList.addEventListener('dragover', event => {
    const bin = event.target.closest('[data-bin]');
    if (dragged && bin?.closest('.quiz-item') === dragged.row) event.preventDefault();
  });
  quizList.addEventListener('drop', event => {
    const bin = event.target.closest('[data-bin]');
    if (!dragged || bin?.closest('.quiz-item') !== dragged.row || marked) return;
    event.preventDefault();
    placeCharacter(dragged.row,dragged.character,bin.dataset.bin);
    dragged = null;
  });
  quizList.addEventListener('dragend', () => {dragged = null;});
  quizList.addEventListener('change', event => {
    if (!event.target.hasAttribute('data-mark')) return;
    event.target.closest('.quiz-tone').querySelectorAll('input').forEach(input => {
      input.nextElementSibling.textContent = input.checked ? input.dataset.mark : input.dataset.plain;
    });
  });

  function readAnswer(row,item) {
    const state = states.get(item.id);
    if (item.type === 'sort') return state.assignment.size === Object.keys(item.answer).length ? state.assignment : '';
    if (item.type === 'build') return state.slots.map(index => state.tiles[index]).join('');
    const field = row.querySelector(item.type === 'fill' ? 'input' : 'input:checked');
    return field?.value.trim() || '';
  }

  const lettersOnly = value => value.toLowerCase().replace(/v/g,'ü').replace(/[’'\s-]/g,'');
  function grade(item,value) {
    if (item.type === 'sort') {
      return Object.entries(item.answer).filter(([character,bin]) => value.get(character) !== bin);
    }
    if (item.type === 'fill') {
      const plainPinyin = text => text.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g,'').normalize('NFC');
      const accepted = [item.answer, ...(item.accepts || [])].map(entry => lettersOnly(plainPinyin(entry)));
      return accepted.includes(lettersOnly(value)) ? [] : [item.answer];
    }
    return value === item.answer ? [] : [item.pinyin && item.type === 'tone' ? item.pinyin : item.answer];
  }

  quizForm.addEventListener('submit', event => {
    event.preventDefault();
    if (marked) return;
    const rows = [...quizList.querySelectorAll('.quiz-item')];
    const values = batch.map((item,index) => readAnswer(rows[index],item));
    const empty = values.findIndex(value => !value);
    if (empty !== -1) {
      quizStatus.textContent = `请先完成第 ${empty + 1} 题。`;
      rows[empty].querySelector(':is(input,button):enabled')?.focus();
      return;
    }
    marked = true;
    const missed = new Map();
    const missedFocuses = [];
    let points = 0;
    batch.forEach((item,index) => {
      const row = rows[index];
      const errors = grade(item,values[index]);
      const correct = errors.length === 0;
      const feedback = row.querySelector('.check-feedback');
      row.dataset.result = correct ? 'correct' : 'wrong';
      feedback.hidden = false;
      feedback.textContent = correct ? '✓ 正确' : '× 错误';
      row.querySelectorAll('input,button').forEach(control => {control.disabled = true;});
      row.querySelectorAll('[draggable]').forEach(tile => {tile.draggable = false;});
      if (correct) {
        points++;
        return;
      }

      missed.set(item.group,(missed.get(item.group) || 0) + 1);
      if (!daily && roundFocus.has(item.id)) missedFocuses.push(roundFocus.get(item.id));
      if (item.type === 'sort') {
        const corrections = document.createElement('p');
        corrections.textContent = errors.map(([character,bin]) => `${character} → ${bin}`).join('、');
        feedback.append(corrections);
        for (const [character] of errors) {
          const tile = [...row.querySelectorAll('[data-character]')].find(button => button.dataset.character === character);
          tile.classList.add('quiz-tile-wrong');
          tile.textContent = `× ${character}`;
        }
      } else {
        feedback.append(` · 正确答案：${errors[0]}${item.pinyin && item.type !== 'tone' ? `（${item.pinyin}）` : ''}`);
        row.querySelectorAll('input[type="radio"]').forEach(control => {
          if (control.value === item.answer) control.parentElement.classList.add('check-correct-option');
        });
      }
      const note = item.group === '标调规则' ? toneMnemonic : null;
      const method = practiceMethodData[item.group]?.[0]?.[1];
      for (const text of [note, item.explanation || method]) {
        if (!text) continue;
        const paragraph = document.createElement('p');
        paragraph.textContent = text;
        feedback.append(paragraph);
      }
      const link = document.createElement('a');
      link.href = quizReadingLink(item.group);
      link.textContent = '回看站内讲解 ↗';
      feedback.append(link);
    });
    recent = [...new Set([...batch.map(item => item.id), ...recent])].slice(0, 48);
    if (daily) {
      try {sessionStorage.setItem('zijue-quiz-recent', JSON.stringify(recent));} catch {}
    }
    const wrong = batch.length - points;
    const references = [...missed].sort((left,right) => right[1] - left[1]).slice(0,2);
    quizStatus.innerHTML = `<p><strong>答对 ${points} 题 · 答错 ${wrong} 题</strong></p>`;
    if (wrong) {
      const advice = document.createElement('p');
      advice.textContent = `建议优先复习：${references.map(([group,count]) => `${group}（错 ${count} 题）`).join('、')}。`;
      quizStatus.append(advice);
      if (!daily) {
        const details = document.createElement('p');
        details.textContent = `本轮答错的专注点：${missedFocuses.join('、')}。`;
        quizStatus.append(details);
        const practice = document.createElement('a');
        practice.href = `practice.html?mode=topic&group=${encodeURIComponent(references[0][0])}`;
        practice.textContent = '练习本轮较易混的专题 ↗';
        quizStatus.append(practice);
      }
    } else {
      const advice = document.createElement('p');
      advice.textContent = '本轮全部答对。可以继续测试，也可以自行探索。';
      quizStatus.append(advice);
    }
    progress?.replaceChildren(`已批改 ${batch.length} 题`);
    submit.hidden = true;
    resultActions.hidden = false;
    resultActions.scrollIntoView({block:'nearest',behavior:'smooth'});
  });

  quizList.addEventListener('keydown', event => {
    if (event.target.type !== 'text' || event.key !== 'Enter' || event.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    const rows = [...quizList.querySelectorAll('.quiz-item')];
    const next = rows[rows.indexOf(event.target.closest('.quiz-item')) + 1];
    (next?.querySelector(':is(input,button)') || submit).focus();
  });
  resultActions.querySelector('#next-check').addEventListener('click', () => startRound(true));

  if (daily) {
    const mode = parameter.get('mode') || (parameter.has('topic') ? 'topic' : 'mixed');
    const group = parameter.get('group') || parameter.get('topic');
    const topicCategory = categories.find(([, , entries]) => entries.includes(group));
    const type = parameter.get('type');
    if (['mixed','topic','type'].includes(mode)) selection.mode = mode;
    if (topicCategory) Object.assign(selection,{category:topicCategory[0],group});
    if (Object.hasOwn(quizTypes,type)) selection.type = type;
    renderFilters();

    settings.addEventListener('click', event => {
      const button = event.target.closest('[data-quiz-choice]');
      if (!button) return;
      const {quizChoice:kind,value,group} = button.dataset;
      if (kind === 'category') Object.assign(selection,{category:value,group:'',sound:''});
      else if (kind === 'group') Object.assign(selection,{group:value,sound:''});
      else if (kind === 'sound') Object.assign(selection,{group,sound:value});
      else selection[kind] = value;
      renderFilters();
      if (!button.isConnected) {
        [...filters.querySelectorAll('[data-quiz-choice]')].find(option =>
          option.dataset.quizChoice === kind && option.dataset.value === value && option.dataset.group === group
        )?.focus({preventScroll:true});
      }
    });
    const begin = focus => {
      activeSelection = {...selection};
      quizForm.hidden = false;
      startRound(focus);
    };
    settings.addEventListener('submit', event => {
      event.preventDefault();
      begin(true);
    });
    if (parameter.has('mode') || parameter.has('topic')) begin(false);
  } else startRound();
}

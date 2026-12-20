// Reuse the site's teaching examples for short, single-concept questions.
const quizCurriculum = [
  {group: 'b / p', link: 'notes.html#confusion-group-aspiration', weight: 2, items: [
    ['辨认声母', '白', 'b', ['b', 'p'], '白读 bái，声母是 b。'],
    ['辨认声母', '跑', 'p', ['b', 'p'], '跑读 pǎo，声母是 p。']
  ]},
  {group: 'd / t', link: 'notes.html#confusion-group-aspiration', weight: 2, items: [
    ['辨认声母', '地', 'd', ['d', 't'], '地面里的地读 dì，声母是 d。'],
    ['辨认声母', '图', 't', ['d', 't'], '图读 tú，声母是 t。']
  ]},
  {group: 'g / k', link: 'notes.html#confusion-group-aspiration', weight: 2, items: [
    ['辨认声母', '鼓', 'g', ['g', 'k'], '鼓读 gǔ，声母是 g。'],
    ['辨认声母', '开', 'k', ['g', 'k'], '开读 kāi，声母是 k。']
  ]},
  {group: 'j / q', link: 'notes.html#confusion-group-aspiration', weight: 2, items: [
    ['辨认声母', '鸡', 'j', ['j', 'q'], '鸡读 jī，声母是 j。'],
    ['辨认声母', '七', 'q', ['j', 'q'], '七读 qī，声母是 q。']
  ]},
  {group: 'z / c', link: 'notes.html#confusion-group-aspiration', weight: 2, items: [
    ['辨认声母', '字', 'z', ['z', 'c'], '字读 zì，声母是 z。'],
    ['辨认声母', '词', 'c', ['z', 'c'], '词读 cí，声母是 c。']
  ]},
  {group: 'zh / ch', link: 'notes.html#confusion-group-aspiration', weight: 2, items: [
    ['辨认声母', '纸', 'zh', ['zh', 'ch'], '纸读 zhǐ，声母是 zh。'],
    ['辨认声母', '尺', 'ch', ['zh', 'ch'], '尺读 chǐ，声母是 ch。']
  ]},
  {group: 'u / ü', link: 'basics.html#final-single', weight: 2, items: [
    ['辨认韵母', '路', 'u', ['u', 'ü'], '路读 lù，韵母是 u。'],
    ['辨认韵母', '绿', 'ü', ['u', 'ü'], '绿读 lǜ，韵母是 ü。']
  ]},
  {group: 'i / ü', link: 'notes.html#confusion-group-finals', weight: 2, items: [
    ['辨认韵母', '米', 'i', ['i', 'ü'], '米读 mǐ，韵母是 i。'],
    ['辨认韵母', '女', 'ü', ['i', 'ü'], '女读 nǚ，韵母是 ü。']
  ]},
  {group: '声母与韵母', link: 'basics.html#initials', items: [
    ['选出声母', 'mǎ', 'm', ['m', 'a'], 'm 是声母，a 是韵母。'],
    ['选出韵母', 'bā', 'a', ['b', 'a'], 'b 是声母，a 是韵母。']
  ]},
  {group: '单韵母', link: 'basics.html#final-single', items: [
    ['选出单韵母', 'i / ai', 'i', ['i', 'ai'], 'i 是单韵母，ai 是复韵母。'],
    ['选出单韵母', 'ou / o', 'o', ['ou', 'o'], 'o 是单韵母，ou 是复韵母。']
  ]},
  {group: '复韵母', link: 'basics.html#final-compound', items: [
    ['选出复韵母', 'a / ao', 'ao', ['a', 'ao'], 'ao 是复韵母。'],
    ['选出复韵母', 'ei / e', 'ei', ['ei', 'e'], 'ei 是复韵母。']
  ]},
  {group: '特殊韵母', link: 'basics.html#final-special', items: [
    ['选出“耳”的韵母', '耳', 'er', ['e', 'er'], '耳读 ěr，韵母是 er。'],
    ['选出特殊韵母', 'er / en', 'er', ['er', 'en'], 'er 是特殊韵母，en 是前鼻韵母。']
  ]},
  {group: '前后鼻韵母', link: 'basics.html#final-front', items: [
    ['选出前鼻韵母', 'in / ing', 'in', ['in', 'ing'], 'in 以 n 收尾，是前鼻韵母。'],
    ['选出后鼻韵母', 'en / eng', 'eng', ['en', 'eng'], 'eng 以 ng 收尾，是后鼻韵母。']
  ]},
  {group: '整体认读音节', link: 'basics.html#whole-syllables', items: [
    ['选出整体认读音节', 'shi / sha', 'shi', ['shi', 'sha'], 'shi 在十六个整体认读音节之中。'],
    ['选出整体认读音节', 'yan / yuan', 'yuan', ['yan', 'yuan'], 'yuan 属于整体认读音节，yan 属于零声母音节的改写。']
  ]},
  {group: '标调规则', link: 'basics.html#spelling-rule-01',
    mnemonic: '有 a 在给 a 戴，没 a 在 o、e 戴；要是 i、u 一起来，谁在后面给谁戴。', items: [
      ['选出正确的标调写法', '好', 'hǎo', ['hǎo', 'haǒ'], 'ao 中有 a，第三声标在 a 上。'],
      ['选出正确的标调写法', '水', 'shuǐ', ['shǔi', 'shuǐ'], 'ui 中 i 在后，第三声标在 i 上。'],
      ['选出正确的标调写法', '牛', 'niú', ['níu', 'niú'], 'iu 中 u 在后，第二声标在 u 上。'],
      ['选出正确的标调写法', '手', 'shǒu', ['shǒu', 'shoǔ'], 'ou 中没有 a，第三声标在 o 上。']
    ]},
  {group: 'y、w 改写', link: 'basics.html#spelling-rule-02', items: [
    ['选出零声母音节的写法', 'ian', 'yan', ['yian', 'yan'], 'ian 独立成音节时改写为 yan。'],
    ['选出零声母音节的写法', 'u', 'wu', ['wu', 'yu'], 'u 独立成音节时写作 wu。'],
    ['选出零声母音节的写法', 'uan', 'wan', ['uan', 'wan'], 'uan 独立成音节时写作 wan。']
  ]},
  {group: 'ü 省写两点', link: 'basics.html#spelling-rule-03', items: [
    ['选出正确的拼写', 'j + ü', 'ju', ['ju', 'jü'], 'j 后的 ü 省写两点，读音仍是 ü。'],
    ['选出正确的拼写', 'q + ü', 'qu', ['qü', 'qu'], 'q 后的 ü 省写两点。'],
    ['选出零声母音节的写法', 'ü', 'yu', ['yü', 'yu'], 'ü 独立成音节时加 y，并省去两点。']
  ]},
  {group: '隔音符号', link: 'basics.html#spelling-rule-05', items: [
    ['选出正确的拼写', '皮袄', 'pí’ǎo', ['píǎo', 'pí’ǎo'], 'ǎo 以 a 开头，用隔音符号标清 pí 和 ǎo 的边界。'],
    ['选出正确的拼写', '西安', 'xī’ān', ['xī’ān', 'xīān'], 'ān 以 a 开头，用隔音符号标清 xī 和 ān 的边界。']
  ]},
  {group: '多音字词义辨读', link: 'notes.html#polyphones', items: [
    ['选择“和”的读音', '和平', 'hé', ['hé', 'hè'], '表示和睦、安定时，和平的和读 hé。'],
    ['选择“和”的读音', '应和', 'hè', ['hé', 'hè'], '表示响应别人的声音时，应和的和读 hè。']
  ]}
];

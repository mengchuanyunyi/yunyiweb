const quizTypes = {
  choice: '选择题', fill: '填空题', judge: '判断题', sort: '归类题',
  build: '拼合题', tone: '标调题', spelling: '拼写纠错题', context: '语境辨音题'
};
const toneMnemonic = '有 a 在给 a 戴，没 a 在 o、e 戴；要是 i、u 一起来，谁在后面给谁戴。';
const quizTopics = {
  'in / ing': ['nasal', 10], 'en / eng': ['nasal', 7], 'an / ang': ['nasal', 6], 'eng / ong': ['nasal', 6],
  'n / l': ['initial', 4], 'z / zh': ['initial', 4], 'c / ch': ['initial', 4], 's / sh': ['initial', 4],
  'f / h': ['initial', 4], 'j / q / x': ['initial', 4],
  'b / p': ['other', 2], 'd / t': ['other', 2], 'g / k': ['other', 2],
  'j / q': ['other', 2], 'z / c': ['other', 2], 'zh / ch': ['other', 2],
  'u / ü': ['other', 2], 'i / ü': ['other', 2], 'u / ou': ['other', 2], 'ie / üe': ['other', 2],
  '声母与韵母': ['other', 1], '单韵母': ['other', 1], '复韵母': ['other', 1], '特殊韵母': ['other', 1],
  '前后鼻韵母': ['other', 1]
};

// The released pool is curated independently of any handoff archive.
// Imported rows must be reviewed before their state changes to active.
const quizReserve = [];
const approvedChoiceCharacters = {
  'in / ing': '林琳霖今吟琴斤近欣辛新薪宾滨民敏亲心信音银金京惊鲸景青清情晴请精睛静丁叮盯顶铃零龄领岭平评萍坪星醒腥猩明名听停灵冰兵',
  'en / eng': '本苯笨芬纷粉份门根跟痕很恨真珍镇申伸神绅陈晨深身人文问风枫疯讽峰蜂锋逢登灯凳等生牲胜笙成城诚征证政争睁筝朋鹏棚耕梗冷能梦声',
  'an / ang': '安按案鞍兰栏拦烂半伴拌绊站战班山南满方房防芳仿访放章彰樟障冈刚钢纲岗唐糖塘堂张账帐胀亡忙芒盲忘昂康上港光',
  'eng / ong': '风灯朋鹏冷等峰蜂生声成城东冬动董工功攻红中钟忠终龙隆同铜孔送总',
  'n / l': '牛年你暖女鸟蓝流林来冷路绿亮老连拿泥刘柳力',
  'z / zh': '字早走总赞做在足知站找主灾祖嘴纸直竹',
  'c / ch': '草从次错村菜词层城吃车春出唱茶才擦粗超迟吹',
  's / sh': '四三送思算岁森十上书声山是手水伞速丝师石深',
  'f / h': '风方发饭飞福房红花湖黄好河回火法反复汉呼海',
  'j / q / x': '京家近见九清前桥秋去星新小学想机吉球气喜先',
  'u / ou': '书路湖树住出走口楼手头后读服乌狗友欧',
  'ie / üe': '写姐街别铁夜月学雪却缺略谢借鞋绝决越'
};
const priorityReadings = {
  'in / ing': [
    ['今','in','jīn'],['琳','in','lín'],['霖','in','lín'],['亲','in','qīn'],['银','in','yín'],
    ['惊','ing','jīng'],['鲸','ing','jīng'],['情','ing','qíng'],['睛','ing','jīng'],
    ['铃','ing','líng'],['萍','ing','píng'],['冰','ing','bīng'],['兵','ing','bīng']
  ],
  'en / eng': [
    ['笨','en','bèn'],['跟','en','gēn'],['珍','en','zhēn'],['神','en','shén'],['晨','en','chén'],
    ['蜂','eng','fēng'],['登','eng','dēng'],['鹏','eng','péng'],['耕','eng','gēng'],['争','eng','zhēng']
  ],
  'an / ang': [
    ['安','an','ān'],['按','an','àn'],['伴','an','bàn'],['班','an','bān'],['南','an','nán'],
    ['昂','ang','áng'],['芳','ang','fāng'],['章','ang','zhāng'],['钢','ang','gāng'],['忙','ang','máng']
  ],
  'eng / ong': [
    ['蜂','eng','fēng'],['鹏','eng','péng'],['声','eng','shēng'],
    ['冬','ong','dōng'],['董','ong','dǒng'],['钟','ong','zhōng'],['忠','ong','zhōng'],['铜','ong','tóng']
  ]
};
const quizJudgments = [
  ['in / ing','林 | 铃','两个字的韵母相同。',false,'林 lín 的韵母是 in，铃 líng 的韵母是 ing。'],
  ['in / ing','心 | 星','两个字的韵母不同。',true,'心 xīn 是 in，星 xīng 是 ing。'],
  ['in / ing','今 | 琴','两个字的韵母相同。',true,'今 jīn、琴 qín 的韵母都是 in。'],
  ['in / ing','青 | 情','两个字的韵母相同。',true,'青 qīng、情 qíng 的韵母都是 ing。'],
  ['in / ing','民 | 明','两个字的韵母相同。',false,'民 mín 的韵母是 in，明 míng 的韵母是 ing。'],
  ['in / ing','今 | 念','念的韵母也是 in。',false,'念读 niàn，韵母是 ian。相同的字形部件只提供记忆线索。'],
  ['in / ing','铃 | 冷','冷和铃的韵母相同。',false,'铃 líng 的韵母是 ing，冷 lěng 的韵母是 eng。'],
  ['en / eng','真 | 正','两个字的韵母相同。',false,'真 zhēn 的韵母是 en，正 zhèng 的韵母是 eng。即使读 zhēng，韵母也还是 eng。'],
  ['en / eng','身 | 生','两个字的韵母不同。',true,'身 shēn 的韵母是 en，生 shēng 的韵母是 eng。'],
  ['en / eng','本 | 笨','两个字的韵母相同。',true,'本 běn、笨 bèn 的韵母都是 en。'],
  ['en / eng','耕 | 硬','两个字的韵母都是 eng。',false,'耕读 gēng，硬读 yìng，硬属于 ing。'],
  ['en / eng','晨 | 唇','唇的韵母也是 en。',false,'晨的韵母是 en，唇读 chún，韵母写作 un。'],
  ['an / ang','班 | 帮','两个字的韵母相同。',false,'班 bān 的韵母是 an，帮 bāng 的韵母是 ang。'],
  ['an / ang','山 | 商','两个字的韵母不同。',true,'山 shān 的韵母是 an，商 shāng 的韵母是 ang。'],
  ['an / ang','光','guāng 的完整韵母是 ang。',false,'完整韵母是 uang。归类为后鼻音时，可以说它带 ang 韵尾。'],
  ['eng / ong','灯 | 东','两个字都以 ng 收尾。',true,'灯 dēng 和东 dōng 都是后鼻音，区别在起音的口形。'],
  ['eng / ong','灯 | 冷','两个字的韵母相同。',true,'灯 dēng、冷 lěng 的韵母都是 eng。'],
  ['n / l','南 | 蓝','两个字的声母相同。',false,'南 nán 的声母是 n，蓝 lán 的声母是 l。'],
  ['n / l','牛 | 刘','两个字的声母不同。',true,'牛 niú 的声母是 n，刘 liú 的声母是 l。'],
  ['z / zh','早 | 找','两个字的声母相同。',false,'早 zǎo 的声母是 z，找 zhǎo 的声母是 zh。'],
  ['c / ch','草 | 炒','两个字的声母不同。',true,'草 cǎo 的声母是 c，炒 chǎo 的声母是 ch。'],
  ['s / sh','四 | 十','两个字的声母相同。',false,'四 sì 的声母是 s，十 shí 的声母是 sh。'],
  ['f / h','饭 | 汉','两个字的声母不同。',true,'饭 fàn 的声母是 f，汉 hàn 的声母是 h。'],
  ['j / q / x','鸡 | 七','两个字的声母相同。',false,'鸡 jī 的声母是 j，七 qī 的声母是 q。'],
  ['b / p','拔 | 爬','爬的声母 p 送气更明显。',true,'拔 bá 的 b 不送气，爬 pá 的 p 送气。'],
  ['u / ü','路 | 绿','两个字的韵母相同。',false,'路 lù 的韵母是 u，绿 lǜ 的韵母是 ü。'],
  ['标调规则','水 shuǐ','第三声标在 i 上。',true,'ui 中 i 在后，调号标在 i 上。'],
  ['标调规则','牛 niú','iu 中的调号标在 i 上。',false,'iu 中 u 在后，因此标在 u 上。'],
  ['y、w 改写','烟','不标调时，烟写作 yian。',false,'ian 独立成音节时改写为 yan。'],
  ['ü 省写两点','去 qu','这里省略了 ü 的两点。',true,'q 后的 ü 省写两点，韵母仍读 ü。'],
  ['隔音符号','西安 xī’ān','隔音符号标出了两个音节的边界。',true,'ān 以 a 开头，用隔音符号隔开 xī 和 ān。'],
  ['整体认读音节','yan | yuan','两个都是整体认读音节。',false,'yuan 是整体认读音节，yan 是零声母音节的改写。']
];
const quizSorting = [
  ['in / ing', '按完整韵母归类', {in:'林琳霖', ing:'京惊鲸'}, '林、琳、霖共享“林”这个声旁。京、惊、鲸的韵母都是 ing。'],
  ['in / ing', '按完整韵母归类', {in:'金心民', ing:'精星明'}, '把金与精、心与星、民与明成对读。它们是发音对照，不是同一个字族。'],
  ['in / ing', '按完整韵母归类', {in:'信宾银', ing:'静铃冰'}, '留意舌尖收 n 和舌根收 ng 的区别。'],
  ['en / eng', '按完整韵母归类', {en:'本苯笨', eng:'登灯凳'}, '苯、笨含“本”，灯与登按读音对照，灯的声旁是“丁”。'],
  ['en / eng', '按完整韵母归类', {en:'真珍深', eng:'征证生'}, '先读清各个字的韵母，再把真和征、深和生对照。'],
  ['an / ang', '按完整韵母归类', {an:'安按案', ang:'章彰樟'}, '按、案含“安”，彰、樟含“章”。'],
  ['an / ang', '按完整韵母归类', {an:'班山南', ang:'帮商囊'}, '班与帮、山与商、南与囊可以成对辨音。'],
  ['eng / ong', '按完整韵母归类', {eng:'灯冷朋', ong:'东龙同'}, '这两组都用 ng 收尾，ong 起音时双唇拢圆。'],
  ['n / l', '按声母归类', {n:'南牛泥', l:'蓝刘梨'}, 'n 让气流走鼻腔，l 让气流从舌两侧通过。'],
  ['z / zh', '按声母归类', {z:'早资字', zh:'找知志'}, 'z 是平舌音，zh 是翘舌音。'],
  ['c / ch', '按声母归类', {c:'草粗词', ch:'炒出持'}, 'c 和 ch 都送气，区别在舌尖的位置。'],
  ['s / sh', '按声母归类', {s:'三四桑', sh:'山十商'}, 's 和 sh 都有摩擦声，区别在舌尖的位置。'],
  ['f / h', '按声母归类', {f:'夫房饭', h:'呼航汉'}, 'f 由上齿接近下唇，h 在口腔后部形成摩擦。'],
  ['b / p', '按声母归类', {b:'白拔班', p:'跑爬拍'}, 'b 不送气，p 送气。'],
  ['u / ü', '按完整韵母归类', {u:'路卢', ü:'绿吕'}, '两组都圆唇，ü 的舌位比 u 更靠前。']
];
const quizBuilds = [
  ['an / ang','安','an',['a','n','ng']], ['an / ang','昂','ang',['a','n','ng']],
  ['an / ang','光','guang',['g','u','ang','an']], ['an / ang','帮','bang',['b','ang','an','p']],
  ['in / ing','今','jin',['j','in','ing','q']], ['in / ing','京','jing',['j','in','ing','q']],
  ['in / ing','林','lin',['l','in','ing','n']], ['in / ing','铃','ling',['l','in','ing','n']],
  ['en / eng','真','zhen',['zh','en','eng','z']], ['en / eng','灯','deng',['d','e','ng','t']],
  ['eng / ong','东','dong',['d','ong','eng','t']], ['eng / ong','龙','long',['l','ong','eng','n']],
  ['复韵母','口','kou',['k','ou','u','g']], ['复韵母','鞋','xie',['x','ie','ue','q']],
  ['y、w 改写','烟','yan',['y','an','ian','w']], ['y、w 改写','乌','wu',['w','u','o','y']],
  ['y、w 改写','弯','wan',['w','an','uan','y']], ['ü 省写两点','雪','xue',['x','u','e','ü']],
  ['ü 省写两点','云','yun',['y','un','ün','w']], ['ü 省写两点','去','qu',['q','u','ü','j']]
];
const quizTones = [
  ['好','hao',3,1,'hǎo'], ['光','guang',1,2,'guāng'], ['口','kou',3,1,'kǒu'],
  ['豆','dou',4,1,'dòu'], ['雪','xue',3,2,'xuě'], ['街','jie',1,2,'jiē'],
  ['流','liu',2,2,'liú'], ['球','qiu',2,2,'qiú'], ['水','shui',3,3,'shuǐ'],
  ['归','gui',1,2,'guī'], ['回','hui',2,2,'huí'], ['米','mi',3,1,'mǐ'],
  ['旅','lü',3,1,'lǚ'], ['女','nü',3,1,'nǚ'], ['风','feng',1,1,'fēng'],
  ['明','ming',2,1,'míng'], ['安','an',1,0,'ān'], ['牛','niu',2,2,'niú']
];
const quizSpellings = [
  ['y、w 改写','烟','yan','yian','ian 独立成音节时写作 yan。'],
  ['y、w 改写','乌','wu','u','u 独立成音节时写作 wu。'],
  ['y、w 改写','弯','wan','uan','uan 独立成音节时写作 wan。'],
  ['y、w 改写','野','ye','yie','ie 独立成音节时写作 ye。'],
  ['ü 省写两点','云','yun','yün','ü 行韵母前加 y，并省写两点。'],
  ['ü 省写两点','去','qu','qü','q 后的 ü 省写两点。'],
  ['ü 省写两点','雪','xue','xüe','x 后的 ü 省写两点。'],
  ['ü 省写两点','巨','ju','jü','j 后的 ü 省写两点。'],
  ['u / ü','女','nü','nu','n 后的 ü 保留两点，借此与 u 区分。'],
  ['u / ü','绿','lü','lu','l 后的 ü 保留两点，借此与 u 区分。'],
  ['隔音符号','西安','xī’ān','xīān','ān 以 a 开头，隔音符号标出两个音节的边界。'],
  ['隔音符号','皮袄','pí’ǎo','píǎo','ǎo 以 a 开头，用隔音符号标出音节边界。']
];
const quizContexts = [
  ['银行','行','háng','xíng','这里的“行”表示经营某类业务的机构。'],
  ['行走','行','xíng','háng','这里的“行”表示走动。'],
  ['长大','长','zhǎng','cháng','这里的“长”表示成长。'],
  ['长短','长','cháng','zhǎng','这里的“长”表示长度。'],
  ['模型','模','mó','mú','“模型”的“模”读 mó。'],
  ['模样','模','mú','mó','“模样”的“模”读 mú。'],
  ['角色','角','jué','jiǎo','“角色”的“角”读 jué。'],
  ['角度','角','jiǎo','jué','表示角的大小时，“角”读 jiǎo。'],
  ['处理','处','chǔ','chù','表示办理时读 chǔ。'],
  ['住处','处','chù','chǔ','表示地方时读 chù。'],
  ['更加','更','gèng','gēng','这里的“更”表示程度加深。'],
  ['更改','更','gēng','gèng','这里的“更”表示变动。'],
  ['重量','重','zhòng','chóng','这里的“重”表示重量。'],
  ['重复','重','chóng','zhòng','这里的“重”表示再一次。'],
  ['和平','和','hé','huó','表示和睦、安定时读 hé。'],
  ['和面','和','huó','hé','把面粉和水揉合成团时读 huó。'],
  ['音乐','乐','yuè','lè','表示音乐时读 yuè。'],
  ['快乐','乐','lè','yuè','表示高兴时读 lè。'],
  ['看着','着','zhe','zháo','跟在动作后表示状态持续时，读轻声 zhe。'],
  ['着手','着','zhuó','zháo','表示开始做某件事时读 zhuó。'],
  ['槟榔','槟','bīng','bīn','在“槟榔”这个词里，槟读 bīng。不要只根据“宾”猜读。']
];

function makeQuizBank(typingPool) {
  const rows = [];
  const add = (type, group, data) => rows.push({
    id: `${type}:${rows.length}`, state: 'active', type, group, ...data
  });
  for (const [group, bank] of Object.entries(choiceBanks)) {
    const selected = new Map([...(priorityReadings[group] || []), ...bank.items]
      .filter(([word]) => approvedChoiceCharacters[group]?.includes(word))
      .map(item => [item[0], item]));
    const perAnswer = {'in / ing':8, 'en / eng':7, 'an / ang':6, 'eng / ong':6}[group] ||
      (bank.choices.length === 3 ? 3 : 4);
    const shortlist = bank.choices.flatMap(answer =>
      [...selected.values()].filter(item => item[1] === answer).slice(0, perAnswer));
    for (const [word, answer, pinyin] of shortlist) {
      const category = quizTopics[group][0];
      const prompt = category === 'nasal' ? '选择它所属的韵母辨析组' :
        category === 'initial' ? '选择声母' : '选择对应的韵母';
      add('choice', group, {word, prompt, answer, options:bank.choices, pinyin,
        explanation: word === '光' ? '光读 guāng，完整韵母是 uang，归入 ang 韵尾组。' :
          group === 'eng / ong' ? 'eng 和 ong 都以 ng 收尾，区别在起音的口形。' : null});
    }
  }

  for (const unit of quizCurriculum) {
    if (['标调规则','y、w 改写','ü 省写两点','隔音符号','多音字词义辨读'].includes(unit.group)) continue;
    for (const [prompt, word, answer, options, explanation] of unit.items) {
      add('choice', unit.group, {prompt, word, answer, options, explanation});
    }
  }

  for (const item of typingPool) {
    add('fill', item.group, {
      word:item.word, target:item.target, prompt:`填写标出汉字的${item.kind}`,
      answer:item.answer, pinyin:item.pinyin, accepts:[item.pinyin, item.wordPinyin].filter(Boolean)
    });
  }
  for (const [group,word,initial,answer,pinyin] of [
    ['in / ing','金','j','in','jīn'], ['in / ing','精','j','ing','jīng'],
    ['en / eng','根','g','en','gēn'], ['en / eng','耕','g','eng','gēng'],
    ['an / ang','章','zh','ang','zhāng'], ['an / ang','岸','','an','àn'],
    ['an / ang','光','g','uang','guāng'], ['an / ang','黄','h','uang','huáng'],
    ['eng / ong','东','d','ong','dōng'], ['eng / ong','灯','d','eng','dēng']
  ]) {
    add('fill',group,{word, initial, answer, pinyin, prompt:'补全完整韵母（不标调）',
      explanation:answer === 'uang' ? '完整韵母包含介音 u，所以是 uang。' : null});
  }
  for (const [group,word,prompt,truth,explanation] of quizJudgments) {
    add('judge',group,{word,prompt,answer:truth?'正确':'错误', options:['正确','错误'],explanation});
  }
  for (const [group,prompt,categories,explanation] of quizSorting) {
    const bins = Object.keys(categories);
    const answer = Object.fromEntries(bins.flatMap(bin => Array.from(categories[bin], character => [character,bin])));
    add('sort',group,{word:'',prompt,bins,answer,explanation});
  }
  for (const [group,word,answer,tiles] of quizBuilds) {
    add('build',group,{word,prompt:'用字母卡片拼成音节（不标调）',answer,tiles});
  }
  for (const [word,syllable,tone,answer,pinyin] of quizTones) {
    add('tone','标调规则',{word,prompt:`为下方拼音标上第 ${tone} 声`,syllable,tone,answer:String(answer),pinyin});
  }
  for (const [group,word,answer,wrong,explanation] of quizSpellings) {
    add('spelling',group,{word,prompt:group==='隔音符号'?'选出带声调的正确拼写':'选出正确拼写（不标调）',
      answer, options:[answer,wrong],explanation});
  }
  for (const [word,target,answer,wrong,explanation] of quizContexts) {
    add('context','多音字词义辨读',{word,target,prompt:'选择标出汉字在词里的读音',answer,options:[answer,wrong],explanation});
  }
  return rows.concat(quizReserve);
}

// 点位使用与底图一致的 WGS84 经度、纬度。
const fieldStudyMap = {
  HZ: [
    {"slug":"xixi-market","district":"西湖区","name":"西溪蒋村集市","date":"10.12","point":[120.0674282,30.2751993],"source":"node/4430673951"},
    {"slug":"xixi-food-market","district":"西湖区","name":"西溪菜市","date":"10.12","point":[120.0536578,30.2854734],"source":"way/1569148819"},
    {"slug":"liuxia-old-street","district":"西湖区","name":"留下古街","date":"10.12","point":[120.0521568,30.2464315],"source":"way/1415410521","note":"区域参考点：留下大街"},
    {"slug":"intangible-heritage-museum","district":"西湖区","name":"浙江省非物质文化遗产馆","date":"10.13","point":[120.0993934,30.1621241],"source":"relation/19222156","dateStatus":"到访","note":"之江文化中心"},
    {"slug":"zhejiang-museum","district":"西湖区","name":"浙江省博物馆（之江馆区）","date":"10.13","point":[120.0968744,30.1620244],"source":"way/1393054074","dateStatus":"到访","note":"之江文化中心，同日参观非遗馆之后到访","reference":"https://www.zjmuseum.com.cn/cn/"},
    {"slug":"bac-art-community","district":"西湖区","name":"BAC艺术社区（象山）","date":"10.13","point":[120.0703758,30.1531177],"source":"way/1091524412","note":"象山路131号，美原中心"},
    {"slug":"caa-xiangshan","district":"西湖区","name":"中国美术学院象山校区","date":"10.13","point":[120.0730587,30.1573037],"source":"relation/19218486"},
    {"slug":"liangzhu-culture-village","district":"余杭区","name":"良渚文化村","date":"10.14","point":[120.02598,30.36698]},
    {"slug":"yuniaoji","district":"余杭区","name":"玉鸟集","date":"10.14","point":[120.0236894,30.3680003],"source":"way/1471986662"},
    {"slug":"big-roof","district":"余杭区","name":"大屋顶公共空间","date":"10.14","point":[120.0278292,30.3675526],"source":"way/617433507"},
    {"slug":"natural-design","district":"余杭区","name":"自然造物（大屋顶）","date":"10.14","point":[120.0280544,30.367311],"note":"点位指向大屋顶参考建筑；本次到访门店的具体楼栋待确认"},
    {"slug":"mediastorm","district":"余杭区","name":"影视飓风（梦栖小镇）","date":"10.15","point":[120.0278718,30.3818764],"source":"way/1095550107","dateStatus":"到访","note":"莫干山路2988号，梦栖小镇设计中心北区3号楼1层"}
  ],
  SH: [
    {"slug":"astronomy-museum","district":"浦东新区","name":"上海天文馆","date":"10.16","address":"临港大道 380 号","point":[121.9225852,30.9151303],"source":"way/610744664"},
    {"slug":"fosun-foundation","district":"黄浦区","name":"复星艺术中心 · 亚太设计周","date":"10.17","point":[121.4935793,31.2288812],"source":"way/520214798"},
    {"slug":"suhewan","district":"静安区","name":"苏州河（苏河湾万象天地考察段）","date":"10.17","point":[121.4756,31.24232]},
    {"slug":"west-bund-dream-center","district":"徐汇区","name":"西岸梦中心","date":"10.18","point":[121.4615928,31.1623426],"source":"way/1527489554"},
    {"slug":"xuhui-waterfront","district":"徐汇区","name":"徐汇滨江口岸","date":"10.18","point":[121.4579081,31.1794553],"source":"way/299035402","note":"以海事塔为定位参照"},
    {"slug":"west-bund-media-port","district":"徐汇区","name":"西岸传媒港","date":"10.18","point":[121.4579,31.16182]},
    {"slug":"west-bund-ai-tower","district":"徐汇区","name":"西岸智塔","date":"10.18","point":[121.45555,31.16518],"note":"云锦路700–701号"},
    {"slug":"columbia-circle","district":"长宁区","name":"上生新所","date":"10.19","point":[121.4235063,31.2101582],"source":"way/765939973"},
    {"slug":"dayu-community","district":"长宁区","name":"大鱼营造","date":"10.19","point":[121.420728,31.204217],"note":"公开门牌为上海市长宁区新华路345弄4号楼，考察范围按参考图标注为社区营造中心东北侧的两栋楼。","reference":"https://www.susas.com.cn/2021susas/sample01_F.html"},
    {"slug":"xinhua-community","district":"长宁区","name":"新华社区营造中心","date":"10.19","point":[121.4206613,31.2038885],"source":"node/13765678129","note":"上海市长宁区新华路345弄4号楼，地图点位指向参考图中蓝色图钉下的西南侧单栋。","reference":"https://www.shcn.gov.cn/col314/20240826/1265405.html"},
    {"slug":"sjtu-xuhui","district":"徐汇区","name":"上海交通大学（徐汇校区）","date":"10.19","point":[121.4283949,31.2008911],"source":"way/144183801","note":"上海市徐汇区华山路1954号","reference":"https://gk.sjtu.edu.cn/Data/List/bxdd"},
    {"slug":"shanghai-museum","district":"黄浦区","name":"上海博物馆（人民广场馆）","date":"10.20","point":[121.4710021,31.2301559],"source":"way/161090899","note":"黄浦区人民大道201号。参观《世界树之巅：美洲古代文明大展》，展览通过文物介绍玛雅、阿兹特克和安第斯等古代文明。","reference":"https://www.shanghaimuseum.cn/mu/frontend/pg/article/id/E00004238","dateStatus":"到访"},
    {"slug":"museum-of-art-pudong","district":"浦东新区","name":"浦东美术馆","date":"10.20","point":[121.4919724,31.2403094],"source":"way/803292747"}
  ]
};

// Built-in photographs are keyed by place slug. Crop positions use CSS x/y percentages.
const fieldStudyPhotos = {
  'xixi-market': {heroFile:'xixi-market-hero-refined.png', panorama:true, heroScale:1.13, alt:'西溪湿地水道，小船和木亭前有一片芦花', card:'50% 69%', hero:'50% 59%', credit:'小红书 · 杭州凡云西溪酒店'},
  'xixi-food-market': {heroFile:'xixi-food-market-hero-refined.png', panorama:true, heroScale:1.14, alt:'暮色下亮灯的西溪菜市外立面', card:'50% 47%', hero:'50% 45%', credit:'小红书 · 建筑案例收集者📝'},
  'liuxia-old-street': {heroFile:'liuxia-old-street-hero-refined.png', panorama:true, alt:'留下古街树荫中的白墙、瓦顶和石阶', card:'50% 67%', hero:'50% 65%', credit:'小红书 · 依然艾瑞艮'},
  'intangible-heritage-museum': {heroFile:'intangible-heritage-museum-hero-panorama.png', panorama:true, heroScale:1.12, alt:'浙江省非物质文化遗产馆的石墙和木格栅入口', card:'50% 43%', hero:'50% 49%'},
  'zhejiang-museum': {heroFile:'zhejiang-museum-hero-panorama.png', panorama:true, alt:'浙江省博物馆之江馆区正立面和圆形玻璃窗', card:'50% 57%', hero:'50% 57%'},
  'bac-art-community': {heroFile:'bac-art-community-hero-panorama.png', panorama:true, alt:'BAC艺术社区外墙的彩色艺术节横幅', card:'58% 37%', hero:'58% 39%'},
  'caa-xiangshan': {heroFile:'caa-xiangshan-hero-refined.png', panorama:true, heroScale:1.12, alt:'中国美术学院象山校区的起伏瓦顶和外部楼梯', card:'50% 44%', hero:'50% 42%'},
  'liangzhu-culture-village': {heroFile:'liangzhu-culture-village-hero-panorama.png', panorama:true, heroScale:1.1, alt:'蓝天下的三角形混凝土建筑和草阶', card:'54% 64%', hero:'50% 49%'},
  'yuniaoji': {heroFile:'yuniaoji-hero-panorama.png', panorama:true, heroScale:1.11, alt:'蓝调时刻的玉鸟集屋顶和亮灯的鸟形雕塑', card:'52% 72%', hero:'52% 70%'},
  'big-roof': {heroFile:'big-roof-hero-refined.png', panorama:true, heroScale:1.1, alt:'大屋顶玻璃立面及建筑在水面上的倒影', card:'50% 38%', hero:'50% 39%'},
  'natural-design': {heroFile:'natural-design-hero-panorama.png', panorama:true, heroScale:1.08, alt:'自然造物的立体店招与建筑外墙', card:'50% 63%', hero:'50% 64%'},
  'mediastorm': {heroFile:'mediastorm-hero-panorama.png', panorama:true, heroScale:1.08, alt:'带有 STORMBASE 字样的影视飓风楼栋外观', card:'50% 32%', hero:'50% 34%'},
  'astronomy-museum': {alt:'上海天文馆银色主馆和前方镜面雕塑', card:'50% 54%', hero:'50% 60%', heroFile:'astronomy-museum-hero.png', credit:'用户提供的网络参考图'},
  'fosun-foundation': {heroFile:'fosun-foundation-edges.png', panorama:true, alt:'复星艺术中心转角垂挂的铜色管状幕墙', card:'50% 46%', hero:'50% 76%'},
  'suhewan': {heroFile:'suhewan-hero-panorama.png', panorama:true, alt:'暮色中的苏州河、两岸建筑和远方的东方明珠', card:'50% 55%', hero:'50% 76%'},
  'west-bund-dream-center': {heroFile:'west-bund-dream-center-hero-panorama.png', panorama:true, photoFile:'west-bund-dream-center-clean.jpg', alt:'从空中俯瞰西岸梦中心屋顶、广场与江岸', card:'50% 48%', credit:'小红书 · 596471534'},
  'xuhui-waterfront': {heroFile:'xuhui-waterfront-edges.png', panorama:true, alt:'徐汇滨江步道与暮色中亮灯的橙色吊机', card:'50% 82%', hero:'50% 76%'},
  'west-bund-media-port': {heroFile:'west-bund-media-port-edges.png', panorama:true, alt:'从环形连廊下仰望西岸传媒港的玻璃塔楼', card:'50% 38%', hero:'50% 76%'},
  'west-bund-ai-tower': {heroFile:'west-bund-ai-tower-edges.png', panorama:true, alt:'西岸智塔的双塔、裙楼和楼前绿地', coverFile:'west-bund-ai-tower-cover.jpg', fit:'contain'},
  'columbia-circle': {heroFile:'columbia-circle-hero-panorama.png', panorama:true, alt:'上生·新所海军俱乐部泳池与两侧的白色拱廊', card:'50% 60%'},
  'dayu-community': {heroFile:'dayu-community-edges.png', panorama:true, alt:'树荫下挂着串灯的户外阅读市集', card:'50% 74%', hero:'50% 76%', credit:'渡口社 DKS（图中署名）'},
  'xinhua-community': {heroFile:'xinhua-community-edges.png', panorama:true, alt:'梧桐树下的新华路街景和橙色立体字标', card:'50% 76%', hero:'50% 76%'},
  'sjtu-xuhui': {heroFile:'sjtu-xuhui-hero-panorama.png', panorama:true, alt:'上海交通大学徐汇校区红色老校门与两侧石狮', card:'50% 48%', hero:'50% 76%'},
  'shanghai-museum': {heroFile:'shanghai-museum-edges.png', panorama:true, alt:'上海博物馆人民广场馆正面、入口和台阶', card:'50% 56%', hero:'50% 76%'},
  'museum-of-art-pudong': {heroFile:'museum-of-art-pudong-hero-forecourt.png', panorama:true, alt:'浦东美术馆白色外墙与入口石阶', card:'50% 39%'}
};

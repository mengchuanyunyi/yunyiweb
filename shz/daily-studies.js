/* The listed stops drive the flip order. Supplemental records retain their map and archive access. */
const dailyStudies={
  HZ:[
    {id:'day-01',date:'10.12',stops:['xixi-market','xixi-food-market','liuxia-old-street']},
    {id:'day-02',date:'10.13',stops:['intangible-heritage-museum','bac-art-community','caa-xiangshan'],supplemental:['zhejiang-museum'],
      photoOrder:['intangible-heritage-museum','zhejiang-museum','bac-art-community','caa-xiangshan']},
    {id:'day-03',date:'10.14',area:'良渚文化村',stops:['liangzhu-culture-village','yuniaoji','big-roof','natural-design']},
    {id:'day-04',date:'10.15',area:'莫干山路',stops:['mediastorm']}
  ],
  SH:[
    {id:'day-05',date:'10.16',area:'临港大道',stops:['astronomy-museum']},
    {id:'day-06',date:'10.17',stops:['fosun-foundation','suhewan']},
    {id:'day-07',date:'10.18',area:'西岸滨江',stops:['west-bund-dream-center','xuhui-waterfront','west-bund-media-port','west-bund-ai-tower']},
    {id:'day-08',date:'10.19',stops:['columbia-circle','dayu-community','xinhua-community','sjtu-xuhui']},
    {id:'day-09',date:'10.20',stops:['shanghai-museum','museum-of-art-pudong']}
  ]
};

const dailyStopNames={
  'intangible-heritage-museum':'之江博物馆非遗馆',
  'bac-art-community':'BAC艺术社区',
  'big-roof':'大屋顶',
  'natural-design':'自然造物',
  mediastorm:'影视飓风',
  'fosun-foundation':'复星艺术中心（亚太设计周）',
  suhewan:'苏州河',
  'xuhui-waterfront':'徐汇滨江',
  'sjtu-xuhui':'上海交通大学徐汇校区',
  'shanghai-museum':'上海博物馆人民广场馆'
};

const dailyStopSources={'asia-design-week':'fosun-foundation'};
const dayLabel=day=>'DAY '+day.id.slice(4);
const dailyDayFor=(city,slug)=>{
  const stop=dailyStopSources[slug]||slug;
  return dailyStudies[city]?.find(day=>day.stops.includes(stop)||day.supplemental?.includes(stop));
};
function dailyFace(city,slug){
  const stop=dailyStopSources[slug]||slug;
  const index=fieldStudyMap[city].findIndex(record=>record.slug===stop);
  const record=fieldStudyMap[city][index];
  return {slug:stop,index,record:{
    ...record,slug:stop,
    name:stop==='fosun-foundation'?dailyStopNames[stop]:record.name
  }};
}

function dailyAreaLabel(city,day){
  const districts=[...new Set([...day.stops,...(day.supplemental||[])]
    .map(slug=>dailyFace(city,slug).record.district).filter(Boolean))];
  return districts.length===1&&day.area
    ?districts[0]+' · '+day.area
    :districts.join('-');
}

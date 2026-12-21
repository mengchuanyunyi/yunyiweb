/* L02.2 — shared place archive, text archive and research layouts. */
const textArchiveCategories=['招牌文字','导视信息','包装文字','宣传语','票务信息','平台评论','其他现场文字'];
function researchElement(tag,text,className){
  const node=document.createElement(tag);
  if(text)node.textContent=text;
  if(className)node.className=className;
  return node;
}

function paintPhotoStack(stack,photos,index,{lazy=false}={}){
  stack.replaceChildren();
  if(photos.length>1)stack.dataset.cursorAction='photo';
  else delete stack.dataset.cursorAction;
  const isDailyStack=stack.classList.contains('daily-photo-stack');
  if(isDailyStack){
    stack.style.removeProperty('--front-photo-ratio');
    const rearCount=Math.max(0,photos.length-3);
    stack.style.setProperty('--rear-depth',Math.min(28,rearCount*2)+'px');
    if(rearCount){
      const edges=researchElement('div',null,'photo-rear-edges');
      edges.setAttribute('aria-hidden','true');
      for(let i=0;i<rearCount;i++)edges.append(document.createElement('span'));
      stack.append(edges);
    }
  }
  for(let layer=Math.min(2,photos.length-1);layer>=0;layer--){
    const photoIndex=(index+layer)%photos.length;
    const photo=photos[photoIndex];
    const card=researchElement('div',null,'stackcard');
    card.style.transform='rotate('+[-2,3,-3,2][photoIndex%4]+'deg)';
    const img=document.createElement('img');
    if(lazy)img.loading='lazy';
    const sizePhoto=()=>{
      if(!img.naturalWidth||!img.naturalHeight)return;
      const ratio=img.naturalWidth/img.naturalHeight;
      img.style.setProperty('--photo-ratio',ratio);
      img.setAttribute('data-photo-sized','');
      if(isDailyStack&&!layer&&card.parentElement===stack)stack.style.setProperty('--front-photo-ratio',ratio);
    };
    img.addEventListener('load',sizePhoto,{once:true});
    img.src=photo.url;
    img.alt=layer?'':photo.alt||photo.caption||'考察照片';
    if(layer)card.setAttribute('aria-hidden','true');
    card.append(img);
    stack.append(card);
    if(img.complete)sizePhoto();
  }
  if(!photos.length)stack.append(researchElement('div','照片档案 / 待上传','stackcard'));
}

async function turnPhotoStack(stack,photos,next,direction,{reduced,lazy=false,current=()=>stack.isConnected}){
  const foreground=stack.lastElementChild;
  if(reduced||!foreground?.animate)return current();
  const distance=Math.round(stack.clientWidth*.82)*-direction;
  const angle=foreground.style.transform;
  const arc='translateX('+distance+'px) '+angle+' rotate('+(-direction*12)+'deg)';
  const originalSource=foreground.firstElementChild.src;
  stack.setAttribute('data-photo-turn','');
  try{
    const lift=foreground.animate([
      {transform:angle},
      {transform:arc}
    ],{duration:160,easing:'cubic-bezier(.4,0,.75,.65)',fill:'forwards'});
    await lift.finished.catch(()=>{});
    lift.cancel();
    if(!current()||foreground.parentElement!==stack)return false;

    // Reinsert the outgoing card behind the visible cards once it clears the stack.
    paintPhotoStack(stack,photos,next,{lazy});
    const duplicate=[...stack.children].find(card=>card.firstElementChild?.src===originalSource);
    if(duplicate)duplicate.style.visibility='hidden';
    foreground.setAttribute('aria-hidden','true');
    foreground.dataset.photoRear='';
    stack.prepend(foreground);
    const tuck=foreground.animate([
      {transform:arc},
      {transform:angle}
    ],{duration:210,easing:'cubic-bezier(.2,.6,.26,1)',fill:'forwards'});
    await tuck.finished.catch(()=>{});
    tuck.cancel();
    foreground.remove();
    if(duplicate)duplicate.style.removeProperty('visibility');
    return current();
  }finally{
    stack.removeAttribute('data-photo-turn');
  }
}

function researchTable(headers,rows){
  const wrapper=researchElement('div',null,'research-table-wrap');
  wrapper.tabIndex=0;
  wrapper.setAttribute('role','region');
  wrapper.setAttribute('aria-label',headers.join('、'));
  const table=researchElement('table',null,'research-table');
  const header=table.createTHead().insertRow();
  for(const text of headers){
    const cell=researchElement('th',text);
    cell.scope='col';
    header.append(cell);
  }
  const body=table.createTBody();
  for(const row of rows){
    const line=body.insertRow();
    for(let i=0;i<headers.length;i++)line.insertCell().textContent=row[i]??'';
  }
  wrapper.append(table);
  return wrapper;
}

function renderResearchTask(task){
  const section=researchElement('section',null,'research-task');
  section.dataset.layout=task.layout;
  section.append(researchElement('div',researchLayouts[task.layout],'research-task-label'),researchElement('h3',task.title));
  if(task.layout==='T04'){
    section.append(researchTable(task.fields,task.rows??[]));
  }else{
    const list=researchElement(task.layout==='T07'?'ol':'ul',null,'research-fields');
    list.dataset.layout=task.layout;
    if(task.layout==='T01')list.style.setProperty('--research-row-span',Math.max(1,task.fields.length-1));
    for(const [index,field] of task.fields.entries()){
      const item=researchElement('li');
      item.append(researchElement('span',field,'research-field-name'));
      if(task.values?.[index])item.append(researchElement('p',task.values[index]));
      list.append(item);
    }
    section.append(list);
  }
  if(task.layout==='T06'&&task.relations?.length){
    section.append(researchTable(['主体','关系','关联对象'],task.relations));
  }
  if(task.layout==='T07'&&task.rows?.length){
    section.append(researchTable(['阶段或角色',...task.fields],task.rows));
  }
  const provenance=researchProvenance.includes(task.provenance)?task.provenance:'';
  if(provenance||task.source){
    section.append(researchElement('p',[provenance,task.source].filter(Boolean).join(' · '),'research-caption'));
  }else if(!task.rows?.length&&!task.relations?.length&&!task.values?.some(Boolean)){
    section.append(researchElement('p','研究材料待补充。','research-caption'));
  }
  return section;
}

class PlaceResearch {
  constructor(root){
    this.root=root;
    this.form=root.querySelector('#fieldTextForm');
    this.records=root.querySelector('#fieldTextRecords');
    this.photoOptions=this.form.elements.photo;
    this.notice=root.querySelector('#fieldTextStatus');
    this.entries=new Map();
    for(const category of textArchiveCategories)this.form.elements.category.add(new Option(category,category));
    this.form.addEventListener('submit',event=>{
      event.preventDefault();
      this.addText();
    });
  }

  savedEntries(key){
    if(!this.entries.has(key)){
      let saved=[];
      try{saved=JSON.parse(localStorage.getItem(key)||'[]')}
      catch{/* With storage disabled, the current session still works. */}
      this.entries.set(key,Array.isArray(saved)?saved.filter(entry=>entry&&typeof entry.text==='string'):[]);
    }
    return this.entries.get(key);
  }

  setDay(day,records,photos){
    const key='shz:daily-field-text:2026-'+day.date.replace('.','-');
    if(this.key!==key){
      this.form.reset();
      this.notice.textContent='';
      this.root.querySelector('#fieldTextArchive').open=false;
    }
    this.key=key;
    this.placeKeys=records.map(record=>'shz:field-text:'+record.slug);
    this.root.querySelector('#researchObjective').textContent=dailyResearchObjectives[day.id];
    const configs=records.map(record=>placeResearchData[record.slug]).filter(Boolean);
    const observation=[...new Set(configs.map(config=>config.observation).filter(Boolean))];
    const insight=[...new Set(configs.map(config=>config.insight).filter(Boolean))];
    const notes=dailyResearchNotes[day.id];
    this.root.querySelector('#researchObservation').textContent=observation.join('\n')||notes?.observation||'当日考察观察待补充。';
    this.root.querySelector('#researchInsight').textContent=insight.join('\n')||notes?.insight||'当日设计思考待补充。';
    this.setPhotoOptions(photos);
    this.renderText();
    this.renderTasks(day,configs);
  }

  setPhotoOptions(photos){
    const selected=this.photoOptions.value;
    this.photoOptions.replaceChildren(new Option('暂不关联照片',''));
    for(const {photo,place,slug} of photos){
      const label=place+' · '+(photo.name||photo.caption||'参考照片');
      this.photoOptions.add(new Option(label,slug+':'+photo.id));
    }
    if([...this.photoOptions.options].some(option=>option.value===selected))this.photoOptions.value=selected;
  }

  addText(){
    if(!this.key)return;
    const fields=new FormData(this.form);
    const get=name=>String(fields.get(name)||'').trim();
    const text=get('text'),source=get('source'),category=get('category');
    if(!text||!source||!textArchiveCategories.includes(category)){
      this.notice.textContent='请填写文字内容、类别和来源。';
      return;
    }
    const list=this.savedEntries(this.key);
    const photo=this.photoOptions.selectedOptions[0];
    list.push({text,source,category,photo:photo?.value?photo.textContent:'',note:get('note')});
    let persisted=true;
    try{localStorage.setItem(this.key,JSON.stringify(list))}
    catch{persisted=false}
    this.renderText();
    this.form.reset();
    this.notice.textContent=persisted?'已保存到当天的文字档案。':'已添加。此浏览器仅在本次打开期间保留记录。';
  }

  renderText(){
    const entries=[...this.placeKeys.flatMap(key=>this.savedEntries(key)),...this.savedEntries(this.key)];
    const rows=entries.map((e,i)=>[String(i+1).padStart(2,'0'),e.text,e.category,e.source,e.photo||'—',e.note||'—']);
    this.records.replaceChildren(rows.length
      ?researchTable(['编号','文字内容','类别','来源','对应照片','备注'],rows)
      :researchElement('p','暂无当日现场文字记录。','research-caption'));
  }

  renderTasks(day,configs){
    const tasks=configs.flatMap(config=>config.tasks||[]);
    if(day.id==='day-01'){
      const repeated=tasks.filter(task=>task.fields===visualCodingFields&&!task.rows?.length&&!task.values?.some(Boolean));
      if(repeated.length>1){
        tasks.splice(0,tasks.length,researchTask('T01','集市与古街六维视觉编码',visualCodingFields),...tasks.filter(task=>!repeated.includes(task)));
      }
    }
    const shared=[...new Set(configs.flatMap(config=>config.shared||[]))].map(id=>sharedResearch[id]).filter(Boolean);
    const items=[...tasks,...shared];
    this.root.querySelector('#specialResearch').hidden=!items.length;
    this.root.querySelector('#specialResearchTasks').replaceChildren(...items.map(renderResearchTask));
  }
}

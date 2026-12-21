/* Daily photographs and notes are independent of the rotating hero and place archive. */
class DailyContent {
  constructor(root,addPhotos){
    this.root=root;
    this.groups=root.querySelector('.daily-photo-groups');
    this.form=root.querySelector('form');
    this.notice=root.querySelector('[role="status"]');
    this.production=root.querySelector('.daily-production-figure');
    this.preview=document.getElementById('productionPreview');
    this.production.querySelector('button').addEventListener('click',()=>{
      const image=this.production.querySelector('img');
      const enlarged=this.preview.querySelector('img');
      enlarged.src=image.src;
      enlarged.alt=image.alt;
      this.preview.querySelector('h2').textContent=image.alt;
      const keyboard=document.activeElement===this.production.querySelector('button')&&this.production.querySelector('button').matches(':focus-visible');
      this.preview.showModal();
      if(keyboard)this.preview.querySelector('.production-preview-close').focus({preventScroll:true});
      adaptiveCursor?.setLayer(this.preview);
    });
    this.preview.addEventListener('close',()=>{
      if(!this.preview.open)adaptiveCursor?.setLayer();
    });
    this.preview.addEventListener('click',event=>{
      if(event.target===this.preview)this.preview.close();
    });
    if(!CSS.supports('field-sizing','content')){
      const fit=()=>{
        if(!this.form.getBoundingClientRect().width)return;
        for(const field of this.form.querySelectorAll('textarea')){
          field.style.height='auto';
          field.style.height=(field.scrollHeight+2)+'px';
        }
      };
      this.fitWork=fit;
      this.form.addEventListener('input',fit);
      window.addEventListener('resize',fit);
      document.fonts?.ready.then(fit);
    }
    this.notes=new Map();
    this.photoIndices=new Map();
    this.addPhotos=addPhotos;
    this.form.addEventListener('submit',event=>{
      event.preventDefault();
      if(!this.key)return;
      const values=Object.fromEntries(new FormData(this.form));
      this.notes.set(this.key,values);
      try{
        localStorage.setItem(this.key,JSON.stringify(values));
        this.notice.textContent='已保存到此浏览器。';
      }catch{
        this.notice.textContent='本次打开期间会保留这些内容。';
      }
    });
  }

  open(city,day,photosFor){
    this.root.hidden=false;
    const key='shz:daily-work:revised:'+city+':'+day.id;
    if(this.key!==key){
      this.key=key;
      let notes=this.notes.get(key);
      if(!notes){
        try{notes=JSON.parse(localStorage.getItem(key)||'{}')||{}}
        catch{notes={}}
      }
      const defaults=dailyResearchNotes[day.id]||{};
      for(const field of this.form.querySelectorAll('textarea')){
        const saved=notes[field.name];
        field.value=typeof saved==='string'&&saved.trim()?saved:defaults[field.name]||'';
      }
      this.notice.textContent='';
      this.fitWork?.();
      const figureTitle=dailyProductionTitles[day.id];
      this.production.hidden=!figureTitle;
      if(figureTitle){
        this.production.querySelector('img').src='assets/research/'+day.id+'.svg';
        this.production.querySelector('img').alt=figureTitle;
        this.production.querySelector('button').setAttribute('aria-label','放大查看'+figureTitle);
        this.production.querySelector('figcaption').textContent=figureTitle+' · 考察后整理';
      }
    }
    this.root.querySelector('time').dateTime='2026-'+day.date.replace('.','-');
    this.root.querySelector('time').textContent=dayLabel(day)+' / 2026.'+day.date;
    const sources=new Map();
    for(const slug of day.photoOrder||[...day.stops,...(day.supplemental||[])]){
      const face=dailyFace(city,slug);
      const title=dailyStopNames[slug]||face.record.name;
      if(sources.has(face.index))sources.get(face.index).title+=' · '+title;
      else sources.set(face.index,{...face,title});
    }
    this.stops=[...sources.values()];
    this.renderPhotos(photosFor);
  }

  renderPhotos(photosFor){
    this.photos=[];
    this.groups.replaceChildren(...this.stops.map(stop=>{
      const photos=photosFor(stop.index);
      this.photos.push(...photos.map(photo=>({photo,place:stop.title,slug:stop.slug})));
      return this.makePhotoGroup(stop,photos);
    }));
    this.root.querySelector('#dailyPhotoTotal').textContent=this.photos.length+' 张照片';
  }

  makePhotoGroup(stop,photos){
    const group=researchElement('section',null,'daily-photo-group');
    const title=researchElement('h3',stop.title);
    const stack=researchElement('div',null,'daily-photo-stack');
    const controls=researchElement('div',null,'photonav daily-photo-controls');
    const previous=researchElement('button','←');
    const next=researchElement('button','→');
    previous.type=next.type='button';
    previous.setAttribute('aria-label',stop.title+'的上一张照片');
    next.setAttribute('aria-label',stop.title+'的下一张照片');
    const count=researchElement('span');
    count.setAttribute('aria-live','polite');
    controls.append(previous,count,next);
    controls.hidden=photos.length<2;
    const credit=researchElement('p',null,'research-caption daily-photo-credit');
    const upload=researchElement('label','＋ 添加照片','photoUpload daily-photo-upload');
    const input=document.createElement('input');
    input.type='file';
    input.accept='image/*';
    input.multiple=true;
    input.setAttribute('aria-label','添加'+stop.title+'的照片');
    input.addEventListener('change',()=>this.addPhotos(stop.index,input.files));
    upload.append(input);
    group.append(title,stack,controls,credit,upload);
    if(photos.length>3){
      const contactSheet=researchElement('details',null,'daily-photo-sheet');
      const summary=researchElement('summary','查看全部 '+photos.length+' 张照片');
      const grid=researchElement('div',null,'daily-photo-sheet-grid');
      contactSheet.append(summary,grid);
      contactSheet.addEventListener('toggle',()=>{
        if(!contactSheet.open||grid.childElementCount)return;
        for(const [index,photo] of photos.entries()){
          const img=document.createElement('img');
          img.loading='lazy';
          img.alt=photo.alt||photo.caption||stop.title+'照片 '+(index+1);
          img.src=photo.url;
          grid.append(img);
        }
      });
      group.insertBefore(contactSheet,upload);
    }

    const key=this.key+':'+stop.index;
    let index=(this.photoIndices.get(key)||0)%Math.max(1,photos.length);
    const draw=()=>{
      paintPhotoStack(stack,photos,index,{lazy:true});
      const photo=photos[index];
      count.textContent=(index+1)+' / '+photos.length;
      credit.textContent=photo?.source||(photo?.credit?'参考照片 · '+photo.credit:photo?.name?'用户添加 · '+photo.name:photo?'现有参考照片':'本组照片待补充。');
    };
    if(photos.length>1){
      stack.tabIndex=0;
      stack.setAttribute('aria-label',stop.title+'照片，点左侧看上一张，点右侧看下一张，也可滑动或用方向键翻阅');
      let busy=false,start=null;
      const turn=async direction=>{
        if(busy)return;
        busy=true;
        const target=(index+direction+photos.length)%photos.length;
        if(await turnPhotoStack(stack,photos,target,direction,{reduced:reduced.matches,lazy:true})){
          index=target;
          this.photoIndices.set(key,index);
          draw();
        }
        busy=false;
      };
      previous.onclick=()=>turn(-1);
      next.onclick=()=>turn(1);
      stack.onkeydown=event=>{
        if(!['ArrowLeft','ArrowRight','Enter',' '].includes(event.key))return;
        event.preventDefault();
        turn(event.key==='ArrowLeft'?-1:1);
      };
      stack.onpointerdown=event=>{
        if(event.button!==0)return;
        start=event.clientX;
        stack.setPointerCapture(event.pointerId);
        adaptiveCursor?.beginDrag(event,'photo');
      };
      stack.onpointercancel=stack.onlostpointercapture=()=>{start=null};
      stack.onpointerup=event=>{
        if(start===null)return;
        const distance=event.clientX-start;
        start=null;
        if(Math.abs(distance)>25){
          turn(distance>0?-1:1);
          return;
        }
        const {left,width}=stack.getBoundingClientRect();
        turn(event.clientX<left+width/2?-1:1);
      };
    }
    draw();
    return group;
  }
}

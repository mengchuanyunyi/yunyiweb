/* L03.2 / DailyTrivisionHero */
const dailyTrivisionTiming={strips:24,holdMs:4500,turnMs:800,stripDelayMs:10};

class DailyTrivisionHero {
  constructor({hero,stage,buttons,reduced,prepare,show,preload}){
    Object.assign(this,{hero,stage,buttons,reduced,prepare,show,preload});
    this.scene=stage.querySelector('.trivision-scene');
    this.generation=0;
    this.visible=false;
    this.intersection=new IntersectionObserver(([entry])=>{
      this.visible=entry.isIntersecting;
      this.updateClock();
    });
    this.intersection.observe(hero);
    new ResizeObserver(()=>this.resizeTurn()).observe(hero);
    document.addEventListener('visibilitychange',()=>this.updateClock());
    reduced.addEventListener('change',()=>{
      if(this.turn&&reduced.matches)this.finishTurn();
      this.updateClock();
    });
    buttons.prev.addEventListener('click',()=>this.advance(-1));
    buttons.next.addEventListener('click',()=>this.advance(1));
  }

  open(faces,start=0){
    this.close();
    this.faces=faces;
    this.current=start;
    this.buttons.group.hidden=faces.length<2;
    this.updateCounter();
    this.preloadNearby();
    this.updateClock();
  }

  close(){
    this.generation++;
    clearTimeout(this.timer);
    cancelAnimationFrame(this.frame);
    this.timer=this.frame=0;
    this.turn=null;
    this.pending=0;
    this.faces=null;
    this.clearStage();
    this.buttons.group.hidden=true;
  }

  get paused(){return this.hero.hasAttribute('data-paused')}

  updateClock(){
    clearTimeout(this.timer);
    this.timer=0;
    if(!this.faces||this.faces.length<2||this.turn||this.pending||this.paused||
      !this.visible||document.hidden||this.reduced.matches)return;
    this.timer=setTimeout(()=>this.advance(1,{automatic:true}),dailyTrivisionTiming.holdMs);
  }

  preloadNearby(){
    if(!this.faces)return;
    this.preload(this.faces[this.current]);
    if(this.faces.length>1)this.preload(this.faces[(this.current+1)%this.faces.length]);
  }

  updateCounter(){
    if(!this.faces)return;
    const pad=n=>String(n).padStart(2,'0');
    this.buttons.counter.textContent=pad(this.current+1)+' / '+pad(this.faces.length);
    this.buttons.counter.setAttribute('aria-label',this.faces[this.current].record.name+'，'+(this.current+1)+' / '+this.faces.length);
  }

  async advance(direction,{automatic=false}={}){
    if(!this.faces||this.faces.length<2||this.turn||this.pending)return;
    clearTimeout(this.timer);
    const generation=this.generation;
    const target=(this.current+direction+this.faces.length)%this.faces.length;
    this.pending=1;
    await this.preload(this.faces[target]);
    if(generation!==this.generation)return;
    this.pending=0;
    if(automatic&&(this.paused||!this.visible||document.hidden||this.reduced.matches)){
      this.updateClock();
      return;
    }
    if(this.reduced.matches||!this.visible||document.hidden){
      this.current=target;
      this.show(this.faces[target]);
      this.updateCounter();
      this.preloadNearby();
      this.updateClock();
      return;
    }
    this.startTurn(target,direction);
  }

  rows(sheet){
    return [...sheet.querySelectorAll('.place-marquee-track')].map(track=>{
      const copy=track.firstElementChild;
      const css=getComputedStyle(track);
      const width=copy.getBoundingClientRect().width;
      const speed=parseFloat(css.fontSize)*.28;
      track.style.setProperty('--marquee-duration',width/speed+'s');
      return {width,duration:width/speed*1000,delay:parseFloat(getComputedStyle(track).animationDelay)*1000,
        reverse:css.animationDirection==='reverse',time:track.getAnimations()[0]?.currentTime||0};
    });
  }

  startTurn(target,direction){
    const {width,height}=this.frameSize();
    if(!width||!height){this.updateClock();return}
    this.width=width;
    this.height=height;
    const outRows=this.rows(this.hero);
    this.turn={target,direction,outRows,inRows:[],started:null,elapsed:0,marqueeElapsed:0,drawnAt:0};
    this.scene.dataset.direction=direction>0?'next':'previous';
    this.preparePrisms();
    this.stage.hidden=false;
    this.hero.setAttribute('data-flipping','');
    this.draw(0);
    this.frame=requestAnimationFrame(time=>this.tick(time));
  }

  frameSize(){
    const css=getComputedStyle(this.hero);
    return {width:parseFloat(css.width)||0,height:parseFloat(css.height)||0};
  }

  resizeTurn(){
    if(!this.turn)return;
    const {width,height}=this.frameSize();
    if(!width||!height){this.finishTurn();return}
    if(Math.abs(width-this.width)<.5&&Math.abs(height-this.height)<.5)return;
    this.width=width;
    this.height=height;
    const before=this.turn.outRows;
    this.turn.outRows=this.rows(this.hero).map((row,index)=>{
      const previous=before[index];
      if(previous?.duration)row.time=previous.time/previous.duration*row.duration;
      return row;
    });
    this.preparePrisms();
    this.draw(this.turn.elapsed);
  }

  preparePrisms(){
    const {width,height,turn}=this;
    const outgoing=this.prepare(this.faces[this.current],width,height,this.hero);
    const incoming=this.prepare(this.faces[turn.target],width,height);
    turn.inRows=this.rows(incoming);
    for(const [index,row] of turn.inRows.entries()){
      row.time=0;
      row.delay=row.duration*[0,-.36,-.23,-.52][index];
      row.reverse=index%2===1;
    }
    this.buildPrisms(outgoing,incoming);
    outgoing.remove();
    incoming.remove();
  }

  buildPrisms(outgoing,incoming){
    const faces=this.faces.length;
    const angle=360/faces;
    const fragment=document.createDocumentFragment();
    for(let i=0;i<dailyTrivisionTiming.strips;i++){
      const strip=document.createElement('div');
      strip.className='trivision-prism';
      strip.dataset.strip=i;
      for(let f=0;f<faces;f++){
        const face=document.createElement('div');
        face.className='trivision-face';
        face.style.setProperty('--trivision-face-angle',(-f*angle)+'deg');
        if(f===0||f===(this.turn.direction>0?1:faces-1)){
          const name=f===0?'out':'in';
          const sheet=(f===0?outgoing:incoming).cloneNode(true);
          sheet.classList.remove('trivision-probe');
          sheet.dataset.face=name;
          face.dataset.face=name;
          face.append(sheet);
        }
        strip.append(face);
      }
      fragment.append(strip);
    }
    this.scene.replaceChildren(fragment);
    this.setDimensions();
  }

  setDimensions(){
    const {width,height}=this;
    const slot=width/dailyTrivisionTiming.strips;
    const faces=this.faces.length;
    const depth=faces===2?Math.min(2,slot*.035):slot/(2*Math.tan(Math.PI/faces));
    const style=this.stage.style;
    style.setProperty('--trivision-width',width+'px');
    style.setProperty('--trivision-height',height+'px');
    style.setProperty('--trivision-strip-width',slot+'px');
    style.setProperty('--trivision-depth',depth+'px');
    style.setProperty('--trivision-front-offset',-depth+'px');
    style.setProperty('--trivision-perspective',Math.max(1400,width*2.6)+'px');
    [...this.scene.children].forEach((strip,i)=>{
      strip.style.left=(i*slot)+'px';
      strip.style.setProperty('--trivision-sheet-offset',-i*slot+'px');
    });
  }

  tick(time){
    this.frame=0;
    if(!this.turn)return;
    if(document.hidden||!this.visible){this.finishTurn();return}
    const turn=this.turn;
    turn.started??=time;
    turn.elapsed=time-turn.started;
    const duration=dailyTrivisionTiming.turnMs+(dailyTrivisionTiming.strips-1)*dailyTrivisionTiming.stripDelayMs;
    if(turn.elapsed>=duration){turn.elapsed=duration;this.finishTurn();return}
    this.draw(turn.elapsed);
    this.frame=requestAnimationFrame(next=>this.tick(next));
  }

  draw(elapsed){
    const turn=this.turn;
    const timing=dailyTrivisionTiming;
    if(!this.paused)turn.marqueeElapsed+=elapsed-turn.drawnAt;
    turn.drawnAt=elapsed;
    for(const [name,rows] of [['out',turn.outRows],['in',turn.inRows]]){
      rows.forEach((row,i)=>{
        const time=row.time+turn.marqueeElapsed;
        const phase=row.duration?((time-row.delay)%row.duration+row.duration)%row.duration/row.duration:0;
        this.stage.style.setProperty('--trivision-'+name+'-'+(i+1),-row.width*(row.reverse?1-phase:phase)+'px');
      });
    }
    const progress=Math.min(1,elapsed/timing.turnMs);
    const eased=progress*progress*(3-2*progress);
    const angle=360/this.faces.length;
    const signed=angle*turn.direction;
    if(timing.stripDelayMs){
      [...this.scene.children].forEach((strip,i)=>{
        const step=Math.min(1,Math.max(0,(elapsed-i*timing.stripDelayMs)/timing.turnMs));
        strip.style.setProperty('--trivision-angle',signed*step*step*(3-2*step)+'deg');
      });
    }else this.scene.style.setProperty('--trivision-angle',signed*eased+'deg');
    const light=rotation=>.58+.42*Math.max(0,Math.cos(rotation*Math.PI/180));
    const out=light(angle*eased),incoming=light(angle*(1-eased));
    this.scene.style.setProperty('--trivision-out-light',turn.direction>0?out:incoming);
    this.scene.style.setProperty('--trivision-in-light',turn.direction>0?incoming:out);
  }

  finishTurn(){
    if(!this.turn)return;
    const turn=this.turn;
    if(!this.paused)turn.marqueeElapsed+=turn.elapsed-turn.drawnAt;
    this.turn=null;
    cancelAnimationFrame(this.frame);
    this.frame=0;
    this.current=turn.target;
    this.show(this.faces[this.current],turn.inRows.map(row=>({duration:row.duration,time:row.time+turn.marqueeElapsed})));
    this.clearStage();
    this.updateCounter();
    this.preloadNearby();
    this.updateClock();
  }

  clearStage(){
    this.stage.hidden=true;
    this.hero.removeAttribute('data-flipping');
    this.scene.replaceChildren();
  }
}

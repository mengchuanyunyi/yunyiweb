/* E01.3 / Soft Convex Lens */
class SoftConvexLens {
  static radius=120;
  static strength=.8;
  static spring=.20;
  static damping=.82;
  static follow=.35;
  static frameTime=1000/60;

  constructor(heading,title,reduced){
    this.heading=heading;
    this.title=title;
    this.city=heading.closest('#city');
    this.reduced=reduced;
    this.canvas=document.createElement('canvas');
    this.canvas.className='soft-convex-lens';
    this.canvas.setAttribute('aria-hidden','true');
    this.canvas.hidden=true;
    this.context=this.canvas.getContext('2d',{willReadFrequently:true});
    if(!this.context)return;
    this.source=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
    if(!this.source)return;
    this.heading.append(this.canvas);
    this.reset();
    for(const event of ['pointerenter','pointermove']){
      heading.addEventListener(event,event=>this.move(event));
    }
    for(const event of ['pointerleave','pointercancel']){
      heading.addEventListener(event,()=>{
        this.pointer=null;
        this.leave();
      });
    }
    new ResizeObserver(()=>this.invalidate()).observe(heading);
    document.fonts?.addEventListener('loadingdone',()=>this.invalidate());
    window.addEventListener('resize',()=>this.invalidate());
    window.addEventListener('scroll',()=>this.recheckHit(),{capture:true,passive:true});
    for(const event of ['blur','pagehide','hashchange'])window.addEventListener(event,()=>this.reset());
    document.addEventListener('visibilitychange',()=>{if(document.hidden)this.reset()});
    reduced.addEventListener('change',()=>this.reset());
  }

  move(event){
    if(event.pointerType!=='mouse'||this.reduced.matches)return;
    this.pointer={x:event.clientX,y:event.clientY};
    this.recheckHit();
  }

  recheckHit(){
    if(!this.pointer)return;
    const {x,y}=this.pointer;
    if(!this.heading.contains(document.elementFromPoint(x,y))){this.leave();return}
    const {left,top}=this.heading.getBoundingClientRect();
    const nextX=x-left,nextY=y-top;
    if(!this.texture&&!this.captureTitle())return;
    const region=this.city.dataset.city==='SH'
      ?this.texture.bounds.findIndex(box=>nextX>=box.left&&nextX<=box.right&&nextY>=box.top&&nextY<=box.bottom)
      :0;
    if(region<0){this.leave();return}
    if(this.region!==null&&this.region!==region)this.clearMotion();
    if(this.active&&nextX===this.targetX&&nextY===this.targetY)return;
    this.region=region;
    this.targetX=nextX;
    this.targetY=nextY;
    if(!this.active&&this.amplitude===0){
      this.x=this.targetX;
      this.y=this.targetY;
    }
    this.active=true;
    this.requestFrame();
  }

  leave(){
    if(!this.active)return;
    this.active=false;
    this.requestFrame();
  }

  invalidate(){
    this.texture=null;
    if(this.pointer)this.recheckHit();
    if(this.active)this.requestFrame();
  }

  reset(){
    this.pointer=null;
    this.texture=null;
    this.clearMotion();
  }

  clearMotion(){
    if(this.frame)cancelAnimationFrame(this.frame);
    this.frame=0;
    this.lastTime=null;
    this.elapsed=0;
    this.amplitude=0;
    this.velocity=0;
    this.active=false;
    this.region=null;
    this.heading.removeAttribute('data-soft-convex');
    this.canvas.hidden=true;
  }

  requestFrame(){
    if(!this.frame)this.frame=requestAnimationFrame(time=>this.tick(time));
  }

  tick(time){
    this.frame=0;
    if(this.reduced.matches||!this.heading.getClientRects().length){this.reset();return}
    const {frameTime,spring,damping,follow}=SoftConvexLens;
    this.elapsed+=this.lastTime===null?frameTime:Math.min(time-this.lastTime,4*frameTime);
    this.lastTime=time;
    const goal=this.active?1:0;
    while(this.elapsed>=frameTime-.01){
      this.velocity=(this.velocity+(goal-this.amplitude)*spring)*damping;
      this.amplitude+=this.velocity;
      this.x+=(this.targetX-this.x)*follow;
      this.y+=(this.targetY-this.y)*follow;
      this.elapsed-=frameTime;
    }

    const strengthSettled=Math.abs(goal-this.amplitude)<.002&&Math.abs(this.velocity)<.001;
    const positionSettled=Math.hypot(this.targetX-this.x,this.targetY-this.y)<.15;
    if(strengthSettled){this.amplitude=goal;this.velocity=0}
    if(positionSettled){this.x=this.targetX;this.y=this.targetY}
    if(!this.active&&strengthSettled){this.clearMotion();return}
    if(!this.texture&&!this.captureTitle()){this.reset();return}
    this.render();
    if(strengthSettled&&positionSettled){
      this.lastTime=null;
      this.elapsed=0;
    }else this.requestFrame();
  }

  captureTitle(){
    const {radius}=SoftConvexLens;
    const dpr=Math.min(window.devicePixelRatio||1,2);
    const size=Math.round(2*radius*dpr);
    const scale=size/(2*radius);
    const heading=this.heading.getBoundingClientRect();
    const ctx=this.source;
    ctx.canvas.width=Math.ceil((heading.width+2*radius)*scale);
    ctx.canvas.height=Math.ceil((heading.height+2*radius)*scale);
    ctx.scale(scale,scale);
    ctx.fontKerning='normal';

    const bounds=[];
    for(const span of this.title.children){
      const range=document.createRange();
      range.selectNodeContents(span);
      const text=range.getBoundingClientRect();
      const css=getComputedStyle(span);
      ctx.font=[css.fontStyle,css.fontWeight,css.fontSize,css.fontFamily].join(' ');
      const baseline=text.top-heading.top+radius+ctx.measureText(span.textContent).fontBoundingBoxAscent;
      const spacing=css.letterSpacing==='normal'?'0px':css.letterSpacing;
      const x=text.left-heading.left+radius;
      const stroke=parseFloat(css.webkitTextStrokeWidth)||0;
      if(stroke)ctx.lineWidth=stroke;
      if('letterSpacing' in ctx){
        ctx.letterSpacing=spacing;
        ctx.fillText(span.textContent,x,baseline);
        if(stroke)ctx.strokeText(span.textContent,x,baseline);
      }else this.drawSpacedText(ctx,span.textContent,x,baseline,parseFloat(spacing),stroke);
      // One region per script. The final period is drawn but is not an exit edge.
      const word=span.textContent.replace(/\.$/,'');
      const ink=ctx.measureText(word);
      const extraSpacing='letterSpacing' in ctx?0:parseFloat(spacing)*Math.max(0,word.length-1);
      bounds.push({
        left:x-radius-ink.actualBoundingBoxLeft-stroke/2,
        right:x-radius+ink.actualBoundingBoxRight+extraSpacing+stroke/2,
        top:baseline-radius-ink.actualBoundingBoxAscent-stroke/2,
        bottom:baseline-radius+ink.actualBoundingBoxDescent+stroke/2,
      });
    }

    this.canvas.width=this.canvas.height=size;
    const bitmap=ctx.getImageData(0,0,ctx.canvas.width,ctx.canvas.height).data;
    this.texture={alpha:new Uint8Array(bitmap.length/4),width:ctx.canvas.width,height:ctx.canvas.height,scale,size,bounds,
      titleWidth:heading.width,titleHeight:heading.height};
    for(let i=0;i<this.texture.alpha.length;i++)this.texture.alpha[i]=bitmap[i*4+3];
    this.framePixels=this.context.createImageData(size,size);
    this.color=getComputedStyle(this.title).color.match(/[\d.]+/g).map(Number);
    if(this.kernel?.size!==size)this.buildKernel(size,scale);
    return true;
  }

  drawSpacedText(ctx,text,x,baseline,spacing,stroke){
    let prefix='';
    for(const [i,character] of Array.from(text).entries()){
      const end=prefix+character;
      const left=x+ctx.measureText(end).width-ctx.measureText(character).width+i*spacing;
      ctx.fillText(character,left,baseline);
      if(stroke)ctx.strokeText(character,left,baseline);
      prefix=end;
    }
  }

  buildKernel(size,scale){
    const {radius}=SoftConvexLens;
    const displacement=new Float32Array(size*size);
    const feather=new Float32Array(size*size);
    const edge=new Float32Array(size);
    for(let i=0;i<size;i++)edge[i]=(i+.5)/scale-radius;
    for(let row=0;row<size;row++)for(let col=0;col<size;col++){
      const index=row*size+col;
      const distance=Math.hypot(edge[col],edge[row]);
      const q=Math.max(0,1-distance/radius);
      displacement[index]=q*q*(3-2*q)*.95;
      feather[index]=Math.min(1,Math.max(0,(radius-distance)/5));
    }
    this.kernel={size,displacement,feather,edge};
  }

  render(){
    const {radius,strength}=SoftConvexLens;
    const {alpha,width,height,size,scale,titleWidth,titleHeight}=this.texture;
    const {displacement,feather,edge}=this.kernel;
    const pixels=this.framePixels.data;
    const [red,green,blue]=this.color;
    // Ease the spring overshoot into a safe range so the sampling never folds.
    const overshoot=Math.max(0,this.amplitude-1);
    const rebound=Math.max(0,-this.amplitude);
    const amplitude=strength*(Math.max(0,Math.min(1,this.amplitude))+
      .30*overshoot/(.10+overshoot)-.28*rebound/(.15+rebound));
    const registration=this.city.dataset.city==='HZ'?Math.max(0,this.amplitude):0;
    const pressX=(this.x/titleWidth-.5)*9*scale*registration;
    const pressY=(this.y/titleHeight-.5)*5*scale*registration;
    const cx=(this.x+radius)*scale-.5,cy=(this.y+radius)*scale-.5;
    const sample=(x,y)=>{
      const left=Math.floor(x),top=Math.floor(y);
      if(left<0||top<0||left>=width-1||top>=height-1)return 0;
      const tx=x-left,ty=y-top,i=top*width+left;
      return (alpha[i]+(alpha[i+1]-alpha[i])*tx)*(1-ty)+
        (alpha[i+width]+(alpha[i+width+1]-alpha[i+width])*tx)*ty;
    };
    for(let row=0;row<size;row++)for(let col=0;col<size;col++){
      const index=row*size+col;
      const fade=feather[index];
      if(!fade){pixels[index*4+3]=0;continue}
      const dx=edge[col]*scale,dy=edge[row]*scale;
      const warp=1-displacement[index]*amplitude;
      const sourceX=cx+dx*warp,sourceY=cy+dy*warp;
      const intensity=sample(sourceX,sourceY)/255;
      const misprint=registration
        ?sample(sourceX-pressX*displacement[index],sourceY-pressY*displacement[index])/255*(1-intensity)*.88
        :0;
      const x=this.x+edge[col],y=this.y+edge[row];
      // Replace only the local title pixels. Beyond its box, paint displaced ink
      // on transparency so the canvas cannot cover neighbouring page content.
      const coversTitle=x>=0&&x<titleWidth&&y>=0&&y<titleHeight;
      const opacity=intensity+misprint;
      const divisor=coversTitle?1:opacity||1;
      const offset=index*4;
      pixels[offset]=(red*intensity+231*misprint)/divisor;
      pixels[offset+1]=(green*intensity+44*misprint)/divisor;
      pixels[offset+2]=(blue*intensity+129*misprint)/divisor;
      pixels[offset+3]=255*fade*(coversTitle?1:opacity);
    }
    this.context.putImageData(this.framePixels,0,0);
    this.canvas.style.transform='translate('+(this.x-radius)+'px,'+(this.y-radius)+'px)';
    this.canvas.hidden=false;
    this.heading.setAttribute('data-soft-convex','');
  }
}

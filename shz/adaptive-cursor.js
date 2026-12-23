/* C01.5 / Adaptive Dual-color Cursor */
class AdaptiveCursor {
  constructor({colors, theme, city, map, reduced}) {
    if (!Element.prototype.animate || !matchMedia('(any-pointer:fine)').matches) return;
    Object.assign(this,{colors,theme,city,map,reduced});
    this.root=document.documentElement;
    this.textMasks=new WeakMap();
    this.imageMasks=new WeakMap();
    this.node=document.createElement('div');
    this.node.className='adaptive-cursor';
    this.node.hidden=true;
    this.node.setAttribute('aria-hidden','true');
    this.node.innerHTML='<div class="adaptive-cursor-press"><div class="adaptive-cursor-face">'+
      '<svg class="cursor-arrows" viewBox="0 0 24 24"><path d="M4 12h16m-12-4-4 4 4 4m8-8 4 4-4 4"/></svg>'+
      '<svg class="cursor-crosshair" viewBox="0 0 24 24">'+
      '<path class="cursor-map-ticks" d="M12-3v6m0 18v6M-3 12h6m18 0h6"/>'+
      '<path class="cursor-target-ticks" d="M12-5v6m0 22v6M-5 12h6m22 0h6"/>'+
      '<circle class="cursor-map-center" cx="12" cy="12" r="2.2"/>'+
      '<circle class="cursor-range-center" cx="12" cy="12" r="3.2"/>'+
      '<path class="cursor-pin-center" d="m12 8 4 4-4 4-4-4z"/></svg>'+
      '</div></div>';
    this.face=this.node.querySelector('.adaptive-cursor-face');
    document.body.append(this.node);
    if(getComputedStyle(this.node).position!=='fixed'){
      this.node.remove();
      this.node=null;
      return;
    }

    this.root.addEventListener('pointerenter',event=>this.move(event));
    document.addEventListener('pointermove',event=>this.move(event));
    this.root.addEventListener('pointerleave',()=>this.clear());
    document.addEventListener('pointerdown',event=>{
      if(event.pointerType!=='mouse'||event.button!==0)return;
      this.pressed=true;
      this.move(event);
    });
    window.addEventListener('pointerup',event=>{
      if(event.pointerType!=='mouse'||event.button!==0)return;
      this.pressed=this.selecting=false;
      this.endDrag(event.pointerId);
      this.move(event);
    });
    document.addEventListener('pointercancel',event=>{
      if(event.pointerType==='mouse')this.clear();
    });
    document.addEventListener('lostpointercapture',event=>{
      if(event.pointerType!=='mouse'||this.drag?.id!==event.pointerId)return;
      this.pressed=false;
      this.endDrag(event.pointerId);
    });
    document.addEventListener('selectstart',()=>{
      if(!this.pressed||this.drag)return;
      this.selecting=true;
      this.refresh();
    });
    window.addEventListener('blur',()=>this.clear());
    window.addEventListener('pagehide',()=>this.clear());
    window.addEventListener('hashchange',()=>this.refresh());
    window.addEventListener('scroll',()=>this.refresh(),{capture:true,passive:true});
    window.addEventListener('resize',()=>this.refresh());
    this.reduced.addEventListener('change',()=>{
      this.settleColor(this.desiredColor);
      this.refresh();
    });
  }

  beginDrag(event,shape){
    if(!this.node||event.pointerType!=='mouse'||event.button!==0)return;
    this.drag={id:event.pointerId,shape};
    this.move(event);
  }

  endDrag(id){
    if(this.drag&&(id===undefined||this.drag.id===id)){
      this.drag=null;
      this.refresh();
    }
  }

  move(event){
    if(event.pointerType!=='mouse'){this.clear();return}
    this.point={x:event.clientX,y:event.clientY};
    this.refresh();
  }

  setLayer(layer=document.body){
    if(!this.node)return;
    if(this.node.parentNode!==layer)layer.append(this.node);
    this.refresh();
  }

  clear(){
    if(!this.node)return;
    this.point=null;
    this.drag=null;
    this.pressed=this.selecting=false;
    this.hide();
  }

  hide(){
    this.node.hidden=true;
    this.root.classList.remove('adaptive-pointer');
    this.clearMapTarget();
    this.settleColor(null);
  }

  refresh(){
    if(!this.point)return;
    const {x,y}=this.point;
    const target=document.elementFromPoint(x,y);
    if(!target){this.hide();return}
    const city=this.city();
    const shape=this.shapeFor(target);
    if(!this.drag&&(this.selecting||target.closest('.arrival-intro,input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]'))){
      this.hide();
      return;
    }
    const mapLayer=shape==='map'?this.mapLayerAt(x,y):null;
    const bg=shape==='map'?'dark':this.backgroundFor(target,x,y);
    const next=city
      ?(city==='HZ'?this.colors.magenta:this.colors.lime)
      :bg==='magenta'?this.colors.lime:bg==='lime'?this.colors.magenta:this.theme();
    const enteringMap=this.node.hidden||this.node.dataset.shape!=='map';
    this.node.style.transform='translate('+x+'px,'+y+'px)';
    this.node.dataset.shape=shape;
    this.node.toggleAttribute('data-image',bg==='image');
    this.node.toggleAttribute('data-pressed',this.pressed);
    if(shape==='map'){
      if(enteringMap||next!==this.shownColor)this.settleColor(next);
      const pin=target.closest('.map-pin');
      this.setMapTarget(pin?'pin':mapLayer&&mapLayer!=='roads'?'range':'');
    }
    else{
      this.clearMapTarget();
      this.setColor(next);
    }
    this.node.hidden=false;
    this.root.classList.add('adaptive-pointer');
  }

  shapeFor(target){
    if(this.drag)return this.drag.shape;
    if(target.closest('.ticket-preview-card .stub'))return 'ticket';
    if(target.closest('[data-cursor-action="photo"]'))return 'photo';
    if(target.closest('.map-pin'))return 'map';
    if(target.closest('a[href],button:not(:disabled),summary,label,[role="button"]:not([aria-disabled="true"]),[data-cursor-action="interactive"]'))return 'interactive';
    return target.closest('#roadmap .maplibregl-canvas-container')?'map':'default';
  }

  inside(rect,x,y){
    return x>=rect.left&&x<rect.right&&y>=rect.top&&y<rect.bottom;
  }

  tone(rgb){
    if(!rgb||rgb[3]===0)return null;
    const [r,g,b]=rgb;
    if(r>30&&r>g*1.55&&b>g*1.3&&b>r*.32&&b<r*.83)return 'magenta';
    if(g>34&&g>r*1.09&&r>g*.62&&b<g*.41)return 'lime';
    return null;
  }

  cssTone(color){
    const values=color.match(/[\d.]+/g)?.map(Number);
    return values?.length>=3?this.tone(values):null;
  }

  backgroundFor(target,x,y){
    const walletPick=target.closest('.wallet-pick');
    const ticket=target.closest('.ticket-preview-card svg')||walletPick?.parentElement.querySelector('svg');
    if(ticket){
      const panel=target.closest('g[mask],.bridges');
      if(!panel&&!walletPick)return 'dark';
      const transform=(panel||ticket).getScreenCTM();
      if(!transform)return 'dark';
      const point=new DOMPoint(x,y).matrixTransform(transform.inverse());
      const hole=Math.abs(point.x-235)<4.6&&point.y>=30.4&&point.y<=219.6&&
        Math.hypot(point.x-235,point.y-(35+Math.round((point.y-35)/15)*15))<4.6;
      if(walletPick&&!Array.from(ticket.querySelectorAll('g[mask] > path')).some(path=>path.isPointInFill(point)))return 'dark';
      return hole?'dark':ticket.dataset.cursorBg;
    }

    const stack=target.closest('.daily-photo-stack');
    if(stack?.querySelector('img'))return 'image';
    const media=target.closest('.place-media');
    const hero=media?.classList.contains('place-hero');
    if(hero&&this.hitsPhoto(media.querySelector('img:not([hidden])'),x,y))return 'image';

    if(target.matches('#sky103')){
      const rect=target.getBoundingClientRect();
      const ctx=target.getContext('2d');
      const data=ctx.getImageData(Math.floor((x-rect.left)*target.width/rect.width),
        Math.floor((y-rect.top)*target.height/rect.height),1,1).data;
      return this.tone(data)||'dark';
    }

    for(let element=target;element&&element!==this.root;element=element.parentElement){
      const style=getComputedStyle(element);
      if(element.dataset.cursorBg)return element.dataset.cursorBg;
      const bg=this.cssTone(style.backgroundColor);
      if(bg)return bg;
      if(element.matches('img,video')||style.backgroundImage.startsWith('url('))return 'image';
      if(element instanceof SVGGeometryElement){
        const paint=this.cssTone(style.fill)||this.cssTone(style.stroke);
        if(paint)return paint;
      }
      if(element.matches('.flap-half')){
        const span=element.firstElementChild;
        return this.hitsGlyph(span,x,y)?this.cssTone(style.color)||'dark':'dark';
      }
      const ink=this.cssTone(style.color);
      const text=[...element.childNodes].find(node=>node.nodeType===Node.TEXT_NODE&&node.textContent.trim());
      if(ink&&text&&this.hitsGlyph(element,x,y,text))return ink;
    }
    return 'dark';
  }

  mapLayerAt(x,y){
    const map=this.map();
    if(!map?.getLayer('roads'))return null;
    const rect=map.getCanvas().getBoundingClientRect();
    if(!this.inside(rect,x,y))return null;
    const layers=['selection-study','selection-outline','selection-fill','roads'].filter(layer=>map.getLayer(layer));
    const [feature]=map.queryRenderedFeatures([x-rect.left,y-rect.top],{layers});
    return feature?.layer.id;
  }

  hitsPhoto(img,x,y){
    if(!img?.complete||!img.naturalWidth)return false;
    const box=img.getBoundingClientRect();
    const style=getComputedStyle(img);
    const ratio=(style.objectFit==='contain'?Math.min:Math.max)(box.width/img.naturalWidth,box.height/img.naturalHeight);
    const width=img.naturalWidth*ratio,height=img.naturalHeight*ratio;
    const [px,py]=style.objectPosition.split(' ').map(value=>parseFloat(value)/100);
    const u=(x-box.left-(box.width-width)*px)/width,v=(y-box.top-(box.height-height)*py)/height;
    if(u<0||u>=1||v<0||v>=1)return false;
    if(!img.src.endsWith('.png'))return true;
    let mask=this.imageMasks.get(img);
    if(mask?.src!==img.src){
      const surface=document.createElement('canvas');
      surface.width=384;
      surface.height=Math.max(1,Math.round(384*img.naturalHeight/img.naturalWidth));
      const ctx=surface.getContext('2d');
      try{
        ctx.drawImage(img,0,0,surface.width,surface.height);
        mask={src:img.src,width:surface.width,height:surface.height,
          data:ctx.getImageData(0,0,surface.width,surface.height).data};
      }catch{mask={src:img.src}}
      this.imageMasks.set(img,mask);
    }
    return !mask.data||mask.data[(Math.floor(v*mask.height)*mask.width+Math.floor(u*mask.width))*4+3]>125;
  }

  hitsGlyph(element,x,y,textNode){
    if(!element)return false;
    const range=document.createRange();
    if(textNode)range.selectNode(textNode);
    else range.selectNodeContents(element);
    const rects=[...range.getClientRects()];
    const rect=rects.find(box=>this.inside(box,x,y));
    if(!rect)return false;
    if(rects.length!==1)return true;
    const style=getComputedStyle(element);
    const text=textNode?.textContent.trim()||element.textContent.trim();
    const font=[style.fontStyle,style.fontWeight,style.fontSize,style.fontFamily].join(' ');
    const spacing=style.letterSpacing==='normal'?'0px':style.letterSpacing;
    const stroke=parseFloat(style.webkitTextStrokeWidth)||0;
    const key=[text,font,spacing,stroke,Math.ceil(rect.width),Math.ceil(rect.height)].join('|');
    let mask=this.textMasks.get(element);
    if(mask?.key!==key){
      const canvas=document.createElement('canvas');
      canvas.width=Math.max(1,Math.ceil(rect.width)+3);
      canvas.height=Math.max(1,Math.ceil(rect.height)+3);
      const ctx=canvas.getContext('2d');
      ctx.font=font;
      ctx.letterSpacing=spacing;
      const m=ctx.measureText(text);
      const ascent=m.fontBoundingBoxAscent||parseFloat(style.fontSize);
      const descent=m.fontBoundingBoxDescent||0;
      const baseline=(rect.height-ascent-descent)/2+ascent;
      ctx.fillText(text,0,baseline);
      if(stroke){ctx.lineWidth=stroke;ctx.strokeText(text,0,baseline)}
      mask={key,width:canvas.width,data:ctx.getImageData(0,0,canvas.width,canvas.height).data};
      this.textMasks.set(element,mask);
    }
    return mask.data[(Math.floor(y-rect.top)*mask.width+Math.floor(x-rect.left))*4+3]>115;
  }

  settleColor(color){
    this.flip?.cancel();
    this.colorFlip?.cancel();
    this.flip=this.colorFlip=null;
    this.desiredColor=color;
    this.shownColor=color;
    this.face.style.color=color||'';
  }

  clearMapTarget(){
    clearTimeout(this.mapTargetTimer);
    this.pendingMapTarget=null;
    this.node.removeAttribute('data-map-target');
  }

  setMapTarget(target){
    if(target===this.pendingMapTarget)return;
    clearTimeout(this.mapTargetTimer);
    this.pendingMapTarget=null;
    if(target===(this.node.dataset.mapTarget||''))return;
    this.pendingMapTarget=target;
    this.mapTargetTimer=setTimeout(()=>{
      this.pendingMapTarget=null;
      if(target)this.node.dataset.mapTarget=target;
      else this.node.removeAttribute('data-map-target');
    },100);
  }

  setColor(next){
    if(next===this.desiredColor)return;
    const visible=this.flip&&this.flip.currentTime>=90?this.desiredColor:this.shownColor;
    this.settleColor(visible);
    if(!visible||next===visible||this.reduced.matches){this.settleColor(next);return}
    this.desiredColor=next;
    const flat='rotate(-45deg) scaleY(.04) rotate(45deg)';
    const full='rotate(-45deg) scaleY(1) rotate(45deg)';
    const flip=this.face.animate([
      {transform:full,easing:'ease-in-out'},{transform:flat,offset:.5,easing:'ease-in-out'},{transform:full}
    ],{duration:180,iterations:1});
    this.flip=flip;
    this.colorFlip=this.face.animate([{color:visible,easing:'steps(1,end)'},{color:next}],
      {duration:90,fill:'forwards'});
    flip.onfinish=()=>{if(this.flip===flip)this.settleColor(next)};
  }
}

const defaults = {
  collapsedGap: 13,
  expandedGap: 22,
  mainTickLength: 20,
  subTickLength: 5,
  mainLengthIncrease: 32,
  subLengthIncrease: 25,
  baseThickness: 1.3,
  thicknessIncrease: 1.7,
  influenceRadius: 32,
  expandSmoothing: .13,
  magneticSmoothing: .16,
  labelThreshold: .62,
  labelMultiplier: 2.7,
  focusThreshold: .92,
  maxVisibleSubsections: 2,
  leftOffset: 16,
  maskWidth: 220,
  scrollOffset: 24,
};

const lerp = (current, target, factor) => current + (target - current) * factor;
const blendFor = (factor, elapsed) => 1 - (1 - factor) ** (elapsed / 16.67);

const colors = { blue: '#2429B5', paper: '#E9E7DF', orange: '#E87950' };

export class DockRuler {
  constructor({ chapters, backgrounds = [], header, config = {} }) {
    this.config = { ...defaults, ...config };
    this.backgrounds = backgrounds;
    this.header = header;
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)');
    this.reading = null;
    this.pointerY = null;
    this.expand = 0;
    this.keyboard = false;
    this.focused = null;
    this.frame = 0;
    this.measure = true;
    this.tick = this.tick.bind(this);

    this.root = document.createElement('nav');
    this.root.className = 'dock-ruler';
    this.root.setAttribute('aria-label', '章节定位');
    this.root.style.setProperty('--dock-left', this.config.leftOffset + 'px');
    this.mask = document.createElement('canvas');
    this.mask.className = 'dock-ruler-mask';
    this.mask.setAttribute('aria-hidden', 'true');
    this.maskContext = this.mask.getContext('2d');
    this.sensor = document.createElement('div');
    this.sensor.className = 'dock-ruler-sensor';
    this.sensor.setAttribute('aria-hidden', 'true');
    this.canvas = document.createElement('canvas');
    this.canvas.setAttribute('aria-hidden', 'true');
    this.context = this.canvas.getContext('2d');
    this.root.append(this.canvas, this.sensor);

    this.groups = chapters.map(chapter => {
      const group = [];
      group.push(this.createMark(chapter, group, true));
      for (const child of chapter.children || []) group.push(this.createMark(child, group, false));
      return group;
    });
    this.marks = this.groups.flat();
    document.body.append(this.mask, this.root);
    this.bind();
    this.layout();
    this.requestFrame();
  }

  createMark({ target, label }, group, main) {
    const link = document.createElement('a');
    link.href = '#' + encodeURIComponent(target.id);
    link.setAttribute('aria-label', label);
    link.dataset.level = main ? 'chapter' : 'section';
    if (!main) {
      link.style.pointerEvents = 'none';
      link.tabIndex = -1;
    }
    this.root.append(link);
    return { target, label, group, main, link, strength: 0, visibility: main ? 1 : 0, labelOpacity: 0 };
  }

  bind() {
    const { root } = this;
    const followPointer = event => {
      if (event.pointerType === 'touch') {
        if (!this.touch) return;
        if (Math.abs(event.clientY - this.touch.start) > 7) {
          this.touch.dragged = true;
          this.touchFocus = null;
        }
        if (!this.touch.dragged) return;
      } else this.touchFocus = null;
      this.keyboard = false;
      this.pointerY = event.clientY;
      this.requestFrame();
    };
    root.addEventListener('pointerenter', followPointer);
    root.addEventListener('pointermove', followPointer);
    root.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'touch') this.clearPointer();
    });
    root.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'touch') return;
      const mark = this.markFor(event.target);
      const previous = this.touchFocus || (this.pointerY === null ? null : this.nearestTo(this.pointerY - this.canvasTop));
      this.touch = { mark, start: event.clientY, wasOpen: !!mark && previous?.group === mark.group, dragged: false };
      this.touchFocus = mark;
      this.pointerY = event.clientY;
      this.requestFrame();
    });
    root.addEventListener('pointercancel', () => {
      this.touch = null;
      this.clearPointer();
    });
    root.addEventListener('focusin', event => {
      this.focused = this.markFor(event.target);
      this.keyboard = event.target.matches(':focus-visible');
      this.requestFrame();
    });
    root.addEventListener('focusout', event => {
      if (!root.contains(event.relatedTarget)) {
        this.focused = null;
        this.keyboard = false;
      }
      this.requestFrame();
    });
    root.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        this.clearPointer();
        document.activeElement.blur();
        return;
      }
      const direction = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
      if (!direction || !this.focused) return;
      event.preventDefault();
      const index = this.marks.indexOf(this.focused) + direction;
      const mark = this.marks[index];
      if (!mark) return;
      this.keyboard = true;
      // Reveal the destination before focusing it, including when it is outside the visible pair.
      this.focused = mark;
      this.updateMotion(1, 1);
      mark.link.focus({ preventScroll: true });
      this.requestFrame();
    });
    root.addEventListener('click', event => this.activate(event));
    document.addEventListener('pointerdown', event => {
      if (!root.contains(event.target)) {
        this.touch = null;
        this.clearPointer();
      }
    });
    addEventListener('scroll', () => this.refreshBounds(), { passive: true });
    addEventListener('resize', () => {
      this.layout();
      this.refreshBounds();
    });
    addEventListener('pageshow', () => requestAnimationFrame(() => this.restoreHash()));
    addEventListener('popstate', () => this.restoreHash());
    this.reduced.addEventListener('change', () => this.requestFrame());
    new ResizeObserver(() => this.refreshBounds()).observe(document.querySelector('main') || document.body);
    document.fonts?.ready.then(() => {
      this.font = '500 12px ' + getComputedStyle(document.body).fontFamily;
      this.layout();
      this.refreshBounds();
    });
  }

  markFor(element) {
    return this.marks.find(mark => mark.link === element) || null;
  }

  activate(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const touch = event.pointerType === 'touch' || (event.detail > 0 && this.touch) ? this.touch : null;
    this.touch = null;
    // A synthesized tap can land on a different link once the ruler has expanded.
    const mark = touch ? touch.mark : this.markFor(event.target);
    if (touch || mark) event.preventDefault();
    if (touch && (!mark || touch.dragged || (mark.main && !touch.wasOpen))) {
      if (this.root.contains(document.activeElement)) document.activeElement.blur();
      this.focused = null;
      this.keyboard = false;
      this.requestFrame();
      return;
    }
    if (!mark) return;

    const hash = mark.link.getAttribute('href');
    if (location.hash !== hash) history.pushState(null, '', hash);
    if (!mark.target.hasAttribute('tabindex')) mark.target.tabIndex = -1;
    mark.target.focus({ preventScroll: true });
    this.clearPointer();
    this.scrollTo(mark, !this.reduced.matches);
  }

  get offset() {
    const sticky = this.header && ['fixed', 'sticky'].includes(getComputedStyle(this.header).position);
    return this.config.scrollOffset + (sticky ? this.header.getBoundingClientRect().height : 0);
  }

  scrollTo(mark, smooth) {
    window.scrollTo({
      top: scrollY + mark.target.getBoundingClientRect().top - this.offset,
      behavior: smooth ? 'smooth' : 'instant',
    });
    this.refreshBounds();
  }

  restoreHash() {
    const mark = this.marks.find(item => item.link.hash === location.hash);
    if (mark) this.scrollTo(mark, false);
    else this.refreshBounds();
  }

  clearPointer() {
    this.touchFocus = null;
    this.pointerY = null;
    this.requestFrame();
  }

  refreshBounds() {
    this.measure = true;
    this.requestFrame();
  }

  layout() {
    const padding = 18;
    const activeSlots = this.marks.length - 1;
    const expandedGap = Math.min(this.config.expandedGap, (innerHeight - 2 * padding) / Math.max(1, activeSlots));
    const expandedSpan = Math.max(0, activeSlots * expandedGap);
    const collapsedSpan = (this.groups.length - 1) * this.config.collapsedGap;
    this.height = Math.ceil(Math.max(expandedSpan, collapsedSpan) + padding * 2);
    const middle = this.height / 2;
    const start = middle - expandedSpan / 2;
    let index = 0;
    for (const [groupIndex, group] of this.groups.entries()) {
      const mainY = middle - collapsedSpan / 2 + groupIndex * this.config.collapsedGap;
      for (const [childIndex, mark] of group.entries()) {
        mark.collapsedY = mainY + this.config.collapsedGap * childIndex / group.length;
        mark.expandedY = start + index++ * expandedGap;
        mark.y = lerp(mark.collapsedY, mark.expandedY, this.expand);
        mark.length ??= mark.main ? this.config.mainTickLength : this.config.subTickLength;
      }
    }
    this.expandedGap = expandedGap;
    this.context.font = this.font || '500 12px sans-serif';
    const maxLabel = Math.max(...this.marks.map(mark => this.context.measureText(mark.label).width));
    this.width = Math.min(innerWidth - this.config.leftOffset - 16, Math.ceil(maxLabel + this.config.mainTickLength + this.config.mainLengthIncrease + 18));
    this.maskWidth = Math.min(innerWidth, Math.max(this.config.maskWidth, Math.ceil((this.width + this.config.leftOffset) / .72)));
    this.dpr = Math.min(devicePixelRatio || 1, 3);
    this.root.style.height = this.height + 'px';
    this.resizeCanvas(this.canvas, this.context, this.width, this.height);
    this.resizeCanvas(this.mask, this.maskContext, this.maskWidth, innerHeight);
    this.updateTargets([]);
  }

  resizeCanvas(canvas, context, width, height) {
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    canvas.width = Math.round(width * this.dpr);
    canvas.height = Math.round(height * this.dpr);
    context.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  clipBlueRegions(rect, backgrounds) {
    return backgrounds.map(box => ({
      left: Math.max(0, box.left - rect.left),
      right: Math.min(rect.width, box.right - rect.left),
      top: Math.max(0, box.top - rect.top),
      bottom: Math.min(rect.height, box.bottom - rect.top),
    })).filter(box => box.right > box.left && box.bottom > box.top);
  }

  readPage() {
    const rect = this.canvas.getBoundingClientRect();
    const backgrounds = this.backgrounds.map(background => background.getBoundingClientRect());
    this.canvasTop = rect.top;
    this.blueRects = this.clipBlueRegions(rect, backgrounds);
    this.maskRects = this.clipBlueRegions(this.mask.getBoundingClientRect(), backgrounds);
    this.paintMask();

    const offset = this.offset + 5;
    let reading = null;
    let latest = -Infinity;
    for (const mark of this.marks) {
      const top = mark.target.getBoundingClientRect().top;
      const sharesRow = Math.abs(top - latest) <= .5;
      const linked = mark.link.hash === location.hash;
      if (top <= offset && (top > latest + .5 || sharesRow && linked)) {
        reading = mark;
        latest = top;
      }
    }
    if (reading !== this.reading) {
      this.reading?.link.removeAttribute('aria-current');
      if (this.reading && this.reading.group[0] !== this.reading) this.reading.group[0].link.removeAttribute('aria-current');
      reading?.link.setAttribute('aria-current', 'location');
      if (reading && reading.group[0] !== reading) reading.group[0].link.setAttribute('aria-current', 'true');
      this.reading = reading;
    }
    this.measure = false;
  }

  requestFrame() {
    if (!this.frame) this.frame = requestAnimationFrame(this.tick);
  }

  nearestTo(center) {
    return this.marks.reduce((best, mark) =>
      Math.abs(mark.y - center) < Math.abs(best.y - center) ? mark : best);
  }

  updateTargets(visible) {
    const firstY = this.marks[0].y;
    const lastMainY = this.groups.at(-1)[0].y;
    const endY = lerp(lastMainY, this.marks.at(-1).y, this.expand);
    this.sensor.style.top = (firstY - 16) + 'px';
    this.sensor.style.height = (endY - firstY + 32) + 'px';
    for (const mark of this.marks) {
      const enabled = mark.main || visible.includes(mark);
      mark.link.tabIndex = enabled ? 0 : -1;
      mark.link.style.pointerEvents = enabled ? 'auto' : 'none';
      mark.link.style.setProperty('--dock-y', mark.y + 'px');
      const hitHeight = lerp(this.config.collapsedGap, this.expandedGap, this.expand);
      mark.link.style.setProperty('--dock-hit', Math.max(6, hitHeight) + 'px');
      const labelWidth = mark.labelOpacity > .035 ? this.context.measureText(mark.label).width + mark.length + 16 : 36;
      mark.link.style.setProperty('--dock-hit-width', Math.ceil(Math.min(this.width + 4, Math.max(labelWidth, mark.length + 8, 27))) + 'px');
    }
  }

  updateMotion(expandBlend, magneticBlend) {
    const navigationFocus = this.keyboard && this.focused;
    const targetExpand = navigationFocus || this.pointerY !== null ? 1 : 0;
    this.expand = lerp(this.expand, targetExpand, expandBlend);
    if (Math.abs(this.expand - targetExpand) < .003) this.expand = targetExpand;
    let moving = this.expand !== targetExpand;
    this.mask.style.opacity = String(this.expand);

    for (const mark of this.marks) mark.y = lerp(mark.collapsedY, mark.expandedY, this.expand);
    const pinned = navigationFocus || this.touchFocus;
    const center = pinned ? pinned.y : this.pointerY === null ? null : this.pointerY - this.canvasTop;
    const distance = mark => Math.abs(mark.y - center);
    const nearest = center === null ? null : this.nearestTo(center);
    const visibleMinors = nearest ? nearest.group.filter(mark => !mark.main)
      .sort((a, b) => distance(a) - distance(b)).slice(0, this.config.maxVisibleSubsections) : [];
    const config = this.config;
    const focusChanged = this.magneticFocus !== nearest;
    this.magneticFocus = nearest;

    for (const mark of this.marks) {
      const strength = center === null ? 0 : Math.exp(-.5 * (distance(mark) / config.influenceRadius) ** 2);
      mark.strength = lerp(mark.strength, strength, magneticBlend);
      if (Math.abs(strength - mark.strength) < .003) mark.strength = strength;
      else moving = true;
      const influence = mark.strength;
      mark.length = mark.main ? config.mainTickLength + config.mainLengthIncrease * influence
        : config.subTickLength + config.subLengthIncrease * influence;
      mark.thickness = config.baseThickness + config.thicknessIncrease * influence;
      mark.visibility = mark.main ? 1 : Math.min(1, influence * this.expand * 1.6);
      const label = mark === nearest ? Math.max(0, (influence - config.labelThreshold) * config.labelMultiplier) * this.expand : 0;
      // Give outgoing text time to fade. Labels never share the same vertical row.
      const labelBlend = focusChanged && this.reduced.matches ? 1 : magneticBlend;
      mark.labelOpacity = lerp(mark.labelOpacity, Math.min(1, label), labelBlend);
      if (Math.abs(Math.min(1, label) - mark.labelOpacity) < .003) mark.labelOpacity = Math.min(1, label);
      else moving = true;
    }

    if (nearest) this.lastVisibleMinors = visibleMinors;
    const visible = (nearest ? visibleMinors : this.lastVisibleMinors || []).filter(mark => mark.visibility > .02);
    this.updateTargets(visible.filter(mark => nearest && (this.expand >= .22 && mark.visibility > .1 || navigationFocus === mark)));
    this.paint(visible);
    return moving;
  }

  tick(time) {
    this.frame = 0;
    if (this.measure) this.readPage();
    const elapsed = this.lastFrame ? Math.max(1, Math.min(50, time - this.lastFrame)) : 16.67;
    const blend = factor => this.reduced.matches ? 1 : blendFor(factor, elapsed);
    const moving = this.updateMotion(blend(this.config.expandSmoothing), blend(this.config.magneticSmoothing));
    this.lastFrame = moving ? time : 0;
    if (moving) this.requestFrame();
  }

  paintMask() {
    const ctx = this.maskContext;
    ctx.clearRect(0, 0, this.maskWidth, innerHeight);
    ctx.fillStyle = colors.paper;
    ctx.fillRect(0, 0, this.maskWidth, innerHeight);
    ctx.fillStyle = colors.blue;
    for (const {left, top, right, bottom} of this.maskRects) {
      ctx.fillRect(left, top, right - left, bottom - top);
    }
  }

  paint(visibleMinors) {
    const ctx = this.context;
    ctx.clearRect(0, 0, this.width, this.height);
    const labeled = this.magneticFocus;
    const draw = color => {
      ctx.fillStyle = color;
      ctx.font = this.font || '500 12px sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      for (const mark of this.marks) {
        if (!mark.main && !visibleMinors.includes(mark)) continue;
        const current = mark === this.reading || mark.main && this.reading?.group === mark.group;
        const focused = mark === labeled && mark.strength >= this.config.focusThreshold;
        const { length, thickness, y } = mark;
        ctx.globalAlpha = mark.visibility;
        ctx.fillRect(0, y - thickness / 2, length, thickness);
        if ((current || focused) && mark.visibility > 0) {
          ctx.fillStyle = colors.orange;
          ctx.fillRect(length - (focused ? 6 : 3), y - thickness / 2, focused ? 6 : 3, thickness);
          ctx.fillStyle = color;
        }
        if (mark.labelOpacity > 0 && (mark === labeled || !labeled || Math.abs(mark.y - labeled.y) >= 18)) {
          ctx.globalAlpha = mark.labelOpacity;
          ctx.fillText(mark.label, length + 9, y, Math.max(1, this.width - length - 9));
        }
      }
      ctx.globalAlpha = 1;
    };

    // Draw disjoint clipped layers. A single line can cross the color boundary.
    const blue = new Path2D();
    const paper = new Path2D();
    paper.rect(0, 0, this.width, this.height);
    for (const {left, top, right, bottom} of this.blueRects) {
      blue.rect(left, top, right - left, bottom - top);
      paper.rect(left, top, right - left, bottom - top);
    }
    ctx.save();
    ctx.clip(paper, 'evenodd');
    draw(colors.blue);
    ctx.restore();
    if (this.blueRects.length) {
      ctx.save();
      ctx.clip(blue);
      draw(colors.paper);
      ctx.restore();
    }
  }
}

const chapterNodes = [...document.querySelectorAll('[data-dock-chapter]')];
if (chapterNodes.length && document.createElement('canvas').getContext('2d')) {
  const children = [...document.querySelectorAll('[data-dock-parent]')];
  const label = target => target.dataset.dockLabel
    || target.querySelector(target.dataset.dockHeading || 'h2, h3')?.textContent.trim().replace(/^\d+\s*\/\s*/, '');
  new DockRuler({
    chapters: chapterNodes.map(target => ({
      target, label: label(target),
      children: children.filter(child => child.dataset.dockParent === target.id)
        .map(child => ({ target: child, label: label(child) })),
    })),
    backgrounds: [...document.querySelectorAll('[data-dock-blue]')],
    header: document.querySelector('.nav-shell'),
  });
}

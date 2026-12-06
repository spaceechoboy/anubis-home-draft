(() => {
  'use strict';
  if (customElements.get('anubis-power-plasma')) return;

  const base = new URL('.', document.currentScript.src);
  const stills = {
    plasma: new URL('power-review-still.webp', base).href,
    galaxy: new URL('power-review-galaxy-still.webp', base).href
  };
  const frames = ['s', 'l'].map(size => new URL(`../Power-플라즈마-운영/crt-원본/tube-${size}.webp`, base).href);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 700px)');
  const snapshot = {active:21195.063626637438, burn:0, dai:25000, pendingBurn:0, pendingDai:0};
  const layout = document.createElement('template');
  layout.innerHTML = `<style>
    :host{display:block;position:relative;width:min(100%,256px);aspect-ratio:1}
    @media(max-width:700px){:host{width:min(100%,168px)}}
    .screen{position:absolute;inset:3%;overflow:hidden;border-radius:12%;background:#000101}
    @media(max-width:740px){.screen{filter:brightness(1.12)}}
    .still,.live,.frame{position:absolute;inset:0;width:100%;height:100%;display:block}
    .live{visibility:hidden}.live[data-ready]{visibility:visible}
    .frame{pointer-events:none}
  </style><div class="screen"><img class="still" src="${stills.plasma}" alt=""><div class="live"></div></div><img class="frame" src="${frames[0]}" alt="">`;

  // power-review-scenes.js: three 0.128 + 승인된 플라즈마·은하 묶음(Power-시험-도구/t128.js). 내보내기 한 줄만 다르다.
  let runtime;
  function loadRuntime() {
    return runtime ??= new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL('power-review-scenes.js', base).href;
      script.onload = () => window.AnubisApprovedScenes ? resolve(window.AnubisApprovedScenes) : reject(new Error('Power scenes missing'));
      script.onerror = () => { runtime = null; reject(new Error('Power scenes failed to load')); };
      document.head.append(script);
    });
  }

  class ReviewPower extends HTMLElement {
    static observedAttributes = ['look'];

    constructor() {
      super();
      this.attachShadow({mode:'open'}).append(layout.content.cloneNode(true));
      this.live = this.shadowRoot.querySelector('.live');
      this.still = this.shadowRoot.querySelector('.still');
      this.frame = this.shadowRoot.querySelector('.frame');
      this.generation = 0;
      this.onMotion = () => this.prepare();
    }

    get look() { return this.getAttribute('look') === 'galaxy' ? 'galaxy' : 'plasma'; }

    attributeChangedCallback(name, before, after) {
      if (before === after) return;
      this.still.src = stills[this.look];
      if (this.isConnected && this.ready) this.prepare();
    }

    connectedCallback() {
      this.still.src = stills[this.look];
      motion.addEventListener('change', this.onMotion);
      if (!window.ResizeObserver || !window.IntersectionObserver) return;
      this.ready = true;
      this.resize = new ResizeObserver(([entry]) => {
        const src = frames[Number(entry.contentRect.width * (window.devicePixelRatio || 1) > 528)];
        if (this.frame.src !== src) this.frame.src = src;
      });
      this.resize.observe(this);
      this.prepare();
    }

    disconnectedCallback() {
      this.ready = false;
      this.stop();
      this.resize?.disconnect();
      motion.removeEventListener('change', this.onMotion);
    }

    prepare() {
      this.stop();
      if (!this.ready || motion.matches || navigator.connection?.saveData) return;
      const generation = this.generation;
      this.observer = new IntersectionObserver(entries => {
        if (generation !== this.generation || !entries.some(entry => entry.isIntersecting)) return;
        this.observer.disconnect();
        this.start();
      });
      this.observer.observe(this);
    }

    async start() {
      const generation = this.generation;
      const isCurrent = () => this.isConnected && generation === this.generation;
      try {
        const engine = await loadRuntime();
        if (!isCurrent()) return;
        const scene = this.scene = engine[this.look](this.live, {
          nativeResolution: this.look === 'plasma',
          onContextLost: () => this.showLive(false),
          onContextRestored: () => this.waitForFrame(scene, scene.debug.drawn)
        });
        scene.set(this.powerSnapshot ?? snapshot);
        if (mobile.matches) {
          scene.limit(30);
          const drawTime = await scene.warm(6);
          if (!isCurrent()) return;
          if (drawTime > 26) return this.stop();
          if (drawTime !== null && drawTime <= 16) scene.limit(60);
        }
        this.waitForFrame(scene);
      } catch {
        // WebGL 없음·불러오기 실패: 고른 모습의 정지 그림을 그대로 둔다.
        if (isCurrent()) this.stop();
      }
    }

    waitForFrame(scene, previous = 0) {
      cancelAnimationFrame(this.paintCheck);
      let attempts = 0;
      const check = () => {
        if (scene !== this.scene) return;
        if (scene.debug.drawn > previous && this.live.firstElementChild) this.showLive(true);
        else if (++attempts < 60) this.paintCheck = requestAnimationFrame(check);
      };
      this.paintCheck = requestAnimationFrame(check);
    }

    stop() {
      this.generation++;
      this.observer?.disconnect();
      cancelAnimationFrame(this.paintCheck);
      this.scene?.dispose();
      this.scene = null;
      this.live.replaceChildren();
      this.showLive(false);
    }

    showLive(ready) {
      this.live.toggleAttribute('data-ready', ready);
    }
  }

  customElements.define('anubis-power-plasma', ReviewPower);
})();

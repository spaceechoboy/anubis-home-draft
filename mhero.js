
(()=>{

const APPS_RAW = [
  {k:'awake',  n:'Awake',            src:'sym/awake.webp',         url:'https://anubis.origindefi.io',                       d:'LGNS를 가진 사람이 평소에 여는 화면'},
  {k:'chain',  n:'Anubis Chain',     src:'sym/anubis-chain.png',   url:'https://anubischain.ai/',                            d:'영지식증명과 선택적 정보공개'},
  {k:'astra',  n:'AstraCore Wallet', src:'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ed/87/6c/ed876cc3-4bbe-ce3d-72a3-705b7779790e/Placeholder.mill/400x400Icon.ApSiOS01-75.webp', c:'full', url:'https://api.astracorewallet.app/website/', d:'열쇠를 내 기기에 두는 모바일 지갑'},
  {k:'rocket', n:'RocketSwap',       src:'sym/rocketswap.webp',    url:'https://rocketswap.org/',                            d:'아누비스 체인 안에서 토큰을 바꾸는 곳'},
  {k:'thumb',  n:'Thumb.meme',       src:'sym/thumb.png', c:'th',  url:'', d:''},
  {k:'helix',  n:'HELIX Protocol',   src:'sym/helix.png',          url:'https://awakehelix.io', d:''},
];
const APPS = ['helix','awake','chain','astra','rocket','thumb'].map(k=>APPS_RAW.find(a=>a.k===k));
const byKey = Object.fromEntries(APPS.map(a=>[a.k,a]));
const RM = matchMedia('(prefers-reduced-motion: reduce)');

const HOLD = 520, SLOP = 10, SHOW = 110;


const inner = a => `<span class="ic ${a.c||''}"><img src="${a.src}" alt="" draggable="false"></span><span class="pr" aria-hidden="true"></span>`;


let bub, bubT;
function bubble(el, a, host){
  if(!bub){ bub=document.createElement('div'); bub.className='bub'; bub.setAttribute('role','status'); bub.setAttribute('aria-live','polite'); host.appendChild(bub); }
  const has = !!a.url;
  bub.innerHTML = `<b>${a.n}</b>${a.d?`<span>${a.d}</span>`:''}<small>${has?'꾹 눌렀다 떼면 열립니다':'주소 미확인 — 이동하지 않습니다'}</small>`;
  const hr = host.getBoundingClientRect(), r = el.getBoundingClientRect();
  bub.style.visibility='hidden'; bub.classList.add('on');
  const w = bub.offsetWidth, h = bub.offsetHeight;
  let x = r.left - hr.left + r.width/2 - w/2; x = Math.max(12, Math.min(hr.width - w - 12, x));
  let y = r.top - hr.top - h - 10, below = false; if(y < 8){ y = r.bottom - hr.top + 10; below = true; }
  bub.style.left = x+'px'; bub.style.top = y+'px'; bub.classList.toggle('below',below);
  bub.style.setProperty('--ax', (r.left - hr.left + r.width/2 - x)+'px');
  bub.style.visibility='';
  bub.classList.remove('pop'); void bub.offsetWidth; bub.classList.add('pop');
  clearTimeout(bubT); bubT = setTimeout(()=>bub.classList.remove('on','pop'), 2600);
}

function go(el, a, host){
  if(!a.url){ el.classList.add('nourl'); setTimeout(()=>el.classList.remove('nourl'),500); if(!host.dataset.nobub) bubble(el,a,host); return; }
  el.classList.add('go'); setTimeout(()=>el.classList.remove('go'),700);
  // 새 탭으로 연다. 사용자 동작(손 떼기·클릭·엔터) 안에서 부르므로 팝업 차단에 걸리지 않는다.
  const ln=document.createElement('a'); ln.href=a.url; ln.target='_blank'; ln.rel='noopener'; document.body.appendChild(ln); ln.click(); ln.remove();
}


function bind(host, {onTap, onHold, noBubble}={}){
  host.querySelectorAll('[data-app]').forEach(el=>{
    const a = byKey[el.dataset.app];
    el.setAttribute('aria-label', `${a.n} — ${a.url ? '엔터 또는 꾹 눌렀다 떼서 열기' : '주소 미확인'}`);
    let t0=0, x0=0, y0=0, raf=0, tmr=0, live=false, armed=false, touchGo=false;
    const stop = ()=>{ live=false; armed=false; cancelAnimationFrame(raf); clearTimeout(tmr); el.classList.remove('hold','armed'); el.style.setProperty('--p',0); onHold?.(el,false); };
    const tick = now=>{
      if(!live || armed) return;
      const e = now - t0;
      if(e > SHOW){ if(!el.classList.contains('hold')){ el.classList.add('hold'); onHold?.(el,true); } el.style.setProperty('--p', Math.min(1,(e-SHOW)/(HOLD-SHOW)).toFixed(3)); }
      raf = requestAnimationFrame(tick);
    };
    el.addEventListener('pointerdown', ev=>{
      if(ev.button!==0) return;
      t0=performance.now(); x0=ev.clientX; y0=ev.clientY; live=true; armed=false; touchGo=false;
      el.classList.add('down'); raf=requestAnimationFrame(tick);
      // 고리 완료는 시계로 판정(그림 갱신이 느린 탭에서도 정확히 0.52초)
      tmr=setTimeout(()=>{ if(!live) return;
        if(!a.url){ stop(); el.classList.remove('down'); go(el,a,host); return; }
        armed=true; el.classList.add('hold','armed'); el.style.setProperty('--p',1); try{navigator.vibrate?.(12)}catch(e){} }, HOLD);
    });
    el.addEventListener('pointermove', ev=>{ if(live && Math.hypot(ev.clientX-x0, ev.clientY-y0) > SLOP){ stop(); el.classList.remove('down'); } });
    el.addEventListener('pointerup', ev=>{
      const wasLive=live, wasArmed=armed; stop(); el.classList.remove('down');
      if(wasArmed){ if(ev.pointerType==='touch') touchGo=true; else go(el,a,host); }
      else if(wasLive) tap();
    });
    // 터치는 touchend가 확실한 사용자 동작이라 여기서 연다(pointerup 다음에 온다)
    el.addEventListener('touchend', ()=>{ if(touchGo){ touchGo=false; go(el,a,host); } }, {passive:true});
    el.addEventListener('pointercancel', ()=>{ stop(); el.classList.remove('down'); touchGo=false; });
    el.addEventListener('pointerleave', ev=>{ if(ev.pointerType==='mouse'){ stop(); el.classList.remove('down'); } });
    const tap = ()=>{
      el.classList.remove('tap'); void el.offsetWidth; el.classList.add('tap');
      onTap?.(el,a); if(!noBubble) bubble(el,a,host);
    };
    el.addEventListener('animationend', ev=>{ if(ev.target===el) el.classList.remove('tap'); });
    // 키보드: 스페이스 = 짧게 누름, 엔터 = 이동. 화면 낭독기의 「활성화」(detail 0 클릭)도 이동.
    el.addEventListener('keydown', ev=>{ if(ev.key===' '){ ev.preventDefault(); if(!ev.repeat) tap(); } });
    el.addEventListener('click', ev=>{ if(ev.detail===0) go(el,a,host); });
  });
}


function labBar(cur){
  const L=[['h1','H1 잘린 각인 + 흩어진 스티커'],['h2','H2 겹 부조 + 선반'],['h3','H3 빛 스윕 + 떠다니는 무리'],['h4','H4 벤토 판'],['h5','H5 각인 + 떠다니는 무리(합본)']];
  if(window.TRIAL) return;
  const nav=document.createElement('nav'); nav.className='lab'; nav.setAttribute('aria-label','히어로 시안');
  nav.innerHTML = '<span>시안</span>' + L.map(([k,t])=>`<a href="${k}.html${location.search}" title="${t}" ${k===cur?'aria-current="page"':''}>${k.toUpperCase()}</a>`).join('') + `<em>${L.find(l=>l[0]===cur)[1].slice(3)}</em>`;
  document.body.prepend(nav);
  // ?chk=1 : 정본 심볼 SVG를 반투명 윤곽으로 겹쳐 비율 확인
  if(new URLSearchParams(location.search).get('chk')) document.documentElement.classList.add('chk');
}

const COMMON="#mh .art{position:relative;margin:0 auto;max-width:430px}\n#mh .sym{aspect-ratio:751.61/1000;-webkit-mask:url(sym/ag-symbol.svg) center/100% 100% no-repeat;mask:url(sym/ag-symbol.svg) center/100% 100% no-repeat}\n#mh .tile{position:absolute;display:grid;place-items:center;aspect-ratio:1;padding:3px;border-radius:17px;border:2px solid transparent;\n  background:linear-gradient(#0c1110,#0c1110) padding-box,conic-gradient(from 200deg,#f4f6f7,#7d848a 12%,#e8ecee 22%,#4f555a 34%,#d9dfe2 46%,#c9b8ff 50%,#a8e6ff 53%,#f2f4f5 57%,#6a7177 70%,#eef1f2 82%,#8a9096 92%,#f4f6f7) border-box;\n  box-shadow:0 0 0 1px rgba(0,0,0,.6),0 16px 28px -14px rgba(0,0,0,.95);\n  touch-action:manipulation;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}\n#mh .tile .ic{width:100%;height:100%;border-radius:13px;display:grid;place-items:center;overflow:hidden;background:radial-gradient(80% 80% at 30% 20%,rgba(255,255,255,.07),transparent 60%),#0a0f0e}\n#mh .tile .ic img{width:62%;height:62%;object-fit:contain;pointer-events:none;-webkit-user-drag:none}\n#mh .tile .ic.full img{width:100%;height:100%;object-fit:cover}\n#mh .tile .ic.th{background:#050a14}\n#mh .tile:focus-visible{outline:2px solid var(--lime);outline-offset:4px}\n#mh .tile .pr{position:absolute;inset:-6px;border-radius:inherit;padding:3px;opacity:0;transition:opacity .12s;\n  background:conic-gradient(var(--lime) calc(var(--p,0)*1turn),rgba(155,227,86,.14) 0);\n  -webkit-mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);-webkit-mask-composite:xor;pointer-events:none}\n#mh .tile.hold .pr{opacity:1}\n#mh .tile .pr{border-radius:22px}\n#mh .tile.nourl{animation:nourl .4s}\n@keyframes nourl{25%{translate:-4px 0}50%{translate:4px 0}75%{translate:-2px 0}}\n#mh .bub{position:absolute;z-index:20;max-width:240px;padding:9px 12px 10px;border-radius:14px;background:#f4f7f2;color:#0a140c;box-shadow:0 14px 30px -12px rgba(0,0,0,.8);display:none;font-size:.78rem;line-height:1.35;pointer-events:none}\n#mh .bub.on{display:grid;gap:2px}\n#mh .bub b{font-size:.84rem}\n#mh .bub small{font-size:.68rem;color:#4b5a4e}\n#mh .bub::after{content:'';position:absolute;left:calc(var(--ax) - 6px);bottom:-6px;width:12px;height:12px;background:inherit;rotate:45deg;border-radius:2px}\n#mh .bub.below::after{bottom:auto;top:-6px}\n@media (prefers-reduced-motion:no-preference){#mh .bub.pop{animation:bub .28s var(--ease)}}\n@keyframes bub{from{opacity:0;transform:translateY(6px) scale(.96)}}\n#mh .armed .pr{background:var(--lime)!important;box-shadow:0 0 14px rgba(155,227,86,.55)}";
const V={
"a":{css:"#mh .art{padding:14px 14px 22px}\n#mh .bento{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-auto-rows:54px;gap:8px}\n#mh .bcard{position:relative;border-radius:20px;background:linear-gradient(180deg,#0f1a13,#0a120d);box-shadow:inset 0 0 0 1px rgba(155,227,86,.1),0 18px 30px -20px #000;\n  touch-action:manipulation;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;perspective:600px;text-align:left;transition:scale .14s var(--ease)}\n#mh .bcard.down{scale:.96}\n#mh .bcard.go{scale:1.03}\n#mh .bcard:focus-visible{outline:2px solid var(--lime);outline-offset:3px}\n#mh .symcard{grid-column:1/5;grid-row:1/5;overflow:hidden;display:grid;place-items:center;\n  background:radial-gradient(120% 90% at 30% 0%,#13231a,#0a120d 70%)}\n#mh .symcard .symbox{width:132px;filter:drop-shadow(0 18px 18px rgba(0,0,0,.75));transform:rotateY(var(--ry,0deg)) rotateX(var(--rx,0deg));transition:transform .4s var(--ease)}\n#mh .h4sym{width:100%;background:\n  linear-gradient(115deg,transparent 38%,rgba(255,255,255,.55) 48%,transparent 58%) var(--sx,130%) 0/260% 100% no-repeat,\n  linear-gradient(162deg,#eaffd2 0%,#a9ec68 16%,#5f9c2c 38%,#b9f07c 55%,#7cc443 70%,#3e6d1a 88%,#2a4b11 100%)}\n@media (prefers-reduced-motion:no-preference){#mh .symcard.shine .h4sym{animation:sh4 1s ease-out}}\n@keyframes sh4{from{background-position:130% 0,0 0}to{background-position:-30% 0,0 0}}\n#mh .symcard small{position:absolute;left:14px;bottom:12px;font-size:.66rem;font-weight:600;color:var(--t-faint)}\n#mh .c-helix{grid-column:5/7;grid-row:1/3}\n#mh .c-awake{grid-column:5/7;grid-row:3/5}\n#mh .c-chain{grid-column:1/3;grid-row:5/7}\n#mh .c-thumb{grid-column:3/5;grid-row:5/7}\n#mh .c-rocket{grid-column:5/7;grid-row:5/6}\n#mh .c-astra{grid-column:5/7;grid-row:6/7}\n#mh .flip{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .55s cubic-bezier(.3,.7,.2,1)}\n#mh .bcard.back .flip{transform:rotateY(180deg)}\n#mh .face{position:absolute;inset:0;display:grid;align-content:space-between;padding:11px;border-radius:inherit;backface-visibility:hidden;-webkit-backface-visibility:hidden}\n#mh .face.b{transform:rotateY(180deg);background:#eef3ea;color:#0a140c;align-content:center;gap:3px;border-radius:20px}\n#mh .face.b>*{display:block}\n#mh .face.b b{font-size:.78rem}\n#mh .face.b span{font-size:.7rem;line-height:1.3}\n#mh .face.b small{font-size:.62rem;color:#4b5a4e}\n#mh .mini{width:42px;aspect-ratio:1;padding:2px;border-radius:13px;border:1.5px solid transparent;\n  background:linear-gradient(#0c1110,#0c1110) padding-box,conic-gradient(from 200deg,#f4f6f7,#7d848a 12%,#e8ecee 22%,#4f555a 34%,#d9dfe2 46%,#c9b8ff 50%,#a8e6ff 53%,#f2f4f5 57%,#6a7177 70%,#eef1f2 82%,#8a9096 92%,#f4f6f7) border-box}\n#mh .mini .ic{width:100%;height:100%;border-radius:10px;display:grid;place-items:center;overflow:hidden;background:#0a0f0e}\n#mh .mini .ic img{width:62%;height:62%;object-fit:contain;pointer-events:none}\n#mh .mini .ic.full img{width:100%;height:100%;object-fit:cover}\n#mh .mini .ic.th{background:#050a14}\n#mh .nm{display:block;font-size:.76rem;font-weight:700;color:#fff;line-height:1.2}\n#mh .face.f>span:last-child{min-width:0;display:block}\n#mh .ds{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:.62rem;color:var(--t-muted);line-height:1.3;margin-top:2px}\n#mh .wide .nm{font-size:.66rem;line-height:1.15;overflow-wrap:normal}\n#mh .wide .face.f{grid-template-columns:auto 1fr;align-items:center;align-content:center;gap:6px;padding:6px 8px 6px 6px;overflow:hidden}\n#mh .wide .mini{width:30px;border-radius:11px}\n#mh .wide .mini .ic{border-radius:8px}\n#mh .wide .face.b{padding:6px 10px}\n#mh .bcard .pr{position:absolute;inset:-4px;border-radius:24px;padding:2.5px;opacity:0;transition:opacity .12s;\n  background:conic-gradient(from -90deg at 50% 50%,var(--lime) calc(var(--p,0)*1turn),rgba(155,227,86,.12) 0);\n  -webkit-mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);-webkit-mask-composite:xor;pointer-events:none}\n#mh .bcard.hold .pr{opacity:1}\n#mh .bcard.nourl{animation:nourl .4s}\n@media (prefers-reduced-motion:reduce){#mh .flip{transition:none}\n#mh .bcard.back .face.f{visibility:hidden}\n#mh .bcard.back .face.b{transform:none}\n#mh .face.b{visibility:hidden}\n#mh .bcard.back .face.b{visibility:visible}}",html:"<div class=\"art\">\n  <div class=\"bento\" id=\"bento\">\n    <button class=\"bcard symcard\" id=\"symcard\" aria-label=\"아누비스 가이드 심볼\"><div class=\"symbox\" aria-hidden=\"true\"><div class=\"sym h4sym\"></div></div><small>아누비스 생태계 앱</small></button>\n  </div>\n</div>",init(){

const bento=document.getElementById('bento'), host=document.querySelector('#mh .art');
host.dataset.nobub='1';
const wide=k=>k==='rocket'||k==='astra';
bento.insertAdjacentHTML('beforeend', APPS.map(a=>`<button class="bcard c-${a.k}${wide(a.k)?' wide':''}" data-app="${a.k}"><span class="flip">
  <span class="face f"><span class="mini"><span class="ic ${a.c||''}"><img src="${a.src}" alt="" draggable="false"></span></span><span><span class="nm">${a.n}</span>${!wide(a.k)&&a.d?`<span class="ds">${a.d}</span>`:''}</span></span>
  <span class="face b" aria-hidden="true"><b>${a.n}</b>${a.d&&!wide(a.k)?`<span>${a.d}</span>`:''}<small>${a.url?'꾹 눌렀다 떼면 열립니다':'주소 미확인'}</small></span>
</span><span class="pr" aria-hidden="true"></span></button>`).join(''));
const timers=new Map();
bind(host,{noBubble:true,onTap:el=>{ el.classList.add('back'); clearTimeout(timers.get(el)); timers.set(el,setTimeout(()=>el.classList.remove('back'),2600)); }});
// 심볼 칸: 누르면 광택이 한 번 지나감, 마우스는 기울기 따라감
const sc=document.getElementById('symcard'), sb=sc.querySelector('.symbox');
sc.addEventListener('click',()=>{ sc.classList.remove('shine'); void sc.offsetWidth; sc.classList.add('shine'); });
sc.addEventListener('pointermove',e=>{ if(e.pointerType!=='mouse'||RM.matches) return; const r=sc.getBoundingClientRect(), u=(e.clientX-r.left)/r.width-.5, v=(e.clientY-r.top)/r.height-.5;
  sb.style.setProperty('--ry',u*30+'deg'); sb.style.setProperty('--rx',-v*20+'deg'); sb.querySelector('.sym').style.setProperty('--sx',(.5-u)*160+'%'); });
sc.addEventListener('pointerleave',()=>{ sb.style.removeProperty('--ry'); sb.style.removeProperty('--rx'); });
}},
"h3":{css:"#mh .art{height:372px}\n#mh .symbtn{position:absolute;left:22px;top:44px;width:172px;padding:0;border:0;background:none;cursor:pointer;\n  touch-action:manipulation;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}\n#mh .symbtn:focus-visible{outline:2px solid var(--lime);outline-offset:6px;border-radius:14px}\n#mh .symbox{width:100%;transform:rotateY(var(--ry,0deg)) rotateX(var(--rx,0deg));transition:transform .4s var(--ease)}\n#mh .h3sym{width:100%;filter:drop-shadow(0 0 1px rgba(210,250,160,.6));\n  \n  background:\n    radial-gradient(circle 120px at var(--sx,-200px) var(--sy,-200px),rgb(255 255 255/calc(var(--si,0)*.72)),rgb(255 255 255/0) 100%),\n    linear-gradient(180deg,#a8ea68,#8fd84c)}\n#mh .symwrap{perspective:600px;filter:drop-shadow(0 0 12px rgba(155,227,86,.28)) drop-shadow(0 30px 24px rgba(0,0,0,.6))}\n#mh .tile{--la:0deg;--li:0;background:linear-gradient(#0c1110,#0c1110) padding-box,\n  conic-gradient(from 210deg,#7d858a,#40464a 22%,#6b7277 45%,#3a4044 70%,#7d858a) border-box}\n#mh .tile::after{content:'';position:absolute;inset:-2px;border-radius:inherit;padding:2px;pointer-events:none;\n  background:conic-gradient(from calc(var(--la) - 70deg),rgb(255 255 255/0) 0deg,rgb(244 250 255/calc(var(--li)*.98)) 70deg,rgb(255 255 255/0) 140deg);\n  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}\n#mh .tile .ic{position:relative}\n#mh .tile .ic::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;\n  background:radial-gradient(130% 130% at var(--fx,50%) var(--fy,-30%),rgb(255 255 255/calc(var(--li)*.11)),rgb(255 255 255/0) 60%)}\n#mh .tile{left:calc(var(--x) - var(--s)/2);top:calc(var(--y) - var(--s)/2);width:var(--s);will-change:transform}\n#mh .tile.big{padding:4px;border-radius:21px}\n#mh .tile.big .ic{border-radius:16px}\n#mh .tile.big .pr{border-radius:26px}\n@media (prefers-reduced-motion:reduce){#mh .tile.tap{box-shadow:0 0 0 3px var(--lime)}}\n#mh .tile{transition:scale .28s var(--ease)}\n@media (hover:hover) and (pointer:fine){#mh .tile:hover{scale:1.12;z-index:2}}",html:"<div class=\"art\">\n  <button class=\"symbtn\" id=\"symbtn\" aria-label=\"아누비스 가이드 심볼\"><div class=\"symwrap\"><div class=\"symbox\" aria-hidden=\"true\"><div class=\"sym h3sym\"></div></div></div></button>\n  <div id=\"tiles\"></div>\n</div>",init(){

// [가운데 x, 가운데 y, 크기] — 390 폭 기준. 오른쪽 끝 + 떠다님 폭이 화면 안에 들도록
const L={helix:[296,74,82],chain:[212,44,52],astra:[250,178,64],rocket:[344,190,54],thumb:[200,270,58],awake:[300,294,72]};
const host=document.querySelector('#mh .art');
document.getElementById('tiles').outerHTML = APPS.map(a=>{const [x,y,s]=L[a.k];return `<button class="tile${s>=70?' big':''}" data-app="${a.k}" style="--x:${x}px;--y:${y}px;--s:${s}px">${inner(a)}</button>`}).join('');
const T=[...host.querySelectorAll('.tile')].map((el,i)=>{const [x,y,s]=L[el.dataset.app];return {el,x,y,s,ph:i*1.7+.4,w1:.00041+i*.00007,w2:.00033+i*.00005,px:0,py:0,vx:0,vy:0,sc:1,vs:0,ts:1}});
const byEl=new Map(T.map(t=>[t.el,t]));
bind(host,{
  onTap:el=>{ const me=byEl.get(el); if(RM.matches) return; me.vs+=9;
    T.forEach(t=>{ if(t===me) return; const dx=t.x-me.x, dy=t.y-me.y, d=Math.hypot(dx,dy)||1, f=Math.min(320, 4.5e6/(d*d)); t.vx+=dx/d*f; t.vy+=dy/d*f; }); },
  onHold:(el,on)=>{ const t=byEl.get(el); t.ts = on?1.06:1; }
});
host.addEventListener('pointerdown',e=>{const el=e.target.closest('.tile'); if(el) byEl.get(el).ts=.92;});
host.addEventListener('pointerup',e=>{T.forEach(t=>t.ts=1)}); host.addEventListener('pointercancel',()=>T.forEach(t=>t.ts=1));
// 심볼: 누르면 빛이 한 번 빠르게 지나감, 마우스는 기울기 따라감(A와 같은 규칙)
const sbn=document.getElementById('symbtn'), sbx=sbn.querySelector('.symbox'), s3=sbx.querySelector('.sym');
// ── 장면 공용 광원(12.06 실험, 같은 날 마우스 보강): 심볼과 상자가 한 공간에 있고, 광원 하나가 왼쪽 위에서 오른쪽 아래로 지나간다.
//    지나가는 4.8초 + 쉬는 3.4초. 각 물체는 광원과의 거리로 밝기, 방향으로 밝은 테두리 쪽이 정해진다(따로 도는 빛 없음).
const PASS=4800, REST=3400, CYC=PASS+REST; let lt0=performance.now()-PASS*.15;
const SB={x:22,y:44,w:172,h:229};   // 심볼 상자(390 기준 배치와 같음)
const ease=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
function autoL(now){ const u=((now-lt0)%CYC)/PASS; if(u>1) return null; const e=ease(u); return {x:-90+e*560, y:-10+e*360}; }
// 12.06 사용자 보강: 마우스를 대면 광원이 '연장선' 위로 옮겨 간다 — 장면 중심에서 포인터 쪽으로 1.8배 더 나간 곳.
//   포인터 자리에 바로 오지 않고, 부드럽게 따라간다. 마우스가 떠나면 자동으로 지나가는 흐름에 다시 합류.
const LC={x:195,y:170}, EXT=1.8, LS={x:-90,y:-10,p:0}; let ptr=null;
host.addEventListener('pointermove',e=>{ if(e.pointerType!=='mouse'||RM.matches) return; const r=host.getBoundingClientRect(); ptr={x:e.clientX-r.left,y:e.clientY-r.top}; });
host.addEventListener('pointerleave',e=>{ if(e.pointerType==='mouse') ptr=null; });
function shade(L){
  const p=L.p, sx=L.x-SB.x, sy=L.y-SB.y, sd=Math.hypot(L.x-(SB.x+SB.w/2), L.y-(SB.y+SB.h/2));
  s3.style.setProperty('--sx',sx.toFixed(1)+'px'); s3.style.setProperty('--sy',sy.toFixed(1)+'px'); s3.style.setProperty('--si',(Math.exp(-(sd*sd)/(2*150*150))*p).toFixed(3));
  for(const t of T){ const cx=t.x+t.px, cy=t.y+t.py, dx=L.x-cx, dy=L.y-cy, d=Math.hypot(dx,dy), li=Math.exp(-(d*d)/(2*120*120))*p;
    t.el.style.setProperty('--la',(Math.atan2(dy,dx)*180/Math.PI+90).toFixed(1)+'deg'); t.el.style.setProperty('--li',li.toFixed(3));
    t.el.style.setProperty('--fx',(50+Math.max(-1,Math.min(1,dx/t.s))*50).toFixed(0)+'%'); t.el.style.setProperty('--fy',(50+Math.max(-1,Math.min(1,dy/t.s))*50).toFixed(0)+'%'); } }
function lightStep(now,dt){
  let tx=LS.x, ty=LS.y, tp=0;
  if(ptr){ tx=LC.x+(ptr.x-LC.x)*EXT; ty=LC.y+(ptr.y-LC.y)*EXT; tp=1; }
  else { const a=autoL(now); if(a){ tx=a.x; ty=a.y; tp=1; } }
  if(LS.p<.02 && tp>0){ LS.x=tx; LS.y=ty; }   // 꺼져 있다 켜질 때는 그 자리에서 시작(빛이 거꾸로 쓸고 가지 않게)
  const k=1-Math.exp(-dt*(ptr?4.5:10)); LS.x+=(tx-LS.x)*k; LS.y+=(ty-LS.y)*k; LS.p+=(tp-LS.p)*(1-Math.exp(-dt*3));
  shade(LS); }
// 심볼을 누르면 광원이 처음부터 다시 지나간다(빛 쓰는 방식은 하나로)
sbn.addEventListener('click',()=>{ lt0=performance.now(); LS.p=0; });
sbn.addEventListener('pointermove',e=>{ if(e.pointerType!=='mouse'||RM.matches) return; const r=sbn.getBoundingClientRect(), u=(e.clientX-r.left)/r.width-.5, v=(e.clientY-r.top)/r.height-.5;
  sbx.style.setProperty('--ry',u*30+'deg'); sbx.style.setProperty('--rx',-v*20+'deg'); });
sbn.addEventListener('pointerleave',()=>{ sbx.style.removeProperty('--ry'); sbx.style.removeProperty('--rx'); });
let last=performance.now(), vis=true, raf=0;
function step(now){
  const dt=Math.min(.034,(now-last)/1000); last=now;
  for(const t of T){
    // 용수철: 제자리(떠다님 궤적)로 끌어당김 + 감쇠
    t.vx+=(-90*t.px-9*t.vx)*dt; t.vy+=(-90*t.py-9*t.vy)*dt; t.px+=t.vx*dt; t.py+=t.vy*dt;
    t.vs+=(-260*(t.sc-t.ts)-14*t.vs)*dt; t.sc+=t.vs*dt;
    const dx=Math.sin(now*t.w1+t.ph)*6, dy=Math.cos(now*t.w2+t.ph*1.3)*5;
    t.el.style.transform=`translate(${(dx+t.px).toFixed(2)}px,${(dy+t.py).toFixed(2)}px) scale(${t.sc.toFixed(3)})`;
  }
  lightStep(now,dt);
  raf=requestAnimationFrame(step);
}
const run=()=>{ cancelAnimationFrame(raf); if(vis && !document.hidden && !RM.matches){ last=performance.now(); raf=requestAnimationFrame(step);} else { T.forEach(t=>t.el.style.transform=''); shade(RM.matches?{x:40,y:20,p:1}:{x:LS.x,y:LS.y,p:0}); } };
new IntersectionObserver(([e])=>{vis=e.isIntersecting; run();}).observe(host);
document.addEventListener('visibilitychange',run); RM.addEventListener?.('change',run);
}},
"c":{css:"#mh .art{height:372px}\n#mh .symbox{position:absolute;right:-58px;top:2px;width:276px;filter:drop-shadow(0 26px 30px rgba(0,0,0,.7))}\n#mh .h1sym{width:100%;\n  background:\n    linear-gradient(105deg,transparent 35%,rgba(255,255,255,.38) 47%,transparent 58%) 0 0/300% 100% no-repeat,\n    repeating-linear-gradient(118deg,rgba(0,0,0,0) 0 3px,rgba(4,12,4,.28) 3px 4.2px),\n    linear-gradient(168deg,#d2f59c 0%,#9be356 30%,#6aa832 66%,#25420f 100%)}\n@media (prefers-reduced-motion:no-preference){#mh .h1sym{animation:sweep 7s 1.2s ease-in-out infinite}}\n@keyframes sweep{0%{background-position:130% 0,0 0,0 0}45%,100%{background-position:-30% 0,0 0,0 0}}\n#mh .tile{left:var(--x);top:var(--y);width:var(--s);rotate:var(--r);will-change:transform}\n#mh .tile .nm{position:absolute;left:50%;top:calc(100% + 6px);translate:-50% 0;white-space:nowrap;font-size:.6rem;font-weight:600;color:var(--t-sec);text-shadow:0 1px 3px #000,0 0 8px #000;rotate:calc(var(--r) * -1);pointer-events:none}\n@media (prefers-reduced-motion:reduce){#mh .tile.tap{box-shadow:0 0 0 3px var(--lime)}}",html:"<div class=\"art\">\n  <div class=\"symbox\" aria-hidden=\"true\"><div class=\"sym h1sym\"></div></div>\n  <div id=\"tiles\"></div>\n</div>",init(){

const L = {helix:[18,26,78,-7],chain:[120,6,56,8],astra:[44,152,62,5],rocket:[150,118,68,-5],thumb:[16,264,58,10],awake:[112,240,70,-4]};
const host=document.querySelector('#mh .art');
document.getElementById('tiles').outerHTML = APPS.map(a=>{const [x,y,s,r]=L[a.k];return `<button class="tile" data-app="${a.k}" style="--x:${x}px;--y:${y}px;--s:${s}px;--r:${r}deg">${inner(a)}<span class="nm" aria-hidden="true">${a.n}</span></button>`}).join('');
const T=[...host.querySelectorAll('.tile')].map((el,i)=>{const [x,y,s]=L[el.dataset.app];return {el,x:x+s/2,y:y+s/2,ph:i*1.7+.4,w1:.00041+i*.00007,w2:.00033+i*.00005,px:0,py:0,vx:0,vy:0,sc:1,vs:0,ts:1}});
const byEl=new Map(T.map(t=>[t.el,t]));
bind(host,{
  onTap:el=>{ const me=byEl.get(el); if(RM.matches) return; me.vs+=9;
    T.forEach(t=>{ if(t===me) return; const dx=t.x-me.x, dy=t.y-me.y, d=Math.hypot(dx,dy)||1, f=Math.min(320, 4.5e6/(d*d)); t.vx+=dx/d*f; t.vy+=dy/d*f; }); },
  onHold:(el,on)=>{ const t=byEl.get(el); t.ts = on?1.06:1; }
});
host.addEventListener('pointerdown',e=>{const el=e.target.closest('.tile'); if(el) byEl.get(el).ts=.92;});
host.addEventListener('pointerup',()=>T.forEach(t=>t.ts=1)); host.addEventListener('pointercancel',()=>T.forEach(t=>t.ts=1));
let last=performance.now(), vis=true, raf=0;
function step(now){
  const dt=Math.min(.034,(now-last)/1000); last=now;
  for(const t of T){
    t.vx+=(-90*t.px-9*t.vx)*dt; t.vy+=(-90*t.py-9*t.vy)*dt; t.px+=t.vx*dt; t.py+=t.vy*dt;
    t.vs+=(-260*(t.sc-t.ts)-14*t.vs)*dt; t.sc+=t.vs*dt;
    const dx=Math.sin(now*t.w1+t.ph)*6, dy=Math.cos(now*t.w2+t.ph*1.3)*5;
    t.el.style.transform=`translate(${(dx+t.px).toFixed(2)}px,${(dy+t.py).toFixed(2)}px) scale(${t.sc.toFixed(3)})`;
  }
  raf=requestAnimationFrame(step);
}
const run=()=>{ cancelAnimationFrame(raf); if(vis && !document.hidden && !RM.matches){ last=performance.now(); raf=requestAnimationFrame(step);} else T.forEach(t=>t.el.style.transform=''); };
new IntersectionObserver(([e])=>{vis=e.isIntersecting; run();}).observe(host);
document.addEventListener('visibilitychange',run); RM.addEventListener?.('change',run);
}},
};
window.MHERO=k=>{ const v=V[k]||V.a, m=document.getElementById("mh"); if(!m) return;
  const st=document.createElement("style"); st.id="mh-css"; st.textContent=COMMON+"\n"+v.css; document.head.appendChild(st);
  m.innerHTML=v.html; v.init(); };
})();
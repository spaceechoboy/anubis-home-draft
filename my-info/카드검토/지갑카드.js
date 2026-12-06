(() => {
  'use strict';

  const assetRoot = new URL('.', document.currentScript.src);
  const wallet = '0x40666bcD20C2fDA80EaCbb9608fdc60Fc596266f';
  const explorer = 'https://browser.anubispace.org';
  const helix = 'https://awakehelix.io';
  // HELIX links its claimable-lock notification directly to the turbine records tab.
  const turbineClaimUrl = helix + '/#/turbine?tab=records';
  // Official favicon distributed by awakehelix.io/favicon.png.
  const helixMark = new URL('심볼/awake-helix-dapp.png', assetRoot).href;
  const block = 20550229;
  const takenAt = Date.parse('2026-12-01T12:15:39Z');
  const incentiveDeadline = 1796472000000;
  const kst = new Intl.DateTimeFormat('ko-KR', {
    month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit',
    hourCycle: 'h23', timeZone: 'Asia/Seoul'
  });

  // Address-level explorer candidates and all five registered pools were read at block 20,550,229.
  // Block 20,550,229. Queue 6031: DAI input and release are one activation.
  const power = {
    active: 21195.063626637438, pending: 0,
    activeByOrigin: {burn: 0, dai: 21195.063626637438},
    issued: {burn: 0, dai: 25000}, input: {lgns: 0, dai: 10000}
  };
  const reward = {
    staticClaimable: '0',
    dynamicClaimable: '0',
    turbinePending: '0', // Turbine.claimedBalance: 보상 청구 후 터빈에서 활성 대기 중인 잔액
    locked: '0.305412817482279448',
    claimable: '1.091364997262203141',
    nextUnlockAt: Date.parse('2026-12-01T22:25:36Z')
  };
  const minimumBalance = 0.0001;
  const assets = [
    {address:'0x256EdB652db43E721EC6A12B6b51b6967D3bb8cB', type:'ERC-20', name:'헬릭스 토큰', symbol:'AiLGNS', balance:'7.835331053362245586'},
    {address:'0x4D1D808a081FdAc440703b3765FC61f8028C06B8', type:'ERC-20', name:'롱기누스', symbol:'LGNS', balance:'5000.045967183'},
    {address:'0x83fd06F0846d9D90B3016bF670Efe2E0B11cDe14', type:'ERC-20', name:'다이 스테이블코인', symbol:'DAI', balance:'192.998858670347949033'},
    {address:'0x77E6ab1C5557FD456b0656304E0e5c02a6d7DcCA', type:'ERC-721', name:'동적 보상 용량 NFT', symbol:'HPNFT', balance:'5'},
    {address:'0x58839f46bd0E3F4494E2BEB8ca93Da9352208615', type:'ERC-721', name:'어웨이크 거버넌스 NFT', symbol:'AWAKE NFT', balance:'2'}
  ];
  const visibleAssets = assets.filter(asset => Number(asset.balance) >= minimumBalance);
  const pools = [
    {name:'AiLGNS / DAI', unitDai:60.205722917561, direct:'0', deposited:'0', supply:'1148151.503332074121929155', votes:'34.525492587932692271', score:1910, scoreCap:0, eligible:false, incentives:[['28','DAI']]},
    {name:'AiLGNS / LGNS', unitDai:664918.457542705628, direct:'0', deposited:'0', supply:'60.477691608269865893', votes:'2382.339798711971152716', score:5906, scoreCap:5000, eligible:true, incentives:[['0.059001','AiLGNS']]},
    {name:'AiLGNS / gLGNS', unitDai:17138.500415234240, direct:'0', deposited:'0', supply:'203.183937642192253814', votes:'592.201440168701922777', score:2981, scoreCap:0, eligible:true},
    {name:'AiLGNS / USDT', unitDai:151755195.442525084658, direct:'0', deposited:'0', supply:'0.042336225174844462', votes:'2.8463915519230769', score:2000, scoreCap:0, eligible:false},
    {name:'AiLGNS / A', unitDai:151.413057275056, direct:'0', deposited:'0', supply:'85237.762362048203178553', votes:'21.223837757692307667', score:1910, scoreCap:0, eligible:false}
  ];
  // 이 지갑의 LP 게이지 보상은 5개 풀 모두 0으로 읽었다(데이터-검증표 '내 유동성').
  // 투표 인센티브의 청구 상태는 읽지 않았으므로 null(미확인)이다. incentives는 풀 전체 값이라 지갑 값으로 쓰지 않는다.
  for (const pool of pools) Object.assign(pool, {gaugeReward:'0', voteIncentive:null});

  // unitDai = 2 × AiLGNS reserve × AiLGNS/DAI spot ÷ LP supply at the same block.
  const css = `
    :host{display:block;min-width:0;color:var(--text-strong,#1e2a23);font:15px/1.5 system-ui,-apple-system,'Apple SD Gothic Neo',sans-serif;font-variant-numeric:tabular-nums;--card-bg:var(--surface-card,#f2f5f7);--border:var(--border-card,#d7dfd9);--sub:var(--text-secondary,#52615a);--accent:#47751f}
    @media(prefers-color-scheme:dark){:host{color:var(--text-strong,#f4f8f3);--card-bg:var(--surface-card,#0e1913);--border:var(--border-card,#293a2e);--sub:var(--text-secondary,#a6b5aa);--accent:#a0e45c}}
    *{box-sizing:border-box}article{background:var(--card-bg);border:1px solid var(--border);border-radius:4px;padding:17px 18px;container-type:inline-size}
    h2,h3,h4,p,dl,dd{margin:0}h2{font-size:16px;font-weight:650}h3{font-size:16px}h4{font-size:14px}
    small,.sub,dt{font-size:13px;color:var(--sub)}small{display:block}
    button,a{font:inherit;color:inherit}button{cursor:pointer}a{color:var(--accent);text-underline-offset:3px}
    button:focus-visible,a:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
    .top{margin:8px 0}.number{font-weight:720;font-size:clamp(23px,8cqw,32px);line-height:1.15;letter-spacing:-.045em}
    .number span{font-size:13px;letter-spacing:0;color:var(--sub);font-weight:600;margin-left:3px}
    .power-top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;column-gap:clamp(12px,5cqw,28px);margin:10px 0}
    .power-top anubis-power-plasma{justify-self:center}.power-top .number{margin:3px 0 5px;font-size:clamp(20px,7.4cqw,32px)}.power-top small+small{margin-top:2px}
    .power-total{border-top:1px solid var(--border);padding-top:9px}.power-total dl{display:grid;grid-template-columns:1fr 1fr;column-gap:clamp(18px,14cqw,64px);max-width:380px;margin-inline:auto}.power-total dl div{justify-self:center}
    .power-total dl div{display:grid;gap:1px}.power-total dt{font-size:12px}.power-total dd{font-size:14px;text-align:left}
    dl{display:grid;gap:5px;margin-top:6px}dl>div{display:flex;justify-content:space-between;gap:8px}
    dd{font-weight:650;text-align:right;overflow-wrap:anywhere}dt{align-self:center}
    .list{border-top:1px solid var(--border);padding-top:6px;margin-top:9px}
    .summary-heading .card-detail-trigger{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:44px;padding:0;border:0;background:none;text-align:start}
    .power-head .card-detail-trigger{flex:none;display:grid;place-items:center;width:44px;min-height:44px;padding:0;border:0;background:none}
    .snapshot{margin-top:8px;font-size:12px}.foot{font-size:12px;margin-top:15px;color:var(--sub)}
    section>section+section{margin-top:16px;padding-top:13px;border-top:1px solid var(--border)}
    section h3+h4,section h3+p,section h3+small{margin-top:5px}.body-copy{margin-top:6px;font-size:13px;color:var(--sub)}
    .asset{padding-block:5px;border-bottom:1px solid var(--border);gap:4px;flex-wrap:wrap}.asset dd{margin-left:auto}.asset a{font-weight:600}
    .ticker-list{margin:5px 0}.ticker-list .asset{align-items:center;min-height:36px;flex-wrap:nowrap}.ticker{display:inline-flex;align-items:center;gap:9px;font-weight:650;color:inherit}.ticker img{width:24px;height:24px;object-fit:contain}
    .pool-mark-list{display:inline-flex;align-items:center;flex-wrap:wrap;gap:3px;flex:none}
    .pool-mark-list img{width:19px;height:19px;object-fit:contain}
    .pool-title{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px}
    .liquidity-lead{display:flex;align-items:center;flex-wrap:wrap;gap:6px;justify-content:space-between;margin-top:8px}
    .liquidity-lead .snapshot{margin:0}
    .pool-catalog>summary{cursor:pointer;min-height:44px;padding-block:12px;border-top:1px solid var(--border);font-size:14px;font-weight:650}
    .pool-catalog>.pool{margin:0 0 10px;padding:12px 14px;border:1px solid var(--border);border-radius:9px;background:var(--detail-fill,var(--card-bg))}
    .pool-empty{font-weight:600}.pool-pending{font-size:13px;color:var(--sub)}
    .table-wrap{overflow-x:auto;margin-top:5px}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:left;padding:6px 4px;border-bottom:1px solid var(--border)}
    th{font-weight:600;color:var(--sub)}td:not(:first-child),thead th:not(:first-child){text-align:right}tbody th{color:inherit}
    .action{display:inline-block;padding:6px 10px;min-height:36px;margin-top:8px;border:1px solid var(--border);border-radius:4px;background:var(--card-bg);font-weight:600;font-size:13px}
    .timer{font-weight:650;color:var(--accent)}
    .power-visual{display:grid;grid-template-columns:minmax(0,1fr);justify-self:center;width:min(100%,256px)}
    @media(max-width:700px){.power-visual{width:min(100%,168px)}}
    .power-head{display:flex;align-items:center;min-height:44px;cursor:pointer}.power-head h2{margin-inline-end:auto}
    .look-open{flex:none;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:5px;background:none;color:var(--sub);touch-action:manipulation}
    .look-open svg{display:block;width:20px;height:20px}.look-open:hover,.look-open[aria-expanded="true"]{color:var(--accent)}
    .look{display:flex;cursor:default}
    .look label{position:relative;display:grid;place-items:center;min-width:44px;min-height:44px;padding:0 8px;border-radius:5px;font-size:14px;font-weight:650;white-space:nowrap;color:var(--sub);cursor:pointer;touch-action:manipulation}
    .look label:hover{color:inherit}.look label:has(:checked){color:var(--accent)}
    .look label:has(:checked)::after{content:'';position:absolute;inset:auto 8px 7px;border-bottom:2px solid currentColor}
    .look input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
    .look label:has(:focus-visible){outline:3px solid var(--accent);outline-offset:-3px}
    @container(max-width:225px){.power-head{flex-wrap:wrap}.look{order:1;flex:1 0 100%;flex-wrap:wrap;justify-content:flex-end;margin-block:10px 0}}
    .power-total:empty{display:none}
    .ratio{background:var(--border);display:flex;height:10px;margin-bottom:8px;border:1px solid var(--border);border-radius:5px;overflow:hidden}
    .dot{display:inline-block;width:9px;height:9px;margin-right:5px;border:1px solid var(--border);border-radius:50%}
    .power-total dd small{display:inline;font-size:12px}
    .claim-row{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:8px;container-type:inline-size}
    .claim-row .number{font-size:clamp(21px,6.4vw,28px);white-space:nowrap}
    .claim-row .claim{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:44px;padding:6px 8px;border:1px solid color-mix(in srgb,#7752d6 56%,var(--card-bg));border-radius:6px;background:color-mix(in srgb,#7752d6 12%,var(--card-bg));color:inherit;font-size:13px;font-weight:650;text-decoration:none;white-space:nowrap}
    .claim-row .claim:hover{background:color-mix(in srgb,#7752d6 21%,var(--card-bg))}
    .claim img{width:24px;height:24px;border-radius:4px;padding:2px;background:#f6f2ff}
    .claim .external{font-size:14px;line-height:1}
    @container(max-width:275px){.claim-row .number span{display:block;margin:2px 0 0;font-size:12px}}
    article.ve-lock{padding:13px 15px}article.ve-lock .number{margin:4px 0;font-size:clamp(20px,7cqw,26px)}
    [hidden]{display:none!important}
    @container(max-width:270px){.power-top{grid-template-columns:minmax(0,1fr);gap:10px}.number span{font-size:12px}.power-total dl{column-gap:18px}.power-total dd{font-size:13px}}
    article.power{max-width:440px;margin-inline:auto;padding:14px 15px}
  `;

  function element(tag, value, className) {
    const node = document.createElement(tag);
    if (value !== null) node.textContent = value;
    if (className) node.className = className;
    return node;
  }

  function amount(value, max = 4) {
    return new Intl.NumberFormat('ko-KR', {maximumFractionDigits:max}).format(value);
  }

  function quantity(value, unit) {
    const small = Number(value) > 0 && Number(value) < minimumBalance;
    return (small ? '<' + amount(minimumBalance) : amount(value)) + ' ' + unit;
  }

  function dateTime(ms) {
    const time = element('time', kst.format(ms) + ' KST');
    time.dateTime = new Date(ms).toISOString();
    return time;
  }

  function link(label, url) {
    const node = element('a', label);
    node.href = url;
    node.target = '_blank';
    node.rel = 'noreferrer';
    return node;
  }

  function rows(items) {
    const list = element('dl', null);
    for (const [label, value] of items) {
      const row = element('div', null);
      const term = element('dt', label);
      const data = element('dd', value);
      row.append(term, data);
      list.append(row);
    }
    return list;
  }

  function large(value, unit) {
    const node = element('p', value + ' ', 'number');
    node.append(element('span', unit));
    return node;
  }

  function display(title, isDetail) {
    const host = element('div', null);
    const content = element(isDetail ? 'section' : 'article', null);
    content.setAttribute('aria-label', title);
    host.attachShadow({mode:'open'}).append(element('style', css + (isDetail ? '' : window.AnubisCardArrow.css)), content);
    return [host, content];
  }

  function detailButton(id, title, showTitle = true) {
    const btn = element('button', showTitle ? title : null, 'card-detail-trigger');
    btn.type = 'button';
    btn.setAttribute('aria-label', title + ' 상세 보기');
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.onclick = () => window.dispatchEvent(new CustomEvent('anubis-card-detail', {detail:id}));
    btn.append(window.AnubisCardArrow.icon());
    return btn;
  }

  function blockNote() {
    const note = element('small', '아누비스 · ', 'foot');
    note.append(link('블록 ' + block.toLocaleString('ko-KR'), explorer + '/block/' + block), ' · ', dateTime(takenAt));
    return note;
  }

  function drawPower(card) {
    loadPowerScene();
    const top = element('div', null, 'power-top');
    const metric = element('div', null);
    const daiValue = amount(power.active / 2.5, 0);
    metric.append(element('small', '활성'), element('p', whole(power.active), 'number'),
      element('small', '평가액 약 ' + daiValue + ' DAI'), element('small', '활성 대기 ' + whole(power.pending)));
    const scene = element('anubis-power-plasma', null);
    scene.setAttribute('aria-hidden', 'true');
    scene.powerSnapshot = {active: power.active, ...power.issued, pendingBurn: 0, pendingDai: 0};
    const visual = element('div', null, 'power-visual');
    visual.append(scene);
    const head = element('div', null, 'power-head');
    const title = card.querySelector('h2');
    title.replaceWith(head);
    const detail = detailButton('power', 'Power', false);
    head.append(title, ...lookPicker(scene, head), detail);
    head.onclick = event => {
      if (!event.target.closest('button,.look')) {
        detail.focus({preventScroll:true});
        detail.click();
      }
    };
    top.append(visual, metric);
    card.append(top, originBar(power));
  }

  function whole(value) {
    return Math.trunc(Number(value)).toLocaleString('ko-KR');
  }

  // 어느 화면에서 mount 하든 장면 요소가 준비되게 한다.
  function loadPowerScene() {
    if (customElements.get('anubis-power-plasma') || document.querySelector('script[src*="power-review.js"]')) return;
    const script = document.createElement('script');
    script.src = new URL('power-review.js', assetRoot).href;
    document.head.append(script);
  }

  const looks = [['plasma', '플라즈마'], ['galaxy', '은하']];
  const lookKey = 'anubis-power-look';
  let savedLook = 'plasma';
  try { if (localStorage.getItem(lookKey) === 'galaxy') savedLook = 'galaxy'; } catch {}

  const gear = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';

  function lookPicker(scene, head) {
    const opener = element('button', null, 'look-open');
    opener.type = 'button';
    opener.innerHTML = gear;
    opener.setAttribute('aria-label', 'Power 화면 설정');
    opener.setAttribute('aria-expanded', 'false');
    opener.setAttribute('aria-controls', 'power-look');
    const panel = element('div', null, 'look');
    panel.id = 'power-look';
    panel.setAttribute('role', 'radiogroup');
    panel.setAttribute('aria-label', 'Power 화면');
    panel.hidden = true;
    scene.setAttribute('look', savedLook);
    for (const [look, label] of looks) {
      const choice = element('input', null);
      choice.type = 'radio';
      choice.name = 'power-look';
      choice.value = look;
      choice.checked = look === savedLook;
      choice.onchange = () => {
        savedLook = look;
        try { localStorage.setItem(lookKey, look); } catch {}
        scene.setAttribute('look', look);
      };
      const row = element('label', null);
      row.append(choice, label);
      panel.append(row);
    }

    let listening = null;
    function open() {
      panel.hidden = false;
      opener.setAttribute('aria-expanded', 'true');
      listening = new AbortController();
      const options = {capture:true, signal:listening.signal};
      document.addEventListener('keydown', event => {
        if (!head.isConnected) return close(false);
        if (event.key !== 'Escape') return;
        event.preventDefault();
        event.stopPropagation();
        close(true);
      }, options);
      document.addEventListener('pointerdown', event => {
        const path = event.composedPath();
        if (!path.includes(panel) && !path.includes(opener)) close(false);
      }, options);
      panel.querySelector(':checked').focus({preventScroll:true});
    }
    function close(restore) {
      const focused = panel.contains(panel.getRootNode().activeElement);
      listening?.abort();
      listening = null;
      panel.hidden = true;
      opener.setAttribute('aria-expanded', 'false');
      if (restore || focused) opener.focus({preventScroll:true});
    }
    opener.onclick = () => panel.hidden ? open() : close(true);
    panel.onkeydown = event => {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      close(true);
    };
    // Tab으로 설정 밖에 나가면 닫는다. 초점을 다시 끌어오지 않는다.
    head.addEventListener('focusout', event => {
      if (!panel.hidden && event.relatedTarget && !head.contains(event.relatedTarget)) close(false);
    });
    // 보이는 순서대로: 제목 · 선택지 · 톱니.
    return [panel, opener];
  }

  function originBar({active, activeByOrigin}) {
    const section = element('section', null, 'power-total');
    const burn = activeByOrigin?.burn;
    const dai = activeByOrigin?.dai;
    if (!Number.isFinite(active) || active <= 0 ||
        ![burn, dai].every(n => Number.isFinite(n) && n >= 0) ||
        Math.abs(burn + dai - active) > Number.EPSILON * active * 4) return section;
    section.setAttribute('aria-label', '활성 Power 구성비');
    const bar = element('div', null, 'ratio');
    bar.setAttribute('aria-hidden', 'true');
    section.append(bar);
    const list = element('dl', null);
    const burnTenths = Math.round(burn / active * 1000);
    for (const [label, value, share, color] of [
      ['LGNS 소각', burn, burnTenths / 10, '#FFAE5C'],
      ['DAI 진입', dai, (1000 - burnTenths) / 10, '#6FE3C0']
    ]) {
      if (value > 0) {
        const fill = element('i', null);
        fill.style.width = (value / active * 100) + '%';
        fill.style.background = color;
        bar.append(fill);
      }
      const item = element('div', null);
      const term = element('dt', null);
      const dot = element('i', null, 'dot');
      dot.style.background = color;
      term.append(dot, label);
      item.append(term, element('dd', amount(share, 1) + '%'));
      list.append(item);
    }
    section.append(list);
    return section;
  }

  // ve 잠금: 카드목록.js 의 ve-lock 과 같은 값. 상세는 검토판의 기존 상세를 그대로 쓴다.
  function drawVeLock(card) {
    card.append(large('5.9161', 'AiLGNS 잠금'), element('small', '일반 6건 · 영구 0건'),
      element('small', '해제 후 미수령 0.0480 AiLGNS'));
  }

  function tokenSymbol(symbol) {
    const image = element('img', null);
    image.alt = '';
    image.src = new URL('심볼/symbol-' + symbol.toLowerCase() + '.webp', assetRoot).href;
    return image;
  }

  function poolMarks(symbols) {
    const list = element('span', null, 'pool-mark-list');
    list.setAttribute('aria-hidden', 'true');
    list.append(...symbols.map(tokenSymbol));
    return list;
  }

  function ticker(asset, linked) {
    const label = linked ? link(asset.symbol, explorer + '/token/' + asset.address) : element('span', asset.symbol);
    label.className = 'ticker';
    if (asset.type === 'ERC-20') label.prepend(tokenSymbol(asset.symbol));
    return label;
  }

  function assetList(items, linked) {
    const list = element('dl', null, 'ticker-list');
    for (const asset of items) {
      const row = element('div', null, 'asset');
      const name = element('dt', null);
      name.append(ticker(asset, linked));
      row.append(name, element('dd', amount(asset.balance)));
      list.append(row);
    }
    return list;
  }

  function drawBalances(card) {
    const tokens = visibleAssets.filter(asset => asset.type === 'ERC-20');
    const nftCount = visibleAssets.length - tokens.length;
    if (tokens.length) card.append(assetList(tokens, false));
    if (nftCount) card.append(element('small', '보유 NFT ' + nftCount + '종', 'snapshot'));
    if (!visibleAssets.length) card.append(element('small', '표시할 잔액이 없습니다.'));
  }

  function showBalances(panel) {
    if (visibleAssets.length) panel.append(assetList(visibleAssets, true));
    else panel.append(element('p', '표시 기준에 해당하는 잔액이 없습니다.', 'body-copy'));
    panel.append(link('탐색기에서 보유 자산 확인', explorer + '/address/' + wallet), blockNote());
  }

  function formatCountdown(seconds) {
    return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map(n => String(n).padStart(2, '0')).join(':');
  }

  function secondsUntil(unlockAt, now) {
    return Math.max(0, Math.ceil((unlockAt - now) / 1000));
  }

  function timerText(node, unlockAt) {
    function update() {
      const left = secondsUntil(unlockAt, Date.now());
      // 예정 시각이 지났다고 해제·수령 가능으로 보지 않는다. 그 뒤의 상태는 읽지 않았다.
      node.textContent = left > 0 ? formatCountdown(left) + ' 남음' : '예정 시각 지남 · 해제 여부 미확인';
      return left;
    }
    if (!update()) return;
    const interval = window.setInterval(() => {
      if (!node.isConnected || !update()) window.clearInterval(interval);
    }, 1000);
  }

  function showPower(panel) {
    const activation = element('section', null);
    activation.append(element('h3', '활성 가능 보상'), rows([
      ['정적 보상', quantity(reward.staticClaimable, 'AiLGNS')],
      ['동적 보상', quantity(reward.dynamicClaimable, 'AiLGNS')]
    ]));
    const waiting = element('section', null);
    waiting.append(element('h3', '터빈 대기'), rows([
      ['활성 대기', quantity(reward.turbinePending, 'AiLGNS')],
      ['해제 대기', quantity(reward.locked, 'AiLGNS')]
    ]));
    const receipt = element('section', null);
    const claimRow = element('div', null, 'claim-row');
    const claim = link('공식 앱에서 수령', turbineClaimUrl);
    claim.className = 'claim';
    claim.dataset.turbineClaim = '';
    const mark = element('img', null);
    mark.src = helixMark;
    mark.alt = '';
    const external = element('span', '↗', 'external');
    external.setAttribute('aria-hidden', 'true');
    claim.prepend(mark);
    claim.append(external);
    claimRow.append(large(amount(reward.claimable), 'AiLGNS'), claim);
    receipt.append(element('h3', '터빈 수령'),
      element('small', '12월 1일 조회 때 수령 가능했던 양입니다. 지금 양은 공식 앱에서 확인하세요.'), claimRow);
    if (reward.nextUnlockAt) addUnlockTimer(waiting, reward.nextUnlockAt);
    const history = element('section', null);
    history.append(element('h3', '누적 진입'), rows([
      ['LGNS 소각', quantity(power.input.lgns, 'LGNS')],
      ['소각으로 발행', quantity(power.issued.burn, 'Power')],
      ['DAI 진입', quantity(power.input.dai, 'DAI')],
      ['DAI로 발행', quantity(power.issued.dai, 'Power')]
    ]));
    panel.append(history, activation, waiting, receipt);
  }

  function addUnlockTimer(section, unlockAt) {
    const note = element('p', '다음 해제 · ', 'body-copy');
    const live = element('span', null, 'timer');
    live.dataset.countdown = '';
    note.append(live);
    timerText(live, unlockAt);
    section.append(note);
  }

  function lpValue(units, unitPrice) {
    if (units == null || !Number.isFinite(Number(units)) || Number(units) < 0) return null;
    if (Number(units) === 0) return 0;
    return Number.isFinite(unitPrice) && unitPrice > 0 ? Number(units) * unitPrice : null;
  }

  function sumKnown(values) {
    return values.every(value => value !== null) ? values.reduce((a,b) => a + b, 0) : null;
  }

  function portfolio() {
    const entries = pools.map(pool => {
      const direct = lpValue(pool.direct, pool.unitDai);
      const staked = lpValue(pool.deposited, pool.unitDai);
      return {pool, direct, staked, value:sumKnown([direct, staked])};
    });
    return {
      held: entries.filter(({pool}) => Number(pool.direct) > 0 || Number(pool.deposited) > 0),
      total: sumKnown(entries.map(entry => entry.value)),
      staked: sumKnown(entries.map(entry => entry.staked))
    };
  }

  function daiAmount(value) {
    return value > 0 && value < 0.01 ? '<0.01' : amount(value, 2);
  }

  function hasAmount(value) {
    return value != null && value !== '' && Number.isFinite(Number(value)) && Number(value) >= 0;
  }

  function known(value, unit) {
    return hasAmount(value) ? quantity(value, unit).trim() : '미확인';
  }

  function drawLiquidity(card) {
    const {held, total, staked} = portfolio();
    const lead = element('div', null, 'liquidity-lead');
    const poolTokens = [...new Set(pools.flatMap(pool => pool.name.split(' / ')))];
    lead.append(element('small', '총 LP 가치', 'snapshot'), poolMarks(poolTokens));
    card.append(lead,
      large(total === null ? '집계 중' : daiAmount(total), total === null ? '' : 'DAI'),
      rows([['게이지 스테이킹', staked === null ? '미확인' : daiAmount(staked) + ' DAI'],
        ['보유 풀', (total === null ? '확인된 ' : '') + held.length + '개']]));
  }

  function positionShare(pool) {
    if (pool.direct == null || pool.deposited == null || !(Number(pool.supply) > 0)) return null;
    return (Number(pool.direct) + Number(pool.deposited)) / Number(pool.supply);
  }

  function poolSection(pool) {
    const section = element('section', null, 'pool');
    const heading = element('h4', null, 'pool-title');
    heading.append(poolMarks(pool.name.split(' / ')), element('span', pool.name));
    section.append(heading, rows([
      ['지갑 LP', known(pool.direct, 'LP')],
      ['게이지 예치', known(pool.deposited, 'LP')],
      ['LP 게이지 보상', known(pool.gaugeReward, '')],
      ['내 투표 인센티브', known(pool.voteIncentive, '')]
    ]));
    return section;
  }

  function showLiquidity(panel) {
    const {held, total} = portfolio();
    const active = pools.filter(pool =>
      [pool.direct, pool.deposited, pool.gaugeReward, pool.voteIncentive].some(value => Number(value) > 0));
    if (active.length) {
      panel.append(element('h3', '내 풀'), ...active.map(poolSection));
    } else {
      const positionsKnown = pools.every(pool => hasAmount(pool.direct) && hasAmount(pool.deposited));
      panel.append(element('p', positionsKnown ? '보유하거나 예치한 LP가 없습니다.' : '보유·예치 내역을 확인 중입니다.', 'pool-empty'));
    }
    const pendingRewards = [
      ['LP 게이지 보상', 'gaugeReward'], ['투표 인센티브', 'voteIncentive']
    ].filter(([, field]) => pools.some(pool => !hasAmount(pool[field])));
    if (pendingRewards.length) {
      panel.append(element('p', pendingRewards.map(([label]) => label).join(' · ') + ' 미확인', 'pool-pending'));
    }
    const others = pools.filter(pool => !active.includes(pool));
    if (others.length) {
      const list = element('details', null, 'pool-catalog');
      list.append(element('summary', (active.length ? '그 외 풀' : '전체 풀') + ' ' + others.length + '개'), ...others.map(poolSection));
      panel.append(list);
    }
    if (held.length && total !== null && held.every(entry => positionShare(entry.pool) !== null)) {
      const largest = held.reduce((a,b) => positionShare(a.pool) >= positionShare(b.pool) ? a : b);
      panel.append(incentiveReview(largest.pool));
    }
    panel.append(blockNote());
  }

  function incentiveReview(pool) {
    const rank = 1 + pools.filter(item => item.eligible && Number(item.votes) > Number(pool.votes)).length;
    const eligibleCount = pools.filter(item => item.eligible).length;
    const section = element('section', null);
    section.append(element('h3', '내 최대 지분 · ' + pool.name),
      rows([['내 지분', quantity(positionShare(pool) * 100, '%')],
        ['에포크 10 득표',amount(pool.votes, 2) + '표'],
        ['자격을 갖춘 풀 중 득표 순위', pool.eligible ? eligibleCount + '개 중 ' + rank + '위' : '풀 자격 대기'],
        ['HealthScore',amount(pool.score, 0)], ['헬스 기준 배출 상한',amount(pool.scoreCap / 100, 2) + '%']]));
    const cta = element('button', '인센티브 추가 검토', 'action');
    cta.type = 'button';
    cta.dataset.incentive = '';
    cta.setAttribute('aria-expanded', 'false');
    cta.setAttribute('aria-controls', 'incentive-review');
    const review = element('div', null, 'body-copy');
    review.id = 'incentive-review';
    review.dataset.incentivePanel = '';
    review.hidden = true;
    const deadline = element('p', '에포크 10 추가 마감 · ', 'body-copy');
    deadline.append(dateTime(incentiveDeadline));
    const incentives = pool.incentives?.map(([value, unit]) => quantity(value, unit)).join(' · ');
    review.append(element('h4', pool.name + ' · 검토 항목'),
      rows([['기존 투표 인센티브 · 기준 블록', incentives || '미확인']]), deadline,
      element('p','추가한 거버넌스 인센티브는 이 풀에 투표한 지갑에 배분됩니다. 추가 금액과 투표수는 HealthScore에 산입되지 않습니다.','body-copy'),
      element('p','추가 전 공식 화면에서 에포크와 풀 자격을 다시 확인하세요.','body-copy'),
      link('공식 Gauge에서 확인 ↗', helix + '/#/gauge'));
    cta.onclick = () => {
      review.hidden = !review.hidden;
      cta.setAttribute('aria-expanded', String(!review.hidden));
    };
    section.append(cta, review);
    return section;
  }

  const views = {
    power: ['Power', drawPower, showPower],
    've-lock': ['내 ve 잠금', drawVeLock, null],
    balances: ['내 지갑 잔액', drawBalances, showBalances],
    liquidity: ['내 유동성', drawLiquidity, showLiquidity]
  };

  function render(card, isDetail) {
    const id = card.id === 'pool-positions' ? 'liquidity' : card.id;
    const view = views[id];
    if (!view) return null;
    const [title, draw, details] = view;
    if (isDetail && !details) return null;
    const [host, surface] = display(title, isDetail);
    if (isDetail) {
      details(surface);
    } else {
      surface.classList.add(id);
      const heading = element('h2', id === 'power' ? title : null, 'summary-heading');
      if (id !== 'power') heading.append(detailButton(id, title));
      surface.append(heading);
      draw(surface);
    }
    return host;
  }

  window.AnubisWallet = {
    mount: card => render(card, false),
    details: card => render(card, true)
  };
})();

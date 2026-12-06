// Review adapters for cards in the 2026-12-01 wallet snapshot.
(() => {
  'use strict';
  const assetRoot = new URL('.', document.currentScript.src);
  const css = `
    :host{display:block;min-width:0;container-type:inline-size;--bg:#f2f5f7;--fg:#1e2a23;--sub:#52615a;--muted:#85938b;--border:#d7dfd9;--accent:#47751f;--chart:#9cae9f;font:15px/1.5 system-ui,-apple-system,'Apple SD Gothic Neo',sans-serif;font-variant-numeric:tabular-nums}
    @media(prefers-color-scheme:dark){:host{--bg:#0e1913;--fg:#f4f8f3;--sub:#a6b5aa;--muted:#88998e;--border:#293a2e;--accent:#a0e45c;--chart:#637a6b}}
    *{box-sizing:border-box} article{color:var(--fg);background:var(--bg);border:1px solid var(--border);border-radius:4px;padding:19px 22px}
    h2,p,dl,dd{margin:0} h2{font-size:16px;font-weight:650} small,.sub,dt{font-size:13px;color:var(--sub)}
    .row,header,.split{display:flex;align-items:center;justify-content:space-between;gap:12px}.split{align-items:flex-start}
    button,a{font:inherit;color:inherit} button{cursor:pointer} :focus-visible{outline:3px solid var(--accent);outline-offset:2px}
    .summary-heading .card-detail-trigger{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:44px;padding:0;border:0;background:none;text-align:start}
    .voting-summary{padding:15px 18px;background:var(--surface-card,var(--bg));border-color:var(--border-card,var(--border));color:var(--text-strong,var(--fg));border-radius:12px}
    .voting-summary header{align-items:center}.voting-summary h2{font-size:15px}
    .vote-weight{display:flex;align-items:baseline;gap:10px}.vote-weight .num{font-size:clamp(23px,6cqi,31px);line-height:1.2}
    .vote-metrics{display:flex;flex-wrap:wrap;justify-content:flex-start;gap:8px clamp(8px,4cqi,14px);margin-top:11px;padding-top:10px;border-top:1px solid var(--border-card,var(--border))}
    .vote-metrics dt,.vote-weight>small{font-size:12px;color:var(--text-secondary,var(--sub))}.vote-metrics dd{font-variant-numeric:tabular-nums;font-size:16px}.vote-metrics dd small{margin-left:3px;font-size:10px}.vote-metrics>div:last-child b{color:var(--text-accent,var(--accent))}

    .num{font-weight:700;font-size:28px;line-height:1.3;letter-spacing:-.035em}.num small{margin-left:4px;font-weight:500}
    .major{margin-top:9px} .major small{display:block} .data{display:grid;gap:7px;margin-top:14px}.data>div{display:flex;justify-content:space-between;gap:9px}.data dd{text-align:right;font-weight:600}
    .identity{display:flex;align-items:center;gap:14px}.identity strong{font-size:20px}.avatar,.bell{display:grid;place-items:center;width:46px;height:46px;border-radius:50%}.avatar{background:#b39ddb;color:#1f261a}.bell{width:40px;height:40px;background:none;border:1px solid var(--border);color:var(--accent);margin-left:auto}
    .single{max-width:310px;min-height:96px;border-radius:12px;display:grid;align-content:center;gap:3px}.single h2{font-size:14px;font-weight:550;color:var(--sub)}.single .num{font-size:24px}
    .grade{padding:0}.grade header,.ranking,.conditions{padding-inline:20px}.grade header{padding-top:18px}.ranking{display:flex;align-items:center;justify-content:space-between;gap:14px;padding-block:20px}.rank{display:flex;align-items:center;gap:10px;white-space:nowrap}.rank b{font-size:38px;line-height:1.2}.rank span{color:var(--sub)}.rank strong{font-size:25px;font-weight:500}
    .ve{text-align:right}.ve b{font-size:20px}.ve small{display:block}.track{height:4px;background:var(--border);border-radius:5px;overflow:hidden}.track i{display:block;height:100%;border-radius:inherit;background:var(--accent)}.ve .track{margin:5px 0}
    .conditions{border-top:1px solid var(--border);padding-block:16px}.conditions h2{font-size:15px}.condition{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:baseline;gap:4px 12px;margin-top:14px;font-size:14px}.amount,.pct{text-align:right}.pct{font-weight:650;min-width:58px}.condition .track{grid-column:1/-1}.name small{font-size:10px;display:block}
    .chart{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px}.bar{border:0;background:none;color:var(--sub);font-size:12px;padding:4px 0;min-height:89px;display:flex;flex-direction:column;gap:5px;justify-content:flex-end;align-items:center}.bar i{width:55%;max-width:32px;background:var(--chart);border-radius:3px 3px 0 0}.bar[aria-pressed=true] i,.bar:hover i,.bar:focus-visible i{background:var(--accent)}.bar[aria-pressed=true]{color:var(--fg);font-weight:bold}.plot{position:relative;margin-top:5px}
    .tip{position:absolute;z-index:1;bottom:calc(100% - 1px);left:0;background:var(--bg);border:1px solid var(--border);padding:9px 12px;border-radius:7px;box-shadow:0 4px 18px #0003;pointer-events:none;font-size:12px}.tip strong,.tip span{display:block}.tip[hidden]{display:none}.day{border-top:1px solid var(--border);margin-top:8px;padding-top:9px}.day .data{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:5px}.day .data>div,.day .data dd{display:block;text-align:left}
    .power-body{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:14px;align-items:center;margin:16px 0}.power-body img{display:block;width:100%;border-radius:4px}.power-body small,.power-body b{display:block}.power dl{padding-top:12px;border-top:1px solid var(--border);display:flex;justify-content:space-between;gap:6px}.power dl>div{display:block}.power dt{font-size:12px}.power dd{text-align:left}
    @container(max-width:430px){.condition{grid-template-columns:1fr auto}.condition .amount{grid-column:1/-1;grid-row:2;text-align:left}.condition .pct{grid-column:2;grid-row:1}.name small{display:inline;margin-left:5px}.power-body .num{font-size:22px}}
    @container(max-width:310px){article{padding:14px}.grade{padding:0}.grade header,.ranking,.conditions{padding-inline:14px}.ranking{gap:7px}.rank{gap:5px}.rank b{font-size:30px}.ve b{font-size:16px}.bar{font-size:10px}.day dd{font-size:13px}}
  `;
  const daily = [["11/25", 0.01495462522944109, 0.07104743416810287, 0.1925], ["11/26", 0.00654312666419404, 0.02727010145698858, 0.1929], ["11/27", 0.021236870035381793, 0.06009642166751642, 0.1934], ["11/28", 0.038080653627558914, 0.1849653038296613, 0.1941], ["11/29", 0.09210106746258534, 0.48042496090461184, 1.4525], ["11/30", 0.1625733076519088, 0.5118419228446213, 1.4615], ["12/01", 0.00273301536865835, 0.17284305876336806, 1.4695]];
  const activity = [["0D57 팀 · 11건 · 428.92 DAI", "595D 팀 · 8건 · 490.00 DAI"], ["0D57 팀 · 14건 · 3,888.38 DAI", "595D 팀 · 5건 · 348.00 DAI"], ["0D57 팀 · 11건 · 690.84 DAI", "595D 팀 · 3건 · 307.00 DAI"], ["0D57 팀 · 12건 · 4,990.40 DAI", "2786 팀 · 1건 · 200.00 DAI", "595D 팀 · 8건 · 595.79 DAI"], ["0D57 팀 · 4건 · 258.60 DAI", "595D 팀 · 5건 · 413.00 DAI"], ["0D57 팀 · 18건 · 4,160.39 DAI", "2786 팀 · 1건 · 90.00 DAI", "595D 팀 · 2건 · 269.00 DAI"], ["0D57 팀 · 8건 · 918.46 DAI", "2786 팀 · 2건 · 500.97 DAI", "595D 팀 · 4건 · 490.00 DAI"]];
  function make(tag, text, className) {
    const e=document.createElement(tag);
    if(text!=null)e.textContent=text;
    if(className)e.className=className;
    return e;
  }
  function detail(id){window.dispatchEvent(new CustomEvent('anubis-card-detail',{detail:id}));}
  function detailHeading(id,title) {
    const heading=make('h2',null,'summary-heading');
    const button=make('button',title,'card-detail-trigger');
    button.type='button';
    button.setAttribute('aria-label',title+' 상세 보기');
    button.setAttribute('aria-haspopup','dialog');
    button.onclick=()=>detail(id);
    button.append(window.AnubisCardArrow.icon());
    heading.append(button);
    return heading;
  }
  function numeric(value,unit=''){
    const b=make('strong',value,'num');if(unit)b.append(make('small',unit));return b;
  }
  function rows(list){
    const dl=make('dl',null,'data');
    for(const [label,value] of list){const div=make('div');div.append(make('dt',label),make('dd',value));dl.append(div);}
    return dl;
  }
  function drawGrade(a){
    a.className='grade';
    a.innerHTML='<header><h2>P등급 · 승급 조건</h2></header><div class="ranking"><div><small>현재 등급</small><div class="rank"><b>P3</b><span>→</span><strong>P4</strong></div></div><div class="ve"><small>내 ve 평가 가치</small><div><b>$5,256.53</b> <span class="sub">/ $8,000</span></div><div class="track"><i style="width:65.71%"></i></div><small>$2,743.47 부족<br>시세 환산 약 3.0779 AiLGNS</small></div></div><section class="conditions"><div class="row"><h2>팀별 승급 조건</h2><small>2 / 3팀 달성</small></div></section>';
    const zone=a.querySelector('.conditions');
    for(const [suffix,value] of [['A17C',9478397.76],['B204',1596729.89],['C93F',590204.74]]){
      const item=make('div',null,'condition');
      const name=make('b',suffix+' 팀','name');name.append(make('small','주소 예시'));
      const amount=make('span',value.toLocaleString('ko-KR',{minimumFractionDigits:2})+' ','amount');amount.append(make('small','/ 1,500,000 DAI'));
      const pc=value/1500000*100;const track=make('div',null,'track');track.setAttribute('aria-hidden','true');const fill=make('i');fill.style.width=Math.min(100,pc)+'%';track.append(fill);
      item.append(name,amount,make('span',pc.toFixed(2)+'%','pct'),track);zone.append(item);
    }
  }
  function drawReward(a){
    const totals=daily.map(([,growth,network,consensus])=>growth+network+consensus);
    a.append(detailHeading('team-reward','팀 보상'));
    const total=make('div',null,'major');total.append(numeric(totals.reduce((x,y)=>x+y,0).toFixed(4),'AiLGNS'));a.append(total);
    const plot=make('div',null,'plot'),chart=make('div',null,'chart'),tip=make('aside',null,'tip'),day=make('div',null,'day');
    tip.id='activity-tip';tip.setAttribute('role','tooltip');tip.hidden=true;day.setAttribute('aria-live','polite');
    function hover(i){tip.replaceChildren(make('strong',daily[i][0]+' 마감 · 회원 DAI 진입'),...activity[i].map(t=>make('span',t)));tip.hidden=false;}
    function select(i){for(const [n,btn] of Array.from(chart.children).entries()) btn.setAttribute('aria-pressed',String(n===i));
      day.replaceChildren(make('small',daily[i][0]+' · AiLGNS'),rows(['성장','네트워크','합의'].map((t,k)=>[t,daily[i][k+1].toFixed(4)])));
    }
    daily.forEach(([date],i)=>{
      const bar=make('button',null,'bar');bar.type='button';bar.setAttribute('aria-label',date+' · '+totals[i].toFixed(4)+' AiLGNS');bar.setAttribute('aria-describedby',tip.id);
      const fill=make('i');fill.style.height=Math.max(2,totals[i]/Math.max(...totals)*64)+'px';bar.append(fill,make('span',date));bar.onpointerenter=bar.onfocus=()=>hover(i);bar.onpointerleave=bar.onblur=()=>{tip.hidden=true;};bar.onclick=()=>{select(i);hover(i);};
      bar.onkeydown=event=>{if(event.key==='Escape'){tip.hidden=true;event.stopPropagation();}if(['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();event.stopPropagation();chart.children[(i+(event.key==='ArrowRight'?1:6))%7].focus();}};
      chart.append(bar);
    });
    plot.append(tip,chart);a.append(plot,day);select(6);
  }
  function drawPower(a,id){
    a.className='power';a.innerHTML='<header><h2>내 Power</h2></header><div class="power-body"><img alt="개인 Power를 표현한 플라즈마 고리"><div><small>활성 Power</small><b class="num">21,195.06</b><small>평가액 ≈ 8,478 DAI</small><small>활성 대기 0 Power</small></div></div>';
    a.querySelector('img').src=new URL('플라즈마.png',assetRoot).href;
    a.querySelector('h2').replaceWith(detailHeading(id,'내 Power'));
    a.append(rows([['LGNS 소각으로 발행','0 Power'],['DAI 진입으로 발행','25,000 Power']]));
  }
  const nicknameKey = 'anubis-design:nickname-effect';
  const nicknameStyle = `
    @supports (background-clip:text) or (-webkit-background-clip:text) {
      .ag-nickname {
        background-image:var(--ag-nick-gradient,none);
        background-size:220% 100%;
        -webkit-background-clip:text;background-clip:text;
        -webkit-text-fill-color:var(--ag-nick-fill,currentColor);
        animation:var(--ag-nick-motion,none);
      }
    }
    @keyframes ag-nickname-shift {from{background-position:0% 50%}to{background-position:100% 50%}}
    @media(prefers-reduced-motion:reduce){.ag-nickname{animation:none}}
    @media(forced-colors:active){.ag-nickname{background:none;-webkit-text-fill-color:currentColor;animation:none}}
  `;
  const theme = make('style');
  theme.textContent = `
    html[data-nickname-effect] {
      --ag-nick-gradient:linear-gradient(105deg,#9d2753,#864f15,#236d42,#265e9e,#6f3d92,#9d2753);
      --ag-nick-fill:transparent;
      --ag-nick-motion:ag-nickname-shift 6s ease-in-out 2 alternate;
    }
    @media(prefers-color-scheme:dark){html[data-nickname-effect]:not([data-theme="light"]){--ag-nick-gradient:var(--ag-nick-dark)}}
    html[data-nickname-effect]{--ag-nick-dark:linear-gradient(105deg,#ff9dbd,#f3ca80,#8ed8aa,#a6caff,#ddb3ff,#ff9dbd)}
    html[data-nickname-effect][data-theme="dark"]{--ag-nick-gradient:var(--ag-nick-dark)}
    [data-nickname-setting]{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:14px 0;font-size:14px}
    [data-nickname-setting] strong{margin-left:auto}
  ` + nicknameStyle;
  document.head.append(theme);
  function showNicknameEffect(enabled) {
    document.documentElement.toggleAttribute('data-nickname-effect', enabled);
  }
  function readNicknameEffect() {
    try {showNicknameEffect(localStorage.getItem(nicknameKey) === 'on');} catch { /* In-memory preview remains available. */ }
  }
  readNicknameEffect();
  window.addEventListener('storage', event => {
    if (event.key !== nicknameKey && event.key !== null) return;
    readNicknameEffect();
    for (const toggle of document.querySelectorAll('[data-nickname-setting] input')) {
      toggle.checked = document.documentElement.hasAttribute('data-nickname-effect');
    }
  });
  function decorateNickname(node) {node.classList.add('ag-nickname'); return node;}
  function nicknameSetting() {
    const label = make('label');
    label.dataset.nicknameSetting = '';
    const input = make('input'); input.type='checkbox';
    input.checked = document.documentElement.hasAttribute('data-nickname-effect');
    input.onchange = () => {
      showNicknameEffect(input.checked);
      try {localStorage.setItem(nicknameKey,input.checked ? 'on' : 'off');} catch { /* Preview this visit. */ }
    };
    label.append(input,'닉네임 무지개 효과 미리보기',decorateNickname(make('strong','Awake')));
    return label;
  }

  function drawProfile(a,id){
    a.className='identity';
    a.innerHTML='<span class="avatar"><svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 13a6 6 0 1 0 12 0 4 4 0 1 0-8 0 2 2 0 0 0 4 0"/><circle cx="10" cy="13" r="8"/><path d="M2 21h12c4.4 0 8-3.6 8-8V7a2 2 0 1 0-4 0v6M18 3 19.1 5.2M22 3 20.9 5.2"/></svg></span><strong><span>Awake</span> P3</strong><button type="button" class="bell" aria-label="알림" aria-haspopup="dialog"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 9h18c0-1-3-2-3-9M10 20a2 2 0 0 0 4 0"/></svg></button>';
    decorateNickname(a.querySelector('strong span'));
    a.querySelector('button').onclick=()=>detail(id);
  }
  // Epoch 10, Anubis block 20,550,229. Common pool only; the displayed wallet has not voted.
  const voting = {weight:5.916123850961538459, submitted:0, pool:49685.721064, totalVotes:3033.136961};
  function votingValues() {
    const {weight, submitted, pool, totalVotes} = voting;
    const totalIfCast = totalVotes + weight - submitted;
    return {
      weight:weight.toFixed(4), perVote:(pool / totalVotes).toFixed(2),
      projected:(pool * weight / totalIfCast).toFixed(2),
      current:(pool * submitted / totalVotes).toFixed(2)
    };
  }
  function drawVoting(article) {
    const v = votingValues();
    const heading=detailHeading('voting','내 투표권');
    heading.querySelector('button').title='예상 보상 계산 기준';
    const weight=make('div',null,'vote-weight');
    weight.append(numeric(v.weight,'표'), make('small','미투표'));
    const metrics=make('dl',null,'vote-metrics');
    for(const [label,value] of [['1표당 예상', v.perVote], ['현재 제출분',v.current], ['전부 투표 시 예상',v.projected]]){
      const row=make('div'), amount=make('dd');
      amount.append(make('b',value),make('small','DAI')); row.append(make('dt',label),amount);metrics.append(row);
    }
    article.className='voting-summary'; article.append(heading,weight,metrics);
  }

  function organizationManagement(){
    const host=make('div',null,'anubis-preview'), shadow=host.attachShadow({mode:'open'});
    const card=make('article'), list=make('ul',null,'management-list');
    card.setAttribute('aria-label','조직 관리');
    const items=[
      ['<circle cx="12" cy="8" r="5"/><path d="m8.3 12-2 9 5.7-3 5.7 3-2-9M10 8.5l2-2 2 2"/>','승급 임박','판정 미확인','조직관리.html#promotion','up'],
      ['<path d="m12 3 8 3v5c0 5-3.3 8-8 10-4.7-2-8-5-8-10V6zM12 8v7m-3-3 3 3 3-3"/>','강등 주의','판정 미확인','조직관리.html#retention','down'],
      ['<path d="m2 16 5-3h4l2 1h4a1.5 1.5 0 0 1 0 3h-6m6 0 4-3a1.2 1.2 0 0 1 1 2l-6 5H8l-3-1M12 10l-4-4a2.4 2.4 0 0 1 4-2 2.4 2.4 0 0 1 4 2z"/>','지원하기','대상·후보 검토','조직관리.html#support'],
      ['<circle cx="6" cy="5" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="6" cy="19" r="2.5"/><path d="M6 7.5v9M6 14c7 0 12 0 12-3.5"/>','팀원 연결','신규자·추천인 확인','조직관리.html#connect'],
      ['<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12m0-12H9a2.5 2.5 0 1 1 2.4-3.1L12 8Zm0 0h3a2.5 2.5 0 1 0-2.4-3.1z"/>','이용권 선물','후원하기에서 열기','../초대-상세/index.html?view=support#gift']
    ];
    for(const [symbol,label,status,path,tone] of items){
      const li=make('li'), link=make('a',null,'management-link'), icon=make('span',null,`management-icon ${tone??''}`);
      icon.setAttribute('aria-hidden','true');
      icon.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+symbol+'</svg>';
      link.href=new URL(path,assetRoot).href;
      const text=make('span',null,'management-label');text.append(make('strong',label),make('small',status));
      const arrow=make('span','›','management-arrow');arrow.setAttribute('aria-hidden','true');
      link.append(icon,text,arrow);li.append(link);list.append(li);
    }
    const head=make('header'), members=make('a','회원 현황');
    members.href=new URL('조직관리.html#membership',assetRoot).href;
    head.append(make('h2','조직 관리'),members);card.append(head,list);
    shadow.append(make('style',css+`
      .management-list{list-style:none;margin:8px 0 0;padding:0}
      .management-list li+li{border-top:1px solid var(--border)}
      header>a{font-size:12px;font-weight:650;color:var(--text-link,var(--accent));text-underline-offset:3px}header{display:flex;align-items:center;justify-content:space-between;gap:12px}
      .management-link{display:grid;grid-template-columns:26px minmax(0,1fr) auto;align-items:center;gap:9px;min-height:48px;padding:4px 0;color:inherit;text-decoration:none}
      .management-link:hover strong{text-decoration:underline}.management-link:focus-visible{outline:2px solid var(--accent)}
      .management-icon{display:grid;place-items:center;width:24px;height:24px;border:1px solid var(--border);border-radius:6px;font-weight:750;color:var(--sub)}
      .management-icon.up{color:var(--text-accent,var(--accent))}.management-icon.down{color:var(--status-warn,#a95c28)}
      .management-label{display:flex;align-items:baseline;flex-wrap:wrap;gap:0 8px;font-size:14px}.management-label small{font-size:12px}.management-arrow{color:var(--sub)}
    `),card);
    return host;
  }
  function alerts(onOpen) {
    const host=make('div'), shadow=host.attachShadow({mode:'open'}), body=make('section',null,'alerts');
    function group(title) {
      const node=make('section'); node.append(make('h3',title)); body.append(node); return node;
    }
    function action(parent,label,card,activityType,teamName) {
      const button=make('button',label,'notice-action');
      button.type='button'; button.onclick=()=>activityType ? window.AnubisEpoch.openActivity(activityType,()=>onOpen(card),teamName) : onOpen(card); parent.append(button);
    }
    const wallet=group('내 지갑');
    action(wallet,'미투표 · 내 투표권 5.9161표 ›','voting');
    action(wallet,'터빈 수령 가능 · 1.0914 AiLGNS ›','power');
    const team=group('팀원 활동');
    const growth=make('div');team.append(growth);
    action(growth,'신규 DAI 진입액 47.67% 증가 ›','member-activity');
    growth.append(make('small','직전 기간의 같은 시점과 비교'));
    const gaugeCount=Object.values(window.AnubisMemberEvents.byType['gauge-stake']).reduce((n,rows)=>n+rows.length,0);
    action(team,'게이지 예치 '+gaugeCount+'건 ›','member-activity','gauge-stake');
    const prefs=make('details'), caption=make('summary','받을 알림');
    const prefsKey='anubis:4066-266f:alert-rules:v1';
    let saved={};
    try { saved=JSON.parse(localStorage.getItem(prefsKey)) || {}; } catch {}
    const entries=[['activity','팀원 실적 증가'],['sell','대량 매도'],['gauge','게이지 미예치'],['grade','승급 임박']];
    const rule=window.AnubisEpoch.sellRule;
    const sellNotice=make('div');team.append(sellNotice);
    function updateSellNotice(minimum) {
      sellNotice.replaceChildren();
      if(saved.sell===false || !minimum) return;
      for (const {team, count} of rule.matchesByTeam(minimum)) {
        action(sellNotice, '…' + team + ' 팀 · ' + minimum + ' DAI 이상 매도 ' + count + '건 ›','member-activity','dex-sell',team);
      }
    }
    updateSellNotice(rule.read());
    prefs.append(caption);
    for(const [key,name] of entries){
      const label=make('label'), input=make('input'); input.type='checkbox';input.checked=saved[key]!==false;
      if(key==='activity')growth.hidden=!input.checked;
      input.onchange=()=>{
        saved[key]=input.checked;
        try{ localStorage.setItem(prefsKey,JSON.stringify(saved)); }catch{}
        if(key==='activity')growth.hidden=!input.checked;
        if(key==='sell')updateSellNotice(rule.read());
      };
      label.append(input,name);prefs.append(label);
    }
    const limitLabel=make('label','최소 매도액 (DAI)'), limit=make('input');
    limit.type='text';limit.inputMode='decimal';limit.autocomplete='off';limit.placeholder='금액 입력';limit.value=rule.read();
    const tip=make('small','확인된 매도 표본을 기준으로 합니다.');
    limit.oninput=()=>{
      const value=rule.normalize(limit.value);limit.setAttribute('aria-invalid',String(value===null));
      tip.textContent=value===null?'0 이상의 숫자를 입력하세요.':'확인된 매도 표본을 기준으로 합니다.';
      if(value!==null){rule.save(value);updateSellNotice(value);}
    };
    limitLabel.append(limit);prefs.append(limitLabel,tip,make('small','설정은 이 브라우저에 저장됩니다. 미예치·승급 알림은 수집기 연결 후 표시됩니다.'));
    body.append(prefs);
    const messages=group('받은 메시지');
    messages.append(make('p','이용권 선물 · 팀장 간 보고서 요청'),make('small','수신 내역 연결 전'));
    const gift=make('a','이용권 선물 알림 시안 ›','notice-action');
    gift.href=new URL('팀원-업무시안.html?action=profile',assetRoot).href;messages.append(gift);
    const styles=css+`
      .alerts{display:grid;gap:16px;color:var(--text-strong,var(--fg))}
      .alerts section{display:grid;gap:3px}.alerts [hidden]{display:none}
      .alerts h3{margin:0;font-size:15px}.alerts p{font-size:14px}.alerts small{font-size:12px;color:var(--text-secondary,var(--sub))}
      .alerts .notice-action,.alerts summary,.alerts label{display:flex;align-items:center;min-height:40px;gap:6px}
      .alerts .notice-action{padding:4px 0;text-align:left;justify-self:start;color:var(--text-accent,var(--accent));background:none;border:0;text-decoration:none}
      .alerts input[type=text]{font:inherit;color:inherit;background:var(--surface-card,var(--panel));border:1px solid var(--border-default,var(--line));border-radius:5px;padding:6px;width:8em}
      .alerts summary{cursor:pointer;font-weight:600;display:list-item}.alerts label{cursor:pointer}
    `;
    shadow.append(make('style',styles),body);return host;
  }
  function drawMetric(a,card){
    if(card.id==='voting'){drawVoting(a);return;}
    a.className='single';
    a.append(detailHeading('team','팀원'),numeric('15','개 지갑'));
  }
  function mount(card){
    const known=['grade','team-reward','power','profile','team','voting','member-activity','liquidity'];
    if(card.id==='referrals')return organizationManagement();
    if(!known.includes(card.id))return null;
    const host=make('div',null,'anubis-preview'),shadow=host.attachShadow({mode:'open'}),a=make('article');
    a.setAttribute('aria-label',card.title);
    if(card.id==='grade')drawGrade(a);
    else if(card.id==='team-reward')drawReward(a);
    else if(card.id==='power')drawPower(a,card.id);
    else if(card.id==='profile')drawProfile(a,card.id);
    else if(card.id==='member-activity'){
      a.append(detailHeading(card.id,'회원 활동'),make('small','최근 7일 DAI 진입 지갑','major'),make('div','52개','num'),make('small','3개 팀 · 총 117건 진입'));
    }else if(card.id==='liquidity'){
      a.append(detailHeading(card.id,'내 유동성'),make('small','지갑 보유 LP','major'),make('div','0개 풀','num'),rows([['게이지 예치','미조회'],['청구 가능 인센티브','미조회']]));
    }else drawMetric(a,card);
    shadow.append(make('style', css + (card.id === 'profile' ? nicknameStyle : window.AnubisCardArrow.css)),a);return host;
  }
  function details(card) {
    if (card.id === 'profile') return alerts(detail);
    if (card.id === 've-lock') {
      const host=make('div'), section=make('section');
      section.append(make('h3','포지션별 해제 후 미수령'),rows([["#1644", "0.001361 AiLGNS"], ["#1698", "0.019231 AiLGNS"], ["#9314", "0.016346 AiLGNS"], ["#9315", "0.000962 AiLGNS"], ["#13043", "0.007212 AiLGNS"], ["#13044", "0.002885 AiLGNS"]]));
      host.attachShadow({mode:'open'}).append(make('style',css),section);return host;
    }
    if (card.id !== 'voting') return null;
    const host=make('div');
    const body=make('section');
    const v=votingValues();
    const position=make('section'), estimate=make('section');
    const weight=make('p',null,'vote-detail-weight');
    weight.append(make('strong',v.weight),make('span','표'));
    position.append(make('h3','투표 현황'),weight,rows([['제출한 가중치','0표 · 미투표'],
      ['현재 제출분 예상',v.current+' DAI'],['전부 투표 시 예상','약 '+v.projected+' DAI']]));
    estimate.append(make('h3','예상 보상 계산'),rows([['공통 보상 재원','49,685.72 DAI'],
      ['전체 제출 가중치','3,033.1370표'],['현재 1표당',v.perVote+' DAI']]),
      make('p','내 투표권을 전부 제출하면 전체 가중치도 늘어납니다. 같은 재원과 다른 지갑의 투표가 유지된다는 가정이며, 풀별 추가 인센티브는 제외합니다.','vote-detail-data'));
    body.append(position,estimate);
    host.attachShadow({mode:'open'}).append(make('style',css),body);
    return host;
  }
  window.AnubisPreview={mount, details, alerts, votingValues, decorateNickname, nicknameSetting};
})();

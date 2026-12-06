(()=>{
const dialogMarkup=`<dialog id="sheet" aria-labelledby="sheet-title"><header class="dialog-head"><h2 id="sheet-title"></h2><button id="close" class="close" aria-label="닫기" autofocus><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button></header><div class="content" id="sheet-body"></div></dialog>`;
const iconsMarkup=`<svg aria-hidden="true" class="icons" xmlns="http://www.w3.org/2000/svg"><defs>
<symbol id="wallet-icon" viewBox="0 0 24 24"><path d="M4 8V6.5a2 2 0 0 1 1.7-2l11.2-1.6a1 1 0 0 1 1.1 1V7"/><rect x="3.5" y="7" width="17" height="13" rx="2.5"/><path d="M20.5 11.5h-4a2 2 0 0 0 0 4h4"/></symbol>
<symbol id="next-icon" viewBox="0 0 20 20"><path d="m8 5 5 5-5 5"/></symbol>
</defs></svg>`;
const cardTemplate=document.createElement('template');cardTemplate.innerHTML=`
<article><header class="card-head"><span class="wallet"><svg aria-hidden="true"><use href="#wallet-icon"/></svg></span><h2 class="address"></h2>
<button class="rank-hit" aria-haspopup="dialog" hidden><span class="badge"></span></button>
<div class="switch" role="group"><button data-mode="size" aria-pressed="true">팀</button><button data-mode="info" aria-pressed="false">자산</button></div></header>
<div data-panel="size"><div class="hero"><div class="metric-head"><h3>팀실적 <span class="unit">DAI</span></h3><span class="scope"></span>
<button class="zone-link" aria-haspopup="dialog" hidden>3팀 합계 <svg aria-hidden="true"><use href="#next-icon"/></svg></button></div><div class="number team-value"></div></div>
<dl class="stats"><div><dt>팀원</dt><dd class="members"></dd></div><div><dt>P등급자 <small class="unit">확인분</small></dt><dd class="holders"></dd></div></dl>
<dl class="minor"><dt>지갑 Power</dt><dd class="power"></dd></dl></div>
<div data-panel="info" hidden><div class="hero"><div class="metric-head"><h3>지갑 AiLGNS</h3></div><div class="number balance"></div></div>
<dl class="stats"><div><dt>투표권</dt><dd class="votes"></dd></div><div><dt>LP 예치 가치</dt><dd class="lp"></dd></div></dl><details class="rewards"><summary><span>누적 팀 보상</span><span><b class="reward-total"></b> <small>AiLGNS ▾</small></span></summary></details></div>
<details class="referrals"><summary><span class="direct-count"></span><span class="arrow" aria-hidden="true">▾</span></summary><ul aria-label="직추천 지갑"></ul></details></article>
`;

'use strict';
// Local, masked fixtures. Only these two authorized examples are rendered.
const wallets = [
  { suffix:'0D57', rewards:["0", "0", "0", "0"], teamDai:null, members:307, gradedAtLeast:5, power:'0', balance:'0', votes:'0', lpDai:0, directs:['23AF'] },
  { suffix:'266F', rewards:["36.4389", "1.7342", "20.7876", "13.9171"], zones:['9652836.705733354549766433','1668289.767130155906457771','593598.243073138979937851'],
    members:342, gradedAtLeast:6, power:'21,076.77', balance:'11.9445', votes:'5.9161', lpDai:0,
    grade:3, ve:5278.126835523544, threshold:5000, directs:['0D57','2786','595D','CE5C','1997','80A3','96A3','FDA2','8177','A0EB','E595','BDD2','DF90','E267','7A51'] }
];
const asOf = Date.parse('2026-12-03T07:27:04+09:00');
const week = 7 * 86400000;
const epoch10 = Date.parse('2026-11-30T01:00:00+09:00');
// Fixed-block votingPowerAt(266F, 10..21), at the matching weekly epochStart boundaries.
const weights = [5.916123850961538459,5.887077884615384611,5.858031918269230767,
  5.828985951923076920,5.799939985576923074,5.770894019230769228,5.741848052884615383,
  5.712802086538461536,5.683756120192307691,5.654710153846153842,5.625664187499999997,
  5.596618221153846151];
const p3 = wallets[1];
const forecast = weights.map((weight,i)=>({ date:epoch10+i*week, dai:p3.ve*weight/weights[0] }));
const firstMiss = forecast.find(row=>row.dai<p3.threshold);
const expiry = { wallet:p3, kind:'expiry', date:firstMiss.date, dai:firstMiss.dai };
const previewAt = expiry.date-week;
const dateKst = new Intl.DateTimeFormat('ko-KR',{year:'numeric',month:'long',day:'numeric',timeZone:'Asia/Seoul'});
const remainingDays = Math.ceil((expiry.date-asOf)/86400000);
const promotionExample = { kind:'promotion', label:'예시 팀원', next:2, ve:3040, threshold:3000, otherConditionsMet:true, atNextEvaluation:true };
let dialog = document.querySelector('#sheet');
if (!dialog) {const host=domHost();dialog=host.querySelector('dialog');}
function domHost(){ const el=document.createElement('div');document.body.append(el);const root=el.attachShadow({mode:'open'});root.innerHTML='<link rel="stylesheet" href="wallet-card.css">'+dialogMarkup;return root;}
const sheetBody = dialog.querySelector('#sheet-body');
const bell = document.querySelector('#bell');
const creditUnit = new Intl.NumberFormat('ko-KR', {minimumFractionDigits:2,maximumFractionDigits:2});
const dom = (tag, text, className) => {
  const n=document.createElement(tag);
  if (text !== undefined) n.textContent=text;
  if (className) n.className=className;
  return n;
};
function rows(pairs) {
  const dl=dom('dl',undefined,'rows');
  for (const [label,value] of pairs) {
    const row=dom('div'); row.append(dom('dt',label),dom('dd',value)); dl.append(row);
  }
  return dl;
}
function showSheet(title, ...items) {
  dialog.querySelector('#sheet-title').textContent=title;
  sheetBody.replaceChildren(...items);
  if (!dialog.open) dialog.showModal();
  else dialog.querySelector('#close').focus();
}
dialog.querySelector('#close').onclick=()=>dialog.close();
function showZones(wallet) {
  showSheet('266F · 팀실적',rows(wallet.zones.map((v,i)=>[(i+1)+'팀',Math.round(Number(v)).toLocaleString('ko-KR')+' DAI'])),
    dom('p','Day 66 평가 · 팀별 지갑 미확인 · 평가 배열 순서','note'));
}
function showGrade(wallet) {
  const schedule=dom('div',undefined,'schedule');
  schedule.append(dom('small','ve 기준 미달 예상'),dom('strong','약 '+remainingDays+'일 후 · '+dateKst.format(expiry.date)),
    dom('p','01:00 KST 해제 후 '+creditUnit.format(expiry.dai)+' DAI','note'));
  showSheet(wallet.suffix+' · P'+wallet.grade, rows([['ve 평가',creditUnit.format(wallet.ve)+' DAI'],['P'+wallet.grade+' 기준',wallet.threshold.toLocaleString('ko-KR')+' DAI']]),
    schedule,dom('p','12월 3일 기준. 평가 단가와 잠금 상태를 유지했을 때의 예상입니다.','note'));
}
function upcoming(events,at) {
  return events.filter(e=>{
    if (e.kind==='promotion') return Number.isFinite(e.ve) && Number.isFinite(e.threshold) &&
      e.ve>=e.threshold && e.otherConditionsMet && e.atNextEvaluation;
    return e.kind==='expiry' && e.dai<e.wallet.threshold && e.date>=at && e.date-at<=week;
  });
}
function eventRow(event, example) {
  const isUp=event.kind==='promotion';
  const item=dom('details',undefined,'event'), summary=dom('summary');
  const grade=isUp?event.next:event.wallet.grade;
  summary.append(dom('span',(event.wallet?.suffix || event.label)+' · P'+grade+(isUp?' 달성 임박':' 기준 미달 예상')));
  const value=isUp?event.ve:example?forecast.find(row=>row.date===previewAt).dai:event.wallet.ve;
  const target=isUp?event.threshold:event.wallet.threshold;
  const lines=[['ve 평가'+(!isUp && example?' 예상':''),value.toLocaleString('ko-KR',{maximumFractionDigits:2})+' DAI'],
    ['P'+grade+' 기준',target.toLocaleString('ko-KR')+' DAI']];
  if (isUp) lines.push(['구역 등 나머지 조건','충족'],['예상 시점','다음 공식 평가']);
  else lines.push(['2월 15일 해제 후',creditUnit.format(event.dai)+' DAI']);
  item.append(summary,rows(lines));
  if (!isUp) item.append(dom('p','2027년 2월 15일 01:00 KST · 평가 단가와 잠금 유지 가정','note'));
  if (isUp) item.append(dom('p','설명용 팀원 · 가상 수치','note'));
  return item;
}
function showAlerts(example=false) {
  const items=example ? upcoming([expiry,promotionExample],previewAt) : upcoming([expiry],asOf);
  const body=[];
  if (example) body.push(dom('p','미달 7일 전 상황과 가상의 승급 사례입니다.','note'));
  else body.push(dom('p','12월 3일 · 검토 지갑 2개','note'));
  if (items.length) body.push(...items.map(e=>eventRow(e,example)));
  else body.push(dom('p','확인된 등급 알림이 없습니다.','empty'));
  const toggle=dom('button',example?'실제 알림으로':'알림 예시 보기','text-button');
  toggle.onclick=()=>showAlerts(!example);
  showSheet(example?'팀 알림 예시':'팀 알림', ...body,toggle);
}
if(bell) bell.onclick=()=>showAlerts();
const realEvents=upcoming([expiry],asOf);
if (bell && realEvents.length) bell.dataset.count=String(realEvents.length);
function metric(target,value,unit) { target.append(document.createTextNode(value+' '),dom('small',unit)); }
function big(target,display) {
  if (display===null) {target.classList.add('pending');target.textContent='미확인';return;}
  const [whole,decimal]=display.split('.');
  target.append(document.createTextNode(whole));
  if (decimal) target.append(dom('span','.'+decimal,'fraction'));
}
// Only the three direct team leaders in this scoped review. Official zones have no wallet keys.
const leaderAddresses=new Map([
  ['0D57','0x76b9421e3187472ee3ed6157d15956597dc40d57'],
  ['2786','0xc782cca55253628d472607f4ed3b4a3063872786'],
  ['595D','0xa1fa537d6ece6e101a93e7f6d89862a85ad4595d']
]);
// Include only official, team-addressed promotion credit records verified against the tree.
const officialTeamDays=[];
function trend(address) {
  const label=dom('span','전일 대비 미확인','trend');
  const days=officialTeamDays.filter(r=>r.address===address).sort((a,b)=>b.day-a.day);
  const [current,previous]=days;
  if (!previous || current.day!==66 || current.day-previous.day!==1 ||
      !Number.isFinite(current.dai) || !Number.isFinite(previous.dai) || previous.dai<=0 || current.dai<0) return label;
  const pct=(current.dai/previous.dai-1)*100;
  label.dataset.sign=pct>0?'up':pct<0?'down':'flat';
  label.textContent='전일 대비 '+(pct>0?'▲ +':pct<0?'▼ −':'')+Math.abs(pct).toFixed(1)+'%';
  return label;
}
function buildCard(wallet, graph) {
  const card=cardTemplate.content.firstElementChild.cloneNode(true);
  const find=selector=>card.querySelector(selector);
  const id='wallet-'+wallet.suffix;
  find('.address').id=id;
  find('.address').textContent=wallet.suffix;
  card.setAttribute('aria-labelledby',id);
  find('.switch').setAttribute('aria-label',wallet.suffix+' 보기');
  const options=card.querySelectorAll('[data-mode]');
  for (const option of options) {
    const panel=find('[data-panel="'+option.dataset.mode+'"]');
    panel.id=id+'-'+option.dataset.mode; option.setAttribute('aria-controls',panel.id);
    option.onclick=()=>{
      for (const btn of options) {
        btn.setAttribute('aria-pressed',String(btn===option));
        card.querySelector('[data-panel="'+btn.dataset.mode+'"]').hidden=btn!==option;
      }
    };
  }
  if (wallet.grade) {
    const rank=find('.rank-hit'); rank.hidden=false; rank.setAttribute('aria-label',wallet.suffix+' P'+wallet.grade+' 평가 보기');
    find('.badge').textContent='P'+wallet.grade; rank.onclick=()=>showGrade(wallet);
  }
  if (wallet.zones) {
    find('.scope').hidden=true;
    const button=find('.zone-link'); button.hidden=false; button.onclick=()=>showZones(wallet);
    // Display whole DAI. Add original unrounded zone amounts first.
    const scale=10n**18n;
    const sum=wallet.zones.reduce((n,v)=>{const [w,f]=v.split('.');return n+BigInt(w)*scale+BigInt(f.padEnd(18,'0'));},0n);
    big(find('.team-value'),((sum+scale/2n)/scale).toLocaleString('ko-KR'));
  } else {
    find('.scope').textContent='266F 반영분'; big(find('.team-value'),wallet.teamDai);
  }
  if (!graph && leaderAddresses.has(wallet.suffix)) find('.team-value').after(trend(leaderAddresses.get(wallet.suffix)));
  metric(find('.members'),wallet.members??'미확인',wallet.members==null?'':'지갑'); metric(find('.holders'),wallet.gradedAtLeast??'미확인',wallet.gradedAtLeast==null?'':'지갑');
  find('.power').textContent=wallet.power??'미확인'; big(find('.balance'),wallet.balance??null);
  metric(find('.votes'),wallet.votes??'미확인',wallet.votes==null?'':'표'); metric(find('.lp'),wallet.lpDai==null?'미확인':wallet.lpDai.toLocaleString('ko-KR',{maximumFractionDigits:2}),wallet.lpDai==null?'':'DAI');
  const [total,growth,network,consensus]=wallet.rewards??[];
  find('.rewards').hidden=!wallet.rewards;
  find('.reward-total').textContent=total;
  find('.rewards').append(rows([['성장',growth],['네트워크',network],['합의',consensus]]));
  find('.direct-count').textContent='직추천 '+wallet.directs.length;
  const rootList=find('.referrals ul');
  rootList.className='tree';
  const root=dom('li'); root.append(dom('span',wallet.suffix,'node'));
  function branches(owner) {
    const list=dom('ul',undefined,'children');
    for (const suffix of owner.directs) {
      const li=dom('li'), label=dom('span',suffix,'node');
      const child=wallets.find(w=>w.suffix===suffix);
      if (child) {
        const group=dom('details'), head=dom('summary');
        head.append(label,dom('span','직추천 '+child.directs.length+' ▾'));
        group.append(head,branches(child)); li.append(group);
      } else li.append(label);
      list.append(li);
    }
    return list;
  }
  if(!graph){root.append(branches(wallet)); rootList.append(root);}
  const marker=dom('button',undefined,'wallet-event');
  marker.setAttribute('aria-haspopup','dialog');
  function updateMarker(mode) {
    const example=mode!=='live';
    let events=realEvents.filter(e=>e.wallet===wallet);
    if (example) events=wallet===p3 ? (mode==='risk' ? [expiry] : [{...promotionExample,label:'가상 팀원'}]) : [];
    marker.hidden=!events.length;
    const icon=find('.wallet');
    if (!events.length) {delete icon.dataset.tone;return;}
    icon.dataset.tone=events.some(e=>e.kind==='expiry')?'risk':'good';
    const status=icon.dataset.tone==='risk'?'기준 미달 예상':'승급 임박';
    marker.setAttribute('aria-label',example?status+' · 점등 예시':wallet.suffix+' '+status);
    marker.onclick=()=>{
      const details=events.map(e=>eventRow(e,example));
      details.forEach(row=>row.open=true);
      showSheet(marker.getAttribute('aria-label'),...details);
    };
  }
  find('.wallet').append(marker); updateMarker('live');
  if (!graph) document.addEventListener('light-preview',e=>updateMarker(e.detail));
  return card;
}
window.makeGraphCard=(host, data, actions)=>{
  const wallet= data.known ? wallets.find(w=>w.suffix===data.suffix) : null;
  const deposits=new Map([[leaderAddresses.get('2786'),20831.768813910378],[leaderAddresses.get('595D'),0]]);
  const card=buildCard(wallet??{...data,lpDai:deposits.get(data.address.toLowerCase()),teamDai:null,directs:[]},true);
  const shadow=host.shadowRoot??host.attachShadow({mode:'open'});
  const link=document.createElement('link');link.rel='stylesheet';link.href='wallet-card.css';
  shadow.replaceChildren(link);
  const icons=document.createElement('template');icons.innerHTML=iconsMarkup;shadow.append(icons.content,card);
  const address=card.querySelector('.address'),pick=dom('button',data.suffix);
  pick.setAttribute('aria-haspopup','dialog');
  pick.setAttribute('aria-label',data.suffix+' 지갑 메뉴');
  pick.onclick=()=>{
    const controls=dom('div',undefined,'wallet-actions');
    const status=dom('p','','note');status.setAttribute('role','status');
    function add(label,fn){const btn=dom('button',label);btn.onclick=fn;controls.append(btn);}
    add('이 지갑에 포커스',()=>{dialog.close();actions.pick();});
    if(data.copyable && /^0x[0-9a-f]{40}$/i.test(data.address)){
      add('주소 복사',async()=>{try{await navigator.clipboard.writeText(data.address);status.textContent='복사했습니다.';}catch{status.textContent='클립보드에 접근할 수 없습니다.';}});
    }
    showSheet(data.suffix+' · 지갑 메뉴',controls,status);
  };address.replaceChildren(pick);
  const footer=card.querySelector('.referrals'),button=dom('button',data.footer);
  button.className='tree-action';button.onclick=actions.toggle;button.disabled=!data.expandable;
  button.setAttribute('aria-expanded',String(data.open));const bar=dom('div',undefined,'referrals');bar.append(button);footer.replaceWith(bar);
  if(data.rank && leaderAddresses.get(data.suffix)===data.address.toLowerCase())
    card.querySelector('.team-value').after(trend(data.address.toLowerCase()));
  if(data.mode)card.querySelector('[data-mode="'+data.mode+'"]').click();
  card.querySelectorAll('[data-mode]').forEach(btn=>btn.addEventListener('click',()=>actions.mode(btn.dataset.mode)));
};
if(document.querySelector('#cards')) for(const w of wallets)document.querySelector('#cards').append(buildCard(w,false));
const previews=[document.querySelector('#preview-dot'),document.querySelector('[data-mode-preview]')];
for(const button of previews.filter(Boolean)) button.onclick=()=>{
  const enabled=button.getAttribute('aria-pressed')==='false';
  for(const item of previews) item.setAttribute('aria-pressed',String(enabled && item===button));
  const mode=enabled?(button.dataset.modePreview || 'risk'):'live';
  document.dispatchEvent(new CustomEvent('light-preview',{detail:mode}));
};

})();
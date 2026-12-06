// An explicit read of the connected example wallet. Member identities never leave the review board.
(() => {
  const address = '40666bcd20c2fda80eacbb9608fdc60fc596266f'.padStart(64, '0');
  const powerLedger = '0x9E68F61E2615cc1D2C4a2D0026bFc1EBFdf68C1b';
  const clock = '0x6C5352E15A8327C3F44898FE220100Edc2989C58';
  const ve = '0x52D7f7745D4Ba3dE6C3A0B503815878aeE7eDf14';
  const endpoints = ['https://rpc2.anubispace.org','https://rpc4.anubispace.org'];
  const call = (to,data,block) => ['eth_call',[{to,data},block]];
  const uint = value => {
    if (typeof value !== 'string' || !/^0x[0-9a-f]+$/i.test(value)) throw Error('invalid number');
    return BigInt(value);
  };
  async function batch(url,calls,signal) {
    const response = await fetch(url, {method:'POST',headers:{'Content-Type':'application/json'},
      credentials:'omit',referrerPolicy:'no-referrer',signal,
      body:JSON.stringify(calls.map(([method,params],i)=>({jsonrpc:'2.0',id:i+1,method,params})))});
    if (!response.ok) throw Error('RPC offline');
    const replies = await response.json();
    return calls.map((_,i)=>{
      const reply = replies.find(r=>r.id===i+1);
      if (!reply || reply.error || reply.result == null) throw Error('incomplete block');
      return reply.result;
    });
  }
  async function read(url,signal) {
    const [network,head]=await batch(url,[['eth_chainId',[]],['eth_getBlockByNumber',['latest',false]]],signal);
    if (uint(network)!==6714n) throw Error('different chain');
    const block=head.number;
    const [epoch,active]=await batch(url,[call(clock,'0x76671808',block),call(powerLedger,'0x6cf2fa36'+address,block)],signal);
    const [weight,pinned]=await batch(url,[call(ve,'0x94f4f930'+address+uint(epoch).toString(16).padStart(64,'0'),block),['eth_getBlockByNumber',[block,false]]],signal);
    if (head.hash!==pinned.hash || !/^0x[0-9a-f]{64}$/i.test(head.hash)) throw Error('block changed');
    return {block:uint(block),time:new Date(Number(uint(head.timestamp))*1000).toISOString(),epoch:uint(epoch),active:uint(active),weight:uint(weight)};
  }
  function amount(raw,digits) {
    const n=(raw+5n*10n**BigInt(17-digits))/10n**BigInt(18-digits);
    const scale=10n**BigInt(digits);
    return (n/scale).toLocaleString('ko-KR')+'.'+String(n%scale).padStart(digits,'0');
  }
  function build(card) {
    const box=document.createElement('section');box.className='live-read';
    const title=document.createElement('h3');title.textContent='연결 지갑 현재 값';
    const scope=document.createElement('p');scope.textContent='0x4066…266F · 버튼을 누른 시점의 아누비스 블록';
    const button=document.createElement('button');button.type='button';button.className='btn';button.textContent='현재 값 조회';
    const result=document.createElement('div');result.setAttribute('role','status');
    button.onclick=async()=>{
      button.disabled=true;result.textContent='블록 확인 중…';
      try {
        let value;
        for(const url of endpoints) {
          try { value=await read(url,AbortSignal.timeout(6500)); break; }
          catch { if (!box.isConnected) return; }
        }
        if (!value) throw Error('no result');
        const stamp=document.createElement('p');stamp.textContent='블록 '+value.block.toLocaleString('ko-KR')+' · '+card.formatTime(value.time)+' · 에포크 '+value.epoch;
        const list=document.createElement('dl');list.className='rows';
        for(const [k,v] of [['활성 Power',amount(value.active,2)+' Power'],['내 투표권',amount(value.weight,4)+'표']]){
          const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;row.append(dt,dd);list.append(row);
        }
        result.replaceChildren(stamp,list);
      } catch {result.textContent='이번 조회에 실패했습니다. 다시 조회할 수 있습니다.';}
      finally {button.disabled=false;}
    };
    box.append(title,scope,button,result);return box;
  }
  async function readNetworkStatus() {
    for (const url of endpoints) {
      try {
        const signal = AbortSignal.timeout(5500);
        const [network, head] = await batch(url, [
          ['eth_chainId', []], ['eth_getBlockByNumber', ['latest', false]]
        ], signal);
        if (uint(network) !== 6714n) continue;
        const [epoch, pinned] = await batch(url, [
          call(clock, '0x76671808', head.number), ['eth_getBlockByNumber', [head.number, false]]
        ], signal);
        if (!/^0x[0-9a-f]{64}$/i.test(head.hash) || head.hash !== pinned.hash) continue;
        return {epoch:uint(epoch), block:uint(head.number), timestamp:Number(uint(head.timestamp))*1000};
      } catch { /* Try the other public RPC. */ }
    }
    throw Error('network status unavailable');
  }
  window.AnubisCurrentRead={build,readNetworkStatus};
})();

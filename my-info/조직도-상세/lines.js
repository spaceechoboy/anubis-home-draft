(() => {
  const data = window.lineSnapshot;
  const format = value => Number(value).toLocaleString('ko-KR',{maximumFractionDigits:2});
  const date = value => new Date(value).toLocaleString('ko-KR',{timeZone:'Asia/Seoul',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});
  function node(tag, text, cls) {
    const element=document.createElement(tag);
    if(text!==undefined)element.textContent=text;
    if(cls)element.className=cls;
    return element;
  }
  async function rpc(url, method, params) {
    const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(5500),body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})});
    if(!response.ok)throw Error();
    const payload=await response.json();if(payload.error||payload.result==null)throw Error();
    return payload.result;
  }
  async function livePower(line,button,status){
    button.disabled=true;status.textContent='조회 중…';
    try{
      for(const url of ['https://rpc4.anubispace.org','https://rpc2.anubispace.org']){
        try{
          if(BigInt(await rpc(url,'eth_chainId',[]))!==6714n)throw Error();
          const head=await rpc(url,'eth_getBlockByNumber',['latest',false]);
          const raw=await rpc(url,'eth_call',[{to:'0x9E68F61E2615cc1D2C4a2D0026bFc1EBFdf68C1b',data:'0x6cf2fa36'+line.addr.slice(2).padStart(64,'0')},head.number]);
          const confirm=await rpc(url,'eth_getBlockByNumber',[head.number,false]);
          if(!/^0x[0-9a-f]{64}$/i.test(raw)||!/^0x[0-9a-f]{64}$/i.test(head.hash)||head.hash!==confirm.hash)throw Error();
          status.textContent='본인 '+format(Number(BigInt(raw))/1e18)+' Power · 블록 '+Number(BigInt(head.number)).toLocaleString('ko-KR')+' · '+date(Number(BigInt(head.timestamp))*1000)+' KST';return;
        }catch{/* try the second public endpoint */}
      }
      status.textContent='현재 값을 확인할 수 없습니다. 다시 조회해 주세요.';
    }finally{button.disabled=false}
  }
  window.showLineEvidence = line => {
    const detail=document.querySelector('#chart-details');
    detail.hidden=!line;
    if(!line)return;
    detail.querySelector('summary').textContent='…'+line.addr.slice(-4).toUpperCase()+' 집계 근거';
    const live=node('button','본인 Power 지금 조회'),status=node('p');status.setAttribute('role','status');
    live.onclick=()=>livePower(line,live,status);
    detail.querySelector('div').replaceChildren(node('p','본인 '+format(line.own)+' + 하위 '+format(line.down)+' Power'),
      live,status);
  };
})();

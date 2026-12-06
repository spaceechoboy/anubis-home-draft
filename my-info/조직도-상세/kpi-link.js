// Local fixed-snapshot review contract. Never use a display label as an identifier.
(() => {
  const page = new URL('index.html', document.currentScript.src);
  const scope = 'org266f:20550229:';
  async function key(address) {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(scope + address.toLowerCase()));
    return Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2,'0')).join('');
  }
  function storageKey(kind, ref) { return scope + kind + ':' + ref; }
  async function href({kind,address,allowed,alias}) {
    if (!['team','wallet'].includes(kind)) throw new TypeError('kind must be team or wallet');
    const ref = allowed === true && /^0x[0-9a-f]{40}$/i.test(address || '') ? await key(address) : 'unavailable';
    if (ref !== 'unavailable') {
      try {
        const clean = typeof alias === 'string' ? alias.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,'').trim().slice(0,40) : '';
        if (clean) sessionStorage.setItem(storageKey(kind,ref),clean);
        else sessionStorage.removeItem(storageKey(kind,ref));
      } catch { /* optional display preference */ }
    }
    const url=new URL(page);url.hash=new URLSearchParams({from:'activity',kind,ref});return url.href;
  }
  function aliasFor(kind,ref) {
    try { return sessionStorage.getItem(storageKey(kind,ref))?.slice(0,40) || ''; } catch { return ''; }
  }
  window.OrgKpiLink={href,key,aliasFor};
})();

OrgKpiLink.readActivityPath = async function(ref) {
  const bytes=Uint8Array.from(ref.match(/../g),pair=>parseInt(pair,16));
  const digest=await crypto.subtle.digest('SHA-256',bytes);
  const id=Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('');
  const packet=window.activityRoutePackets[id];
  if(!packet)return null;
  const data=Uint8Array.from(atob(packet),ch=>ch.charCodeAt(0));
  const key=await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['decrypt']);
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12)},key,data.slice(12));
  return JSON.parse(new TextDecoder().decode(plain));
};

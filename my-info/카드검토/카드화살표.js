(() => {
  const css = `
    article:has(.card-detail-arrow) {
      position:relative;
      padding-inline-end:44px;
    }
    .card-detail-arrow {
      position:absolute; inset-inline-end:0; top:50%; transform:translateY(-50%);
      display:grid; place-items:center; width:44px; height:44px; z-index:1;
      cursor:pointer; color:var(--accent,var(--text-accent,currentColor));
    }
    .card-detail-arrow svg { width:16px; height:16px; opacity:.64; transition:opacity .16s ease }
    .card-detail-trigger { cursor:pointer }
    .card-detail-trigger:is(:hover,:focus-visible) .card-detail-arrow svg { opacity:1 }
    .card-detail-trigger:focus-visible { outline:none }
    .card-detail-trigger:focus-visible .card-detail-arrow svg { outline:2px solid currentColor; outline-offset:3px }
    .power-head .card-detail-trigger:has(.card-detail-arrow) { position:absolute; inset-inline-end:0; top:50%; transform:translateY(-50%); width:44px; height:44px }
    @media(prefers-reduced-motion:reduce){.card-detail-arrow svg{transition:none}}
  `;
  function icon() {
    const span=document.createElement('span');
    span.className='card-detail-arrow';
    span.setAttribute('aria-hidden','true');
    span.innerHTML='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 3.5 4.5 4.5L6 12.5"/></svg>';
    return span;
  }
  window.AnubisCardArrow={css,icon};
})();

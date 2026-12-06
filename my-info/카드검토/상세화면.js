(() => {
  'use strict';

  const shell = `
    #integrated-dialog[open] {
      --detail-panel:var(--surface-card);--detail-row-line:var(--border-hairline);
      --detail-section-line:var(--border-card);--detail-pad:clamp(16px,3vw,24px);
      box-sizing:border-box;padding:0;max-height:min(88dvh,860px);border-radius:12px;
      overscroll-behavior:contain;scroll-padding-block:64px 16px;background:var(--detail-panel);
      font-family:var(--font-sans);font-variant-numeric:tabular-nums;box-shadow:0 12px 48px #0003
    }
    :root[data-theme="dark"] #integrated-dialog {
      --detail-panel:#0b1210;--detail-row-line:#23312b;--detail-section-line:#364d42;border-color:#35473e
    }
    #integrated-dialog::backdrop {background:rgb(1 6 4 / .68)}
    #integrated-dialog .integrated-head {
      box-sizing:border-box;z-index:4;min-height:58px;margin:0;padding:6px var(--detail-pad);
      border-bottom:1px solid var(--detail-section-line);background:var(--detail-panel)
    }
    #integrated-title {margin:0;font-size:20px;font-weight:650;line-height:26px;letter-spacing:-.03em;overflow-wrap:anywhere}
    #integrated-title:focus {outline:none}
    #integrated-close {
      display:grid;place-items:center;flex:none;width:44px;height:44px;min-width:0;padding:0;
      margin-inline-end:-8px;border:0;border-radius:7px;background:transparent;color:var(--text-secondary)
    }
    #integrated-close:hover,#integrated-close:focus-visible {color:var(--text-strong);background:var(--surface-raised)}
    #integrated-close:focus-visible {outline:2px solid var(--text-accent);outline-offset:-2px}
    #integrated-content {display:grid;min-width:0;gap:16px;padding:16px var(--detail-pad) 20px}
    #integrated-content .voting-live {margin:0;border-top:1px solid var(--border-card)}
    #integrated-content [data-alert-back] {min-height:44px;justify-self:start;font-size:13px;font-weight:650}
    @media(max-width:480px) {
      #integrated-dialog {--detail-pad:14px;max-height:calc(100dvh - 28px)}
      #integrated-dialog .integrated-head {min-height:54px}
      #integrated-title {font-size:18px}
    }
    @media(prefers-reduced-transparency:reduce) {#integrated-dialog::backdrop {background:#080e0d}}

    #dlg {box-sizing:border-box;max-height:min(88dvh,860px);border-radius:14px;scroll-padding-block:68px 16px;overscroll-behavior:contain}
    #dlg .dlg {padding:0}
    #dlg .dlg-head {min-height:64px;margin:0;padding:10px clamp(12px,4vw,24px);border-bottom:1px solid var(--line)}
    #dlgClose {min-height:44px;min-width:52px;font-size:13px;font-weight:650}
    #dlgBody {display:grid;gap:14px;min-width:0;padding:16px clamp(12px,4vw,24px) 20px}
    #dlgBody .dlg-src,#dlgBody .live-check {margin:0}
    #dlg .dlg-foot {margin:0;padding:0 clamp(12px,4vw,24px) 18px}
    :is(#integrated-content,#dlgBody) [data-nickname-setting]{display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-height:44px;margin:0;padding:8px 10px;border:1px solid var(--border-card,var(--line));border-radius:8px}
    :is(#integrated-content,#dlgBody) [data-nickname-setting] input{margin:0;accent-color:var(--text-accent,var(--accent))}
    @media(forced-colors:active) {#integrated-dialog,#dlg {border:1px solid CanvasText}}
  `;

  const base = `
    :host{--detail-fill:var(--surface-raised,var(--bg,var(--card-bg)));--detail-line:var(--detail-row-line,var(--border-card,var(--border)));--detail-ink:var(--text-strong,var(--fg));--detail-muted:var(--text-secondary,var(--sub));font-variant-numeric:tabular-nums}
    .detail-surface {min-width:0;color:var(--detail-ink);font-family:var(--font-sans,inherit);font-variant-numeric:tabular-nums}
    :host(.integrated-details) .detail-surface {margin:0;padding:0;border:0;background:transparent}
    .detail-surface :is(td,dd,.number) {font-variant-numeric:tabular-nums}
    .detail-surface :is(a,button,input,select,summary):focus-visible {outline:2px solid var(--accent);outline-offset:2px}
    .detail-surface :is(h2,h3,h4) {line-height:1.35;letter-spacing:-.02em}
    .detail-surface :is(dt,dd) {min-width:0;overflow-wrap:anywhere}
  `;
  const dataRows = `
    .detail-surface{display:grid;gap:14px}
    .detail-surface>section {display:grid;gap:6px;min-width:0;margin:0;padding:0;border:0;border-radius:0;background:transparent}
    .detail-surface>section+section {padding-block-start:14px;border-block-start:1px solid var(--detail-section-line,var(--detail-line))}
    .detail-surface :is(h3,h4){margin:0;font-size:15px;font-weight:650}
    .detail-surface dl{display:grid;gap:0;margin:0;padding:0;border:0}
    .detail-surface dl>div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,auto);align-items:center;gap:8px 14px;min-height:36px;padding:6px 0;border:0}
    .detail-surface dl>div+div{border-top:1px solid var(--detail-line)}
    .detail-surface dt{color:var(--detail-muted);font-size:13px;line-height:1.35}
    .detail-surface dd{margin:0;text-align:end;line-height:1.35;font-weight:650}
    .detail-surface .foot{margin:0;padding-top:10px;border-top:1px solid var(--detail-line)}
    @media(max-width:380px){.detail-surface>section{padding-inline:0}.detail-surface dl>div{gap:8px}.detail-surface dt{font-size:12px}}
  `;
  const forms = {
    team: `
      .detail-surface .team-overview-summary{border:0;border-radius:0;padding:0 0 10px;background:transparent}
      .detail-surface .team-overview-summary h2{font-weight:650}.detail-surface .team-overview th{font-weight:650}
      .detail-surface .team-view>header:not(.team-overview-summary){border-bottom:1px solid var(--detail-line);padding-block-end:8px}
      .detail-surface .table-wrap:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
    `,
    voting: dataRows + `
      .detail-surface .vote-detail-weight{display:flex;gap:6px;align-items:baseline;margin:2px 0 6px}
      .vote-detail-weight strong{font-size:28px;line-height:1;letter-spacing:-.035em}.vote-detail-weight span{font-size:13px;color:var(--detail-muted)}
      .detail-surface .vote-detail-data{margin:0;padding:0;font-size:13px;color:var(--detail-muted)}
    `,
    power: dataRows + `
      .detail-surface .claim-row{display:flex;flex-wrap:wrap;align-items:center;margin:2px 0 0;gap:8px 12px}
      .detail-surface .claim-row .number{font-size:clamp(23px,5vw,30px)}
      .detail-surface .claim-row .claim{margin-inline-start:auto;max-width:100%;white-space:normal}
    `,
    balances: dataRows + `
      .detail-surface .ticker-list{border:0;border-radius:0;padding:0;background:transparent}
      .detail-surface .ticker-list>div{min-height:44px}.detail-surface .ticker-list a{min-height:36px;align-items:center}
      .detail-surface>a{justify-self:start;min-height:44px;display:flex;align-items:center}
    `,
    've-lock': dataRows + `
      .detail-surface>dl{padding:0;border:0;border-radius:0;background:transparent}
    `,
    liquidity: dataRows + `
      .detail-surface>.pool{margin:0;padding-inline:0;border-inline:0}
      .detail-surface .action{justify-self:start;min-height:44px}
    `,
    'team-reward': `
      article.detail-surface{padding:0;background:none;border:0}
      .reward-detail-table{font-size:13px;line-height:1.35}
      .reward-detail-table caption{padding:0 0 10px;font-size:14px;color:var(--detail-muted)}
      .reward-detail-table :is(td,th){padding:9px 6px;border-color:var(--detail-line);vertical-align:middle}
      .reward-detail-table thead{background:var(--detail-fill)}.reward-detail-table tbody tr:first-child{background:color-mix(in srgb,var(--accent) 7%,transparent)}
      .reward-detail-table tbody th small{margin-top:3px}.reward-detail-table tbody td{font-weight:600}
      @media(max-width:380px){.reward-detail-table{font-size:12px}.reward-detail-table :is(td,th){padding-inline:4px}}
    `,
    'member-activity': `
      article.detail-surface{padding:0;background:none;border:0;gap:14px}
      .detail-surface :is(.grade-shares,.grade-panel,.grade-report){min-width:0}
      .detail-surface>.grade-report{margin:0;padding:14px 0 0;border:0;border-top:1px solid var(--detail-section-line,var(--detail-line));border-radius:0;background:transparent}
      .detail-surface .grade-report :is(th,td){padding-block:7px}
      .detail-surface .grade-switch{min-height:44px;border-color:var(--detail-line)}
      .detail-surface :is(.activity-filter select,.sell-filter input){min-height:44px}
      .detail-surface .activity-row{min-height:52px;padding-block:8px}
      @media(max-width:380px){.detail-surface>.grade-report{padding:12px 0 0}}
    `,
    alerts: `
      .detail-surface>section+section {margin-top:10px;padding-top:10px;border-top:1px solid var(--detail-line)}
      .detail-surface button {min-height:44px}
    `
  };

  function style(text) {
    const sheet = document.createElement('style');
    sheet.textContent = text;
    return sheet;
  }

  function apply(host, id) {
    const root = host?.shadowRoot;
    const surface = root?.querySelector('article,section');
    if (!surface || !forms[id]) return host;
    surface.classList.add('detail-surface');
    root.append(style(base + forms[id]));
    return host;
  }

  document.head.append(style(shell));
  window.AnubisDetailDesign = {apply};
})();

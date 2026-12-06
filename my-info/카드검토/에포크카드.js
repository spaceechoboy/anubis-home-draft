(() => {
  'use strict';

  const cards = {
    'member-activity': '팀원 활동',
    'team-reward': '팀 보상'
  };
  const snapshot = {
    epoch: 10,
    oldestEpoch: 6,
    daysPerEpoch: 7,
    currentDay: 65,
    epochStart: Date.parse('2026-11-29T16:00:00Z'),
    epochFirstDay: 64,
    lastFinalizedDay: 63,
    dayLength: 86400000
  };
  // Verified wallet references bind each record to its full address. The displayed suffix is only a label.
  const teams = [
    { name: '0D57', ref: '51ef03f6ead987cd334edc3159896e784d3e197804a07db0fc2c26a8d3a0ac2f', registered: 307, wallets: 8, queued: 8, dai: '918.462882346403242106', activity: [
      ['A635', '2026-11-30T02:36:25Z', '50', '08c40b917c310ea0e77c600f58fb708dab5cd61480cdbba751046c08447d6995'],
      ['02D3', '2026-11-30T04:35:43Z', '50', '8563ddc1f9e98dd34e9fd2c75398f3a8645414f23255f916b4a90e0ed9ce884c'],
      ['E116', '2026-11-29T16:05:21Z', '17.252882346403242106', '07c20ba89bf88be09bf54704916255c404e34de59a519e979dbcf05e78402d57'],
      ['33A3', '2026-11-29T21:40:58Z', '100', '86c10568d9b1485a0faaf87669acef364caac42102726a3b4d792d7826666b55'],
      ['52AC', '2026-11-30T02:18:38Z', '500', '40e17be87b8c1b181cdacd091ae5a7fa8b05d8867145760a6cf43b02465be177'],
      ['E1D0', '2026-11-30T03:19:03Z', '200', 'ebdd7570ead3dc4c84e303d571661ea458013a8e7a202ad2833cfd863702fde3'],
      ['5A5E', '2026-11-30T03:48:11Z', '0.21', 'dac15f39dea20f180eb7c06384f07d37a9a9f69528285170dee5e02539d241d4'],
      ['A7AB', '2026-11-30T06:55:23Z', '1', '32c2f690b1dceaa7f948ced99975737f89e05ba499d7fcc60549d9914a7915a0']
    ] },
    { name: '595D', ref: 'fadc826893bbf4e85c03e656708271171d3bc5d16f1d1e5b95c904f678c7fa1e', registered: 17, wallets: 4, queued: 4, dai: '490', activity: [
      ['0AA0', '2026-11-30T04:04:30Z', '50', 'f8d9b8818606561c41ef2ce68045b62d9314515d853033d42dd34ed1c2b5c3eb'],
      ['AF67', '2026-11-30T04:04:59Z', '50', '7cab5ff1d7c780b06a3366f538d6778f123f0ef5c25f851a3ef2aba4739d406b'],
      ['7726', '2026-11-29T17:15:42Z', '125', 'bdff9b47d309c80737a350379c041ab5f9ad6a53554a9a6961d18ea9f858b5a7'],
      ['AF0D', '2026-11-29T20:34:42Z', '265', 'd1c72892c3315c856f1c776016a48cd356878488ca8ebab20eae3c0acf6eceaf']
    ] },
    { name: '2786', ref: '72681fd3eaeebb858bc42dc6b59a817f26546bf0a8daadf18297129492c3b571', registered: 18, wallets: 2, queued: 2, dai: '500.968557551920813702', activity: [
      ['105B', '2026-11-30T04:55:37Z', '350', '8ad97fc36382e7dcec82f1766f6260cf48ff4154c0b54880b079319dfb27af80'],
      ['17A0', '2026-11-30T05:19:54Z', '150.968557551920813702', 'b58006f43afd6228ecae28dba597c3e346248af596c2c6d122ab3e261de388c3']
    ] }
  ];
  const organizationPage = new URL('../조직도-상세/index.html', document.currentScript?.src || document.baseURI);
  const activityCount = teams.reduce((sum, team) => sum + team.queued, 0);
  // Two RPC scans for PowerBurnQueued returned no Day 64 events among eligible membership candidates.
  const burnCount = 0;
  // Gross DAI entries by registered members, epoch 10 to the snapshot vs. the same elapsed time in epoch 9.
  // Entry amounts only, so natural Power decay does not affect the comparison.
  const epochEntry = {
    current: '2766.960104144064514550',
    previous: '1873.749574956690986144'
  };
  // Referral records of all 342 registered wallets were compared at blocks 20,397,496 and 20,550,229: no new link.
  // The whole range is a checked zero, so each team and Day 64 inside that range are zero as well.
  const confirmedNewReferrals = 0;
  // Rows are [label suffix, ISO time, amount, wallet ref], keyed by team name.
  // A type with no entry here was never collected. An empty array means a checked zero.
  const collected = new Map([
    ['dai-entry', Object.fromEntries(teams.map(team => [team.name, team.activity]))],
    ['lgns-burn', Object.fromEntries(teams.map(team => [team.name, []]))]
  ]);
  const evidence = window.AnubisMemberEvents;
  for (const [type, byTeam] of Object.entries(evidence.byType)) collected.set(type, byTeam);
  const activityTypes = [
    { id: 'dai-entry', label: 'DAI 진입', unit: 'DAI' },
    { id: 'lgns-burn', label: 'LGNS 소각', unit: 'LGNS' },
    { id: 'reward-claim', label: '보상 수령', unit: 'AiLGNS' },
    { id: 'turbine-activate', label: '터빈 활성', unit: 'DAI' },
    { id: 'turbine-buy', label: '터빈 매수', unit: 'DAI' },
    { id: 'dex-sell', label: 'DEX 매도', unit: 'DAI', minimum: true },
    { id: 'lp-add', label: 'LP 추가', unit: 'DAI' },
    { id: 'lp-remove', label: 'LP 회수', unit: 'DAI' },
    { id: 'gauge-stake', label: '게이지 예치', unit: 'LP' },
    { id: 'gauge-unstake', label: '게이지 해제', unit: 'LP' },
    { id: 'lp-unstaked', label: 'LP 미예치 상담', unit: 'LP', countUnit: '개' }
  ];
  // HELIX community history captured on Day 65. Wallet totals were checked against the fixed-block roots.
  const rewardHistory = new Map([
    [36, ['0.026885316592846054', '0.185319607803505579', '0.162000000000000000']],
    [37, ['0.078400025226004710', '0.535735584671609724', '0.168000000000000000']],
    [38, ['0.066720208619716244', '0.742548527480435085', '0.171000000000000000']],
    [39, ['0.006337881752572700', '0.684342248608485392', '0.175500000000000000']],
    [40, ['0.047827842651713794', '1.223261693972228131', '0.180100000000000000']],
    [41, ['0.012727786351548719', '0.490859416149519909', '0.181200000000000000']],
    [42, ['0.018606119403040549', '2.112087333227483750', '0.182500000000000000']],
    [43, ['0.010954571941658935', '0.295552727781285241', '0.183300000000000000']],
    [44, ['0.110644694796592067', '1.504380372616944851', '0.183900000000000000']],
    [45, ['0.033659000961235693', '0.462692890167060242', '0.184600000000000000']],
    [46, ['0.079880458808686094', '0.837180453838306037', '0.185200000000000000']],
    [47, ['0.052223519138866494', '0.509581838444284729', '0.185900000000000000']],
    [48, ['0.008052495527763640', '0.628574623473979457', '0.186600000000000000']],
    [49, ['0.008049560472068751', '0.129246688880006164', '0.187200000000000000']],
    [50, ['0.009244067470674343', '0.274968451884564508', '0.187800000000000000']],
    [51, ['0.024986144770998315', '0.413743142184649376', '0.188400000000000000']],
    [52, ['0.008118831227408858', '0.281329653880258212', '0.188900000000000000']],
    [53, ['0.010521463120287259', '0.051854927228307146', '0.189600000000000000']],
    [54, ['0.033344880018986608', '0.139952717261456006', '0.190100000000000000']],
    [55, ['0.057851962617453776', '0.262496995237787941', '0.190600000000000000']],
    [56, ['0.009935819557743818', '0.055347245234740308', '0.191200000000000000']],
    [57, ['0.015015716675881271', '0.094392368172305134', '0.191900000000000000']],
    [58, ['0.014954625229441090', '0.071047434168102874', '0.192500000000000000']],
    [59, ['0.006543126664194040', '0.027270101456988580', '0.192900000000000000']],
    [60, ['0.021236870035381793', '0.060096421667516422', '0.193400000000000000']],
    [61, ['0.038080653627558912', '0.184965303829661317', '0.194100000000000000']],
    [62, ['0.092101067462585345', '0.480424960904611841', '1.452500000000000000']],
    [63, ['0.162573307651908809', '0.511841922844621322', '1.461500000000000000']],
    [64, ['0.002733015368658350', '0.172843058763368059', '1.469500000000000000']],
  ]);
  // Registered member DAI entries use the referral path at the event block.
  const activities = new Map([
    [36, [['0D57', 6, '183.263977347582007095'], ['2786', 1, '150'], ['595D', 2, '514']]],
    [37, [['0D57', 6, '2437'], ['595D', 4, '1130']]],
    [38, [['0D57', 8, '2285.376785360224815865'], ['595D', 1, '65']]],
    [39, [['0D57', 10, '8581'], ['2786', 1, '100'], ['595D', 3, '234']]],
    [40, [['0D57', 10, '2174'], ['595D', 2, '147.259158244388978521']]],
    [41, [['0D57', 9, '1625'], ['595D', 4, '575']]],
    [42, [['0D57', 8, '12066.5'], ['595D', 3, '289.248446480010467835']]],
    [43, [['0D57', 9, '783'], ['595D', 1, '20']]],
    [44, [['0D57', 7, '624'], ['2786', 2, '1300'], ['595D', 3, '1230']]],
    [45, [['0D57', 8, '845'], ['2786', 1, '200'], ['595D', 1, '300']]],
    [46, [['0D57', 9, '720'], ['595D', 3, '600']]],
    [47, [['0D57', 11, '2607'], ['595D', 1, '200.333357916941240019']]],
    [48, [['0D57', 12, '1093'], ['2786', 1, '200'], ['595D', 4, '346']]],
    [49, [['0D57', 9, '1771.16606427770168622'], ['595D', 4, '137']]],
    [50, [['0D57', 8, '1637'], ['595D', 5, '1177']]],
    [51, [['0D57', 7, '1146'], ['2786', 1, '200'], ['595D', 3, '471.647973041899104074']]],
    [52, [['0D57', 9, '2078'], ['595D', 6, '1356.466897460108825583']]],
    [53, [['0D57', 8, '1940.122244411238010258'], ['595D', 7, '8596']]],
    [54, [['0D57', 4, '237'], ['595D', 7, '434']]],
    [55, [['0D57', 14, '16560.8'], ['595D', 5, '609.798537904898599092']]],
    [56, [['0D57', 13, '2023.404030313446268262'], ['595D', 4, '353']]],
    [57, [['0D57', 12, '537.824883328726156888'], ['595D', 6, '470']]],
    [58, [['0D57', 11, '428.924691627964829256'], ['595D', 8, '490']]],
    [59, [['0D57', 14, '3888.384951171831194857'], ['595D', 5, '348']]],
    [60, [['0D57', 11, '690.842445766678118798'], ['595D', 3, '307']]],
    [61, [['0D57', 12, '4990.4'], ['2786', 1, '200'], ['595D', 8, '595.7884217397408104']]],
    [62, [['0D57', 4, '258.6'], ['595D', 5, '413']]],
    [63, [['0D57', 18, '4160.3899111138276773'], ['2786', 1, '90'], ['595D', 2, '269']]],
    [64, teams.map(({ name, queued, dai }) => [name, queued, dai])],
    [65, [['0D57', 7, '563.528664245740458742'], ['595D', 3, '294']]]
  ]);
  const rewardParts = ['성장', '네트워크', '합의'];
  let chartEpoch = snapshot.epoch;
  const chosenDays = new Map();

  const zones = { ko: 'Asia/Seoul', en: 'America/New_York', ja: 'Asia/Tokyo', zh: 'Asia/Shanghai' };
  const zoneLabels = { ko: 'KST', en: 'ET', ja: 'JST', zh: 'UTC+8' };

  const css = `
    :host{display:block;min-width:0;container-type:inline-size;--bg:#f2f5f7;--fg:#1e2a23;--sub:#52615a;--border:#d7dfd9;--accent:#47751f;--dim:#85938b;font:15px/1.5 system-ui,-apple-system,'Apple SD Gothic Neo',sans-serif;font-variant-numeric:tabular-nums}
    @media(prefers-color-scheme:dark){:host{--bg:#0e1913;--fg:#f4f8f3;--sub:#a6b5aa;--border:#293a2e;--accent:#a0e45c;--dim:#88998e}}
    *{box-sizing:border-box} article{color:var(--fg);background:var(--bg);border:1px solid var(--border);border-radius:4px;padding:18px clamp(12px,4vw,22px)} article.compact{max-width:320px}
    h2,h3,h4,p,dl,dd,figure{margin:0} h4{font-size:13px} h2{font-size:16px;font-weight:650} h3{font-size:15px} p,figcaption{overflow-wrap:anywhere} .muted,dt,small{font-size:12px;color:var(--sub)}
    .metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 5px;margin-top:11px}
    @container(min-width:450px){.metrics{grid-template-columns:repeat(3,minmax(0,1fr))}}
    .metrics dd{text-align:left}.number{font-size:26px;font-weight:700;line-height:1.3;letter-spacing:-.035em}.unit{font-size:12px;font-weight:550;margin-left:4px;color:var(--sub)}
    button,a{font:inherit;color:inherit} button{cursor:pointer} a{color:var(--accent)} :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
    .card-detail-trigger{width:100%;min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0;border:0;background:none;text-align:left;font-weight:inherit}
    .reward-value{margin-top:10px;display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 9px}
    .chart{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;margin-top:9px}
    .epoch-pager{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:5px;border-bottom:1px solid var(--border);font-size:13px;font-weight:650}
    .epoch-pager button{display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;background:none;font-size:22px;line-height:1;border-radius:4px}
    .epoch-pager button:disabled{color:var(--dim);cursor:default}
    .bar{border:0;position:relative;background:none;color:var(--sub);font-size:clamp(9px,2.6vw,12px);padding:5px 0 4px;min-height:87px;min-width:0;display:flex;flex-direction:column;gap:4px;justify-content:flex-end;align-items:center;white-space:nowrap}
    .bar-date small{display:block;font-size:inherit;line-height:1.15}
    .bar-fill{width:55%;max-width:32px;background:var(--dim);border-radius:3px 3px 0 0}
    .bar[aria-pressed=true] .bar-fill,.bar:hover .bar-fill,.bar:focus-visible .bar-fill{background:var(--accent)}
    .bar .bar-fill.missing{height:0;border:0;border-top:1px dashed var(--dim);background:none}
    .bar[aria-pressed=true]{color:var(--fg);font-weight:700}
    .bar-tip{position:fixed;z-index:1100;inset:auto;width:max-content;max-width:calc(100vw - 16px);margin:0;background:var(--bg);color:var(--fg);border:1px solid var(--border);padding:8px 11px;border-radius:6px;box-shadow:0 4px 18px #0003;font:12px/1.5 system-ui,sans-serif;overflow:auto;pointer-events:none}
    .bar-tip[data-off-plot]{pointer-events:auto}.bar-tip strong,.bar-tip span{display:block}.bar-tip[hidden]{display:none}
    .selected{border-top:1px solid var(--border);margin-top:8px;padding-top:8px}.selected .values{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.values dd{font-weight:650}
    .reward-detail-table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:13px}
    .reward-detail-table caption{text-align:left;font-weight:650;padding:0 0 8px}
    .reward-detail-table th,.reward-detail-table td{padding:7px 4px;text-align:right;border-bottom:1px solid var(--border);overflow-wrap:anywhere;vertical-align:top}
    .reward-detail-table tr>:first-child{width:34%;text-align:left}.reward-detail-table th small{display:block;font-size:11px;font-weight:400}
    .details{display:grid;gap:12px}.details h3{margin-top:4px}.details p{font-size:14px}.details p.muted{font-size:12px}.details dl{display:grid;gap:5px}.details dl>div{display:flex;justify-content:space-between;gap:8px}.details dd{text-align:right}
    .grade-shares,.grade-report,.grade-panel{display:grid;gap:9px;min-width:0}.grade-report{border-top:1px solid var(--border);padding-top:12px}.grade-panel strong{overflow-wrap:anywhere}
    .grade-teams{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
    .grade-switch{display:grid;justify-items:center;align-content:start;gap:4px;min-width:0;min-height:44px;padding:7px 2px;border:1px solid transparent;border-radius:5px;background:transparent;font-size:clamp(11px,3.4vw,13px);font-weight:650;line-height:1.25;overflow-wrap:anywhere}
    .grade-switch:hover,.grade-switch:focus-visible{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,var(--bg))}.grade-switch small{font-size:11px;font-weight:500}
    .grade-report table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:12px}.grade-report th,.grade-report td{padding:5px 3px;border-bottom:1px solid var(--border);text-align:right;vertical-align:middle;overflow-wrap:anywhere}.grade-report th:first-child{width:34%;text-align:left}
    .grade-report td,.team-figures dd{font-weight:650}.grade-report small,.team-figures small{display:block;font-size:11px;font-weight:400}
    .grade-report caption{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
    .epoch-total{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 10px}.epoch-total .change{font-size:14px;font-weight:650;color:var(--accent)}
    .unchecked{color:var(--sub)}.team-figures{display:grid;gap:7px}.team-figures h4{margin:0;font-size:13px}.details .team-figures dt{flex:none;max-width:48%}
    .team-power{border-top:1px solid var(--border);padding-top:12px;min-width:0}
    .grade-link,.grade-back{min-height:44px;padding:0;border:0;background:none;text-align:left;font-weight:650;text-decoration:underline;text-underline-offset:3px}.grade-link{width:100%}.grade-back{justify-self:start;font-size:13px}
    .grade-swatch{display:inline-block;width:9px;height:9px;margin-right:6px;border:1px solid var(--border);border-radius:50%;background:var(--grade-chip)}
    .report-heading,.activity-row{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px 10px}
    .report-heading h3{margin:0}.activity-list{list-style:none;margin:0;padding:0}.activity-row{padding:6px 0;border-bottom:1px solid var(--border);min-height:48px}
    .wallet-identity,.event-values{display:grid;min-width:0}.activity-row .event-values{text-align:right;margin-inline-start:auto}.activity-row time,.wallet-identity small{color:var(--sub);font-size:11px}.org-link{display:inline-grid;place-items:center;width:44px;height:44px;flex:none;border-radius:4px}
    [hidden]{display:none!important}
    .epoch-entry{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 10px;margin-top:10px;padding-bottom:11px;border-bottom:1px solid var(--border)}.epoch-entry h3{width:100%}.epoch-entry h3,.day-title{font-size:13px;font-weight:650}.epoch-entry .change{font-size:14px;font-weight:650;color:var(--accent)}.day-title{margin-top:10px}
    .activity-filter{display:flex;align-items:center;gap:8px;font-size:13px}.activity-filter select{min-width:0;max-width:100%;min-height:36px;padding:5px 8px;border:1px solid var(--border);border-radius:5px;background:var(--bg);color:inherit;font:inherit;font-size:16px}
    .period-heading{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
    .period-heading .card-detail-trigger{width:auto;flex:1;min-width:max-content}
    .period-switch{display:inline-flex;gap:2px;align-items:center;padding:2px;border:1px solid var(--border);border-radius:7px}
    .period-switch button{font-family:inherit;font-size:12px;line-height:1.2;font-weight:550;min-height:28px;padding:0 9px;border:0;border-radius:4px;color:var(--sub);background:transparent}
    .period-switch button[aria-pressed=true]{background:color-mix(in srgb,var(--fg) 11%,transparent);color:var(--fg)}
    .sell-filter{display:flex;align-items:center;flex-wrap:wrap;gap:6px;font-size:13px}.sell-filter input{width:110px;min-height:36px;padding:5px 8px;border:1px solid var(--border);border-radius:5px;background:transparent;color:inherit;font:inherit;font-size:16px}.sell-filter input[aria-invalid=true]{border-color:#c43d3d}
    .activity-status{padding:4px 0}
    .event-values small{font-size:11px}.wallet-identity a{font-size:12px;min-height:24px;display:inline-flex;align-items:center;justify-self:start}
    @container(max-width:340px){.bar{min-height:81px}.details{padding-inline:9px}}
  `;

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function presentation() {
    const requested = document.getElementById('timelineLocale')?.value || document.documentElement.lang || 'ko';
    const language = requested.toLowerCase().split('-')[0];
    const key = Object.hasOwn(zones, language) ? language : 'ko';
    const timeZone = zones[key];
    const zoneLabel = zoneLabels[key];
    const short = new Intl.DateTimeFormat('en-US', { timeZone: zones.ko, month: '2-digit', day: '2-digit' });
    const weekday = new Intl.DateTimeFormat(key, { timeZone: zones.ko, weekday: 'short' });
    const clock = new Intl.DateTimeFormat(key, {
      timeZone, month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    });
    const number = (value, digits = 0) => new Intl.NumberFormat(key, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    }).format(value);
    const hour = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    const date = new Intl.DateTimeFormat('en-US', { timeZone, month: '2-digit', day: '2-digit' });
    return {
      clock: value => hour.format(new Date(value)),
      date: value => date.format(new Date(value)),
      zone: zoneLabel,
      day: value => short.format(value),
      weekday: value => weekday.format(value),
      time: value => `${clock.format(new Date(value))} ${zoneLabel}`,
      number
    };
  }

  function detailHeading(id) {
    const heading = el('h2'), button = el('button', null, 'card-detail-trigger');
    button.type = 'button';
    button.setAttribute('aria-label', `${cards[id]} 상세`);
    button.setAttribute('aria-haspopup', 'dialog');
    button.append(el('span', cards[id]));
    const arrow = window.AnubisCardArrow?.icon();
    if (arrow) button.append(arrow);
    button.onclick = () => window.dispatchEvent(new CustomEvent('anubis-card-detail', { detail: id }));
    heading.append(button);
    return heading;
  }

  function metric(value, unit) {
    const result = el('span', value, 'number');
    result.append(el('span', unit, 'unit'));
    return result;
  }

  function definitions(rows, className) {
    const dl = el('dl', null, className);
    for (const [label, value] of rows) {
      const row = el('div');
      const dd = el('dd');
      if (typeof value === 'string') dd.textContent = value;
      else dd.append(value);
      row.append(el('dt', label), dd);
      dl.append(row);
    }
    return dl;
  }

  function raw18(value) {
    const [whole, fraction = ''] = value.split('.');
    return BigInt(whole + fraction.padEnd(18, '0'));
  }

  function decimal18(raw) {
    return `${raw / 10n ** 18n}.${String(raw % 10n ** 18n).padStart(18, '0')}`;
  }

  function daysInEpoch(epoch) {
    const first = snapshot.epochFirstDay + (epoch - snapshot.epoch) * snapshot.daysPerEpoch;
    return Array.from({ length: snapshot.daysPerEpoch }, (_, index) => {
      const id = first + index;
      const parts = rewardHistory.get(id);
      const inProgress = id === snapshot.currentDay;
      return {
        start: snapshot.epochStart + (id - snapshot.epochFirstDay) * snapshot.dayLength,
        activity: activities.get(id),
        parts,
        total: parts ? parts.reduce((sum, part) => sum + raw18(part), 0n) : null,
        inProgress,
        status: parts ? (id > snapshot.lastFinalizedDay ? '잠정 배정' : '') : (inProgress ? '진행 중 · 미집계' : '미집계')
      };
    });
  }

  function epochPager(initialEpoch, render) {
    const nav = el('nav', null, 'epoch-pager');
    nav.setAttribute('aria-label', '보상 에포크 이동');
    const current = el('span');
    current.setAttribute('aria-live', 'polite');
    const previous = el('button', '‹'), next = el('button', '›');
    for (const [button, label] of [[previous, '이전 에포크'], [next, '다음 에포크']]) {
      button.type = 'button';
      button.setAttribute('aria-label', label);
    }
    let epoch = initialEpoch;
    function show() {
      current.textContent = `에포크 ${epoch} · KST`;
      previous.disabled = epoch <= snapshot.oldestEpoch;
      next.disabled = epoch >= snapshot.epoch;
      render(epoch);
    }
    previous.onclick = () => { epoch--; show(); if (previous.disabled) next.focus(); };
    next.onclick = () => { epoch++; show(); if (next.disabled) previous.focus(); };
    nav.append(previous, current, next);
    show();
    return nav;
  }

  function organizationIcon() {
    const ns = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(ns, 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('width', '20');
    icon.setAttribute('height', '20');
    icon.setAttribute('aria-hidden', 'true');
    icon.setAttribute('focusable', 'false');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4m-6 4v-4h12v4');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.6');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    icon.append(path);
    return icon;
  }

  async function nicknameEntries() {
    if (!window.OrgKpiLink) return new Map();
    let saved;
    try {
      saved = JSON.parse(localStorage.getItem('awk.org.names') || '{}');
    } catch {
      return new Map();
    }
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return new Map();
    const refs = new Set(teams.map(team => team.ref));
    for (const byTeam of collected.values()) {
      for (const event of Object.values(byTeam).flat()) refs.add(event[3]);
    }
    const matches = await Promise.all(Object.entries(saved).flatMap(([address, value]) => {
      if (!/^0x[0-9a-f]{40}$/i.test(address) || typeof value !== 'string') return [];
      const name = value.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, 40);
      if (!name) return [];
      return window.OrgKpiLink.key(address).then(ref => [ref, { address, name }]);
    }));
    return new Map(matches.filter(([ref]) => refs.has(ref)));
  }

  function entryChange(format, now = raw18(epochEntry.current), before = raw18(epochEntry.previous)) {
    const change = now - before, size = change < 0n ? -change : change;
    const sign = change < 0n ? '−' : change > 0n ? '+' : '';
    return {
      amount: `${sign}${format.number(decimal18(size), 2)} DAI`,
      // Two decimals, rounded half up. There is no rate against zero.
      rate: before ? `${sign}${format.number(Number((size * 10000n + before / 2n) / before) / 100, 2)}%` : null
    };
  }

  // Optional, read at render time. Anything missing or malformed stays unconfirmed:
  // { day: { teams: { '0D57': { newReferrals: 0 } } },
  //   epoch: { teams: { '0D57': { previousDai: '12.5', newReferrals: 0 } },
  //     activity: { period, population, excludesSales: true, teams: { '0D57': { wallets, eligible, count } } },
  //     vote: { period, population, teams: { '0D57': { wallets, eligible } } } } }
  const isCount = value => Number.isSafeInteger(value) && value >= 0;
  const extra = period => window.AnubisActivityEvidence?.[period] || {};

  function newReferrals(period, team) {
    const value = extra(period).teams?.[team.name]?.newReferrals;
    return value === undefined ? confirmedNewReferrals : isCount(value) ? value : null;
  }

  // Each team's entries in epoch 9 up to the same elapsed time, or null when unconfirmed.
  // Both full days that contain that time are known; a team with no entry on either has a checked zero.
  function previousEntries() {
    const total = raw18(epochEntry.previous);
    const days = [0, 1].map(offset => activities.get(snapshot.epochFirstDay - snapshot.daysPerEpoch + offset));
    const inferred = teams.map(team => days.every(rows => rows && !rows.some(([name]) => name === team.name)) ? 0n : null);
    const given = teams.map((team, index) => {
      const value = extra('epoch').teams?.[team.name]?.previousDai;
      return typeof value === 'string' && /^\d+(\.\d{1,18})?$/.test(value) ? raw18(value) : inferred[index];
    });
    const sum = given.reduce((all, value) => all + (value ?? 0n), 0n);
    // Team figures that cannot add up to the checked total are not used.
    const consistent = given.every(value => value !== null) ? sum === total : sum <= total;
    return new Map(teams.map((team, index) => [team.name, (consistent ? given : inferred)[index]]));
  }

  // Shown only with a stated period and population, for all three teams.
  function participation(kind) {
    const data = extra('epoch')[kind];
    if (!data?.period || !data.population || (kind === 'activity' && data.excludesSales !== true)) return null;
    const complete = teams.every(({ name }) => {
      const row = data.teams?.[name];
      return row && isCount(row.wallets) && isCount(row.eligible) && row.eligible > 0 && row.wallets <= row.eligible &&
        (kind !== 'activity' || isCount(row.count));
    });
    return complete ? data : null;
  }

  function mountActivity(article, format) {
    const heading = article.querySelector('h2');
    heading.classList.add('period-heading');
    heading.setAttribute('aria-label', cards['member-activity']);
    const switcher = el('span', null, 'period-switch');
    switcher.setAttribute('role', 'group');
    switcher.setAttribute('aria-label', '팀원 활동 기간');
    const summary = el('section', null, 'epoch-entry');
    summary.setAttribute('aria-live', 'polite');
    summary.setAttribute('aria-atomic', 'true');
    const stats = el('dl', null, 'metrics');
    const buttons = [];
    function select(period) {
      const inEpoch = period === 'epoch';
      for (const button of buttons) button.setAttribute('aria-pressed', String(button.value === period));
      const byTeam = new Map(teams.map(team => [team.name, { count: 0, dai: 0n }]));
      const first = inEpoch ? snapshot.epochFirstDay : snapshot.currentDay;
      let complete = true;
      for (let day = first; day <= snapshot.currentDay; day++) {
        const rows = activities.get(day);
        if (!rows) { complete = false; break; }
        for (const [id, count, dai] of rows) {
          const total = byTeam.get(id);
          total.count += count;
          total.dai += raw18(dai);
        }
      }
      summary.replaceChildren(el('h3', '신규 DAI 진입'));
      const totals = [...byTeam.values()];
      const dai = totals.reduce((sum, row) => sum + row.dai, 0n);
      summary.append(complete ? metric(format.number(decimal18(dai), 2), 'DAI') : el('span', '미집계', 'muted'));
      if (complete && inEpoch) {
        const change = entryChange(format, dai);
        if (change.rate) {
          const rate = el('span', change.rate, 'change');
          rate.title = '이전 에포크 같은 시점 대비';
          summary.append(rate);
        }
      }
      const rows = [];
      if (complete) {
        rows.push(['DAI 진입', metric(format.number(totals.reduce((sum, row) => sum + row.count, 0)), '건')],
          ['진입 팀', metric(format.number(totals.filter(row => row.count > 0).length), '팀')]);
      }
      // A checked zero across the entire epoch also covers its current day.
      const referrals = teams.map(team => newReferrals('epoch', team));
      if (referrals.every(isCount) && (inEpoch || referrals.every(value => value === 0))) {
        rows.push(['새 팀원', metric(format.number(referrals.reduce((sum, value) => sum + value, 0)), '명')]);
      }
      stats.replaceChildren(...definitions(rows).children);
    }
    for (const [value, text] of [['day', '오늘'], ['epoch', '에포크']]) {
      const button = el('button', text);
      button.type = 'button';
      button.value = value;
      button.onclick = () => select(value);
      buttons.push(button);
      switcher.append(button);
    }
    heading.append(switcher);
    article.append(summary, el('p', '활동', 'day-title'), stats);
    select('day');
  }

  const thresholdKey = 'anubis:4066-266f:sell-minimum:v1';
  const sellRule = {
    normalize(value) {
      const input = value.trim().replaceAll(',', '');
      return /^(\d+(\.\d{0,18})?)?$/.test(input) ? input : null;
    },
    read() {
      try { return this.normalize(localStorage.getItem(thresholdKey) || '') || ''; } catch { return ''; }
    },
    save(value) {
      // A value saved anywhere else supersedes the text restored for this panel.
      if (memory) memory.sell = null;
      try { localStorage.setItem(thresholdKey, value); } catch { /* local preference is optional */ }
    },
    matchesByTeam(value) {
      if (!value) return [];
      return Object.entries(collected.get('dex-sell') || {}).map(([team, rows]) => ({
        team, count: rows.filter(row => raw18(row[2]) >= raw18(value)).length
      })).filter(result => result.count);
    }
  };
  let requestedType = null, requestedTeam = null;
  function openActivity(type, show, team) {
    requestedType = type; requestedTeam = team;
    try { show(); } finally { requestedType = null; requestedTeam = null; }
  }
  const teamsBySize = teams.slice().sort((a, b) => b.registered - a.registered);
  // team is null on the overview, a team name, or 'all'. History is read only when returning to this page.
  let memory = null, panelDialog = null;
  function panelMemory() {
    if (!memory) {
      const returning = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
      const state = returning && history.state?.kpiFocus ? history.state : {};
      memory = {
        team: state.epochActivityTeam ?? null, type: state.epochActivityType ?? 'all',
        sell: state.epochSellMinimum ?? null, opener: state.epochActivityOpener ?? null
      };
    }
    return memory;
  }

  const recordsOf = (type, team) => collected.get(type.id)?.[team.name];
  const sampled = type => evidence.partial.includes(type.id);

  function scopeSummary(type, scope) {
    const checked = scope.filter(team => recordsOf(type, team));
    return {
      checked: checked.length > 0,
      partial: sampled(type) || checked.length !== scope.length,
      rows: checked.flatMap(owner => recordsOf(type, owner).map(event => ({ event, owner, type })))
    };
  }

  function countText(format, type, count, partial) {
    return (partial ? '≥' : '') + format.number(count) + (type.countUnit || '건');
  }

  function sellFilterField(statusId, onChange) {
    const saved = panelMemory();
    const label = el('label', '최소 매도액', 'sell-filter'), input = el('input');
    input.id = 'epoch-sell-minimum';
    input.inputMode = 'decimal';
    input.autocomplete = 'off';
    input.placeholder = '예: 1000';
    input.value = saved.sell ?? sellRule.read();
    input.setAttribute('aria-describedby', statusId);
    input.oninput = () => {
      const value = sellRule.normalize(input.value);
      if (value !== null) sellRule.save(value);
      saved.sell = input.value;
      onChange();
    };
    label.append(input, 'DAI 이상');
    // Returns the raw minimum, or null when the text is not a number.
    const minimum = active => {
      label.hidden = !active;
      const entered = sellRule.normalize(input.value);
      input.setAttribute('aria-invalid', String(entered === null));
      if (!active) return 0n;
      return entered === null ? null : entered ? raw18(entered) : 0n;
    };
    return { label, minimum };
  }

  function timeNode(format, timestamp) {
    const time = el('time', `${format.date(timestamp)} ${format.clock(timestamp)}`);
    time.dateTime = timestamp;
    time.title = format.time(timestamp);
    return time;
  }

  function eventParts(ctx, type, [id, , amount, ref, proof], mixed) {
    const { format } = ctx;
    const identity = el('div', null, 'wallet-identity'), values = el('div', null, 'event-values');
    const alias = ctx.names.get(ref)?.name, label = alias || `…${id}`;
    identity.append(el('strong', label));
    if (alias) identity.append(el('small', `…${id}`));
    if (mixed) identity.append(el('small', type.label + (sampled(type) ? ' · 확인분' : '')));
    const unit = proof?.unit || type.unit;
    const precision = unit === 'LP' || unit === 'AiLGNS' ? 8 : 2;
    values.append(el('strong', `${format.number(amount, precision)} ${unit}`));
    if (proof) {
      if (!mixed) {
        identity.append(el('small', proof.pool));
        if (proof.sold) values.append(el('small', format.number(proof.sold, 8) + ' AiLGNS 풀 투입'));
        if (proof.received) values.append(el('small', format.number(proof.received, 8) + ' AiLGNS 수령'));
      }
      const tx = el('a', '거래 확인');
      tx.href = 'https://browser.anubispace.org/tx/' + proof.tx;
      tx.target = '_blank';
      tx.rel = 'noopener noreferrer';
      identity.append(tx);
    }
    return { identity, values, label };
  }

  const majorShare = 3;
  const remainderColor = '#81918c';
  const walletColors = ['#65aa66', '#d79849', '#589abc', '#ab7bb9', '#cf776e', '#72a69f', '#a5aa46', '#747dc4', '#b08363', '#b976a0'];

  // Each wallet's part of the team's DAI entries on the recorded day, largest first.
  function walletShares(team) {
    const sums = new Map();
    for (const [, , amount, ref] of team.activity) sums.set(ref, (sums.get(ref) || 0n) + raw18(amount));
    const total = [...sums.values()].reduce((sum, value) => sum + value, 0n);
    return [...sums].sort((a, b) => (a[1] === b[1] ? 0 : a[1] > b[1] ? -1 : 1)).map(([ref, sum], index) => {
      const share = total ? Number(sum * 100000000n / total) / 1000000 : 0;
      return { ref, share, color: (share >= majorShare && walletColors[index]) || remainderColor };
    });
  }

  // The epoch up to the snapshot. Day 65 has team totals but no wallet records.
  function epochTotal(team) {
    let count = 0, dai = 0n;
    for (const [day, rows] of activities) {
      if (day < snapshot.epochFirstDay) continue;
      for (const [name, entries, amount] of rows) {
        if (name !== team.name) continue;
        count += entries;
        dai += raw18(amount);
      }
    }
    return { count, dai };
  }

  // Rows are shared by the overview table and the team view. A cell is [main text, smaller text]; null is unconfirmed.
  function dayRows({ format }) {
    const stats = window.AnubisTeam?.stats?.() || [];
    const trim = raw => {
      const [whole, fraction] = decimal18(raw).split('.');
      const digits = fraction.replace(/0+$/, '').length;
      return format.number(`${whole}.${fraction}`, digits);
    };
    const burned = team => (recordsOf({ id: 'lgns-burn' }, team) || []).reduce((sum, row) => sum + raw18(row[2]), 0n);
    const dayTotal = teams.reduce((sum, team) => sum + raw18(team.dai), 0n);
    return [
      { label: '새 팀원',
        cell: team => { const value = newReferrals('day', team); return value === null ? null : [`${format.number(value)}명`]; } },
      // Grades come from a later public sample, so they are a confirmed count and not a Day 64 change.
      { label: 'P등급자 수', cell: team => {
        const row = stats.find(item => item.name === team.name);
        if (!row || !isCount(row.ranked) || !isCount(row.unknownRank)) return null;
        if (!row.ranked && row.unknownRank) return null;
        return [`${row.unknownRank ? '≥' : ''}${format.number(row.ranked)}명`];
      } },
      { type: 'dai-entry', label: '신규 DAI 진입', teamNote: '', note: `${format.number(activityCount)}건 · ${format.number(decimal18(dayTotal), 2)} DAI`,
        cell: team => [`${format.number(team.queued)}건`, `${format.number(team.dai, 2)} DAI`] },
      { type: 'lgns-burn', label: 'LGNS 소각', teamNote: '', note: `${format.number(burnCount)}건`, cell: team => {
        const records = recordsOf({ id: 'lgns-burn' }, team);
        return records ? [`${format.number(records.length)}건`, `${trim(burned(team))} LGNS`] : null;
      } }
    ];
  }

  function epochRows({ format, dai }) {
    const previous = previousEntries();
    const rows = [
      { label: '신규 DAI 진입', cell: team => {
        const total = epochTotal(team);
        return [dai(total.dai), `${format.number(total.count)}건`];
      } },
      { label: '전기 대비', cell: team => {
        const before = previous.get(team.name);
        if (before === null) return null;
        const change = entryChange(format, epochTotal(team).dai, before);
        return [change.amount, change.rate || '전기 0 DAI'];
      } },
      { label: '새 팀원', cell: team => {
        const value = newReferrals('epoch', team);
        return value === null ? null : [`${value ? '+' : ''}${format.number(value)}명`];
      } }
    ];
    for (const [kind, label] of [['activity', '생태계 활동'], ['vote', '투표 참여']]) {
      const data = participation(kind);
      if (!data) continue;
      rows.push({ label, note: `${data.period} · ${data.population}`, cell: team => {
        const { wallets, eligible, count } = data.teams[team.name];
        return [`${format.number(wallets / eligible * 100, 1)}%`,
          `${format.number(wallets)}/${format.number(eligible)}${kind === 'activity' ? ` · ${format.number(count)}건` : ''}`];
      } });
    }
    return rows;
  }

  function fillCell(node, value) {
    const [text, small] = value || [];
    node.append(text == null ? el('span', '—', 'unchecked') : text);
    if (small) node.append(el('small', small));
    return node;
  }

  function teamTable(ctx, label, rows) {
    const table = el('table'), head = table.createTHead().insertRow(), body = table.createTBody();
    table.prepend(el('caption', label));
    for (const text of ['항목', ...teamsBySize.map(ctx.teamName)]) {
      const cell = el('th', text);
      cell.scope = 'col';
      head.append(cell);
    }
    for (const item of rows) {
      const row = body.insertRow(), cell = el('th');
      cell.scope = 'row';
      if (item.type) {
        const button = el('button', item.label, 'grade-link');
        button.type = 'button';
        button.id = 'epoch-type-' + item.type;
        button.setAttribute('aria-label', `${item.label}, 모든 팀 내역 보기`);
        button.onclick = () => ctx.open('all', item.type, button.id);
        cell.append(button);
      } else cell.append(item.label);
      if (item.note) cell.append(el('small', item.note));
      row.append(cell, ...teamsBySize.map(team => fillCell(el('td'), item.cell(team))));
    }
    return table;
  }

  function teamFigures(title, rows, team) {
    const section = el('section', null, 'team-figures');
    if (title) section.append(el('h4', title));
    else section.setAttribute('aria-label', '하루 활동');
    section.append(definitions(rows.map(item => [item.label, fillCell(el('span'), item.cell(team))])));
    const terms = section.querySelectorAll('dt');
    for (const [index, item] of rows.entries()) {
      // A row whose note states a three-team total has its own note here.
      const note = item.teamNote ?? item.note;
      if (note) terms[index].append(el('small', note));
    }
    return section;
  }

  // The power overview and table keep their own shadow roots.
  function deepFind(root, id) {
    const found = root.querySelector('#' + CSS.escape(id));
    if (found) return found;
    for (const node of root.querySelectorAll('*')) {
      const inner = node.shadowRoot && deepFind(node.shadowRoot, id);
      if (inner) return inner;
    }
    return null;
  }

  function deepActive(root) {
    let active = root.activeElement;
    while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
    return active;
  }

  function activityPanel(article, format) {
    // A redraw inside the open dialog keeps the view; a new visit starts at the overview.
    const redrawn = panelDialog?.open && (panelDialog.dataset.cardId ?? panelDialog.dataset.card) === 'member-activity';
    const revisited = memory && !redrawn;
    const saved = panelMemory();
    if (revisited) saved.team = null;
    if (requestedType) Object.assign(saved, { team: requestedTeam || 'all', type: requestedType, sell: null, opener: null });
    if (saved.team !== 'all' && !teams.some(team => team.name === saved.team)) saved.team = null;
    if (saved.type !== 'all' && !activityTypes.some(type => type.id === saved.type)) saved.type = 'all';
    const ctx = {
      format,
      names: new Map(),
      teamName({ name, ref }) {
        const label = window.AnubisTeam?.stats?.().find(team => team.name === name)?.label;
        const alias = ctx.names.get(ref)?.name;
        return alias ? (/팀$/.test(alias) ? alias : alias + ' 팀') : label || (name + ' 팀');
      },
      dai: raw => `${format.number(decimal18(raw), 2)} DAI`,
      find: id => deepFind(article, id),
      // Kept for the life of the panel, so a nickname redraw does not close what was opened in it.
      powerTables: new Map(),
      powerTable(name) {
        if (!ctx.powerTables.has(name)) ctx.powerTables.set(name, window.AnubisTeam?.powerWallets?.(name) || null);
        return ctx.powerTables.get(name);
      },
      draw() { (saved.team ? walletView : overview)(article, ctx); },
      open(team, type, opener) {
        Object.assign(saved, { team, type, opener });
        ctx.draw();
        const dialog = article.getRootNode().host.closest('dialog');
        if (dialog) dialog.scrollTop = 0;
        else if (article.getBoundingClientRect().top < 0) article.scrollIntoView();
        ctx.find('epoch-activity-back').focus({ preventScroll: true });
      },
      back() {
        const opener = saved.opener;
        Object.assign(saved, { team: null, opener: null });
        ctx.draw();
        const trigger = (opener && ctx.find(opener)) || ctx.find('epoch-type-all');
        trigger?.focus();
      },
      orgLink(kind, { id, ref, label }) {
        const link = el('a', null, 'org-link');
        link.title = '조직도에서 보기';
        link.append(organizationIcon());
        link.id = `activity-org-${kind}-${id}`;
        link.setAttribute('aria-label', `${label} 조직도에서 보기`);
        const target = new URL(organizationPage);
        target.hash = new URLSearchParams({ from: 'activity', kind, ref });
        link.href = target.href;
        link.onclick = async event => {
          if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
          const dialog = article.getRootNode().host.closest('dialog');
          history.replaceState({ ...history.state, kpiFocus: link.id, epochActivityTeam: saved.team,
            epochFromAlerts: dialog?.dataset.fromAlerts === 'true', epochSourceCard: dialog?.dataset.sourceCard,
            epochActivityType: saved.type, epochActivityOpener: saved.opener,
            epochSellMinimum: saved.sell ?? sellRule.read(),
            epochActivityScroll: dialog?.scrollTop || 0 }, '');
          const alias = ctx.names.get(ref);
          if (!alias || !window.OrgKpiLink) return;
          event.preventDefault();
          try {
            const href = await window.OrgKpiLink.href({ kind, address: alias.address, alias: alias.name, allowed: true });
            if (href === target.href) return location.assign(href);
          } catch { /* the verified URL still works without a shared nickname */ }
          location.assign(target.href);
        };
        return link;
      }
    };

    // Escape leaves the wallet list first; pressed again, it closes the dialog.
    article.onkeydown = event => {
      if (event.key !== 'Escape' || event.isComposing || !saved.team) return;
      event.preventDefault();
      event.stopPropagation();
      ctx.back();
    };
    ctx.draw();
    nicknameEntries().then(entries => {
      if (!entries.size || !article.isConnected) return;
      ctx.names = entries;
      const root = article.getRootNode(), active = deepActive(root);
      const activeId = active?.id, start = active?.selectionStart, end = active?.selectionEnd;
      ctx.draw();
      const target = active?.isConnected ? active : activeId && ctx.find(activeId);
      if (!target) return;
      target.focus({ preventScroll: true });
      if (target.localName === 'input') target.setSelectionRange(start, end);
    }).catch(() => {});
  }

  // Without the team module the teams stay reachable, but no size is claimed.
  function plainTeamChoices(ctx, openTeam) {
    const choices = el('div', null, 'grade-teams');
    choices.setAttribute('role', 'group');
    choices.setAttribute('aria-label', '팀 선택');
    for (const team of teamsBySize) {
      const button = el('button', ctx.teamName(team), 'grade-switch');
      button.type = 'button';
      button.id = 'epoch-team-' + team.name;
      button.onclick = () => openTeam(team.name);
      choices.append(button);
    }
    return choices;
  }

  function overview(article, ctx) {
    const { format } = ctx;
    const openTeam = name => {
      if (teams.some(team => team.name === name)) ctx.open(name, 'all', 'epoch-team-' + name);
    };
    const power = window.AnubisTeam?.powerOverview?.(openTeam) || plainTeamChoices(ctx, openTeam);
    const report = el('section', null, 'grade-report');
    const activitiesButton = el('button', '전체 활동 내역 보기', 'grade-link');
    activitiesButton.type = 'button';
    activitiesButton.id = 'epoch-type-all';
    activitiesButton.onclick = () => ctx.open('all', 'all', activitiesButton.id);
    report.append(el('small', '최근 마감 · ' + ctx.format.day(snapshot.epochStart)), teamTable(ctx, '하루 활동 보고', dayRows(ctx)), activitiesButton);

    const epoch = el('section', null, 'grade-report'), total = el('div', null, 'epoch-total');
    const change = entryChange(format);
    total.append(metric(format.number(epochEntry.current, 2), 'DAI'),
      el('span', `${change.amount} (${change.rate})`, 'change'));
    epoch.append(el('h2', `Epoch ${snapshot.epoch} 누적 결산`), total,
      teamTable(ctx, `Epoch ${snapshot.epoch} 팀별 누적`, epochRows(ctx)));
    article.replaceChildren(power, report, epoch);
  }

  // Wallet records of one team or all teams, with an optional activity filter.
  function walletView(article, ctx) {
    const { format } = ctx, saved = panelMemory();
    const team = teams.find(item => item.name === saved.team), scope = team ? [team] : teamsBySize;
    const panel = el('section', null, 'grade-panel');
    panel.id = 'epoch-activity-wallets';
    panel.setAttribute('aria-label', '활동 지갑');
    const back = el('button', '‹ 팀 목록으로 돌아가기', 'grade-back');
    back.type = 'button';
    back.id = 'epoch-activity-back';
    back.onclick = ctx.back;
    const heading = el('div', null, 'report-heading');
    heading.append(el('h3', `${team ? ctx.teamName(team) : '모든 팀'} · ${format.day(snapshot.epochStart)} 활동`));
    panel.append(back, heading);
    const shares = new Map();
    if (team) {
      heading.append(ctx.orgLink('team', { id: team.name, ref: team.ref, label: ctx.teamName(team) }));
      panel.append(teamFigures(null, dayRows(ctx), team),
        teamFigures(`Epoch ${snapshot.epoch} 누적 결산`, epochRows(ctx), team));
      for (const part of walletShares(team)) shares.set(part.ref, part);
    }
    const list = el('ul', null, 'activity-list');
    list.id = 'epoch-activity-list';
    const status = el('p', null, 'activity-status muted');
    status.id = 'epoch-activity-status';
    status.setAttribute('aria-live', 'polite');
    const filter = sellFilterField(status.id, () => drawList());
    const typeLabel = el('label', '종류', 'activity-filter'), typeSelect = el('select');
    typeSelect.id = 'epoch-activity-type';
    typeSelect.setAttribute('aria-controls', list.id);
    const allOption = el('option', '전체 활동');
    allOption.value = 'all';
    typeSelect.append(allOption);
    const summaries = new Map(activityTypes.map(type => [type.id, scopeSummary(type, scope)]));
    for (const type of activityTypes) {
      const { checked, partial, rows } = summaries.get(type.id);
      const count = checked ? (partial && !rows.length ? '부분 집계' : countText(format, type, rows.length, partial)) : '집계 자료 없음';
      const option = el('option', `${type.label} · ${count}`);
      option.value = type.id;
      typeSelect.append(option);
    }
    typeSelect.value = saved.type;
    typeSelect.onchange = () => { saved.type = typeSelect.value; drawList(); };
    typeLabel.append(typeSelect);

    function drawList() {
      const type = activityTypes.find(item => item.id === saved.type);
      const summary = type && summaries.get(type.id);
      const minimum = filter.minimum(Boolean(type?.minimum));
      const entries = summary ? summary.rows : [...summaries.values()].flatMap(item => item.rows);
      const shown = entries.filter(({ event }) => raw18(event[2]) >= (minimum ?? 0n));
      shown.sort((a, b) => Date.parse(b.event[1]) - Date.parse(a.event[1]));

      let message;
      if (!summary) {
        message = shown.length ? `확인된 기록 ${format.number(shown.length)}개` : '확인된 기록 없음';
      } else if (!summary.checked) {
        message = '집계 자료 없음';
      } else if (!shown.length) {
        if (summary.partial) message = '확인된 기록 없음 · 부분 집계';
        else if (!entries.length) message = `${countText(format, type, 0, false)} · 조회 완료`;
        else message = '조건에 맞는 거래 없음';
      } else {
        message = countText(format, type, shown.length, summary.partial);
      }
      if (shown.length) message += ` · ${format.zone}`;
      if (minimum === null) message += ' · 금액은 0 이상의 숫자로 입력';
      status.textContent = message;
      const seen = new Map();
      list.replaceChildren(...shown.map(({ event, owner, type: eventType }) => {
        const [id, timestamp, , ref, proof] = event;
        const repeat = seen.get(ref) || 0;
        seen.set(ref, repeat + 1);
        const row = el('li', null, 'activity-row');
        const { identity, values, label } = eventParts(ctx, eventType, event, !type);
        values.firstChild.after(timeNode(format, timestamp));
        const part = eventType.id === 'dai-entry' ? shares.get(ref) : null;
        if (part) {
          const swatch = el('span', null, 'grade-swatch');
          swatch.style.setProperty('--grade-chip', part.color);
          swatch.setAttribute('aria-hidden', 'true');
          identity.firstChild.prepend(swatch);
          identity.append(el('small', `팀 내 ${part.share < 0.1 ? '<' + format.number(0.1, 1) : format.number(part.share, 1)}%`));
        }
        if (!team) identity.append(el('small', ctx.teamName(owner)));
        row.append(identity, values);
        if (!proof || proof.org) row.append(ctx.orgLink('wallet', { id: repeat ? id + '-' + (repeat + 1) : id, ref, label }));
        return row;
      }));
    }

    drawList();
    panel.append(typeLabel, filter.label, status, list);
    const power = team && ctx.powerTable(team.name);
    if (power) {
      const section = el('section', null, 'team-power');
      section.setAttribute('aria-label', `${ctx.teamName(team)} 지갑별 Power 지분`);
      section.append(power);
      panel.append(section);
    }
    article.replaceChildren(panel);
  }

  function drawReward(article, format) {
    const chart = el('div', null, 'chart'), selected = el('div', null, 'selected');
    const value = el('p', null, 'reward-value');
    const tip = el('aside', null, 'bar-tip');
    tip.id = 'epoch-reward-tip';
    tip.setAttribute('role', 'tooltip');
    tip.hidden = true;
    selected.setAttribute('aria-live', 'polite');
    let currentTip = null, hideTimer;

    function positionTip() {
      if (!currentTip) return;
      if (!article.isConnected) {
        stopTracking();
        return;
      }
      const mark = currentTip.getBoundingClientRect();
      const plot = chart.getBoundingClientRect();
      const gap = 7;
      const viewportWidth = document.documentElement.clientWidth;
      if (plot.bottom < 0 || plot.top > window.innerHeight) {
        stopTracking();
        return;
      }
      const aboveSpace = Math.max(0, plot.top - 2 * gap);
      const belowSpace = Math.max(0, window.innerHeight - plot.bottom - 2 * gap);
      const contentHeight = tip.scrollHeight + tip.offsetHeight - tip.clientHeight;
      const above = aboveSpace >= contentHeight || aboveSpace >= belowSpace;
      const space = above ? aboveSpace : belowSpace;
      tip.style.maxHeight = `${space}px`;
      const top = above ? plot.top - tip.offsetHeight - gap : plot.bottom + gap;
      const left = (mark.left + mark.right - tip.offsetWidth) / 2;
      const offPlot = tip.offsetHeight <= space + 1;
      tip.toggleAttribute('data-off-plot', offPlot);
      tip.style.visibility = offPlot ? '' : 'hidden';
      tip.style.left = `${Math.max(gap, Math.min(left, viewportWidth - tip.offsetWidth - gap))}px`;
      tip.style.top = `${Math.max(gap, top)}px`;
    }

    function stopTracking() {
      clearTimeout(hideTimer);
      tip.hidden = true;
      currentTip = null;
      window.removeEventListener('resize', positionTip);
      window.removeEventListener('scroll', positionTip, true);
      window.removeEventListener('keydown', dismissTip, true);
    }

    function dismissTip(event) {
      if (event.key !== 'Escape') return;
      stopTracking();
      event.stopPropagation();
    }

    function leaveTip() {
      if (!currentTip?.parentElement.matches(':focus-visible')) {
        hideTimer = setTimeout(stopTracking, 120);
      }
    }

    function showTip(day, anchor) {
      clearTimeout(hideTimer);
      const lines = [el('strong', '등록 팀원 DAI 진입')];
      if (day.inProgress && day.activity) lines.push(el('span', '기준 시점까지'));
      if (!day.activity) lines.push(el('span', '활동 미집계'));
      else if (!day.activity.length) lines.push(el('span', '0건'));
      for (const [name, queued, dai] of day.activity || []) {
        lines.push(el('span', `…${name} 팀 · ${format.number(queued)}건 · ${format.number(dai, 2)} DAI`));
      }
      tip.replaceChildren(...lines);
      tip.hidden = false;
      currentTip = anchor;
      window.addEventListener('resize', positionTip);
      window.addEventListener('scroll', positionTip, true);
      window.addEventListener('keydown', dismissTip, true);
      positionTip();
    }

    tip.onpointerenter = () => clearTimeout(hideTimer);
    tip.onpointerleave = leaveTip;

    function showEpoch(epoch) {
      chartEpoch = epoch;
      stopTracking();
      const days = daysInEpoch(epoch);
      const max = Math.max(1, ...days.map(day => Number(day.total)));

      function select(index) {
        chosenDays.set(epoch, index);
        const day = days[index];
        for (const [i, button] of Array.from(chart.children).entries()) {
          button.setAttribute('aria-pressed', String(i === index));
        }
        value.replaceChildren();
        if (day.total !== null) value.append(metric(format.number(decimal18(day.total), 4), 'AiLGNS'));
        if (day.status) value.append(el('small', day.status));
        selected.replaceChildren(definitions(rewardParts.map((name, i) => [
          name, day.parts ? format.number(day.parts[i], 4) : '—'
        ]), 'values'));
      }

      chart.replaceChildren(...days.map((day, index) => {
        const button = el('button', null, 'bar');
        button.type = 'button';
        const date = format.day(day.start), weekday = format.weekday(day.start);
        const label = [`${date} (${weekday})`];
        if (day.total !== null) label.push(`${format.number(decimal18(day.total), 4)} AiLGNS`);
        if (day.status) label.push(day.status);
        button.setAttribute('aria-label', label.join(', '));
        button.setAttribute('aria-describedby', tip.id);
        const fill = el('span', null, day.total === null ? 'bar-fill missing' : 'bar-fill');
        if (day.total !== null) fill.style.height = `${Math.max(2, Number(day.total) / max * 52)}px`;
        fill.setAttribute('aria-hidden', 'true');
        const caption = el('span', date, 'bar-date');
        caption.append(el('small', weekday));
        button.append(fill, caption);
        button.onpointerenter = button.onfocus = () => showTip(day, fill);
        button.onpointerleave = leaveTip;
        button.onblur = stopTracking;
        button.onclick = () => { select(index); showTip(day, fill); };
        button.onkeydown = event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            event.stopPropagation();
            const offset = event.key === 'ArrowRight' ? 1 : days.length - 1;
            chart.children[(index + offset) % days.length].focus();
          }
        };
        return button;
      }));
      select(chosenDays.get(epoch) ?? Math.max(0, days.findLastIndex(day => day.total !== null)));
    }
    article.append(epochPager(chartEpoch, showEpoch), value, chart, selected, tip);
  }

  function rewardDetails(article, format) {
    const table = el('table', null, 'reward-detail-table');
    table.append(el('caption', `에포크 ${chartEpoch} · 일별 배정 (AiLGNS)`));
    const headers = table.createTHead().insertRow();
    for (const label of ['날짜 (KST)', ...rewardParts]) {
      const cell = el('th', label);
      cell.scope = 'col';
      headers.append(cell);
    }
    const body = table.createTBody();
    for (const day of daysInEpoch(chartEpoch)) {
      const row = body.insertRow();
      const date = el('th', `${format.day(day.start)} (${format.weekday(day.start)})`);
      date.scope = 'row';
      if (day.status) date.append(el('small', day.status));
      row.append(date);
      for (const [index] of rewardParts.entries()) {
        row.append(el('td', day.parts ? format.number(day.parts[index], 4) : '—'));
      }
    }
    article.append(table);
  }

  function cardId(card) {
    return card.id === 'member-report' ? 'member-activity' : card.id;
  }

  function mount(card) {
    const id = cardId(card);
    if (!Object.hasOwn(cards, id)) return null;
    const host = el('div', null, 'anubis-preview'), article = el('article');
    const shadow = host.attachShadow({ mode: 'open' });
    const format = presentation();
    article.setAttribute('aria-label', cards[id]);
    article.append(detailHeading(id));
    if (id === 'team-reward') {
      drawReward(article, format);
    } else {
      article.className = 'compact';
      mountActivity(article, format);
    }
    shadow.append(el('style', css + (window.AnubisCardArrow?.css ?? '')), article);
    return host;
  }

  function details(card) {
    const id = cardId(card);
    if (!Object.hasOwn(cards, id)) return null;
    const host = el('div'), shadow = host.attachShadow({ mode: 'open' });
    const article = el('article', null, 'details'), format = presentation();
    if (id === 'team-reward') {
      rewardDetails(article, format);
    } else {
      host.dataset.epochActivity = '';
      activityPanel(article, format);
      // By the next microtask the caller has placed the host.
      queueMicrotask(() => { panelDialog = host.closest('dialog'); });
    }
    shadow.append(el('style', css), article);
    return host;
  }

  function restoreActivity(dialog) {
    const state = history.state;
    const root = dialog?.querySelector('[data-epoch-activity]')?.shadowRoot;
    const target = root && state?.kpiFocus && deepFind(root, state.kpiFocus);
    if (!target) return;
    dialog.scrollTop = state.epochActivityScroll || 0;
    target.focus({ preventScroll: true });
  }

  window.AnubisEpoch = { mount, details, restoreActivity, openActivity, sellRule };
})();

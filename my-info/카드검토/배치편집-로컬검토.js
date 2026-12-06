(() => {
  const requestedLayout = new URLSearchParams(location.search).get('layout');
  const organizationPath = './카드검토/조직관리.html';
  // Each outer list is a column; paired cells share a row, and cells can stack cards.
  const proposals = {
    aligned: {name:'A · 원안 정돈', columns:[
      [[['profile'],['team']], [['power']], [['balances']]],
      [[['grade','team-reward'],['member-activity','liquidity','voting','ve-lock']]]
    ]},
    teamdesk: {name:'B · 팀 운영', columns:[
      [[['profile'],['team']], [['member-activity'],['grade']], [['team-reward']]],
      [[['power']], [['balances']], [['voting']], [['ve-lock'],['liquidity']]]
    ]},
    walletdesk: {name:'C · 내 지갑', columns:[
      [[['profile'],['team']], [['power']], [['balances'],['liquidity']]],
      [[['voting'],['ve-lock']], [['grade'],['member-activity']], [['team-reward']]]
    ]}
  };
  const proposal = Object.hasOwn(proposals,requestedLayout) ? proposals[requestedLayout] : null;
  const guided = ['guide','overview'].includes(requestedLayout) || (!requestedLayout && !read('ailgns-preview:card-layout:1') && !read('ailgns-preview:card-layout:2'));
  const storageKey = proposal ? 'ailgns-preview:proposal:'+requestedLayout+':1' : !guided ? 'ailgns-preview:card-layout:2' : requestedLayout === 'guide' ? 'ailgns-preview:guide-layout:1' : 'ailgns-preview:overview-layout:1';
  const legacyKey = 'ailgns-preview:card-layout:1';
  const cards = [
    ['profile','프로필'], ['team','팀원'], ['voting','내 투표권'],
    ['power','Power'], ['grade','P등급 · 승급 조건'], ['team-reward','팀 보상'],
    ['member-activity','팀원 활동'], ['balances','내 지갑 잔액'],
    ['ve-lock','내 ve 잠금'], ['liquidity','내 유동성']
  ];
  const legacyCards = cards.slice(3);
  const mobileGroups = {
    assets: {name:'내 자산',ids:['profile','team','power','balances','voting','ve-lock','liquidity']},
    teams: {name:'팀 운영',ids:['profile','team','grade','member-activity','team-reward']},
    org: {name:'조직도',ids:[]}
  };
  const minWidth = 124;
  const minHeight = 76;
  const gap = 12;
  const arrows = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  const copy = boxes => boxes.map(box => ({...box}));
  const limit = (value, min, max) => Math.min(max, Math.max(min, Math.round(value)));

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }

  function write(mode, width, boxes) {
    const saved = read(storageKey);
    const layouts = saved?.version === 2 ? saved.layouts : {};
    try {
      localStorage.setItem(storageKey, JSON.stringify({version:2,layouts:{...layouts,[mode]:{width,boxes}}}));
      return true;
    } catch { return false; }
  }

  function validBoxes(boxes) {
    return Array.isArray(boxes) && boxes.length === cards.length &&
      cards.every(([id]) => boxes.some(box => box?.id === id &&
        [box.x,box.y,box.w,box.h].every(Number.isFinite) &&
        box.x >= 0 && box.y >= 0 && box.w > 0 && box.h > 0 &&
        (box.scale === undefined || Number.isFinite(box.scale) && box.scale > 0)));
  }

  function fit(box, width) {
    const w = Math.min(width,Math.max(minWidth,box.w));
    return {...box,x:Math.min(width-w,Math.max(0,box.x)),y:Math.max(0,box.y),w,h:Math.max(minHeight,box.h)};
  }

  function overlap(a,b) {
    return a.x < b.x+b.w && b.x < a.x+a.w && a.y < b.y+b.h && b.y < a.y+a.h;
  }

  function avoidOverlap(box, placed) {
    const item = {...box};
    let obstacles = placed.filter(other => overlap(item,other));
    while (obstacles.length) {
      item.y = Math.max(...obstacles.map(other => other.y+other.h+gap));
      obstacles = placed.filter(other => overlap(item,other));
    }
    return item;
  }

  function place(boxes, active) {
    const placed = active ? [active] : [];
    const remaining = boxes.filter(box => box.id !== active?.id).sort((a,b) => a.y-b.y || a.x-b.x);
    for (const box of remaining) placed.push(avoidOverlap(box,placed));
    return boxes.map(({id}) => placed.find(box => box.id === id));
  }

  function button(text, label) {
    const control = document.createElement('button');
    control.type = 'button';
    control.textContent = text;
    if (label) control.setAttribute('aria-label',label);
    return control;
  }

  function organizationLink() {
    const link = document.createElement('a');
    link.href = organizationPath;
    link.textContent = '조직 관리';
    return link;
  }

  function addTeamOrganizationLink(host) {
    const shadow = host?.shadowRoot;
    const article = shadow?.querySelector('article.team-summary');
    if (!article) return;
    const link = document.createElement('a');
    link.href = './초대-상세/index.html?view=team#helix';
    link.textContent = '초대하기';
    link.className = 'layout-org-link';
    article.dataset.layoutTeamTools = '';
    article.append(link);
    const css = document.createElement('style');
    css.textContent = `
      :host { container-type: inline-size }
      :host article.team-summary[data-layout-team-tools] {
        display: grid;
        grid-template-columns: minmax(0,1fr) auto;
        align-content: start;
        align-items: center;
        gap: 0 4px;
        padding: 5px 9px 4px 12px;
      }
      :host .team-summary[data-layout-team-tools] > h2:has(.card-detail-trigger) {
        grid-column: 1 / -1;
        margin: 0;
      }
      :host .team-summary[data-layout-team-tools] .open { min-height: 44px; margin: 0; }
      :host .team-summary[data-layout-team-tools] .card-detail-arrow {
        position: static; flex: none; width: 44px; height: 44px; transform: none;
      }
      :host .team-summary[data-layout-team-tools] > .team-count { align-self: start; font-size: 21px; line-height: 1.1 }
      :host .team-summary[data-layout-team-tools] > .team-count small { margin-inline-start: 4px; font-size: 11px }
      :host .team-summary[data-layout-team-tools] > .layout-org-link {
        display: inline-flex;
        align-items: center;
        min-height: 34px;
        padding-inline: 5px;
        border: 1px solid var(--border-card);
        border-radius: 5px;
        color: var(--text-link,var(--text-accent));
        font-size: 12px;
        font-weight: 600;
        text-decoration: none;
        white-space: nowrap;
      }
      .layout-org-link:hover { border-color: var(--text-accent) }
      .layout-org-link:focus-visible { outline: 2px solid currentColor; outline-offset: 1px }
      @container (max-width: 145px) {
        :host .team-summary[data-layout-team-tools] .open { min-height: 34px; }
        :host .team-summary[data-layout-team-tools] .card-detail-arrow { width: 32px; height: 34px; }
        :host article.team-summary[data-layout-team-tools] { padding-inline: 7px; }
        :host .team-summary[data-layout-team-tools] > .team-count { font-size: 18px; }
        :host .team-summary[data-layout-team-tools] > .team-count small { display: block; margin-inline-start: 0; }
        :host .team-summary[data-layout-team-tools] > .layout-org-link { padding-inline: 2px; }
      }
    `;
    shadow.append(css);
  }

  function mount(panel, identity, grade, balanceSlot, legacyLink) {
    const identityCards = [...identity.children];
    const sources = cards.map(([id],index) => index < 3 ? identityCards[index] :
      id === 'grade' ? grade : id === 'balances' ? balanceSlot :
      panel.querySelector('[data-integrated-card="'+id+'"]'));
    if (sources.some(source => !source)) return;
    if (proposal) addTeamOrganizationLink(identity.querySelector('[data-integrated-card="team"]'));

    const toolbar = document.createElement('div');
    toolbar.className = 'layout-toolbar layout-actions';
    const editor = button('배치 편집');
    editor.setAttribute('aria-expanded','false');
    const save = button('저장');
    save.dataset.layoutSave = '';
    const cancel = button('취소');
    const status = document.createElement('p');
    status.className = 'layout-status';
    status.setAttribute('role','status');
    const board = document.createElement('div');
    board.className = 'layout-board layout-canvas';
    board.toggleAttribute('data-guided',guided);
    board.setAttribute('aria-label','내 정보 카드 배치');
    const stack = document.createElement('div');
    stack.className = 'layout-stack';
    const frames = new Map();
    const sizedRoots = new WeakSet();
    const legacy = guided || proposal ? null : read(legacyKey);
    const legacyValid = Array.isArray(legacy) && legacy.length === legacyCards.length &&
      legacyCards.every(([id]) => legacy.some(box => box?.id === id && [1,2].includes(box.width)));

    const oldGrid = identity.parentElement;
    const originalScroller = panel.closest('main');
    const compact = matchMedia('(max-width: 740px)');
    const profile = () => compact.matches ? 'compact' : 'wide';
    let mode = profile();
    let mobileGroup = 'assets';
    const org = panel.querySelector('.awk-org-section');
    const orgSwitch = button('조직도');
    orgSwitch.className = 'review-org-switch';
    orgSwitch.onclick = () => {
      mobileGroup = mobileGroup === 'org' ? 'assets' : 'org';
      renderGroups();
    };
    const groupPicker = document.createElement('div');
    groupPicker.className = 'layout-mobile-groups';
    groupPicker.setAttribute('role','group');
    groupPicker.setAttribute('aria-label','표시할 카드');
    const symbols = {
      assets:'<path d="M20 8V6H5a2 2 0 0 1 0-4h12v4M3 5v13a2 2 0 0 0 2 2h15V8H5"/><path d="M20 11h-5v5h5"/>',
      teams:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m0-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 4 5"/>',
      org:'<rect x="9" y="2" width="6" height="5" rx="1"/><path d="M12 7v4M5 16v-5h14v5"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/>'
    };
    for (const [key,{name}] of Object.entries(mobileGroups)) {
      const control = button(name);
      control.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+symbols[key]+'</svg><span>'+name+'</span>';
      control.dataset.layoutGroup = key;
      control.onclick = () => { mobileGroup = key; renderGroups(); };
      groupPicker.append(control);
    }
    let boxes = null;
    let draft = null;
    let width = 0;
    let gesture = null;

    function measure() {
      const boardRect = board.getBoundingClientRect();
      return cards.map(([id]) => {
        const rect = frames.get(id).frame.getBoundingClientRect();
        return {id,x:rect.left-boardRect.left,y:rect.top-boardRect.top,w:rect.width,h:rect.height};
      });
    }

    function sizeCardSurfaces() {
      for (const host of board.querySelectorAll('[data-integrated-card],#grade-preview')) {
        const root = host.shadowRoot;
        if (!root || sizedRoots.has(root)) continue;
        const sizing = document.createElement('style');
        sizing.textContent = [
          ':host-context(.layout-canvas[data-layout-free]) article{min-block-size:100%}',
          ':host-context(.layout-canvas[data-layout-free]) .bar-tip{zoom:calc(1 / var(--layout-scale))}'
        ].join('');
        root.append(sizing);
        sizedRoots.add(root);
      }
    }

    function renderGroups() {
      const filtered = mode === 'compact' && !boxes && !draft;
      const showOrg = !draft && mobileGroup === 'org';
      orgSwitch.hidden = mode === 'compact' || Boolean(draft);
      orgSwitch.textContent = showOrg ? '← 내 정보로' : '조직도';
      board.hidden = showOrg;
      const actions=panel.querySelector('.layout-secondary-actions');
      if(actions)actions.hidden=showOrg || Boolean(draft);
      if(org){
        org.hidden = !showOrg;
        if(showOrg && !org.querySelector('iframe')){
          const frame=document.createElement('iframe');
          frame.title='조직도 · 예시 지갑 6개';
          const theme=document.documentElement.dataset.theme;
          frame.src='http://127.0.0.1:48274/?orgReview='+theme+'#/My-Page';
          frame.style.cssText='display:block;width:100%;height:78vh;border:0';
          org.replaceChildren(frame);
        }
      }
      groupPicker.hidden = !filtered;
      if (filtered && mode === 'compact') board.dataset.mobileGroup = mobileGroup;
      else delete board.dataset.mobileGroup;
      const ids = mobileGroups[mobileGroup].ids;
      for (const [id,{frame}] of frames) {
        const position = ids.indexOf(id);
        frame.toggleAttribute('data-mobile-hidden',filtered && position === -1);
        if (filtered) frame.style.setProperty('--layout-mobile-order',position);
      }
      for (const control of groupPicker.children) {
        control.setAttribute('aria-pressed',String(control.dataset.layoutGroup === mobileGroup));
      }
    }

    function render() {
      const current = draft ?? boxes;
      board.toggleAttribute('data-layout-free',Boolean(current));
      if (current) board.style.height = Math.max(...current.map(box => box.y+box.h)) + (draft ? 144 : 0) + 'px';
      else board.style.removeProperty('height');
      for (const [id,{frame,content,move,handles}] of frames) {
        const box = current?.find(item => item.id === id);
        if (box) {
          for (const key of ['x','y','w','h']) frame.style.setProperty('--layout-'+key,box[key]+'px');
          const scale = box.scale ?? 1;
          frame.style.setProperty('--layout-scale',scale);
          frame.style.setProperty('--layout-source-w',box.w/scale+'px');
          frame.style.setProperty('--layout-source-h',box.h/scale+'px');
        }
        content.inert = Boolean(draft);
        move.hidden = !draft;
        for (const handle of handles) handle.hidden = !draft;
      }
      board.toggleAttribute('data-layout-editing',Boolean(draft));
      renderGroups();
    }

    function adapt(list, oldWidth, newWidth) {
      const span = newWidth/oldWidth;
      return place(list.map(box => {
        const x = box.x*span;
        if (box.scale === undefined) return fit({...box,x,w:box.w*span},newWidth);
        const factor = Math.min(newWidth/box.w,Math.max(span,Math.min(minWidth,newWidth)/box.w,minHeight/box.h));
        return fit({...box,x,w:box.w*factor,h:box.h*factor,scale:box.scale*factor},newWidth);
      }));
    }

    function restore() {
      if (!board.clientWidth) return;
      width = board.clientWidth;
      const saved = read(storageKey);
      const layout = saved?.version === 2 ? saved.layouts?.[mode] : null;
      // Older proposals included a separate organization card. The active cards keep their saved positions.
      const savedBoxes = proposal && Array.isArray(layout?.boxes)
        ? layout.boxes.filter(box => box?.id !== 'organization')
        : layout?.boxes;
      if (layout && Number.isFinite(layout.width) && layout.width > 0 && validBoxes(savedBoxes)) {
        boxes = adapt(savedBoxes,layout.width,width);
      } else {
        boxes = null;
        if (legacyValid) {
          board.removeAttribute('data-layout-free');
          boxes = place(measure().map(box => fit(box,width)));
          write(mode,width,boxes);
        }
      }
      render();
    }

    function change(id, values, base = draft) {
      const original = base.find(box => box.id === id);

      const next = {...original,...values};
      if ('w' in values && !('x' in values)) next.w = Math.min(next.w,width-original.x);
      draft = place(base,fit(next,width));
      render();
    }

    function edit(on) {
      compare.hidden = !on;
      memberComparison.hidden = !on;
      if (comparison) comparison.hidden = !on;
      footer.hidden = on;
      editor.hidden = on;
      save.hidden = cancel.hidden = !on;
      editor.setAttribute('aria-expanded',String(on));
    }

    function begin() {
      // Measure every card for the layout editor while retaining the reader's tab.
      delete board.dataset.deskGroup;
      for (const {frame} of frames.values()) frame.removeAttribute('data-mobile-hidden');
      draft = copy(boxes ?? place(measure().map(box => fit(box,width))));
      edit(true);
      render();
      save.focus({preventScroll:true});
    }

    function finish(commit, focus = true) {
      endGesture(false);
      let message = '';
      if (commit) {
        boxes = copy(draft);
        message = write(mode,width,boxes) ? '카드 배치를 저장했습니다.' : '이 브라우저에 배치를 저장할 수 없습니다.';
      }
      draft = null;
      edit(false);
      render();
      status.textContent = message;
      if (focus) editor.focus({preventScroll:true});
    }

    function dimensions(box, kind, dx, dy) {
      if (kind === 'move') return {x:box.x+dx,y:box.y+dy};
      if (kind.length === 2) {
        const fromLeft = kind.endsWith('w');
        const fromTop = kind.startsWith('n');
        const availableWidth = fromLeft ? box.x+box.w : width-box.x;
        const availableHeight = fromTop ? box.y+box.h : Infinity;
        const alongWidth = (fromLeft ? -dx : dx)*box.w;
        const alongHeight = (fromTop ? -dy : dy)*box.h;
        // Project the pointer onto the card diagonal and keep the opposite corner still.
        const requested = 1+(alongWidth+alongHeight)/(box.w**2+box.h**2);
        const minimum = Math.max(Math.min(minWidth,width)/box.w,minHeight/box.h);
        const maximum = Math.min(availableWidth/box.w,availableHeight/box.h);
        const factor = Math.min(maximum,Math.max(minimum,requested));
        const w = box.w*factor;
        const h = box.h*factor;
        return {x:fromLeft ? box.x+box.w-w : box.x,y:fromTop ? box.y+box.h-h : box.y,w,h,scale:(box.scale??1)*factor};
      }
      const next = {};
      if (kind.includes('w')) {
        next.x = limit(box.x+dx,0,box.x+box.w-minWidth);
        next.w = box.x+box.w-next.x;
      }
      if (kind.includes('e')) next.w = limit(box.w+dx,minWidth,width-box.x);
      if (kind.includes('n')) {
        next.y = limit(box.y+dy,0,box.y+box.h-minHeight);
        next.h = box.y+box.h-next.y;
      }
      if (kind.includes('s')) next.h = Math.max(minHeight,box.h+dy);
      return next;
    }

    function updatePointer() {
      const {id,kind,base,startX,startY,start,clientX,clientY} = gesture;
      const rect = board.getBoundingClientRect();
      const dx = clientX-rect.left-startX;
      const dy = clientY-rect.top-startY;
      change(id, dimensions(start,kind,dx,dy),base);
    }

    function scrollWhileDragging() {
      if (!gesture) return;
      const bounds = originalScroller?.getBoundingClientRect();
      if (bounds && gesture.moved) {
        const offset = gesture.clientY > bounds.bottom-56 ? 12 : gesture.clientY < bounds.top+56 ? -12 : 0;
        const before = originalScroller.scrollTop;
        if (offset) originalScroller.scrollTop += offset;
        if (before !== originalScroller.scrollTop) updatePointer();
      }
      gesture.raf = requestAnimationFrame(scrollWhileDragging);
    }

    function endGesture(restoreDraft) {
      if (!gesture) return;
      const {base,control,pointerId,raf} = gesture;
      gesture = null;
      cancelAnimationFrame(raf);
      board.removeAttribute('data-layout-dragging');
      if (control.hasPointerCapture(pointerId)) control.releasePointerCapture(pointerId);
      if (restoreDraft) { draft = base; render(); }
    }

    function attachHandle(control, id, kind) {
      control.addEventListener('pointerdown', event => {
        if (!draft || gesture || event.button !== 0) return;
        const rect = board.getBoundingClientRect();
        const base = copy(draft);
        const {clientX,clientY,pointerId} = event;
        gesture = {id,kind,base,control,pointerId,clientX,clientY,
          startX:clientX-rect.left,startY:clientY-rect.top,start:base.find(box => box.id === id)};
        control.setPointerCapture(pointerId);
        board.dataset.layoutDragging = kind;
        gesture.raf = requestAnimationFrame(scrollWhileDragging);
      });
      control.addEventListener('pointermove', event => {
        if (gesture?.pointerId !== event.pointerId) return;
        gesture.clientX = event.clientX;
        gesture.clientY = event.clientY;
        gesture.moved = true;
        updatePointer();
      });
      control.addEventListener('pointerup', event => { if (gesture?.pointerId === event.pointerId) endGesture(false); });
      control.addEventListener('pointercancel', event => { if (gesture?.pointerId === event.pointerId) endGesture(true); });
      control.addEventListener('lostpointercapture', event => { if (gesture?.pointerId === event.pointerId) endGesture(true); });

      control.addEventListener('keydown', event => {
        if (!draft || !arrows[event.key]) return;
        event.preventDefault();
        const [x,y] = arrows[event.key];
        const step = event.shiftKey ? 32 : 8;
        const box = draft.find(item => item.id === id);
        change(id,dimensions(box,kind,x*step,y*step));
      });
    }

    for (const [[id,title],source] of cards.map((item,index) => [item,sources[index]])) {
      const frame = document.createElement('div');
      frame.className = 'layout-piece';
      frame.dataset.layoutId = id;
      const content = document.createElement('div');
      content.className = 'layout-card-content';
      const surface = document.createElement('div');
      surface.className = 'layout-card-source';
      const move = button('',title+' 카드 이동. 방향키로 이동');
      move.dataset.layoutMove = '';
      move.title = title+' 이동';
      const handles = ['se','sw','ne','nw','n','s','e','w'].map(edge => {
        const handle = button('',title+' 카드 비례 크기 조절. 방향키로 조절');
        handle.dataset.edge = edge;
        if (edge === 'se') handle.dataset.layoutResize = '';
        else { handle.tabIndex = -1; handle.setAttribute('aria-hidden','true'); }
        attachHandle(handle,id,edge);
        return handle;
      });
      surface.append(source);
      content.append(surface);
      frame.append(content,move,...handles);
      frames.set(id,{frame,content,move,handles});
      attachHandle(move,id,'move');
    }

    identity.replaceChildren(...cards.slice(0,3).map(([id]) => frames.get(id).frame));
    if (guided) identity.append(frames.get('ve-lock').frame);
    const guidedOrder = ['grade','team-reward','member-activity','power','balances','liquidity'];
    const order = guided ? guidedOrder.map(id => ({id,width:1})) : legacyValid ? legacy : legacyCards.map(([id]) => ({id,width:1}));
    for (const {id,width:span} of order) {
      const {frame} = frames.get(id);
      frame.style.setProperty('--span',span);
      if (guided && (id === 'grade' || id === 'power')) {
        const heading = document.createElement('h2');
        heading.className = 'layout-section-heading';
        heading.dataset.section = id === 'grade' ? 'team' : 'assets';
        heading.textContent = id === 'grade' ? '팀 운영' : '내 자산';
        stack.append(heading);
      }
      stack.append(frame);
    }
    if (oldGrid !== panel) {
      oldGrid.before(toolbar, status, board);
      if (!oldGrid.textContent.trim() && !oldGrid.querySelector('a,button,input,iframe,canvas')) oldGrid.hidden = true;
    } else {
      identity.before(toolbar, status, board);
    }
    board.append(identity,stack);
    let comparison = null;
    if (proposal) {
      board.dataset.proposal = requestedLayout;
      board.replaceChildren();
      for (const rows of proposal.columns) {
        const column = document.createElement('div');
        column.className = 'proposal-column';
        for (const cells of rows) {
          const row = document.createElement('div');
          row.className = 'proposal-row';
          for (const ids of cells) {
            const cell = document.createElement('div');
            cell.className = 'proposal-cell';
            cell.append(...ids.map(id => frames.get(id).frame));
            row.append(cell);
          }
          column.append(row);
        }
        board.append(column);
      }
      comparison = document.createElement('nav');
      comparison.className = 'proposal-choices';
      comparison.setAttribute('aria-label','배치 시안 비교');
      for (const [key,{name}] of Object.entries(proposals)) {
        const link = document.createElement('a');
        link.href = '?layout='+key;
        if (key === requestedLayout) link.setAttribute('aria-current','page');
        const preview = document.createElement('img');
        preview.src = './카드검토/배치-'+key+'.png';
        preview.alt = '';
        link.append(preview,document.createTextNode(name));
        comparison.append(link);
      }
      toolbar.before(comparison);
    }
    const compare = document.createElement('a');
    compare.href = proposal ? '?layout=overview' : '?layout=aligned';
    compare.textContent = proposal ? '기존 배치' : '시안 비교';
    const memberComparison = document.createElement('a');
    memberComparison.href = './카드검토/회원화면-비교.html';
    memberComparison.textContent = '회원 화면 비교';
    toolbar.append(compare);
    if (proposal || requestedLayout === 'overview') toolbar.append(memberComparison);
    if (!proposal) toolbar.append(organizationLink());
    const footer = document.createElement('div');
    footer.className = 'layout-secondary-actions';
    footer.append(editor);
    const skySelect=document.createElement('select');
    skySelect.setAttribute('aria-label','배경 시안');
    for(const [value,name] of [['original','원본'],['dust','1안 · 암흑 성운'],['planet','2안 · 행성 가장자리'],['galaxy','3안 · 심우주 한 점'],['mist','어두운 청록'],['stars','청록과 적동색 교대 · 별빛']]){
      skySelect.add(new Option(name,value));
    }
    const applySky=value=>{
      document.documentElement.dataset.reviewSky=value;
      skySelect.value=value;
    };
    const selected=new URL(location.href).searchParams.get('sky');
    applySky(['original','mist','stars','dust','galaxy'].includes(selected)?selected:'planet');
    skySelect.onchange=()=>{
      const url=new URL(location.href);
      url.searchParams.set('sky',skySelect.value);
      history.replaceState(history.state,'',url);
      applySky(skySelect.value);
    };
    const skyLabel=document.createElement('label');
    skyLabel.textContent='배경 시안 ';
    skyLabel.append(skySelect);
    footer.append(skyLabel);
    if (legacyLink) footer.append(legacyLink);
    board.after(footer);
    toolbar.append(save,cancel,groupPicker,orgSwitch);
    new MutationObserver((changes,observer)=>{
      if(!panel.isConnected){observer.disconnect();return}
      const frame=org?.querySelector('iframe');
      if(frame)frame.contentWindow?.postMessage({reviewTheme:document.documentElement.dataset.theme},'http://127.0.0.1:48274');
    }).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    edit(false);
    render();

    editor.onclick = begin;
    save.onclick = () => finish(true);
    cancel.onclick = () => finish(false);
    panel.addEventListener('keydown', event => {
      if (!draft || event.key !== 'Escape') return;
      event.preventDefault();
      if (gesture) endGesture(true);
      else finish(false);
    });
    const surfaceObserver = new MutationObserver(sizeCardSurfaces);
    surfaceObserver.observe(board,{childList:true,subtree:true});
    requestAnimationFrame(sizeCardSurfaces);
    const observer = new ResizeObserver(() => {
      if (!board.isConnected) { observer.disconnect(); surfaceObserver.disconnect(); return; }
      const nextWidth = board.clientWidth;
      if (!nextWidth) {
        if (board.hidden && mode !== profile()) {
          mode = profile();
          width = 0;
          renderGroups();
        }
        return;
      }
      if (mode !== profile()) {
        if (draft) finish(false,false);
        mode = profile();
        restore();
      } else if (!width) restore();
      else if (width !== nextWidth) {
        endGesture(true);
        if (boxes) boxes = adapt(boxes,width,nextWidth);
        if (draft) draft = adapt(draft,width,nextWidth);
        width = nextWidth;
        render();
      }
    });
    observer.observe(panel);
  }

  window.AnubisLayout = {mount};
})();

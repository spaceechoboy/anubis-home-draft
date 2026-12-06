/* 팀 공유 시안(2026-12-07): 정지본 화면의 머리 메뉴·아래 탭은 운영 앱의 버튼이라 눌러도 아무 일이 없다.
   같은 이름의 메뉴를 누르면 이 시안 사이트의 해당 시안으로 보낸다. */
(() => {
  const base = new URL('./', document.currentScript.src);
  const MAP = { '홈': '?mh=h3&g=now', '아누비스 가이드': '?mh=h3&g=now', '시세': 'prices/', '자료실': 'library/', '커뮤니티': 'community/', '내 정보': 'my-info/' };
  const AREA = 'header, [class*="topnav"], [class*="tabbar"], [class*="bottom-nav"], [class*="bottomnav"], [class*="mtab"], [class*="gnb"], [role="navigation"], nav:not(.rn-tabs)';
  document.addEventListener('click', e => {
    const b = e.target.closest('button, a');
    if (!b || !b.closest(AREA) || b.closest('.rn-tabs')) return;
    const text = (b.getAttribute('aria-label') || b.textContent || '').replace(/\s+/g, ' ').trim();
    const key = Object.keys(MAP).find(k => text === k || text.endsWith(' ' + k) || text.startsWith(k + ' '));
    if (!key) return;
    e.preventDefault(); e.stopPropagation();
    location.href = new URL(MAP[key], base).href;
  }, true);
})();

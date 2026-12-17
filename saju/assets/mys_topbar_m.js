/* =============================================================================
   명운사주 — 2026-12-17 : 모바일 상단 「로그인 · 회원가입」 버튼 상태 맞춤
   -----------------------------------------------------------------------------
   · #authArea(PC 상단)는 memberRender() 가 상태에 따라 다시 그립니다.
     모바일 묶음(.head-auth-m)도 같은 상태를 따르도록, #authArea 가 다시 그려질 때마다
     (MutationObserver) 그리고 로그인·로그아웃 후에 같은 규칙으로 맞춰 줍니다.
   · 표시 규칙 (PC 와 동일)
       대표 계정  → [👑 관리자]  [로그아웃]
       정회원      → [정회원]     [로그아웃]
       일반회원    → [일반회원]   [로그아웃]
       비회원      → [로그인]     [회원가입]
   ========================================================================== */
(function () {
  'use strict';
  var W = window;

  function logged() { return typeof W.memberIsLogged === 'function' && W.memberIsLogged(); }
  function member() { return typeof W.memberIsMember === 'function' && W.memberIsMember(); }
  function admin() { return typeof W.memberIsAdmin === 'function' && W.memberIsAdmin(); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function render() {
    var box = document.getElementById('authAreaM');
    if (!box) return;
    var html;
    if (admin()) {
      /* 대표 계정은 모바일에서 [👑 관리자] 하나만 — 로그아웃은 ☰ 서랍의 「로그인 / 정회원 안내」 줄이 합니다.
         (두 개를 두면 360~430px 상단 폭이 모자라 페이지가 옆으로 밀립니다) */
      html = '<button class="ham-btn login" type="button" onclick="adminOpen()" aria-label="관리자 메뉴">👑 관리자</button>';
    } else if (logged()) {
      html = '<button class="ham-btn login" type="button" onclick="openAuth(\'intro\')" aria-label="내 회원 등급 · 정회원 안내">' +
             (member() ? '정회원' : '일반회원') + '</button>' +
             '<button class="ham-btn ghost" type="button" onclick="memberLogout()" aria-label="로그아웃">로그아웃</button>';
    } else {
      html = '<button class="ham-btn login" type="button" onclick="openAuth(\'login\')" aria-label="로그인">로그인</button>' +
             '<button class="ham-btn join" type="button" onclick="openAuth(\'join\')" aria-label="회원가입">회원가입</button>';
    }
    if (box.__html !== html) { box.innerHTML = html; box.__html = html; }
  }

  function boot() {
    render();
    var area = document.getElementById('authArea');
    if (area && W.MutationObserver) {
      try { new W.MutationObserver(render).observe(area, { childList: true, subtree: true }); } catch (e) { /* 무시 */ }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  W.addEventListener('load', render);
  /* 로그인·로그아웃 직후(모달에서) 한 번 더 */
  ['mys:member', 'storage'].forEach(function (ev) { W.addEventListener(ev, render); });
  /* 안전장치 — 다른 스크립트가 늦게 상태를 바꿔도 3초 안에 한 번 맞춘다 */
  setTimeout(render, 1200);
  setTimeout(render, 3000);
  W.mysTopbarAuthRender = render;
})();

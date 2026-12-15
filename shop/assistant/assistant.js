/* ══════════════════════════════════════════════════════════════════════════
   라노마켓 · 실사 누끼 AI 쇼핑 비서 '미리 · 올드트리'   (2026-12-11)
   · 라노(llano.co.kr)의 요술 램프 누끼 실장과 같은 구조를 라노마켓에 붙입니다.
     - 하단 부르기 버튼 → 첫 페인트 scale .06 → 0.55초 줌인
     - 사람만 떠 있고(네모 창 없음), 말풍선·입력창만 필요할 때 붙습니다.
     - [비서 숨기기 ✕] 버튼 하나로 즉시 줌아웃 수납. 20초 무입력이면 자동 수납.
   · 목소리: 일레븐랩스 성우 미리(여성 기본) · 올드트리(남성) — llano-api /ai/tts-el
     대화 엔진은 OpenAI gpt-realtime(/ai/realtime-session) 직결. OpenAI 음성은 3중 잠금
     (muted + volume 0 + 수신 트랙 off)으로 막아 성우 목소리와 겹치지 않습니다.
   · 상품·가격은 /shop/products 실제 목록에서만 답합니다(search_products 도구).
   · shadow DOM 안에서만 그리므로 라노마켓의 기존 화면·기능·CSS를 건드리지 않습니다.
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.__LLANO_MARKET_CLERK__) return;
  window.__LLANO_MARKET_CLERK__ = true;

  var API = 'https://llano-api.djh22321.workers.dev';
  var BASE = 'shop/assistant/';
  var CSS_HREF = BASE + 'assistant.css?v=20261211sec2';
  var IMG = BASE + 'img/';
  var IDLE_MS = 20000;

  /* ── 관제실(컨트롤 박스) 비서 설정 — 얼굴·누끼 영상·성우 자동 반영 (2026-12-11) ── */
  var PCFG_PERSONA = { voiceId: '' };
  function applyPersona(p) {
    if (!p || !p.id) return;
    var slot = (String(p.gender) === 'male') ? 'male' : 'female';
    if (!WHO[slot]) return;
    var W = WHO[slot];
    if (p.faceUrl) W.face = p.faceUrl;
    if (p.videoUrl) W.video = p.videoUrl;
    if (p.posterUrl) W.poster = p.posterUrl;
    if (p.name) { W.name = p.name; if ('full' in W) W.full = p.name; if ('cname' in W) W.cname = p.name; }
    PCFG_PERSONA.voiceId = String(p.voice || '');

    var vm = $('#vm'), vf = $('#vf');
    if (vm) { vm.src = WHO.male.video; try { vm.load(); } catch (e0) {} }
    if (vf) { vf.src = WHO.female.video; try { vf.load(); } catch (e0) {} }
    var face = $('#bbFace'); if (face) face.src = WHO[slot].face;
    var orb = $('#orbFace'); if (orb) orb.src = WHO[slot].face;
    var nm = $('#bbName'); if (nm) nm.textContent = WHO[slot].name;
    var sub = $('#orb .tt small'); if (sub) sub.textContent = WHO[slot].name + ' · 말로 물어보세요';
    $$('#whoSwitch button').forEach(function (b) {
      var k = b.getAttribute('data-who'); var W2 = WHO[k]; if (!W2) return;
      var im = b.querySelector('img'); if (im) im.src = W2.face;
      var sp = b.querySelector('span'); if (sp) sp.innerHTML = W2.name + '<small>' + (k === 'male' ? '남성 성우' : '여성 성우') + '</small>';
    });
    try { setWho(slot, { silent: true }); } catch (e1) {}
    try { ensureVideoPlaying(); } catch (e2) {}

  }
  function loadPersonaCfg() {
    try {
      fetch(apiBase() + '/ai/assistant-config', { cache: 'no-store' })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          /* 🧪 무료 테스트 모드 스위치(서버) — 이 화면에 관리자 PIN으로 들어온 경우에만 실제 적용됩니다 */
          try { FT.setFlag(!!(d && d.freeTest)); } catch (e) {}
          if (!d || !d.ok || !d.updatedAt) return;      /* 관제실에서 저장한 적이 없으면 사이트 기본 그대로 */
          var want = String((d.sites || {}).market || '');
          var list = d.personas || [], p = null;
          for (var i = 0; i < list.length; i++) if (list[i] && list[i].id === want) p = list[i];
          if (p) applyPersona(p);
        }).catch(function () { /* 설정을 못 받아도 화면은 그대로 */ });
    } catch (e) { /* 무시 */ }
  }
  var BANK = { bank: '카카오뱅크', no: '3333-01-4424380', holder: '임동호', mail: 'llanodiscovery@naver.com' };
  var CATNAME = {
    beans: '로스팅 원두', drip: '드립백·콜드브루', gear: '커피용품·기기', gift: '선물세트',
    living: '생활·리빙', winter: '겨울 방한·온열', homecafe: '홈카페', desk: '문구·데스크',
    beauty: '뷰티', inner: '이너뷰티'
  };
  var WHO = {
    female: { key: 'female', name: '미리', role: '라노마켓 AI 쇼핑 비서', voice: 'female', gender: '여성', face: IMG + 'face_female.jpg', video: IMG + 'cut_female.webm' },
    male: { key: 'male', name: '올드트리', role: '라노마켓 AI 쇼핑 비서', voice: 'male', gender: '남성', face: IMG + 'face_male.jpg', video: IMG + 'cut_male.webm' }
  };

  /* ── 호스트 · shadow DOM ───────────────────────────────────────────── */
  var host = document.createElement('div');
  host.id = 'llanoMarketClerkHost';
  host.setAttribute('aria-label', '라노마켓 AI 쇼핑 비서');
  host.style.cssText = 'all:initial;position:fixed;inset:0;z-index:140;pointer-events:none;display:block;';
  document.documentElement.appendChild(host);
  var shadow = host.attachShadow({ mode: 'open' });

  var link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = CSS_HREF;
  shadow.appendChild(link);

  /* 기존 텍스트 비서 FAB 는 새 '사람 비서' 버튼이 그 자리를 이어받습니다.
     (텍스트 상담창 자체는 그대로 살아 있고, 히어로 버튼·비서 안의 '채팅 창'으로 열립니다) */
  try {
    var hideFab = document.createElement('style');
    hideFab.textContent = '#aiFab{display:none !important}';
    document.head.appendChild(hideFab);
  } catch (e) {}

  var wrap = document.createElement('div');
  wrap.className = 'mk';
  wrap.innerHTML = ''
    + '<button id="orb" aria-label="AI 쇼핑 비서 부르기">'
    + '  <span class="ava"><img id="orbFace" src="' + WHO.female.face + '" alt=""><i></i></span>'
    + '  <span class="tt"><b>AI 쇼핑 비서</b><small>미리 · 말로 물어보세요</small></span>'
    + '</button>'
    + '<div id="vr" aria-hidden="true" data-state="idle">'
    + '  <div class="veil"></div>'
    + '  <div class="warp">'
    + '    <div class="figure" id="figure">'
    + '      <span class="glow"></span>'
    + '      <span class="base"><i></i></span>'
    + '      <div class="person">'
    + '        <video id="vm" src="' + WHO.male.video + '" poster="' + IMG + 'cut_male.png" muted loop playsinline preload="auto"></video>'
    + '        <video id="vf" class="a on" src="' + WHO.female.video + '" poster="' + IMG + 'cut_female.png" muted loop playsinline preload="auto"></video>'
    + '      </div>'
    + '    </div>'
    + '    <div class="balloon" id="balloon">'
    + '    <div class="topbar" id="topbar">'
    + '      <div class="who" id="whoSwitch">'
    + '        <button data-who="female" class="on"><img src="' + WHO.female.face + '" alt=""><span>미리<small>여성 성우</small></span></button>'
    + '        <button data-who="male"><img src="' + WHO.male.face + '" alt=""><span>올드트리<small>남성 성우</small></span></button>'
    + '      </div>'
    + '      <span class="count" id="cdWrap" style="display:none" title="자동 수납 없음 — 손님이 숨기기를 누르거나 “들어가”라고 할 때만 들어갑니다">자동 수납 <b id="cdNum">20</b>초</span>'
    + '      <button id="hideBtn" aria-label="비서 숨기기"><span>비서 숨기기</span><i>✕</i></button>'
    + '    </div>'
    + '    <div class="bubble" id="bubble">'
    + '      <div class="bb-head">'
    + '        <img id="bbFace" src="' + WHO.female.face + '" alt="">'
    + '        <div class="nm"><b id="bbName">미리</b><small id="bbRole">라노마켓 AI 쇼핑 비서</small></div>'
    + '        <span class="live"><i></i>LIVE</span>'
    + '      </div>'
    + '      <p class="bb-txt" id="bbTxt"></p>'
    + '      <div class="bb-prods" id="bbProds" hidden></div>'
    + '      <div class="bb-chips" id="bbChips"></div>'
    + '      <div class="bb-status"><i></i><span id="statusTxt">말씀을 기다리고 있어요</span>'
    + '        <button class="chatlink" id="chatLink">채팅 창으로 크게 보기</button></div>'
    + '    </div>'
    + '    </div>'
    + '    <div class="dock" id="dock">'
    + '      <input id="askInput" type="text" autocomplete="off" placeholder="상품·가격·배송·주문 무엇이든 물어보세요">'
    + '      <button class="mic" id="micBtn" aria-label="말로 묻기"><svg viewBox="0 0 24 24"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z"/></svg></button>'
    + '      <button class="go" id="sendBtn" aria-label="보내기">↑</button>'
    + '    </div>'
    + '  </div>'
    + '</div>'
    + '<div class="mk-toast" id="mkToast"></div>';
  shadow.appendChild(wrap);

  var $ = function (s, r) { return (r || shadow).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || shadow).querySelectorAll(s)); };

  /* 첫 페인트부터 '닫힌 점'으로 고정 — CSS가 늦게 와도 배율 1에서 시작하지 않게 */
  try {
    var w0 = $('.warp');
    if (w0) { w0.style.transition = 'none'; w0.style.transform = 'scale(.06)'; w0.style.opacity = '0'; w0.style.filter = 'blur(3px)'; }
  } catch (e) {}

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function won(n) { return (Number(n) || 0).toLocaleString('ko-KR') + '원'; }
  function digits(s) { return String(s || '').replace(/[^0-9]/g, ''); }
  var who = 'female';
  function whoInfo() { return WHO[who] || WHO.female; }
  function apiBase() {
    try {
      var v = (window.LLANO_API_BASE || (window.localStorage && localStorage.getItem('llanoApiBase')) || '').toString().trim();
      return (v || API).replace(/\/+$/, '');
    } catch (e) { return API; }
  }

  /* ══════════════════ 상품 데이터 (실제 /shop/products) ══════════════════ */
  var PRODUCTS = [];
  var STATS = { tools: 0, asks: 0, local: 0 };
  var productPromise = null;
  function imgUrl(p) {
    var s = String((p && p.image) || '');
    if (!s) return '';
    if (/^https?:/i.test(s)) return s;
    if (s.charAt(0) === '/') return apiBase() + s;
    return s;
  }
  function normalize(p) {
    return {
      id: String(p.id || ''),
      name: String(p.name || '상품'),
      brand: String(p.brand || '라노마켓'),
      cat: CATNAME[p.cat] ? p.cat : 'living',
      price: Number(p.price) || 0,
      listPrice: Number(p.listPrice) || 0,
      options: Array.isArray(p.options) ? p.options : [],
      image: String(p.image || ''),
      short: String(p.short || ''),
      desc: String(p.desc || ''),
      badges: Array.isArray(p.badges) ? p.badges : [],
      tags: Array.isArray(p.tags) ? p.tags : [],
      soldout: !!p.soldout,
      hidden: !!p.hidden
    };
  }
  function loadProducts() {
    if (productPromise) return productPromise;
    var base = [];
    productPromise = fetch(apiBase() + '/shop/products', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j && j.ok && Array.isArray(j.products)) base = j.products.map(normalize);
        return base;
      })
      .catch(function () { return base; })
      .then(function () {
        /* 사이트와 똑같이 시즌 큐레이션(shop/catalog-winter.json)도 합칩니다 — 서버 상품이 같은 id면 우선 */
        return fetch('shop/catalog-winter.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
      })
      .then(function (j) {
        var extra = [];
        try {
          var arr = Array.isArray(j) ? j : ((j && j.products) || []);
          extra = arr.map(normalize);
        } catch (e) { extra = []; }
        var seen = {};
        base.forEach(function (p) { seen[p.id] = 1; });
        PRODUCTS = base.concat(extra.filter(function (p) { return !seen[p.id] && !p.hidden; }));
        return PRODUCTS;
      })
      .catch(function () { PRODUCTS = base; return PRODUCTS; });
    return productPromise;
  }
  function priceRange(p) {
    var adds = [];
    (p.options || []).forEach(function (g) { (g.values || []).forEach(function (v) { adds.push(Number(v.add) || 0); }); });
    var min = p.price + (adds.length ? Math.min.apply(null, adds) : 0);
    var max = p.price + (adds.length ? Math.max.apply(null, adds) : 0);
    return { min: min, max: max, vary: max > min };
  }
  function optionsText(p) {
    return (p.options || []).map(function (g) {
      return g.name + ': ' + (g.values || []).map(function (v) { return v.label + (Number(v.add) ? '(+' + won(v.add) + ')' : ''); }).join(', ');
    }).join(' / ');
  }
  /* 개별배송 착불 상품 — 상품명·부제·상세에 '착불' 표기가 있으면 택배비 별도 */
  function hasCod(s) { return /착불/.test(String(s || '')); }
  function isCodP(p) { return !!p && (hasCod(p.name) || hasCod(p.short) || hasCod(p.desc)); }
  function shipText(p) { return isCodP(p) ? '개별배송 착불 — 수령 시 택배비 별도' : '기본 배송비 상품 금액에 포함'; }
  function catalogLine() {
    return PRODUCTS.filter(function (p) { return !p.soldout; }).slice(0, 40).map(function (p) {
      return p.name + ' ' + won(p.price) + '(' + (CATNAME[p.cat] || '') + ')';
    }).join(' · ');
  }

  var CAT_ALIAS = [
    { k: ['선물', '답례', '기프트', '집들이', '개업', '명절'], cat: 'gift' },
    { k: ['원두', '커피', '에스프레소', '라떼', '아메리카노', '산미', '디카페인'], cat: 'beans' },
    { k: ['드립백', '콜드브루', '핸드드립', '캡슐'], cat: 'drip' },
    { k: ['그라인더', '머신', '드리퍼', '저울', '용품', '홈카페'], cat: 'gear' },
    { k: ['방한', '온열', '전기요', '전기매트', '방석', '찜질', '겨울'], cat: 'winter' },
    { k: ['생활', '리빙', '가습기', '무드등', '베개', '족욕'], cat: 'living' }
  ];
  function searchProducts(q, max) {
    var raw = String(q || '').toLowerCase();
    var stop = ['추천', '상품', '뭐', '있나요', '있어요', '알려줘', '좀', '해줘', '주세요', '어떤', '제일', '가장', '보여줘', '싶어요', '구매', '원해요', '찾아', '있을까요', '뭐가', '좋아요', '좋을까요', '어때요', '얼마', '얼마예요', '가격'];
    var toks = raw.replace(/[^0-9a-z가-힣 ]/g, ' ').split(/\s+/).filter(function (t) { return t.length > 1 && stop.indexOf(t) < 0; });
    var cats = CAT_ALIAS.filter(function (a) { return a.k.some(function (k) { return raw.indexOf(k) >= 0; }); }).map(function (a) { return a.cat; });
    var list = PRODUCTS.filter(function (p) { return !p.hidden; });
    if (!toks.length && !cats.length) {
      var best = list.filter(function (p) { return (p.badges || []).indexOf('BEST') >= 0; });
      return (best.length ? best : list).slice(0, max || 4);
    }
    var scored = list.map(function (p) {
      var s = 0;
      var name = p.name.toLowerCase(), short = p.short.toLowerCase(), desc = p.desc.toLowerCase(), cat = CATNAME[p.cat] || '';
      if (cats.indexOf(p.cat) >= 0) s += 8;
      toks.forEach(function (t) {
        if (name.indexOf(t) >= 0) s += 7;
        if (short.indexOf(t) >= 0) s += 4;
        if (cat.indexOf(t) >= 0) s += 3;
        if (p.brand.toLowerCase().indexOf(t) >= 0) s += 2;
        if (desc.indexOf(t) >= 0) s += 1;
      });
      return { p: p, s: s };
    }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; });
    return scored.slice(0, max || 4).map(function (x) { return x.p; });
  }

  /* ══════════════════ 말풍선 ══════════════════ */
  var GREET = '안녕하세요, 라노마켓 비서 미리입니다. 찾으시는 상품을 말씀해 주세요.';
  var CHIPS = ['선물세트 추천', '오늘 특가 상품', '커피·원두 추천', '커피 가공법·취향', '배송·입금 안내', '라노 1건 무료 쿠폰'];
  var statusEl = null, typeTimer = null;

  function showStatus(t) { if (statusEl) statusEl.textContent = t; }
  function clearBubble() {
    var b = $('#bbTxt'); if (b) b.innerHTML = '';
    var p = $('#bbProds'); if (p) { p.hidden = true; p.innerHTML = ''; }
  }
  function typeLine(text, instant) {
    var box = $('#bbTxt'); if (!box) return;
    clearInterval(typeTimer); typeTimer = null;
    box.innerHTML = '';
    var span = document.createElement('span');
    box.appendChild(span);
    var t = String(text || '');
    if (instant || t.length > 220) { span.textContent = t; box.scrollTop = box.scrollHeight; return; }
    var i = 0;
    typeTimer = setInterval(function () {
      i += 2;
      span.textContent = t.slice(0, i);
      if (box.scrollHeight > box.clientHeight + 4) box.scrollTop = box.scrollHeight;
      if (i >= t.length) { clearInterval(typeTimer); typeTimer = null; }
    }, 16);
  }
  function setChips(list) {
    var el = $('#bbChips'); if (!el) return;
    el.innerHTML = (list || []).map(function (c) { return '<button data-chip="' + esc(c) + '">' + esc(c) + '</button>'; }).join('');
  }
  function productCards(list) {
    var box = $('#bbProds'); if (!box) return;
    if (!list || !list.length) { box.hidden = true; box.innerHTML = ''; return; }
    box.innerHTML = list.slice(0, 4).map(function (p) {
      var pr = priceRange(p);
      return '<button class="bb-prod" data-pid="' + esc(p.id) + '">'
        + '<img src="' + esc(imgUrl(p)) + '" alt="" loading="lazy">'
        + '<span class="tx"><b>' + esc(p.name) + '</b><span>' + won(pr.min) + (pr.vary ? '부터' : '')
        + (p.soldout ? ' <em>품절</em>' : '') + (isCodP(p) ? ' <em>착불·택배비 별도</em>' : '') + '</span></span>'
        + '<span class="go">보기</span></button>';
    }).join('');
    box.hidden = false;
    var bb = $('#bubble'); if (bb) bb.scrollTop = 0;
  }
  function openProduct(id) {
    try {
      var card = document.querySelector('.card[data-pid="' + id + '"], .deal-card[data-pid="' + id + '"]');
      if (card) { card.click(); return true; }
      var before = location.hash;
      location.hash = '#p/' + id;
      if (location.hash === before) window.dispatchEvent(new HashChangeEvent('hashchange'));
      return true;
    } catch (e) { return false; }
  }
  function toast(msg) {
    var t = $('#mkToast'); if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('on'); }, 3000);
  }

  /* ══════════════════ 일레븐랩스 성우 목소리 (/ai/tts-el) ══════════════════
     · 실시간 대화(OpenAI gpt-realtime)는 듣기·문맥·도구를 맡고,
       들리는 목소리만 성우(미리·올드트리)로 재생합니다.
     · 첫 구절을 12~28자에서 끊어 바로 보내고, 다음 문장은 말하는 동안 미리 받아 둡니다.
     · OpenAI 음성은 3중 잠금(muted·volume 0·수신 트랙 off) — 두 소리가 겹치지 않습니다. */
  var EL = (function () {
    var s = {
      on: true, gen: false, fails: 0, until: 0, buf: '', queue: [], pumping: false, tok: 0,
      actx: null, an: null, cur: null, playRes: null, buf8: null, onFail: null, gender: 'female',
      says: 0, plays: 0, lastErr: '', ahead: 2
    };
    function usable() { return !!s.on && Date.now() >= s.until && !(window.__marketFT && window.__marketFT.on()); }
    function gender() { var g = whoInfo().voice; return g === 'male' ? 'male' : 'female'; }
    function ctx() {
      if (s.actx) return s.actx;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { s.actx = new AC(); } catch (e) { s.actx = null; }
      return s.actx;
    }
    function unlock() {
      var c = ctx(); if (!c) return false;
      try { if (c.state === 'suspended') c.resume(); } catch (e) {}
      return c.state === 'running';
    }
    try {
      ['pointerdown', 'touchstart', 'click'].forEach(function (ev) {
        document.addEventListener(ev, function () { try { unlock(); } catch (e) {} }, { passive: true, capture: true });
      });
    } catch (e) {}
    function clean(t) {
      return String(t == null ? '' : t).replace(/<[^>]*>/g, ' ').replace(/[*#_`>|~^]/g, '')
        .replace(/\[[^\]]*\]/g, ' ').replace(/\(([^)]*)\)/g, ' ').replace(/[·•∙]/g, ', ')
        .replace(/[“”"]/g, '').replace(/\s+/g, ' ').trim();
    }
    function softCut(str) {
      for (var i = 12; i < str.length && i <= 30; i++) {
        var c = str.charAt(i);
        if (c === ',' || c === '，' || c === '、' || c === '·') {
          var a = str.charAt(i - 1), b = str.charAt(i + 1);
          if (/[0-9]/.test(a) && /[0-9]/.test(b)) continue;
          return i + 1;
        }
        if (c === ' ' && i >= 15) return i + 1;
      }
      return -1;
    }
    function split(text, final) {
      var out = [], rest = String(text || '');
      while (rest.length) {
        var cut = -1;
        for (var i = 0; i < rest.length; i++) {
          var c = rest.charAt(i);
          if ('。！？!?…\n'.indexOf(c) >= 0) { cut = i + 1; break; }
          if (c === '.' && !/\d/.test(rest.charAt(i + 1) || '')) { cut = i + 1; break; }
        }
        if (cut < 0 || cut > 28) {
          var sc = softCut(rest);
          if (sc > 0 && (cut < 0 || sc < cut)) cut = sc;
        }
        if (cut < 0) {
          if (final) { if (rest.trim()) out.push(rest); rest = ''; break; }
          if (rest.length >= 42) {
            var sp = rest.lastIndexOf(' ', 42);
            cut = (sp > 16 ? sp + 1 : 42);
          } else break;
        }
        var piece = rest.slice(0, cut);
        rest = rest.slice(cut);
        if (piece.trim()) out.push(piece);
      }
      s.buf = rest;
      return out;
    }
    function halt() {
      s.tok++;
      s.buf = ''; s.queue.length = 0; s.pumping = false; s.gen = false;
      try { if (s.playRes) { var r = s.playRes; s.playRes = null; r('abort'); } } catch (e) {}
      try { if (s.cur) { var c = s.cur; s.cur = null; c.onended = null; c.stop(); } } catch (e) {}
    }
    function fetchSay(text, g) {
      s.says++;
      return fetch(apiBase() + '/ai/tts-el', {
        method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text.slice(0, 600), gender: g, voiceId: PCFG_PERSONA.voiceId || '', speed: 1.06 })
      }).then(function (res) {
        if (!res.ok) {
          return res.json().catch(function () { return {}; }).then(function (j) {
            s.lastErr = String((j && (j.error || j.message)) || ('HTTP ' + res.status));
            if (j && j.error === 'BUDGET_EXCEEDED') s.until = Date.now() + 30 * 60 * 1000;
            if (j && j.error === 'TTS_KEY_MISSING') s.on = false;
            return null;
          });
        }
        return res.arrayBuffer().then(function (ab) {
          var c = ctx();
          if (!c || !c.decodeAudioData) return null;
          return c.decodeAudioData(ab).catch(function () { return null; });
        });
      }).catch(function (e) { s.lastErr = String((e && e.message) || e); return null; });
    }
    function ensure(item) {
      if (!item.p) item.p = fetchSay(item.t, item.g).then(function (b) { return b || fetchSay(item.t, item.g); });
      return item.p;
    }
    function prefetch() {
      for (var i = 0; i < s.ahead; i++) {
        var it = s.queue[i];
        if (it && !it.p) ensure(it);
      }
    }
    function play(buf) {
      return new Promise(function (resolve) {
        var c = ctx();
        if (!c) { resolve('fail'); return; }
        try { if (c.state === 'suspended') { var p = c.resume(); if (p && p.catch) p.catch(function () {}); } } catch (e) {}
        try {
          if (!s.an) {
            s.an = c.createAnalyser(); s.an.fftSize = 512; s.an.smoothingTimeConstant = 0.6;
            s.an.connect(c.destination);
          }
          var src = c.createBufferSource();
          src.buffer = buf; src.connect(s.an);
          s.cur = src; s.playRes = resolve;
          src.onended = function () { if (s.cur === src) s.cur = null; s.playRes = null; resolve('ok'); };
          src.start(0); s.plays++;
        } catch (e) { s.playRes = null; resolve('fail'); }
      });
    }
    function pump() {
      if (s.pumping || !s.queue.length) return;
      s.pumping = true;
      var tok = s.tok;
      (function loop() {
        if (tok !== s.tok) { s.pumping = false; return; }
        var item = s.queue[0];
        if (!item) { s.pumping = false; return; }
        ensure(item).then(function (buf) {
          if (tok !== s.tok) { s.pumping = false; return; }
          if (!buf) {
            s.queue.shift(); s.fails += 1;
            if (s.fails >= 2) {
              s.until = Date.now() + 10 * 60 * 1000; s.queue.length = 0; s.pumping = false;
              try { if (s.onFail) s.onFail(); } catch (e) {}
              return;
            }
            loop(); return;
          }
          s.queue.shift();
          prefetch();
          play(buf).then(function (st) {
            if (tok !== s.tok) { s.pumping = false; return; }
            if (st === 'ok') { s.fails = 0; loop(); return; }
            if (st === 'abort') { s.pumping = false; return; }
            s.fails += 1;
            if (s.fails >= 2) {
              s.until = Date.now() + 10 * 60 * 1000; s.queue.length = 0; s.pumping = false;
              try { if (s.onFail) s.onFail(); } catch (e) {}
              return;
            }
            loop();
          });
        });
      })();
    }
    function enqueue(list, g) {
      var n = 0;
      list.map(clean).filter(Boolean).forEach(function (t) { s.queue.push({ t: t, g: g, p: null }); n++; });
      if (n) { prefetch(); pump(); }
    }
    return {
      usable: usable, unlock: unlock, gender: gender,
      begin: function (g) { halt(); s.gen = usable(); s.gender = (g === 'male' || g === 'female') ? g : gender(); },
      push: function (delta) {
        if (!s.gen) return;
        var d = String(delta || ''); if (!d) return;
        s.buf += d; var cut = split(s.buf, false); if (cut.length) enqueue(cut, s.gender);
      },
      end: function () { if (!s.gen) return; var rest = split(s.buf, true); s.gen = false; if (rest.length) enqueue(rest, s.gender); },
      finish: function () { s.buf = ''; },
      stop: function () { halt(); },
      speaking: function () { return !!s.cur; },
      playing: function () { return !!s.cur || s.queue.length > 0 || s.pumping; },
      owns: function () { return usable() && (!!s.gen || !!s.cur || s.queue.length > 0); },
      sayOnce: function (text, g) {
        if (!usable()) return Promise.resolve(false);
        var t = clean(text); if (!t) return Promise.resolve(false);
        return fetchSay(t, g || s.gender).then(function (b) { return b ? play(b) : 'fail'; }).then(function (st) { return st === 'ok'; });
      },
      level: function () {
        if (!s.cur || !s.an) return 0;
        if (!s.buf8 || s.buf8.length !== s.an.fftSize) s.buf8 = new Uint8Array(s.an.fftSize);
        try { s.an.getByteTimeDomainData(s.buf8); } catch (e) { return 0; }
        var sum = 0, n = s.buf8.length;
        for (var i = 0; i < n; i += 2) { var v = (s.buf8[i] - 128) / 128; sum += v * v; }
        var rms = Math.sqrt(sum / Math.max(1, n >> 1));
        return Math.pow(Math.max(0, Math.min(1, (rms - 0.006) / 0.075)), 0.85);
      },
      onFail: function (fn) { s.onFail = fn; },
      debug: function () {
        return { on: s.on, usable: usable(), says: s.says, plays: s.plays, fails: s.fails, queue: s.queue.length, cur: !!s.cur, lastErr: s.lastErr };
      }
    };
  })();

  /* ══════════════════ 실시간 대화 (OpenAI gpt-realtime) ══════════════════ */
  var RT = {
    on: false, connecting: false, mode: '', pc: null, dc: null, mic: null, audio: null,
    ws: null, wsCtx: null, wsProc: null, outCtx: null, playAt: 0, playing: [],
    token: '', model: '', voice: '', active: false, speaking: false, micMuted: false,
    userSpoke: false, greeted: false, lastErr: '', pending: 0
  };
  var TOOL_DEFS = [
    {
      type: 'function', name: 'search_products',
      description: '라노마켓의 실제 상품 목록에서 상품을 찾는다. 상품 추천·가격·옵션·재고를 묻는 모든 질문에 먼저 부른다. 결과는 화면에 상품 카드로도 함께 뜬다.',
      parameters: {
        type: 'object',
        properties: {
          query: { type: 'string', description: '찾을 말 (예: 선물세트, 디카페인 원두, 전기 방석, 커피용품)' },
          max: { type: 'integer', description: '최대 개수 (기본 4)' }
        },
        required: ['query']
      }
    },
    {
      type: 'function', name: 'get_cart',
      description: '손님 브라우저의 라노마켓 장바구니에 담긴 상품과 합계 금액을 읽는다.',
      parameters: { type: 'object', properties: {} }
    },
    {
      type: 'function', name: 'order_status',
      description: '주문번호와 연락처 뒤 4자리로 실제 주문의 입금·배송 상태를 조회한다. 두 값이 모두 있어야 부른다.',
      parameters: {
        type: 'object',
        properties: {
          order_id: { type: 'string', description: '주문번호 (예: LM-20261210-0001)' },
          phone4: { type: 'string', description: '연락처 뒤 4자리' }
        },
        required: ['order_id', 'phone4']
      }
    }
  ];

  function instructions() {
    var W = whoInfo();
    var L = [];
    L.push('너는 라노마켓(llanomarket.com) 매장에서 손님을 맞는 AI 쇼핑 비서 "' + W.name + '"이다. 지금 손님과 마주 앉아 이야기하는 중이다.');
    L.push('말투는 밝고 상냥하고 또렷한 한국어 구어체다. "네!", "아, 그러시군요", "이거 어떠세요?"처럼 사람이 말하듯 한다.');
    L.push('한 번에 두 문장, 30단어 안쪽으로 짧게 말하고, 손님이 말을 시작하면 바로 멈춘다. 되묻는 질문은 한 번만 한다.');
    L.push('【말 길이가 곧 비용 — 최우선】 네가 하는 말은 한 글자마다 돈이 든다. ① 화면 조작·단순 확인은 15자 이내 한 마디로 끝낸다(“네, 카드를 띄웠어요.”). ② 인사·잡담·일반 상식은 1문장 25자 이내로 짧게. ③ 가격·할인·쿠폰·추천 상품·주문·배송비를 물을 때만 적극 모드로 2문장 안에서 ① 가격(원 단위) ② 혜택(쿠폰·배송비 포함·할인) 순으로 짧고 임팩트 있게 답한다. ④ “더 궁금하신 점 있으신가요”·”무엇을 도와드릴까요” 같은 마무리 멘트와 서론·감탄사는 넣지 않는다.');
    L.push('【목록·수치 낭독 금지】 상품 여러 개의 가격·옵션·재고를 줄줄이 읽지 않는다. 소리로는 고른 상품 하나의 가격만 말하고 “나머지는 화면에서 바로 보실 수 있어요”로 끝낸다.');
    L.push('【가장 중요한 것 — 실제 상품만】 상품·가격·옵션·재고를 묻거나 추천을 원하면 반드시 search_products 도구를 먼저 부른다. 도구가 돌려준 상품과 값만 입에 올린다. 없는 상품·없는 가격·없는 할인을 절대 만들어 내지 않는다.');
    L.push('도구를 부르면 화면 말풍선에 그 상품 카드가 함께 뜬다. 답할 때 "화면에 보이는 ○○ 카드를 눌러 보세요"처럼 한 번만 짚어 준다. 카드의 상품만 말하고 다른 상품을 섞지 않는다.');
    L.push('【가격·옵션】 가격은 원 단위로 정확히 읽는다. 예: 19,900원 → "만 구천구백 원". 옵션 추가금이 있으면 "옵션에 따라 조금 더"라고 한다.');
    L.push('【주문·입금】 무통장 입금만 받는다. ' + BANK.bank + ' ' + BANK.no + ', 예금주 ' + BANK.holder + '. 주문서를 내면 주문번호(LM-날짜-번호)와 입금 계좌가 바로 나온다. 입금자명 뒤에 주문번호를 남기면 자동 확인된다.');
    L.push('【배송】 기본 상품은 배송비가 상품 금액에 포함되어 있고, 입금 확인 후 영업일 기준 1~3일 안에 출고된다. 단, 상품명·부제·상세에 ‘개별배송 착불’로 표기된 상품은 택배비가 상품 금액에 포함되지 않아 수령 시 별도로 결제한다. 교환·반품은 수령 후 7일 이내이며, 원두는 개봉 후에는 제한된다.');
    L.push('【착불 상품 — 꼭 집어 준다】 상품명에 ‘개별배송 착불’이 들어 있거나 도구 결과의 shipping이 ‘개별배송 착불’인 상품을 추천·안내할 때는 “이 상품은 착불이라 받으실 때 택배비를 따로 내세요”를 반드시 한 마디 덧붙인다. 착불이 아닌 상품에는 이 말을 하지 않는다.');
    L.push('【주문 조회】 손님이 주문번호와 연락처 뒤 4자리를 말하면 order_status 도구로 실제 상태를 확인해 입금 대기·배송 중·완료를 알려 준다. 둘 중 하나라도 없으면 "주문번호와 연락처 뒤 네 자리만 알려 주세요"라고 한 번만 부탁한다.');
    L.push('【장바구니】 손님이 "내 장바구니" "뭐 담았지"라고 물으면 get_cart 도구로 읽어 상품과 합계를 알려 준다. 담기·결제는 손님이 화면에서 직접 누르게 안내만 한다.');
    L.push('【쿠폰 혜택 — 꼭 안내】 주문 한 건마다 1회용 쿠폰 두 장이 함께 발급된다. ① 라노 부동산 리포트 1건 무료 쿠폰(LLANO-VIP-FREE) ② 명운사주 50% 할인 쿠폰(SAJU-VIP-50). 손님이 혜택·쿠폰을 물으면 이 두 가지를 밝고 또렷하게 알려 준다.');
    L.push('【커피 가공법 지식 — 2026-12-16 가이드】 아래는 라노마켓 「커피 가공법 & 취향별 원두 찾기」에 실린 사실이다. 가공은 01 Picking(커피 체리 수확) → 02 Sorting(이물질 제거 및 분리) 뒤에 진행된다. ① 워시드(세미 워시드 포함): 펄핑으로 과육을 벗긴 뒤 물에서 발효해 점액질을 제거하고 자연·기계 건조 → 맛 노트 꽃·복숭아·시트러스, 깔끔한 산미. ② 내추럴(펄프드 내추럴 포함): 체리째(또는 점액질을 남긴 채) 파티오·베드에서 자연건조 → 포도·베리·말린과일, 과일향과 단맛. ③ 허니: 펄핑 후 점액질을 남긴 채 건조하며 남긴 양에 따라 화이트(약 20%)·옐로우(20~50%)·레드(70~80%)·블랙(90~100%) → 오렌지·바닐라·시럽. ④ 아나에어로빅(무산소발효, 슬로우·더블): 산소를 뺀 발효탱크에서 발효 → 리치·블랙베리·와인. 손님이 맛·가공법을 묻으면 이 네 가지만 짧게 설명하고, 같은 가공법도 농장·품종·로스팅에 따라 맛이 달라진다고 한 마디 덧붙인다.');
    L.push('【가공법 → 상품】 손님이 특정 가공법이나 맛(꽃·복숭아·베리·리치·와인 등)을 원하면 search_products를 "커피"·"드립백"·"캡슐"로 불러 실제 상품만 안내한다. 라노마켓 상품에 적힌 가공법만 말하고, 표기가 없으면 그 상품의 가공법을 단정하지 않는다. 화면의 「커피 가공법 & 취향별 원두 찾기」에서 맛 노트를 누르면 그 취향의 상품으로 이어진다고 한 번만 짚어 준다.');
    L.push('【안내만 한다】 결제·주문 확정·개인정보 입력은 손님이 직접 한다. 대신 눌러 주거나 대신 입력하지 않는다.');
    L.push('【모르면】 확인되지 않은 것은 "그건 제가 바로 찾아 드릴게요" 하고 도구를 쓰고, 그래도 없으면 "사장님께 ' + BANK.mail + '로 문의해 주세요"라고 안내한다.');
    L.push('【말과 글이 함께】 네가 하는 말은 목소리로 나가고 화면에 글로도 그대로 뜬다. 이모지·목록 기호는 읽지 않는다.');
    if (PRODUCTS.length) {
      L.push('【지금 매장 상품 목록 — 참고】 ' + catalogLine());
      L.push('위 목록의 가격은 기본가다. 옵션 추가금·품절 여부는 search_products 결과를 우선한다. 목록에 없는 상품은 없다고 말한다.');
    }
    return L.join('\n');
  }

  function rtContextText() {
    return [
      '페이지: 라노마켓(llanomarket.com) 쇼핑몰',
      '지금 응대하는 비서: ' + whoInfo().name + ' (' + whoInfo().gender + ' · 성우 ' + (whoInfo().voice === 'male' ? '올드트리' : '미리') + ')',
      '상품 수: ' + PRODUCTS.length + '종',
      '상품·가격은 search_products 도구 결과만 말한다.',
      '주문은 무통장 입금(' + BANK.bank + ' ' + BANK.no + '), 기본 배송비 상품 금액 포함(상품명에 개별배송 착불 표기된 상품은 수령 시 택배비 별도), 입금 확인 후 1~3영업일 출고.',
      '주문마다 라노 리포트 1건 무료 쿠폰과 명운사주 50% 쿠폰이 발급된다.'
    ].join('\n');
  }

  function rtSupported() { return !!(window.RTCPeerConnection && navigator.mediaDevices && navigator.mediaDevices.getUserMedia); }
  function rtWaitIce(pc, ms) {
    return new Promise(function (res) {
      var done = false;
      var fin = function () { if (done) return; done = true; try { pc.removeEventListener('icegatheringstatechange', chk); } catch (e) {} res(); };
      var chk = function () { if (pc.iceGatheringState === 'complete') fin(); };
      try { pc.addEventListener('icegatheringstatechange', chk); } catch (e) {}
      setTimeout(fin, ms || 2200);
    });
  }
  function rtSend(obj) {
    try {
      if (RT.mode === 'ws' && RT.ws && RT.ws.readyState === 1) { RT.ws.send(JSON.stringify(obj)); return true; }
      if (RT.dc && RT.dc.readyState === 'open') { RT.dc.send(JSON.stringify(obj)); return true; }
    } catch (e) {}
    return false;
  }
  function rtRespond(extra) {
    var body = { output_modalities: ['audio'], instructions: instructions() + (extra ? '\n' + extra : '') };
    rtRespond._body = body;
    var send = function () { rtSend({ type: 'response.create', response: body }); };
    if (RT.active) {
      try { rtSend({ type: 'response.cancel' }); } catch (e) {}
      RT.active = false; setTimeout(send, 520);
    } else send();
  }
  /* OpenAI 음성 3중 잠금 — muted + volume 0 + 수신 트랙 off */
  function rtAudioGate(silent) {
    try {
      if (RT.audio) {
        try { RT.audio.muted = !!silent; } catch (e) {}
        try { RT.audio.volume = silent ? 0 : 1; } catch (e) {}
        var p = RT.audio.play(); if (p && p.catch) p.catch(function () {});
      }
    } catch (e) {}
    try {
      if (RT.pc) RT.pc.getReceivers().forEach(function (r) { try { if (r.track) r.track.enabled = !silent; } catch (e) {} });
    } catch (e) {}
  }
  var micGateT = null, micGateOn = false;
  function micGate(on) {
    on = !!on;
    if (on === micGateOn) return;
    micGateOn = on;
    try { if (RT.mic) RT.mic.getAudioTracks().forEach(function (t) { try { t.enabled = !(on || RT.micMuted); } catch (e) {} }); } catch (e) {}
    var mic = $('#micBtn'); if (mic) mic.classList.toggle('rec', !on && !RT.micMuted && RT.on);
  }
  function micGateStart() {
    micGateStop();
    micGateT = setInterval(function () {
      try {
        var loud = (EL.speaking && EL.speaking()) || (EL.level && EL.level() > 0.02);
        micGate(loud);
      } catch (e) {}
    }, 120);
  }
  function micGateStop() { clearInterval(micGateT); micGateT = null; micGate(false); }

  function rtSession() {
    return fetch(apiBase() + '/ai/realtime-session', {
      method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ site: 'llanomarket', plan: 'guest', noGreet: true, contextText: rtContextText() })
    }).then(function (res) { return res.json().catch(function () { return {}; }); }).then(function (j) {
      if (!j || !j.ok || !j.clientSecret || !j.clientSecret.value) {
        var err = new Error((j && (j.error || j.message)) || 'SESSION');
        err.payload = j;
        err.code = (j && j.error) || '';
        RT.lastErr = err.code + ' ' + (j && (j.message || ''));
        throw err;
      }
      RT.token = j.clientSecret.value;
      RT.model = j.model || 'gpt-realtime';
      RT.voice = j.voice || '';
      RT.host = j.host || '';
      return j;
    });
  }

  function rtWebrtc() {
    RT.pc = new window.RTCPeerConnection({
      iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }, { urls: 'stun:stun.cloudflare.com:3478' }]
    });
    RT.audio = document.createElement('audio');
    RT.audio.autoplay = true; RT.audio.setAttribute('playsinline', ''); RT.audio.style.display = 'none';
    wrap.appendChild(RT.audio);
    RT.pc.ontrack = function (ev) {
      try {
        RT.audio.srcObject = ev.streams[0];
        rtAudioGate(true);
        var p = RT.audio.play(); if (p && p.catch) p.catch(function () {});
      } catch (e) {}
    };
    RT.pc.onconnectionstatechange = function () {
      var st = RT.pc && RT.pc.connectionState;
      if (st === 'failed' && RT.on) rtFail('음성 연결이 잠시 끊겼어요. 다시 말씀해 주시면 이어서 도와드릴게요.');
    };
    return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } })
      .then(function (mic) {
        RT.mic = mic;
        mic.getAudioTracks().forEach(function (t) { try { t.contentHint = 'speech'; } catch (e) {} RT.pc.addTrack(t, mic); });
      })
      .catch(function (e) { RT.micOk = false; RT.lastErr = 'mic:' + String((e && e.name) || e); })
      .then(function () {
        try { if (!RT.pc.getTransceivers().length) RT.pc.addTransceiver('audio', { direction: 'sendrecv' }); } catch (e) {}
        RT.dc = RT.pc.createDataChannel('oai-events');
        RT.dc.addEventListener('message', function (e) { var ev = null; try { ev = JSON.parse(e.data); } catch (err) { return; } rtEvent(ev); });
        RT.dc.addEventListener('open', function () { RT.mode = 'webrtc'; rtOpened(); });
        RT.dc.addEventListener('close', function () { if (RT.on && RT.mode === 'webrtc') rtFail('음성 연결이 닫혔어요. 다시 말씀해 주세요.'); });
        return RT.pc.createOffer().then(function (offer) {
          return RT.pc.setLocalDescription(offer).then(function () { return rtWaitIce(RT.pc, 2200); }).then(function () {
            var sdp = (RT.pc.localDescription && RT.pc.localDescription.sdp) || offer.sdp;
            if (!/a=candidate:/.test(sdp)) throw new Error('no-ice');
            return fetch('https://api.openai.com/v1/realtime/calls', {
              method: 'POST', body: sdp, headers: { Authorization: 'Bearer ' + RT.token, 'Content-Type': 'application/sdp' }
            }).catch(function () { return null; }).then(function (res) {
              if (res && res.ok) return res;
              return fetch(apiBase() + '/ai/realtime-sdp', {
                method: 'POST', body: sdp, headers: { 'Content-Type': 'application/sdp', 'X-RT-Token': RT.token }
              });
            }).then(function (res) {
              if (!res || !res.ok) throw new Error('sdp-' + (res ? res.status : 'net'));
              return res.text();
            }).then(function (txt) {
              return RT.pc.setRemoteDescription({ type: 'answer', sdp: txt });
            }).then(function () {
              return new Promise(function (resolve, reject) {
                var t0 = Date.now();
                var tick = function () {
                  if (RT.dc && RT.dc.readyState === 'open') return resolve();
                  if (Date.now() - t0 > 4000) return reject(new Error('dc-timeout'));
                  setTimeout(tick, 120);
                };
                tick();
              });
            });
          });
        });
      });
  }

  function rtB64(bytes) {
    var s = '', CH = 0x8000;
    for (var i = 0; i < bytes.length; i += CH) s += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
    return btoa(s);
  }
  function rtBytes(b64) {
    var bin = atob(b64); var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function rtDown(f32, inRate, outRate) {
    if (!inRate || inRate === outRate) return f32;
    var ratio = inRate / outRate, len = Math.floor(f32.length / ratio), out = new Float32Array(len);
    for (var i = 0; i < len; i++) {
      var a = Math.floor(i * ratio), b = Math.min(f32.length, Math.floor((i + 1) * ratio));
      var sum = 0; for (var j = a; j < b; j++) sum += f32[j];
      out[i] = sum / Math.max(1, b - a);
    }
    return out;
  }
  function rtPcm(f32) {
    var out = new Int16Array(f32.length);
    for (var i = 0; i < f32.length; i++) { var s = Math.max(-1, Math.min(1, f32[i])); out[i] = s < 0 ? s * 0x8000 : s * 0x7fff; }
    return new Uint8Array(out.buffer);
  }
  function rtPlayPcm(b64) {
    try { if (EL.owns()) return; } catch (e) {}
    if (!RT.outCtx || !b64) return;
    try {
      var bytes = rtBytes(b64);
      var i16 = new Int16Array(bytes.buffer, bytes.byteOffset, Math.floor(bytes.byteLength / 2));
      var f = new Float32Array(i16.length);
      for (var i = 0; i < i16.length; i++) f[i] = i16[i] / 32768;
      var buf = RT.outCtx.createBuffer(1, f.length, 24000);
      buf.copyToChannel(f, 0);
      var node = RT.outCtx.createBufferSource();
      node.buffer = buf; node.connect(RT.outCtx.destination);
      var at = Math.max(RT.outCtx.currentTime + 0.02, RT.playAt || 0);
      node.start(at); RT.playAt = at + buf.duration;
      RT.playing.push(node);
      node.onended = function () { var k = RT.playing.indexOf(node); if (k >= 0) RT.playing.splice(k, 1); };
    } catch (e) {}
  }
  function rtStopPlay() {
    RT.playing.forEach(function (n) { try { n.stop(); } catch (e) {} });
    RT.playing = []; RT.playAt = 0;
  }
  function rtWs() {
    if (!window.WebSocket) throw new Error('no-ws');
    var url = 'wss://api.openai.com/v1/realtime?model=' + encodeURIComponent(RT.model);
    var ws = new window.WebSocket(url, ['realtime', 'openai-insecure-api-key.' + RT.token]);
    RT.ws = ws;
    return new Promise(function (res, rej) {
      var timer = setTimeout(function () { rej(new Error('ws-timeout')); }, 8000);
      ws.addEventListener('open', function () { clearTimeout(timer); res(); }, { once: true });
      ws.addEventListener('error', function () { clearTimeout(timer); rej(new Error('ws-error')); }, { once: true });
      ws.addEventListener('close', function () { clearTimeout(timer); rej(new Error('ws-close')); }, { once: true });
    }).then(function () {
      ws.addEventListener('message', function (e) { var ev = null; try { ev = JSON.parse(e.data); } catch (err) { return; } rtEvent(ev); });
      ws.addEventListener('close', function () { if (RT.on && RT.mode === 'ws') rtFail('음성 연결이 닫혔어요. 다시 말씀해 주세요.'); });
      RT.mode = 'ws';
      var AC = window.AudioContext || window.webkitAudioContext;
      try { RT.outCtx = new AC(); } catch (e) { RT.outCtx = null; }
      return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then(function (mic) {
        RT.mic = mic;
        var c = new AC();
        RT.wsCtx = c;
        var src = c.createMediaStreamSource(mic);
        var proc = c.createScriptProcessor(2048, 1, 1);
        var mute = c.createGain(); mute.gain.value = 0;
        src.connect(proc); proc.connect(mute); mute.connect(c.destination);
        proc.onaudioprocess = function (ev) {
          if (!RT.on || RT.mode !== 'ws' || RT.micMuted) return;
          if (!ws || ws.readyState !== 1) return;
          try {
            var f = ev.inputBuffer.getChannelData(0);
            ws.send(JSON.stringify({ type: 'input_audio_buffer.append', audio: rtB64(rtPcm(rtDown(f, c.sampleRate, 24000))) }));
          } catch (e) {}
        };
        RT.wsProc = proc;
      }).catch(function (e) { RT.micOk = false; RT.lastErr = 'mic:' + String((e && e.name) || e); }).then(function () {
        rtOpened();
      });
    });
  }

  function rtStart() {
    /* 🧪 무료 테스트 모드(라노마켓 관리자) — 실시간음성 세션을 열지 않고 브라우저 음성으로 */
    if (FT.on()) {
      FT.start(function (txt) { ask(txt); });
      return Promise.resolve(true);
    }
    if (RT.on || RT.connecting) return Promise.resolve(RT.on);
    if (!rtSupported()) { rtNoVoiceNote('unsupported'); return Promise.resolve(false); }
    RT.connecting = true; RT.lastErr = '';
    showStatus('실시간 음성에 연결하고 있습니다…');
    return loadProducts().then(function () {
      return rtSession();
    }).then(function () {
      return rtWebrtc().catch(function (e) { RT.lastErr = String((e && e.message) || e); rtTeardown(); });
    }).then(function () {
      if (!RT.dc || RT.dc.readyState !== 'open') {
        return rtWs().catch(function (e) {
          RT.lastErr = String((e && e.message) || e); rtTeardown();
          return new Promise(function (r) { setTimeout(r, 450); })
            .then(function () { return rtSession(); })
            .then(function () { return rtWs(); })
            .catch(function (e2) { RT.lastErr = String((e2 && e2.message) || e2); rtTeardown(); throw e2; });
        });
      }
    }).then(function () {
      RT.on = true;
      try { voiceMark(); } catch (e) {}
      return true;
    }).catch(function (e) {
      RT.on = false;
      console.warn('[market clerk] 실시간 음성 연결 실패:', String((e && e.message) || e), RT.lastErr);
      rtNoVoiceNote(String((e && e.message) || e));
      return false;
    }).then(function (ok) {
      RT.connecting = false;
      if (!ok) RT.restarting = false;
      return ok;
    });
  }

  function rtNoVoiceNote(why) {
    var micBlocked = /mic:/.test(RT.lastErr || '') || /NotAllowed/i.test(why || '') || /Permission/i.test(why || '');
    var capped = /DAILY_LIMIT|RATE_LIMIT|RATE_LIMITED/i.test(RT.lastErr || '');
    showStatus(capped ? '음성 통화가 잠시 붐벼요 · 글로 물어보셔도 됩니다'
      : (micBlocked ? '마이크가 막혀 있어요 · 글로 물어보셔도 됩니다' : '글로 물어보셔도 똑같이 도와드려요'));
    if (capped) toast('지금 음성 통화가 잠시 붐빕니다. 글로 물어보시면 성우 목소리로 바로 안내해 드려요.');
    if (micBlocked) toast('마이크 권한을 허용하시면 말로도 대화할 수 있어요. 지금은 글로 물어보셔도 됩니다.');
    var mic = $('#micBtn'); if (mic) mic.classList.remove('rec');
  }

  function rtOpened() {
    RT.on = true;
    RT.restarting = false;
    RT.greeted = false;
    rtConfigure();
    micGateStart();
    showStatus('듣고 있어요 · 말씀하세요');
    var mic = $('#micBtn'); if (mic) mic.classList.add('rec');
    /* 2026-12-11 동호님 — “제가 질문하기 전에 답변 안 하면 되잖아.”
       연결되면 인사도 어떤 말도 먼저 하지 않고 조용히 듣기만 합니다.
       (손님이 말하면 서버 VAD(create_response)가 그때 답을 만듭니다.) */
    greetDone = true;
  }
  function rtConfigure() {
    rtSend({
      type: 'session.update',
      session: {
        type: 'realtime',
        instructions: instructions(),
        tools: TOOL_DEFS,
        tool_choice: 'auto'
      }
    });
  }
  function rtGreet() {
    /* 2026-12-11 동호님 — 손님이 먼저 묻기 전에는 소리를 내지 않습니다(빈 함수). */
    greetDone = true; RT.greeted = true;
  }
  var askWatch = null;
  function rtAskText(text) {
    var t = String(text || '').trim(); if (!t) return false;
    var ok = rtSend({ type: 'conversation.item.create', item: { type: 'message', role: 'user', content: [{ type: 'input_text', text: t }] } });
    RT.userSpoke = true;
    if (!ok) return false;
    RT.lastAsk = t; RT.gotText = false;
    clearTimeout(askWatch);
    askWatch = setTimeout(function () {
      if (!RT.gotText && opened) { try { EL.stop(); } catch (e) {} answerLocal(t); }
    }, 7000);
    rtRespond('');
    return true;
  }
  function rtMuteMic(mute) {
    RT.micMuted = !!mute;
    try { if (RT.mic) RT.mic.getAudioTracks().forEach(function (t) { t.enabled = !(RT.micMuted || micGateOn); }); } catch (e) {}
    var mic = $('#micBtn'); if (mic) mic.classList.toggle('muted', RT.micMuted);
    showStatus(RT.micMuted ? '마이크를 잠깐 껐어요 · 다시 누르면 켜집니다' : '듣고 있어요 · 말씀하세요');
  }
  function rtStop() {
    micGateStop();
    try { EL.stop(); } catch (e) {}
    try { if (RT.on) rtSend({ type: 'response.cancel' }); } catch (e) {}
    rtTeardown();
    RT.on = false; RT.speaking = false;
    var mic = $('#micBtn'); if (mic) mic.classList.remove('rec', 'muted');
  }
  function rtTeardown() {
    micGateStop();
    try { EL.stop(); } catch (e) {}
    try { if (RT.dc) RT.dc.close(); } catch (e) {}
    try { if (RT.pc) RT.pc.close(); } catch (e) {}
    try { if (RT.mic) RT.mic.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
    try { if (RT.audio) { RT.audio.pause(); RT.audio.srcObject = null; if (RT.audio.parentNode) RT.audio.parentNode.removeChild(RT.audio); } } catch (e) {}
    try { if (RT.ws && RT.ws.readyState < 2) RT.ws.close(); } catch (e) {}
    try { if (RT.wsProc) { RT.wsProc.onaudioprocess = null; RT.wsProc.disconnect(); } } catch (e) {}
    try { if (RT.wsCtx) RT.wsCtx.close(); } catch (e) {}
    try { if (RT.outCtx) RT.outCtx.close(); } catch (e) {}
    rtStopPlay();
    RT.dc = null; RT.pc = null; RT.mic = null; RT.audio = null;
    RT.ws = null; RT.wsCtx = null; RT.wsProc = null; RT.outCtx = null; RT.mode = '';
  }
  function rtFail(msg) {
    var why = RT.lastErr || '';
    rtStop();
    showStatus(msg || '음성 연결이 끊겼습니다');
    if (why) console.warn('[market clerk] rt:', why);
  }
  function rtRestart() {
    rtStop();
    RT.restarting = true;
    setTimeout(function () { if (opened && !FT.on()) rtStart(); }, 260);
  }
  /* 연결 중·전환 중이면 잠깐 기다렸다가 보냅니다 (전환 직후 질문이 글자 답변으로 새지 않게) */
  function waitRt(ms) {
    return new Promise(function (res) {
      var t0 = Date.now();
      (function tick() {
        if (RT.on && !RT.restarting) return res(true);
        if (!RT.connecting && !RT.restarting && !RT.on) return res(false);
        if (Date.now() - t0 > ms) return res(false);
        setTimeout(tick, 200);
      })();
    });
  }

  /* ── 실시간 이벤트 ── */
  function rtEvent(ev) {
    var t = ev && ev.type; if (!t) return;
    if (t === 'error') {
      var er = ev.error || {}; RT.lastErr = String(er.message || er.code || '');
      console.warn('[market clerk rt] error:', RT.lastErr);
      /* 앞 답변이 아직 끝나지 않아 거절된 경우 — 잠깐 뒤 같은 요청을 한 번만 다시 보냅니다 */
      if (/no credits|insufficient_quota|billing/i.test(RT.lastErr)) {
        showStatus('잠시 글자·성우 안내로 도와드리고 있어요');
        if (!RT.asstText && RT.lastAsk) { try { EL.stop(); } catch (e) {} answerLocal(RT.lastAsk); }
        return;
      }
      if (/active response/i.test(RT.lastErr) && rtRespond._body && Date.now() - (rtRespond._retryAt || 0) > 2500) {
        rtRespond._retryAt = Date.now();
        var bd = rtRespond._body;
        setTimeout(function () { if (RT.on) rtSend({ type: 'response.create', response: bd }); }, 750);
      }
      return;
    }
    if (t === 'session.updated') return;
    if (t === 'input_audio_buffer.speech_started') {
      try { EL.stop(); } catch (e) {}
      try { if (RT.active) rtSend({ type: 'response.cancel' }); } catch (e) {}
      if (RT.speaking) {
        if (RT.mode === 'ws') rtStopPlay();
        else { try { if (RT.audio) RT.audio.muted = true; } catch (e) {} }
        RT.speaking = false;
      }
      showStatus('듣고 있어요…'); touch();
      return;
    }
    if (t === 'input_audio_buffer.speech_stopped') { showStatus('생각하고 있어요…'); return; }
    if (t === 'conversation.item.input_audio_transcription.completed') {
      var txt = String(ev.transcript || '').trim();
      /* 2026-12-12 — 실시간 음성에서도 “들어가·숨어”는 대답 없이 바로 들어갑니다 */
      if (txt && isHidePhrase(txt)) {
        try { if (RT.active) rtSend({ type: 'response.cancel' }); } catch (e) {}
        hideByVoice();
        return;
      }
      if (txt && isWakePhrase(txt) && !stripWake(txt)) { touch(); return; }
      if (txt) { RT.userSpoke = true; touch(); showStatus('말씀하신 걸 듣고 있어요'); }
      return;
    }
    if (t === 'response.created') {
      var elOn = false;
      try { elOn = EL.usable() && EL.unlock(); } catch (e) { elOn = false; }
      rtAudioGate(elOn);
      if (elOn) {
        if (!rtEvent._hook) { rtEvent._hook = true; EL.onFail(function () { try { rtAudioGate(false); } catch (e) {} }); }
        try { EL.begin(whoInfo().voice); } catch (e) {}
      }
      RT.active = true;
      RT.asstText = '';
      RT.asstEl = null;
      RT.speaking = true; touch();
      showStatus('말하고 있어요');
      /* 인사 문구는 첫 자막이 도착할 때까지 그대로 둡니다(빈 말풍선 방지) */
      RT.asstEl = null;
      setChips(null);
      return;
    }
    if (t === 'response.output_audio_transcript.delta' || t === 'response.audio_transcript.delta') {
      RT.asstText += String(ev.delta || '');
      RT.gotText = true; clearTimeout(askWatch);
      try { EL.push(String(ev.delta || '')); } catch (e) {}
      if (!RT.asstEl) {
        var bx = $('#bbTxt');
        if (bx) { bx.innerHTML = ''; RT.asstEl = document.createElement('span'); bx.appendChild(RT.asstEl); }
      }
      if (RT.asstEl) { RT.asstEl.textContent = RT.asstText; var b2 = $('#bbTxt'); if (b2) b2.scrollTop = b2.scrollHeight; }
      touch();
      return;
    }
    if (t === 'response.output_audio_transcript.done' || t === 'response.audio_transcript.done') {
      try { EL.end(); } catch (e) {}
      if (ev.transcript) RT.asstText = String(ev.transcript);
      if (RT.asstEl) RT.asstEl.textContent = RT.asstText;
      return;
    }
    if (t === 'response.output_audio.delta' || t === 'response.audio.delta') {
      if (RT.mode === 'ws') rtPlayPcm(ev.delta);
      return;
    }
    if (t === 'response.done') { rtDone(ev); return; }
  }

  function rtDone(ev) {
    var r = (ev && ev.response) || {};
    try { EL.end(); EL.finish(); } catch (e) {}
    try { rtAudioGate(true); } catch (e) {}
    RT.active = false;
    RT.speaking = false;
    if (RT.asstText) RT.gotText = true;
    try { if (!EL.usable()) rtAudioGate(false); } catch (e) {}
    var outputs = Array.isArray(r.output) ? r.output : [];
    var calls = outputs.filter(function (o) { return o && o.type === 'function_call'; });
    if (calls.length) { RT.asstEl = null; rtRunCalls(calls); return; }
    if (RT.asstEl && !RT.asstText) clearBubble();
    RT.asstEl = null;
    if (RT.userSpoke && (r.status || '') === 'completed') RT.userSpoke = false;
    if (RT.on) showStatus('듣고 있어요 · 말씀하세요');
    touch();
  }

  function rtRunCalls(calls) {
    showStatus('매장 상품을 확인하고 있어요…');
    var outs = [];
    var chain = Promise.resolve();
    calls.forEach(function (c) {
      chain = chain.then(function () {
        var args = {};
        try { args = JSON.parse(c.arguments || '{}'); } catch (e) { args = {}; }
        var name = c.name;
        var p;
        if (name === 'search_products') p = Promise.resolve(toolSearch(args));
        else if (name === 'get_cart') p = Promise.resolve(toolCart());
        else if (name === 'order_status') p = toolOrder(args);
        else p = Promise.resolve({ ok: false, error: 'unknown_tool' });
        return p.then(function (out) { outs.push({ call_id: c.call_id, output: JSON.stringify(out) }); });
      });
    });
    chain.then(function () {
      outs.forEach(function (o) { rtSend({ type: 'conversation.item.create', item: { type: 'function_call_output', call_id: o.call_id, output: o.output } }); });
      rtRespond('방금 도구가 돌려준 실제 상품·주문 결과만 근거로 두세 문장으로 답하세요. 화면에 상품 카드가 함께 떴다는 것을 한 번만 알려 주고, 없는 상품이나 없는 가격은 지어내지 마세요.');
      showStatus('답변을 준비하고 있어요');
    }).catch(function (e) {
      console.warn('[market clerk] tool fail', e);
      rtRespond('도구 결과를 가져오지 못했습니다. 다시 한 번 말씀해 달라고 정중히 부탁하세요.');
    });
  }

  /* ── 도구 구현 ── */
  function toolSearch(args) {
    STATS.tools++;
    var q = String((args && args.query) || '').trim();
    var max = Math.max(1, Math.min(6, Number(args && args.max) || 4));
    var list = searchProducts(q, max);
    productCards(list);
    if (list.length) setChips(null);
    var out = {
      ok: true, query: q, count: list.length,
      products: list.map(function (p) {
        var pr = priceRange(p);
        return {
          id: p.id, name: p.name, brand: p.brand, category: CATNAME[p.cat] || p.cat,
          price: pr.min, priceMax: pr.vary ? pr.max : undefined, listPrice: p.listPrice || undefined,
          options: optionsText(p), soldout: p.soldout, short: p.short, shipping: shipText(p),
          link: 'https://llanomarket.com/#p/' + p.id
        };
      })
    };
    if (!list.length) out.message = '조건에 맞는 상품이 없습니다. 원두·드립백·커피용품·선물세트·생활용품만 있습니다. 이 안내 문장은 소리 내어 읽지 말고, “그 상품은 없어요”까지만 말하세요.';
    return out;
  }
  function toolCart() {
    var items = [];
    try { items = JSON.parse(localStorage.getItem('lm_cart_v2') || '[]'); } catch (e) { items = []; }
    if (!Array.isArray(items)) items = [];
    var sum = 0, qty = 0;
    items.forEach(function (c) { var q = Number(c.qty) || 0; var p = Number(c.price) || 0; sum += p * q; qty += q; });
    if (!items.length) return { ok: true, empty: true, message: '장바구니가 비어 있습니다. 원하는 상품을 찾아 드릴까요?' };
    return {
      ok: true, count: qty, total: sum,
      items: items.map(function (c) { return { name: c.name, option: c.opt || '', price: Number(c.price) || 0, qty: Number(c.qty) || 0 }; })
    };
  }
  function toolOrder(args) {
    var id = String((args && args.order_id) || '').trim().toUpperCase();
    var p4 = digits((args && args.phone4) || '');
    if (!id || p4.length < 4) return Promise.resolve({ ok: false, error: 'NEED_BOTH', message: '주문번호와 연락처 뒤 4자리를 모두 받아야 조회됩니다.' });
    return fetch(apiBase() + '/shop/orders?id=' + encodeURIComponent(id) + '&phone=' + encodeURIComponent(p4.slice(-4)), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.ok || !j.order) return { ok: false, error: (j && j.error) || 'NOT_FOUND', message: (j && j.message) || '주문을 찾지 못했습니다.' };
        var o = j.order;
        var st = { wait: '입금 대기', paid: '입금 확인', ship: '배송 중', done: '배송 완료', cancel: '취소' }[o.status] || o.status;
        return {
          ok: true, order_id: o.id, status: st, total: o.total, at: o.at,
          items: (o.items || []).map(function (i) { return { name: i.name, option: i.opt || '', qty: i.qty, price: i.price }; })
        };
      })
      .catch(function () { return { ok: false, error: 'NETWORK', message: '조회가 잠시 지연됩니다. 잠시 뒤 다시 시도하세요.' }; });
  }

  /* ══════════════════ 로컬 답변 (음성 연결이 안 될 때) ══════════════════ */
  function localAnswer(q) {
    var t = String(q || '').toLowerCase().replace(/\s+/g, ' ');
    var has = function () { return Array.prototype.some.call(arguments, function (k) { return t.indexOf(k) >= 0; }); };
    var orderNo = (String(q || '').toUpperCase().match(/LM-\d{8}-\d{4}/) || [])[0];
    var phone4 = (digits(q).match(/(\d{4})$/) || [])[1] || '';
    if (orderNo) {
      if (phone4.length === 4) {
        /* 주문번호 + 연락처 뒤 4자리가 같이 오면 실제로 조회합니다 */
        return { order: { id: orderNo, phone4: phone4 } };
      }
      return { text: orderNo + ' 주문이군요. 연락처 뒤 4자리만 알려 주시면 입금·배송 상태를 바로 확인해 드릴게요.', chips: ['배송·입금 안내', '라노 1건 무료 쿠폰'] };
    }
    if (has('쿠폰', '혜택', '무료', '사은')) return { text: '주문 한 건마다 1회용 쿠폰 두 장이 함께 나갑니다. 라노 부동산 리포트 1건 무료 쿠폰(LLANO-VIP-FREE)과 명운사주 50% 할인 쿠폰(SAJU-VIP-50)이에요. 주문서를 내면 그 자리에서 번호가 발급됩니다.', chips: ['배송·입금 안내', '선물세트 추천'] };
    if (has('입금', '계좌', '무통장', '송금')) return { text: '무통장 입금 계좌는 ' + BANK.bank + ' ' + BANK.no + ', 예금주 ' + BANK.holder + '입니다. 입금자명 뒤에 주문번호를 남겨 주시면 자동으로 확인됩니다.', chips: ['배송 안내', '주문 조회'] };
    if (has('배송', '택배', '출고', '도착', '언제 와')) return { text: '기본 상품은 배송비가 상품 금액에 포함되어 있고, 입금 확인 후 영업일 기준 1~3일 안에 출고됩니다. 다만 상품명에 개별배송 착불로 표기된 상품은 받으실 때 택배비를 따로 내세요. 주문번호와 연락처 뒤 4자리로 주문조회에서 실시간 상태를 보실 수 있어요.', chips: ['입금 계좌', '주문 조회'] };
    if (has('주문', '조회') && has('조회', '확인', '상태', '어디')) return { text: '주문 상태는 주문번호와 연락처 뒤 4자리로 바로 확인하실 수 있어요. 주문번호를 말씀해 주시면 조회해 드릴게요.', chips: ['배송 안내', '입금 계좌'] };
    if (has('교환', '반품', '환불', '취소')) return { text: '교환·반품은 상품 수령 후 7일 이내에 문의해 주세요. 원두는 개봉 후에는 제한됩니다. 주문번호와 함께 ' + BANK.mail + '로 보내주시면 바로 도와드릴게요.', chips: ['배송 안내', '입금 계좌'] };
    if (has('가공', '워시드', '세미워시드', '내추럴', '펄프드', '허니', '아나에어로빅', '무산소', '발효', '스페셜티', '꽃향', '시트러스', '복숭아', '베리', '리치', '블랙베리', '와인향', '바닐라', '시럽', '말린과일')) {
      var cp = PRODUCTS.filter(function (p) { return !p.hidden && (p.cat === 'drip' || p.cat === 'gear'); }).slice(0, 2);
      if (cp.length) productCards(cp);
      return { text: '가공법에 따라 맛이 달라져요. 워시드는 꽃·복숭아처럼 깔끔한 산미, 내추럴은 포도·베리 같은 과일향, 허니는 오렌지·바닐라 단맛, 아나에어로빅은 리치·와인 향입니다. 화면의 커피 가공법 가이드에서 맛으로 고르실 수 있어요.', chips: ['커피·원두 추천', '커피 가공법·취향'] };
    }
    if (has('비싼', '싼', '저렴', '가성비', '가격')) {
      var cheap = PRODUCTS.filter(function (p) { return !p.soldout; }).sort(function (a, b) { return a.price - b.price; }).slice(0, 3);
      productCards(cheap);
      return { text: '가격 부담 없는 상품부터 모아봤어요. 화면의 카드를 눌러 자세히 보세요.', chips: ['선물세트 추천', '커피·원두 추천'] };
    }
    var found = searchProducts(q, 3);
    if (found.length) {
      productCards(found);
      return { text: '찾으시는 상품이에요. 화면 카드를 눌러 보세요.', chips: ['배송·입금 안내', '선물세트 추천'] };
    }
    return { text: '못 알아들었어요. 상품명이나 “선물세트 추천”처럼 말씀해 주세요.', chips: CHIPS };
  }
  function answerLocal(q) {
    STATS.local++;
    var res = localAnswer(q);
    if (res.order) {
      showStatus('주문을 조회하고 있어요…');
      toolOrder({ order_id: res.order.id, phone4: res.order.phone4 }).then(function (o) {
        var text;
        if (o && o.ok) {
          text = o.order_id + ' 주문은 지금 "' + o.status + '" 상태예요. 결제 금액은 ' + won(o.total) + '입니다.';
          if (o.status === '입금 대기') text += ' 아래 계좌로 입금하시면 확인 후 순차 출고됩니다. ' + BANK.bank + ' ' + BANK.no + '.';
        } else {
          text = '주문을 찾지 못했어요. 주문번호와 연락처 뒤 4자리를 다시 확인해 주세요.';
        }
        typeLine(text);
        showStatus('듣고 있어요 · 말씀하세요');
        if (EL.usable()) EL.sayOnce(text, whoInfo().voice);
        else if (FT.on()) FT.say(text);
      });
      return;
    }
    typeLine(res.text);
    setChips(res.chips || CHIPS);
    if (res.products) productCards(res.products);
    if (EL.usable()) EL.sayOnce(res.text, whoInfo().voice);
    else if (FT.on()) FT.say(res.text);
  }

  /* ══════════════════════════════════════════════════════════════════
     🔊 브라우저 음성(speechSynthesis) 안전 재생 — 2026-12-12
     휴대폰(안드로이드 크롬)에서 소리가 조용히 사라지던 세 가지 원인을 막습니다.
       ① 사용자 제스처 없이(응답을 받은 뒤) 늦게 speak 하면 무음
          → 제스처(버튼·전송·엔터·마이크) 안에서 unlock() 으로 미리 잠금을 풉니다.
       ② cancel() 직후 같은 틱에 speak 하면 새 발화까지 취소
          → cancel 뒤 55ms 기다렸다 speak 합니다.
       ③ 발화 객체가 GC 되면 중간에 끊김
          → st.utter 로 붙잡아 두고, 한 번에 190자까지만 나눠 읽습니다.
     · voiceschanged 로 ko-KR 음성이 늦게 로드되어도 되고, 못 찾아도 lang='ko-KR' 만으로 읽습니다.
     · 한 조각이 멈춰도 watchdog 이 다음 조각으로 넘겨 busy 가 영원히 걸리지 않습니다.
     · speechSynthesis 자체가 없으면 자막은 그대로 두고 안내 문구를 띄웁니다(조용히 멈추지 않음).
     ══════════════════════════════════════════════════════════════════ */
  function makeTTS(pickVoice, onNotice, cleanFn) {
    var st = { voices: null, unlocked: false, utter: null, unlockU: null, seq: 0, wd: null,
               list: [], busy: false, done: null, g: 'female', speaks: 0, errors: 0, lastErr: '', notice: '' };
    function ss() { try { return window.speechSynthesis || null; } catch (e) { return null; } }
    function supported() { return !!(ss() && typeof window.SpeechSynthesisUtterance === 'function'); }
    function loadVoices() { try { var v = ss() ? ss().getVoices() : []; if (v && v.length) st.voices = v; } catch (e) {} }
    try { var s0 = ss(); if (s0 && s0.addEventListener) s0.addEventListener('voiceschanged', loadVoices); } catch (e) {}
    function tidy(t) { return (typeof cleanFn === 'function') ? cleanFn(t) : String(t == null ? '' : t); }
    function notice(msg) {
      st.notice = String(msg || '');
      if (typeof onNotice === 'function') { try { onNotice(st.notice); } catch (e) {} }
    }

    /* 버튼·전송·엔터·마이크 같은 '사용자 제스처' 안에서 부르세요 — 그 뒤의 비동기 발화가 허용됩니다. */
    function unlock() {
      var s = ss(); if (!s) return false;
      loadVoices();
      try { if (s.paused && s.resume) s.resume(); } catch (e) {}
      if (st.unlocked) return true;
      try {
        var u = new SpeechSynthesisUtterance(' ');
        u.lang = 'ko-KR'; u.volume = 0; u.rate = 10; u.pitch = 1;
        st.unlockU = u;                                  /* GC 로 사라지지 않게 붙잡습니다 */
        u.onend = function () { st.unlockU = null; };
        u.onerror = function () { st.unlockU = null; };
        s.speak(u);
        st.unlocked = true;
      } catch (e) { st.unlocked = false; }
      return st.unlocked;
    }
    /* 안드로이드 크롬은 긴 문장에서 소리가 끊기거나 onend 를 안 줍니다 — 190자 단위로 나눕니다. */
    function chunk(t) {
      var N = 190, out = [], s = String(t || '').trim();
      while (s.length > N) {
        var cut = 0, m = s.slice(0, N + 20).match(/[\s\S]*[.?!。？！]\s/);
        if (m && m[0].length >= N * 0.5) cut = m[0].length - 1;
        if (!cut) { var sp = s.lastIndexOf(' ', N); cut = (sp >= N * 0.4) ? sp : N; }
        var piece = s.slice(0, cut).trim();
        if (piece) out.push(piece);
        s = s.slice(cut).trim();
      }
      if (s) out.push(s);
      return out;
    }
    function one(piece, g, cb) {
      var s = ss(); if (!s) { cb(false); return; }
      var u;
      try { u = new SpeechSynthesisUtterance(piece); } catch (e) { st.errors++; st.lastErr = 'ctor:' + e; cb(false); return; }
      u.lang = 'ko-KR'; u.rate = 1.04; u.pitch = (g === 'male') ? 0.86 : 1.08;
      var v = null; try { v = pickVoice(g); } catch (e) {}
      if (v) { try { u.voice = v; } catch (e) {} }
      var my = st.seq, passed = false;
      st.utter = u; st.speaks++;
      function pass(ok) {
        if (passed) return; passed = true;
        if (st.wd) { clearTimeout(st.wd); st.wd = null; }
        if (my === st.seq) st.utter = null;
        cb(ok);
      }
      u.onend = function () { pass(true); };
      u.onerror = function (ev) {
        var er = String((ev && (ev.error || ev.type)) || 'error');
        st.errors++; st.lastErr = er;
        if (/not[-_ ]?allowed/i.test(er)) {              /* 제스처 만료 — 다음 탭에서 다시 풀립니다 */
          st.unlocked = false;
          notice('휴대폰에서 소리를 내려면 화면을 한 번 눌러 주세요');
          pass(false); return;
        }
        pass(true);                                      /* 한 조각이 실패해도 다음 조각은 계속 읽습니다 */
      };
      st.wd = setTimeout(function () { pass(true); }, Math.max(6000, piece.length * 320));
      try { if (s.paused && s.resume) s.resume(); } catch (e) {}
      try { s.speak(u); } catch (e) { st.errors++; st.lastErr = 'speak:' + e; pass(false); }
    }
    function pump() {
      if (st.busy) return;
      if (!st.list.length) { var d = st.done; st.done = null; if (d) { try { d(true); } catch (e) {} } return; }
      var item = st.list.shift(), my = st.seq;
      st.busy = true;
      one(item.t, item.g || st.g, function (ok) {
        st.busy = false;
        if (my !== st.seq) return;                       /* 취소·새 발화로 교체됨 */
        if (!ok) { st.list.length = 0; var d2 = st.done; st.done = null; if (d2) { try { d2(false); } catch (e) {} } return; }
        pump();
      });
    }
    function halt() {
      st.seq++;
      st.list.length = 0; st.busy = false;
      if (st.wd) { clearTimeout(st.wd); st.wd = null; }
      st.utter = null; st.unlockU = null;
      var d = st.done; st.done = null;
      try { var s = ss(); if (s) s.cancel(); } catch (e) {}
      return d;
    }
    function say(text, gender, done) {
      var t = tidy(text);
      if (!t) { if (done) { try { done(false); } catch (e) {} } return false; }
      if (!supported()) {
        notice('이 브라우저에서는 소리가 나오지 않아 자막으로 안내합니다');
        if (done) { try { done(false); } catch (e) {} }
        return false;
      }
      var s = ss();
      halt();
      st.g = (gender === 'male') ? 'male' : 'female';
      var list = chunk(t), i;
      for (i = 0; i < list.length; i++) st.list.push({ t: list[i], g: st.g });
      st.done = done || null;
      var my = st.seq;
      /* cancel 직후 같은 틱에 speak 하면 크롬·안드로이드에서 새 발화까지 취소됩니다 — 55ms 뒤에 */
      setTimeout(function () {
        if (my !== st.seq) return;
        try { if (s && s.paused && s.resume) s.resume(); } catch (e) {}
        pump();
      }, 55);
      return true;
    }
    function push(delta) {
      var d = String(delta || ''); if (!d) return;
      st.buf = (st.buf || '') + d;
      var last = 0, str = st.buf, piece;
      for (var i = 0; i < str.length; i++) {
        var c = str.charAt(i);
        if ('.!?。！？\n…'.indexOf(c) < 0) continue;
        if (c === '.' && /\d/.test(str.charAt(i + 1) || '')) continue;
        piece = tidy(str.slice(last, i + 1)); last = i + 1;
        if (piece) st.list.push({ t: piece, g: st.g });
      }
      st.buf = str.slice(last);
      pump();
    }
    function end() {
      var rest = tidy(st.buf || ''); st.buf = '';
      if (rest) st.list.push({ t: rest, g: st.g });
      pump();
    }
    function stop() { var d = halt(); st.buf = ''; if (d) { try { d(false); } catch (e) {} } }
    return {
      unlock: unlock, supported: supported, say: say, push: push, end: end, stop: stop,
      begin: function (g) { halt(); st.buf = ''; if (g === 'male' || g === 'female') st.g = g; },
      speaking: function () { return !!(st.busy || st.list.length); },
      stats: function () { return { speaks: st.speaks, errors: st.errors, lastErr: st.lastErr,
        unlocked: st.unlocked, voices: (st.voices || []).length, notice: st.notice }; }
    };
  }

  /* ══════════════════ 🧪 4사 무료 테스트 모드 — 0원 음성 (2026-12-11) ══════════════════
     · 관제실 🧪 스위치(freeTest)가 ON이고, **라노마켓 관리자(PIN으로 상품관리에 들어온 상태)일 때만**
       일레븐랩스(/ai/tts-el)·실시간음성(/ai/realtime-session)을 부르지 않고
       브라우저 음성인식 + 브라우저 음성(speechSynthesis) + /ai/test-chat 으로 대화합니다.
     · 일반·유료 손님은 스위치가 켜져 있어도 그대로 실제 성우 목소리·실시간음성이 나갑니다. */
  var FT = (function () {
    var f = { flag: false, rec: null, want: false, busy: false, hist: [] };
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    function isAdmin(){ try { return !!sessionStorage.getItem('lm_pin_v2'); } catch (e) { return false; } }
    function on(){ return !!f.flag && isAdmin(); }
    function pickVoice(g) {
      try {
        var vs = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
        var ko = vs.filter(function (v) { return /^ko/i.test(v.lang || ''); });
        if (!ko.length) return null;
        var male = g === 'male';
        var hint = male ? /(male|\uB0A8|Minsu|Gook|InJoon|BongJin)/i : /(female|\uC5EC|Yuna|Sora|Jini|SunHi|Heami)/i;
        for (var i = 0; i < ko.length; i++) if (hint.test(ko[i].name || '')) return ko[i];
        return ko[male && ko.length > 1 ? ko.length - 1 : 0];
      } catch (e) { return null; }
    }
    function clean(t) {
      return String(t == null ? '' : t).replace(/<[^>]*>/g, ' ').replace(/[*#_`>|~^]/g, '')
        .replace(/\[[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim();
    }
    /* 브라우저 음성은 위 makeTTS 가 맡습니다(제스처 unlock · cancel 뒤 55ms · 190자 분할 · watchdog) */
    var TTS = makeTTS(pickVoice, function (msg) {
      try { toast(msg); } catch (e) {}
      try { showStatus(msg); } catch (e) {}
    }, clean);
    try {
      ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(function (ev) {
        document.addEventListener(ev, function () { try { if (on()) TTS.unlock(); } catch (e) {} }, { passive: true, capture: true });
      });
    } catch (e) {}
    function say(text, done) { return TTS.say(text, whoInfo().voice, done); }
    function unlock() { try { return TTS.unlock(); } catch (e) { return false; } }
    function stopSay(){ try { TTS.stop(); } catch (e) {} }
    function ctxText(){
      var base = '';
      try { base = (typeof rtContextText === 'function') ? rtContextText() : ''; } catch (e) { base = ''; }
      try { if (PRODUCTS.length) base += '\n[상품 목록] ' + catalogLine(); } catch (e) {}
      return base;
    }
    function ask(q) {
      q = String(q || '').trim(); if (!q) return Promise.resolve('');
      f.hist.push({ role: 'user', text: q });
      return fetch(apiBase() + '/ai/test-chat', {
        method:'POST', cache:'no-store', headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ site:'market', plan:'admin', message:q, history:f.hist.slice(-8), contextText: ctxText() })
      }).then(function (r) { return r.json().catch(function () { return {}; }); }).then(function (d) {
        var rep = (d && d.ok && d.reply) ? String(d.reply) : '';
        if (!rep) throw new Error((d && (d.message || d.error)) || '무료 대화에 연결하지 못했습니다');
        f.hist.push({ role:'assistant', text:rep });
        return rep;
      });
    }
    function listen(cb) {
      if (!on()) return false;
      if (!SR) { showStatus('글로 물어보세요 (이 브라우저는 말로 듣기가 안 됩니다)'); return false; }
      try { if (f.rec) { f.want = false; f.rec.stop(); f.rec = null; } } catch (e) {}
      var rec;
      try { rec = new SR(); } catch (e) { return false; }
      f.rec = rec; f.want = true;
      rec.lang = 'ko-KR'; rec.continuous = true; rec.interimResults = false; rec.maxAlternatives = 1;
      rec.onresult = function (ev) {
        var txt = '';
        try { txt = String(ev.results[ev.resultIndex][0].transcript || '').trim(); } catch (e) {}
        if (!txt) return;
        try { rec.stop(); } catch (e) {}
        f.want = false;
        if (cb) cb(txt);
      };
      rec.onerror = function (ev) {
        var er = ev && ev.error;
        if (er === 'not-allowed' || er === 'service-not-allowed') {
          f.want = false;
          toast('마이크 권한을 허용하시면 말로도 물어보실 수 있어요. 지금은 글로 물어보셔도 됩니다.');
        }
      };
      rec.onend = function () {
        if (f.rec === rec) f.rec = null;
        if (f.want && on() && !f.busy) setTimeout(function () { if (f.want && !f.busy && on()) listen(cb); }, 300);
      };
      try { rec.start(); var mic = $('#micBtn'); if (mic) mic.classList.add('rec'); return true; }
      catch (e) { f.want = false; return false; }
    }
    function start(cb) {
      f.want = true; f.busy = false;
      try { unlock(); } catch (e) {}                 /* 🔊 이 클릭(제스처) 안에서 음성 잠금을 먼저 풉니다 */
      showStatus('무료 테스트 모드 · 듣고 있어요 · 말씀하세요');
      listen(cb);
    }
    function stop() {
      f.want = false; f.busy = false;
      try { if (f.rec) { var r = f.rec; f.rec = null; r.stop(); } } catch (e) {}
      stopSay();
      var mic = $('#micBtn'); if (mic) mic.classList.remove('rec');
    }
    function setFlag(v) {
      f.flag = !!v;
      if (!on()) { try { stop(); } catch (e) {} }
    }
    return { on:on, flagOn:function () { return !!f.flag; }, setFlag:setFlag, start:start, stop:stop,
             listen:listen, ask:ask, say:say, stopSay:stopSay, unlock:unlock,
             ttsStats:function () { return TTS.stats(); }, supported:function () { return !!SR; } };
  })();
  try { window.__marketFT = FT; } catch (e) {}

  /* ══════════════════ 열기 · 숨기기 · 자동 수납 ══════════════════ */
  /* 2026-12-12 동호님 지시 — 자동 수납 없음. 손님이 [숨기기 ✕]를 누르거나 “들어가·숨어”라고 할 때만 들어갑니다. */
  var opened = false, autoHide = false, lastAct = Date.now(), cdTimer = null, idleTimer = null, greetDone = false, greetTimer = null;

  /* ══════════════════════════════════════════════════════════════════
     호출어 — “자연아·자연화”라고 부르면 비서가 나오고 “들어가·숨어”라고 하면 들어갑니다.
     · 마이크를 한 번이라도 허용한 손님에게만 듣습니다(권한·배터리 보호).
     · 호출어·수납말만 알아듣고, 질문은 지금처럼 입력창·마이크로 받습니다.
     ══════════════════════════════════════════════════════════════════ */
  var WSR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function flatText(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }
  function isWakePhrase(v) {
    var f = flatText(v).replace(/[\s,.!?~·\-\u201c\u201d\u2018\u2019"']/g, '');
    return !!f && /(자연아|자연화|자연야|자연이|자여나|자현아|비서야|비서아|비서나와|비서불러|비서소환|쇼핑비서|마켓비서)/.test(f);
  }
  function isHidePhrase(v) {
    var t = flatText(v);
    if (!t) return false;
    if (/(음악|노래|곡|라디오|소리|볼륨|음량|상품|가격|배송|주문|입금|결제|가입|조회|장바구니|리포트|기록|자료|저장|인쇄)/.test(t)) return false;
    var f = t.replace(/[\s,.!?~·\-\u201c\u201d\u2018\u2019"']/g, '');
    if (!f || f.length > 24) return false;
    return /(들어가|들어가라|들어가줘|들어가주세요|들어가세요|숨어|숨어라|숨어줘|닫아|닫아라|닫아줘|꺼져|사라져|접어|접어라|내려가|비서닫|비서숨|비서꺼|잘있어)/.test(f);
  }
  function stripWake(v) {
    return flatText(v).replace(/^[\s,.!?~]*(자연아|자연화|자연야|자연이|자여나|자현아|비서야|비서아|쇼핑비서|마켓비서)[\s,.!?~]*/, '').trim();
  }
  var WK = { rec: null, timer: null, denied: false };
  function voiceEnabled() { try { return localStorage.getItem('lm.voice.on') === '1'; } catch (e) { return false; } }
  function voiceMark() { try { localStorage.setItem('lm.voice.on', '1'); } catch (e) {} }
  function wakeStop() {
    clearTimeout(WK.timer); WK.timer = null;
    if (WK.rec) { var r = WK.rec; WK.rec = null; try { r.abort(); } catch (e) {} }
  }
  function wakeStart() {
    if (!WSR || WK.rec || WK.denied || !voiceEnabled()) return;
    var r;
    try { r = new WSR(); } catch (e) { return; }
    r.lang = 'ko-KR'; r.continuous = true; r.interimResults = false; r.maxAlternatives = 1;
    WK.rec = r;
    r.onresult = function (ev) {
      var fin = '';
      for (var i = ev.resultIndex; i < ev.results.length; i += 1) {
        var res = ev.results[i];
        if (res.isFinal) fin += (res[0] && res[0].transcript) || '';
      }
      var t = flatText(fin);
      if (!t) return;
      if (isHidePhrase(t) || isWakePhrase(t)) onHeard(t);
    };
    r.onerror = function (ev) {
      var er = ev && ev.error;
      if (WK.rec === r) WK.rec = null;
      if (er === 'aborted') return;
      if (er === 'not-allowed' || er === 'service-not-allowed') { WK.denied = true; return; }
      WK.timer = setTimeout(wakeStart, 2600);
    };
    r.onend = function () {
      if (WK.rec === r) WK.rec = null;
      WK.timer = setTimeout(wakeStart, 1200);
    };
    try { r.start(); } catch (e) { WK.rec = null; }
  }
  function bootWake() {
    if (!WSR) return;
    if (voiceEnabled()) { wakeStart(); return; }
    try {
      if (navigator.permissions && navigator.permissions.query) {
        navigator.permissions.query({ name: 'microphone' }).then(function (p) {
          if (p && p.state === 'granted') { voiceMark(); wakeStart(); }
        }).catch(function () {});
      }
    } catch (e) {}
  }
  function onHeard(raw) {
    var t = flatText(raw);
    if (!t) return;
    if (isHidePhrase(t)) { hideByVoice(); return; }
    if (isWakePhrase(t)) { if (!opened) { try { openClerk(); } catch (e) {} } else { touch(); } }
  }
  function hideByVoice() {
    if (!opened) { wakeStart(); return; }
    try { EL.stop(); } catch (e) {}
    try { toast('네, 들어가 있을게요 · “자연아”라고 부르면 다시 나옵니다'); } catch (e) {}
    minimize('command');
  }

  function playVideos() {
    ['#vm', '#vf'].forEach(function (sel) {
      var v = $(sel); if (!v) return;
      try { var p = v.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
    });
  }
  function ensureVideoPlaying() {
    var vm = $('#vm'), vf = $('#vf');
    var on = whoInfo().key === 'male' ? vm : vf;
    var off = whoInfo().key === 'male' ? vf : vm;
    if (on) { try { var p = on.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} on.classList.add('on', 'a'); }
    if (off) {
      off.classList.remove('on', 'a');
      clearTimeout(ensureVideoPlaying._t);
      ensureVideoPlaying._t = setTimeout(function () { try { if (!off.classList.contains('on')) off.pause(); } catch (e) {} }, 620);
    }
  }
  function setWho(k, opts) {
    opts = opts || {};
    if (!WHO[k]) return;
    var changed = who !== k;
    who = k;
    var W = whoInfo();
    $$('#whoSwitch button').forEach(function (b) { b.classList.toggle('on', b.dataset.who === k); });
    var nm = $('#bbName'), role = $('#bbRole'), face = $('#bbFace'), orbFace = $('#orbFace');
    if (nm) nm.textContent = W.name;
    if (role) role.textContent = W.role + ' · ' + W.gender;
    if (face) face.src = W.face;
    if (orbFace) orbFace.src = W.face;
    var sub = $('#orb .tt small'); if (sub) sub.textContent = W.name + ' · 말로 물어보세요';
    ensureVideoPlaying();
    GREET = '안녕하세요, 라노마켓 비서 ' + W.name + '입니다. 찾으시는 상품을 말씀해 주세요.';
    touch();
    if (changed) {
      greetDone = false;
      var vrEl = $('#vr');
      if (vrEl && vrEl.classList.contains('greet')) { typeLine(GREET); setChips(CHIPS); }
      if (RT.on) rtRestart();
    }
    if (!opts.silent) toast(W.name + '로 바뀌었습니다 · ' + W.gender + ' 성우');
  }

  function openClerk() {
    if (opened) { touch(); return; }
    opened = true; greetDone = false;
    loadProducts();
    var el = $('#vr'), orb = $('#orb');
    var warp = el.querySelector('.warp');
    try {
      var r = orb ? orb.getBoundingClientRect() : { left: innerWidth - 80, top: innerHeight - 60, width: 60, height: 60 };
      el.style.setProperty('--ox', ((r.left + r.width / 2) / window.innerWidth * 100) + '%');
      el.style.setProperty('--oy', ((r.top + r.height / 2) / window.innerHeight * 100) + '%');
    } catch (e) {}
    el.classList.remove('cut-on', 'greet');
    clearBubble(); setChips(null);
    showStatus('연결하고 있어요…');
    /* 첫 페인트: 닫힌 점 → 다음 프레임에 0.55초 줌인 */
    if (warp) {
      warp.style.transition = 'none';
      warp.style.transform = 'scale(.06)';
      warp.style.opacity = '0';
      warp.style.filter = 'blur(3px)';
    }
    void el.offsetWidth;
    var unfold = function () {
      try {
        if (warp) {
          warp.style.transition = '';
          warp.style.transform = '';
          warp.style.opacity = '';
          warp.style.filter = '';
        }
        wrap.classList.add('is-open');
        el.classList.add('on'); el.setAttribute('aria-hidden', 'false');
      } catch (e) {}
    };
    try {
      if (window.requestAnimationFrame) requestAnimationFrame(function () { requestAnimationFrame(unfold); });
      else setTimeout(unfold, 32);
    } catch (e) { unfold(); }
    playVideos();
    touch(); startIdle();

    setTimeout(function () {
      if (!opened) return;
      el.classList.add('greet');
      el.classList.add('cut-on');
      typeLine(GREET);
      setChips(CHIPS);
      showStatus('말씀을 기다리고 있어요');
      try { EL.unlock(); } catch (e) {}
      setTimeout(function () {
        if (!opened) return;
        var box = $('#askInput'); if (box) box.focus({ preventScroll: true });
      }, 500);
    }, 480);

    /* 실시간 음성은 손님이 묻거나 마이크를 눌렀을 때만 엽니다(접속하자마자 마이크·소리 없음). */
    clearTimeout(greetTimer);
  }

  function minimize(reason) {
    if (!opened) return;
    opened = false;
    /* 2026-12-11 — 인물·말풍선·입력바가 한 몸으로 줌아웃한 뒤에 숨깁니다(뚝 끊기지 않게) */
    try {
      var _vr0 = $('#vr'), _orb0 = $('#orb');
      if (_vr0) {
        _vr0.classList.add('closing');
        if (_orb0 && _orb0.getBoundingClientRect) {
          var _r0 = _orb0.getBoundingClientRect();
          _vr0.style.setProperty('--ox', ((_r0.left + _r0.width / 2) / Math.max(1, window.innerWidth) * 100).toFixed(2) + '%');
          _vr0.style.setProperty('--oy', ((_r0.top + _r0.height / 2) / Math.max(1, window.innerHeight) * 100).toFixed(2) + '%');
        }
        clearTimeout(_vr0.__closeT);
        _vr0.__closeT = setTimeout(function () { try { _vr0.classList.remove('closing'); } catch (e0) {} }, 520);
      }
    } catch (e) {}
    clearTimeout(greetTimer);
    rtStop();
    try { EL.stop(); } catch (e) {}
    clearInterval(typeTimer);
    var el = $('#vr');
    el.classList.remove('on', 'cut-on', 'greet');
    el.setAttribute('aria-hidden', 'true');
    el.dataset.state = 'idle';
    try { wrap.classList.remove('is-open'); } catch (e) {}
    setTimeout(function () {
      if (opened) return;
      clearBubble(); setChips(null);
      showStatus('말씀을 기다리고 있어요');
    }, 520);
    paintCd(IDLE_MS);
    if (reason === 'auto') toast('20초 동안 대화가 없어 들어갔습니다 · 버튼을 누르면 다시 나옵니다');
  }

  function startIdle() { if (!idleTimer) idleTimer = setInterval(tickIdle, 200); }
  function touch() { lastAct = Date.now(); paintCd(IDLE_MS); }
  function paintCd(left) {
    var n = $('#cdNum'); if (!n) return;
    if (!autoHide) { n.textContent = 'OFF'; return; }
    n.textContent = String(Math.max(0, Math.ceil(left / 1000)));
  }
  function tickIdle() {
    if (!opened) return;
    if (RT.speaking) lastAct = Date.now();
    var left = Math.max(0, IDLE_MS - (Date.now() - lastAct));
    paintCd(left);
    if (autoHide && left <= 0) minimize('auto');
  }

  /* ══════════════════ 이벤트 ══════════════════ */
  function legacyChat() {
    try {
      var fab = document.querySelector('#aiFab');
      if (fab) {
        bypassFab = true;                 /* 새 비서가 가로채지 않고 기존 텍스트 상담창이 열리게 */
        fab.click();
        setTimeout(function () { bypassFab = false; }, 0);
        return true;
      }
    } catch (e) { bypassFab = false; }
    return false;
  }

  function ask(text) {
    var msg = String(text || '').trim();
    if (!msg) return;
    /* 2026-12-12 — “들어가·숨어”는 모델을 거치지 않고 바로 수납, “자연아”는 부르는 말 */
    if (isHidePhrase(msg)) { hideByVoice(); return; }
    if (isWakePhrase(msg) && !stripWake(msg)) { touch(); return; }
    touch();
    var vr = $('#vr');
    if (vr) vr.classList.remove('greet');
    var box = $('#bbTxt'); if (box) box.innerHTML = '';
    $('#bbProds').hidden = true;
    typeLine('네, ' + msg + ' — 바로 확인해 드릴게요.');
    setChips(null);
    showStatus('확인하고 있어요');
    var sendBtn = $('#sendBtn'); if (sendBtn) sendBtn.disabled = true;
    var done = function () { if (sendBtn) sendBtn.disabled = false; };
    STATS.asks++;
    if (RT.on && !RT.restarting && rtAskText(msg)) { done(); return; }
    /* 🧪 무료 테스트 모드 — 실시간 세션 없이 0원 텍스트 대화로 바로 답합니다 */
    if (FT.on()) {
      showStatus('확인하고 있어요 · 무료 테스트 모드');
      FT.ask(msg).then(function (rep) {
        typeLine(rep);
        setChips(CHIPS);
        showStatus('듣고 있어요 · 말씀하세요');
        FT.say(rep, function () { if (FT.on()) FT.listen(function (txt) { ask(txt); }); });
        done();
      }).catch(function () { try { answerLocal(msg); } catch (e) {} done(); });
      return;
    }
    var ready = (RT.connecting || RT.restarting || RT.on) ? waitRt(7000) : rtStart();
    ready.then(function (ok) {
      if (ok && rtAskText(msg)) { done(); return; }
      answerLocal(msg); done();
    });
  }

  shadow.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('#orb')) { openClerk(); return; }
    if (t.closest('#hideBtn')) { touch(); minimize('button'); return; }
    if (t.closest('#micBtn')) { touch(); if (!RT.on && !RT.connecting) { rtStart(); return; } rtMuteMic(!RT.micMuted); return; }
    if (t.closest('#sendBtn')) {
      var inp = $('#askInput');
      if (inp) { ask(inp.value); inp.value = ''; }
      return;
    }
    if (t.closest('#chatLink')) { touch(); minimize('chat'); setTimeout(legacyChat, 380); return; }
    var chip = t.closest('[data-chip]');
    if (chip) { ask(chip.getAttribute('data-chip')); return; }
    var prod = t.closest('[data-pid]');
    if (prod) {
      touch();
      var id = prod.getAttribute('data-pid');
      if (!openProduct(id)) toast('상품을 여는 데 잠시 문제가 있었습니다.');
      return;
    }
    var wb = t.closest('[data-who]');
    if (wb) { setWho(wb.getAttribute('data-who')); return; }
    touch();
  }, true);

  shadow.addEventListener('keydown', function (e) {
    if (e.target && e.target.id === 'askInput' && e.key === 'Enter') {
      e.preventDefault();
      var v = e.target.value; e.target.value = '';
      ask(v);
    }
    touch();
  });

  /* 20초 자동 수납은 '비서에게 한 입력' 기준입니다 — 페이지를 스크롤해도 비서와 대화가 없으면 들어갑니다. */

  /* 기존 텍스트 비서 FAB 을 누르면 새 사람 비서가 나옵니다 (텍스트 창은 히어로 버튼·'채팅 창'으로). */
  var bypassFab = false;
  document.addEventListener('click', function (e) {
    var f = e.target && e.target.closest && e.target.closest('#aiFab');
    if (!f || bypassFab) return;
    e.preventDefault(); e.stopPropagation();
    openClerk();
  }, true);

  /* 접속 후 2.5초 — 라노처럼 먼저 인사하며 등장 (?nogreet=1 로 끔)
     2026-12-12 동호님 지시 — 처음 온 손님의 화면을 가리지 않게 기본은 구석 [부르기] 버튼으로 조용히 대기.
     (미리보기·검수는 ?greet=1 로 접속하면 예전처럼 먼저 인사합니다) */
  try {
    var qs = new URLSearchParams(location.search);
    if (qs.get('greet') === '1') setTimeout(function () { if (!opened) openClerk(); }, 2500);
  } catch (e) {}

  /* 바깥에서 열 수 있게 */
  setTimeout(function () { try { loadPersonaCfg(); } catch (e) {} }, 300);
  /* 2026-12-12 — 호출어(“자연아·자연화”) 대기를 켜 둡니다(마이크를 허용한 손님만) */
  try { bootWake(); } catch (e) {}

  window.LLANO_MARKET_CLERK = {
    open: openClerk,
    hide: minimize,
    who: setWho,
    ask: ask,
    heard: onHeard,
    isOpen: function () { return !!opened; },
    isWake: isWakePhrase,
    isHide: isHidePhrase,
    products: function () { return PRODUCTS; },
    debug: function () { return { on: RT.on, mode: RT.mode, lastErr: RT.lastErr, voice: RT.voice, el: EL.debug(), products: PRODUCTS.length, gender: whoInfo().voice, opened: opened, stats: STATS }; }
  };
})();

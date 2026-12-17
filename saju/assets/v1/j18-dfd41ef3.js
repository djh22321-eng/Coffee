
/* =============================================================================
   명운사주 — 친구 초대 리워드 (2026-12-10)
   -----------------------------------------------------------------------------
   · 카톡·문자로 받은 ?ref=MJ-XXXXX 링크로 들어오면 그 코드를 30일 기억합니다.
   · 지인은 첫 결제에서 2,000원을 더 할인받습니다(9,900 → 7,900 · 19,000 → 17,000
     · 20,000 → 18,000).  결제창·팝업 금액에 그대로 반영됩니다.
   · 정회원은 「내 초대 링크 복사 · 카톡 공유하기」로 지인을 부르고,
     지인이 입금(승인)되면 「가족·궁합 1건 50% 할인권」이 자동으로 1장 쌓입니다.
   · 초대코드는 회원코드에서 나옵니다(MS-MEM-ABCDE → MJ-ABCDE).
   · 서버(llano-api)의 /saju/ref/check · /saju/ref/me 와 짝을 이룹니다.
     서버에 닿지 않아도 화면은 그대로 동작하고, 할인은 접수 단계에서 서버가 확정합니다.
   ========================================================================== */
(function (global) {
  'use strict';
  var DOC = global.document;
  if (!DOC) return;

  var LS_REF = 'mys_ref_code';
  var LS_REF_AT = 'mys_ref_at';
  var LS_COUPON = 'mys_coupon_code';
  var KEEP_MS = 30 * 24 * 60 * 60 * 1000;
  var DISCOUNT = 2000;
  var SITE = 'https://myeongunsaju.com';

  var REF = { code: '', valid: false, test: false, checked: false, price: null };

  function ls(k, v) {
    try {
      if (v === undefined) return global.localStorage ? global.localStorage.getItem(k) : null;
      if (v === null) { global.localStorage && global.localStorage.removeItem(k); return null; }
      global.localStorage && global.localStorage.setItem(k, String(v));
    } catch (e) { /* 사생활 보호 모드 */ }
    return v;
  }
  function api(path) {
    var base = 'https://llano-api.djh22321.workers.dev';
    try { if (typeof mysApiBase === 'function') base = mysApiBase(); } catch (e) { /* 기본값 */ }
    return base + path;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function won(n) {
    try { if (typeof global.won === 'function') return global.won(n); } catch (e) { /* 아래 */ }
    return Number(n || 0).toLocaleString('ko-KR') + '원';
  }
  function toast(msg) {
    try {
      if (typeof global.mysToast === 'function') { global.mysToast(msg); return; }
      if (typeof global.toast === 'function') { global.toast(msg); return; }
    } catch (e) { /* 아래 기본 토스트 */ }
    var el = DOC.getElementById('mysRefToast');
    if (!el) {
      el = DOC.createElement('div');
      el.id = 'mysRefToast';
      el.className = 'mysref-toast';
      DOC.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('on');
    global.clearTimeout(el._t);
    el._t = global.setTimeout(function () { el.classList.remove('on'); }, 3200);
  }
  function copy(text) {
    return new Promise(function (res) {
      function fallback() {
        try {
          var ta = DOC.createElement('textarea');
          ta.value = text;
          ta.style.cssText = 'position:fixed;left:-9999px;top:0';
          DOC.body.appendChild(ta); ta.select();
          var ok = DOC.execCommand('copy');
          DOC.body.removeChild(ta);
          res(!!ok);
        } catch (e) { res(false); }
      }
      try {
        if (global.navigator && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { res(true); }, fallback);
          return;
        }
      } catch (e) { /* fallback */ }
      fallback();
    });
  }
  /* 휴대폰 공유 창(카카오톡·문자)을 엽니다. 안 되면 링크를 복사해 안내합니다. */
  function share(title, text, url) {
    try {
      if (global.navigator && navigator.share) {
        navigator.share({ title: title, text: text, url: url }).catch(function () { /* 취소 */ });
        return;
      }
    } catch (e) { /* 아래 복사 안내 */ }
    copy(url).then(function (ok) {
      toast(ok ? '카카오톡·문자에 붙여 넣으세요. 초대 링크를 복사했습니다.' : '링크를 길게 눌러 복사해 주세요.');
    });
  }

  /* ────────────────────────────────── 코드 확인 ── */
  function refFromUrl() {
    try {
      var m = /[?&]ref=([A-Za-z0-9-]{2,16})/.exec(String(global.location && global.location.search || ''));
      return m ? m[1].toUpperCase() : '';
    } catch (e) { return ''; }
  }
  function remember(code) {
    if (!code) return;
    ls(LS_REF, code);
    ls(LS_REF_AT, String(Date.now()));
  }
  function stored() {
    var c = String(ls(LS_REF) || '').toUpperCase();
    if (!c) return '';
    var at = Number(ls(LS_REF_AT) || 0);
    if (at && Date.now() - at > KEEP_MS) { ls(LS_REF, null); ls(LS_REF_AT, null); return ''; }
    return c;
  }
  function check(code) {
    return global.fetch(api('/saju/ref/check?code=' + encodeURIComponent(code)), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (d) { return (d && d.ok && d.valid) ? d : null; })
      .catch(function () { return null; });
  }

  /* ────────────────────────────────── 스타일 ── */
  function css() {
    if (DOC.getElementById('mysref-style')) return;
    var st = DOC.createElement('style');
    st.id = 'mysref-style';
    st.textContent = [
      '.mysref-bar{margin:0 auto;max-width:1180px;display:flex;align-items:center;gap:9px;flex-wrap:wrap;',
      '  background:linear-gradient(135deg,#FFF8E7,#FDF0D2);border:1.6px solid #E7C87A;border-left:6px solid #B8862D;',
      '  border-radius:0 0 12px 12px;padding:9px 14px;color:#5B4526;font-weight:800;',
      '  font-size:calc(13.2px*var(--fs,1)*var(--fx,1));line-height:1.5;letter-spacing:-.02em;',
      '  box-shadow:0 6px 18px -12px rgba(91,69,38,.5);}',
      '.mysref-bar .gift{font-size:calc(16px*var(--fs,1)*var(--fx,1));line-height:1;flex:0 0 auto}',
      '.mysref-bar b{color:#8A5A00;font-weight:900}',
      '.mysref-bar .cut{background:#B8862D;color:#fff;border-radius:8px;padding:2px 8px;font-weight:900;white-space:nowrap}',
      '.mysref-bar .x{margin-left:auto;border:0;background:transparent;color:#8A7757;font-size:calc(15px*var(--fs,1)*var(--fx,1));',
      '  cursor:pointer;padding:2px 4px;line-height:1;font-family:inherit}',
      '.mysref-note{margin:6px 0 0;padding:8px 11px;border:1.4px dashed #E0B96A;border-radius:10px;background:#FFFBEE;',
      '  color:#7A5A18;font-weight:800;font-size:calc(12.4px*var(--fs,1)*var(--fx,1));line-height:1.55}',
      '.mysref-note em{font-style:normal;color:#B45309}',
      '.mysref-panel{margin-top:12px;padding:13px 14px;border:1.6px solid #E3CE9F;border-radius:13px;',
      '  background:linear-gradient(180deg,#FFFDF7,#FBF2DE);text-align:left}',
      '.mysref-panel h4{margin:0 0 4px;font-size:calc(14.4px*var(--fs,1)*var(--fx,1));font-weight:900;color:#5B4526;letter-spacing:-.02em;',
      '  display:flex;align-items:center;gap:6px;flex-wrap:wrap}',
      '.mysref-panel p{margin:0;font-size:calc(12.2px*var(--fs,1)*var(--fx,1));color:#8A7757;font-weight:700;line-height:1.6}',
      '.mysref-link{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:9px}',
      '.mysref-link .code{flex:1 1 200px;min-width:0;padding:8px 11px;border:1.4px solid #DCC49A;border-radius:9px;',
      '  background:#fff;color:#5B4526;font-weight:800;font-size:calc(12.6px*var(--fs,1)*var(--fx,1));',
      '  overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.mysref-btn{display:inline-flex;align-items:center;gap:5px;padding:8px 12px;border-radius:9px;border:1.5px solid #C9AE7A;',
      '  background:#fff;color:#5B4526;font-weight:900;font-size:calc(12.6px*var(--fs,1)*var(--fx,1));cursor:pointer;',
      '  font-family:inherit;-webkit-tap-highlight-color:transparent;white-space:nowrap}',
      '.mysref-btn:hover{background:#FFF6E2;border-color:#B8862D}',
      '.mysref-btn.kakao{background:#FEE500;border-color:#F1D800;color:#3C1E1E}',
      '.mysref-btn.gold{background:#B8862D;border-color:#B8862D;color:#fff}',
      '.mysref-stat{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}',
      '.mysref-chip{display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:999px;background:#fff;',
      '  border:1.3px solid #E3D3B4;color:#6B5636;font-weight:900;font-size:calc(11.8px*var(--fs,1)*var(--fx,1))}',
      '.mysref-chip b{color:#B8862D;font-weight:900}',
      '.mysref-coupons{display:flex;flex-direction:column;gap:6px;margin-top:9px}',
      '.mysref-coupon{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 10px;border-radius:10px;',
      '  background:#fff;border:1.4px solid #EADFC6}',
      '.mysref-coupon b{font-size:calc(12.4px*var(--fs,1)*var(--fx,1));color:#8A5A00;font-weight:900}',
      '.mysref-coupon small{color:#9A8863;font-weight:700;font-size:calc(11.3px*var(--fs,1)*var(--fx,1))}',
      '.mysref-coupon .acts{margin-left:auto;display:flex;gap:5px;flex-wrap:wrap}',
      '.mysref-toast{position:fixed;left:50%;bottom:26px;transform:translate(-50%,20px);background:#3E3427;color:#fff;',
      '  padding:11px 16px;border-radius:12px;font-weight:800;font-size:13.5px;opacity:0;pointer-events:none;',
      '  transition:.24s;z-index:9999;max-width:88vw;text-align:center;line-height:1.5}',
      '.mysref-toast.on{opacity:1;transform:translate(-50%,0)}',
      '@media(max-width:560px){.mysref-bar{border-radius:0;padding:8px 11px}.mysref-link .code{flex:1 1 100%}}'
    ].join('\n');
    DOC.head.appendChild(st);
  }

  /* ────────────────────────────────── 상단 안내 띠 ── */
  function bar() {
    if (!REF.valid) { var old = DOC.getElementById('mysRefBar'); if (old) old.parentNode.removeChild(old); return; }
    var el = DOC.getElementById('mysRefBar');
    if (!el) {
      el = DOC.createElement('div');
      el.id = 'mysRefBar';
      el.className = 'mysref-bar';
      el.setAttribute('role', 'status');
      var head = DOC.querySelector('header.site-head') || DOC.querySelector('header');
      if (head && head.parentNode) head.parentNode.insertBefore(el, head.nextSibling);
      else DOC.body.insertBefore(el, DOC.body.firstChild);
    }
    el.innerHTML =
      '<span class="gift" aria-hidden="true">🎁</span>' +
      '<span>지인 초대 할인 적용 중 — 첫 결제 <b>2,000원 추가 할인</b>' +
      '<span class="cut">' + won(9900 - DISCOUNT) + '~</span></span>' +
      '<button type="button" class="x" data-ref="close" aria-label="지인 초대 할인 안내 닫기">✕</button>';
  }

  /* ────────────────────────────────── 결제창 금액 반영 ── */
  /* 2026-12-10 : VIP 우대권(SAJU-VIP-50)도 50% 쿠폰으로 인정합니다. */
  var MYS_VIP_CODE = 'SAJU-VIP-50';
  var MYS_VIP_LABEL = '명운사주 50% VIP 우대권';
  /* 2026-12-10 : 관제실이 발급하는 1회용 일련번호(SJ-XXXX-XXXX)도 VIP 50% 쿠폰으로 인정합니다. */
  var MYS_VIP_SERIAL = /^(LN|SJ)-[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$/;
  function isVipCoupon(c) { return c === MYS_VIP_CODE || MYS_VIP_SERIAL.test(String(c || '')); }
  function couponCode() {
    var c = String(ls(LS_COUPON) || '').toUpperCase();
    if (isVipCoupon(c)) return c;
    return /^RV-[A-Z0-9]{4,6}$/.test(c) ? c : '';
  }
  function couponLabel(cp) {
    return isVipCoupon(cp) ? MYS_VIP_LABEL : '가족·궁합 50% 할인권';
  }
  /* 2026-12-11 — VIP 기간권(무제한)이면 결제 0원.
     서버가 0원 결제를 지원한다고 알려 줄 때(free:true)만 켭니다 — 화면 금액과 실제 결제액이 어긋나지 않게. */
  function couponFree() {
    try {
      var j = JSON.parse(global.localStorage.getItem('mys_coupon') || 'null');
      if (!j || String(j.perm || '') !== 'unlimited' || !j.free) return false;
      var u = String(j.until || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(u)) return false;
      return Date.now() <= Date.parse(u + 'T23:59:59+09:00');
    } catch (e) { return false; }
  }
  /* 이 브라우저를 가리키는 기기 값 — VIP 쿠폰 1인 1회 확인용 */
  function vipDevice() {
    try {
      var v = String(global.localStorage.getItem('mys_device') || '');
      if (/^dv-[a-z0-9-]{8,40}$/.test(v)) return v;
      var a = 'abcdefghijkmnpqrstuvwxyz23456789', s = '';
      for (var i = 0; i < 6; i++) s += a[Math.floor(Math.random() * a.length)];
      v = 'dv-' + Date.now().toString(36) + '-' + s;
      global.localStorage.setItem('mys_device', v);
      return v;
    } catch (e) { return ''; }
  }
  function currentPrice() {
    var o = null;
    try { if (typeof global.currentPayOption === 'function') o = global.currentPayOption(); } catch (e) { o = null; }
    return (o && Number(o.price)) || 0;
  }
  /* 상품 고르는 칸의 금액도 할인가로 — "24시간 AI 채팅 상담 (1회 신청) — 7,900원" */
  function paintOptions() {
    var sel = DOC.getElementById('payOption');
    if (!sel || !sel.options) return;
    var key = 'chat';
    try { key = (typeof payKey === 'string') ? payKey : 'chat'; } catch (e) { key = 'chat'; }
    var opts = null;
    try { opts = (typeof PAY_OPTIONS === 'object' && PAY_OPTIONS) ? PAY_OPTIONS[key] : null; } catch (e) { opts = null; }
    if (!opts) return;
    var cp = couponCode();
    for (var i = 0; i < sel.options.length && i < opts.length; i++) {
      var base = Number(opts[i] && opts[i].price) || 0;
      if (!base) continue;
      var cut = cp ? (couponFree() ? base : Math.round(base * 0.5 / 10) * 10) : (REF.valid ? Math.min(DISCOUNT, Math.max(0, base - 1000)) : 0);
      if (!cut) continue;
      var txt = String(opts[i].label || '') + ' — ' + won(base - cut);
      if (sel.options[i].textContent !== txt) sel.options[i].textContent = txt;
    }
  }

  function paintPrice() {
    try { paintOptions(); } catch (e) { /* 무시 */ }
    var el = DOC.getElementById('modalPrice');
    if (!el) return;
    var base = currentPrice();
    var note = DOC.getElementById('mysRefNote');
    if (!base) { if (note) note.parentNode && note.parentNode.removeChild(note); return; }
    var cp = couponCode();
    var cut = 0, label = '';
    if (cp && couponFree()) { cut = base; label = '👑 VIP 기간권 (결제 없이 0원)'; }
    else if (cp) { cut = Math.round(base * 0.5 / 10) * 10; label = couponLabel(cp); }
    else if (REF.valid) { cut = Math.min(DISCOUNT, Math.max(0, base - 1000)); label = '지인 초대 2,000원 추가 할인'; }
    if (!cut) {
      if (note && note.parentNode) note.parentNode.removeChild(note);
      return;
    }
    el.innerHTML = '선택 금액 : <s style="color:#9A8863;font-weight:700">' + won(base) + '</s> ' +
      '<b style="color:#B8862D;font-size:1.12em">' + won(base - cut) + '</b>';
    if (!note) {
      note = DOC.createElement('div');
      note.id = 'mysRefNote';
      note.className = 'mysref-note';
      el.parentNode && el.parentNode.insertBefore(note, el.nextSibling);
    }
    note.innerHTML = '🎁 <b>' + esc(label) + '</b> 적용 — ' + won(base) + ' → <em>' + won(base - cut) + '</em>' +
      (REF.test ? ' <small>(검수용 코드)</small>' : '') +
      '<br>입금하실 때도 <b>' + won(base - cut) + '</b>을 보내 주세요.';
  }

  /* ────────────────────────────────── 첫 방문 팝업에도 할인 표시 ── */
  function patchPopup() {
    if (!REF.valid) return;
    var pop = DOC.getElementById('openPop');
    if (!pop) return;
    var on = /(^|\s)open(\s|$)/.test(String(pop.className || ''));
    if (!on) return;
    if (pop.getAttribute('data-refpatched') === '1') return;
    pop.setAttribute('data-refpatched', '1');
    var lead = pop.querySelector('.op-lead');
    if (lead && !pop.querySelector('.mysref-popline')) {
      lead.insertAdjacentHTML('afterend',
        '<div class="mysref-popline" style="margin:7px 0 0;padding:8px 10px;border:1.4px dashed #E0B96A;border-radius:9px;' +
        'background:#FFFBEE;color:#7A5A18;font-weight:800;font-size:calc(12.4px*var(--fs,1)*var(--fx,1));line-height:1.55">' +
        '🎁 <b>지인 초대 2,000원 추가 할인</b> — 특별할인가 9,900원 → <b style="color:#B8862D">7,900원</b>' +
        (REF.test ? ' <small>(검수용 코드)</small>' : '') + '</div>');
    }
    var rows = pop.querySelector('.op-prices');
    if (rows && !rows.querySelector('.mysref-poprow')) {
      rows.insertAdjacentHTML('beforeend',
        '<div class="op-row mysref-poprow"><span>🎁 지인 초대 추가 할인</span><b style="color:#B8862D">-2,000원</b></div>' +
        '<div class="op-row now mysref-poprow"><span>지인 초대 적용가 (AI 상담)</span><b>7,900원</b></div>');
    }
  }

  /* ────────────────────────────────── 접수 시 코드 전송 ── */
  function wrapApi() {
    if (typeof global.mysApi !== 'function' || global.mysApi.__refWrapped) return;
    var orig = global.mysApi;
    var wrapped = function (path, opt) {
      opt = opt || {};
      try {
        if (String(path || '').indexOf('/saju/order') === 0 || String(path || '') === '/saju/book') {
          var body = opt.body && typeof opt.body === 'object' ? opt.body : null;
          if (body) {
            var cp = couponCode();
            if (REF.valid && !cp && !body.ref) body.ref = REF.code;
            if (cp && !body.coupon) body.coupon = cp;
            if (isVipCoupon(cp) && !body.device) body.device = vipDevice();
            /* VIP 기간권 — 결제 0원 요청(서버가 쿠폰의 기간·무제한을 다시 확인해 처리합니다). */
            if (couponFree()) body.free = 1;
          }
        }
      } catch (e) { /* 본문을 못 건드려도 접수는 그대로 */ }
      return orig.apply(this, arguments);
    };
    wrapped.__refWrapped = true;
    global.mysApi = wrapped;
  }
  function wrapSync() {
    if (typeof global.syncPayOption !== 'function' || global.syncPayOption.__refWrapped) return;
    var orig = global.syncPayOption;
    var wrapped = function () {
      var r = orig.apply(this, arguments);
      try { paintPrice(); } catch (e) { /* 무시 */ }
      return r;
    };
    wrapped.__refWrapped = true;
    global.syncPayOption = wrapped;
  }
  function wrapRender() {
    if (typeof global.memberRender !== 'function' || global.memberRender.__refWrapped) return;
    var orig = global.memberRender;
    var wrapped = function () {
      var r = orig.apply(this, arguments);
      try { renderShare(); } catch (e) { /* 무시 */ }
      return r;
    };
    wrapped.__refWrapped = true;
    global.memberRender = wrapped;
  }
  function wrapPayResult() {
    if (typeof global.memberPayResult !== 'function' || global.memberPayResult.__refWrapped) return;
    var orig = global.memberPayResult;
    var wrapped = function (r, depositor) {
      var out = orig.apply(this, arguments);
      try {
        var box = DOC.getElementById('payResult');
        if (box && r && r.ok) {
          var used = couponCode();
          var cutLine = (r.discount && Number(r.discount) > 0)
            ? '<div class="mysref-note">🎁 <b>' + esc(r.discountLabel || '지인 초대 할인') + '</b> 적용 — ' +
              won(Number(r.listPrice || 0) || (Number(r.price) + Number(r.discount))) + ' → <em>' + won(r.price) + '</em></div>'
            : '';
          if (used) ls(LS_COUPON, null);
          if (cutLine) box.insertAdjacentHTML('beforeend', cutLine);
          box.insertAdjacentHTML('beforeend', panelHTML(true));
        }
      } catch (e) { /* 무시 */ }
      return out;
    };
    wrapped.__refWrapped = true;
    global.memberPayResult = wrapped;
  }

  /* ────────────────────────────────── 내 초대 링크 · 적립 현황 ── */
  function myCode() {
    try {
      if (typeof MEMBER !== 'undefined' && MEMBER && MEMBER.user && MEMBER.user.memberCode) {
        var m = /^MS-MEM-([A-Z0-9]{4,6})$/.exec(String(MEMBER.user.memberCode).toUpperCase());
        if (m) return 'MJ-' + m[1];
      }
    } catch (e) { /* 무시 */ }
    return '';
  }
  function isMember() {
    try { return (typeof global.memberIsMember === 'function') ? !!global.memberIsMember() : false; } catch (e) { return false; }
  }
  var STATE = { code: '', invites: 0, coupons: [], left: 0, loaded: false, error: '' };

  function loadMine() {
    var code = myCode();
    STATE.code = code;
    if (!code) { STATE.loaded = true; STATE.error = ''; renderShare(); return; }
    global.fetch(api('/saju/ref/me?code=' + encodeURIComponent(code)), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        STATE.loaded = true;
        if (d && d.ok) {
          STATE.invites = Number(d.invites) || 0;
          STATE.coupons = Array.isArray(d.coupons) ? d.coupons : [];
          STATE.left = Number(d.couponsLeft) || 0;
        } else { STATE.error = 'STATUS'; }
        renderShare();
      })
      .catch(function () { STATE.loaded = true; STATE.error = 'OFFLINE'; renderShare(); });
  }

  function inviteLink(code) {
    return SITE + '/?ref=' + encodeURIComponent(code || '');
  }

  function couponRow(c) {
    if (c.used) {
      return '<div class="mysref-coupon" style="opacity:.55"><b>' + esc(c.label || '가족·궁합 50% 할인권') + '</b>' +
        '<small>사용 완료</small></div>';
    }
    return '<div class="mysref-coupon"><b>🎟️ ' + esc(c.label || '가족·궁합 50% 할인권') + '</b>' +
      '<small>' + esc(String(c.code || '')) + ' · 1건 사용 가능</small>' +
      '<span class="acts">' +
        '<button type="button" class="mysref-btn gold" data-ref="use" data-coupon="' + esc(c.code || '') + '" data-kind="chat">AI 상담 ' + won(4950) + '</button>' +
        '<button type="button" class="mysref-btn" data-ref="use" data-coupon="' + esc(c.code || '') + '" data-kind="report">A4 리포트 ' + won(9500) + '</button>' +
      '</span></div>';
  }

  function panelHTML(compact) {
    var code = STATE.code;
    if (!isMember() || !code) {
      return '<div class="mysref-panel"><h4>🎁 내 초대 링크</h4>' +
        '<p>정회원이 되면 내 초대 링크가 생깁니다. 지인이 그 링크로 첫 결제를 하면 <b>지인은 2,000원 할인</b>, ' +
        '<b>나는 가족·궁합 1건 50% 할인권</b>을 받습니다.</p>' +
        '<div class="mysref-link"><button type="button" class="mysref-btn gold" data-ref="join">정회원 안내 보기</button></div></div>';
    }
    var link = inviteLink(code);
    var left = STATE.left || 0;
    var rows = (STATE.coupons || []).map(couponRow).join('');
    return '<div class="mysref-panel" id="mysRefPanelBox">' +
      '<h4>🎁 내 초대 링크 <span class="mysref-chip">코드 <b>' + esc(code) + '</b></span></h4>' +
      '<p>아래 링크를 카톡·문자로 보내 주세요. 지인이 그 링크로 <b>첫 결제</b>를 하면 ' +
      '<b>지인은 2,000원 더 할인</b>, <b>내게는 가족·궁합 50% 할인권 1장</b>이 자동으로 쌓입니다.</p>' +
      '<div class="mysref-link">' +
        '<span class="code" id="mysRefLink">' + esc(link) + '</span>' +
        '<button type="button" class="mysref-btn" data-ref="copy">🔗 링크 복사</button>' +
        '<button type="button" class="mysref-btn kakao" data-ref="share">💬 카톡 공유</button>' +
      '</div>' +
      '<div class="mysref-stat">' +
        '<span class="mysref-chip">초대 적립 <b>' + (STATE.invites || 0) + '건</b></span>' +
        '<span class="mysref-chip">가족·궁합 50% 할인권 <b>' + left + '장</b></span>' +
        (STATE.error ? '<span class="mysref-chip">현황을 불러오지 못했습니다</span>' : '') +
      '</div>' +
      (rows ? '<div class="mysref-coupons">' + rows + '</div>'
            : '<p style="margin-top:9px">아직 쌓인 할인권은 없습니다. 지인이 입금을 마치면 여기에 자동으로 1장씩 생깁니다.</p>') +
      '</div>';
  }

  function renderShare() {
    var box = DOC.getElementById('shareBox');
    if (!box) return;
    var el = DOC.getElementById('mysRefShare');
    if (!el) {
      el = DOC.createElement('div');
      el.id = 'mysRefShare';
      box.appendChild(el);
    }
    el.innerHTML = panelHTML(false);
  }

  /* ────────────────────────────────── 이벤트 ── */
  DOC.addEventListener('click', function (ev) {
    var t = ev.target;
    while (t && t !== DOC && !(t.getAttribute && t.getAttribute('data-ref'))) t = t.parentNode;
    if (!t || t === DOC || !t.getAttribute) return;
    var act = t.getAttribute('data-ref');
    if (act === 'close') {
      var b = DOC.getElementById('mysRefBar');
      if (b && b.parentNode) b.parentNode.removeChild(b);
      ls('mys_ref_hide', '1');
      return;
    }
    if (act === 'copy') {
      copy(inviteLink(STATE.code)).then(function (ok) {
        toast(ok ? '초대 링크를 복사했습니다. 카톡·문자에 붙여 넣으세요.' : '링크를 길게 눌러 복사해 주세요.');
      });
      return;
    }
    if (act === 'share') {
      share('명운사주 — 내 사주 풀이',
        '명운사주에서 사주풀이 보고 있어. 이 링크로 들어가면 첫 결제 2,000원 할인돼.',
        inviteLink(STATE.code));
      return;
    }
    if (act === 'join') {
      try { if (typeof global.openAuth === 'function') { global.openAuth('intro'); return; } } catch (e) { /* 아래 */ }
      try { if (typeof global.openPay === 'function') { global.openPay('AI 상담 신청', 9900, 'chat'); return; } } catch (e) { /* 아래 */ }
      toast('정회원 안내는 화면의 「정회원 신청」에서 볼 수 있습니다.');
      return;
    }
    if (act === 'use') {
      var cp = t.getAttribute('data-coupon') || '';
      var kind = t.getAttribute('data-kind') === 'report' ? 'report' : 'chat';
      if (!cp) return;
      ls(LS_COUPON, cp);
      try {
        if (typeof global.openPay === 'function') {
          global.openPay(kind === 'report' ? '가족·궁합 50% 할인권 · A4 리포트' : '가족·궁합 50% 할인권 · AI 상담',
            kind === 'report' ? 19000 : 9900, kind);
          toast('가족·궁합 50% 할인권을 적용했습니다. 신청서를 마저 작성해 주세요.');
          return;
        }
      } catch (e) { /* 아래 */ }
      toast('신청서를 열지 못했습니다. 화면의 「정회원 신청」을 눌러 주세요.');
      return;
    }
    if (act === 'clear-coupon') { ls(LS_COUPON, null); paintPrice(); return; }
  });

  function expose() {
    global.MYS_REF = {
      get code() { return REF.code; },
      get valid() { return REF.valid; },
      coupon: couponCode,
      clearCoupon: function () { ls(LS_COUPON, null); paintPrice(); },
      inviteLink: function () { return inviteLink(STATE.code || REF.code); },
      refresh: function () { loadMine(); }
    };
  }

  function boot() {
    css();
    wrapApi();
    wrapSync();
    wrapRender();
    wrapPayResult();
    expose();
    var fromUrl = refFromUrl();
    if (fromUrl) { remember(fromUrl); ls('mys_ref_hide', null); }
    var code = fromUrl || stored();
    if (code) {
      check(code).then(function (d) {
        /* 내 초대코드로 내가 들어온 경우에는 할인 띠를 띄우지 않습니다(자기 결제 자기 할인 방지). */
        var mine = '';
        try { mine = myCode(); } catch (e) { mine = ''; }
        if (d && mine && d.code === mine) d = null;
        REF.checked = true;
        REF.code = d ? d.code : '';
        REF.valid = !!d;
        REF.test = !!(d && d.test);
        if (d) {
          if (d.price && d.price.to) REF.price = d.price;
          if (!ls('mys_ref_hide')) bar();
        }
        try { paintPrice(); } catch (e) { /* 무시 */ }
      });
    }
    renderShare();
    loadMine();
    global.setInterval(function () { try { patchPopup(); } catch (e) { /* 무시 */ } }, 600);
    global.setTimeout(function () { try { patchPopup(); } catch (e) { /* 무시 */ } }, 900);
  }

  if (DOC.readyState === 'loading') DOC.addEventListener('DOMContentLoaded', boot);
  else boot();
  global.setTimeout(function () { try { wrapApi(); wrapSync(); wrapRender(); wrapPayResult(); renderShare(); } catch (e) { /* 무시 */ } }, 1200);
  global.setTimeout(function () { try { loadMine(); } catch (e) { /* 무시 */ } }, 2500);
})(window);


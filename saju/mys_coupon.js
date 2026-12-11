/* ============================================================================
   명운사주 — VIP 쿠폰 자동 인식 (2026-12-10)
   ----------------------------------------------------------------------------
   · 주소에 ?coupon=SJ-XXXX-XXXX(1회용 일련번호) 또는 옛 고정 코드(SAJU-VIP-50)가
     있거나 화면에서 코드를 넣으면 서버(llano-api /coupon/verify)에서 확인한 뒤
     50% 할인이 자동 적용됩니다.  AI 상담 9,900 → 4,950원 · A4 리포트 19,000 → 9,500원
   · 1회용 일련번호는 접수되는 순간 서버에서 사용완료(used)로 바뀌어
     어느 기기에서도 다시 쓸 수 없습니다. 옛 고정 코드만 예전 기기 1회 제한입니다.
   · 실제 결제 금액도 할인 금액으로 접수되므로 입금 자동 확인도 그 금액으로 맞습니다.
   · 2026-12-11 — 관제실 'VIP 기간권'(perm:'unlimited')을 지원합니다.
     기간(until) 안에서는 쿠폰이 소멸하지 않고 계속 쓸 수 있고, 기간이 지나면 막힙니다.
     서버가 무제한 0원 결제를 지원하면(d.free === true) 화면 금액도 0원으로 보여 줍니다.
   ========================================================================== */
(function (global) {
  'use strict';

  var CODE = 'SAJU-VIP-50';                 // 옛 홍보용 고정 코드(하위 호환)
  var SERIAL_RE = /^(LN|SJ)-[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$/;
  function isSerial(v) { return SERIAL_RE.test(String(v || '').toUpperCase()); }
  function isAny(v) { return String(v || '').toUpperCase() === CODE || isSerial(v); }
  var LSK = 'mys_coupon_code';       // 페이지 본체가 읽는 쿠폰 코드 칸
  var STK = 'mys_coupon';            // 이 화면의 쿠폰 상태
  var DEVK = 'mys_device';           // 기기 값(1인 1회)
  var LABEL = '명운사주 50% VIP 우대권';
  var PRICE = { ai: { from: 9900, to: 4950 }, pdf: { from: 19000, to: 9500 } };
  var STATE = { code: '', used: false, at: 0, receipt: '', label: '', perm: 'single', until: '', free: false };

  /* ── VIP 기간권(perm:'unlimited') — until(YYYY-MM-DD) 그날 23:59:59(한국시간)까지 ── */
  function untilEndMs(u) {
    var v = String(u || '');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return 0;
    var t = Date.parse(v + 'T23:59:59+09:00');
    return isFinite(t) ? t : 0;
  }
  function isUnlimited() {
    if (String(STATE.perm || '') !== 'unlimited') return false;
    var end = untilEndMs(STATE.until);
    return !!end && Date.now() <= end;
  }
  function daysLeft() {
    var end = untilEndMs(STATE.until);
    if (!end) return 0;
    var left = Math.ceil((end - Date.now()) / 86400000);
    return left > 0 ? left : 0;
  }
  /* 서버가 무제한 0원 결제를 지원할 때만 0원으로 표시합니다(화면 금액 = 실제 결제액). */
  function isFreePass() { return isUnlimited() && !!STATE.free; }

  function lsGet(k) { try { return global.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { global.localStorage.setItem(k, v); } catch (e) { /* 무시 */ } }
  function lsDel(k) { try { global.localStorage.removeItem(k); } catch (e) { /* 무시 */ } }
  function won(n) { return Number(n || 0).toLocaleString('ko-KR') + '원'; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function deviceId() {
    var v = String(lsGet(DEVK) || '');
    if (/^dv-[a-z0-9-]{8,40}$/.test(v)) return v;
    var a = 'abcdefghijkmnpqrstuvwxyz23456789', s = '';
    for (var i = 0; i < 6; i++) s += a[Math.floor(Math.random() * a.length)];
    v = 'dv-' + Date.now().toString(36) + '-' + s;
    lsSet(DEVK, v);
    return v;
  }
  function apiBase() {
    try { return String(lsGet('mys_api_base') || 'https://llano-api.djh22321.workers.dev').replace(/\/+$/, ''); }
    catch (e) { return 'https://llano-api.djh22321.workers.dev'; }
  }
  function api(path) {
    return global.fetch(apiBase() + path, { cache: 'no-store', headers: { Accept: 'application/json' } })
      .then(function (r) { return r.json().catch(function () { return {}; }); });
  }

  function load() {
    try {
      var j = JSON.parse(lsGet(STK) || 'null');
      if (j && isAny(j.code)) {
        STATE.code = String(j.code || '').toUpperCase(); STATE.used = !!j.used; STATE.at = Number(j.at || 0);
        STATE.receipt = String(j.receipt || ''); STATE.label = String(j.label || LABEL);
        STATE.perm = (String(j.perm || 'single') === 'unlimited') ? 'unlimited' : 'single';
        STATE.until = String(j.until || '');
        STATE.free = !!j.free;
      }
    } catch (e) { /* 무시 */ }
  }
  function save() {
    lsSet(STK, JSON.stringify({ code: STATE.code, used: STATE.used, at: STATE.at, receipt: STATE.receipt, label: STATE.label, perm: STATE.perm, until: STATE.until, free: STATE.free }));
  }
  function active() { return !!STATE.code && !STATE.used; }

  /* ───────────────────────────────────────────────────── 스타일 */
  function css() {
    if (document.getElementById('mc-style')) return;
    var st = document.createElement('style');
    st.id = 'mc-style';
    st.textContent = [
      /* 상단 쿠폰 띠 */
      '#mcBar{position:relative;z-index:60;background:linear-gradient(100deg,#7A4C12 0%,#A9761F 45%,#5B3B1D 100%);color:#FFF8E4;box-shadow:0 10px 24px -20px rgba(0,0,0,.9)}',
      '#mcBar .mc-in{max-width:1240px;margin:0 auto;padding:10px 18px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
      '#mcBar .mc-ico{width:34px;height:34px;border-radius:10px;background:linear-gradient(140deg,#FBE7B0,#D6AC55);display:grid;place-items:center;font-size:17px;flex:0 0 auto;box-shadow:0 6px 14px -8px rgba(0,0,0,.9)}',
      '#mcBar .mc-tx{flex:1 1 280px;min-width:0;font-size:13.5px;font-weight:800;line-height:1.5;letter-spacing:-.02em;color:#FFF6E0}',
      '#mcBar .mc-tx b{color:#FFE9AF;font-weight:900}',
      '#mcBar .mc-code{display:inline-block;margin-left:6px;padding:2px 8px;border-radius:6px;background:rgba(255,255,255,.14);border:1px solid rgba(255,232,175,.6);font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;font-weight:900;letter-spacing:.04em;color:#FFF8E4;vertical-align:1px}',
      '#mcBar .mc-b{border:0;border-radius:9px;padding:8px 13px;font-family:inherit;font-size:12.5px;font-weight:900;letter-spacing:-.02em;cursor:pointer;white-space:nowrap;background:#FFE9AF;color:#5B3B1D;text-decoration:none;display:inline-block}',
      '#mcBar .mc-b:hover{background:#FFF3CD}',
      '#mcBar .mc-x{border:1px solid rgba(255,255,255,.45);background:transparent;color:#fff;border-radius:8px;width:26px;height:26px;font-size:12px;font-weight:900;cursor:pointer;line-height:1;flex:0 0 auto}',
      '@media(max-width:720px){#mcBar .mc-in{padding:9px 12px;gap:8px}#mcBar .mc-tx{font-size:12.5px;flex:1 1 100%}#mcBar .mc-b{padding:8px 10px;font-size:12px;flex:1 1 auto;text-align:center}}',
      /* 가격 표시 */
      '.mc-old{color:#A8967A;font-weight:700;text-decoration:line-through;font-size:.72em;margin-right:5px}',
      '.mc-badge{display:inline-block;margin-left:6px;padding:2px 7px;border-radius:999px;background:linear-gradient(180deg,#FBE7B0,#E6C377);border:1px solid #C9A24B;color:#6B4713;font-size:.42em;font-weight:900;letter-spacing:-.01em;vertical-align:middle}',
      /* 쿠폰 코드 입력 줄 */
      '.mc-entry{max-width:1180px;margin:14px auto 0;padding:12px 16px;border:1.5px dashed #D9BC7A;border-radius:12px;background:linear-gradient(180deg,#FFFDF6,#FBF1DA);display:flex;align-items:center;gap:10px;flex-wrap:wrap;color:#6B4713;font-size:13px;font-weight:800;line-height:1.5}',
      '.mc-entry b{color:#5B3B1D;font-weight:900}',
      '.mc-entry button{margin-left:auto;border:0;border-radius:9px;background:#5B3B1D;color:#FFF6E0;padding:9px 13px;font-family:inherit;font-size:12.5px;font-weight:900;cursor:pointer;white-space:nowrap}',
      '.mc-entry button:hover{background:#7A5227}',
      '@media(max-width:560px){.mc-entry{margin:12px 12px 0;padding:11px 13px}.mc-entry button{margin-left:0;width:100%}}',
      /* 코드 입력 창 */
      '.mc-mask{position:fixed;inset:0;background:rgba(24,14,6,.55);backdrop-filter:blur(3px);z-index:9500;display:grid;place-items:center;padding:18px}',
      '.mc-modal{width:min(440px,96vw);background:#FFFDF7;border-radius:18px;border:2px solid #C9A24B;box-shadow:0 30px 70px -30px rgba(0,0,0,.75);overflow:hidden}',
      '.mc-h{background:linear-gradient(135deg,#5B3B1D,#A9761F);color:#FFF6E0;padding:16px 18px;font-size:16px;font-weight:900;letter-spacing:-.02em;display:flex;align-items:center;gap:8px}',
      '.mc-b2{padding:16px 18px 18px;color:#3B2A16;font-size:13.5px;line-height:1.7}',
      '.mc-b2 input{width:100%;box-sizing:border-box;margin-top:9px;padding:12px 13px;border:1.5px solid #DDD0AE;border-radius:11px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:16px;font-weight:900;letter-spacing:.06em;text-align:center;color:#3B2A16;text-transform:uppercase;background:#fff}',
      '.mc-b2 input:focus{outline:none;border-color:#A9761F;box-shadow:0 0 0 3px rgba(169,118,31,.16)}',
      '.mc-err{color:#B3261E;font-size:12.5px;font-weight:800;margin-top:8px;min-height:16px}',
      '.mc-act{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}',
      '.mc-act button{border:0;border-radius:10px;padding:11px 14px;font-family:inherit;font-size:13px;font-weight:900;cursor:pointer}',
      '.mc-go{background:#5B3B1D;color:#FFF6E0;flex:1 1 auto}.mc-go:hover{background:#7A5227}',
      '.mc-close{background:#F1ECE0;color:#5B4A33}',
      '.mc-note{font-size:12px;color:#8A7A60;margin-top:10px;line-height:1.6}',
      '.mc-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);background:#5B3B1D;color:#FFF6E0;padding:12px 18px;border-radius:12px;font-size:13.5px;font-weight:800;z-index:9600;box-shadow:0 18px 40px -20px rgba(0,0,0,.9);max-width:min(92vw,520px);text-align:center;line-height:1.5}',
      '@media print{#mcBar,.mc-entry,.mc-mask,.mc-toast{display:none!important}}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  }

  var tTimer = null;
  function toast(msg) {
    var el = document.querySelector('.mc-toast');
    if (!el) { el = document.createElement('div'); el.className = 'mc-toast'; document.body.appendChild(el); }
    el.textContent = msg;
    if (tTimer) clearTimeout(tTimer);
    tTimer = setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3600);
  }

  /* ───────────────────────────────────────────────────── 상단 띠 */
  function paintBar() {
    css();
    var old = document.getElementById('mcBar');
    if (!STATE.code) { if (old && old.parentNode) old.parentNode.removeChild(old); return; }
    if (isUnlimited()) {
      var ut = String(STATE.until || '').replace(/-/g, '.');
      var uhtml = '<div class="mc-in"><span class="mc-ico">👑</span>' +
        '<span class="mc-tx"><b>VIP 기간권이 적용되었습니다</b> — ' + esc(ut) + '까지 (' + daysLeft() + '일 남음) ' +
        (isFreePass()
          ? 'AI 상담·A4 리포트를 <b>결제 없이(0원)</b> 무제한으로 이용하실 수 있습니다.'
          : 'AI 상담 <b>' + won(PRICE.ai.to) + '</b> · A4 리포트 <b>' + won(PRICE.pdf.to) + '</b>로 계속 이용하실 수 있습니다.') +
        '<span class="mc-code">' + esc(STATE.code) + '</span></span>' +
        '<a class="mc-b" href="#products" data-mc="go">신청하기 ▸</a>' +
        '<button type="button" class="mc-x" data-mc="x" aria-label="쿠폰 안내 닫기">✕</button></div>';
      if (old) { old.innerHTML = uhtml; bindBar(old); return; }
      var ubar = document.createElement('div');
      ubar.id = 'mcBar'; ubar.innerHTML = uhtml;
      var ufam = document.querySelector('.llano-bar');
      if (ufam && ufam.parentNode) ufam.parentNode.insertBefore(ubar, ufam.nextSibling);
      else if (document.body) document.body.insertBefore(ubar, document.body.firstChild);
      bindBar(ubar);
      return;
    }
    var html = STATE.used
      ? '<div class="mc-in"><span class="mc-ico">✅</span>' +
        '<span class="mc-tx"><b>VIP 우대권 사용 완료</b>' + (STATE.receipt ? ' · 접수번호 <b>' + esc(STATE.receipt) + '</b>' : '') +
        ' — 접수하실 때 4,950원 / 9,500원으로 자동 적용되었습니다. 입금 확인 후 바로 열립니다.</span></div>'
      : '<div class="mc-in"><span class="mc-ico">🎁</span>' +
        '<span class="mc-tx"><b>VIP 50% 우대권이 적용되었습니다</b> — AI 상담 <b>' + won(PRICE.ai.to) + '</b> · A4 리포트 <b>' + won(PRICE.pdf.to) + '</b>' +
        '<span class="mc-code">' + esc(STATE.code) + '</span></span>' +
        '<a class="mc-b" href="#products" data-mc="go">신청하기 ▸</a>' +
        '<button type="button" class="mc-x" data-mc="x" aria-label="쿠폰 안내 닫기">✕</button></div>';
    if (old) { old.innerHTML = html; bindBar(old); return; }
    var bar = document.createElement('div');
    bar.id = 'mcBar';
    bar.innerHTML = html;
    var fam = document.querySelector('.llano-bar');
    if (fam && fam.parentNode) fam.parentNode.insertBefore(bar, fam.nextSibling);
    else if (document.body) document.body.insertBefore(bar, document.body.firstChild);
    bindBar(bar);
  }
  function bindBar(el) {
    var x = el.querySelector('[data-mc="x"]');
    if (x) x.onclick = function () { el.style.display = 'none'; };
    var go = el.querySelector('[data-mc="go"]');
    if (go) go.onclick = function (e) {
      var t = document.getElementById('products') || document.getElementById('prChat');
      if (t) { if (e) e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    };
  }

  /* ───────────────────────────────────────────────────── 가격 표시 */
  function setPriceHTML(id, from, to) {
    var el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = '<span class="mc-old">' + won(from) + '</span>' + to.toLocaleString('ko-KR') +
      '<small>원</small><span class="mc-badge">VIP -50%</span>';
  }
  function setText(id, txt) {
    var el = document.getElementById(id);
    if (el) el.textContent = txt;
  }
  function paintPrices() {
    if (!active()) return;
    if (isFreePass()) {
      /* 무제한 기간권 — 결제 0원 */
      [['prChat', 'prReport']].forEach(function () { });
      var a0 = document.getElementById('prChat');
      if (a0) a0.innerHTML = '<span class="mc-old">' + won(PRICE.ai.from) + '</span>0<small>원</small><span class="mc-badge">기간권 무료</span>';
      var p0 = document.getElementById('prReport');
      if (p0) p0.innerHTML = '<span class="mc-old">' + won(PRICE.pdf.from) + '</span>0<small>원</small><span class="mc-badge">기간권 무료</span>';
      setText('prGate', 'VIP 기간권 · 결제 없이 무제한');
      setText('prGuideAi', '0원');
      setText('prGuidePdf', '0원');
      setText('ipAi', '0원');
      setText('ipPdf', '0원');
      var ba0 = document.getElementById('btnAi');
      if (ba0) ba0.textContent = 'AI 상담 신청 (0원)';
      var bp0 = document.getElementById('btnPdf');
      if (bp0) bp0.textContent = 'PDF 자료 신청 (0원)';
      try { if (typeof MYS_PRICE === 'object' && MYS_PRICE) { MYS_PRICE.ai = 0; MYS_PRICE.pdf = 0; } } catch (e0) { /* 무시 */ }
      return;
    }
    setPriceHTML('prChat', PRICE.ai.from, PRICE.ai.to);
    setPriceHTML('prReport', PRICE.pdf.from, PRICE.pdf.to);
    setText('prGate', 'AI 상담 ' + won(PRICE.ai.to) + ' · 단건 PDF ' + won(PRICE.pdf.to));
    setText('prGuideAi', won(PRICE.ai.to));
    setText('prGuidePdf', won(PRICE.pdf.to));
    setText('ipAi', won(PRICE.ai.to));
    setText('ipPdf', won(PRICE.pdf.to));
    var ba = document.getElementById('btnAi');
    if (ba) ba.textContent = 'AI 상담 신청 (' + won(PRICE.ai.to) + ')';
    var bp = document.getElementById('btnPdf');
    if (bp) bp.textContent = 'PDF 자료 신청 (' + won(PRICE.pdf.to) + ')';
    /* 잠금 안내·회원 신청 카드가 쓰는 기본 가격도 쿠폰가로(이 브라우저에서만) */
    try {
      /* 페이지 본체의 기본 가격(전역 const) — 이 브라우저에서만 쿠폰가로 보이게 */
      if (typeof MYS_PRICE === 'object' && MYS_PRICE) { MYS_PRICE.ai = PRICE.ai.to; MYS_PRICE.pdf = PRICE.pdf.to; }
    } catch (e) { /* 무시 */ }
    /* 첫 방문 팝업의 '특별할인가' 줄도 쿠폰가로 */
    try {
      var pop = document.getElementById('openPop');
      if (pop) {
        var to = pop.querySelector('.op-to');
        if (to) to.textContent = 'VIP 쿠폰가 ' + won(PRICE.ai.to);
        var rate = pop.querySelector('.op-rate');
        if (rate) rate.textContent = '75%';
        var nowB = pop.querySelector('.op-row.now > b');
        if (nowB) nowB.textContent = won(PRICE.ai.to);
        Array.prototype.forEach.call(pop.querySelectorAll('.op-row'), function (row) {
          if (String(row.textContent || '').indexOf('A4') >= 0) {
            var b = row.querySelector('b');
            if (b) b.textContent = won(PRICE.pdf.to);
          }
        });
        /* 쿠폰과 가족 할인은 겹쳐 쓰지 않습니다 — 헷갈리지 않게 이 줄은 감춥니다. */
        var fam = pop.querySelector('.op-fam');
        if (fam) fam.style.display = 'none';
      }
      ['prGuideFamAi', 'prGuideFamPdf', 'payFamAi', 'payFamPdf'].forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        var row = el.closest('tr') || el.closest('.ip-card');
        if (row) row.style.display = 'none';
      });
    } catch (e) { /* 무시 */ }
  }

  /* ───────────────────────────────────────────────────── 코드 입력 줄 */
  function entryLine() {
    if (document.getElementById('mcEntry')) return;
    var grid = document.querySelector('.svc-grid');
    if (!grid) return;
    var box = document.createElement('div');
    box.className = 'mc-entry';
    box.id = 'mcEntry';
    box.innerHTML = active()
      ? (isUnlimited()
        ? '👑 <b>' + esc(STATE.code) + '</b> VIP 기간권 적용 중 — ' + esc(String(STATE.until || '').replace(/-/g, '.')) + '까지 (' + daysLeft() + '일 남음) ' +
          (isFreePass() ? '결제 없이(0원) 무제한' : 'AI 상담 <b>' + won(PRICE.ai.to) + '</b> · A4 리포트 <b>' + won(PRICE.pdf.to) + '</b>') +
          '<button type="button" data-mc="clear">쿠폰 해제</button>'
        : '🎁 <b>' + esc(STATE.code) + '</b> VIP 우대권 적용 중 — AI 상담 <b>' + won(PRICE.ai.to) + '</b> · A4 리포트 <b>' + won(PRICE.pdf.to) + '</b>' +
          '<button type="button" data-mc="clear">쿠폰 해제</button>')
      : '🎁 받으신 <b>VIP 50% 우대권</b>이 있으신가요? 코드를 넣으면 9,900원 → <b>' + won(PRICE.ai.to) + '</b> · 19,000원 → <b>' + won(PRICE.pdf.to) + '</b> 로 바로 적용됩니다.' +
        '<button type="button" data-mc="open">쿠폰 코드 입력</button>';
    if (grid.parentNode) grid.parentNode.insertBefore(box, grid.nextSibling);
    var b = box.querySelector('button');
    if (b) b.onclick = function () {
      if (b.getAttribute('data-mc') === 'clear') clearCoupon();
      else openModal();
    };
  }
  function refreshEntry() {
    var e = document.getElementById('mcEntry');
    if (e && e.parentNode) e.parentNode.removeChild(e);
    entryLine();
  }

  /* ───────────────────────────────────────────────────── 코드 입력 창 */
  function openModal() {
    css();
    var old = document.querySelector('.mc-mask');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var mask = document.createElement('div');
    mask.className = 'mc-mask';
    mask.innerHTML =
      '<div class="mc-modal" role="dialog" aria-modal="true" aria-label="쿠폰 코드 입력">' +
      '<div class="mc-h">🎁 VIP 쿠폰 코드 입력</div>' +
      '<div class="mc-b2">' +
      '<div>받으신 쿠폰의 코드를 넣으면 <b>정밀 사주풀이 50% 할인</b>이 자동 적용됩니다.<br>' +
      'AI 상담 ' + won(PRICE.ai.from) + ' → <b>' + won(PRICE.ai.to) + '</b> · A4 리포트 ' + won(PRICE.pdf.from) + ' → <b>' + won(PRICE.pdf.to) + '</b></div>' +
      '<input type="text" id="mc-code" autocomplete="off" spellcheck="false" placeholder="SJ-XXXX-XXXX" maxlength="24">' +
      '<div class="mc-err" id="mc-err"></div>' +
      '<div class="mc-act"><button type="button" class="mc-go" id="mc-ok">쿠폰 적용하기</button>' +
      '<button type="button" class="mc-close" id="mc-cancel">닫기</button></div>' +
      '<div class="mc-note">· 쿠폰 1장은 <b>한 번만</b> 쓸 수 있습니다(접수 즉시 소멸).<br>· 사용기간 2027년 3월 31일까지 · 다른 할인과 중복 불가</div>' +
      '</div></div>';
    document.body.appendChild(mask);
    var input = document.getElementById('mc-code');
    var err = document.getElementById('mc-err');
    var go = document.getElementById('mc-ok');
    function close() { if (mask.parentNode) mask.parentNode.removeChild(mask); }
    mask.addEventListener('click', function (e) { if (e.target === mask) close(); });
    document.getElementById('mc-cancel').onclick = close;
    function submit() {
      var code = String(input.value || '').toUpperCase().replace(/\s+/g, '');
      if (!isAny(code)) { err.textContent = '일련번호를 확인해 주세요. (예: SJ-4K7P-9QMX)'; input.focus(); return; }
      go.disabled = true; go.textContent = '확인 중…';
      apply(code, { fromModal: true }).then(function (ok) {
        if (ok) close();
        else { go.disabled = false; go.textContent = '쿠폰 적용하기'; }
      });
    }
    go.onclick = submit;
    input.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); submit(); } };
    setTimeout(function () { try { input.focus(); } catch (e) { /* 무시 */ } }, 60);
  }

  /* ───────────────────────────────────────────────────── 적용 */
  function apply(code) {
    css();
    var c = String(code || '').toUpperCase().replace(/\s+/g, '');
    if (!isAny(c)) { toast('쿠폰 일련번호를 확인해 주세요.'); return Promise.resolve(false); }
    return api('/coupon/verify?code=' + encodeURIComponent(c) + '&device=' + encodeURIComponent(deviceId()))
      .then(function (d) {
        /* ── 1회용 고유 일련번호 — 서버 기록이 최종 판단 ── */
        if (d && d.serial) {
          if (d.error === 'BAD_CODE') { toast('일련번호를 확인해 주세요.'); return false; }
          if (d.revoked) { toast('회수된 쿠폰입니다 · 발급한 곳에 문의해 주세요'); return false; }
          if (d.expired) { toast('사용기간이 지난 쿠폰입니다'); return false; }
          if (d.used) {
            STATE.code = c; STATE.used = true; STATE.at = Date.now(); STATE.label = LABEL;
            STATE.receipt = String(d.usedWhere || '').slice(0, 40);
            save(); lsDel(LSK);
            paintBar(); refreshEntry();
            toast('이미 사용한 쿠폰입니다 · 1회용 쿠폰입니다');
            return false;
          }
          STATE.code = c; STATE.used = false; STATE.at = Date.now(); STATE.label = LABEL; STATE.receipt = '';
          STATE.perm = (d.coupon && d.coupon.perm === 'unlimited') ? 'unlimited' : 'single';
          STATE.until = String((d.coupon && d.coupon.until) || '');
          STATE.free = (STATE.perm === 'unlimited') && (d.free === true);
          /* 기간권인데 기간이 지났으면 적용하지 않습니다. */
          if (STATE.perm === 'unlimited' && !isUnlimited()) {
            STATE.code = ''; STATE.used = false; STATE.perm = 'single'; STATE.until = ''; STATE.free = false;
            save(); lsDel(LSK); paintBar(); refreshEntry();
            toast('사용기간이 지난 기간권입니다 · 발급한 곳에 문의해 주세요');
            return false;
          }
          save(); lsSet(LSK, c);
          paintBar(); paintPrices(); refreshEntry();
          if (STATE.perm === 'unlimited') {
            toast(isFreePass()
              ? ('👑 VIP 기간권이 적용되었습니다 · ' + String(STATE.until).replace(/-/g, '.') + '까지 결제 없이(0원) 무제한')
              : ('👑 VIP 기간권이 적용되었습니다 · ' + String(STATE.until).replace(/-/g, '.') + '까지 무제한'));
          } else {
            toast('🎁 VIP 50% 우대권이 적용되었습니다 · AI ' + won(PRICE.ai.to) + ' · PDF ' + won(PRICE.pdf.to));
          }
          return true;
        }
        if (d && d.expired) { toast('사용기간이 지난 쿠폰입니다'); return false; }
        if (d && d.used) {
          STATE.code = c; STATE.used = true; STATE.at = Date.now(); STATE.label = LABEL;
          STATE.receipt = String(d.usedReceipt || '');
          save(); lsDel(LSK);
          paintBar(); refreshEntry();
          toast('이미 사용한 쿠폰입니다 · 쿠폰은 1인 1회만 사용할 수 있습니다');
          return false;
        }
        STATE.code = c; STATE.used = false; STATE.at = Date.now(); STATE.label = LABEL; STATE.receipt = '';
        save(); lsSet(LSK, c);
        paintBar(); paintPrices(); refreshEntry();
        toast('🎁 VIP 50% 우대권이 적용되었습니다 · AI ' + won(PRICE.ai.to) + ' · PDF ' + won(PRICE.pdf.to));
        return true;
      })
      .catch(function () {
        /* 1회용 일련번호는 서버 확인 없이 적용하지 않습니다(재사용 방지). 옛 고정 코드만 예전처럼. */
        if (isSerial(c)) { toast('쿠폰을 확인하지 못했습니다 · 잠시 뒤 다시 시도해 주세요'); return false; }
        /* 서버에 못 닿아도 코드가 맞으면 이 브라우저에서 적용(접수 때 서버가 다시 확인) */
        STATE.code = c; STATE.used = false; STATE.at = Date.now(); STATE.label = LABEL;
        save(); lsSet(LSK, c);
        paintBar(); paintPrices(); refreshEntry();
        toast('🎁 쿠폰이 적용되었습니다 (서버 확인은 접수 때 다시 합니다)');
        return true;
      });
  }
  function clearCoupon() {
    STATE = { code: '', used: false, at: 0, receipt: '', label: '' };
    lsDel(STK); lsDel(LSK);
    var bar = document.getElementById('mcBar');
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
    refreshEntry();
    try {
      if (global.history && global.history.replaceState) {
        var clean = String(global.location.search || '').replace(/([?&])coupon=[^&#]*&?/, '$1').replace(/[?&]$/, '').replace(/\?&/, '?');
        global.history.replaceState(null, '', global.location.pathname + clean + String(global.location.hash || ''));
      }
    } catch (e) { /* 무시 */ }
    toast('쿠폰을 해제했습니다');
    try { global.location.reload(); } catch (e) { /* 무시 */ }
  }
  function markUsed(receipt) {
    if (!STATE.code) return;
    /* VIP 기간권 — 접수해도 쿠폰이 소멸하지 않습니다(기간 동안 계속). */
    if (isUnlimited()) {
      STATE.receipt = String(receipt || '');
      save();
      try { toast('👑 VIP 기간권으로 접수했습니다 · ' + String(STATE.until).replace(/-/g, '.') + '까지 계속 이용하실 수 있습니다'); } catch (e0) { /* 무시 */ }
      paintBar(); refreshEntry();
      return;
    }
    STATE.used = true; STATE.at = Date.now(); STATE.receipt = String(receipt || '');
    save(); lsDel(LSK);
    paintBar(); refreshEntry();
  }

  /* 접수 완료를 지켜보다가 쿠폰 사용 처리 */
  function watchResult() {
    var box = document.getElementById('payResult');
    if (!box) return;
    function check() {
      if (!STATE.code || STATE.used) return;
      var txt = String(box.textContent || '');
      if (txt.indexOf('접수 완료') < 0) return;
      var rc = document.getElementById('payReceipt');
      markUsed(rc ? String(rc.textContent || '').trim() : '');
    }
    try { new MutationObserver(check).observe(box, { childList: true, subtree: true, characterData: true }); } catch (e) { /* 무시 */ }
    setInterval(check, 3000);
  }

  function fromUrl() {
    var m = /[?&]coupon=([^&#]*)/.exec(String(global.location.search || ''));
    return m ? decodeURIComponent(m[1]) : '';
  }

  function init() {
    css();
    load();
    var urlCode = fromUrl();
    if (urlCode) {
      apply(urlCode);
    } else if (STATE.code && !STATE.used) {
      lsSet(LSK, STATE.code);
      paintBar(); paintPrices();
    } else if (STATE.code && STATE.used) {
      paintBar();
    }
    refreshEntry();
    watchResult();
    setTimeout(function () { try { paintPrices(); refreshEntry(); } catch (e) { /* 무시 */ } }, 1200);
  }

  global.MYS_COUPON = {
    state: function () { return { code: STATE.code, used: STATE.used, at: STATE.at, receipt: STATE.receipt, perm: STATE.perm, until: STATE.until, unlimited: isUnlimited(), free: isFreePass(), daysLeft: daysLeft() }; },
    isUnlimited: isUnlimited,
    isFree: isFreePass,
    apply: apply,
    open: openModal,
    clear: clearCoupon,
    deviceId: deviceId,
    active: active
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window);

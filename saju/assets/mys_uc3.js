/* ══════════════════════════════════════════════════════════════════════════
   명운사주 — 한옥 3단 통합 상담 창 (2026-12-13)
   --------------------------------------------------------------------------
   ① 상단 : 로고 + 10인 AI 수제자 가로 전환 바 + LIVE + 닫기
   ② 좌   : 한옥 서재 3D 모션 위 '실시간 명리 분석' 배지 + 오행 5 게이지 + 원국 8자
   ③ 중앙 : 선생님 영상(립싱크)·음성·마이크·글로 묻기·대화 기록 (기존 엔진 그대로)
   ④ 우   : 만세력 입력(양/음력·시·성별·주제) → 즉시 계산 + 9,900/19,000/20,000~ 결제·쿠폰
   · 기존 상담 엔진(#chatBody·.voice-bar·.chat-input·VRT)의 id 를 하나도 바꾸지 않고
     배치만 3단으로 옮깁니다. 그래서 음성·문자 상담이 100% 그대로 동작합니다.
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var root = $('m40l');
  if (!root) return;

  var C = window.M40_C || [];
  var LS_BIRTH = 'mys_birth_v1';
  var opened = false, railKey = '', paintKey = '', lastRes = null;
  var EL_CLS = ['e0', 'e1', 'e2', 'e3', 'e4'];
  var EL_NM = ['목', '화', '토', '금', '수'];
  var EL_WORD = ['나무', '불', '흙', '쇠', '물'];
  var EL_BAR = [
    'linear-gradient(90deg,#1C8A5C,#41C98D)',
    'linear-gradient(90deg,#C0402F,#F0785F)',
    'linear-gradient(90deg,#B98A22,#E9C167)',
    'linear-gradient(90deg,#77828F,#D6DEE9)',
    'linear-gradient(90deg,#1F4E8C,#5C9BE0)'
  ];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }

  /* ══════════════════════════════════════════════════════════════
     1. 상단 10인 가로 전환 바
     ══════════════════════════════════════════════════════════════ */
  function buildRail() {
    var box = $('ucWho');
    if (!box || !C.length) return;
    box.innerHTML = C.map(function (c, i) {
      return '<button type="button" class="uc-w" role="tab" data-i="' + i + '" aria-selected="false"' +
        ' title="' + esc(c.n) + ' 선생님 — ' + esc(c.sp) + '">' +
        '<span class="ph"><img src="assets/counselors/' + c.img + '.jpg" alt="" loading="lazy" decoding="async" /></span>' +
        '<b>' + esc(c.n) + '</b><i>' + esc(String(c.sp).split(' · ')[0]) + '</i></button>';
    }).join('');
    box.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.uc-w') : null;
      if (!b) return;
      var i = Number(b.getAttribute('data-i'));
      if (!(i >= 0 && i < C.length)) return;
      markRail(i, true);
      try {
        if (window.M40L && typeof window.M40L.switchTo === 'function') window.M40L.switchTo(i);
        else if (window.M40L && typeof window.M40L.open === 'function') window.M40L.open(i);
      } catch (err) {}
    });
  }
  function markRail(i, scroll) {
    var box = $('ucWho');
    if (!box) return;
    var cur = null;
    Array.prototype.forEach.call(box.children, function (b) {
      var on = Number(b.getAttribute('data-i')) === i;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) cur = b;
    });
    if (scroll && cur && cur.scrollIntoView) {
      try { cur.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); } catch (e) {}
    }
  }

  /* ══════════════════════════════════════════════════════════════
     2. 좌측 — 오행 균형 게이지 · 원국 8자 (실시간)
     ══════════════════════════════════════════════════════════════ */
  function lastState() {
    try { return (typeof state !== 'undefined' && state && state.last) ? state.last : null; }
    catch (e) { return null; }
  }
  function stateKey() {
    var L = lastState();
    if (!L || !L.result) return '';
    var r = L.result, ip = L.input || {};
    return [ip.y, ip.m, ip.d, ip.h, (r.stems || []).join(','), (r.branches || []).join(',')].join('|');
  }

  function empty8() {
    return '<div class="uc-empty8">' +
      '<div class="sk" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
      '<span>오른쪽 <b>만세력 세우기</b>에서 생년월일을 넣으면<br />원국 8자와 오행 균형이 여기에 바로 뜹니다.</span>' +
      '</div>';
  }

  function paintLeft() {
    var eight = $('ucEight'), oh = $('ucOheng'), foot = $('ucLeftFoot');
    if (!eight || !oh) return;
    var L = lastState();
    var k = stateKey();
    if (k === paintKey) return;
    paintKey = k;

    if (!L || !L.result) {
      eight.innerHTML = empty8();
      oh.innerHTML = '';
      oh.style.display = 'none';
      if (foot) foot.innerHTML = '';
      return;
    }
    var r = L.result;
    var handles = ['년', '월', '일', '시'];
    var out = '';
    for (var i = 0; i < 4; i++) {
      var s = r.stems ? r.stems[i] : null, b = r.branches ? r.branches[i] : null;
      if (s === null || s === undefined) {
        out += '<div class="uc-pil"><span class="pl">' + handles[i] + '</span>' +
          '<span class="ch">—</span><span class="ch br">—</span><span class="el">시간 모름</span></div>';
        continue;
      }
      var se = (typeof STEM_EL !== 'undefined') ? STEM_EL[s] : 0;
      out += '<div class="uc-pil ' + EL_CLS[se] + (i === 2 ? ' d' : '') + '">' +
        '<span class="pl">' + handles[i] + '</span>' +
        '<span class="ch">' + (typeof STEM_H !== 'undefined' ? STEM_H[s] : '') + '</span>' +
        '<span class="ch br">' + (typeof BRANCH_H !== 'undefined' ? BRANCH_H[b] : '') + '</span>' +
        '<span class="el">' + EL_NM[se] + '</span></div>';
    }
    eight.innerHTML = out;

    /* 오행 5 게이지 — 원국 8글자의 기운 분포 */
    var cnt = (r.elements || [0, 0, 0, 0, 0]).slice(0, 5);
    var tot = cnt.reduce(function (a, b) { return a + num(b); }, 0) || 1;
    var rows = '';
    var best = -1, bestN = -1;
    /* 반올림 오차로 합이 100을 넘지 않게 — 소수부가 큰 순서로 1씩 배분 */
    var raw = [], fl = [], sumFl = 0;
    for (var q = 0; q < 5; q++) {
      var rv = num(cnt[q]) / tot * 100;
      raw.push(rv); fl.push(Math.floor(rv)); sumFl += Math.floor(rv);
    }
    var order = [0, 1, 2, 3, 4].sort(function (a, b) { return (raw[b] - fl[b]) - (raw[a] - fl[a]); });
    for (var d = 0; d < 100 - sumFl; d++) fl[order[d % 5]] += 1;
    for (var e = 0; e < 5; e++) {
      var v = num(cnt[e]), pct = fl[e];
      if (v > bestN) { bestN = v; best = e; }
      rows += '<div class="uc-oh ' + EL_CLS[e] + '">' +
        '<span class="k">' + (typeof EL_HAN !== 'undefined' ? EL_HAN[e] : EL_NM[e]) + '<i>' + EL_WORD[e] + '</i></span>' +
        '<span class="tr"><span class="fl" data-w="' + pct + '" style="background:' + EL_BAR[e] + '"></span></span>' +
        '<span class="v">' + pct + '%</span></div>';
    }
    oh.style.display = '';
    oh.innerHTML = '<div class="uc-oh-h">오행 균형<i>' + (best >= 0 ? (EL_NM[best] + ' 기운 가장 많음') : '') + '</i></div>' + rows;
    setTimeout(function () {
      Array.prototype.forEach.call(oh.querySelectorAll('.fl'), function (f) {
        f.style.width = (f.getAttribute('data-w') || 0) + '%';
      });
    }, 50);

    /* 아래 한 줄 — 일간 · 신강/신약 · 필요한 기운 */
    if (foot) {
      var chips = [];
      try {
        var meta = L.meta || {};
        var a = (typeof analyse === 'function') ? analyse(r, meta) : null;
        if (a) {
          chips.push('<span class="uc-lf">일간 <b>' + (typeof STEM_H !== 'undefined' ? STEM_H[r.stems[2]] : '') +
            ' ' + (typeof STEM_KO !== 'undefined' ? STEM_KO[r.stems[2]] : '') + '</b></span>');
          chips.push('<span class="uc-lf">' + (a.level || (a.strong ? '신강' : '신약')) +
            ' <b>' + Math.round(num(a.strength) * 100) + '%</b></span>');
          chips.push('<span class="uc-lf em">필요한 기운 <b>' + (EL_NM[a.yong] || '') + ' ' + EL_WORD[a.yong] + '</b></span>');
        }
      } catch (e) {}
      if (!chips.length) {
        chips.push('<span class="uc-lf">원국 <b>' + (r.stems || []).filter(function (x) { return x !== null; }).length * 2 + '글자</b></span>');
      }
      foot.innerHTML = chips.join('');
    }
  }

  /* ══════════════════════════════════════════════════════════════
     3. 우측 — 만세력 입력 → 즉시 계산
     ══════════════════════════════════════════════════════════════ */
  function fillSelect(el, from, to, fmt) {
    if (!el) return;
    var h = '';
    for (var i = from; i <= to; i++) h += '<option value="' + i + '">' + fmt(i) + '</option>';
    el.innerHTML = h;
  }
  function segVal(id) {
    var g = $(id);
    var b = g ? g.querySelector('button.on') : null;
    return b ? b.getAttribute('data-v') : '';
  }
  function setSeg(id, v) {
    var g = $(id);
    if (!g) return;
    Array.prototype.forEach.call(g.querySelectorAll('button'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-v') === v);
    });
  }
  function bindSeg(id) {
    var g = $(id);
    if (!g) return;
    g.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button') : null;
      if (!b) return;
      setSeg(id, b.getAttribute('data-v'));
    });
  }

  var HOURS = [['', '시 모름'], ['0', '자시 0시'], ['1', '축시 1~2시'], ['3', '인시 3~4시'],
    ['5', '묘시 5~6시'], ['7', '진시 7~8시'], ['9', '사시 9~10시'], ['11', '오시 11~12시'],
    ['13', '미시 13~14시'], ['15', '신시 15~16시'], ['17', '유시 17~18시'], ['19', '술시 19~20시'],
    ['21', '해시 21~22시'], ['23', '자시 23시']];

  function initForm() {
    fillSelect($('ucrM'), 1, 12, function (i) { return i + '월'; });
    fillSelect($('ucrD'), 1, 31, function (i) { return i + '일'; });
    var h = $('ucrH');
    if (h) h.innerHTML = HOURS.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).join('');
    bindSeg('ucrCal');
    bindSeg('ucrGender');

    /* 이미 넣어 둔 생년월일이 있으면 그대로 채워 둡니다 */
    setSeg('ucrGender', '여');
    syncFormFromBirth();

    var go = $('ucrGo');
    if (go) go.addEventListener('click', computeFromForm);
    var y = $('ucrY');
    if (y) y.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); computeFromForm(); }
    });
  }

  /* 지금 기억된 생년월일을 오른쪽 입력칸에 그대로 채웁니다
     — 5초 입력이나 '수정'으로 사주가 바뀌어도 화면이 어긋나지 않게. */
  function syncFormFromBirth() {
    var b = null;
    try { b = JSON.parse(localStorage.getItem(LS_BIRTH) || 'null'); } catch (e) { b = null; }
    if (!b || !b.y) return false;
    if ($('ucrY')) $('ucrY').value = String(b.y);
    if ($('ucrM')) $('ucrM').value = String(b.m || 1);
    if ($('ucrD')) $('ucrD').value = String(b.d || 1);
    if ($('ucrH')) {
      if (b.unk) $('ucrH').value = '';
      else {
        var hv = b.ampm === 'pm' ? (Number(b.hour) % 12) + 12 : (Number(b.hour) % 12);
        var near = HOURS.map(function (x) { return x[0]; }).filter(function (v) { return v !== ''; })
          .map(Number).sort(function (x, y) { return Math.abs(x - hv) - Math.abs(y - hv); })[0];
        $('ucrH').value = String(near);
      }
    }
    setSeg('ucrCal', b.cal === 'lunar' ? 'lunar' : 'solar');
    if (b.gender) setSeg('ucrGender', b.gender);
    return true;
  }

  function say(msg, bad) {
    var el = $('ucrNote');
    if (!el) return;
    el.className = 'ucr-note' + (bad ? ' bad' : '');
    el.textContent = msg;
  }

  function computeFromForm() {
    var y = parseInt(String(($('ucrY') || {}).value || '').replace(/[^0-9]/g, ''), 10);
    var m = parseInt(($('ucrM') || {}).value, 10);
    var d = parseInt(($('ucrD') || {}).value, 10);
    var cal = segVal('ucrCal') || 'solar';
    var gender = segVal('ucrGender') || '여';
    var hv = ($('ucrH') || {}).value;
    var topic = ($('ucrTopic') || {}).value || '';

    if (!(y >= 1900 && y <= 2049)) { say('태어난 해를 1900~2049 사이 숫자로 넣어 주세요. (예: 1992)', true); if ($('ucrY')) $('ucrY').focus(); return; }
    if (!(m >= 1 && m <= 12) || !(d >= 1 && d <= 31)) { say('태어난 달·날을 다시 확인해 주세요.', true); return; }

    var hourUnknown = (hv === '' || hv === undefined || hv === null);
    /* 2026-12-17 — 무료 만세력과 같은 기준: 야자시 + 서울 진태양시(-32분).
       시 선택값은 대표 표준시각으로 옮겨 보정 뒤에도 고른 시지가 유지되게 합니다 */
    var hc = hourUnknown ? null : (typeof window.mysHourPickClock === 'function' ? window.mysHourPickClock(parseInt(hv, 10)) : null);
    var hour = hourUnknown ? 12 : (hc ? hc.h : parseInt(hv, 10));
    var hmi = hourUnknown ? 0 : (hc ? hc.mi : 0);

    var solar = { y: y, m: m, d: d };
    var lunarInfo = null;
    if (cal === 'lunar') {
      var jdn = null;
      try { jdn = lunarToSolarJDN(y, m, d, false); } catch (e) { jdn = null; }
      if (jdn === null || jdn === undefined) { say(y + '년 음력 ' + m + '월 ' + d + '일은 없는 날짜입니다. 윤달·일자를 확인해 주세요.', true); return; }
      try { solar = jdnToParts(jdn); } catch (e) { say('음력을 양력으로 바꾸지 못했습니다. 날짜를 확인해 주세요.', true); return; }
      lunarInfo = { y: y, m: m, d: d, isLeap: false };
    }

    var input = {
      y: solar.y, m: solar.m, d: solar.d,
      h: hour, mi: hmi, hourUnknown: hourUnknown, ziRule: 'ya', dst: false, regionMin: hourUnknown ? 0 : -32
    };
    var result = null;
    try { result = computeSaju(input); } catch (e) { result = null; }
    if (!result) { say('계산하지 못했습니다. 날짜를 다시 확인해 주세요.', true); return; }
    if (!lunarInfo) {
      try { var l = solarToLunar(solar.y, solar.m, solar.d); if (l) lunarInfo = l; } catch (e) {}
    }

    var meta = {
      name: '고객', gender: gender, hourUnknown: hourUnknown, ziRule: 'ya',
      region: hourUnknown ? 0 : -32, regionLabel: hourUnknown ? '' : '서울·경기 (-32분)',
      situation: { job: '', marital: '', topic: topic }
    };
    try { state.last = { input: input, result: result, name: '고객', meta: meta, lunarInfo: lunarInfo }; } catch (e) {}

    /* 사이트 전체 리포트도 같은 값으로 (결과표·A4·리포트가 같은 사주를 봅니다) */
    try { if (typeof renderAll === 'function') renderAll(result, meta, lunarInfo); } catch (e) {}

    /* 이 기기에 생년월일 저장 — 상담실 인사·5초 입력과 같은 값 */
    try {
      localStorage.setItem(LS_BIRTH, JSON.stringify({
        y: y, m: m, d: d, cal: cal === 'lunar' ? 'lunar' : 'solar', gender: gender,
        unk: hourUnknown, ampm: hour >= 12 ? 'pm' : 'am', hour: String((hour % 12) || 12), mi: hmi
      }));
    } catch (e) {}
    try { if (window.M40L && typeof window.M40L.refreshBirth === 'function') window.M40L.refreshBirth(); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent('mys:birth', { detail: { y: y, m: m, d: d } })); } catch (e) {}

    paintKey = '';
    paintLeft();
    showRes(result, meta, lunarInfo, topic);
    say('만세력이 세워졌습니다.');

    /* 음성 상담이 이미 연결돼 있으면, 새 사주로 다시 연결해 같은 8글자로 말하게 합니다 */
    try {
      if (typeof vxIsLive === 'function' && vxIsLive()) {
        try { vxStop(false); } catch (e0) {}
        setTimeout(function () { try { vxStart(); } catch (e1) {} }, 420);
      }
    } catch (e) {}
  }

  function showRes(r, meta, lunarInfo, topic) {
    var box = $('ucrRes');
    if (!box) return;
    var gz = '';
    try {
      if (typeof STEM_H !== 'undefined') {
        /* 년 → 월 → 일 → 시 순서로 (사주를 읽는 순서 그대로) */
        var order = [[0, '년'], [1, '월'], [2, '일'], [3, '시']];
        gz = '<div class="gzf">' + order.map(function (o) {
          var i = o[0];
          var t = (r.stems[i] === null || r.stems[i] === undefined) ? '—' : (STEM_H[r.stems[i]] + BRANCH_H[r.branches[i]]);
          return '<span><i>' + o[1] + '</i>' + t + '</span>';
        }).join('') + '</div>';
      }
    } catch (e) { gz = ''; }
    var a = null;
    try { a = (typeof analyse === 'function') ? analyse(r, meta) : null; } catch (e) { a = null; }
    var lvl = a ? (a.level || (a.strong ? '신강' : '신약')) : '';
    var yong = a ? (EL_NM[a.yong] + ' ' + EL_WORD[a.yong]) : '';
    var sum = [];
    if (lvl) sum.push('일간 <b>' + STEM_H[r.stems[2]] + ' ' + STEM_KO[r.stems[2]] + '</b> · ' + lvl);
    if (yong) sum.push('필요한 기운 <b>' + yong + '</b>');
    if (lunarInfo && (meta.cal !== 'lunar')) {
      /* 양력으로 넣었을 때 음력도 함께 (참고) */
      if (lunarInfo.y) sum.push('음력 <b>' + lunarInfo.y + '.' + lunarInfo.m + '.' + lunarInfo.d + '</b>');
    }
    if (meta.hourUnknown) sum.push('시주 없이 <b>3주</b>로 계산');
    if (topic) sum.push('상담 주제 <b>' + esc(topic) + '</b>');
    box.hidden = false;
    box.innerHTML = '<div class="gz">' + gz + '</div><div class="sum">' + sum.join(' · ') + '</div>';
    var st = $('ucrState'); if (st) { st.textContent = '완료'; st.classList.add('on'); }
    lastRes = { r: r, meta: meta };
  }

  /* ══════════════════════════════════════════════════════════════
     4. 결제 · 예약 · 쿠폰
     ══════════════════════════════════════════════════════════════ */
  function withModal(fn) {
    root.style.zIndex = '90';
    try { fn(); } catch (e) {}
    var t = setInterval(function () {
      var pm = $('payModal'), am = $('authModal');
      var any = (pm && pm.classList.contains('open')) || (am && am.classList.contains('open'));
      if (!any) { clearInterval(t); root.style.zIndex = ''; }
    }, 700);
    setTimeout(function () { clearInterval(t); root.style.zIndex = ''; }, 180000);
  }
  function buy(kind) {
    withModal(function () {
      if (kind === 'pdf') {
        if (typeof memberRequest === 'function') memberRequest('pdf');
        else if (typeof openPay === 'function') openPay('심층 사주 분석 리포트 (A4 PDF)', 19000, 'report');
      } else if (kind === 'call') {
        if (typeof openPay === 'function') openPay('1:1 전화 상담 예약', 20000, 'call');
        else if (typeof openAuth === 'function') openAuth('intro');
      } else {
        if (typeof memberRequest === 'function') memberRequest('ai');
        else if (typeof openPay === 'function') openPay('24시간 AI 채팅 상담 (1회 신청)', 9900, 'chat');
      }
    });
  }
  function initBuy() {
    var box = $('ucRight');
    if (!box) return;
    box.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-ucr-buy]') : null;
      if (b) { buy(b.getAttribute('data-ucr-buy')); }
    });
    var cpGo = $('ucrCpGo');
    if (cpGo) cpGo.addEventListener('click', applyCoupon);
    var cpIn = $('ucrCpIn');
    if (cpIn) cpIn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); applyCoupon(); }
    });
  }
  function cpMsg(text, cls) {
    var el = $('ucrCpMsg');
    if (!el) return;
    el.className = 'ucr-cpmsg' + (cls ? ' ' + cls : '');
    el.textContent = text || '';
  }
  function applyCoupon() {
    var code = String(($('ucrCpIn') || {}).value || '').trim().toUpperCase();
    if (!code) { cpMsg('쿠폰 번호를 넣어 주세요.', 'bad'); return; }
    if (!window.MYS_COUPON || typeof window.MYS_COUPON.apply !== 'function') {
      cpMsg('지금은 쿠폰을 확인할 수 없어요. 잠시 뒤 다시 시도해 주세요.', 'bad');
      return;
    }
    cpMsg('쿠폰을 확인하고 있어요…');
    try {
      Promise.resolve(window.MYS_COUPON.apply(code)).then(function (ok) {
        if (ok) {
          cpMsg('쿠폰이 적용되었습니다 — AI 4,950원 · PDF 9,500원', 'ok');
          paintPrices();
        } else {
          cpMsg('사용할 수 없는 쿠폰이에요. 번호를 확인해 주세요.', 'bad');
        }
      }).catch(function () { cpMsg('지금은 쿠폰을 확인할 수 없어요.', 'bad'); });
    } catch (e) { cpMsg('지금은 쿠폰을 확인할 수 없어요.', 'bad'); }
  }
  function couponOn() {
    try {
      var c = window.MYS_COUPON && window.MYS_COUPON.state ? window.MYS_COUPON.state() : null;
      return !!(c && c.code && !c.used);
    } catch (e) { return false; }
  }
  function paintPrices() {
    var on = couponOn();
    var ai = $('ucrPai'), pdf = $('ucrPpdf');
    if (ai) ai.innerHTML = on ? '<span class="p s">9,900원</span><span class="p">4,950원</span>' : '9,900원';
    if (pdf) pdf.innerHTML = on ? '<span class="p s">19,000원</span><span class="p">9,500원</span>' : '19,000원';
  }

  /* ══════════════════════════════════════════════════════════════
     5. 열림/닫힘 · 영상 재생
     ══════════════════════════════════════════════════════════════ */
  function vidFix() {
    var v = $('ucLeftVid');
    if (!v) return;
    /* 좁은 화면에서는 720p(가벼운 파일)로 바꿔 재생합니다 */
    if (window.innerWidth < 820 && v.getAttribute('data-hd') !== '1') {
      v.setAttribute('data-hd', '1');
      var s = v.querySelector('source');
      if (s) { s.src = 'assets/hanok/myeongun_hanok_motion_preview_720p.mp4'; try { v.load(); } catch (e) {} }
    }
    try {
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  function onOpen() {
    if (opened) return;
    opened = true;
    buildRail();
    paintKey = '';
    try { markRail(window.M40L && window.M40L.counselor ? window.M40L.counselor() : 0, true); } catch (e) {}
    paintLeft();
    vidFix();
    paintPrices();
    try { syncFormFromBirth(); } catch (e) {}
    var st = $('ucrState');
    var L0 = lastState();
    if (L0 && L0.result) {
      if (!lastRes) {
        try { showRes(L0.result, L0.meta || {}, L0.lunarInfo || null, (L0.meta && L0.meta.situation && L0.meta.situation.topic) || ''); } catch (e) {}
      }
      if (st) { st.textContent = '계산됨'; st.classList.add('on'); }
    } else if (st && !lastRes) { st.textContent = '대기'; st.classList.remove('on'); }
  }

  function watchOpen() {
    var check = function () {
      var on = !root.hidden && root.classList.contains('on');
      if (on) onOpen(); else opened = false;
    };
    if ('MutationObserver' in window) {
      new MutationObserver(check).observe(root, { attributes: true, attributeFilter: ['class', 'hidden'] });
    }
    setInterval(check, 600);
  }

  /* ══════════════════════════════════════════════════════════════
     6. 시작
     ══════════════════════════════════════════════════════════════ */
  function boot() {
    buildRail();
    initForm();
    initBuy();
    watchOpen();
    /* 상담실이 열린 상태로 새로고침된 경우도 있어 한 번 확인 */
    if (!root.hidden && root.classList.contains('on')) onOpen();
    /* 사주가 다른 화면(5초 입력·만세력 바)에서 바뀌면 좌측을 따라 갱신 */
    setInterval(function () {
      if (!opened) return;
      try { paintLeft(); } catch (e) {}
      try { markRail(window.M40L && window.M40L.counselor ? window.M40L.counselor() : 0, false); } catch (e) {}
    }, 1200);
    window.addEventListener('resize', function () { if (opened) vidFix(); });
  }

  /* 좌측 만세력 카드가 펼쳐지면 오른쪽 열 안에서 자연스럽게 보이도록 */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

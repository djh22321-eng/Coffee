
/* ══════════════════════════════════════════════════════════════════
   명운사주 — 전용 풀스크린 상담창 (2026-12-11)
   ----------------------------------------------------------------
   · 선생님 선택 → 생년월일 입력 → 이 창이 화면 전체(모바일)/중앙 큰 창(PC)으로 바로 뜹니다.
   · 실제 엔진(#chatBody · .voice-bar · .chat-input)을 그대로 옮겨 와서
     음성(WebRTC)과 문자가 동시에 오갑니다. 가짜 데모가 아닙니다.
   · 마이크 · 소리 · 다른 선생님 · 사주 수정 · 시간 추가(쿠폰) · 결과표를 모두 이 안에서.
   · ✕ 나가기를 누르기 전에는 오류·체험 종료·네트워크 지연에도 닫히지 않습니다.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var root = $('m40l');
  if (!root) return;

  var DATA = window.M40_C || [];
  var LS_BIRTH = 'mys_birth_v1';
  var LS_PASS = 'mys_pass_v1';
  var LS_DEV = 'mys_dev_v1';
  var LS_INFO = 'mys_order_info_v1';
  var LS_HELLO = 'mys_hello_v1';

  /* 살아 움직이는 영상 루프가 있는 선생님 (나머지는 숨 쉬는 사진) */
  var VIDS = { c10: 'v10', c02: 'v02', c03: 'v03', c07: 'v07' };
  /* 말할 때 입이 실제로 움직이는 영상 — 같은 선생님의 대기 영상 위에 겹쳐 보입니다 */
  var VIDS_TALK = { c10: 'v10_talk', c02: 'v02_talk', c03: 'v03_talk', c07: 'v07_talk' };
  var MEDIA_V = '20261211b';   /* 영상 교체 시 캐시를 비우는 표식 */
  var TALK = { until: 0, failed: false, el: null };   /* 말하기 판정 (조용해져도 430ms 는 이어서) */

  /* ── 첫 인사 — 한 문장, 조금 더 여유 있게 (2026-12-12 동호님)
     "조금 더 길었으면 좋겠어." → 인사 + 질문 유도 **한 문장(총 4.5~5.5초, 날씨 조각 포함)**.
     · 10명이 같은 말을 기계적으로 반복하지 않도록 **선생님 말투 + 그날 날씨·시간대·계절**을 한 줄로 섞습니다.
       예) "쌀쌀한 날이네요, 명운 원장님 제자, 서연입니다. 요즘 삶에서 가장 답답하거나 꼭 짚고 싶은 흐름이 있으신가요?"
     · 그 문장은 미리 구워 둔 성우 mp3 두 조각(날씨 + 이름)을 이어 붙여 재생하고,
       재생되는 그 속도에 맞춰 글자가 같이 찍힙니다 — 말과 자막이 동시에, 기다리는 침묵 없이.
     · 2026-12-12 : 성우 음성은 0.85배속(차분하게)으로 다시 구웠습니다. 동호님 목소리(dongho)만 0.96 그대로.
     · 10명 선생님 인사말은 "명운 원장님 제자, ○○입니다."로 시작합니다(상담실장 지윤·도현은 그대로). */
  var GREET_NAME = {
    서연: { k: 'seoyeon', t: '명운 원장님 제자, 서연입니다. 요즘 삶에서 가장 답답하거나 꼭 짚고 싶은 흐름이 있으신가요?' },
    하윤: { k: 'hayun', t: '명운 원장님 제자, 하윤입니다. 지금 마음속에 두고 계신 분이나 인연에 대해 가장 궁금한 게 무엇인가요?' },
    지안: { k: 'jian', t: '명운 원장님 제자, 지안입니다. 일이나 자리 변화 때문에 지금 결정하셔야 할 문제가 있으신가요?' },
    도경: { k: 'dogyeong', t: '명운 원장님 제자, 도경입니다. 지나온 흐름과 앞으로의 선택 중 어떤 부분부터 함께 볼까요?' },
    유진: { k: 'yujin', t: '명운 원장님 제자, 유진입니다. 자녀분이나 가족 일 중에서 요즘 제일 마음 쓰이시는 게 무엇인가요?' },
    세라: { k: 'sera', t: '명운 원장님 제자, 세라입니다. 요즘 몸 컨디션이나 유독 신경 쓰이시는 부분이 있으신가요?' },
    문호: { k: 'munho', t: '명운 원장님 제자, 문호입니다. 지금 하시는 사업이나 자금 흐름에서 가장 급한 고민이 무엇인가요?' },
    태오: { k: 'taeo', t: '명운 원장님 제자, 태오입니다. 앞두고 계신 계약이나 꼭 매듭지어야 할 일이 있으신가요?' },
    진우: { k: 'jinwoo', t: '명운 원장님 제자, 진우입니다. 준비하고 계신 시험이나 합격을 앞둔 일정이 언제인가요?' },
    재훈: { k: 'jaehun', t: '명운 원장님 제자, 재훈입니다. 이사나 매매를 생각 중인 시기와 방향부터 말씀해 주시겠어요?' },
    지윤: { k: 'jiyun', t: '지윤입니다. 궁금하신 것부터 차분히 말씀해 주세요.' },
    도현: { k: 'dohyeon', t: '도현입니다. 마음에 걸리는 일부터 천천히 짚어 드릴게요.' }
  };
  /* 날씨 조각(t-*)을 선생님 목소리로 구워 둔 10명 — 이 이름들만 t- 파일을 씁니다 */
  var GREET_T_KEYS = { seoyeon:1, hayun:1, jian:1, yujin:1, sera:1, dogyeong:1, jaehun:1, munho:1, taeo:1, jinwoo:1 };
  var GREET_FLAVOR = {
    morning: '좋은 아침이네요,', day: '포근한 낮이네요,', evening: '잔잔한 저녁이네요,', night: '고요한 밤이네요,',
    cold: '쌀쌀한 날이네요,', rain: '비 내리는 날이네요,', snow: '눈 오는 날이네요,', cloud: '흐린 하늘이네요,',
    hot: '무더운 날이네요,', clear: '맑은 하늘이네요,', spring: '따뜻한 봄날이네요,', autumn: '선선한 가을이네요,'
  };
  /* 그날의 날씨·시간대·계절 — 위 mp3 조각 중 하나를 고릅니다 */
  function greetFlavorKey() {
    var w = null, hh = 12, mo = 12;
    try { w = wxToday(); } catch (e) { w = null; }
    try { var d0 = new Date(); hh = d0.getHours(); mo = d0.getMonth() + 1; } catch (e) {}
    if (w) {
      var L = String(w.label || '');
      if (/눈/.test(L)) return 'snow';
      if (/비|이슬비|소나기|뇌우/.test(L)) return 'rain';
      if (/안개|흐림/.test(L)) return 'cloud';
      if (w.temp >= 27) return 'hot';
      if (w.temp <= 4) return 'cold';
      if (hh < 11) return 'morning';
      if (hh < 17) return 'day';
      if (hh < 21) return 'evening';
      return 'night';
    }
    if (mo >= 3 && mo <= 5) return 'spring';
    if (mo >= 6 && mo <= 8) return 'hot';
    if (mo >= 9 && mo <= 11) return 'autumn';
    return 'cold';
  }
  /* 인사말 + 그 말을 그대로 담은 성우 조각들 */
  function greetParts(c) {
    var nm = (c && c.n) ? String(c.n) : '';
    var g = (c && c.g === '남') ? 'm' : 'f';
    var fk = greetFlavorKey();
    var ft = GREET_FLAVOR[fk] || '';
    var N = GREET_NAME[nm] || null;
    var parts = [];
    /* ?v= : 2026-12-13 선생님별 성우로 다시 구운 파일 — 브라우저·CDN의 예전 mp3 캐시를 건너뛰게
       · 날씨 조각도 그 선생님 목소리(t-<key>-<날씨>.mp3)로 구워 두어, 인사 첫 소리부터 같은 사람이 말합니다.
       · 상담실장(지윤·도현)처럼 t- 파일이 없는 이름은 예전 성별 조각(f-*)으로 갑니다. */
    var tf = (N && GREET_T_KEYS[N.k])
      ? ('assets/greet/t-' + N.k + '-' + fk + '.mp3?v=20261213e')
      : ('assets/greet/f-' + fk + '-' + g + '.mp3?v=20261212d');
    if (ft) parts.push({ url: tf, text: ft });
    if (N) parts.push({ url: 'assets/greet/n-' + N.k + '.mp3?v=20261213e', text: N.t });
    var text = parts.map(function (p) { return p.text; }).join(' ').trim();
    if (!text) text = '안녕하세요, 어떤 게 궁금하십니까?';
    return { text: text, parts: parts };
  }
  try {
    window.M40LGreetParts = function () {
      var c = (typeof M !== 'undefined' && M && M.i >= 0 && DATA[M.i]) ? DATA[M.i] : null;
      return greetParts(c);
    };
    /* 상담실장(요술 램프)도 같은 날씨 조각을 쓸 수 있게 열어 둡니다 */
    window.M40LGreetFlavor = function (g) {
      var fk = greetFlavorKey();
      var t = GREET_FLAVOR[fk] || '';
      return t ? { key: fk, gender: (g === 'male' ? 'm' : 'f'), text: t,
                   url: 'assets/greet/f-' + fk + '-' + (g === 'male' ? 'm' : 'f') + '.mp3?v=20261212d' } : null;
    };
  } catch (e) {}
  var GREET = [];   /* 예전 긴 인사 묶음은 2026-12-12 에 위 짧은 인사로 대체했습니다 */

  function helloIdx() {
    try { var v = parseInt(localStorage.getItem(LS_HELLO) || '0', 10); return isFinite(v) ? Math.abs(v) : 0; }
    catch (e) { return 0; }
  }

  /* ── 오늘 날씨 ──
     화면 위쪽 날씨 알약(🌤️ 서울 4°)이 이미 받아 둔 값을 그대로 읽습니다.
     새로 부르지 않고, 위젯이 30분 캐시해 둔 실제 기온·날씨 코드만 씁니다.
     아직 로딩 전이거나 실패했으면 null — 인사에서 날씨 문장을 건너뜁니다. */
  var WX_KEY = 'mys_wx_cache_v2:';
  var WX_ONCE = null;
  /* 지역 키 → 화면에 보이는 이름 (상단 날씨 지역과 같을 때만 '그 사람의 지역'으로 봅니다) */
  var WX_NAMES = {
    seoul: '서울', gyeonggi: '경기', incheon: '인천', gangwon: '강원', daejeon: '대전', sejong: '세종',
    chungbuk: '충북', chungnam: '충남', daegu: '대구', gyeongbuk: '경북', busan: '부산', ulsan: '울산',
    gyeongnam: '경남', gwangju: '광주', jeonbuk: '전북', jeonnam: '전남', jeju: '제주'
  };
  function wxLabel(code) {
    code = Number(code) || 0;
    if (code === 0) return '맑음';
    if (code <= 2) return '구름조금';
    if (code === 3) return '흐림';
    if (code === 45 || code === 48) return '안개';
    if (code >= 51 && code <= 57) return '이슬비';
    if (code >= 61 && code <= 67) return '비';
    if (code >= 71 && code <= 77) return '눈';
    if (code >= 80 && code <= 82) return '소나기';
    if (code >= 85 && code <= 86) return '눈';
    if (code >= 95) return '뇌우';
    return '맑음';
  }
  function wxToday() {
    if (WX_ONCE) return WX_ONCE;
    var n = '', k = '';
    try {
      if (typeof WX_CUR !== 'undefined' && WX_CUR && WX_CUR.n) { n = WX_CUR.n; k = WX_CUR.k; }
    } catch (e) {}
    var t = null, code = null, lbl = '';
    var pill = $('btWx');
    if (pill) {
      var tit = pill.getAttribute('title') || '';
      var m = tit.match(/(\S+)\s*현재\s*([가-힣]+)\s*(-?\d+)/);
      if (m) {
        if (!n) n = m[1];
        if (!lbl) lbl = m[2];
        if (isFinite(Number(m[3]))) t = Number(m[3]);
      }
    }
    if (!k && n) {
      for (var kk in WX_NAMES) { if (WX_NAMES[kk] === n) { k = kk; break; } }
    }
    try {
      if (k) {
        var o = JSON.parse(sessionStorage.getItem(WX_KEY + k) || 'null');
        if (o && typeof o.temp === 'number') { t = o.temp; code = Number(o.code || 0); }
      }
    } catch (e) {}
    if (!n || t == null || !isFinite(t)) return null;
    if (!lbl) lbl = (code != null) ? wxLabel(code) : '';
    if (!lbl) return null;
    /* 이 지역이 '그 사람의 지역'이라고 확인된 경우만 이름을 말합니다.
       · 직접 지역을 골랐거나(localStorage 저장) · 위치 허용으로 잡힌 경우
       · 아무것도 고르지 않은 기본값(서울)은 그 사람의 지역이 아닙니다. */
    var conf = false;
    try {
      var sv = JSON.parse(localStorage.getItem('mys_wx_region_v2') || 'null');
      conf = !!(sv && sv.k && ((k && sv.k === k) || WX_NAMES[sv.k] === n));
    } catch (e) { conf = false; }
    WX_ONCE = { region: n, temp: Math.round(t), code: code, label: lbl, conf: conf };
    return WX_ONCE;
  }
  function wxFeel(w) {
    if (!w) return '';
    if (w.temp <= 0) return '매우 추움';
    if (w.temp <= 4) return '쌀쌀함';
    if (w.temp <= 9) return '서늘함';
    if (w.temp <= 16) return '선선함';
    if (w.temp <= 23) return '포근함';
    if (w.temp <= 27) return '따뜻함';
    return '더움';
  }
  function wxFeelWord(t) {
    if (t <= 4) return '꽤 쌀쌀한';
    if (t <= 9) return '서늘한';
    if (t <= 16) return '선선한';
    if (t <= 23) return '포근한';
    if (t <= 27) return '따뜻한';
    return '꽤 더운';
  }
  /* 인사 앞에 붙는 딱 한 문장 — 날씨로 시작해 안부로 이어집니다.
     지역이 확인되지 않았으면 지역명도 기온 숫자도 말하지 않습니다("서울"이라고 단정 금지). */
  function wxClause(w) {
    if (!w) return '';
    var R = w.region, t = w.temp, L = w.label || '', feel = wxFeelWord(t);
    if (w.conf) {
      if (/눈/.test(L)) return '오늘 ' + R + '엔 눈이 내린다니 오시는 길 미끄럽지 않게 조심하시고요,';
      if (/비|이슬비|소나기|뇌우/.test(L)) return '오늘 ' + R + '엔 ' + L + ' 소식이 있어 마음이 조금 가라앉으실 텐데, 우산은 챙기셨는지요,';
      if (/안개/.test(L)) return '오늘 ' + R + '은 ' + t + '도에 안개가 짙다니 오시는 길 조심하시고요,';
      if (t >= 27) return '오늘 ' + R + '은 ' + t + '도까지 올라 꽤 더운데, 더위 먹지 않게 조심하시고요,';
      if (t <= 4) return '오늘 ' + R + '은 ' + t + '도라 꽤 쌀쌀한데, 감기 조심하시고요,';
      if (L === '흐림') return '오늘 ' + R + '은 ' + t + '도에 하늘이 흐린데,';
      return '오늘 ' + R + '은 ' + t + '도로 ' + L + '이라 참 좋은데,';
    }
    if (/눈/.test(L)) return '오늘 눈이 내리는 곳이 많다니 오시는 길 미끄럽지 않게 조심하시고요,';
    if (/비|이슬비|소나기|뇌우/.test(L)) return '오늘 비 소식이 있는 곳이 많은데, 마음은 좀 어떠신지요,';
    if (/안개/.test(L)) return '오늘 안개가 짙은 곳이 많다니 오시는 길 조심하시고요,';
    if (t >= 27) return '오늘 바깥이 ' + feel + '데, 더위 먹지 않게 조심하시고요,';
    if (t <= 4) return '오늘 바깥 날씨가 ' + feel + '데, 따뜻하게 입으셨나요,';
    if (L === '흐림') return '오늘 하늘이 흐린 곳이 많은데, 마음은 좀 어떠신지요,';
    return '오늘 바깥 날씨가 ' + feel + '데,';
  }
  function greetText(c) { return greetParts(c).text; }
  /* 서버(지시문)에도 같은 날씨를 넘깁니다 — 지역이 확인된 경우에만 지역명을 씁니다 */
  window.M40LWeather = function () {
    var w = wxToday();
    if (!w) return null;
    return {
      region: w.conf ? w.region : '', locationConfirmed: !!w.conf,
      temp: w.temp, code: w.code, label: w.label, feel: wxFeel(w)
    };
  };

  /* 쿠폰 묶음 — 5분 1장이 기준, 많이 담을수록 장당 싸집니다. */
  var PLANS = {
    pass1: { n: 1, min: 5, won: 4600, label: '쿠폰 1장 (5분)' },
    pass3: { n: 3, min: 15, won: 12000, label: '쿠폰 3장 (15분)' },
    pass5: { n: 5, min: 25, won: 19000, label: '쿠폰 5장 (25분)' }
  };

  var M = {
    open: false, i: -1, mic: true, snd: true, opening: false,
    t0: 0, tick: null, left: 0, tickets: 0, granted: [],
    poll: null, order: null, scrollY: 0, moved: [], picked: '', waitT: null,
    greeted: false, helloText: '', helloBub: null, helloAdopted: false, helloAt: 0, helloMute: false
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function ls(key, dflt) {
    try { var v = JSON.parse(localStorage.getItem(key) || 'null'); return v == null ? dflt : v; }
    catch (e) { return dflt; }
  }
  function lsSet(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }

  /* ── 남은 상담 시간 · 쿠폰 장수 ── */
  function passRead() {
    var o = ls(LS_PASS, {}) || {};
    return { left: Math.max(0, Number(o.left) || 0), tickets: Math.max(0, Number(o.tickets) || 0),
             granted: Array.isArray(o.granted) ? o.granted : [] };
  }
  function passSave(p) {
    M.left = Math.max(0, Math.round(p.left || 0));
    M.tickets = Math.max(0, Math.round(p.tickets || 0));
    if (Array.isArray(p.granted)) M.granted = p.granted;
    lsSet(LS_PASS, { left: M.left, tickets: M.tickets, granted: M.granted, at: Date.now() });
    paintTkNow();
  }
  function grantTickets(n, min, why, id) {
    if (id) {
      if (M.granted.indexOf(id) >= 0) return false;
      M.granted.push(id);
    }
    passSave({ left: M.left + (min || 0) * 60, tickets: M.tickets + (n || 0),
               granted: M.granted.slice(-40) });
    return true;
  }

  /* ── 내 사주 1줄 ── */
  function birth() { return ls(LS_BIRTH, null); }
  function birthText() {
    var b = birth();
    if (!b || !b.y) return '';
    return b.y + '년 ' + b.m + '월 ' + b.d + '일 (' + (b.cal === 'lunar' ? '음력' : '양력') + ') · ' + b.gender +
      (b.unk ? ' · 시간 모름' : ' · ' + (b.ampm === 'pm' ? '오후 ' : '오전 ') + b.hour + '시');
  }
  /* 화면 한 줄용 — 좁은 폭에서도 잘리지 않게 짧게 */
  function birthShort() {
    var b = birth();
    if (!b || !b.y) return '';
    return b.y + '.' + b.m + '.' + b.d + (b.cal === 'lunar' ? '(음)' : '(양)') + ' · ' + b.gender +
      (b.unk ? ' · 시간 모름' : ' · ' + (b.ampm === 'pm' ? '오후 ' : '오전 ') + b.hour + '시');
  }
  function paintBirth() {
    var t = birthShort() || birthText();
    var el = $('m40lBirthTx');
    if (el) el.textContent = t || '생년월일을 아직 넣지 않았어요';
  }

  /* ── 첫 인사 — 안부 + 궁금한 것을 묻는 멘트, 회차마다 다르게, 차분히 ── */
  function paintHello(c, force) {
    if (!force && M.greeted) return;
    var body = $('chatBody');
    if (!body) return;
    if (!force && body.children.length) return;      /* 이미 대화가 오갔으면 다시 인사하지 않음 */
    M.greeted = true;
    var G = greetParts(c);
    var text = G.text;
    M.helloText = text;
    M.helloAt = Date.now();
    try { localStorage.setItem(LS_HELLO, String(helloIdx() + 1)); } catch (e) {}
    if (typeof addMsg !== 'function') return;
    var who = (c && c.n) ? c.n : '';
    addMsg('ai', '<p class="vx-lead"><span class="hello-tx"></span><span class="hello-caret" aria-hidden="true">▍</span></p>' +
      (who ? '<p class="vx-more">' + esc(who) + ' 선생님 · ' + esc(c.sp || '') + '</p>' : ''));
    var rows = body.querySelectorAll('.row.ai');
    var bub = rows.length ? rows[rows.length - 1].querySelector('.bubble.ai') : null;
    if (!bub) return;
    bub.classList.add('hello');
    M.helloBub = bub;
    var tx = bub.querySelector('.hello-tx');
    var caret = bub.querySelector('.hello-caret');
    if (!tx) return;
    helloRun(G, tx, caret);
  }

  /* ── 인사 — 소리와 글자를 같은 순간에 (2026-12-12 동호님) ──
     · 미리 구운 성우 mp3 가 재생되는 바로 그 속도로 글자가 찍힙니다.
     · 소리를 낼 수 없으면(음소거·기기 제한·파일 실패) 글자만 바로 찍어 막히지 않게 합니다. */
  function helloRun(G, tx, caret) {
    var text = String(G.text || '');
    var body = $('chatBody');
    var started = false, fallback = false, wd = null, micT = null;
    if (M.helloTimer) { try { clearInterval(M.helloTimer); } catch (e) {} M.helloTimer = null; }
    function micOn() {
      if (!M.helloMute) return;
      M.helloMute = false;
      if (micT) { clearTimeout(micT); micT = null; }
      try { applyMic(); } catch (e) {}
    }
    function micOff() {
      /* 마이크가 열려 있을 때만 — 성우 목소리를 손님 말로 잘못 알아듣지 않게 */
      if (M.helloMute) return;
      try { if (!VRT.mic && !VRT.wsMic) return; } catch (e) { return; }
      M.helloMute = true;
      try { applyMic(); } catch (e) {}
      if (micT) clearTimeout(micT);
      micT = setTimeout(micOn, 9000);      /* 무슨 일이 있어도 9초 뒤에는 다시 엽니다 */
    }
    function paintNow(s) {
      if (!document.body.contains(tx)) return false;
      if (tx.textContent !== s) tx.textContent = s;
      if (body) body.scrollTop = body.scrollHeight;
      VM.typeAt = vmNow(); VM.typeN++;
      return true;
    }
    function typeOnly() {
      if (fallback) return;
      fallback = true;
      if (wd) { clearTimeout(wd); wd = null; }
      micOn();
      try { if (window.ELTTS && ELTTS.stop) ELTTS.stop(); } catch (e) {}
      var n = 0;
      M.helloTimer = setInterval(function () {
        if (!document.body.contains(tx)) { clearInterval(M.helloTimer); M.helloTimer = null; return; }
        n += 1;
        paintNow(text.slice(0, n));
        if (n >= text.length) {
          clearInterval(M.helloTimer); M.helloTimer = null;
          if (caret) caret.style.display = 'none';
        }
      }, 42);
    }
    var can = false;
    try { can = !!(M.snd && window.ELTTS && typeof ELTTS.speakGreet === 'function' && G.parts && G.parts.length); } catch (e) { can = false; }
    if (!can) { typeOnly(); return; }
    /* 소리가 나기까지 1.8초를 넘기면(기기 막힘·파일 없음) 글자로 먼저 안내합니다 */
    wd = setTimeout(function () { if (!started) typeOnly(); }, 1800);
    try {
      ELTTS.speakGreet(G.parts, function (shown) {
        started = true;
        if (wd) { clearTimeout(wd); wd = null; }
        if (fallback) return;
        micOff();
        paintNow(shown);
      }, function () {
        started = true;
        if (wd) { clearTimeout(wd); wd = null; }
        micOn();
        if (caret) caret.style.display = 'none';
      }).then(function (ok) {
        if (wd) { clearTimeout(wd); wd = null; }
        micOn();
        if (!ok && !started) typeOnly();
      }).catch(function () { micOn(); if (!started) typeOnly(); });
    } catch (e) { typeOnly(); }
  }
  window.M40LGreetText = function () {
    var c = (M.i >= 0 && DATA[M.i]) ? DATA[M.i] : null;
    return M.helloText || greetText(c);
  };

  /* ── 인사 음성 미리 받기 (2026-12-12) ──
     카드에 손이 닿는 순간(또는 목록이 화면에 들어오는 순간) 인사 mp3 를 미리 받아 둡니다.
     상담실이 열리면 받는 시간 없이 바로 인사가 시작됩니다. 한 번 받은 조각은 다시 받지 않습니다. */
  (function () {
    var grid = document.getElementById('m40Grid');
    function pre(i) {
      try {
        if (!(i >= 0 && i < DATA.length)) return;
        if (!window.ELTTS || !ELTTS.prefetchGreet) return;
        var g = greetParts(DATA[i]);
        if (g && g.parts) ELTTS.prefetchGreet(g.parts);
      } catch (e) {}
    }
    window.M40LPreGreet = pre;
    if (!grid) return;
    ['pointerenter', 'pointerdown', 'touchstart', 'focusin'].forEach(function (ev) {
      grid.addEventListener(ev, function (e) {
        var card = e.target && e.target.closest ? e.target.closest('.m40-card') : null;
        if (card) pre(Number(card.getAttribute('data-i')));
      }, { passive: true });
    });
    try {
      if (window.IntersectionObserver) {
        var seen = {};
        var io = new IntersectionObserver(function (rows) {
          rows.forEach(function (r) {
            if (!r.isIntersecting) return;
            var i = Number(r.target.getAttribute('data-i'));
            if (!isFinite(i) || seen[i] || i > 3) return;   /* 먼저 보이는 네 분만 가볍게 */
            seen[i] = 1;
            pre(i);
          });
        }, { rootMargin: '120px' });
        Array.prototype.forEach.call(grid.children, function (c) { io.observe(c); });
      }
    } catch (e) {}
  })();

  function fmt(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  /* ── 실제 엔진 DOM 옮기기 (음성·문자 연결을 그대로 씁니다) ── */
  function moveIn() {
    if (M.moved.length) return;
    var pairs = [
      [$('chatBody'), $('m40lMid')],
      [document.querySelector('#chatCard .voice-bar'), $('m40lVoice')],
      [document.querySelector('#chatCard .chat-input'), $('m40lInbar')]
    ];
    pairs.forEach(function (p) {
      var el = p[0], slot = p[1];
      if (!el || !slot) return;
      M.moved.push({ el: el, parent: el.parentNode, next: el.nextSibling });
      slot.appendChild(el);
    });
  }
  function moveOut() {
    for (var i = M.moved.length - 1; i >= 0; i--) {
      var m = M.moved[i];
      try {
        if (m.next && m.next.parentNode === m.parent) m.parent.insertBefore(m.el, m.next);
        else m.parent.appendChild(m.el);
      } catch (e) {}
    }
    M.moved = [];
  }

  /* ── 상태 배지: 살아 움직이는 문장 ── */
  var ST = {
    conn:   ['conn', '사주를 읽고 있어요'],
    listen: ['', '편하게 말씀하세요'],
    speak:  ['speak', '선생님이 말씀 중이에요'],
    ended:  ['ended', '상담이 잠시 멈췄어요'],
    off:    ['ended', '다시 말을 걸어 주세요']
  };
  function paintStatus(kind, msg) {
    var s = ST[kind] || ST.off;
    var box = $('m40lSt'), tx = $('m40lStTx'), av = $('m40lAvw');
    if (box) {
      box.className = 'm40l-st ' + s[0];
      if (tx) tx.textContent = (!M.mic && kind === 'listen') ? '마이크를 껐어요 · 글로 물어보세요' : s[1];
    }
    if (av) av.className = 'm40l-avw' + (kind === 'speak' ? ' speak' : kind === 'conn' ? ' conn' : '');
    root.classList.remove('speak', 'conn', 'ended');
    if (kind === 'speak') root.classList.add('speak');
    if (kind === 'conn') root.classList.add('conn');
    if (kind === 'ended') root.classList.add('ended');
    var wait = $('m40lWait');
    if (wait) wait.classList.toggle('on', !!M.open && kind === 'conn');
  }

  /* ── 선생님 ── */
  function setCounselor(i) {
    var c = (i >= 0 && DATA[i]) ? DATA[i] : null;
    var nm = $('m40lNm');
    if (c) {
      if (nm) nm.textContent = c.n + ' 선생님';
      root.style.setProperty('--m40av', 'url("assets/counselors/' + c.img + '.jpg")');
    } else {
      if (nm) nm.textContent = '명운사주 선생님';
      root.style.setProperty('--m40av', 'url("assets/logo_sharp.png")');
    }
    setMedia(c);
    paintQuick(c);
    paintPick(i);
    var ci = $('chatInput');
    if (ci) ci.placeholder = c ? c.n + ' 선생님께 글로 물어보기' : '궁금한 것을 글로 적어 주세요';
  }

  /* ── 스테이지: 영상 루프가 있으면 영상, 없으면 숨 쉬는 사진 ── */
  function playQuiet(v) {
    if (!v) return;
    try { var p = v.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }
  function setMedia(c) {
    var img = $('m40lImg'), vid = $('m40lVid'), tv = $('m40lVidTalk'), scr = $('m40lScreen');
    var key = c ? c.img : '';
    var useVid = !!(key && VIDS[key]);
    var useTalk = !!(key && VIDS_TALK[key]);
    if (img) {
      img.src = useVid ? ('assets/counselors/p/' + key + '_169.jpg') : (key ? 'assets/counselors/' + key + '.jpg' : 'assets/logo_sharp.png');
      img.alt = c ? c.n + ' 선생님' : '명운사주';
    }
    /* 선생님을 바뀌면 말하기 상태를 처음으로 */
    root.classList.remove('talk');
    TALK.until = 0; TALK.failed = false;
    if (vid) {
      if (useVid) {
        if (vid.getAttribute('data-for') !== key) {
          vid.setAttribute('data-for', key);
          vid.src = 'assets/counselors/' + VIDS[key] + '.mp4?v=' + MEDIA_V;
          try { vid.load(); } catch (e) {}
        }
        vid.hidden = false;
        if (scr) scr.classList.add('has-vid');
        try {
          var p = vid.play();
          if (p && p.catch) p.catch(function () { vidFail(); });
        } catch (e) { vidFail(); }
      } else {
        vid.hidden = true;
        vid.removeAttribute('src');
        try { vid.load(); } catch (e) {}
        if (scr) scr.classList.remove('has-vid');
      }
    }
    /* 말하는 영상 — 조용히 미리 재생해 두었다가 말할 때만 0.4초 크로스페이드로 겹칩니다 */
    if (tv) {
      if (!useTalk) {
        tv.hidden = true;
        tv.removeAttribute('src');
        try { tv.load(); } catch (e) {}
      } else {
        if (tv.getAttribute('data-for') !== key) {
          tv.setAttribute('data-for', key);
          tv.src = 'assets/counselors/' + VIDS_TALK[key] + '.mp4?v=' + MEDIA_V;
          try { tv.load(); } catch (e) {}
        }
        tv.hidden = false;
        playQuiet(tv);
      }
    }
    TALK.el = tv || null;
  }
  /* 말하기 상태 그리기 — 이미 말하는 중이면 그대로, 새로 시작할 때만 다시 재생 */
  function paintTalk(on, now) {
    var tv = TALK.el || $('m40lVidTalk');
    if (!tv || TALK.failed || tv.hidden) { root.classList.remove('talk'); return; }
    if (on && tv.readyState < 2) { root.classList.remove('talk'); return; }   /* 아직 첫 장면이 준비되지 않았으면 그대로 대기 */
    if (on && tv.paused) playQuiet(tv);
    if (root.classList.contains('talk') !== !!on) root.classList.toggle('talk', !!on);
  }
  function vidFail() {
    var vid = $('m40lVid'), scr = $('m40lScreen');
    if (vid) vid.hidden = true;
    if (scr) scr.classList.remove('has-vid');
    root.classList.remove('talk');
  }
  function paintQuick(c) {
    var box = $('m40lQuick');
    if (!box) return;
    var qs = (c && c.qs && c.qs.length) ? c.qs : ['제 사주 전체가 궁금해요', '올해 운이 어떤가요?', '지금 조심할 점은요?'];
    var tp = (c && c.tp) ? c.tp : ['all', 'year', 'care'];
    box.innerHTML = qs.slice(0, 3).map(function (t, i) {
      return '<button type="button" data-t="' + esc(tp[i] || 'all') + '">' + esc(t) + '</button>';
    }).join('');
  }
  function paintPick(cur) {
    var box = $('m40lPickGrid');
    if (!box) return;
    box.innerHTML = DATA.map(function (c, i) {
      return '<button type="button" class="pk' + (i === cur ? ' on' : '') + '" data-i="' + i + '">' +
        '<img src="assets/counselors/' + c.img + '.jpg" alt="" loading="lazy" />' +
        '<span class="t"><b>' + esc(c.n) + ' <small>' + c.g + '·' + c.age + '</small></b>' +
        '<span>' + esc(c.sp) + '</span></span></button>';
    }).join('');
  }

  /* ── 열기 / 닫기 ── */
  function open(i, quiet, fresh) {
    try { if (window.mysLiftOverlays) window.mysLiftOverlays(); } catch (e0) {}
    if (i != null && i >= 0 && DATA[i]) M.i = i;
    if (fresh) {
      var cb0 = $('chatBody');
      if (cb0) cb0.innerHTML = '';
      M.greeted = false; M.helloText = ''; M.helloBub = null; M.helloAdopted = false;
    }
    if (!M.open) {
      M.scrollY = window.pageYOffset || 0;
      M.t0 = Date.now();
      var p = passRead(); M.left = p.left; M.tickets = p.tickets; M.granted = p.granted;
      /* 2026-12-11 : 모바일 뒤로가기 버튼을 상담창 닫기로 쓰기 위해 이력 한 칸을 둡니다. */
      try { if (!(history.state && history.state.m40l)) history.pushState({ m40l: 1 }, ''); } catch (e) {}
    }
    M.open = true;
    root.hidden = false;
    root.classList.add('on');
    document.documentElement.classList.add('m40l-on');
    document.body.style.overflow = 'hidden';
    moveIn();
    setCounselor(M.i);
    paintBirth();
    try { if (typeof mysSpeedPaint === 'function') mysSpeedPaint(); } catch (e) {}
    paintMic(); paintSnd(); paintTkNow();
    startTick();
    vmStart();
    if (!quiet) paintStatus('conn');
    paintHello(DATA[M.i]);
    clearTimeout(M.waitT);
    M.waitT = setTimeout(function () { var w = $('m40lWait'); if (w && !(typeof VRT !== 'undefined' && VRT.on)) w.classList.remove('on'); }, 15000);
    var body = $('chatBody');
    if (body) body.scrollTop = body.scrollHeight;
  }

  function close(goHome) {
    if (!M.open) { if (goHome) goHomeScroll(); return; }
    /* 2026-12-11 : 닫을 때는 마이크·스피커·음성 연결을 확실하게 끊습니다. (이탈을 막는 가드는 없습니다) */
    try { vmStop(); } catch (e) {}
    try { if (typeof vxStop === 'function') vxStop(false); } catch (e) {}
    try { if (typeof vrtStop === 'function') vrtStop(); } catch (e) {}
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    try { if (typeof VRT !== 'undefined' && VRT.audio) VRT.audio.pause(); } catch (e) {}
    closeSheets();
    stopTick();
    clearInterval(M.poll); M.poll = null;
    M.open = false;
    M.mic = true; M.snd = true;
    M.greeted = false; M.helloText = ''; M.helloBub = null; M.helloAdopted = false; M.helloAt = 0; M.helloMute = false;
    try { CAP.on = false; CAP.el = null; clearInterval(CAP.iv); clearTimeout(CAP.wd); } catch (e0) {}
    if (M.helloTimer) { try { clearInterval(M.helloTimer); } catch (e) {} M.helloTimer = null; }
    root.classList.remove('on', 'speak', 'conn', 'ended');
    root.hidden = true;
    root.style.zIndex = '';
    document.documentElement.classList.remove('m40l-on');
    document.body.style.overflow = '';
    moveOut();
    try { if (typeof vxStatus === 'function') vxStatus('off'); } catch (e) {}
    if (goHome) { goHomeScroll(); } else { try { window.scrollTo(0, M.scrollY || 0); } catch (e) {} }
  }
  /* 홈(10인 선생님 목록)으로 — 닫은 뒤 그 자리로 부드럽게 데려다 줍니다 */
  function goHomeScroll() {
    setTimeout(function () {
      try {
        var el = document.getElementById('m40') || document.getElementById('core3');
        if (!el) return;
        var top = el.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - 96;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        el.classList.remove('c3-flash'); void el.offsetWidth; el.classList.add('c3-flash');
        setTimeout(function () { el.classList.remove('c3-flash'); }, 2300);
      } catch (e) {}
    }, 90);
  }
  window.M40L = {
    open: open, close: close,
    isOpen: function () { return M.open; },
    counselor: function () { return M.i; },
    /* 2026-12-13 3단 통합 창 — 위 전환 바에서 선생님을 바꾸고, 만세력 줄을 새로 그립니다 */
    switchTo: function (i) { switchTo(i); },
    refreshBirth: function () { try { paintBirth(); } catch (e) {} }
  };
  window.M40LGreeted = function () { return !!M.greeted; };

  /* ── 타이머 · 남은 시간 ── */
  function startTick() {
    stopTick();
    M.tick = setInterval(function () {
      var tm = $('m40lTm');
      if (tm) tm.textContent = fmt((Date.now() - M.t0) / 1000);
      var live = false;
      try { live = !!(typeof VRT !== 'undefined' && VRT.on); } catch (e) {}
      if (live && M.left > 0) {
        M.left = Math.max(0, M.left - 1);
        if (M.left % 15 === 0) passSave({ left: M.left, tickets: M.tickets, granted: M.granted });
        if (M.left === 0) {
          passSave({ left: 0, tickets: M.tickets, granted: M.granted });
          timeUp();
        }
      }
    }, 1000);
  }
  function stopTick() { if (M.tick) { clearInterval(M.tick); M.tick = null; } }

  function timeUp() {
    try { if (typeof vxStop === 'function') vxStop(false); } catch (e) {}
    if (typeof addMsg === 'function') {
      addMsg('ai', '<p class="vx-lead">준비해 두신 상담 시간을 다 쓰셨어요. 창은 그대로 열어 둘게요.</p>' +
        '<p class="vx-more">아래 <b>⏱️ 시간 추가 · 쿠폰</b>에서 5분 쿠폰을 더하시면 바로 이어서 이야기하실 수 있어요.</p>');
    }
    openTime('timeup');
  }

  /* ── 마이크 · 소리 ── */
  function paintMic() {
    var b = $('m40lMic');
    if (!b) return;
    b.classList.toggle('on', M.mic);
    b.classList.toggle('off', !M.mic);
    b.setAttribute('aria-pressed', M.mic ? 'true' : 'false');
    var t = b.querySelector('b');
    if (t) t.textContent = M.mic ? '마이크 켜짐' : '마이크 꺼짐';
    var e = b.querySelector('.e');
    if (e) e.textContent = M.mic ? '🎙️' : '🔇';
  }
  function applyMic() {
    /* 인사 소리가 나는 동안에는 마이크를 잠시 닫습니다 — 성우 목소리를 손님 말로 잘못 듣고
       인사를 끊는 일을 막습니다. 인사가 끝나면 바로 다시 열립니다. (2026-12-12) */
    var on = !!M.mic && !M.helloMute;
    try { if (VRT.mic) VRT.mic.getAudioTracks().forEach(function (t) { t.enabled = on; }); } catch (e) {}
    try { if (VRT.wsMic) VRT.wsMic.getAudioTracks().forEach(function (t) { t.enabled = on; }); } catch (e) {}
  }
  function toggleMic() {
    M.mic = !M.mic;
    applyMic();
    paintMic();
    if (M.mic) {
      try { if (!vxIsLive()) vxStart(); } catch (e) {}
      paintStatus('listen');
      if (typeof addMsg === 'function' && !M.micMsgShown) {
        M.micMsgShown = true;
      }
    } else {
      paintStatus('listen');
      if (typeof addMsg === 'function') {
        addMsg('ai', '<p class="vx-lead">마이크를 껐어요. 조용한 곳에서도 괜찮아요.</p>' +
          '<p class="vx-more">아래에 글로 적어 주시면 같은 목소리로 답해 드립니다.</p>');
      }
      var ci = $('chatInput'); if (ci) { try { ci.focus({ preventScroll: true }); } catch (e) {} }
    }
  }
  function paintSnd() {
    var b = $('m40lSnd');
    if (!b) return;
    b.classList.toggle('on', M.snd);
    b.classList.toggle('off', !M.snd);
    b.setAttribute('aria-pressed', M.snd ? 'true' : 'false');
    var t = b.querySelector('b');
    if (t) t.textContent = M.snd ? '소리 켜짐' : '소리 꺼짐';
    var e = b.querySelector('.e');
    if (e) e.textContent = M.snd ? '🔊' : '🔈';
  }
  function applySnd() {
    try { if (VRT.audio) VRT.audio.muted = !M.snd; } catch (e) {}
    try {
      if (VRT.outCtx && VRT.outCtx.state) {
        if (!M.snd && VRT.outCtx.state === 'running') VRT.outCtx.suspend();
        if (M.snd && VRT.outCtx.state === 'suspended') VRT.outCtx.resume();
      }
    } catch (e) {}
  }
  function toggleSnd() {
    M.snd = !M.snd;
    applySnd();
    paintSnd();
  }

  /* ── 사주 수정 · 결과표 · 다른 선생님 ── */
  function editBirth() {
    var i = M.i >= 0 ? M.i : 0;
    try { if (typeof window.M40Edit === 'function') { window.M40Edit(i); return; } } catch (e) {}
    if (typeof window.vxQuickOpen === 'function') window.vxQuickOpen();
  }
  function showReport() {
    close();
    var sec = $('fortune');
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (typeof mysToast === 'function') mysToast('사주 결과표(17대 풀이)로 이동했어요. 상담은 위 선생님 카드에서 다시 이어가실 수 있어요.');
  }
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

  /* ── 글·빠른 질문 → 선생님 답변(음성+문자) ── */
  function ask(text, topic) {
    text = String(text || '').trim();
    if (!text) return;
    if (typeof addMsg === 'function') addMsg('user', esc(text), typeof nowStamp === 'function' ? nowStamp() : '');
    deliver(text, topic, 12);
  }
  function deliver(text, topic, tries) {
    var live = false, conn = false;
    try { live = !!(typeof VRT !== 'undefined' && VRT.on); conn = !!(typeof VRT !== 'undefined' && VRT.connecting); } catch (e) {}
    if (live && typeof vrtAskText === 'function' && vrtAskText(text)) return;
    if (tries > 0 && (conn || (!live && tries > 4))) {
      setTimeout(function () { deliver(text, topic, tries - 1); }, 700);
      return;
    }
    var last = null;
    try { last = (typeof state !== 'undefined' && state) ? state.last : null; } catch (e) {}
    if (!last) {
      if (typeof addMsg === 'function') {
        addMsg('ai', '<p class="vx-lead">생년월일을 넣어 주시면 그 사주로 바로 읽어 드릴게요.</p>' +
          '<p class="vx-more">위의 <b>수정</b>을 눌러 생년월일만 넣어 주세요.</p>');
      }
      return;
    }
    setTimeout(function () {
      try {
        var t = topic || (typeof topicOf === 'function' ? topicOf(text) : 'all');
        if (typeof answerHTML === 'function') addMsg('ai', answerHTML(last.result, last.meta, t));
      } catch (e) {}
    }, 320);
  }

  /* ── 시트 열기/닫기 ── */
  function closeSheets() {
    ['m40lTime', 'm40lPick'].forEach(function (id) {
      var s = $(id); if (s) s.classList.remove('on');
    });
  }
  function openSheet(id) {
    closeSheets();
    var s = $(id); if (s) s.classList.add('on');
  }

  /* ── 시간 추가 · 쿠폰 ── */
  function paintTkNow() {
    var el = $('m40lTkNow');
    if (!el) return;
    var min = Math.ceil(M.left / 60);
    el.innerHTML = '남은 상담 시간 <b>' + min + '분</b> · 보유 쿠폰 <b>' + M.tickets + '장</b>';
  }
  function openTime(why) {
    closeSheets();
    paintTkNow();
    var sub = document.querySelector('#m40lTime .sh-sub');
    if (sub) {
      sub.innerHTML = why === 'trial'
        ? '1분 체험은 여기까지예요. <b>창은 그대로 열려 있습니다.</b> 5분 쿠폰을 더하시면 바로 이어서 이야기하실 수 있어요.'
        : why === 'timeup'
          ? '준비한 상담 시간을 다 쓰셨어요. 5분 쿠폰 한 장으로 바로 이어서 이야기하실 수 있어요.'
          : '5분 쿠폰 한 장으로 5분씩 이어서 이야기하실 수 있어요. 상담창은 그대로 열려 있습니다.';
    }
    var oc = $('m40lOrd'), od = $('m40lOrdDone');
    if (od && !od.hidden && M.order && M.order.receipt) { /* 접수 안내는 유지 */ }
    else if (oc) oc.hidden = true;
    var s = $('m40lTime'); if (s) s.classList.add('on');
    paintTkNow();
  }

  function pickBundle(key) {
    var p = PLANS[key];
    if (!p) return;
    M.picked = key;
    Array.prototype.forEach.call(document.querySelectorAll('#m40lTkList .tk'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-k') === key);
    });
    var oc = $('m40lOrd');
    if (oc) oc.hidden = false;
    var h = $('m40lOrdH'); if (h) h.textContent = p.label + ' 신청';
    var pr = $('m40lOrdP');
    if (pr) {
      var cut = (window.MYS_COUPON && window.MYS_COUPON.isFree && window.MYS_COUPON.isFree()) ? 0 : ((M.couponInfo && M.couponInfo.half) ? Math.round(p.won / 2) : p.won);
      pr.innerHTML = (cut !== p.won ? '<s style="color:#A99C86;font-weight:700;font-size:.8em">' + p.won.toLocaleString('ko-KR') + '원</s> ' : '') +
        cut.toLocaleString('ko-KR') + '원';
    }
    paintOrderInfo();
    if (oc) oc.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function paintOrderInfo() {
    var info = ls(LS_INFO, {}) || {};
    if ($('m40lOrdNm') && !$('m40lOrdNm').value) $('m40lOrdNm').value = info.name || '';
    if ($('m40lOrdHp') && !$('m40lOrdHp').value) $('m40lOrdHp').value = info.contact || '';
    if ($('m40lOrdEm') && !$('m40lOrdEm').value) $('m40lOrdEm').value = info.email || '';
  }

  function devId() {
    var v = '';
    try { v = localStorage.getItem(LS_DEV) || ''; } catch (e) {}
    if (!v) {
      v = 'dv-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
      try { localStorage.setItem(LS_DEV, v); } catch (e) {}
    }
    return v;
  }
  function api(path, body, method) {
    var base = (typeof vxApiBase === 'function') ? vxApiBase() : 'https://llano-api.djh22321.workers.dev';
    return fetch(base + path, {
      method: method || 'POST',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) { return r.json().catch(function () { return {}; }); });
  }

  /* 쿠폰 번호 — 서버 /coupon/verify 로 확인하고 /coupon/redeem 으로 사용 처리 */
  function useCoupon() {
    var inp = $('m40lCpIn'), msg = $('m40lCpMsg');
    var code = String((inp && inp.value) || '').trim().toUpperCase();
    if (!code) { if (msg) { msg.className = 'cp-msg bad'; msg.textContent = '쿠폰 번호를 넣어 주세요.'; } return; }
    if (msg) { msg.className = 'cp-msg'; msg.textContent = '쿠폰을 확인하고 있어요…'; }
    api('/coupon/verify', { code: code, device: devId(), site: 'saju' }).then(function (r) {
      if (!r || r.ok === false && r.valid !== true) {
        if (msg) { msg.className = 'cp-msg bad'; msg.textContent = (r && r.message) || '쿠폰 번호를 확인해 주세요.'; }
        return;
      }
      if (!r.valid) {
        if (msg) { msg.className = 'cp-msg bad'; msg.textContent = (r && r.message) || '사용할 수 없는 쿠폰이에요.'; }
        return;
      }
      var c = r.coupon || {};
      var mins = Number(c.minutes || r.minutes || 0);
      /* 시간권(5분권) 쿠폰 — 바로 사용 처리하고 시간을 충전합니다. */
      if (mins > 0 || c.kind === 'time' || c.kind === 'minutes') {
        var m2 = mins > 0 ? mins : 5;
        api('/coupon/redeem', { code: code, device: devId(), product: 'pass1', site: 'saju' }).then(function (rr) {
          if (rr && rr.ok) {
            grantTickets(1, m2, 'coupon', 'cpn:' + code);
            if (msg) { msg.className = 'cp-msg ok'; msg.textContent = m2 + '분 충전되었습니다. 이어서 말씀해 주세요.'; }
            afterGrant();
          } else {
            if (msg) { msg.className = 'cp-msg bad'; msg.textContent = (rr && rr.message) || '쿠폰을 사용할 수 없어요.'; }
          }
        });
        return;
      }
      /* 할인권 — 결제 금액에서 할인해 드립니다. */
      M.couponInfo = { code: code, half: c.kind === 'half' || /50/.test(c.short || c.label || '') };
      if (msg) {
        msg.className = 'cp-msg ok';
        msg.textContent = '사용 가능한 쿠폰이에요 — ' + (c.label || '할인권') + '. 아래에서 쿠폰을 묶음에 적용해 주세요.';
      }
      if (M.picked) pickBundle(M.picked);
    }).catch(function () {
      if (msg) { msg.className = 'cp-msg bad'; msg.textContent = '지금은 쿠폰을 확인할 수 없어요. 잠시 뒤 다시 시도해 주세요.'; }
    });
  }

  function orderBundle() {
    var key = M.picked || 'pass3';
    var p = PLANS[key];
    var nm = ($('m40lOrdNm') || {}).value || '';
    var hp = ($('m40lOrdHp') || {}).value || '';
    var em = ($('m40lOrdEm') || {}).value || '';
    var msg = $('m40lCpMsg');
    nm = String(nm).trim(); hp = String(hp).trim(); em = String(em).trim();
    if (!nm) { if (msg) { msg.className = 'cp-msg bad'; msg.textContent = '입금하실 분 성함을 넣어 주세요.'; } return; }
    if (String(hp).replace(/[^0-9]/g, '').length < 8) { if (msg) { msg.className = 'cp-msg bad'; msg.textContent = '연락처를 넣어 주세요.'; } return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { if (msg) { msg.className = 'cp-msg bad'; msg.textContent = '이메일(아이디)을 정확히 넣어 주세요.'; } return; }
    lsSet(LS_INFO, { name: nm, contact: hp, email: em });
    var btn = $('m40lOrdGo');
    if (btn) { btn.disabled = true; btn.textContent = '접수하고 있어요…'; }
    var body = {
      product: key, name: nm, contact: hp, email: em, depositor: nm,
      source: 'saju-live-chat', birth: birthText(), focus: 'AI 음성 상담 시간 연장',
      device: devId()
    };
    if (M.couponInfo && M.couponInfo.code) body.coupon = M.couponInfo.code;
    try { if (window.MYS_COUPON && window.MYS_COUPON.isFree && window.MYS_COUPON.isFree()) body.free = 1; } catch (eF) { /* 무시 */ }
    api('/saju/order', body).then(function (r) {
      if (btn) { btn.disabled = false; btn.textContent = '이 쿠폰으로 접수하기'; }
      if (!r || !r.ok) {
        if (msg) { msg.className = 'cp-msg bad'; msg.textContent = (r && r.message) || '접수하지 못했어요. 잠시 뒤 다시 시도해 주세요.'; }
        return;
      }
      M.order = { key: key, receipt: r.receipt, price: r.price, at: Date.now(), minutes: p.min, tickets: p.n };
      showOrderDone(r, p);
      pollOrder(r.receipt, p);
    }).catch(function () {
      if (btn) { btn.disabled = false; btn.textContent = '이 쿠폰으로 접수하기'; }
      if (msg) { msg.className = 'cp-msg bad'; msg.textContent = '지금은 접수가 어려워요. 잠시 뒤 다시 시도해 주세요.'; }
    });
  }

  function showOrderDone(r, p) {
    var box = $('m40lOrdDone');
    var oc = $('m40lOrd');
    if (oc) oc.hidden = true;
    if (!box) return;
    var acc = r.account || { bank: '카카오뱅크', number: '3333-01-4424380', holder: '임동호' };
    box.hidden = false;
    box.innerHTML =
      '<div class="num">접수번호 ' + esc(r.receipt || '') + '</div>' +
      '<div class="big">' + Number(r.price || p.won).toLocaleString('ko-KR') + '원</div>' +
      '<div class="or-line">' + esc(acc.bank || '카카오뱅크') + ' <b>' + esc(acc.number || '') + '</b> · 예금주 <b>' + esc(acc.holder || '임동호') + '</b></div>' +
      '<div class="or-line">입금자명을 <b>' + esc(($('m40lOrdNm') || {}).value || '') + '</b>으로 넣어 주세요. 입금이 확인되면 이 창에 <b>' + p.min + '분</b>이 바로 붙어요.</div>' +
      '<div class="wait" id="m40lOrdWait">입금 확인을 기다리고 있어요… (보통 1분 안에 자동 확인)</div>' +
      '<div class="or-line" style="margin-top:8px"><button type="button" class="ed" id="m40lOrdCheck" style="height:34px;padding:0 12px;border-radius:999px;border:1px solid #DCC79F;background:#fff;font-weight:800;color:#7A4C12;font-family:inherit">입금 확인하기</button></div>';
    var ck = $('m40lOrdCheck');
    if (ck) ck.addEventListener('click', function () { checkOrder(); });
  }

  function pollOrder(receipt, p) {
    clearInterval(M.poll);
    M.poll = setInterval(function () { checkOrder(); }, 15000);
  }
  function checkOrder() {
    var o = M.order;
    if (!o || !o.receipt) return;
    api('/saju/member-status?ref=' + encodeURIComponent(o.receipt), null, 'GET').then(function (r) {
      var w = $('m40lOrdWait');
      if (r && (r.approved || r.status === 'approved')) {
        clearInterval(M.poll); M.poll = null;
        if (grantTickets(o.tickets, o.minutes, 'order', 'ord:' + o.receipt)) {
          if (w) w.textContent = '입금이 확인되었습니다. ' + o.minutes + '분이 충전되었습니다.';
          afterGrant();
        }
      } else if (w && Date.now() - o.at > 1000 * 60 * 3) {
        w.textContent = '아직 입금이 확인되지 않았어요. 입금자명이 신청 성함과 같은지 확인해 주세요.';
      }
    }).catch(function () {});
  }
  function afterGrant() {
    paintTkNow();
    var tk = Math.ceil(M.left / 60);
    if (typeof addMsg === 'function') {
      addMsg('ai', '<p class="vx-lead">시간이 충전되었습니다. 남은 상담 시간 ' + tk + '분이에요.</p>' +
        '<p class="vx-more">하시던 이야기 그대로 이어서 물어보세요.</p>');
    }
    var s = $('m40lTime'); if (s) s.classList.remove('on');
    try { if (!vxIsLive()) vxStart(); } catch (e) {}
  }

  /* ── 다른 선생님 ── */
  function switchTo(i) {
    if (!DATA[i]) return;
    M.i = i;
    setCounselor(i);
    closeSheets();
    try {
      if (typeof VRT !== 'undefined') {
        VRT.persona = { name: DATA[i].n, gender: DATA[i].g, age: DATA[i].age, field: DATA[i].sp,
          tone: DATA[i].tone, voice: DATA[i].voice, speed: DATA[i].speed };
      }
    } catch (e) {}
    /* 새 선생님은 새 인사로 — 회차마다 다른 멘트 */
    M.helloBub = null; M.helloAdopted = false; M.helloText = '';
    paintHello(DATA[i], true);
    paintStatus('conn');
    try { if (typeof vxIsLive === 'function' && vxIsLive()) vxStop(false); } catch (e) {}
    setTimeout(function () { try { vxStart(); } catch (e) {} }, 300);
  }

  /* ── 버튼 연결 ── */
  function on(id, ev, fn) { var el = $(id); if (el) el.addEventListener(ev, fn); }
  on('m40lX', 'click', function () { close(true); });
  on('m40lHome', 'click', function () { close(true); });
  on('m40lClose', 'click', function () { close(false); });
  on('m40lSwap2', 'click', function () { openSheet('m40lPick'); });
  /* 모바일·브라우저 뒤로가기 = 상담창 닫기 */
  window.addEventListener('popstate', function () { if (M.open) close(false); });
  on('m40lMic', 'click', toggleMic);
  on('m40lSnd', 'click', toggleSnd);
  on('m40lBirthEd', 'click', editBirth);
  on('m40lRep', 'click', showReport);
  on('m40lAdd', 'click', function () { openTime('add'); });
  on('m40lTicket', 'click', function () {
    withModal(function () {
      if (typeof openPay === 'function') openPay('1:1 전문가 전화 상담', 20000, 'call');
      else if (typeof openAuth === 'function') openAuth('intro');
    });
  });
  on('m40lSwap', 'click', function () { openSheet('m40lPick'); });
  on('m40lPickX', 'click', closeSheets);
  on('m40lTimeX', 'click', closeSheets);
  on('m40lCpGo', 'click', useCoupon);
  on('m40lOrdGo', 'click', orderBundle);
  var cpIn = $('m40lCpIn');
  if (cpIn) cpIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); useCoupon(); } });

  var tkList = $('m40lTkList');
  if (tkList) tkList.addEventListener('click', function (e) {
    var b = e.target.closest('.tk'); if (!b) return;
    pickBundle(b.getAttribute('data-k'));
  });

  var pickGrid = $('m40lPickGrid');
  if (pickGrid) pickGrid.addEventListener('click', function (e) {
    var b = e.target.closest('.pk'); if (!b) return;
    switchTo(Number(b.getAttribute('data-i')));
  });
  var quick = $('m40lQuick');
  if (quick) quick.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    ask(b.textContent, b.getAttribute('data-t') || 'all');
  });
  ['m40lTime', 'm40lPick'].forEach(function (id) {
    var s = $(id);
    if (s) s.addEventListener('click', function (e) { if (e.target === s) closeSheets(); });
  });

  /* 입력창 전송 — 연결 중이면 잠깐 기다렸다가 선생님 목소리로 보냅니다 */
  var inbar = $('m40lInbar');
  if (inbar) inbar.addEventListener('click', function (e) {
    var btn = e.target.closest('.send-btn');
    if (!btn) return;
    var conn = false;
    try { conn = !!(typeof VRT !== 'undefined' && !VRT.on && (VRT.connecting || VRT.on)); } catch (er) {}
    try { conn = !!(typeof VRT !== 'undefined' && !VRT.on && VRT.connecting); } catch (er) {}
    if (!conn) return;
    var inp = $('chatInput');
    var v = inp ? String(inp.value || '').trim() : '';
    if (!v) return;
    e.preventDefault(); e.stopPropagation();
    inp.value = '';
    ask(v);
  }, true);

  /* ── 첫 인사가 화면에 이미 나갔으면, 선생님 목소리도 같은 인사로 시작합니다 ── */
  function finishHello() {
    if (M.helloTimer) { try { clearInterval(M.helloTimer); } catch (e) {} M.helloTimer = null; }
    if (!M.helloBub) return;
    var tx = M.helloBub.querySelector('.hello-tx');
    var caret = M.helloBub.querySelector('.hello-caret');
    if (tx && M.helloText) tx.textContent = M.helloText;
    if (caret) caret.style.display = 'none';
  }
  function adoptHello() {
    if (M.helloAdopted || !M.helloBub || !document.body.contains(M.helloBub)) return;
    M.helloAdopted = true;
    finishHello();
    /* 2026-12-12 — 인사는 이제 상담실이 미리 구운 성우 목소리로 따로 말합니다.
       그래서 첫 답변(response.created)이 인사가 아닙니다. 예전처럼 방금 만든 답변 말풍선을 지우면
       첫 답변 글자가 사라집니다 — 인사 말풍선은 그대로 두고, 답변은 새 말풍선에 그립니다. */
  }

  /* ── 엔진 함수 감싸기 ── */
  try {
    var _vxStatus = window.vxStatus;
    if (typeof _vxStatus === 'function') {
      window.vxStatus = function (kind, msg) {
        try { _vxStatus.apply(this, arguments); } catch (e) {}
        try { if (M.open) paintStatus(kind, msg); } catch (e) {}
      };
    }
    var _vrtEvent = window.vrtEvent;
    if (typeof _vrtEvent === 'function') {
      window.vrtEvent = function (ev) {
        try { _vrtEvent.apply(this, arguments); } catch (e) {}
        if (!M.snd) applySnd();
        if (ev && ev.type === 'response.created') { adoptHello(); if (M.mic) applyMic(); }
        if (ev && ev.type === 'response.done') applyMic();
      };
    }
    /* 첫 인사 — 화면에 나간 그 문장을 그대로, 천천히 말하게 합니다. */
    var _vrtGreet = window.vrtGreet;
    if (typeof _vrtGreet === 'function') {
      window.vrtGreet = function () {
        /* 2026-12-11 동호님 — 인사는 화면 글자로만. 손님이 말하기 전에는 소리 없이 기다립니다. */
        return;
      };
    }
    var _vxStart = window.vxStart;
    if (typeof _vxStart === 'function') {
      window.vxStart = function () {
        try {
          if (!M.open && !M.opening && typeof state !== 'undefined' && state && state.last) {
            M.opening = true; open(M.i >= 0 ? M.i : -1, true); M.opening = false;
          }
        } catch (e) {}
        return _vxStart.apply(this, arguments);
      };
    }
    var _trialEnd = window.vrtTrialEnd;
    if (typeof _trialEnd === 'function') {
      window.vrtTrialEnd = function () {
        /* 체험(150초·3마디)이 끝나도 창은 닫지 않습니다. */
        if (M.left > 0) {           /* 충전된 시간이 있으면 그대로 이어 갑니다 */
          try { if (typeof vxStop === 'function') vxStop(false); } catch (e) {}
          setTimeout(function () { try { if (M.open) vxStart(); } catch (e) {} }, 800);
          return;
        }
        /* 체험 종료 — 창은 닫지 않고, 이 창 안에서 시간을 더할 수 있게 안내합니다. */
        try { VRT.trialEnded = true; } catch (e) {}
        try { if (typeof vxStop === 'function') vxStop(false); } catch (e) {}
        try { if (typeof vxSetBtn === 'function') vxSetBtn(false); } catch (e) {}
        try { if (typeof vxStatus === 'function') vxStatus('ended', '1분 체험은 여기까지예요'); } catch (e) {}
        if (typeof addMsg === 'function') {
          addMsg('ai', '<p class="vx-lead">1분 체험은 여기까지예요. 창은 그대로 열어 둘게요.</p>' +
            '<p class="vx-more">5분 쿠폰 한 장(4,600원)이면 하시던 이야기를 바로 이어서 들을 수 있어요.</p>');
        }
        setTimeout(function () { if (M.open) openTime('trial'); }, 450);
      };
    }
    var _vxSetBtn = window.vxSetBtn;
    if (typeof _vxSetBtn === 'function') {
      window.vxSetBtn = function (on) {
        var r = _vxSetBtn.apply(this, arguments);
        try {
          var b = $('voiceBtn');
          if (b) b.innerHTML = on ? '🎙️ 말로 묻는 중' : '🎙️ 말로 묻기';
        } catch (e) {}
        return r;
      };
    }
    var _vxStop = window.vxStop;
    if (typeof _vxStop === 'function') {
      window.vxStop = function () {
        var r = _vxStop.apply(this, arguments);
        setTimeout(applySnd, 30);
        return r;
      };
    }
  } catch (e) {}

  /* ══════════════════════════════════════════════════════════════════
     목소리 연동 — 선생님이 실제로 말하는 소리의 크기로 입가·표정·모션이 움직입니다
     ──────────────────────────────────────────────────────
     · 1순위 WebRTC: VRT.audio 의 원격 스트림에 AnalyserNode 를 붙여
       재생에는 손대지 않고(무음 게인) 세기만 읽습니다. → 실시간 RMS 0~1
     · 2순위 WebSocket(PCM): vrtPlay 로 들어오는 조각의 실제 파형에서 RMS
     · 둘 다 막힌 기기(구형 WebView·자동재생 정책)에서는 말하는 동안만
       사람의 음절 리듬으로 대신합니다. 그래도 .speak 기본 모션은 그대로 살아 있습니다.
     · 첫 인사 타이핑 중에는 한 글자씩의 결을, TTS 중에는 그 목소리의 결을 씁니다.
     ══════════════════════════════════════════════════════════════════ */
  var VM = {
    on: false, raf: 0, actx: null, an: null, buf: null, stream: null, src: null,
    amp: 0, bars: [0, 0, 0, 0, 0, 0, 0], mode: 'idle',
    dead: false, silent: 0, last: 0, painted: 0,
    pcmAt: 0, pcmLvl: 0, typeAt: 0, typeN: 0,
    reduced: false
  };
  try { VM.reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}

  var VM_AC = window.AudioContext || window.webkitAudioContext;
  function vmNow() { return (window.performance && performance.now) ? performance.now() : Date.now(); }

  function vmCtx() {
    if (VM.actx) return VM.actx;
    if (!VM_AC) return null;
    try { VM.actx = new VM_AC(); } catch (e) { VM.actx = null; }
    return VM.actx;
  }
  function vmResume() {
    try { if (VM.actx && VM.actx.state === 'suspended') VM.actx.resume(); } catch (e) {}
  }
  /* iOS·삼성 인터넷은 사용자 손길 없이 만든 AudioContext 를 쉬게 둡니다 — 첫 터치에 깨웁니다 */
  try {
    document.addEventListener('pointerdown', vmResume, { passive: true });
    document.addEventListener('touchstart', vmResume, { passive: true });
  } catch (e) {}

  /* WebRTC 원격 스트림 — 처음 보는 스트림이면 분석기만 새로 붙입니다 */
  function vmAttach() {
    var a = null;
    try { a = (typeof VRT !== 'undefined') ? VRT.audio : null; } catch (e) { a = null; }
    var st = a && a.srcObject;
    if (!st || st === VM.stream) return;
    var ctx = vmCtx();
    if (!ctx) return;
    try {
      if (VM.an) { try { VM.an.disconnect(); } catch (e) {} VM.an = null; }
      if (VM.src) { try { VM.src.disconnect(); } catch (e) {} VM.src = null; }
      VM.stream = st;
      var src = ctx.createMediaStreamSource(st);
      var an = ctx.createAnalyser();
      an.fftSize = 1024;
      an.smoothingTimeConstant = 0.55;
      var mute = ctx.createGain();
      mute.gain.value = 0;                      /* 소리는 <audio> 가 냅니다 — 여기서는 세기만 읽습니다 */
      src.connect(an);
      an.connect(mute);
      mute.connect(ctx.destination);
      VM.an = an;
      VM.src = src;
      VM.buf = new Uint8Array(an.fftSize);
      VM.dead = false; VM.silent = 0; VM.mode = 'rtc';
    } catch (e) { VM.an = null; VM.stream = null; }
    vmResume();
  }

  /* WebSocket(PCM) 조각 — 같은 값을 두 번 풀지 않게 뒤에서 한 번만 잽니다 */
  function vmHookPcm() {
    if (typeof window.vrtPlay !== 'function' || window.vrtPlay.__vm) return;
    var orig = window.vrtPlay;
    var f = function (b64) {
      try { vmPcm(b64); } catch (e) {}
      return orig.apply(this, arguments);
    };
    f.__vm = true;
    window.vrtPlay = f;
  }
  function vmPcm(b64) {
    if (!b64 || typeof atob !== 'function') return;
    var bin = atob(b64);
    var n = bin.length >> 1;
    if (n < 32) return;
    var step = Math.max(1, (n / 384) | 0), sum = 0, cnt = 0;
    for (var i = 0; i < n; i += step) {
      var lo = bin.charCodeAt(i * 2), hi = bin.charCodeAt(i * 2 + 1);
      var v = (hi << 8) | lo;
      if (v & 0x8000) v -= 0x10000;
      v = v / 32768;
      sum += v * v; cnt++;
    }
    var r = Math.sqrt(sum / Math.max(1, cnt));
    VM.pcmLvl = Math.max(0, Math.min(1, Math.pow(Math.max(0, (r - 0.005) / 0.08), 0.85)));
    VM.pcmAt = vmNow();
    if (VM.pcmLvl > 0.02) VM.mode = 'pcm';
  }

  /* 파형 읽기 — 전체 RMS + 7칸 구간 RMS */
  function vmRead() {
    var an = VM.an, b = VM.buf;
    if (!an || !b) return null;
    try { an.getByteTimeDomainData(b); } catch (e) { return null; }
    var n = b.length, seg = Math.floor(n / 7), bars = [], k, i, v, s, c;
    for (k = 0; k < 7; k++) {
      s = 0; c = 0;
      for (i = k * seg; i < (k + 1) * seg; i += 2) { v = (b[i] - 128) / 128; s += v * v; c++; }
      bars.push(Math.sqrt(s / Math.max(1, c)));
    }
    s = 0;
    for (i = 0; i < n; i += 2) { v = (b[i] - 128) / 128; s += v * v; }
    return { rms: Math.sqrt(s / Math.max(1, n >> 1)), bars: bars };
  }
  function vmNorm(r) {
    if (!(r > 0)) return 0;
    var x = Math.max(0, Math.min(1, (r - 0.006) / 0.075));
    return Math.pow(x, 0.85);
  }
  /* 소리를 못 읽을 때의 대신 리듬 — 4~5음절/초, 문장 사이 숨결 */
  function vmSynth(t) {
    var syll = 0.5 + 0.5 * Math.sin(t * 12.6 + Math.sin(t * 1.7) * 0.9);
    var breath = 0.62 + 0.38 * Math.sin(t * 2.64 + 1.1);
    var jitter = 0.86 + 0.14 * Math.sin(t * 11.3 + 0.7) * Math.sin(t * 2.9);
    return Math.max(0, Math.min(1, (0.32 + 0.62 * syll) * breath * jitter));
  }
  function vmSm(cur, tgt, dt, up, down) {
    var k = tgt > cur ? up : down;
    var f = 1 - Math.pow(1 - k, dt / 16.7);
    return cur + (tgt - cur) * f;
  }

  function vmStart() {
    if (!window.requestAnimationFrame) return;
    if (VM.on) return;
    VM.on = true; VM.dead = false; VM.silent = 0; VM.last = vmNow();
    vmHookPcm();
    try { vmResume(); } catch (e) {}
    vmFrame();
  }
  function vmStop() {
    VM.on = false;
    if (VM.raf) { try { window.cancelAnimationFrame(VM.raf); } catch (e) {} VM.raf = 0; }
    VM.amp = 0;
    if (VM.an) { try { VM.an.disconnect(); } catch (e) {} }
    if (VM.src) { try { VM.src.disconnect(); } catch (e) {} }
    VM.an = null; VM.buf = null; VM.stream = null; VM.src = null;
    try {
      root.classList.remove('va');
      root.style.setProperty('--voice-amp', '0');
      root.style.setProperty('--nod', '0deg');
      root.style.setProperty('--bob', '0px');
      root.style.setProperty('--pulse', '1');
      root.style.setProperty('--mouth', '0');
      for (var i = 1; i <= 7; i++) root.style.setProperty('--w' + i, '0');
      var v = $('m40lVid');
      if (v) { try { v.playbackRate = 1; } catch (e) {} }
      var tv0 = $('m40lVidTalk');
      if (tv0) { try { tv0.pause(); } catch (e) {} }
      TALK.until = 0;
    } catch (e) {}
  }

  function vmFrame() {
    VM.raf = 0;
    if (!VM.on) return;
    if (!M.open) { vmStop(); return; }
    var now = vmNow();
    var dt = Math.min(120, Math.max(8, now - (VM.last || now)));
    VM.last = now;
    if (document.hidden) { VM.raf = window.requestAnimationFrame(vmFrame); return; }

    var speaking = root.classList.contains('speak');
    var lvl = 0, tgt = [0, 0, 0, 0, 0, 0, 0], i;

    /* ① 실제 목소리 */
    if (!VM.dead) vmAttach();
    var muted = false;
    try { muted = !!(typeof VRT !== 'undefined' && VRT.audio && VRT.audio.muted); } catch (e) {}
    var rd = (VM.an && !muted) ? vmRead() : null;
    if (rd) {
      if (rd.rms > 0.0025) { VM.silent = 0; VM.mode = 'rtc'; }
      else if (speaking) VM.silent += dt;
      if (VM.silent > 2200) VM.dead = true;          /* 기기 정책상 늘 무음으로 들리면 대신 리듬으로 */
      if (VM.dead && rd.rms > 0.012) { VM.dead = false; VM.silent = 0; }   /* 살아나면 다시 실제 소리로 */
    }
    if (rd && !VM.dead) {
      lvl = vmNorm(rd.rms);
      for (i = 0; i < 7; i++) tgt[i] = vmNorm(rd.bars[i] * 1.25);
    } else if (now - VM.pcmAt < 340) {
      lvl = VM.pcmLvl;
      for (i = 0; i < 7; i++) tgt[i] = Math.max(0, Math.min(1, VM.pcmLvl * (0.55 + 0.45 * Math.sin(now / 1000 * 7.1 + i * 1.05))));
      VM.mode = 'pcm';
    } else if (speaking) {
      lvl = vmSynth(now / 1000);
      for (i = 0; i < 7; i++) tgt[i] = Math.max(0, Math.min(1, lvl * (0.55 + 0.45 * Math.sin(now / 1000 * 7.1 + i * 1.05))));
      VM.mode = 'synth';
    } else {
      VM.mode = 'idle';
    }

    /* ①-b 일레븐랩스 성우 목소리 — 실제 재생 파형으로 입·표정을 움직입니다 */
    var elv = 0;
    try { elv = (window.ELTTS && window.ELTTS.level) ? window.ELTTS.level() : 0; } catch (e) { elv = 0; }
    if (elv > 0.002) {
      VM.mode = 'el';
      if (elv > lvl) {
        lvl = elv;
        for (i = 0; i < 7; i++) tgt[i] = Math.max(0, Math.min(1, elv * (0.55 + 0.45 * Math.sin(now / 1000 * 7.1 + i * 1.05))));
      }
    }

    /* ② 첫 인사 타이핑 · 글자 읽기(TTS) */
    if (VM.typeAt && now - VM.typeAt < 260) {
      var tl = 0.14 + 0.42 * Math.abs(Math.sin(VM.typeN * 1.9));
      if (tl > lvl) { lvl = tl; for (i = 0; i < 7; i++) tgt[i] = tl * (0.6 + 0.4 * Math.abs(Math.sin(VM.typeN * 1.3 + i * 0.8))); }
    }
    try {
      if (window.speechSynthesis && window.speechSynthesis.speaking && now - VM.pcmAt > 340) {
        var sl = vmSynth(now / 1000) * 0.92;
        if (sl > lvl) { lvl = sl; for (i = 0; i < 7; i++) tgt[i] = sl * (0.55 + 0.45 * Math.abs(Math.sin(now / 1000 * 6.7 + i * 1.1))); }
      }
    } catch (e) {}

    if (VM.reduced) { lvl *= 0.35; for (i = 0; i < 7; i++) tgt[i] *= 0.35; }

    /* ③ 부드럽게 — 숨이 차오르듯 빠르게, 가라앉을 때는 천천히 */
    VM.amp = vmSm(VM.amp, lvl, dt, 0.55, 0.15);
    for (i = 0; i < 7; i++) VM.bars[i] = vmSm(VM.bars[i], tgt[i], dt, 0.5, 0.18);

    /* ④ 그리기 — 30fps (조용할 때는 한 번만 쓰고 쉽니다 — 배터리) */
    if (now - VM.painted >= 32) {
      VM.painted = now;
      var a = VM.amp, t = now / 1000;
      /* 말하는 영상 — 목소리가 실제로 흐르는 동안만, 단어 사이 짧은 숨(약 430ms)은 이어서 */
      if (a > (speaking ? 0.05 : 0.14)) TALK.until = now + 430;
      paintTalk(now < TALK.until, now);
      if (a < 0.004 && VM.quiet) { VM.raf = window.requestAnimationFrame(vmFrame); return; }
      var nod = 0, bob = 0, pulse = 1, mouth = 0;
      if (!VM.reduced && a > 0.005) {
        var wave = (Math.sin(t * 3.46) + 0.6 * Math.sin(t * 1.95 + 1.7)) / 1.6;   /* 아주 느린 고개 결 */
        nod = wave * 0.72 * a;
        bob = -2.1 * a * (0.62 + 0.38 * Math.sin(t * 5.2));
        pulse = 1 + 0.018 * a + 0.004 * Math.sin(t * 2.95);
      } else if (!VM.reduced) {
        pulse = 1 + 0.002 * Math.sin(t * 1.9);
      }
      mouth = a * (0.74 + 0.26 * Math.sin(t * 27.6));
      var st = root.style;
      st.setProperty('--voice-amp', a.toFixed(3));
      st.setProperty('--nod', nod.toFixed(3) + 'deg');
      st.setProperty('--bob', bob.toFixed(2) + 'px');
      st.setProperty('--pulse', pulse.toFixed(4));
      st.setProperty('--mouth', mouth.toFixed(3));
      for (i = 0; i < 7; i++) st.setProperty('--w' + (i + 1), VM.bars[i].toFixed(3));
      root.classList.toggle('va', a > 0.012 || (speaking && VM.mode !== 'idle'));
      VM.quiet = a < 0.004;

      var vid = $('m40lVid');
      if (vid && !vid.hidden && !vid.paused) {
        try {
          var want = 1 + 0.12 * a;
          if (Math.abs((vid.playbackRate || 1) - want) > 0.012) vid.playbackRate = want;
        } catch (e) {}
      }
    }
    VM.raf = window.requestAnimationFrame(vmFrame);
  }
  window.M40LVoice = {
    amp: function () { return VM.amp; },
    mode: function () { return VM.mode; },
    bars: function () { return VM.bars.slice(0); },
    start: vmStart, stop: vmStop
  };

  /* 바깥(다른 경로)에서 상담이 시작되면 이 창을 띄웁니다. */
  var vidEl = $('m40lVid');
  if (vidEl) {
    vidEl.addEventListener('error', vidFail);
    vidEl.addEventListener('playing', function () { var s = $('m40lScreen'); if (s) s.classList.add('has-vid'); });
    vidEl.addEventListener('emptied', function () { var s = $('m40lScreen'); if (s) s.classList.remove('has-vid'); });
  }
  var tvEl = $('m40lVidTalk');
  if (tvEl) {
    TALK.el = tvEl;
    /* 말하는 영상을 못 받아 오는 기기·네트워크에서는 대기 영상 그대로 둡니다(입가 온기는 살아 있음) */
    tvEl.addEventListener('error', function () { TALK.failed = true; root.classList.remove('talk'); });
  }
  document.addEventListener('visibilitychange', function () {
    var v = $('m40lVid'), tv = $('m40lVidTalk');
    if (!M.open || !v) return;
    try {
      if (document.hidden) { v.pause(); if (tv) tv.pause(); }
      else { if (!v.hidden) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } if (tv && !tv.hidden) playQuiet(tv); }
    } catch (e) {}
  });

  window.M40LReady = true;
  paintMic(); paintSnd();
})();


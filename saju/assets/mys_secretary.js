/* ══════════════════════════════════════════════════════════════════════════
   명운사주 · 누끼 명운 상담실장 (요술 램프)  (2026-12-12)
   · 라노(studio)의 '요술 램프' 누끼 비서를 명운사주 메인에 그대로 옮겼습니다.
     - 부르기 버튼 좌표에서 scale(.06)→1 로 0.55초 줌인, [비서 숨기기 ✕] 원클릭,
       20초 무입력 자동 수납, 접속 시 먼저 인사.
     - 표시 이름은 '명운 상담실장 (지윤)'(여) · '명운 상담실장 (도현)'(남) — 1번 상담사 서연과 구분 (2026-12-12).
   · 화면은 shadow DOM 안에서만 그립니다 — 명운사주의 기존 기능·CSS 는 건드리지 않습니다.
   · 말하는 소리는 llano-api `/ai/tts-el` 한 곳(미리·올드트리)에서만 나옵니다.
     · 첫 구절을 쉼표·구절(12~30자)에서 먼저 끊고, 다음 문장은 말하는 동안 미리 받아 둡니다.
     · 오디오 3중 잠금 ① OpenAI 실시간 음성 트랙은 재생하지 않음(disabled)
       ② 브라우저 기본 TTS(speechSynthesis) 사용 안 함 ③ 들리는 소리는 /ai/tts-el 하나뿐.
   · 상품·가격·예약·입금·바로가기는 화면의 실제 값으로 즉답하고, 사주 질문은
     llano-api 실시간 세션(텍스트→자막)으로 답한 뒤 같은 성우 목소리로 읽어 줍니다.
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.__MYS_SECRETARY__) return;
  window.__MYS_SECRETARY__ = true;

  var ROOT_URL = (function () {
    try {
      var s = document.currentScript && document.currentScript.src;
      if (s) return s.replace(/[^\/]*$/, '');
    } catch (e) {}
    return 'assets/';
  })();
  var CSS_HREF = ROOT_URL + 'mys_secretary.css?v=20261212quiet1';
  var IMG = ROOT_URL + 'sec/';

  /* ─────────── 비서 2인 ─────────── */
  var WHO = {
    female: {
      key: 'female', name: '지윤', title: '명운 상담실장', full: '명운 상담실장 (지윤)', sub: '명운 상담실장 · 사주 안내 24시간',
      face: IMG + 'face_seoyeon.jpg', video: IMG + 'seoyeon.webm', poster: IMG + 'seoyeon.png',
      voice: 'female', cname: '지윤', gender: 'female', age: '29', field: '상담 안내·상품·바로가기', tone: '짧게 공감하고 핵심부터',
      greet: '지윤입니다. 궁금하신 것부터 차분히 말씀해 주세요.'
    },
    male: {
      key: 'male', name: '도현', title: '명운 상담실장', full: '명운 상담실장 (도현)', sub: '명운 상담실장 · 사주 안내 24시간',
      face: IMG + 'face_dogyeong.jpg', video: IMG + 'dogyeong.webm', poster: IMG + 'dogyeong.png',
      voice: 'male', cname: '도현', gender: 'male', age: '34', field: '상담 안내·상품·바로가기', tone: '낮고 안정되게, 숫자 또렷이',
      greet: '도현입니다. 마음에 걸리는 일부터 천천히 짚어 드릴게요.'
    }
  };
  var cur = 'female';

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
    /* 이름·직함은 사이트 표기('명운 상담실장 (지윤)')를 그대로 둡니다 —
       관제실 페르소나 이름(예: 서지윤)이 화면에 덮어쓰이면 1번 상담사 서연과 헷갈립니다 (2026-12-12) */
    if (p.name) {
      var nm = String(p.name);
      var nick = nm.indexOf('도현') >= 0 ? '도현' : nm.indexOf('지윤') >= 0 ? '지윤' : '';
      if (nick && W.name !== nick) { W.name = nick; if ('cname' in W) W.cname = nick; }
      if ('full' in W) W.full = '명운 상담실장 (' + (nick || W.name) + ')';
    }
    PCFG_PERSONA.voiceId = String(p.voice || '');

    var vm = $('#vm'), vf = $('#vf'), pf = $('#pf');
    if (vm) { vm.src = WHO.male.video; vm.poster = WHO.male.poster; try { vm.load(); } catch (e0) {} }
    if (vf) { vf.src = WHO.female.video; vf.poster = WHO.female.poster; try { vf.load(); } catch (e0) {} }
    if (pf) pf.src = WHO[slot].poster;
    var face = $('#bbFace'); if (face) face.src = WHO[slot].face;
    var nm = $('#bbName'); if (nm) nm.textContent = WHO[slot].full || WHO[slot].name;
    var role = $('#bbRole'); if (role) role.textContent = WHO[slot].sub;
    $$('#whoSwitch button').forEach(function (b) {
      var k = b.getAttribute('data-who'); var W2 = WHO[k]; if (!W2) return;
      var im = b.querySelector('img'); if (im) im.src = W2.face;
      var sp = b.querySelector('span'); if (sp) sp.innerHTML = W2.name + '<small>' + (k === 'male' ? '남성' : '여성') + '</small>';
    });
    cur = slot;
    try { markWho(slot); } catch (e1) {}
    try { playVideos(); } catch (e2) {}

  }
  function loadPersonaCfg() {
    try {
      fetch(apiBase() + '/ai/assistant-config', { cache: 'no-store' })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          /* 🧪 무료 테스트 모드 스위치(서버) — 이 화면에 관리자로 로그인했을 때만 아래에서 실제 적용됩니다 */
          try { FT.setFlag(!!(d && d.freeTest)); } catch (e) {}
          if (!d || !d.ok || !d.updatedAt) return;      /* 관제실에서 저장한 적이 없으면 사이트 기본 그대로 */
          var want = String((d.sites || {}).saju || '');
          var list = d.personas || [], p = null;
          for (var i = 0; i < list.length; i++) if (list[i] && list[i].id === want) p = list[i];
          if (p) applyPersona(p);
        }).catch(function () { /* 설정을 못 받아도 화면은 그대로 */ });
    } catch (e) { /* 무시 */ }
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

  /* ══════════════════════════════════════════════════════════════════
     🧪 4사 무료 테스트 모드 — 0원 음성 (2026-12-11)
     · 관제실 🧪 스위치(freeTest)가 ON이고, **이 화면에 관리자(대표님)로 로그인했을 때만**
       일레븐랩스(/ai/tts-el)·실시간음성(/ai/realtime-session)을 부르지 않고
       브라우저 음성인식 + 브라우저 음성(speechSynthesis) + /ai/test-chat 으로 대화합니다.
     · 일반·유료 손님은 스위치가 켜져 있어도 그대로 실제 성우 목소리·실시간음성이 나갑니다.
     ══════════════════════════════════════════════════════════════════ */
  var FT = (function () {
    var f = { flag: false, buf: '', queue: [], pumping: false, cur: null, hist: [], busy: false, actx: null };
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    function isAdmin() { try { return typeof memberIsAdmin === 'function' && memberIsAdmin(); } catch (e) { return false; } }
    function on() { return !!f.flag && isAdmin(); }
    function pickVoice(gender) {
      try {
        var vs = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
        var ko = vs.filter(function (v) { return /^ko/i.test(v.lang || ''); });
        if (!ko.length) return null;
        var male = gender === 'male';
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
      try { status('listen', msg); } catch (e) {}
    }, clean);
    try {
      ['pointerdown', 'touchstart', 'click', 'keydown'].forEach(function (ev) {
        document.addEventListener(ev, function () { try { if (on()) TTS.unlock(); } catch (e) {} }, { passive: true, capture: true });
      });
    } catch (e) {}
    function say(text, gender, done) { return TTS.say(text, (gender === 'male') ? 'male' : 'female', done); }
    function stop() { f.buf = ''; try { TTS.stop(); } catch (e) {} }
    function unlock() { try { return TTS.unlock(); } catch (e) { return false; } }
    /* 자막이 흘러오는 대로 읽기 — 문장이 끝나는 대로 차례로 읽습니다(앞 문장을 끊지 않음) */
    function push(delta) { if (!on()) return; try { TTS.push(delta); } catch (e) {} }
    function end() { if (!on()) return; try { TTS.end(); } catch (e) {} }
    function ask(text, contextText, counselor) {
      var q = String(text || '').trim(); if (!q) return Promise.resolve('');
      f.hist.push({ role: 'user', text: q });
      return fetch(apiBase() + '/ai/test-chat', {
        method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ site: 'saju', plan: 'admin', message: q, history: f.hist.slice(-8),
          contextText: contextText || '', counselor: counselor || { name: whoInfo().cname } })
      }).then(function (r) { return r.json().catch(function () { return {}; }); }).then(function (d) {
        var rep = (d && d.ok && d.reply) ? String(d.reply) : '';
        if (!rep) throw new Error((d && (d.message || d.error)) || '무료 대화에 연결하지 못했습니다');
        f.hist.push({ role: 'assistant', text: rep });
        return rep;
      });
    }
    function listen(cb) {
      if (!SR || !on()) return false;
      try { if (f.rec) { f.want = false; f.rec.stop(); f.rec = null; } } catch (e) {}
      var rec;
      try { rec = new SR(); } catch (e) { return false; }
      f.rec = rec; f.want = true;
      rec.lang = 'ko-KR'; rec.continuous = false; rec.interimResults = false; rec.maxAlternatives = 1;
      rec.onresult = function (ev) {
        var txt = '';
        try { txt = String(ev.results[0][0].transcript || '').trim(); } catch (e) {}
        f.want = false;
        if (txt && cb) cb(txt);
      };
      rec.onerror = function (ev) {
        var er = ev && ev.error;
        if (er === 'not-allowed' || er === 'service-not-allowed') { f.want = false; try { toast('마이크 권한을 허용하시면 말로도 물어보실 수 있어요'); } catch (e) {} }
      };
      rec.onend = function () { if (f.rec === rec) f.rec = null; f.want = false; try { var b = $('#micBtn'); if (b) b.classList.remove('rec'); } catch (e) {} };
      try { rec.start(); var b = $('#micBtn'); if (b) b.classList.add('rec'); return true; } catch (e) { f.want = false; return false; }
    }
    function setFlag(v) {
      f.flag = !!v;
      if (!on()) { try { stop(); } catch (e) {} }
    }
    return { on: on, flagOn: function () { return !!f.flag; }, isAdmin: isAdmin, setFlag: setFlag,
             say: say, begin: function (g) { f.buf = ''; try { TTS.begin(g || whoInfo().voice); } catch (e) {} },
             push: push, end: end, stop: stop, ask: ask, listen: listen,
             unlock: unlock, supported: function () { return TTS.supported(); }, ttsStats: function () { return TTS.stats(); } };
  })();
  try { window.__mysFT = FT; } catch (e) {}

  /* ─────────── 마운트 ─────────── */
  var host = document.createElement('div');
  host.id = 'mysSecretaryHost';
  host.setAttribute('aria-label', '명운사주 명운 상담실장');
  document.body.appendChild(host);
  var shadow = host.attachShadow({ mode: 'open' });
  var link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = CSS_HREF;
  shadow.appendChild(link);

  var wrap = document.createElement('div');
  wrap.className = 'ms-scale';
  wrap.innerHTML =
    '<button id="orb" aria-label="명운 상담실장 부르기">' +
      '<span class="ico">🔮</span>' +
      '<span class="tt"><b>명운 상담실장</b><small><i></i>지윤 · 도현 24시간 안내</small></span>' +
    '</button>' +
    '<div id="vr" aria-hidden="true" data-state="idle">' +
      '<div class="veil" id="veil"></div>' +
      '<div class="warp">' +
        '<div class="figure" id="figure">' +
          '<span class="rim"></span><span class="beam"></span>' +
          '<div class="base"><i class="b1"></i><i class="b2"></i><i class="b3"></i></div>' +
          '<div class="person">' +
            '<video id="vm" src="' + WHO.male.video + '" poster="' + WHO.male.poster + '" muted loop playsinline preload="auto"></video>' +
            '<video id="vf" class="a on" src="' + WHO.female.video + '" poster="' + WHO.female.poster + '" muted loop playsinline preload="auto"></video>' +
            '<img id="pf" class="fallback" src="' + WHO.female.poster + '" alt="" style="display:none">' +
          '</div>' +
        '</div>' +
        '<div class="bubble" id="bubble">' +
          '<div class="bb-head"><img id="bbFace" src="' + WHO.female.face + '" alt="">' +
            '<div class="nm"><b id="bbName">명운 상담실장 (지윤)</b><small id="bbRole">명운 상담실장 · 사주 안내 24시간</small></div>' +
            '<span class="live"><i></i>상담실장</span></div>' +
          '<p class="bb-txt" id="bbTxt"></p>' +
          '<div class="bb-chips" id="bbChips" hidden></div>' +
          '<div class="bb-acts" id="bbActs" hidden></div>' +
          '<div class="bb-status" id="bbStatus"><i></i><span id="statusTxt">말씀을 기다리고 있어요</span></div>' +
        '</div>' +
        '<div class="topbar" id="topbar">' +
          '<div class="who2" id="whoSwitch">' +
            '<button type="button" data-who="female" class="on"><img src="' + WHO.female.face + '" alt=""><span>지윤<small>여성</small></span></button>' +
            '<button type="button" data-who="male"><img src="' + WHO.male.face + '" alt=""><span>도현<small>남성</small></span></button>' +
          '</div>' +
          '<button class="pillbtn" id="autoBox" type="button" title="20초 동안 입력이 없으면 상담실장이 들어갑니다">' +
            '<span class="cd"><svg viewBox="0 0 22 22"><circle class="bgc" cx="11" cy="11" r="9"></circle>' +
            '<circle class="fgc" id="cdRing" cx="11" cy="11" r="9"></circle></svg><b id="cdNum">20</b></span>' +
            '<span class="lbl">자동 수납</span>' +
          '</button>' +
          '<button class="pillbtn hide" id="hideBtn" type="button" aria-label="명운 상담실장 숨기기"><b>상담실장 숨기기</b> ✕</button>' +
        '</div>' +
        '<div class="askecho" id="askEcho"><b>🎙️</b><span id="askEchoTxt"></span></div>' +
        '<div class="dock" id="dock">' +
          '<span class="hint" id="dockHint">“가격 얼마예요?” · “올해 재물운” · “원장님 예약”</span>' +
          '<input id="askInput" type="text" placeholder="궁금한 것을 물어보세요" autocomplete="off">' +
          '<button class="mic" id="micBtn" type="button" aria-label="말로 묻기"><svg viewBox="0 0 24 24"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z"/></svg></button>' +
          '<button class="go" id="send" type="button" aria-label="보내기">↑</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="ms-toast" id="toast"></div>';
  shadow.appendChild(wrap);

  var $ = function (s) { return wrap.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(wrap.querySelectorAll(s)); };

  function firstName() { return WHO[cur].name; }
  function whoInfo() { return WHO[cur] || WHO.female; }
  function apiBase() {
    try {
      var v = (window.LLANO_API_BASE || (window.localStorage && localStorage.getItem('llanoApiBase')) || '').toString().trim();
      return (v || 'https://llano-api.djh22321.workers.dev').replace(/\/+$/, '');
    } catch (e) { return 'https://llano-api.djh22321.workers.dev'; }
  }

  /* ─────────── 배율·폭 클래스 (본 화면은 device-width 라 배율은 1) ─────────── */
  function layout() {
    var vw = window.innerWidth || 390, vh = window.innerHeight || 800;
    wrap.style.setProperty('--ms-vw', vw + 'px');
    wrap.style.setProperty('--ms-vh', vh + 'px');
    var c = wrap.classList;
    c.toggle('ms-short', vh <= 560);
    c.toggle('ms-w1024', vw <= 1024);
    c.toggle('ms-mob', vw <= 940);
    c.toggle('ms-w390', vw <= 390);
    placeTopbar();
  }
  /* 사이트의 머리글(상단 메뉴)을 가리지 않게 — 머리글 바로 아래에 비서 컨트롤을 둡니다. */
  function placeTopbar() {
    var tb = $('#topbar'); if (!tb) return;
    var hb = 0;
    try {
      var list = document.querySelectorAll('header, .hd, .site-head, .fam, .fam-bar');
      var lim = (window.innerHeight || 800) * 0.4;
      for (var i = 0; i < list.length; i++) {
        var r = list[i].getBoundingClientRect();
        if (r.height > 16 && r.bottom > 0 && r.bottom < lim && r.bottom > hb) hb = r.bottom;
      }
    } catch (e) {}
    var top = hb + 8, right = 14;
    /* 말풍선 바로 위에 붙여 '비서 패널의 머리' 처럼 보이게 */
    var bb = $('#bubble');
    if (bb) {
      var br = bb.getBoundingClientRect();
      if (br.width > 40 && br.height > 20) {
        top = br.top - 52;
        right = Math.max(8, Math.round((window.innerWidth || 390) - br.right));
      }
    }
    if (top < hb + 8) top = hb + 8;
    tb.style.top = Math.round(top) + 'px';
    tb.style.right = right + 'px';
  }
  function scheduleTopbar() {
    [60, 320, 700].forEach(function (ms) { setTimeout(function () { try { placeTopbar(); } catch (e) {} }, ms); });
  }
  var scT = null;
  window.addEventListener('scroll', function () {
    if (scT) return;
    scT = setTimeout(function () { scT = null; placeTopbar(); }, 160);
  }, { passive: true });
  layout();
  window.addEventListener('resize', function () { layout(); });
  window.addEventListener('orientationchange', function () { setTimeout(layout, 220); });

  /* ══════════════════════════════════════════════════════════════════
     성우 목소리 엔진 (/ai/tts-el) — 짧은 첫 구절 + 프리페치
     ══════════════════════════════════════════════════════════════════ */
  var VE = (function () {
    var st = {
      on: true, fails: 0, until: 0, buf: '', queue: [], pumping: false, tok: 0,
      actx: null, cur: null, onDrain: null, gender: 'female', ahead: 2, says: 0, plays: 0, lastErr: ''
    };
    function usable() { return !!st.on && Date.now() >= st.until && !(window.__mysFT && window.__mysFT.on()); }
    function ctx() {
      if (st.actx) return st.actx;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { st.actx = new AC(); } catch (e) { st.actx = null; }
      return st.actx;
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
          if (rest.length >= 42) { var sp = rest.lastIndexOf(' ', 42); cut = (sp > 16 ? sp + 1 : 42); }
          else break;
        }
        var piece = rest.slice(0, cut);
        rest = rest.slice(cut);
        if (piece.trim()) out.push(piece);
      }
      st.buf = rest;
      return out;
    }
    function halt() {
      st.tok++;
      st.buf = ''; st.queue.length = 0; st.pumping = false;
      try { if (st.cur) { var c = st.cur; st.cur = null; c.onended = null; c.stop(); } } catch (e) {}
    }
    function fetchSay(text, g) {
      st.says++;
      return fetch(apiBase() + '/ai/tts-el', {
        method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json' },
        /* 2026-12-12 — 남자 상담사는 기존 남자 AI 성우(oldtree), 여자는 각자 성우(miri 등)로 말합니다.
           동호님(명운사주 원장) 클론 목소리 'dongho' 는 원장님 전용이라 여기서는 보내지 않습니다.
           말 속도는 인사 mp3와 같은 0.85배속(차분하게). */
        body: JSON.stringify({ text: text.slice(0, 600), gender: g, voiceId: (g === 'male' ? 'oldtree' : (PCFG_PERSONA.voiceId || '')), speed: 0.85 })
      }).then(function (res) {
        if (!res.ok) {
          return res.json().catch(function () { return {}; }).then(function (j) {
            st.lastErr = String((j && (j.error || j.message)) || ('HTTP ' + res.status));
            if (j && j.error === 'BUDGET_EXCEEDED') st.until = Date.now() + 30 * 60 * 1000;
            if (j && j.error === 'TTS_KEY_MISSING') st.on = false;
            return null;
          });
        }
        return res.arrayBuffer().then(function (ab) {
          var c = ctx();
          if (!c || !c.decodeAudioData) return null;
          return c.decodeAudioData(ab).catch(function () { return null; });
        });
      }).catch(function (e) { st.lastErr = String((e && e.message) || e); return null; });
    }
    function ensure(item) {
      if (!item.p) item.p = fetchSay(item.t, item.g).then(function (b) { return b || fetchSay(item.t, item.g); });
      return item.p;
    }
    function prefetch() {
      for (var i = 0; i < st.ahead; i++) { var it = st.queue[i]; if (it && !it.p) ensure(it); }
    }
    function play(buf) {
      return new Promise(function (resolve) {
        var c = ctx();
        if (!c) { resolve('fail'); return; }
        try { if (c.state === 'suspended') { var p = c.resume(); if (p && p.catch) p.catch(function () {}); } } catch (e) {}
        try {
          var src = c.createBufferSource();
          src.buffer = buf; src.connect(c.destination);
          st.cur = src;
          src.onended = function () { if (st.cur === src) st.cur = null; resolve('ok'); };
          src.start(0); st.plays++;
        } catch (e) { resolve('fail'); }
      });
    }
    function drain() {
      if (st.queue.length || st.pumping) return;
      var f = st.onDrain; st.onDrain = null;
      if (f) { try { f(); } catch (e) {} }
    }
    function pump() {
      if (st.pumping || !st.queue.length) return;
      st.pumping = true;
      var tok = st.tok;
      (function loop() {
        if (tok !== st.tok) { st.pumping = false; return; }
        var item = st.queue[0];
        if (!item) { st.pumping = false; drain(); return; }
        ensure(item).then(function (buf) {
          if (tok !== st.tok) { st.pumping = false; return; }
          if (!buf) {
            st.queue.shift(); st.fails++;
            if (st.fails >= 2) { st.until = Date.now() + 10 * 60 * 1000; st.queue.length = 0; st.pumping = false; drain(); return; }
            loop(); return;
          }
          st.queue.shift();
          prefetch();
          play(buf).then(function (r) {
            if (tok !== st.tok) { st.pumping = false; return; }
            if (r === 'ok') { st.fails = 0; loop(); return; }
            st.fails++;
            if (st.fails >= 2) { st.until = Date.now() + 10 * 60 * 1000; st.queue.length = 0; st.pumping = false; drain(); return; }
            loop();
          });
        });
      })();
    }
    function enqueue(list, g) {
      var n = 0;
      list.map(clean).filter(Boolean).forEach(function (t) { st.queue.push({ t: t, g: g, p: null }); n++; });
      if (n) { prefetch(); pump(); }
    }
    return {
      usable: usable, unlock: unlock,
      busy: function () { return !!(st.cur || st.queue.length || st.pumping); },
      gender: function () { return st.gender; },
      stop: function () { halt(); },
      /* 스트리밍 응답 — 자막이 흘러오는 대로 문장·구절 단위로 읽습니다 */
      begin: function (g) {
        try { if (window.__mysFT && window.__mysFT.on()) { window.__mysFT.begin(); return; } } catch (e) {}
        try { if (window.ELTTS && window.ELTTS.stop) window.ELTTS.stop(); } catch (e) {}
        halt();
        st.gender = (g === 'male' || g === 'female') ? g : st.gender;
      },
      push: function (delta) {
        try { if (window.__mysFT && window.__mysFT.on()) { window.__mysFT.push(delta); return; } } catch (e) {}
        var d = String(delta || ''); if (!d) return;
        st.buf += d;
        var cut = split(st.buf, false);
        if (cut.length) enqueue(cut, st.gender);
      },
      end: function () {
        try { if (window.__mysFT && window.__mysFT.on()) { window.__mysFT.end(); return; } } catch (e) {}
        var rest = split(st.buf, true); if (rest.length) enqueue(rest, st.gender);
      },
      /* 한 번에 읽어 주기(인사·즉답) — 첫 구절을 최대한 빨리 띄웁니다 */
      say: function (text, g, done) {
        try {
          if (window.__mysFT && window.__mysFT.on()) {
            return window.__mysFT.say(text, g === 'male' ? 'male' : 'female', done);
          }
        } catch (e) {}
        if (!usable()) { if (done) done(false); return; }
        try { if (window.ELTTS && window.ELTTS.stop) window.ELTTS.stop(); } catch (e) {}
        halt();
        st.gender = (g === 'male' || g === 'female') ? g : st.gender;
        st.onDrain = function () { if (done) done(true); };
        var parts = split(clean(text), true);
        if (!parts.length) { st.onDrain = null; if (done) done(false); return; }
        enqueue(parts, st.gender);
      }
    };
  })();

  /* ══════════════════════════════════════════════════════════════════
     화면
     ══════════════════════════════════════════════════════════════════ */
  var typeTimer = null, cdTimer = null, lastAct = Date.now(), opened = false, autoHide = false;
  var IDLE_MS = 20000, CD = 2 * Math.PI * 9;

  function setMode(m) {
    var el = $('#vr'); if (!el) return;
    el.classList.toggle('greet', m === 'greet');
  }
  function cutOn() { var el = $('#vr'); if (el) el.classList.add('cut-on'); }
  function clearBubble() { var b = $('#bbTxt'); if (b) { b.textContent = ''; b.scrollTop = 0; } }
  function scrollBubble() { var b = $('#bbTxt'); if (b) b.scrollTop = b.scrollHeight; }

  function typeText(text, opts) {
    opts = opts || {};
    var box = $('#bbTxt'); if (!box) return Promise.resolve();
    clearTimeout(typeTimer);
    box.textContent = '';
    var span = document.createElement('span');
    var curEl = document.createElement('i');
    curEl.className = 'cur';
    box.appendChild(span); box.appendChild(curEl);
    cutOn(); touch();
    var full = String(text == null ? '' : text);
    return new Promise(function (res) {
      var i = 0, step = full.length > 200 ? 10 : 16;
      typeTimer = setInterval(function () {
        i += 1; span.textContent = full.slice(0, i);
        if (i % 16 === 0) scrollBubble();
        if (i >= full.length) {
          clearInterval(typeTimer); curEl.remove(); scrollBubble(); scheduleTopbar();
          if (opts.hold) setTimeout(res, opts.hold); else res();
        }
      }, step);
    });
  }
  function setHTML(html) {
    var box = $('#bbTxt'); if (!box) return;
    clearTimeout(typeTimer);
    box.innerHTML = html;
    scrollBubble();
    cutOn(); touch();
  }
  function chips(list) {
    var box = $('#bbChips'); if (!box) return;
    box.innerHTML = '';
    if (!list || !list.length) { box.hidden = true; return; }
    list.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = t;
      b.addEventListener('click', function () { ask(t, true); });
      box.appendChild(b);
    });
    box.hidden = false;
  }
  function acts(list) {
    var box = $('#bbActs'); if (!box) return;
    box.innerHTML = '';
    if (!list || !list.length) { box.hidden = true; return; }
    list.forEach(function (a) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = a.go ? 'go' : 'ghost'; b.textContent = a.label;
      b.addEventListener('click', function () { touch(); try { a.run(); } catch (e) {} });
      box.appendChild(b);
    });
    box.hidden = false;
  }
  function status(kind, text) {    var box = $('#bbStatus'), tx = $('#statusTxt');
    if (box) box.classList.toggle('busy', kind === 'think' || kind === 'speak');
    if (tx) tx.textContent = text || '말씀을 기다리고 있어요';
  }
  var echoTimer = null;
  function showEcho(text) {
    var box = $('#askEcho'), tx = $('#askEchoTxt');
    if (!box || !tx) return;
    tx.textContent = String(text || '').slice(0, 90);
    box.classList.add('on');
    clearTimeout(echoTimer);
    echoTimer = setTimeout(function () { box.classList.remove('on'); }, 5200);
  }
  var toastTimer = null;
  function toast(text) {
    var t = $('#toast'); if (!t) return;
    t.textContent = text; t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('on'); }, 3200);
  }

  /* ══════════════════════════════════════════════════════════════════
     자동 수납 (20초)
     ══════════════════════════════════════════════════════════════════ */
  function paintCd(left) {
    var n = $('#cdNum'), ring = $('#cdRing');
    if (!n || !ring) return;
    if (!autoHide) { n.textContent = 'OFF'; ring.style.strokeDashoffset = 0; return; }
    n.textContent = String(Math.max(0, Math.ceil(left / 1000)));
    ring.style.strokeDashoffset = String(CD * (1 - Math.max(0, left) / IDLE_MS));
  }
  function touch() { lastAct = Date.now(); paintCd(IDLE_MS); }
  function tickIdle() {
    if (!opened) return;
    var inp = $('#askInput');
    if (inp && document.activeElement === inp) lastAct = Date.now();
    if (VE.busy()) lastAct = Date.now();
    if (AI.s.state === 'connecting') lastAct = Date.now();
    var left = Math.max(0, IDLE_MS - (Date.now() - lastAct));
    paintCd(left);
    if (autoHide && left <= 0) minimize('auto');
  }
  setInterval(tickIdle, 220);

  /* ══════════════════════════════════════════════════════════════════
     영상 · 인물 전환
     ══════════════════════════════════════════════════════════════════ */
  function playVideos() {
    if (VIDEO_OK === false) { showPoster(); return; }
    ['#vm', '#vf'].forEach(function (sel) {
      var v = $(sel); if (!v) return;
      try { var p = v.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
    });
  }
  /* VP9 알파(투명) WebM 을 못 트는 브라우저(iOS 사파리 일부)는 누끼 PNG 로 대신 섭니다. */
  var VIDEO_OK = null;
  function detectVideo() {
    try {
      var v = document.createElement('video');
      VIDEO_OK = !!(v.canPlayType && v.canPlayType('video/webm; codecs="vp9"') !== '');
    } catch (e) { VIDEO_OK = false; }
    if (VIDEO_OK === false) showPoster();
    var vf = $('#vf');
    if (vf) vf.addEventListener('error', function () { VIDEO_OK = false; showPoster(); });
  }
  function showPoster() {
    var vm = $('#vm'), vf = $('#vf'), pf = $('#pf');
    if (vm) vm.style.display = 'none';
    if (vf) vf.style.display = 'none';
    if (pf) { pf.src = whoInfo().poster; pf.style.display = 'block'; }
  }
  function setWho(k, opts) {
    opts = opts || {};
    if (!WHO[k] || k === cur) { if (k) markWho(k); return; }
    cur = k;
    var W = whoInfo();
    markWho(k);
    var nm = $('#bbName'), role = $('#bbRole'), face = $('#bbFace');
    var fullName = function (X) { return X.full || (X.title ? X.title + ' (' + X.name + ')' : X.name); };
    if (nm) nm.textContent = fullName(W);
    if (role) role.textContent = W.sub;
    if (face) face.src = W.face;
    var vm = $('#vm'), vf = $('#vf'), pf = $('#pf');
    if (pf) pf.src = W.poster;
    if (vm && vf) {
      if (VIDEO_OK === false) { showPoster(); }
      else if (k === 'male') { vm.classList.add('on'); vf.classList.remove('on'); }
      else { vf.classList.add('on'); vm.classList.remove('on'); }
    }
    playVideos();
    if (AI.s.state === 'on') AI.s.restart = true;   /* 목소리·지시문이 바뀌므로 다음 질문에서 새 세션 */
    touch();
    if (!opts.silent) toast('명운 상담실장 ' + W.name + '(으)로 바뀌었습니다');
  }
  function markWho(k) {
    $$('#whoSwitch button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-who') === k); });
  }

  /* ══════════════════════════════════════════════════════════════════
     열기 / 숨기기 (요술 램프 줌)
     ══════════════════════════════════════════════════════════════════ */
  function isOpen() { return opened; }
  function greetingText() { return whoInfo().greet; }

  /* ── 인사 — 말과 글자를 같은 순간에 (2026-12-12 동호님) ──
     "간단하게 인사만 하고 '어떤 게 궁금하십니까' 이렇게만… 말하는 거하고 문자 찍는 거하고 동시에"
     · 상담실과 같은 성우 mp3 조각(날씨 + 이름)을 이어 붙여 재생하고, 소리 속도에 맞춰 글자가 찍힙니다.
     · 소리를 낼 수 없으면(자동으로 열린 화면·음소거·파일 없음) 예전처럼 글자만 찍어 막히지 않습니다. */
  function greetPartsLamp() {
    var male = (cur === 'male');
    var N = male ? { k: 'dohyeon', t: '도현입니다. 마음에 걸리는 일부터 천천히 짚어 드릴게요.' }
                 : { k: 'jiyun', t: '지윤입니다. 궁금하신 것부터 차분히 말씀해 주세요.' };
    var parts = [];
    var fl = null;
    try { if (window.M40LGreetFlavor) fl = window.M40LGreetFlavor(male ? 'male' : 'female'); } catch (e) { fl = null; }
    if (fl && fl.url) parts.push({ url: fl.url, text: fl.text });
    parts.push({ url: ROOT_URL + 'greet/n-' + N.k + '.mp3?v=20261212c', text: N.t });
    return { text: parts.map(function (p) { return p.text; }).join(' '), parts: parts };
  }

  function greetSay(fallback) {
    var G = null;
    try { G = greetPartsLamp(); } catch (e) { G = null; }
    var box = $('#bbTxt');
    var text = (G && G.text) ? G.text : String(fallback || '');
    var can = false;
    try { can = !!(box && G && G.parts && G.parts.length && window.ELTTS && typeof ELTTS.speakGreet === 'function'); } catch (e) { can = false; }
    if (!can) { typeText(text); return; }
    var started = false, plain = false, wd = null;
    function show(s, caret) {
      clearTimeout(typeTimer);
      box.textContent = s;
      if (caret) { var c = document.createElement('i'); c.className = 'cur'; box.appendChild(c); }
      scrollBubble(); cutOn(); touch();
    }
    function typeOnly() {
      if (plain) return;
      plain = true;
      if (wd) { clearTimeout(wd); wd = null; }
      typeText(text);
    }
    /* 소리가 나기까지 1.8초를 넘기면 글자로 먼저 안내합니다 */
    wd = setTimeout(function () { if (!started) typeOnly(); }, 1800);
    try {
      ELTTS.speakGreet(G.parts, function (s) {
        started = true;
        if (wd) { clearTimeout(wd); wd = null; }
        if (plain) return;
        show(s, true);
      }, function () {
        started = true;
        if (wd) { clearTimeout(wd); wd = null; }
        if (plain) return;
        show(text, false);
      }).then(function (ok) {
        if (wd) { clearTimeout(wd); wd = null; }
        if (!ok && !started) typeOnly();
      }).catch(function () { if (!started) typeOnly(); });
    } catch (e) { typeOnly(); }
  }

  function greet() {
    if (!opened) return;
    setMode('greet');
    cutOn();
    chips(null); acts(null);
    status('listen', '말씀을 기다리고 있어요');
    /* 2026-12-11 — 손님이 묻기 전에 길게 답하지 않습니다. 인사는 아래 짧은 한 문장이 전부입니다. */
    try { if (window.ELTTS && window.ELTTS.stop) window.ELTTS.stop(); } catch (e) {}
    greetSay(greetingText());
  }

  function openSecretary(opts) {
    opts = opts || {};
    if (opened) { touch(); return; }
    opened = true;
    try { clearTimeout(AI.s.closeT); AI.s.closeT = null; } catch (e) {}
    var el = $('#vr'), orb = $('#orb');
    var warp = el.querySelector('.warp');
    try {
      var r = orb ? orb.getBoundingClientRect() : { left: innerWidth - 80, top: innerHeight - 60, width: 60, height: 60 };
      el.style.setProperty('--ox', ((r.left + r.width / 2) / window.innerWidth * 100) + '%');
      el.style.setProperty('--oy', ((r.top + r.height / 2) / window.innerHeight * 100) + '%');
    } catch (e) {}
    el.classList.remove('cut-on', 'greet');
    setMode('greet');
    if (warp) {
      try {
        warp.style.transition = 'none';
        warp.style.transform = 'scale(.06)';
        warp.style.opacity = '0';
        warp.style.filter = 'blur(3px)';
      } catch (e) {}
    }
    void el.offsetWidth;
    var unfold = function () {
      try {
        if (warp) { warp.style.transition = ''; warp.style.transform = ''; warp.style.opacity = ''; warp.style.filter = ''; }
        wrap.classList.add('is-open');
        el.classList.add('on'); el.setAttribute('aria-hidden', 'false');
      } catch (e) {}
    };
    try {
      if (window.requestAnimationFrame) requestAnimationFrame(function () { requestAnimationFrame(unfold); });
      else setTimeout(unfold, 32);
    } catch (e) { unfold(); }
    playVideos();
    touch();
    placeTopbar();
    scheduleTopbar();
    var inp = $('#askInput'); if (inp) inp.value = '';
    if (!opts.silentGreet) setTimeout(greet, 480);
    /* 상담 음성이 살아 있으면 두 목소리가 겹치지 않게 잠시 멈춥니다 */
    try {
      if (typeof vxIsLive === 'function' && vxIsLive()) {
        if (typeof vxStop === 'function') vxStop(false);
        toast('명운 상담실장과 이야기하는 동안 상담 음성은 잠시 멈췄습니다');
      }
    } catch (e) {}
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
    var el = $('#vr');
    el.classList.remove('on', 'cut-on', 'greet');
    el.setAttribute('aria-hidden', 'true');
    el.dataset.state = 'idle';
    try { wrap.classList.remove('is-open'); } catch (e) {}
    try { VE.stop(); } catch (e) {}
    /* 세션은 바로 닫지 않습니다 — 5분 안에 다시 부르면 그대로 이어 씁니다(세션 생성 절약). */
    try {
      clearTimeout(AI.s.closeT);
      AI.s.closeT = setTimeout(function () { try { aiClose(); } catch (e) {} }, 5 * 60 * 1000);
    } catch (e) {}
    try {
      if (AI.s.cur && AI.s.cur.done) { var c = AI.s.cur; AI.s.cur = null; c.done('fail'); }
      busy = false;
    } catch (e) {}
    var body = $('#bbTxt');
    setTimeout(function () {
      if (opened) return;
      if (body) body.textContent = '';
      chips(null); acts(null);
      setMode('greet');
    }, 520);
    paintCd(IDLE_MS);
    if (reason === 'auto') toast('20초 동안 입력이 없어 상담실장이 들어갔어요 · 부르시면 다시 나옵니다');
  }

  /* ══════════════════════════════════════════════════════════════════
     바로가기
     ══════════════════════════════════════════════════════════════════ */
  function scrollToId(id) {
    var el = document.getElementById(id);
    if (!el) return;
    var top = el.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - 84;
    try { window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' }); }
    catch (e) { window.scrollTo(0, Math.max(0, top)); }
    var old = el.style.outline;
    el.style.outline = '3px solid rgba(180,134,27,.55)';
    el.style.outlineOffset = '6px';
    setTimeout(function () { el.style.outline = old || ''; el.style.outlineOffset = ''; }, 2400);
  }
  function navTo(id, label) {
    minimize('command');
    setTimeout(function () {
      scrollToId(id);
      if (label && window.mysToast) { try { mysToast(label); } catch (e) {} }
    }, 220);
  }
  function safe(fn) { try { if (typeof fn === 'function') return fn(); } catch (e) {} }

  var ACTS = {
    navProducts: function () { navTo('products', '상품과 가격으로 이동했어요'); },
    navGuide: function () { navTo('guide', '이용안내로 이동했어요'); },
    navTeachers: function () { navTo('m40', 'AI 선생님 10명으로 이동했어요'); },
    navForm: function () { navTo('free-saju', '사주풀이로 이동했어요. 이름과 생년월일을 넣어 주세요'); },
    navFortune: function () { navTo('fortune', '사주 결과표로 이동했어요'); },
    openChat: function () {
      minimize('command');
      setTimeout(function () {
        try {
          if (window.M40L && typeof window.M40L.open === 'function') { window.M40L.open(0, false, true); return; }
        } catch (e) {}
        safe(window.coreGo ? function () { window.coreGo('ai'); } : null);
      }, 220);
    },
    birth: function () {
      minimize('command');
      setTimeout(function () {
        try {
          if (typeof window.vxQuickOpen === 'function') { window.vxQuickOpen(); return; }
        } catch (e) {}
        navTo('free-saju', '이름과 생년월일을 넣어 주세요');
      }, 220);
    },
    printSample: function () {
      minimize('command');
      setTimeout(function () {
        try { if (typeof window.openA4SampleReport === 'function') { window.openA4SampleReport(); return; } } catch (e) {}
        navTo('products', '23쪽 샘플은 상품 카드에서 보실 수 있어요');
      }, 260);
    },
    book: function () {
      minimize('command');
      setTimeout(function () {
        try { if (typeof window.openPay === 'function') { window.openPay('1:1 전문가 전화 상담', 20000, 'call'); return; } } catch (e) {}
        navTo('products', '원장님 상담 예약은 상품 카드에서 하실 수 있어요');
      }, 260);
    },
    payChat: function () {
      minimize('command');
      setTimeout(function () {
        try { if (typeof window.openPay === 'function') { window.openPay('24시간 AI 채팅 상담 (9,900원)', 9900, 'chat'); return; } } catch (e) {}
        navTo('products', 'AI 상담 신청은 상품 카드에서 하실 수 있어요');
      }, 260);
    },
    payReport: function () {
      minimize('command');
      setTimeout(function () {
        try { if (typeof window.openPay === 'function') { window.openPay('심층 사주 분석 리포트', 19000, 'report'); return; } } catch (e) {}
        navTo('products', '리포트 신청은 상품 카드에서 하실 수 있어요');
      }, 260);
    },
    share: function () { minimize('command'); setTimeout(function () { safe(window.shareSite); }, 240); },
    /* 실시간 연결이 막힌 곳에서는 화면의 상담창이 계산된 원국으로 바로 답합니다. */
    askChat: function (text) {
      minimize('command');
      setTimeout(function () {
        try {
          var inp = document.getElementById('chatInput');
          if (inp && typeof window.sendChat === 'function') {
            inp.value = String(text || '');
            window.sendChat();
            scrollToId('fortune');
            return;
          }
        } catch (e) {}
        ACTS.navFortune();
      }, 260);
    }
  };

  /* ══════════════════════════════════════════════════════════════════
     즉답 지식 (화면의 실제 값) — 상품·가격·예약·입금·바로가기
     ══════════════════════════════════════════════════════════════════ */
  var PRICE = '24시간 AI 상담 <b>9,900원</b> · 심층 리포트 A4 23쪽 <b>19,000원</b> · 1:1 전화 10분 <b>20,000원</b> / 30분 <b>40,000원</b> / 60분 <b>70,000원</b>';

  function hasBirth() {
    try { if (typeof state !== 'undefined' && state && state.last) return true; } catch (e) {}
    try { if (localStorage.getItem('mys_birth_v1')) return true; } catch (e) {}
    return false;
  }

  var KB = [
    { k: 'hello', re: /^(안녕|하이|반가|헬로|hello|hi)\b/i, build: function () {
        return {
          say: '네, 안녕하세요. 명운사주 명운 상담실장 ' + firstName() + '입니다. 사주 상품 안내부터 바로가기까지 도와드릴게요.',
          html: '네, 안녕하세요. 명운사주 <b>명운 상담실장 ' + firstName() + '</b>입니다.<br>무엇이 궁금하신가요? 아래에서 바로 눌러 보셔도 됩니다.',
          chips: ['가격 안내', 'AI 상담', '23쪽 리포트', '원장님 예약']
        };
      } },
    { k: 'price', re: /가격|얼마|비용|요금|금액|단가|가격표|비싸|싸/, build: function () {
        return {
          say: '24시간 AI 상담은 9,900원, A4 23쪽 심층 리포트는 19,000원입니다. 1:1 전화 상담은 10분 20,000원, 30분 40,000원, 60분 70,000원이에요.',
          html: PRICE + '<br><span style="font-size:11.5px;color:#8C7A5E">기본 사주풀이(원국·오행·6가지 해석)는 그냥 보실 수 있어요. 가족은 2인부터 1인당 30% 할인입니다.</span>',
          acts: [{ label: '상품 자세히 보기', go: 1, run: ACTS.navProducts }, { label: 'AI 상담 신청', run: ACTS.payChat }],
          chips: ['가족 할인', '리포트 구성']
        };
      } },
    { k: 'sale', re: /할인|가족|2인|두\s*분|쿠폰|이벤트|특가|라노마켓/, build: function () {
        return {
          say: '가족은 두 분부터 한 분당 30퍼센트 할인돼서 AI 상담 6,900원, 리포트 13,000원입니다. 라노마켓에서 1~2만 원대 상품을 사면 이 사이트에 쓸 수 있는 50퍼센트 쿠폰도 드려요.',
          html: '👨‍👩‍👧 <b>가족 2인~</b> — 1인당 30% 할인 (AI 상담 <b>6,900원</b> · A4 PDF <b>13,000원</b>)<br>🎟️ <b>라노마켓</b> 1~2만 원대 상품 구매 → 사주 <b>50% 1회용 쿠폰</b> + 라노 리포트 1건 증정',
          acts: [{ label: '이용안내 보기', go: 1, run: ACTS.navGuide }],
          chips: ['가격 안내', '쿠폰 사용법']
        };
      } },
    { k: 'report', re: /리포트|pdf|23쪽|십칠|프린트|출력|자료|보고서/i, build: function () {
        return {
          say: '심층 리포트는 A4 23쪽이에요. 성격과 총론부터 연도별 운세, 직업과 재물, 지금 할 일까지 담겨 있습니다. 결제 전에 이하준 예시 리포트로 전체를 그대로 보실 수 있어요.',
          html: '🖨️ <b>심층 사주 분석 리포트 · A4 23쪽 · 19,000원</b><br>성격·총론 · 연도별 운세 · 직업·재물 · 지금 할 일까지 한 권으로 정리합니다.<br><span style="font-size:11.5px;color:#8C7A5E">결제 전에 <b>이하준 예시 리포트(23쪽 전체)</b>를 그대로 확인하실 수 있어요.</span>',
          acts: [{ label: '23쪽 샘플 보기', go: 1, run: ACTS.printSample }, { label: '리포트 신청', run: ACTS.payReport }],
          chips: ['가격 안내']
        };
      } },
    { k: 'call', re: /전화|통화|예약|원장님|원장|1:1|일대일|직접\s*상담/, build: function () {
        return {
          say: '원장님 직접 상담은 매일 열 시부터 여덟 시까지 예약받습니다. 10분 20,000원, 30분 40,000원, 60분 가족사주 70,000원이에요.',
          html: '📞 <b>명운 원장님 1:1 상담</b> — 매일 <b>10:00~20:00</b><br>10분 <b>20,000원</b> · 30분 <b>40,000원</b> · 60분 가족사주 <b>70,000원</b><br><span style="font-size:11.5px;color:#8C7A5E">예약 화면에서 날짜와 시간을 고르면 그 시간이 잠깁니다.</span>',
          acts: [{ label: '예약 신청하기', go: 1, run: ACTS.book }, { label: '이용안내', run: ACTS.navGuide }],
          chips: ['가격 안내', 'AI 상담']
        };
      } },
    { k: 'ai', re: /(ai|에이아이).*(상담|채팅|선생|수제자)|수제자|24시간|채팅\s*상담|선생님|상담사/i, build: function () {
        return {
          say: '24시간 AI 수제자는 원장님이 102시간 직강한 통변 비법을 그대로 배운 열 분의 선생님이에요. 생년월일만 넣으면 지금 바로 음성과 문자로 상담하실 수 있습니다.',
          html: '🎙️ <b>명운 원장님이 비법을 전수한 AI 수제자 10인</b><br>연애·결혼·직장·돈·자녀·건강·시험·이사까지 고민에 맞는 선생님이 <b>24시간</b> 음성·문자로 답합니다.<br><span style="font-size:11.5px;color:#8C7A5E">생년월일 5초 입력 → 만세력·오행 계산 → 바로 상담.</span>',
          acts: [{ label: 'AI 상담 시작', go: 1, run: ACTS.openChat }, { label: '선생님 10명 보기', run: ACTS.navTeachers }],
          chips: ['생년월일 넣기', '가격 안내']
        };
      } },
    { k: 'pay', re: /입금|계좌|무통장|결제|카카오뱅크|이체|입금자/, build: function () {
        return {
          say: '신청서를 접수하시면 그 자리에서 입금 계좌를 크게 안내해 드려요. 카카오뱅크 계좌이고, 입금자명이 접수한 이름과 같아야 자동으로 확인됩니다.',
          html: '💳 <b>무통장 입금</b> — 신청을 마치면 <b>그 화면에서 바로</b> 계좌를 안내합니다. (카카오뱅크 · 예금주 임동호)<br><span style="font-size:11.5px;color:#8C7A5E">입금자명이 접수한 이름과 같아야 자동 승인됩니다. 다르면 문의 <b>llanodiscovery@naver.com</b></span>',
          acts: [{ label: 'AI 상담 신청', go: 1, run: ACTS.payChat }, { label: '리포트 신청', run: ACTS.payReport }]
        };
      } },
    { k: 'how', re: /이용\s*방법|어떻게|절차|순서|시작|방법|사용법/, build: function () {
        return {
          say: '이름과 생년월일, 태어난 시간을 넣고 사주풀이를 시작하시면 원국과 오행, 여섯 가지 해석이 바로 나옵니다. 그다음 궁금한 점은 AI 상담으로 이어서 물으시면 돼요.',
          html: '<b>1</b> 이름·생년월일·태어난 시간 입력 → 사주풀이<br><b>2</b> 원국·오행과 6가지 해석(재물·직업·연애·올해·보완) 확인<br><b>3</b> 궁금한 점은 AI 상담, 더 깊게는 23쪽 리포트나 전화 상담',
          acts: [{ label: '사주풀이 시작', go: 1, run: ACTS.navForm }, { label: 'AI 상담', run: ACTS.openChat }]
        };
      } },
    { k: 'hours', re: /운영|몇\s*시|영업|언제|시간\s*되|24시/, build: function () {
        return {
          say: 'AI 상담은 24시간 언제든 되고, 원장님 전화 상담은 매일 열 시부터 여덟 시까지 예약받습니다.',
          html: '⏰ <b>AI 상담</b> 24시간 · <b>원장님 전화 상담</b> 매일 10:00~20:00 (예약제)',
          acts: [{ label: '예약 신청', go: 1, run: ACTS.book }]
        };
      } },
    { k: 'refund', re: /환불|취소|변경|문의|고객센터/, build: function () {
        return {
          say: '결제 전 취소나 일정 변경은 문의 메일로 남겨 주시면 확인해 드릴게요. 전화 상담 일정은 예약 화면에서 다시 잡으실 수 있습니다.',
          html: '✉️ 결제 전 취소·일정 변경은 <b>llanodiscovery@naver.com</b> 으로 알려 주시면 확인해 드립니다.<br>전화 상담 일정은 예약 화면에서 다시 고르실 수 있어요.',
          acts: [{ label: '예약 신청', go: 1, run: ACTS.book }]
        };
      } },
    { k: 'company', re: /사업자|회사|법인|이메일|메일|연락처|대표자/, build: function () {
        return {
          say: '명운사주는 라노에서 운영하고, 사업자등록번호는 549-08-03264입니다. 사업장 주소는 서울특별시 강남구 언주로134길 18, 5층 가141호입니다. 문의는 llano discovery 네이버 메일로 주시면 됩니다.',
          html: '<b>라노</b> · 사업자등록번호 <b>549-08-03264</b> · 대표 임동호<br>사업장 서울특별시 강남구 언주로134길 18, 5층 가141호(논현동, 신승빌딩)<br>문의 <b>llanodiscovery@naver.com</b>',
          chips: ['이용안내']
        };
      } },
    { k: 'birth', re: /생년월일|태어난|입력|사주\s*넣|만세력/, build: function () {
        return {
          say: '생년월일과 태어난 시간만 넣으면 됩니다. 다섯 초면 끝나요.',
          html: '생년월일과 태어난 시간만 넣으면 <b>5초</b>면 끝납니다.<br>시간을 모르시면 ‘모름’을 골라 주세요.',
          acts: [{ label: '생년월일 넣기', go: 1, run: ACTS.birth }]
        };
      } },
    { k: 'nav', re: /어디|위치|바로가기|이동|메뉴|찾아|가고\s*싶/, build: function () {
        return {
          say: '어디로 안내해 드릴까요? 상품과 가격, AI 선생님 열 명, 프린트 자료, 원장님 예약, 이용안내로 바로 가실 수 있어요.',
          html: '어디로 안내해 드릴까요?',
          chips: ['상품·가격', 'AI 선생님 10명', '프린트 자료', '원장님 예약', '이용안내']
        };
      } },
    { k: 'thanks', re: /고마|감사|땡큐|thank/i, build: function () {
        return { say: '천천히 보시고, 또 궁금하시면 언제든 불러 주세요.', html: '천천히 보시고, 또 궁금하시면 언제든 불러 주세요 😊', chips: ['가격 안내', '원장님 예약'] };
      } },
    { k: 'bye', re: /잘\s*있|안녕히|그만|끝낼|나갈/, build: function () {
        return { say: '네, 편히 계세요. 필요하실 때 다시 불러 주세요.', html: '네, 편히 계세요. 필요하실 때 다시 불러 주세요.', bye: true };
      } }
  ];
  /* 칩 이름 → 같은 즉답으로 */
  var CHIP_MAP = {
    '상품·가격': '가격 안내', 'AI 선생님 10명': 'ai', '프린트 자료': '리포트',
    '원장님 예약': '원장님 예약', '이용안내': '운영시간', '가족 할인': '가족 할인',
    '리포트 구성': '리포트', '쿠폰 사용법': '쿠폰', '생년월일 넣기': '생년월일', 'AI 상담': 'ai'
  };

  function matchKB(text) {
    var t = String(text || '').trim();
    if (!t) return null;
    if (/^상품·가격$/.test(t)) return KB[1];
    if (/^프린트 자료$/.test(t)) return KB[3];
    if (/^원장님 예약$/.test(t)) return KB[4];
    if (/^이용안내$/.test(t)) return KB[8];
    if (/^AI 선생님 10명$/.test(t)) return KB[5];
    if (/^가족 할인$/.test(t)) return KB[2];
    if (/^리포트 구성$/.test(t)) return KB[3];
    if (/^쿠폰/.test(t)) return KB[2];
    if (/^생년월일 넣기$/.test(t)) return KB[12];
    if (/^가격 안내$/.test(t)) return KB[1];
    if (/^AI 상담$/.test(t)) return KB[5];
    for (var i = 0; i < KB.length; i++) { if (KB[i].re.test(t)) return KB[i]; }
    return null;
  }
  /* 사주 자체를 묻는 말 — 즉답 대신 AI 선생님에게 */
  function isSajuQuestion(t) {
    return /사주|운세|궁합|재물|재회|연애|결혼|배우자|인연|직장|이직|취업|사업|창업|건강|올해|내년|대운|세운|자녀|아이|부모|시험|자격|이사|이혼|복|기운|오행|풀이|봐\s*줘|어때|어떨까|될까|궁금/.test(String(t || ''));
  }

  function reply(a) {
    if (!a) return;
    if (a.html) setHTML(a.html); else if (a.say) typeText(a.say);
    chips(a.chips || null);
    acts(a.acts || null);
    scheduleTopbar();
    status('speak', '말하고 있어요');
    VE.say(a.say || '', whoInfo().voice, function () {
      if (opened) status('listen', '말씀을 기다리고 있어요');
    });
    if (a.bye) setTimeout(function () { if (opened) minimize('command'); }, 2200);
  }

  function fallbackAnswer(text) {
    var b = hasBirth();
    if (b) {
      return {
        say: '지금은 제 음성 연결이 잠시 막혀 있어서, 계산된 원국 그대로 선생님이 바로 답해 드리게 넘겨 드릴게요. 화면 아래 상담창에서 이어서 보세요.',
        html: '제 실시간 연결이 잠시 막혀 있어서, <b>계산된 원국 그대로</b> 선생님이 답하실 수 있게 넘겨 드릴게요.<br>아래 상담창에서 이어서 확인하실 수 있습니다.',
        acts: [{ label: '상담창으로 가기', go: 1, run: function () { ACTS.askChat(text); } }]
      };
    }
    return {
      say: b
        ? '그 부분은 지금 계산된 원국으로 선생님이 직접 읽어 드리는 게 정확해요. 아래 상담실로 들어오시면 이어서 봐 드릴게요.'
        : '그건 생년월일이 있어야 정확히 봐 드릴 수 있어요. 다섯 초면 넣으실 수 있으니 지금 넣어 보시겠어요?',
      html: b
        ? '지금 계산된 원국으로는 <b>서연 선생님</b>이 직접 읽어 드리는 게 가장 정확해요.<br>상담실로 들어오시면 방금 보신 사주 그대로 이어서 봐 드립니다.'
        : '사주 풀이는 <b>생년월일과 태어난 시간</b>이 있어야 정확히 봐 드릴 수 있어요.<br>5초면 넣으실 수 있습니다.',
      acts: b
        ? [{ label: '선생님과 이어서 상담', go: 1, run: ACTS.openChat }, { label: '23쪽 리포트', run: ACTS.navProducts }]
        : [{ label: '생년월일 넣기', go: 1, run: ACTS.birth }, { label: '선생님 10명 보기', run: ACTS.navTeachers }]
    };
  }

  /* ══════════════════════════════════════════════════════════════════
     실시간 AI (텍스트 질문 → 자막 → 성우 목소리)
     · OpenAI 음성 트랙은 재생 전에 disabled — 들리는 소리는 /ai/tts-el 하나뿐입니다.
     ══════════════════════════════════════════════════════════════════ */
  var AI = {
    s: {
      state: 'off', pc: null, dc: null, ws: null, mode: '', tok: '', model: '', turns: 0, limit: null,
      lastErr: '', restart: false, gen: 0, started: false, cur: null, getNext: true
    }
  };
  function aiReset() {
    var s = AI.s;
    try { if (s.dc) s.dc.close(); } catch (e) {}
    try { if (s.pc) s.pc.close(); } catch (e) {}
    try { if (s.ws && s.ws.readyState < 2) { s.ws.onclose = null; s.ws.close(); } } catch (e) {}
    s.pc = null; s.dc = null; s.ws = null; s.mode = ''; s.state = 'off'; s.started = false; s.tok = '';
  }
  function aiClose() {
    try { clearTimeout(AI.s.closeT); AI.s.closeT = null; } catch (e) {}
    aiReset();
    try { VE.stop(); } catch (e) {}
  }

  function aiPlan() {
    try { if (typeof memberIsAdmin === 'function' && memberIsAdmin()) return 'admin'; } catch (e) {}
    try { if (typeof MEMBER !== 'undefined' && MEMBER && MEMBER.user && MEMBER.user.plan === 'member') return 'member'; } catch (e) {}
    return 'guest';
  }
  function aiName() {
    try { var n = (typeof state !== 'undefined' && state && state.last && state.last.name) || ''; return (n && n !== '고객') ? n : ''; } catch (e) { return ''; }
  }
  function aiContext() {
    var guide = [
      '[이 화면 — 명운사주(myeongunsaju.com) 메인]',
      '너는 명운사주의 "명운 상담실장"이다(1번 상담사 서연과 다른 사람). 방문자의 사주 질문에 짧게 답하고, 상품·가격·바로가기는 아래 값만 말한다.',
      '상품: 24시간 AI 사주 상담 9,900원(1회), 심층 사주 분석 리포트 A4 23쪽 19,000원, 1:1 전화 10분 20,000원·30분 40,000원·60분 70,000원.',
      '가족은 2인부터 1인당 30% 할인(AI 6,900원·PDF 13,000원). 무통장 계좌는 신청 완료 직후 안내. 문의 llanodiscovery@naver.com.',
      'AI 상담은 24시간, 원장님 전화 상담은 매일 10:00~20:00 예약제.',
      '바로가기: AI 선생님 10명, 프린트 자료(23쪽), 원장님 예약, 이용안내, 사주풀이.',
      '가격·계좌·일정은 위 값에서 벗어나 말하지 않는다.'
    ].join('\n');
    var ctx = '';
    try { if (typeof vrtContext === 'function') ctx = String(vrtContext() || ''); } catch (e) { ctx = ''; }
    return guide + (ctx ? ('\n\n[의뢰인 원국 — 이 값만 근거로 사주를 말한다]\n' + ctx)
      : '\n\n[의뢰인 원국] 아직 생년월일을 넣지 않았다. 사주 질문이 오면 먼저 생년월일을 넣어 달라고 정중히 안내한다.');
  }
  function aiWaitIce(pc, ms) {
    return new Promise(function (resolve) {
      var done = false;
      var fin = function () { if (done) return; done = true; try { pc.removeEventListener('icegatheringstatechange', chk); } catch (e) {} resolve(); };
      var chk = function () { if (pc.iceGatheringState === 'complete') fin(); };
      try { pc.addEventListener('icegatheringstatechange', chk); } catch (e) {}
      setTimeout(fin, ms || 2200);
    });
  }
  function aiSend(obj) {
    try {
      if (AI.s.mode === 'ws' && AI.s.ws && AI.s.ws.readyState === 1) { AI.s.ws.send(JSON.stringify(obj)); return true; }
      if (AI.s.dc && AI.s.dc.readyState === 'open') { AI.s.dc.send(JSON.stringify(obj)); return true; }
    } catch (e) {}
    return false;
  }

  /* ── 연결 ①: WebSocket (443 하나로 붙음 — UDP/ICE 가 막힌 망에서도 가장 잘 붙습니다) ── */
  function aiWs(token, model) {
    return new Promise(function (resolve, reject) {
      var ws;
      try {
        ws = new WebSocket('wss://api.openai.com/v1/realtime?model=' + encodeURIComponent(model || 'gpt-realtime-mini'),
          ['realtime', 'openai-insecure-api-key.' + token]);
      } catch (e) { reject(e); return; }
      var done = false;
      var timer = setTimeout(function () { if (!done) { done = true; try { ws.close(); } catch (e) {} reject(new Error('ws-timeout')); } }, 8000);
      ws.addEventListener('open', function () {
        if (done) return;
        done = true; clearTimeout(timer);
        AI.s.ws = ws; AI.s.mode = 'ws';
        resolve(true);
      });
      ws.addEventListener('message', function (e) {
        var ev = null;
        try { ev = JSON.parse(e.data); } catch (x) { return; }
        aiEvent(ev);
      });
      ws.addEventListener('error', function () { if (!done) { done = true; clearTimeout(timer); reject(new Error('ws-error')); } });
      ws.addEventListener('close', function (e) {
        if (!done) { done = true; clearTimeout(timer); reject(new Error('ws-close ' + ((e && e.code) || '') + ' ' + ((e && e.reason) || ''))); }
        else if (AI.s.state === 'on' && AI.s.mode === 'ws') { aiReset(); }
      });
    });
  }
  /* ── 연결 ②: WebRTC (ICE 가 되는 망에서는 지연이 가장 짧습니다) ── */
  async function aiWebrtc(token) {
    var pc = new RTCPeerConnection({
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
        { urls: 'stun:stun.cloudflare.com:3478' }
      ]
    });
    AI.s.pc = pc;
    pc.addTransceiver('audio', { direction: 'recvonly' });
    pc.ontrack = function (e) { try { if (e.track) e.track.enabled = false; } catch (x) {} };  /* ① OpenAI 음성은 절대 재생하지 않음 */
    var dc = pc.createDataChannel('oai-events');
    AI.s.dc = dc;
    dc.addEventListener('message', function (e) {
      var ev = null;
      try { ev = JSON.parse(e.data); } catch (x) { return; }
      aiEvent(ev);
    });
    await pc.setLocalDescription(await pc.createOffer());
    await aiWaitIce(pc, 3200);
    var sdp = (pc.localDescription && pc.localDescription.sdp) || '';
    if (!/a=candidate:/.test(sdp)) throw new Error('no-ice');
    var res = null;
    try {
      res = await fetch('https://api.openai.com/v1/realtime/calls', {
        method: 'POST', body: sdp,
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/sdp' }
      });
    } catch (x) { res = null; }
    if (!res || !res.ok) {
      res = await fetch(apiBase() + '/ai/realtime-sdp', {
        method: 'POST', body: sdp,
        headers: { 'Content-Type': 'application/sdp', 'X-RT-Token': token }
      });
    }
    if (!res || !res.ok) throw new Error('sdp');
    await pc.setRemoteDescription({ type: 'answer', sdp: await res.text() });
    await new Promise(function (ok, bad) {
      var t0 = Date.now();
      (function tick() {
        if (AI.s.dc && AI.s.dc.readyState === 'open') return ok();
        if (Date.now() - t0 > 5000) return bad(new Error('dc'));
        setTimeout(tick, 120);
      })();
    });
    AI.s.mode = 'webrtc';
  }

  async function aiConnect() {
    if (AI.s.state === 'on' && !AI.s.restart) return true;
    if (AI.s.state === 'connecting') return false;
    if (AI.s.blocked && Date.now() < AI.s.blocked) return false;
    aiReset();
    AI.s.state = 'connecting';
    try {
      var W = whoInfo();
      var body = {
        site: 'saju', plan: aiPlan(), name: aiName(), contextText: aiContext(),
        greeting: '', noGreet: true, speed: 1.08,
        counselor: { name: W.cname, gender: (W.gender === 'male' ? '남' : '여'), age: W.age, field: W.field, tone: W.tone }
      };
      var r = await fetch(apiBase() + '/ai/realtime-session', {
        method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      var j = await r.json().catch(function () { return {}; });
      if (!j || !j.ok || !j.clientSecret || !j.clientSecret.value) {
        var why = (j && (j.error || j.message)) || 'session';
        if (why === 'DAILY_LIMIT' || why === 'RATE_LIMIT') { try { AI.s.blocked = Date.now() + 10 * 60 * 1000; } catch (e) {} }
        throw new Error(why);
      }
      AI.s.tok = j.clientSecret.value;
      AI.s.model = j.model || '';
      AI.s.limit = j.limits || null;
      AI.s.turns = 0;

      /* 1순위 WebRTC — 지연이 가장 짧습니다(보통 1초 안에 붙습니다). */
      try { await aiWebrtc(AI.s.tok); AI.s.state = 'on'; AI.s.restart = false; return true; }
      catch (e1) { AI.s.lastErr = String((e1 && e1.message) || e1); }
      /* 2순위 WebSocket — UDP/ICE 가 막힌 망에서도 443 하나로 붙습니다. */
      try { await aiWs(AI.s.tok, AI.s.model); AI.s.state = 'on'; AI.s.restart = false; return true; }
      catch (e2) { AI.s.lastErr = String((e2 && e2.message) || e2); }
      throw new Error(AI.s.lastErr || 'connect');
    } catch (e) {
      AI.s.lastErr = String((e && e.message) || e);
      aiReset();
      return false;
    }
  }

  function aiAskStream(text, h) {
    return new Promise(function (resolve) {
      var live = (AI.s.mode === 'ws' && AI.s.ws && AI.s.ws.readyState === 1) ||
                 (AI.s.dc && AI.s.dc.readyState === 'open');
      if (!live) { resolve('fail'); return; }
      var q = ++AI.s.gen;
      AI.s.cur = { q: q, h: h, done: resolve, t0: Date.now(), started: false, text: '' };
      var ok = aiSend({ type: 'conversation.item.create', item: { type: 'message', role: 'user', content: [{ type: 'input_text', text: text }] } }) &&
               aiSend({ type: 'response.create', response: { output_modalities: ['audio'] } });
      if (!ok) { AI.s.cur = null; resolve('fail'); return; }
      setTimeout(function () {
        var c = AI.s.cur;
        if (c && c.q === q && !c.started && !c.text) { AI.s.cur = null; resolve('fail'); }
      }, 9000);
      /* 안전장치 — 응답이 중간에 끊기면 30초 뒤 풀어 줍니다(다음 질문이 막히지 않게) */
      setTimeout(function () {
        var c = AI.s.cur;
        if (c && c.q === q) { AI.s.cur = null; resolve('ok'); }
      }, 30000);
    });
  }

  function aiEvent(ev) {
    var t = ev && ev.type, c = AI.s.cur;
    if (!t) return;
    if (t === 'error') { AI.s.lastErr = String((ev.error && (ev.error.message || ev.error.code)) || 'error'); return; }
    if (t === 'response.created') {
      if (!c) return;
      c.started = true; AI.s.started = true;
      c.text = '';
      setHTML('<span class="cur"></span>');
      var box = $('#bbTxt');
      if (box) { box.innerHTML = '<span></span><i class="cur"></i>'; }
      status('speak', '답하고 있어요');
      VE.begin(whoInfo().voice);
      return;
    }
    if (t === 'response.output_audio_transcript.delta' || t === 'response.audio_transcript.delta') {
      if (!c) return;
      var d = String(ev.delta || '');
      c.text += d;
      VE.push(d);
      var box = $('#bbTxt');
      if (box) {
        var sp = box.querySelector('span');
        if (sp) sp.textContent = c.text; else box.textContent = c.text;
        box.scrollTop = box.scrollHeight;
      }
      return;
    }
    if (t === 'response.output_audio_transcript.done' || t === 'response.audio_transcript.done') {
      if (c && ev.transcript) {
        c.text = String(ev.transcript);
        var box = $('#bbTxt');
        if (box) { clearTimeout(typeTimer); box.textContent = c.text; }
      }
      VE.end();
      return;
    }
    if (t === 'response.done') {
      VE.end();
      if (!c) return;
      var cc = c; AI.s.cur = null;
      var box = $('#bbTxt');
      if (box) { var curEl = box.querySelector('.cur'); if (curEl) curEl.remove(); }
      AI.s.turns += 1;
      status('listen', '말씀을 기다리고 있어요');
      /* 이어서 물어보실 수 있게 칩 */
      chips(['가격 안내', '원장님 예약', '23쪽 리포트']);
      if (cc.text && String(cc.text).trim()) {
        acts([{ label: 'AI 상담실에서 더 깊이', go: 1, run: ACTS.openChat }, { label: '사주풀이 보기', run: ACTS.navFortune }]);
      } else {
        acts(null);
      }
      cc.done('ok');
      if (AI.s.turns >= 4 && aiPlan() === 'guest') {
        setTimeout(function () {
          if (!opened) return;
          VE.say('상담실장 안내는 여기까지입니다. 선생님 상담으로 이어 가실까요?', whoInfo().voice);
          chips(['AI 상담 신청', '가격 안내']);
        }, 1400);
      }
      return;
    }
  }

  /* ══════════════════════════════════════════════════════════════════
     질문 처리
     ══════════════════════════════════════════════════════════════════ */
  var busy = false;
  function ask(text, fromChip) {
    text = String(text || '').trim();
    if (!text || busy) return;
    /* 2026-12-12 동호님 지시 — “들어가·숨어”라고 하면 말로 바로 들어가고, “자연아”는 부르는 말입니다. */
    if (isHidePhrase(text)) { hideByVoice(); return; }
    if (isWakePhrase(text) && !stripWake(text)) { touch(); setMode('greet'); status('listen', '네, 말씀하세요'); return; }
    touch();
    var inp = $('#askInput'); if (inp) inp.value = '';
    showEcho(text);
    setMode('chat');

    var hit = matchKB(text);
    if (hit && !(hit.k === 'hello' && isSajuQuestion(text))) {
      try { var a = hit.build(text); reply(a); } catch (e) {}
      return;
    }
    /* 사주 질문인데 생년월일이 없으면 — AI 가 지어내지 않게 여기서 먼저 안내합니다. */
    if (isSajuQuestion(text) && !hasBirth()) {
      reply(fallbackAnswer(text));
      return;
    }
    /* 사주 질문·모르는 질문 → 실시간 AI (없으면 안내 문구) */
    /* 🧪 무료 테스트 모드(관리자 로그인) — 실시간음성 대신 0원 텍스트 대화 */
    if (FT.on()) {
      busy = true;
      status('think', '생각하고 있어요…');
      typeText('잠깐만요, ' + (isSajuQuestion(text) ? '사주를 펴서 볼게요.' : '확인해 볼게요.'), { hold: 60 });
      FT.ask(text, aiContext(), { name: whoInfo().cname }).then(function (rep) {
        busy = false;
        typeText(rep);
        chips(['가격 안내', '원장님 예약', '23쪽 리포트']);
        status('speak', '말하고 있어요');
        FT.say(rep, whoInfo().voice, function () { if (opened) status('listen', '말씀을 기다리고 있어요'); });
      }).catch(function (e) {
        busy = false;
        var fb = fallbackAnswer(text);
        reply(fb);
      });
      return;
    }
    busy = true;
    status('think', '생각하고 있어요…');
    typeText('잠깐만요, ' + (isSajuQuestion(text) ? '사주를 펴서 볼게요.' : '확인해 볼게요.'), { hold: 60 });
    (async function () {
      var ok = false;
      try { ok = await aiConnect(); } catch (e) { ok = false; }
      if (!ok) {
        busy = false;
        var fb = fallbackAnswer(text);
        reply(fb);
        if (hasBirth()) setTimeout(function () { if (opened) ACTS.askChat(text); }, 3000);
        return;
      }
      var res = await aiAskStream(text, {});
      busy = false;
      if (res !== 'ok') {
        try { aiReset(); } catch (e) {}
        var fb2 = fallbackAnswer(text);
        reply(fb2);
        if (hasBirth()) setTimeout(function () { if (opened) ACTS.askChat(text); }, 3000);
      }
    })();
  }

  /* ══════════════════════════════════════════════════════════════════
     마이크 (말로 묻기 — 브라우저 음성 인식으로 글자만 받습니다)
     ══════════════════════════════════════════════════════════════════ */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var rec = null, recOn = false;

  /* ══════════════════════════════════════════════════════════════════
     2026-12-12 동호님 지시 — 명운 상담실장은 “자연아·자연화”라고 부르면 나오고,
     “들어가·숨어”라고 하거나 ✕ 를 눌러야만 들어갑니다. 스스로 접히지 않습니다.
     · 호출어·수납말만 듣습니다(질문은 지금처럼 마이크·입력창으로) — 손님 화면을 방해하지 않게.
     · 마이크를 한 번이라도 허용한 손님에게만 듣습니다(권한·배터리 보호).
     ══════════════════════════════════════════════════════════════════ */
  function flatText(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }
  function isWakePhrase(v) {
    var f = flatText(v).replace(/[\s,.!?~·\-\u201c\u201d\u2018\u2019"']/g, '');
    return !!f && /(자연아|자연화|자연야|자연이|자여나|자현아|비서야|비서아|비서나와|비서불러|비서소환|상담실장|실장님)/.test(f);
  }
  function isHidePhrase(v) {
    var t = flatText(v);
    if (!t) return false;
    if (/(음악|노래|곡|라디오|소리|볼륨|음량|사주|운세|가격|상품|예약|결제|가입|조회|리포트|기록|자료|저장|인쇄)/.test(t)) return false;
    var f = t.replace(/[\s,.!?~·\-\u201c\u201d\u2018\u2019"']/g, '');
    if (!f || f.length > 24) return false;
    return /(들어가|들어가라|들어가줘|들어가주세요|들어가세요|숨어|숨어라|숨어줘|닫아|닫아라|닫아줘|꺼져|사라져|접어|접어라|내려가|비서닫|비서숨|비서꺼|잘있어)/.test(f);
  }
  function stripWake(v) {
    return flatText(v).replace(/^[\s,.!?~]*(자연아|자연화|자연야|자연이|자여나|자현아|비서야|비서아|상담실장|실장님)[\s,.!?~]*/, '').trim();
  }
  var WK = { rec: null, timer: null, denied: false };
  function voiceEnabled() { try { return localStorage.getItem('mys.voice.on') === '1'; } catch (e) { return false; } }
  function voiceMark() { try { localStorage.setItem('mys.voice.on', '1'); } catch (e) {} }
  function wakeStop() {
    clearTimeout(WK.timer); WK.timer = null;
    if (WK.rec) { var r = WK.rec; WK.rec = null; try { r.abort(); } catch (e) {} }
  }
  function wakeStart() {
    if (!SR || WK.rec || WK.denied || !voiceEnabled()) return;
    var r;
    try { r = new SR(); } catch (e) { return; }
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
    if (!SR) return;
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
    if (isWakePhrase(t)) {
      if (!opened) { try { openSecretary(); } catch (e) {} }
      else { touch(); }
    }
  }
  function hideByVoice() {
    if (!opened) { wakeStart(); return; }
    try { VE.stop(); } catch (e) {}
    try { toast('네, 들어가 있을게요 · “자연아”라고 부르면 다시 나옵니다'); } catch (e) {}
    minimize('command');
  }
  function micToggle() {
    if (!SR) { toast('이 브라우저에서는 말로 묻기가 안 됩니다 · 글로 적어 주세요'); return; }
    if (recOn) { try { rec.stop(); } catch (e) {} return; }
    try {
      rec = new SR();
      rec.lang = 'ko-KR';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = function (e) {
        var txt = '';
        try { txt = String(e.results[0][0].transcript || '').trim(); } catch (x) {}
        if (txt) { try { voiceMark(); } catch (x2) {} ask(txt); }
      };
      rec.onerror = function () { toast('말소리를 듣지 못했어요 · 다시 눌러 주세요'); };
      rec.onend = function () { recOn = false; var b = $('#micBtn'); if (b) b.classList.remove('rec'); };
      recOn = true;
      var b = $('#micBtn'); if (b) b.classList.add('rec');
      rec.start();
    } catch (e) { recOn = false; }
  }

  /* ══════════════════════════════════════════════════════════════════
     이벤트
     ══════════════════════════════════════════════════════════════════ */
  $('#orb').addEventListener('click', function () {
    try { VE.unlock(); } catch (e) {}
    /* 🔊 안드로이드 크롬 — 이 탭(제스처) 안에서 speechSynthesis 잠금을 먼저 풀어 둡니다 */
    try { if (FT.on()) FT.unlock(); } catch (e) {}
    openSecretary();
  });
  $('#hideBtn').addEventListener('click', function () { minimize('button'); });
  $('#send').addEventListener('click', function () {
    try { if (FT.on()) FT.unlock(); } catch (e) {}
    ask($('#askInput').value);
  });
  $('#askInput').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); try { if (FT.on()) FT.unlock(); } catch (e2) {} ask(this.value); }
  });
  $('#askInput').addEventListener('input', function () { touch(); });
  $('#micBtn').addEventListener('click', function () {
    try { if (FT.on()) FT.unlock(); } catch (e) {}
    micToggle();
  });
  $('#whoSwitch').addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button[data-who]') : null;
    if (!b) return;
    var k = b.getAttribute('data-who');
    setWho(k);
    if (opened) {
      setMode('greet');
      var t = greetingText();
      greetSay(t);
      chips(['가격 안내', 'AI 상담', '원장님 예약']);
    }
  });
  $('#bubble').addEventListener('click', function () { touch(); });
  $('#bubble').addEventListener('touchstart', function () { touch(); }, { passive: true });
  wrap.addEventListener('pointerdown', function () { touch(); }, true);
  wrap.addEventListener('keydown', function () { touch(); }, true);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && opened) touch(); });

  /* ══════════════════════════════════════════════════════════════════
     접속 인사 — 한 번 열었다가 20초 뒤 들어갑니다 (?nogreet=1 로 끔)
     ══════════════════════════════════════════════════════════════════ */
  function pageModalOpen() {
    try {
      var sels = ['.modal-bg', '.m40c-bg', '#vxQuickBg', '#m40l'];
      for (var i = 0; i < sels.length; i++) {
        var list = document.querySelectorAll(sels[i]);
        for (var j = 0; j < list.length; j++) {
          var el = list[j];
          var cs = getComputedStyle(el);
          if (cs.display !== 'none' && cs.visibility !== 'hidden' && el.getBoundingClientRect().height > 40) return true;
        }
      }
    } catch (e) {}
    return false;
  }
  function autoGreet(tries) {
    tries = tries || 0;
    try { if (/[?&]nogreet=1/.test(location.search)) return; } catch (e) {}
    /* 2026-12-12 동호님 지시 — 처음 온 손님의 화면을 가리지 않습니다.
       상담실장은 오른쪽 아래 작은 버튼으로 조용히 대기하고, 손님이 누르거나 “자연아”라고 부르면 인사하며 나옵니다.
       (미리보기·검수는 ?greet=1 로 접속하면 예전처럼 먼저 인사합니다) */
    try { if (!/[?&]greet=1/.test(location.search)) return; } catch (e) { return; }
    if (pageModalOpen()) {
      if (tries < 40) setTimeout(function () { autoGreet(tries + 1); }, 1200);
      return;
    }
    if (opened) return;
    setTimeout(function () {
      if (opened) return;
      if (pageModalOpen()) { autoGreet(tries + 1); return; }
      openSecretary();
    }, 900);
  }
  function boot() {
    try { layout(); } catch (e) {}
    try { detectVideo(); } catch (e) {}
    markWho(cur);
    paintCd(IDLE_MS);
    /* 2026-12-12 — 자동 수납은 쓰지 않습니다(“들어가” 전에는 안 들어감). 카운트 버튼은 감춥니다. */
    try { var _ab = $('#autoBox'); if (_ab) _ab.style.display = 'none'; } catch (e) {}
    try { bootWake(); } catch (e) {}
    if (document.readyState === 'complete' || document.readyState === 'interactive') setTimeout(function () { autoGreet(0); }, 700);
    else document.addEventListener('DOMContentLoaded', function () { autoGreet(0); });
  }
  boot();
  setTimeout(function () { try { loadPersonaCfg(); } catch (e) {} }, 300);

  /* ══ 2026-12-12 — 입력 시트·결제·상담실·자료 뷰가 열리면 상담실장은 비켜 줍니다.
     (인물·말풍선이 그 화면의 버튼을 가리거나 클릭을 가로채지 않게) ══ */
  function overlayBusy(){
    var ids = ['vxQuick', 'payModal', 'm40l', 'mnView', 'authModal', 'a4PrintRoot'];
    for (var i = 0; i < ids.length; i++){
      var el = document.getElementById(ids[i]);
      if (!el) continue;
      var cs = getComputedStyle(el);
      var r = el.getBoundingClientRect();
      if (cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 120 && r.height > 120) return true;
    }
    return false;
  }
  setInterval(function () {
    try { if (opened && overlayBusy()) minimize('overlay'); } catch (e) {}
  }, 1100);


  /* 다른 화면·프로그램이 부를 수 있게 (라노 studio 와 같은 이름) */
  window.MYS_SECRETARY = {
    open: function (o) { try { openSecretary(o || {}); } catch (e) {} },
    close: function () { try { minimize('api'); } catch (e) {} },
    ask: function (t) { try { if (!opened) openSecretary({ silentGreet: true }); setTimeout(function () { ask(t); }, 420); } catch (e) {} },
    heard: function (t) { try { onHeard(t); } catch (e) {} },
    isOpen: function () { return !!opened; },
    isWake: function (t) { try { return isWakePhrase(t); } catch (e) { return false; } },
    isHide: function (t) { try { return isHidePhrase(t); } catch (e) { return false; } },
    who: function (k) { try { setWho(k, { silent: true }); } catch (e) {} },
    debug: function () {
      return { opened: opened, who: cur, voice: whoInfo().voice, ve: { busy: VE.busy(), usable: VE.usable() }, ft: (function () { try { return { on: FT.on(), flag: FT.flagOn(), stats: FT.ttsStats() }; } catch (e) { return null; } })(), ai: { state: AI.s.state, turns: AI.s.turns, lastErr: AI.s.lastErr } };
    }
  };
})();

/* =====================================================================
   명운사주 통변 기법 엔진 v1  (assets/myeongun_method.js)
   ---------------------------------------------------------------
   · 원국 8자 → 지장간(여기·중기·정기) → 12운성 → 합·충·형·파·해
   · 대운·세운·월운의 기운이 원국과 만나는 방식(합거·충출·투출)
   · 위 계산을 '판단 순서'대로 엮어 항목별 결론·근거·시기·처방을 만든다.
   · 화면/리포트는 이 파일이 돌려주는 MGM.build(a) 결과만 읽는다.
   ===================================================================== */
(function (global) {
  'use strict';

  var STEM_KO = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
  var BRANCH_KO = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
  var STEM_H = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  var BRANCH_H = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  var EL_KO = ['나무', '불', '흙', '쇠', '물'];
  var EL_HAN = ['木', '火', '土', '金', '水'];

  var STEM_EL = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];
  var BRANCH_EL = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];

  /* 지장간 — 여기 → 중기 → 정기(본기) 순 */
  var HIDDEN = [[9], [9, 7, 5], [4, 2, 0], [0, 1], [1, 9, 4], [4, 6, 2],
                [2, 5, 3], [3, 1, 5], [4, 8, 6], [6, 7], [7, 3, 4], [4, 0, 8]];
  var HID_ROLE = { 1: ['정기'], 2: ['여기', '정기'], 3: ['여기', '중기', '정기'] };

  /* 12운성 */
  var TWELVE = ['장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절', '태', '양'];
  var TWELVE_START = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3];

  /* 관계표 */
  var YUKHAP = { '자축': '토', '인해': '목', '묘술': '화', '진유': '금', '사신': '수', '오미': '토' };
  var SAMHAP = [{ b: '신자진', el: 4, ko: '물' }, { b: '해묘미', el: 0, ko: '나무' },
                { b: '인오술', el: 1, ko: '불' }, { b: '사유축', el: 3, ko: '쇠' }];
  var BANGHAP = [{ b: '인묘진', el: 0, ko: '나무' }, { b: '사오미', el: 1, ko: '불' },
                 { b: '신유술', el: 3, ko: '쇠' }, { b: '해자축', el: 4, ko: '물' }];
  var CHUNG = ['자오', '축미', '인신', '묘유', '진술', '사해'];
  var HYEONG3 = ['인사신', '축술미'];
  var HYEONG2 = ['자묘'];
  var PA = ['자유', '축진', '인해', '묘오', '사신', '술미'];
  var HAE = ['자미', '축오', '인사', '묘진', '신해', '유술'];
  var WONJIN = ['자미', '축오', '인유', '묘신', '진해', '사술'];

  var STAGE_READ = {
    '장생': { mood: '싹이 트는 때', read: '새로 시작하는 힘이 살아 있어 배움과 첫걸음이 잘 붙습니다.' },
    '목욕': { mood: '물에 몸을 담근 때', read: '감정과 끌림이 앞서기 쉬워, 사람과 일을 가릴 때 힘이 듭니다.' },
    '관대': { mood: '옷을 갖춰 입는 때', read: '자리를 잡고 이름을 얻는 힘이 좋아, 드러내는 일에 유리합니다.' },
    '건록': { mood: '제 힘으로 서는 때', read: '스스로 벌어 스스로 지키는 힘이 단단합니다.' },
    '제왕': { mood: '한창 기세등등한 때', read: '기세가 가장 센 자리라 밀어붙이면 되지만, 세게 나가면 부딪힘도 큽니다.' },
    '쇠': { mood: '해가 기우는 때', read: '속도를 줄이고 지키는 쪽이 이득입니다.' },
    '병': { mood: '몸을 돌보는 때', read: '건강과 사람 사이의 피로를 살펴야 하는 자리입니다.' },
    '사': { mood: '마무리하는 때', read: '끝을 정리하고 다음을 준비하는 자리입니다.' },
    '묘': { mood: '창고에 넣는 때', read: '겉으로 드러나지 않게 쌓아 두는 힘이 강합니다.' },
    '절': { mood: '끊기는 때', read: '한 번 끊고 새로 시작하는 결단이 필요한 자리입니다.' },
    '태': { mood: '잉태하는 때', read: '아직 모습은 없지만 속으로 자라는 힘이 있습니다.' },
    '양': { mood: '기르는 때', read: '천천히 키워야 결실이 커지는 자리입니다.' }
  };

  var ILGAN_IMAGE = [
    '큰 나무', '풀과 넝쿨', '한낮의 태양', '촛불', '산', '기름진 밭',
    '무쇠', '보석', '큰 바다', '시냇물과 비'
  ];
  var ILGAN_KEY = [
    '곧게 뻗어 밀고 나가는 힘', '부드럽게 감아 올라 남이 못 하는 틈을 찾는 감각',
    '환하게 비추어 사람을 끌어당기는 힘', '작은 것도 놓치지 않고 밝히는 통찰',
    '흔들리지 않고 자리를 지키는 안정감', '넓게 품고 실제로 해내는 실무력',
    '단번에 끊고 결정하는 결단력', '끝까지 다듬어 완성도를 높이는 손',
    '크게 받아들이고 멀리 보는 그릇', '스며들어 흐르게 하는 지혜와 감수성'
  ];
  var SEASON = [{ n: '봄', d: '움트는 기운' }, { n: '여름', d: '뻗는 기운' },
                { n: '가을', d: '거두는 기운' }, { n: '겨울', d: '저장하는 기운' }];
  var BRANCH_SEASON = [3, 3, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3]; /* 子亥 겨울, 寅卯辰 봄, 巳午未 여름, 申酉戌 가을 */

  var GOD_JOB = {
    '비견': '동업·자영업·현장에서 몸으로 뛰는 일', '겁재': '경쟁이 있는 영업·판촉·승부가 걸린 일',
    '식신': '기술·요리·교육·콘텐츠처럼 만들어 내는 일', '상관': '말·기획·디자인·비판과 개선이 필요한 일',
    '편재': '유통·중개·투자·사업처럼 큰 물이 도는 일', '정재': '관리·회계·급여처럼 꾸준히 쌓이는 일',
    '편관': '현장·조직의 압박을 버티는 자리, 규율·단속·개척', '정관': '조직·공직·관리자처럼 질서 안에서 인정받는 일',
    '편인': '전문 기술·연구·상담·특수 자격', '정인': '교육·문서·자격·안정된 학술 분야'
  };
  var GOD_MONEY = {
    '정재': '월급처럼 정해진 돈이 꾸준히 들어오는 방식', '편재': '한 번에 크게 들어오는 사업·투자 방식',
    '식신': '만들어서 파는 방식', '상관': '알리고 벌리는 방식',
    '비견': '내 힘으로 직접 버는 방식', '겁재': '여럿이 나눠 갖거나 경쟁에서 이겨 갖는 방식',
    '정관': '자리와 직책으로 받는 방식', '편관': '성과와 압박으로 받는 방식',
    '정인': '배움과 자격이 돈이 되는 방식', '편인': '전문성과 정보가 돈이 되는 방식'
  };
  var EL_BODY = ['간·근육·눈', '심장·혈압·정신', '위장·소화기·살', '폐·기관지·피부', '신장·방광·생식기'];
  var EL_DIR = ['동쪽', '남쪽', '중앙·가까운 곳', '서쪽', '북쪽'];
  var EL_COLOR = ['초록·청색', '빨강·분홍', '노랑·베이지', '흰색·은색', '검정·파랑'];
  var EL_HABIT = ['아침 산책과 나무·화초 기르기', '햇볕 쬐기와 가벼운 유산소 운동', '규칙적인 식사와 맨발 걷기', '깊은 호흡과 금연·정리정돈', '충분한 수면과 물 마시기'];

  /* ---------- 기본 계산 ---------- */
  function elOfStem(s) { return STEM_EL[s]; }
  function elOfBranch(b) { return BRANCH_EL[b]; }
  function isYangStem(s) { return s % 2 === 0; }

  function godOf(dS, s) {
    if (s === null || s === undefined) return null;
    var me = elOfStem(dS), you = elOfStem(s);
    var same = isYangStem(dS) === isYangStem(s);
    if (you === me) return same ? '비견' : '겁재';
    if ((me + 1) % 5 === you) return same ? '식신' : '상관';
    if ((me + 2) % 5 === you) return same ? '편재' : '정재';
    if ((me + 3) % 5 === you) return same ? '편관' : '정관';
    return same ? '편인' : '정인';
  }
  function godGroup(g) {
    if (!g) return '';
    if (g === '비견' || g === '겁재') return '비겁';
    if (g === '식신' || g === '상관') return '식상';
    if (g === '편재' || g === '정재') return '재성';
    if (g === '편관' || g === '정관') return '관성';
    return '인성';
  }
  function twelveOf(dS, b) {
    if (b === null || b === undefined) return null;
    var st = TWELVE_START[dS];
    var i = isYangStem(dS) ? ((b - st + 12) % 12) : ((st - b + 12) % 12);
    return TWELVE[i];
  }
  function pairKey(a, b) { return BRANCH_KO[a] + BRANCH_KO[b]; }
  function findPair(list, a, b) {
    var k = pairKey(a, b), k2 = pairKey(b, a);
    for (var i = 0; i < list.length; i++) if (list[i] === k || list[i] === k2) return true;
    return false;
  }
  function hiddenOf(b) {
    var arr = HIDDEN[b] || [];
    var roles = HID_ROLE[arr.length] || ['정기'];
    return arr.map(function (s, i) { return { stem: s, role: roles[i] }; });
  }

  /* ---------- 원국 정밀 해부 ---------- */
  function dissect(a) {
    var r = a.r, dS = r.dS;
    var pillars = ['년', '월', '일', '시'];
    var out = { dS: dS, pillar: pillars.map(function (p, i) {
      return { key: p, stem: r.stems[i], branch: r.branches[i] };
    }) };

    /* 지장간 + 투출 + 통근 */
    var stemsOnSky = [r.stems[0], r.stems[1], r.stems[3]].filter(function (x) { return x !== null && x !== undefined; });
    out.hidden = out.pillar.map(function (p) {
      if (p.branch === null || p.branch === undefined) return { key: p.key, branch: null, items: [] };
      var items = hiddenOf(p.branch).map(function (h) {
        var exposed = stemsOnSky.indexOf(h.stem) >= 0;
        var sameEl = stemsOnSky.some(function (s) { return elOfStem(s) === elOfStem(h.stem); });
        return {
          stem: h.stem, role: h.role, god: godOf(dS, h.stem), grp: godGroup(godOf(dS, h.stem)),
          exposed: exposed, rooted: exposed || sameEl,
          hanja: STEM_H[h.stem]
        };
      });
      return { key: p.key, branch: p.branch, items: items };
    });

    /* 각 천간의 뿌리(통근) */
    out.roots = stemsOnSky.map(function (s, idx) {
      var hold = [];
      out.hidden.forEach(function (h) {
        h.items.forEach(function (it) {
          if (elOfStem(it.stem) === elOfStem(s)) hold.push({ pillar: h.key, role: it.role, stem: it.stem });
        });
      });
      return { stem: s, pillar: ['년', '월', '시'][idx] || '—', el: elOfStem(s), hold: hold, weak: hold.length === 0 };
    });

    /* 12운성 */
    out.twelve = {};
    out.pillar.forEach(function (p) {
      out.twelve[p.key] = twelveOf(dS, p.branch);
    });

    /* 지지 관계 */
    out.rels = [];
    var bs = out.pillar.filter(function (p) { return p.branch !== null && p.branch !== undefined; });
    for (var i = 0; i < bs.length; i++) {
      for (var j = i + 1; j < bs.length; j++) {
        var A = bs[i], B = bs[j], x = A.branch, y = B.branch;
        if (YUKHAP[pairKey(x, y)] || YUKHAP[pairKey(y, x)]) out.rels.push({ type: '육합', a: A.key, b: B.key, el: YUKHAP[pairKey(x, y)] || YUKHAP[pairKey(y, x)], ko: BRANCH_KO[x] + BRANCH_KO[y] });
        if (findPair(CHUNG, x, y)) out.rels.push({ type: '충', a: A.key, b: B.key, ko: BRANCH_KO[x] + BRANCH_KO[y] });
        if (findPair(PA, x, y)) out.rels.push({ type: '파', a: A.key, b: B.key, ko: BRANCH_KO[x] + BRANCH_KO[y] });
        if (findPair(HAE, x, y)) out.rels.push({ type: '해', a: A.key, b: B.key, ko: BRANCH_KO[x] + BRANCH_KO[y] });
        if (findPair(WONJIN, x, y)) out.rels.push({ type: '원진', a: A.key, b: B.key, ko: BRANCH_KO[x] + BRANCH_KO[y] });
        if (findPair(HYEONG2, x, y)) out.rels.push({ type: '형', a: A.key, b: B.key, ko: BRANCH_KO[x] + BRANCH_KO[y] });
      }
    }
    HYEONG3.forEach(function (grp) {
      var chars = grp.split('');
      var hit = [];
      chars.forEach(function (c) {
        var b = BRANCH_KO.indexOf(c);
        bs.forEach(function (p) { if (p.branch === b && hit.indexOf(p.key) < 0) hit.push(p.key); });
      });
      if (hit.length >= 2) out.rels.push({ type: '형', a: hit[0], b: hit[1], c: hit[2] || '', ko: grp, full: hit.length === 3 });
    });
    SAMHAP.forEach(function (g) {
      var chars = g.b.split('');
      var hit = [];
      chars.forEach(function (c) {
        var b = BRANCH_KO.indexOf(c);
        bs.forEach(function (p) { if (p.branch === b && hit.indexOf(p.branch) < 0) hit.push(p.branch); });
      });
      if (hit.length === 3) out.rels.push({ type: '삼합', ko: g.b, el: g.el, koEl: g.ko, full: true });
      else if (hit.length === 2) out.rels.push({ type: '반합', ko: g.b, el: g.el, koEl: g.ko });
    });
    BANGHAP.forEach(function (g) {
      var chars = g.b.split('');
      var hit = [];
      chars.forEach(function (c) {
        var b = BRANCH_KO.indexOf(c);
        bs.forEach(function (p) { if (p.branch === b && hit.indexOf(p.branch) < 0) hit.push(p.branch); });
      });
      if (hit.length === 3) out.rels.push({ type: '방합', ko: g.b, el: g.el, koEl: g.ko, full: true });
      else if (hit.length === 2) out.rels.push({ type: '방합(반)', ko: g.b, el: g.el, koEl: g.ko });
    });

    /* 십성 집계 — 천간 가중 + 지장간 정기 가중 */
    var grp = { 비겁: 0, 식상: 0, 재성: 0, 관성: 0, 인성: 0 };
    var godCnt = {};
    out.pillar.forEach(function (p, i) {
      if (p.stem !== null && p.stem !== undefined && p.key !== '일') {
        var g1 = godOf(dS, p.stem); grp[godGroup(g1)] += (p.key === '월' ? 1.2 : 0.9);
        godCnt[g1] = (godCnt[g1] || 0) + 1;
      }
      if (p.branch !== null && p.branch !== undefined) {
        out.hidden[i].items.forEach(function (it) {
          var w = it.role === '정기' ? 1.3 : it.role === '중기' ? 0.55 : 0.35;
          grp[it.grp] += w;
          if (it.role === '정기') godCnt[it.god] = (godCnt[it.god] || 0) + 1;
        });
      }
    });
    out.grp = grp;
    out.godCnt = godCnt;

    /* 대표 재능 — 강한 십성 그룹과 투출한 정기 */
    var exposedGods = [];
    out.hidden.forEach(function (h) {
      h.items.forEach(function (it) { if (it.exposed && it.role === '정기') exposedGods.push(it.god); });
    });
    out.exposedGods = exposedGods;

    /* 월지 계절 */
    out.season = SEASON[BRANCH_SEASON[r.branches[1]]];
    return out;
  }

  /* ---------- 운(대운·세운) 판정 ---------- */
  function luckOf(a, D, stem, branch, label) {
    var dS = D.dS;
    var godS = stem === null || stem === undefined ? null : godOf(dS, stem);
    var godB = branch === null || branch === undefined ? null : godOf(dS, HIDDEN[branch][HIDDEN[branch].length - 1]);
    var out = {
      label: label, stem: stem, branch: branch,
      name: stem !== null && branch !== null ? STEM_KO[stem] + BRANCH_KO[branch] : '',
      godS: godS, godB: godB, stage: twelveOf(dS, branch),
      open: [], hold: [], clash: []
    };
    if (branch === null || branch === undefined) return out;
      var SAMHAP_GROUPS = [['신', '자', '진'], ['해', '묘', '미'], ['인', '오', '술'], ['사', '유', '축']];
    /* 운의 지지가 원국 지지와 만나는 방식 */
    D.pillar.forEach(function (p) {
      if (p.branch === null || p.branch === undefined) return;
      if (YUKHAP[pairKey(p.branch, branch)]) out.hold.push({ with: p.key, how: '육합', ko: BRANCH_KO[p.branch] + BRANCH_KO[branch] });
      var sameGroup = SAMHAP_GROUPS.some(function (gp) { return gp.indexOf(BRANCH_KO[p.branch]) >= 0 && gp.indexOf(BRANCH_KO[branch]) >= 0 && BRANCH_KO[p.branch] !== BRANCH_KO[branch]; });
      if (sameGroup) out.hold.push({ with: p.key, how: '반합', ko: BRANCH_KO[p.branch] + BRANCH_KO[branch] });
      if (findPair(CHUNG, p.branch, branch)) out.open.push({ with: p.key, how: '충', ko: BRANCH_KO[p.branch] + BRANCH_KO[branch] });
      if (findPair(PA, p.branch, branch)) out.open.push({ with: p.key, how: '파', ko: BRANCH_KO[p.branch] + BRANCH_KO[branch] });
      if (findPair(HAE, p.branch, branch)) out.open.push({ with: p.key, how: '해', ko: BRANCH_KO[p.branch] + BRANCH_KO[branch] });
      if (findPair(HYEONG2, p.branch, branch)) out.open.push({ with: p.key, how: '형', ko: BRANCH_KO[p.branch] + BRANCH_KO[branch] });
    });
    /* 운의 천간이 원국 천간과 합/충 */
    D.pillar.forEach(function (p) {
      if (p.stem === null || p.stem === undefined || stem === null) return;
      var a1 = STEM_KO[p.stem], b1 = STEM_KO[stem];
      if ([['갑', '기'], ['을', '경'], ['병', '신'], ['정', '임'], ['무', '계'], ['기', '갑'], ['경', '을'], ['신', '병'], ['임', '정'], ['계', '무']].some(function (x) { return (x[0] === a1 && x[1] === b1) || (x[0] === b1 && x[1] === a1); })) out.hold.push({ with: p.key, how: '천간합', ko: a1 + b1 });
    });
    return out;
  }

  function roleOf(a, el) {
    if (el === null || el === undefined) return '한신';
    if (el === a.yong) return '용신';
    if (el === a.yong2) return '희신';
    if (el === a.avoid) return '기신';
    return '한신';
  }

  /* 앞으로 30년 안에서 가장 가까운 해당 대운 (지나간 대운은 쓰지 않는다) */
  function nearestLuck(dn, pred, windowYears) {
    if (!dn || !dn.list) return null;
    var w = windowYears || 30;
    var cap = Math.min(dn.age + w, 80);
    var hits = dn.list.filter(pred).filter(function (d) { return d.toAge > dn.age && d.fromAge <= cap; });
    hits.sort(function (x, y) { return x.fromAge - y.fromAge; });
    return hits[0] || null;
  }


  /* ---------- 문장 도우미 ---------- */
  function J(s) { return s === null || s === undefined ? '' : String(s); }
  function han(s) { return s ? s : ''; }
  function listKo(arr) {
    var x = arr.filter(Boolean);
    if (!x.length) return '';
    if (x.length === 1) return x[0];
    return x.slice(0, -1).join('·') + '·' + x[x.length - 1];
  }
  function pct(v) { return Math.round(v * 100); }
  function grade(v) { return v >= 2.2 ? '넉넉한' : v >= 1.2 ? '보통 정도인' : v >= 0.6 ? '얇은' : '아주 얇은'; }
  function hasJong(w) {
    w = String(w || '');
    if (!w) return false;
    var c = w.charCodeAt(w.length - 1);
    if (c < 0xAC00 || c > 0xD7A3) return false;
    return (c - 0xAC00) % 28 !== 0;
  }
  function j(w, a, b) { return String(w == null ? '' : w) + (hasJong(w) ? a : b); }
  function pickBy(seed, arr) { return arr[Math.abs(seed) % arr.length]; }
  function seedOf(a) {
    var r = a.r, s = 0;
    r.stems.concat(r.branches).forEach(function (v, i) { s += (v === null || v === undefined ? 0 : v + 1) * (i + 3); });
    return s;
  }

  /* =====================================================================
     항목별 통변 — 판단 순서
     ① 강약 → ② 월지 계절 → ③ 격국 → ④ 지장간 실질 → ⑤ 대운 → ⑥ 세운
     ===================================================================== */
  function build(a) {
    var D = dissect(a);
    var dS = D.dS;
    var r = a.r;
    var seed = seedOf(a);
    var level = a.level || '중화';
    var g = D.grp;
    var gy = (a.wg && a.wg.gyeok) || null;
    var dn = (a.wg && a.wg.daeun) || null;
    var cur = dn && dn.current ? dn.current : null;
    var ys = (a.wg && a.wg.ys) || null;
    var season = D.season;
    var meta = a.meta || {};
    var situation = meta.situation || {};
    var job = situation.job || '';
    var marital = situation.marital || '';

    var M = {
      D: D, a: a, level: level, seed: seed,
      ilgan: {
        stem: dS, ko: STEM_KO[dS], hanja: STEM_H[dS], el: elOfStem(dS), elKo: EL_KO[elOfStem(dS)],
        image: ILGAN_IMAGE[dS], key: ILGAN_KEY[dS]
      },
      season: season,
      gyeok: gy,
      daeun: cur,
      seyun: ys ? { stem: ys.yS, branch: ys.yB, name: STEM_KO[ys.yS] + BRANCH_KO[ys.yB] } : null,
      topics: []
    };

    /* ---- ① 타고난 기질 ---- */
    (function () {
      var mEl = BRANCH_EL[r.branches[1]];
      var mGod = godOf(dS, HIDDEN[r.branches[1]][HIDDEN[r.branches[1]].length - 1]);
      var dGod = godOf(dS, HIDDEN[r.branches[2]][HIDDEN[r.branches[2]].length - 1]);
      var strongGroup = Object.keys(g).sort(function (x, y) { return g[y] - g[x]; })[0];
      var strongGod = Object.keys(D.godCnt).sort(function (x, y) { return D.godCnt[y] - D.godCnt[x]; })[0] || mGod;
      var stage = D.twelve['일'] || twelveOf(dS, r.branches[2]);
      var stRead = STAGE_READ[stage] || null;
      var wep = [];
      if (a.missing && a.missing.length) wep = a.missing.map(function (e) { return EL_KO[e]; });
      var st1 = '당신을 자연에 빗대면 ' + M.ilgan.image + '입니다. ' + M.ilgan.key + '이 이 사람의 기본 무기입니다. ' +
        '태어난 달이 ' + season.n + '(' + BRANCH_KO[r.branches[1]] + ')이라 성격의 바탕에는 ' + season.d + '이 깔려 있습니다. ' +
        '그래서 ' + (season.n === '봄' ? '새로운 것을 시작할 때 가장 살아나고, 멈춰 있는 상태를 오래 견디지 못합니다.' :
          season.n === '여름' ? '표현이 빠르고 열정이 앞서며, 감정이 식으면 회복에 시간이 걸립니다.' :
            season.n === '가을' ? '결과와 완성도를 따지고, 쓸데없는 것을 잘라내는 데 주저하지 않습니다.' :
              '속으로 깊이 저장하고 겉으로 쉽게 드러내지 않아, 오해받을 때가 있습니다.');
      var st2 = '사회에서 처음 비치는 모습은 ' + mGod + '의 결입니다. ' + GOD_JOB[mGod] + ' 쪽에서 사람들이 당신을 먼저 알아봅니다. ' +
        '반면 집 안에서, 혼자 있을 때의 얼굴은 ' + dGod + '의 결이라 ' +
        (godGroup(dGod) === '인성' ? '혼자 생각을 정리하는 시간이 없으면 금방 지칩니다.' :
          godGroup(dGod) === '식상' ? '하고 싶은 말을 참으면 속이 먼저 상합니다.' :
            godGroup(dGod) === '재성' ? '쓸 곳을 정해 두지 않으면 돈과 시간이 새기 쉽습니다.' :
              godGroup(dGod) === '관성' ? '책임을 혼자 떠안는 습관이 있습니다.' : '내 사람과 내 편을 확실히 가르는 편입니다.');
      var st3 = '나를 받쳐 주는 힘은 ' + pct(a.strength) + '%로 ' + (level === '신강' ? '센 편' : level === '신약' ? '얇은 편' : '균형에 가까운 편') + '입니다. ' +
        (level === '신강' ? '밀고 나가는 힘이 좋아 결정이 빠르지만, 그 힘을 밖으로 쓰지 않으면 사람과 부딪힙니다. 혼자 결정하고 혼자 책임지는 자리가 맞습니다.' :
          level === '신약' ? '혼자 밀어붙이면 오래 못 갑니다. 배움·사람·시스템을 내 편으로 만들 때 실력이 두 배가 됩니다. 큰 판을 혼자 벌이는 일은 피하는 게 좋습니다.' :
            '어느 판에도 잘 맞습니다. 다만 치우치지 않은 만큼 스스로 방향을 정하지 않으면 남의 판에 끌려다닙니다.');
      var jh = (a.wg && a.wg.joohu) ? a.wg.joohu : null;
      if (jh && jh.need !== null && jh.need !== undefined) {
        st3 += ' 계절의 이치로 보면 ' + season.n + '에 태어난 이 사주에는 ' + EL_KO[jh.need] + ' 기운이 약이라, ' +
          (jh.need === 4 ? '물과 쉼, 흐르는 환경' : jh.need === 1 ? '햇볕과 온기, 사람을 만나는 자리' : jh.need === 0 ? '새로 시작하는 일과 배움' : jh.need === 3 ? '매듭짓는 결단과 정리' : '중심을 잡는 루틴') +
          '이 몸과 마음에 실제로 약이 됩니다.';
      }
      var st4 = '';
      if (strongGroup === '식상') st4 = '가장 두꺼운 기운이 식상이라 만들고 표현하는 힘이 좋습니다. 머릿속을 결과물로 꺼내 놓는 일에서 신뢰를 얻습니다.';
      else if (strongGroup === '재성') st4 = '가장 두꺼운 기운이 재성이라 셈이 빠르고 현실 감각이 좋습니다. 다만 그릇보다 욕심이 앞서면 손에 쥔 것도 놓치기 쉽습니다.';
      else if (strongGroup === '관성') st4 = '가장 두꺼운 기운이 관성이라 맡은 일을 끝까지 해내는 책임감이 강점입니다. 규칙과 절차가 분명한 곳에서 인정을 받습니다.';
      else if (strongGroup === '인성') st4 = '가장 두꺼운 기운이 인성이라 배우고 정리하는 힘이 좋습니다. 다만 생각이 실행보다 길어지면 기회가 지나갑니다.';
      else st4 = '가장 두꺼운 기운이 비겁이라 내 힘으로 서는 힘이 좋습니다. 여럿이 함께할 때는 몫을 문서로 남겨야 탈이 없습니다.';
      var ev = [
        { k: '일간', v: STEM_KO[dS] + '(' + STEM_H[dS] + ') · ' + EL_KO[elOfStem(dS)] + ' · ' + M.ilgan.image },
        { k: '태어난 달', v: BRANCH_KO[r.branches[1]] + ' · ' + season.n + ' · 속의 기운 ' + mGod },
        { k: '일지', v: BRANCH_KO[r.branches[2]] + ' · ' + dGod + ' · 12운성 ' + (stage || '—') },
        { k: '받쳐 주는 힘', v: pct(a.strength) + '% · ' + level }
      ];
      M.topics.push({
        id: 'talent', no: 1, title: '타고난 기질과 핵심 무기', emoji: '🌱',
        headline: M.ilgan.image + ' — ' + M.ilgan.key,
        story: [st1, st2, st3, st4],
        ev: ev,
        when: stRead ? stage + ' — ' + stRead.read : '',
        do: ['내 무기(' + strongGroup + ')를 쓰는 자리를 일부러 만드세요.',
             wep.length ? '부족한 ' + listKo(wep) + ' 기운을 색·장소·습관으로 채우면 결정이 덜 흔들립니다.' : '다섯 기운이 고루 있어, 컨디션 관리만 해도 성과가 따라옵니다.']
      });
    })();

    /* ---- ② 지금의 계절(대운)과 올해의 날씨(세운) ---- */
    (function () {
      if (!cur) { M.topics.push({ id: 'now', no: 2, title: '지금의 흐름', emoji: '🌤', headline: '대운 정보 없음', story: ['대운을 계산할 수 없어 올해의 흐름만 봅니다.'], ev: [], when: '', do: [] }); return; }
      var duRole = cur.role || roleOf(a, cur.el);
      var duRoleB = cur.roleB || roleOf(a, cur.elB);
      var luck = luckOf(a, D, cur.stem, cur.branch, '대운');
      var ysLuck = ys ? luckOf(a, D, ys.yS, ys.yB, '세운') : null;
      var good = ['용신', '희신'].indexOf(duRoleB) >= 0 || ['용신', '희신'].indexOf(duRole) >= 0;
      var bad = ['기신', '구신'].indexOf(duRoleB) >= 0;
      var st1 = '인생의 계절은 10년 단위로 바뀝니다. 지금 당신은 ' + cur.fromAge + '세부터 ' + cur.toAge + '세까지의 ' +
        cur.name + ' 대운 안에 있습니다. 이 10년은 겉으로 오는 기운(' + cur.godStem + ')이 ' + duRole + ', 속으로 깔리는 기운(' + cur.godBranch + ')이 ' + duRoleB + '입니다. ' +
        (['용신', '희신'].indexOf(duRole) >= 0 && ['기신', '구신'].indexOf(duRoleB) >= 0 ? '겉은 순조로운데 속이 무거운 구간입니다. 보이는 성과는 나지만 몸과 마음이 먼저 지치기 쉬우니, 일을 벌이는 만큼 회복 시간을 함께 예약해 두세요.' :
          ['기신', '구신'].indexOf(duRole) >= 0 && ['용신', '희신'].indexOf(duRoleB) >= 0 ? '겉은 답답한데 속은 차오르는 구간입니다. 남에게 보이지 않아도 실력과 자산이 쌓이고 있으니, 조급해하지 마세요.' :
            good ? '이 10년의 날씨는 내게 필요한 기운이 들어오는 쪽입니다.' :
              bad ? '이 10년의 날씨는 내게 부담이 되는 기운이 들어오는 쪽입니다.' : '이 10년은 크게 돕지도 해치지도 않는 쪽입니다.') + ' ' +
        '대운의 천간은 ' + cur.godStem + ', 지지는 ' + cur.godBranch + '이라 ' +
        (godGroup(cur.godStem) === godGroup(cur.godBranch) ? '겉으로 하는 일과 속으로 쌓이는 것이 같은 방향입니다.' : '겉으로 하는 일과 속에서 자라는 것이 서로 다릅니다. 그래서 남에게 보이는 성과와 내가 느끼는 만족이 어긋날 수 있습니다.');
      var st2 = '';
      if (luck.open.length) {
        st2 = '이 대운이 원국과 부딪히는 자리가 있습니다 — ' + luck.open.map(function (x) { return '원국의 ' + j(x.ko.charAt(0), '과', '와') + ' 운의 ' + j(x.ko.charAt(1), '이', '가') + ' ' + j(x.how, '을', '를') + ' 이루는 자리(' + x.with + '주)'; }).join(', ') + '. ' +
          '부딪힘이 있는 자리는 그 자리가 담당하던 일이 흔들린다는 뜻입니다. ' +
          (luck.open.some(function (x) { return x.with === '일'; }) ? '특히 나와 배우자 자리가 흔들리므로, 몸과 관계를 함께 살펴야 합니다.' :
            luck.open.some(function (x) { return x.with === '월'; }) ? '직장·사업의 판이 바뀌는 자리라 이직·이전을 진지하게 검토하게 됩니다.' :
              '가족과 생활의 기반이 흔들리는 자리입니다.');
      } else {
        st2 = '이 대운은 원국과 정면으로 부딪히지 않습니다. 크게 깨지는 일 없이 흐르는 대신, 스스로 판을 벌이지 않으면 변화도 오지 않습니다.';
      }
      if (luck.hold.length) st2 += ' 반대로 ' + luck.hold.map(function (x) { return x.ko + '의 ' + j(x.how, '으로', '로'); }).join(', ') + ' 묶여 있는 자리는 이 10년 동안 잠잠합니다. 그 자리에 기대를 걸기보다 다른 문을 두드리는 편이 낫습니다.';
      var st3 = '';
      if (ysLuck) {
        var yRole = roleOf(a, STEM_EL[ys.yS]);
        st3 = '올해는 ' + ysLuck.name + '년, ' + ysLuck.godS + '·' + ysLuck.godB + '의 기운이 들어옵니다. 12운성으로는 ' + (ysLuck.stage || '—') + ' 자리입니다. ' +
          (ysLuck.open.length ? '올해는 ' + ysLuck.open.map(function (x) { return x.ko + '(' + x.how + ')'; }).join(', ') + '로 열리는 자리가 있어, 미뤄 둔 일이 표면으로 나옵니다.' :
            '올해는 원국을 크게 건드리지 않아, 벌이기보다 다지는 해입니다.') + ' ' +
          (['용신', '희신'].indexOf(yRole) >= 0 ? '흐름 자체는 내 편이니 결정을 미루지 마세요.' : '흐름이 내 편은 아니니 확장보다 정비가 이득입니다.');
      }
      var yRoleOk = !!(ysLuck && ['용신', '희신'].indexOf(roleOf(a, STEM_EL[ys.yS])) >= 0);
      var mode = good ? (yRoleOk ? 'go' : 'seed') : (bad ? 'hold' : 'fix');
      var verdict = mode === 'go' ? '움직일 때 — 지금 밀면 결실이 남는 구간' :
        mode === 'seed' ? '씨앗 뿌릴 때 — 수확은 다음 해로, 올해는 밑그림' :
          mode === 'hold' ? '지킬 때 — 새 판을 벌이면 손실이 커지는 구간' : '정비할 때 — 방향을 고쳐 잡기 좋은 구간';
      var ev = [
        { k: '지금 10년', v: cur.name + ' (' + cur.fromAge + '~' + cur.toAge + '세) · 겉 ' + duRole + ' · 속 ' + duRoleB },
        { k: '대운 십성', v: cur.godStem + '·' + cur.godBranch + ' · 12운성 ' + cur.stage },
        { k: '올해', v: ysLuck ? ysLuck.name + '년 · ' + ysLuck.godS + '·' + ysLuck.godB + ' · ' + ysLuck.stage : '—' },
        { k: '원국과의 작용', v: (luck.open.length ? '부딪힘 ' + luck.open.length + '곳' : '부딪힘 없음') + ' · ' + (luck.hold.length ? '묶임 ' + luck.hold.length + '곳' : '묶임 없음') }
      ];
      M.topics.push({
        id: 'now', no: 2, title: '지금의 계절과 올해의 날씨', emoji: '🌤',
        headline: verdict, story: [st1, st2, st3].filter(Boolean), ev: ev,
        when: '지금 10년: ' + cur.fromAge + '~' + cur.toAge + '세 / 올해: ' + (ysLuck ? ysLuck.name + '년' : '—'),
        do: mode === 'go' ? ['결정을 미루지 말고, 올해 안에 매듭지을 일을 하나 정해 끝내세요.', '늘리기보다 이미 있는 것을 키우는 쪽이 남습니다.']
          : mode === 'seed' ? ['큰 지출·보증·새 사업 시작은 한 박자 늦추세요.', '대신 실력·인맥·자격에 씨앗을 심으세요. 그 결실은 다음 해에 옵니다.']
            : ['큰 지출·보증·새 사업은 한 박자 늦추세요.', '실력·자격·건강처럼 남에게 빼앗기지 않는 것에 투자하세요.']
      });
    })();

    /* ---- ③ 재물 ---- */
    (function () {
      var jae = g.재성, sik = g.식상, bi = g.비겁;
      var jeongjae = D.godCnt['정재'] || 0, pyeonjae = D.godCnt['편재'] || 0;
      var jaeHidden = [];
      D.hidden.forEach(function (h) {
        h.items.forEach(function (it) { if (it.grp === '재성') jaeHidden.push({ pillar: h.key, god: it.god, role: it.role, exposed: it.exposed }); });
      });
      var style = pyeonjae > jeongjae ? '크게 벌고 크게 쓰는 쪽(편재형)' : jeongjae > 0 ? '정해진 돈을 꾸준히 모으는 쪽(정재형)' : '돈의 문이 아직 좁은 쪽';
      var st1 = '돈은 성격이 아니라 구조에서 나옵니다. 이 사주에서 돈을 담는 그릇(재성)은 ' + grade(jae) + ' 편이고, 그릇에 물을 붓는 통로(식상)는 ' + grade(sik) + ' 편입니다. ' +
        '그래서 당신의 방식은 ' + style + '입니다. ' + (GOD_MONEY[pyeonjae >= jeongjae ? '편재' : '정재'] || '') + '이 몸에 맞습니다.';
      var st2 = '';
      if (sik >= 1.2 && jae >= 1.2) st2 = '만들어서 파는 힘과 담는 그릇이 함께 있어, 내 기술·콘텐츠·서비스가 곧 수입이 되는 구조입니다. 이 통로를 막는 것이 가장 아깝습니다.';
      else if (sik < 0.8 && jae >= 1) st2 = '재성은 있는데 식상이 얇습니다. 벌 곳은 보이는데 내가 직접 만들어 내는 힘이 약해, 남이 만든 판에 얹혀 벌기 쉽습니다. 기술 하나를 끝까지 파는 것이 재산이 됩니다.';
      else if (bi >= 2) st2 = '비겁이 두꺼워 내 힘으로 버는 힘은 좋지만, 그만큼 돈이 새는 구멍도 큽니다. 동업·보증·인맥 지출에서 돈이 나갑니다.';
      else st2 = '돈의 흐름이 크지 않은 대신 새는 곳도 적습니다. 한 우물을 깊게 파는 방식이 이 사주에 맞습니다.';
      var leaks = [];
      if (bi >= 1.8) leaks.push('겁재·비견이 재성을 나눠 갖는 구조(동업·보증·지인 돈)');
      if (jeongjae >= 1 && pyeonjae >= 1) leaks.push('정재와 편재가 함께 있어 고정비와 변동비가 뒤엉키는 구조');
      D.rels.forEach(function (x) {
        if (x.type === '충' && (x.a === '일' || x.b === '일')) leaks.push('일지가 충을 맞아 생활 기반에서 지출이 새는 구조');
      });
      if (jaeHidden.length) leaks.push('지장간에 숨은 재성 ' + jaeHidden.length + '개(' + jaeHidden.map(function (h) { return h.pillar + '주 ' + h.god; }).join(', ') + ') — 월급처럼 드러나지 않는 수입과 씀씀이');
      var st3 = leaks.length ? '돈이 새는 곳은 분명합니다 — ' + leaks.slice(0, 3).join(' / ') + '. 이 구멍을 막는 것만으로도 체감 수입이 달라집니다.' :
        '큰 구멍은 보이지 않습니다. 다만 재성이 얇으면 들어오는 돈이 작을 뿐 아니라, 들어온 돈을 지키는 장치(통장 분리·자동이체)를 스스로 만들어야 합니다.';
      var nextJ = nearestLuck(dn, function (d) { return ['편재', '정재'].indexOf(d.godStem) >= 0 || ['편재', '정재'].indexOf(d.godBranch) >= 0; });
      var st4 = nextJ ? '돈이 크게 도는 시기는 ' + nextJ.fromAge + '~' + nextJ.toAge + '세(' + nextJ.fromYear + '~' + nextJ.toYear + '년) ' + nextJ.name + ' 대운입니다. ' +
        (dn.age >= nextJ.fromAge ? '지금이 그 구간이니, 벌어서 쌓는 순서를 정하는 것이 급합니다.' : '그 전까지는 그릇을 키우는 시기로 쓰세요.') :
        '재성이 강하게 오는 대운이 뚜렷하지 않습니다. 큰돈을 노리기보다 새는 곳을 막고 한 우물을 깊게 파는 쪽이 이 사주에 맞습니다.';
      M.topics.push({
        id: 'money', no: 3, title: '재물 — 버는 방식과 새는 곳', emoji: '💰',
        headline: style + ' · ' + (leaks.length ? '새는 곳 ' + Math.min(leaks.length, 3) + '가지' : '큰 구멍 없음'),
        story: [st1, st2, st3, st4].filter(Boolean),
        ev: [
          { k: '재성(돈의 그릇)', v: grade(jae) + ' · 정재 ' + jeongjae + ' · 편재 ' + pyeonjae },
          { k: '식상(버는 통로)', v: grade(sik) },
          { k: '비겁(나눠 갖는 힘)', v: grade(bi) },
          { k: '지장간 재성', v: jaeHidden.length ? jaeHidden.map(function (h) { return h.pillar + '주 ' + h.god + '(' + h.role + ')'; }).join(' · ') : '없음' }
        ],
        when: nextJ ? nextJ.fromAge + '~' + nextJ.toAge + '세 (' + nextJ.fromYear + '~' + nextJ.toYear + ')' : '뚜렷한 재성 대운 없음',
        do: ['수입 통장과 지출 통장을 분리하고, 통장 이름에 목적을 붙이세요.',
             '동업·보증·지인 돈은 문서 없이 진행하지 마세요.',
             (sik >= 1.2 ? '내가 만든 결과물(기술·콘텐츠)을 상품으로 굳히세요.' : '기술 하나를 유료로 팔 수 있는 수준까지 파세요.')]
      });
    })();

    /* ---- ④ 일·사업 ---- */
    (function () {
      var gwan = g.관성, inS = g.인성, sik = g.식상;
      var org = gwan >= 1.2 && inS >= 1.0;
      var indep = sik >= 1.6 || g.재성 >= 2.0;
      var st1 = '일하는 방식은 사주가 정해 둡니다. 이 사주는 ' + (gy ? gy.name : '격이 뚜렷하지 않은 구조') + '이고, ' +
        '조직의 힘(관성)은 ' + grade(gwan) + ' 편, 배움·문서(인성)는 ' + grade(inS) + ' 편, 만들어 내는 힘(식상)은 ' + grade(sik) + ' 편입니다.';
      var st2 = org && !indep ? '조직 안에서 인정받는 구조가 뚜렷합니다. 규칙과 절차가 있는 곳에서 오래 일할수록 자리가 올라갑니다. 혼자 나오면 그 힘을 잃습니다.' :
        indep && !org ? '혼자 판을 벌이는 쪽이 맞습니다. 남이 정한 규칙 안에 있으면 능력의 절반도 안 나옵니다. 대신 스스로 기준을 세우지 않으면 흐지부지됩니다.' :
          '조직과 독립 사이에서 흔들리는 구조입니다. 한 곳에 오래 붙기보다, 조직에 있으면서 내 이름의 일을 하나씩 쌓는 방식이 안전합니다.';
      var best = Object.keys(D.godCnt).sort(function (x, y) { return D.godCnt[y] - D.godCnt[x]; })[0] ||
        godOf(dS, HIDDEN[r.branches[1]][HIDDEN[r.branches[1]].length - 1]);
      var st3 = '가장 잘 맞는 일의 결은 ' + best + '입니다. ' + (GOD_JOB[best] || '') + '. ' +
        '업종을 고를 때는 이름보다 \'내가 무엇을 만들어 누구에게 넘기는가\'를 기준으로 보세요.';
      var st4 = '';
      if (String(job).indexOf('사업') >= 0) st4 = '지금 사업을 하고 있다면, 이 사주의 승부처는 사람이 아니라 구조입니다. 판을 키우기 전에 새는 곳(재물 항목)을 먼저 막으세요.';
      else if (String(job).indexOf('직장') >= 0) st4 = '지금 회사를 다니고 있다면, 이직은 급여가 아니라 \'' + best + '\'을 쓸 수 있는 자리인지로 판단하세요.';
      else if (String(job).indexOf('전환') >= 0) st4 = '지금이 준비·전환기라면, 이 사주는 새 판을 벌이기 전에 실력을 쌓는 구간이 더 잘 맞습니다. 전환은 대운이 바뀌는 해에 맞추세요.';
      else st4 = '지금 하는 일의 형태를 말씀하지 않으셨으니, 위 기준으로 지금 자리가 맞는지 스스로 점검해 보세요.';
      var move = nearestLuck(dn, function (d) { return ['편관', '정관'].indexOf(d.godStem) >= 0 || ['편관', '정관'].indexOf(d.godBranch) >= 0; });
      M.topics.push({
        id: 'work', no: 4, title: '일과 사업 — 어떤 판에서 이기는가', emoji: '🧭',
        headline: (org && !indep ? '조직에서 강한 구조' : indep && !org ? '독립에서 강한 구조' : '조직+내 이름의 일, 두 다리 구조'),
        story: [st1, st2, st3, st4].filter(Boolean),
        ev: [
          { k: '격', v: gy ? gy.name : '중화 구조' },
          { k: '관성·인성·식상', v: grade(gwan) + ' / ' + grade(inS) + ' / ' + grade(sik) },
          { k: '대표 재능', v: best + ' — ' + (GOD_JOB[best] || '') }
        ],
        when: move ? move.name + ' 대운 ' + move.fromAge + '~' + move.toAge + '세 (' + move.fromYear + '~' + move.toYear + ')' : '조직 변화가 큰 대운은 지나거나 멀리 있음',
        do: ['업종보다 \'무엇을 만들어 누구에게 넘기는가\'로 자리를 고르세요.',
             org && !indep ? '규칙이 분명한 조직에서 직책을 올리는 길이 가장 빠릅니다.' : '내 이름으로 남는 결과물을 꾸준히 쌓으세요.',
             '이직·창업은 대운이 바뀌는 해 전후 1년 안에 결정하세요.']
      });
    })();

    /* ---- ⑤ 인연·가정 ---- */
    (function () {
      var spEl = BRANCH_EL[r.branches[2]];
      var spGod = godOf(dS, HIDDEN[r.branches[2]][HIDDEN[r.branches[2]].length - 1]);
      var starGods = (meta.gender === '여') ? ['편관', '정관'] : ['편재', '정재'];
      var starCnt = (D.godCnt[starGods[0]] || 0) + (D.godCnt[starGods[1]] || 0);
      var spStage = D.twelve['일'];
      var chung = D.rels.filter(function (x) { return (x.type === '충' || x.type === '형' || x.type === '원진') && (x.a === '일' || x.b === '일'); });
      var st1 = '배우자 자리는 태어난 날의 아래 글자, ' + BRANCH_KO[r.branches[2]] + '입니다. 그 속의 중심 기운이 ' + j(spGod, '이라', '라') + ' ' +
        (godGroup(spGod) === '재성' ? '현실적이고 생활력 있는 사람에게 끌립니다.' :
          godGroup(spGod) === '관성' ? '책임감 있고 반듯한 사람에게 끌립니다.' :
            godGroup(spGod) === '인성' ? '생각이 깊고 나를 편안하게 해 주는 사람에게 끌립니다.' :
              godGroup(spGod) === '식상' ? '재미와 표현이 있는 사람에게 끌립니다.' : '나와 비슷한 사람에게 끌립니다.') +
        ' 12운성으로는 ' + (spStage || '—') + ' 자리라 ' + ((STAGE_READ[spStage] || {}).read || '') ;
      var st2 = '이성의 인연을 세는 별은 ' + starGods.join('·') + '입니다. 이 사주에는 ' + starCnt + '개가 드러나 ' +
        (starCnt >= 2 ? '인연이 여러 번 스칩니다. 한 사람으로 정리되지 않는 시기가 있으니, 관계를 시작할 때 조건을 흐리지 마세요.' :
          starCnt === 1 ? '한 사람에게 집중하는 편입니다. 다만 그 한 사람에게 모든 것을 걸면 흔들림도 큽니다.' :
            '드러난 인연의 별이 적습니다. 스스로 다가가고 표현해야 관계가 열립니다. 앉아서 기다리면 늦습니다.') + ' ' +
        (String(marital).indexOf('미혼') >= 0 ? '아직 혼인 전이라면, 위 시기를 기준으로 사람을 만나는 자리를 늘리는 것이 실제 도움이 됩니다.' :
          String(marital).indexOf('기혼') >= 0 ? '이미 가정이 있다면, 아래 갈등 지점을 미리 알아 두는 것이 이 자료의 쓸모입니다.' : '');
      var st3 = chung.length ? '갈등이 생기는 지점은 분명합니다 — ' + chung.map(function (x) { return '일지 ' + j(x.ko.charAt(0), '과', '와') + ' ' + (x.a === '일' ? x.b : x.a) + '주 ' + j(x.ko.charAt(1), '이', '가') + ' 만드는 ' + x.type; }).join(', ') + '. ' +
        '이 자리는 상대를 바꾸려 할 때 가장 크게 다툽니다. 바꾸려는 대신 \'무엇을 함께 하지 않을지\'를 정하는 편이 관계를 지킵니다.' :
        '배우자 자리가 부딪히지 않아 관계 자체는 안정적입니다. 다만 잔잔한 만큼 표현하지 않으면 서로를 잊습니다. 말로 확인하는 습관이 필요합니다.';
      var nextL = nearestLuck(dn, function (d) { return starGods.indexOf(d.godStem) >= 0 || starGods.indexOf(d.godBranch) >= 0; });
      var st4 = nextL ? '인연이 움직이는 시기는 ' + nextL.fromAge + '~' + nextL.toAge + '세(' + nextL.fromYear + '~' + nextL.toYear + '년) ' + nextL.name + ' 대운입니다.' : '배우자성이 강한 대운은 뚜렷하지 않아, 해마다 오는 세운의 움직임으로 시기를 봅니다.';
      /* 자녀 */
      var childGod = meta.gender === '여' ? '식상' : '관성';
      var childPillar = r.branches[3] !== null && r.branches[3] !== undefined ? D.twelve['시'] : null;
      var st5 = '자녀 자리는 태어난 시간(시주)입니다. ' + (childPillar ? '이 사주는 시주가 있어 자녀·말년의 결을 볼 수 있고, 그 자리의 기운은 ' + childPillar + '입니다.' : '태어난 시간을 몰라 시주가 비어 있어, 자녀·말년은 지금 단정하지 않습니다.');
      M.topics.push({
        id: 'love', no: 5, title: '인연과 가정', emoji: '💞',
        headline: (starCnt >= 2 ? '인연이 여러 번 스치는 구조' : starCnt === 1 ? '한 사람에게 깊어지는 구조' : '먼저 다가가야 열리는 구조') + ' · 갈등 지점 ' + chung.length + '곳',
        story: [st1, st2, st3, st4, st5].filter(Boolean),
        ev: [
          { k: '배우자 자리', v: BRANCH_KO[r.branches[2]] + ' · ' + spGod + ' · 12운성 ' + (spStage || '—') },
          { k: '인연의 별', v: starGods.join('·') + ' ' + starCnt + '개' },
          { k: '일지와 부딪힘', v: chung.length ? chung.map(function (x) { return x.ko + '(' + x.type + ')'; }).join(' · ') : '없음' }
        ],
        when: nextL ? nextL.fromAge + '~' + nextL.toAge + '세 (' + nextL.fromYear + '~' + nextL.toYear + ')' : '세운의 움직임으로 판단',
        do: ['상대를 바꾸려 하지 말고, 함께 하지 않을 것을 정하세요.',
             '인연은 기다리는 것이 아니라 만나는 자리를 늘리는 것입니다.',
             '큰 결정(동거·혼인·이사)은 대운이 바뀌는 해에 맞추세요.']
      });
    })();

    /* ---- ⑥ 건강·주의 시기 ---- */
    (function () {
      var cnt = r.elements || [0, 0, 0, 0, 0];
      var over = [], lack = [];
      [0, 1, 2, 3, 4].forEach(function (e) { if (cnt[e] >= 3) over.push(e); if (cnt[e] === 0) lack.push(e); });
      var st1 = '몸은 오행의 균형을 그대로 따릅니다. 이 사주는 ' +
        (over.length ? listKo(over.map(function (e) { return EL_KO[e]; })) + ' 기운이 많고 ' : '') +
        (lack.length ? listKo(lack.map(function (e) { return EL_KO[e]; })) + ' 기운이 비어 있습니다.' : '다섯 기운이 고루 있습니다.');
      var st2 = over.length ? '많은 기운은 넘쳐서 병이 됩니다 — ' + over.map(function (e) { return EL_KO[e] + '(' + EL_BODY[e] + ')'; }).join(', ') + ' 쪽이 과열되기 쉽습니다. 흥분·과로·과식처럼 그 기운을 더하는 습관을 줄이세요.' :
        '넘치는 기운은 없어 급격한 병보다 만성 피로 쪽을 살피면 됩니다.';
      var st3 = lack.length ? '비어 있는 기운은 채워야 버팁니다 — ' + lack.map(function (e) { return EL_KO[e] + '(' + EL_BODY[e] + ')'; }).join(', ') + '. ' +
        listKo(lack.map(function (e) { return EL_HABIT[e]; })) + ' 같은 습관이 실제로 도움이 됩니다.' : '';
      var risks = [];
      if (dn && dn.list) {
        dn.list.forEach(function (d) {
          D.pillar.forEach(function (p) {
            if (p.branch === null || p.branch === undefined) return;
            if (findPair(CHUNG, p.branch, d.branch) && (p.key === '일' || p.key === '월') && d.toAge > dn.age && d.fromAge <= dn.age + 30) {
              risks.push(d.fromAge + '~' + d.toAge + '세 ' + d.name + ' 대운(' + d.fromYear + '~' + d.toYear + ')');
            }
          });
        });
      }
      var st4 = risks.length ? '몸이 신호를 보내기 쉬운 구간은 ' + risks.slice(0, 2).join(' / ') + '입니다. 이 시기에는 검진과 휴식을 미루지 마세요.' :
        '충이 크게 걸린 대운이 없어, 급격한 사고보다 생활 습관이 수명을 가릅니다.';
      M.topics.push({
        id: 'health', no: 6, title: '건강과 주의 시기', emoji: '🍃',
        headline: (lack.length ? listKo(lack.map(function (e) { return EL_KO[e]; })) + ' 보충이 핵심' : '균형 유지가 핵심') + ' · 주의 구간 ' + risks.length + '곳',
        story: [st1, st2, st3, st4].filter(Boolean),
        ev: [
          { k: '오행 분포', v: ['나무', '불', '흙', '쇠', '물'].map(function (n, i) { return n + ' ' + cnt[i]; }).join(' · ') },
          { k: '넘침 / 비어 있음', v: (over.length ? over.map(function (e) { return EL_KO[e]; }).join('·') : '없음') + ' / ' + (lack.length ? lack.map(function (e) { return EL_KO[e]; }).join('·') : '없음') }
        ],
        when: risks.length ? risks.slice(0, 2).join(' · ') : '충이 큰 구간 없음',
        do: [lack.length ? j(listKo(lack.map(function (e) { return EL_HABIT[e]; })), '을', '를') + ' 일상에 넣으세요.' : '규칙적인 수면과 식사가 최고의 보약입니다.',
             over.length ? listKo(over.map(function (e) { return EL_KO[e]; })) + ' 기운을 더하는 습관(과로·과식·흥분)을 줄이세요.' : '무리한 일정은 몸이 먼저 신호를 보냅니다.',
             '주의 구간 1년 전부터 검진 주기를 당기세요.']
      });
    })();

    /* ---- ⑦ 지금 고민 직격 ---- */
    (function () {
      var byId = function (id) { return M.topics.filter(function (t) { return t.id === id; })[0] || M.topics[1]; };
      var title = '지금 가장 급한 물음', target = byId('now'), st = '';
      if (String(job).indexOf('사업') >= 0) {
        target = byId('money');
        title = '사업하는 분이 지금 가장 궁금한 것 — 돈과 판의 방향';
        st = '사업을 하고 계시니 돈의 구조부터 짚습니다. ' + byId('money').headline + '. 여기에 지금 10년의 날씨가 겹칩니다 — ' + byId('now').headline + '. ' +
          '이 둘이 같은 방향이면 판을 키우고, 어긋나면 버티면서 새는 곳을 막는 쪽이 맞습니다.';
      } else if (String(job).indexOf('직장') >= 0) {
        target = byId('work');
        title = '직장생활에서 지금 가장 궁금한 것 — 이직과 승진';
        st = '회사를 다니고 계시니 일의 판부터 짚습니다. ' + byId('work').headline + '. 옮길 시기는 ' + (byId('work').when || '대운이 바뀌는 해') + '입니다. ' +
          '지금 10년의 흐름이 ' + byId('now').headline + '인 것을 함께 보면, 결정의 무게가 어디에 실려야 하는지 보입니다.';
      } else if (String(marital).indexOf('미혼') >= 0) {
        target = byId('love');
        title = '혼인 전에 가장 궁금한 것 — 인연의 시기';
        st = '아직 혼인 전이라면 인연의 시기가 가장 급합니다. ' + byId('love').headline + '. 움직이는 구간은 ' + (byId('love').when || '세운의 흐름') + '입니다. ' +
          '사람이 없는 것이 아니라, 만나는 자리가 좁은 경우가 많습니다.';
      } else if (String(job).indexOf('전환') >= 0) {
        target = byId('now');
        title = '준비·전환기에 가장 궁금한 것 — 지금 움직여도 되는가';
        st = '전환기라면 지금 움직여도 되는지가 가장 급합니다. 답은 ' + byId('now').headline + '입니다. ' + (byId('now').do[0] || '');
      } else {
        st = '지금 가장 급한 물음에 정면으로 답합니다. 이 사주는 ' + byId('now').headline + '입니다. ' + (byId('now').do[0] || '');
      }
      M.topics.push({
        id: 'direct', no: 7, title: title, emoji: '🎯',
        headline: target.headline,
        story: [st, target.story[0]],
        ev: target.ev.slice(0, 2),
        when: target.when,
        do: target.do.slice(0, 2)
      });
    })();

    /* ---- ⑧ 결론·처방 ---- */
    (function () {
      var t1 = M.topics[0], t2 = M.topics[1];
      var yongKo = EL_KO[a.yong];
      var st1 = '지금까지의 계산을 한 문장으로 줄이면 이렇습니다 — ' + t1.headline + ', 그리고 ' + t2.headline + '.';
      var st2 = '올해 할 일은 세 가지입니다. 첫째, ' + (t2.do[0] || '') + ' 둘째, ' + (M.topics[2].do[0] || '') + ' 셋째, ' + (M.topics[5].do[0] || '');
      var st3 = '기운을 보태는 방법은 간단합니다. 부족한 ' + yongKo + ' 기운을 ' + EL_COLOR[a.yong] + ' 색과 ' + EL_DIR[a.yong] + ' 방향, 그리고 ' + j(EL_HABIT[a.yong], '으로', '로') + ' 채우세요. 좋은 일은 ' + EL_DIR[a.yong] + '에서, 큰 결정은 오전에 하는 것이 이 사주에 맞습니다.';
      M.topics.push({
        id: 'final', no: 8, title: '결론과 행동 처방', emoji: '🧾',
        headline: t1.headline + ' / ' + t2.headline,
        story: [st1, st2, st3],
        ev: [{ k: '용신', v: EL_KO[a.yong] + ' · ' + EL_COLOR[a.yong] + ' · ' + EL_DIR[a.yong] },
             { k: '피할 기운', v: EL_KO[a.avoid] }],
        when: t2.when,
        do: [t2.do[0] || '', M.topics[2].do[0] || '', M.topics[5].do[0] || '']
      });
    })();

    M.oneLine = M.topics[0].headline + ' · ' + M.topics[1].headline;
    return M;
  }

  global.MGM = { build: build, godOf: godOf, twelveOf: twelveOf, hiddenOf: hiddenOf,
                 STEM_KO: STEM_KO, BRANCH_KO: BRANCH_KO, STEM_H: STEM_H, BRANCH_H: BRANCH_H,
                 EL_KO: EL_KO, EL_COLOR: EL_COLOR, EL_DIR: EL_DIR, STAGE_READ: STAGE_READ };

  /* 캐시 — 같은 분석 객체에는 한 번만 */
  var lastKey = null, lastVal = null;
  global.MGMBuild = function (a) {
    if (!a || !a.r) return null;
    var k = [a.r.stems.join(','), a.r.branches.join(','), a.level].join('|');
    if (k === lastKey && lastVal) return lastVal;
    try { lastVal = build(a); lastKey = k; } catch (e) { console.warn('MGM build failed', e); lastVal = null; }
    return lastVal;
  };
})(window);

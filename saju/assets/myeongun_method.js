/* =====================================================================
   명운사주 통변 기법 엔진 v2  (assets/myeongun_method.js)
   ---------------------------------------------------------------
   · 계산: 원국 8자 → 지장간(여기·중기·정기) → 12운성 → 합·충·형·파·해
           → 대운·세운·월운이 원국과 만나는 방식
   · 출력: 인생 전 과정(초년·청년·장년·중년 이후) + 분야별 결론
   · 문체: 본문에는 어려운 명리 용어를 쓰지 않는다.
           (근거 상자에도 '돈의 별', '조직의 별'처럼 쉬운 말로 적는다)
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

  var HIDDEN = [[9], [9, 7, 5], [4, 2, 0], [0, 1], [1, 9, 4], [4, 6, 2],
                [2, 5, 3], [3, 1, 5], [4, 8, 6], [6, 7], [7, 3, 4], [4, 0, 8]];
  var HID_ROLE = { 1: ['정기'], 2: ['여기', '정기'], 3: ['여기', '중기', '정기'] };

  var TWELVE = ['장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절', '태', '양'];
  var TWELVE_START = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3];

  var YUKHAP = { '자축': '토', '인해': '목', '묘술': '화', '진유': '금', '사신': '수', '오미': '토' };
  var SAMHAP = [{ b: '신자진', el: 4 }, { b: '해묘미', el: 0 }, { b: '인오술', el: 1 }, { b: '사유축', el: 3 }];
  var BANGHAP = [{ b: '인묘진', el: 0 }, { b: '사오미', el: 1 }, { b: '신유술', el: 3 }, { b: '해자축', el: 4 }];
  var CHUNG = ['자오', '축미', '인신', '묘유', '진술', '사해'];
  var HYEONG3 = ['인사신', '축술미'];
  var HYEONG2 = ['자묘'];
  var PA = ['자유', '축진', '인해', '묘오', '사신', '술미'];
  var HAE = ['자미', '축오', '인사', '묘진', '신해', '유술'];
  var WONJIN = ['자미', '축오', '인유', '묘신', '진해', '사술'];

  /* 기세를 쉬운 말로 */
  var STAGE_PLAIN = {
    '장생': '새로 시작하는 힘이 붙는 때', '목욕': '끌림과 감정이 앞서기 쉬운 때',
    '관대': '자리를 잡고 이름을 얻는 때', '건록': '내 힘으로 서는 때',
    '제왕': '기세가 가장 센 때', '쇠': '속도를 줄이고 지키는 때',
    '병': '몸과 마음을 돌보는 때', '사': '끝을 정리하는 때',
    '묘': '겉으로 드러나지 않게 쌓는 때', '절': '끊고 새로 시작하는 때',
    '태': '아직 모습은 없지만 속으로 자라는 때', '양': '천천히 키워야 결실이 커지는 때'
  };

  var ILGAN_IMAGE = ['큰 나무', '풀과 덩굴', '한낮의 해', '촛불', '큰 산', '기름진 밭',
                     '무쇠', '보석', '큰 바다', '시냇물과 비'];
  var ILGAN_KEY = ['곧게 뻗어 밀고 나가는 힘', '부드럽게 감아 올라 남이 못 하는 틈을 찾는 감각',
                   '환하게 비추어 사람을 끌어당기는 힘', '작은 것도 놓치지 않고 밝히는 통찰',
                   '흔들리지 않고 자리를 지키는 안정감', '넓게 품고 실제로 해내는 실무력',
                   '단번에 끊고 결정하는 결단력', '끝까지 다듬어 완성도를 높이는 손',
                   '크게 받아들이고 멀리 보는 그릇', '스며들어 흐르게 하는 지혜와 감수성'];

  var SEASON = [{ n: '봄', d: '움트는 기운' }, { n: '여름', d: '뻗는 기운' },
                { n: '가을', d: '거두는 기운' }, { n: '겨울', d: '저장하는 기운' }];
  var BRANCH_SEASON = [3, 3, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3];

  /* 십성 → 쉬운 말 */
  var GOD_PLAIN = {
    '비견': '나와 같은 편(동료·경쟁자)', '겁재': '나눠 갖는 몫(경쟁·동업)',
    '식신': '만들어 내는 재주', '상관': '알리고 표현하는 재주',
    '편재': '크게 돌리는 돈', '정재': '꾸준히 모으는 돈',
    '편관': '압박을 버티는 힘', '정관': '조직에서 인정받는 힘',
    '편인': '전문적으로 파고드는 힘', '정인': '배우고 문서로 남기는 힘'
  };
  var GOD_JOB = {
    '비견': '내 이름을 걸고 직접 하는 일(자영업·현장·전문 기술)', '겁재': '경쟁이 있는 영업·판촉·승부가 걸린 일',
    '식신': '기술·요리·교육·콘텐츠처럼 만들어 내는 일', '상관': '기획·디자인·마케팅·방송처럼 알리고 개선하는 일',
    '편재': '유통·중개·투자·사업처럼 큰 물이 도는 일', '정재': '회계·관리·금융·급여처럼 꾸준히 쌓는 일',
    '편관': '현장·개척·단속·수사처럼 압박을 버티는 일', '정관': '공직·조직 관리자·규제·감사처럼 질서 안에서 인정받는 일',
    '편인': '연구·상담·의료·특수 자격처럼 파고드는 일', '정인': '교육·행정·문서·학술처럼 배움과 기록이 중심인 일'
  };

  function elOfStem(s) { return STEM_EL[s]; }
  function elOfBranch(b) { return BRANCH_EL[b]; }
  function isYang(s) { return s % 2 === 0; }

  function godOf(dS, s) {
    if (s === null || s === undefined) return null;
    var me = elOfStem(dS), you = elOfStem(s);
    var same = isYang(dS) === isYang(s);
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
  function grpPlain(grp) {
    return { 비겁: '나와 같은 편', 식상: '만들고 표현하는 재주', 재성: '돈을 다루는 재주',
             관성: '조직과 책임을 맡는 힘', 인성: '배우고 쌓는 힘' }[grp] || '';
  }
  function twelveOf(dS, b) {
    if (b === null || b === undefined) return null;
    var st = TWELVE_START[dS];
    var i = isYang(dS) ? ((b - st + 12) % 12) : ((st - b + 12) % 12);
    return TWELVE[i];
  }
  function pairKey(a, b) { return BRANCH_KO[a] + BRANCH_KO[b]; }
  function inPair(list, a, b) {
    var k = pairKey(a, b), k2 = pairKey(b, a);
    return list.indexOf(k) >= 0 || list.indexOf(k2) >= 0;
  }
  function hiddenOf(b) {
    var arr = HIDDEN[b] || [];
    var roles = HID_ROLE[arr.length] || ['정기'];
    return arr.map(function (s, i) { return { stem: s, role: roles[i] }; });
  }
  function hasJong(w) {
    w = String(w || '');
    if (!w) return false;
    var c = w.charCodeAt(w.length - 1);
    if (c < 0xAC00 || c > 0xD7A3) return false;
    return (c - 0xAC00) % 28 !== 0;
  }
  function j(w, a, b) { return String(w == null ? '' : w) + (hasJong(w) ? a : b); }
  function pct(v) { return Math.round(v * 100); }
  function grade(v) { return v >= 2.2 ? '넉넉한' : v >= 1.2 ? '보통 정도인' : v >= 0.6 ? '얇은' : '아주 얇은'; }
  function listKo(arr) {
    var x = arr.filter(Boolean);
    if (!x.length) return '';
    if (x.length === 2) return x[0] + '·' + x[1];
    return x.slice(0, -1).join(', ') + ' 그리고 ' + x[x.length - 1];
  }

  /* ---------- 원국 해부 ---------- */
  function dissect(a) {
    var r = a.r, dS = r.dS;
    var keys = ['년', '월', '일', '시'];
    var out = { dS: dS, pillar: keys.map(function (p, i) { return { key: p, stem: r.stems[i], branch: r.branches[i] }; }) };

    var sky = [r.stems[0], r.stems[1], r.stems[3]].filter(function (x) { return x !== null && x !== undefined; });
    out.hidden = out.pillar.map(function (p) {
      if (p.branch === null || p.branch === undefined) return { key: p.key, branch: null, items: [] };
      var items = hiddenOf(p.branch).map(function (h) {
        var exposed = sky.indexOf(h.stem) >= 0;
        var sameEl = sky.some(function (s) { return elOfStem(s) === elOfStem(h.stem); });
        return { stem: h.stem, role: h.role, god: godOf(dS, h.stem), grp: godGroup(godOf(dS, h.stem)),
                 exposed: exposed, rooted: exposed || sameEl };
      });
      return { key: p.key, branch: p.branch, items: items };
    });

    out.roots = sky.map(function (s, idx) {
      var hold = [];
      out.hidden.forEach(function (h) {
        h.items.forEach(function (it) { if (elOfStem(it.stem) === elOfStem(s)) hold.push({ pillar: h.key, role: it.role }); });
      });
      return { stem: s, pillar: ['년', '월', '시'][idx] || '—', el: elOfStem(s), hold: hold, weak: hold.length === 0 };
    });

    out.twelve = {};
    out.pillar.forEach(function (p) { out.twelve[p.key] = twelveOf(dS, p.branch); });

    out.rels = [];
    var bs = out.pillar.filter(function (p) { return p.branch !== null && p.branch !== undefined; });
    for (var i = 0; i < bs.length; i++) {
      for (var k = i + 1; k < bs.length; k++) {
        var A = bs[i], B = bs[k], x = A.branch, y = B.branch;
        if (YUKHAP[pairKey(x, y)] || YUKHAP[pairKey(y, x)]) out.rels.push({ type: '육합', a: A.key, b: B.key, ko: BRANCH_KO[x] + BRANCH_KO[y] });
        if (inPair(CHUNG, x, y)) out.rels.push({ type: '충', a: A.key, b: B.key, ko: BRANCH_KO[x] + BRANCH_KO[y] });
        if (inPair(PA, x, y)) out.rels.push({ type: '파', a: A.key, b: B.key, ko: BRANCH_KO[x] + BRANCH_KO[y] });
        if (inPair(HAE, x, y)) out.rels.push({ type: '해', a: A.key, b: B.key, ko: BRANCH_KO[x] + BRANCH_KO[y] });
        if (inPair(WONJIN, x, y)) out.rels.push({ type: '원진', a: A.key, b: B.key, ko: BRANCH_KO[x] + BRANCH_KO[y] });
        if (inPair(HYEONG2, x, y)) out.rels.push({ type: '형', a: A.key, b: B.key, ko: BRANCH_KO[x] + BRANCH_KO[y] });
      }
    }
    HYEONG3.forEach(function (grp) {
      var hit = [];
      grp.split('').forEach(function (c) {
        var b = BRANCH_KO.indexOf(c);
        bs.forEach(function (p) { if (p.branch === b && hit.indexOf(p.key) < 0) hit.push(p.key); });
      });
      if (hit.length >= 2) out.rels.push({ type: '형', a: hit[0], b: hit[1], ko: grp, full: hit.length === 3 });
    });
    SAMHAP.forEach(function (g) {
      var hit = [];
      g.b.split('').forEach(function (c) {
        var b = BRANCH_KO.indexOf(c);
        bs.forEach(function (p) { if (p.branch === b && hit.indexOf(p.branch) < 0) hit.push(p.branch); });
      });
      if (hit.length === 3) out.rels.push({ type: '삼합', ko: g.b, el: g.el, full: true });
      else if (hit.length === 2) out.rels.push({ type: '반합', ko: g.b, el: g.el });
    });
    BANGHAP.forEach(function (g) {
      var hit = [];
      g.b.split('').forEach(function (c) {
        var b = BRANCH_KO.indexOf(c);
        bs.forEach(function (p) { if (p.branch === b && hit.indexOf(p.branch) < 0) hit.push(p.branch); });
      });
      if (hit.length === 3) out.rels.push({ type: '방합', ko: g.b, el: g.el, full: true });
    });

    var grp = { 비겁: 0, 식상: 0, 재성: 0, 관성: 0, 인성: 0 };
    var godCnt = {};
    out.pillar.forEach(function (p, i) {
      if (p.stem !== null && p.stem !== undefined && p.key !== '일') {
        var g1 = godOf(dS, p.stem);
        grp[godGroup(g1)] += (p.key === '월' ? 1.2 : 0.9);
        godCnt[g1] = (godCnt[g1] || 0) + 1;
      }
      if (p.branch !== null && p.branch !== undefined) {
        out.hidden[i].items.forEach(function (it) {
          grp[it.grp] += it.role === '정기' ? 1.3 : it.role === '중기' ? 0.55 : 0.35;
          if (it.role === '정기') godCnt[it.god] = (godCnt[it.god] || 0) + 1;
        });
      }
    });
    out.grp = grp;
    out.godCnt = godCnt;
    out.exposedGods = [];
    out.hidden.forEach(function (h) {
      h.items.forEach(function (it) { if (it.exposed && it.role === '정기') out.exposedGods.push(it.god); });
    });
    out.season = SEASON[BRANCH_SEASON[r.branches[1]]];
    return out;
  }

  /* ---------- 운 ---------- */
  function luckOf(a, D, stem, branch, label) {
    var dS = D.dS;
    var out = {
      label: label, stem: stem, branch: branch,
      name: (stem !== null && branch !== null) ? STEM_KO[stem] + BRANCH_KO[branch] : '',
      godS: stem === null || stem === undefined ? null : godOf(dS, stem),
      godB: branch === null || branch === undefined ? null : godOf(dS, HIDDEN[branch][HIDDEN[branch].length - 1]),
      stage: twelveOf(dS, branch), open: [], hold: []
    };
    if (branch === null || branch === undefined) return out;
    D.pillar.forEach(function (p) {
      if (p.branch === null || p.branch === undefined) return;
      if (YUKHAP[pairKey(p.branch, branch)]) out.hold.push({ with: p.key, how: '육합', ko: BRANCH_KO[p.branch] + BRANCH_KO[branch] });
      var sameGroup = SAMHAP.some(function (g) { return g.b.indexOf(BRANCH_KO[p.branch]) >= 0 && g.b.indexOf(BRANCH_KO[branch]) >= 0 && BRANCH_KO[p.branch] !== BRANCH_KO[branch]; });
      if (sameGroup) out.hold.push({ with: p.key, how: '반합', ko: BRANCH_KO[p.branch] + BRANCH_KO[branch] });
      if (inPair(CHUNG, p.branch, branch)) out.open.push({ with: p.key, how: '충', ko: BRANCH_KO[p.branch] + BRANCH_KO[branch] });
      if (inPair(PA, p.branch, branch)) out.open.push({ with: p.key, how: '파', ko: BRANCH_KO[p.branch] + BRANCH_KO[branch] });
      if (inPair(HAE, p.branch, branch)) out.open.push({ with: p.key, how: '해', ko: BRANCH_KO[p.branch] + BRANCH_KO[branch] });
      if (inPair(HYEONG2, p.branch, branch)) out.open.push({ with: p.key, how: '형', ko: BRANCH_KO[p.branch] + BRANCH_KO[branch] });
    });
    return out;
  }
  function roleOf(a, el) {
    if (el === null || el === undefined) return '보통';
    if (el === a.yong) return '도움';
    if (el === a.yong2) return '도움';
    if (el === a.avoid) return '부담';
    return '보통';
  }
  function nearestLuck(dn, pred, w) {
    if (!dn || !dn.list) return null;
    var cap = Math.min(dn.age + (w || 30), 80);
    var hits = dn.list.filter(pred).filter(function (d) { return d.toAge > dn.age && d.fromAge <= cap; });
    hits.sort(function (x, y) { return x.fromAge - y.fromAge; });
    return hits[0] || null;
  }

  /* ---------- 월운 (올해 12달) ---------- */
  var MONTH_NAMES = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
  function monthLuck(a, D, yearStem) {
    /* 병오년 → 경인월 시작 (년간에 따른 인월 천간) */
    var startStem = [(2 + 2) % 10, (4 + 2) % 10, (6 + 2) % 10, (8 + 2) % 10, (10 + 2) % 10][0];
    var yS = yearStem % 10;
    var inStem = yS % 5 === 0 ? 2 : yS % 5 === 1 ? 4 : yS % 5 === 2 ? 6 : yS % 5 === 3 ? 8 : 0;
    var rows = [];
    for (var i = 0; i < 12; i++) {
      var s = (inStem + i) % 10;
      var b = (2 + i) % 12; /* 인월(2)부터 */
      var god = godOf(D.dS, s);
      rows.push({ m: i, stem: s, branch: b, god: god, grp: godGroup(god), stage: twelveOf(D.dS, b) });
    }
    return rows;
  }

  /* =====================================================================
     항목 만들기
     ===================================================================== */
  function build(a) {
    var D = dissect(a);
    var dS = D.dS, r = a.r;
    var level = a.level || '중화';
    var g = D.grp, gy = (a.wg && a.wg.gyeok) || null;
    var dn = (a.wg && a.wg.daeun) || null;
    var cur = dn && dn.current ? dn.current : null;
    var ys = (a.wg && a.wg.ys) || null;
    var meta = a.meta || {};
    var situation = meta.situation || {};
    var job = String(situation.job || ''), marital = String(situation.marital || '');
    var T = [];
    var yongKo = EL_KO[a.yong], avoidKo = EL_KO[a.avoid];
    var strongGroup = Object.keys(g).sort(function (x, y) { return g[y] - g[x]; })[0];
    var weakGroup = Object.keys(g).sort(function (x, y) { return g[x] - g[y]; })[0];

    var M = { D: D, a: a, level: level, g: g, weakGroup: weakGroup };
    M.ilgan = { stem: dS, ko: STEM_KO[dS], hanja: STEM_H[dS], el: elOfStem(dS), image: ILGAN_IMAGE[dS], key: ILGAN_KEY[dS] };

    /* ① 기질과 성향 (장점·단점) */
    (function () {
      var mGod = godOf(dS, HIDDEN[r.branches[1]][HIDDEN[r.branches[1]].length - 1]);
      var dGod = godOf(dS, HIDDEN[r.branches[2]][HIDDEN[r.branches[2]].length - 1]);
      var season = D.season;
      var stage = D.twelve['일'];
      var strong = strongGroup;
      var weak = weakGroup;
      var p1 = '당신을 자연에 빗대면 ' + M.ilgan.image + '입니다. ' + M.ilgan.key + '이 이 사람의 기본 무기입니다. ' +
        '태어난 달이 ' + season.n + '이라 성격의 바탕에는 ' + season.d + '이 깔려 있습니다. ' +
        (season.n === '봄' ? '새로운 것을 시작할 때 가장 살아나고, 멈춰 있는 상태를 오래 견디지 못합니다.' :
          season.n === '여름' ? '표현이 빠르고 열정이 앞서며, 감정이 식으면 회복에 시간이 걸립니다.' :
            season.n === '가을' ? '결과와 완성도를 따지고, 쓸데없는 것을 잘라내는 데 주저하지 않습니다.' :
              '속으로 깊이 저장하고 겉으로 쉽게 드러내지 않아, 오해받을 때가 있습니다.');
      var p2 = '사람들이 처음 보는 모습은 ' + grpPlain(godGroup(mGod)) + '이 강한 사람입니다. ' + GOD_JOB[mGod] + ' 쪽에서 먼저 알아봅니다. ' +
        '반면 혼자 있을 때, 가족 앞에서의 얼굴은 ' + GOD_PLAIN[dGod] + ' 쪽이라 ' +
        (godGroup(dGod) === '인성' ? '혼자 생각을 정리하는 시간이 없으면 금방 지칩니다.' :
          godGroup(dGod) === '식상' ? '하고 싶은 말을 참으면 속이 먼저 상합니다.' :
            godGroup(dGod) === '재성' ? '쓸 곳을 정해 두지 않으면 돈과 시간이 새기 쉽습니다.' :
              godGroup(dGod) === '관성' ? '책임을 혼자 떠안는 습관이 있습니다.' : '내 사람과 내 편을 확실히 가르는 편입니다.');
      var p3 = '나를 받쳐 주는 힘은 ' + pct(a.strength) + '% 정도로 ' + (level === '신강' ? '센 편' : level === '신약' ? '얇은 편' : '균형에 가까운 편') + '입니다. ' +
        (level === '신강' ? '밀고 나가는 힘이 좋아 결정이 빠르지만, 그 힘을 밖으로 쓰지 않으면 사람과 부딪힙니다. 혼자 결정하고 혼자 책임지는 자리가 맞습니다.' :
          level === '신약' ? '혼자 밀어붙이면 오래 못 갑니다. 배움·사람·시스템을 내 편으로 만들 때 실력이 두 배가 됩니다. 큰 판을 혼자 벌이는 일은 피하는 게 좋습니다.' :
            '어느 판에도 잘 맞습니다. 다만 스스로 방향을 정하지 않으면 남의 판에 끌려다닙니다.');
      var st = '가장 두꺼운 힘은 ' + grpPlain(strong) + '입니다. ' + (
        strong === '식상' ? '만들고 표현하는 힘이 좋아, 머릿속을 결과물로 꺼내 놓는 일에서 신뢰를 얻습니다.' :
          strong === '재성' ? '셈이 빠르고 현실 감각이 좋습니다. 다만 그릇보다 욕심이 앞서면 손에 쥔 것도 놓치기 쉽습니다.' :
            strong === '관성' ? '맡은 일을 끝까지 해내는 책임감이 강점입니다. 규칙과 절차가 분명한 곳에서 인정을 받습니다.' :
              strong === '인성' ? '배우고 정리하는 힘이 좋습니다. 다만 생각이 실행보다 길어지면 기회가 지나갑니다.' :
                '내 힘으로 서는 힘이 좋습니다. 여럿이 함께할 때는 몫을 문서로 남겨야 탈이 없습니다.');
      var st2 = '반대로 가장 얇은 힘은 ' + grpPlain(weak) + '입니다. ' +
        (weak === '인성' ? '혼자 배우고 정리하는 시간을 일부러 내지 않으면, 경험만 쌓이고 자산이 되지 않습니다.' :
          weak === '식상' ? '내 생각을 말과 글로 꺼내는 연습이 필요합니다. 잘해 놓고도 알리지 못해 손해를 봅니다.' :
            weak === '재성' ? '벌 줄 아는데 모으는 힘이 약합니다. 통장을 나누고 자동이체를 걸어 두는 장치가 필요합니다.' :
              weak === '관성' ? '규칙과 책임에서 자유로우려는 마음이 큽니다. 자유로운 대신 조직의 보호를 못 받습니다.' :
                '혼자서는 잘해도 사람에게 기대는 법을 익혀야 오래 갑니다.');
      T.push({
        id: 'talent', no: 1, title: '타고난 성격과 성향 · 강점과 약점', emoji: '🌱',
        headline: M.ilgan.image + ' — ' + M.ilgan.key,
        story: [p1, p2, p3, st, st2],
        ev: [
          { k: '나를 상징하는 것', v: M.ilgan.image + ' · ' + EL_KO[elOfStem(dS)] },
          { k: '태어난 달', v: BRANCH_KO[r.branches[1]] + ' · ' + season.n },
          { k: '겉으로 보이는 힘', v: GOD_PLAIN[mGod] },
          { k: '받쳐 주는 힘', v: pct(a.strength) + '%' }
        ],
        when: stage ? STAGE_PLAIN[stage] : '',
        do: ['내 강점(' + grpPlain(strong) + ')을 쓰는 자리를 일부러 만드세요.',
             '약한 부분(' + grpPlain(weak) + ')은 사람과 장치로 보완하세요.']
      });
    })();

    /* ② 도움이 되는 기운·색·환경 */
    (function () {
      var jh = (a.wg && a.wg.joohu) ? a.wg.joohu : null;
      var needEl = (jh && jh.need !== null && jh.need !== undefined) ? jh.need : a.yong;
      var cnt = r.elements || [0, 0, 0, 0, 0];
      var over = [], lack = [];
      [0, 1, 2, 3, 4].forEach(function (e) { if (cnt[e] >= 3) over.push(e); if (cnt[e] === 0) lack.push(e); });
      var COLORS = ['초록·청록·연두', '빨강·주황·분홍', '노랑·베이지·황토', '흰색·은색·회색', '검정·남색·파랑'];
      var DIRS = ['동쪽', '남쪽', '중앙(가까운 곳)', '서쪽', '북쪽'];
      var PLACES = ['공원·숲·화원, 창가 자리', '햇볕 드는 남향 자리, 밝은 실내', '낮은 산·흙길·텃밭, 안정된 자리', '정돈된 사무 공간, 서쪽 자리', '강·바다·물가, 조용하고 어두운 자리'];
      var HABITS = ['아침 산책과 나무·화초 기르기', '햇볕 쬐기와 가벼운 유산소 운동', '규칙적인 식사와 맨발 걷기', '깊은 호흡과 금연·정리정돈', '충분한 수면과 물 마시기'];
      var p1 = '사주에는 넘치는 기운과 모자란 기운이 있습니다. 이 사주는 ' +
        (over.length ? listKo(over.map(function (e) { return EL_KO[e]; })) + ' 기운이 넘치고 ' : '') +
        (lack.length ? listKo(lack.map(function (e) { return EL_KO[e]; })) + ' 기운이 비어 있습니다.' : '다섯 기운이 고르게 있습니다.');
      var p2 = '그래서 당신에게 도움이 되는 기운은 ' + EL_KO[needEl] + '입니다. ' +
        (needEl === 4 ? '물처럼 흐르고 쉬어 가는 것이 몸과 마음에 약이 됩니다. 사람 사이도 너무 꽉 조이지 말고 여백을 두세요.' :
          needEl === 1 ? '햇볕과 온기, 사람을 만나는 자리가 약이 됩니다. 혼자 오래 있으면 기운이 가라앉습니다.' :
            needEl === 0 ? '새로 시작하는 일, 배우는 자리가 약이 됩니다. 멈춰 있으면 답답해집니다.' :
              needEl === 3 ? '매듭짓는 결단과 정리가 약이 됩니다. 미루는 습관이 가장 큰 손해입니다.' :
                '중심을 잡는 규칙과 루틴이 약이 됩니다. 생활이 흐트러지면 판단도 흐트러집니다.');
      var p3 = '도움이 되는 색은 ' + COLORS[needEl] + ', 도움이 되는 방향은 ' + DIRS[needEl] + '입니다. ' +
        '옷·소품·방석처럼 몸에 가까운 것에 이 색을 쓰고, 책상이나 침대 머리를 ' + DIRS[needEl] + ' 쪽으로 두면 좋습니다. ' +
        '도움이 되는 환경은 ' + PLACES[needEl] + '입니다.';
      var p4 = '반대로 피하는 것이 좋은 것은 ' + EL_KO[a.avoid] + ' 기운입니다. ' +
        (a.avoid === over[0] ? '이미 넘치는 기운이라 더하면 바로 탈이 납니다. ' : '') +
        '색으로는 ' + COLORS[a.avoid] + '을 큰 면적에 쓰지 말고, ' + EL_HAN[a.avoid] + ' 기운을 더하는 습관(과로·과식·흥분)을 줄이세요.';
      T.push({
        id: 'element', no: 2, title: '도움이 되는 기운 · 색 · 환경', emoji: '🎨',
        headline: '도움 ' + EL_KO[needEl] + ' / 부담 ' + EL_KO[a.avoid],
        story: [p1, p2, p3, p4],
        ev: [
          { k: '도움이 되는 기운', v: EL_KO[needEl] + ' · ' + COLORS[needEl] + ' · ' + DIRS[needEl] },
          { k: '피할 기운', v: EL_KO[a.avoid] + ' · ' + COLORS[a.avoid] },
          { k: '오행 분포', v: ['나무', '불', '흙', '쇠', '물'].map(function (n, i) { return n + ' ' + cnt[i]; }).join(' · ') }
        ],
        when: HABITS[needEl],
        do: [COLORS[needEl] + ' 색 소품을 몸 가까이 두세요.', DIRS[needEl] + ' 자리에서 중요한 결정을 하세요.', HABITS[needEl] + '를 일상에 넣으세요.']
      });
    })();

    /* ③~⑥ 인생 전 과정 */
    var stageDefs = [
      { key: '년', id: 'early', no: 3, title: '초년 (0~15세) — 태어난 환경과 어린 시절', from: 0, to: 15 },
      { key: '월', id: 'youth', no: 4, title: '청년 (16~30세) — 사회로 나가던 시절', from: 16, to: 30 },
      { key: '일', id: 'prime', no: 5, title: '장년 (31~45세) — 내 힘으로 판을 만든 시절', from: 31, to: 45 },
      { key: '시', id: 'later', no: 6, title: '중년 이후 (46세~) — 쌓은 것을 거두고 나누는 시절', from: 46, to: 120 }
    ];
    stageDefs.forEach(function (sd) {
      var idx = { 년: 0, 월: 1, 일: 2, 시: 3 }[sd.key];
      var stem = r.stems[idx], branch = r.branches[idx];
      var stageName = D.twelve[sd.key];
      var stageRead = STAGE_PLAIN[stageName] || '';
      var line = '';
      if (branch === null || branch === undefined) {
        T.push({ id: sd.id, no: sd.no, title: sd.title, emoji: '🕰', headline: '태어난 시간을 몰라 이 시기는 비워 둡니다',
          story: ['태어난 시간을 알려 주시면 말년과 자녀에 대한 풀이까지 정확해집니다.'],
          ev: [], when: '', do: [] });
        return;
      }
      var mainGod = godOf(dS, HIDDEN[branch][HIDDEN[branch].length - 1]);
      var grin = godGroup(mainGod);
      var p1 = '';
      if (sd.id === 'early') {
        p1 = '어린 시절은 집안의 형편과 부모의 기운이 그대로 배어드는 때입니다. 이 사주에서 그 자리(태어난 해)는 ' + BRANCH_H[branch] + ' 자리로 ' +
          GOD_PLAIN[mainGod] + '의 결입니다. ' +
          (grin === '인성' ? '집안에 배움을 중시하는 분위기가 있었고, 책이나 이야기를 곁에 두고 자랐을 것입니다.' :
            grin === '재성' ? '집안이 살림에 민감했고, 어릴 때부터 돈과 현실을 일찍 알았을 것입니다.' :
              grin === '관성' ? '집안의 규칙이 분명했고, 어른의 기준에 맞추는 법을 일찍 배웠을 것입니다.' :
                grin === '식상' ? '말과 재주로 사랑을 받았고, 표현이 많은 아이였을 것입니다.' :
                  '형제·친구와 어울려 자랐고, 나눠 쓰는 법을 일찍 배웠을 것입니다.');
        p1 += ' 그 시절의 기세는 ' + stageName + ' — ' + stageRead + '입니다.';
      } else if (sd.id === 'youth') {
        p1 = '사회로 나가던 시절은 태어난 달의 자리, ' + BRANCH_H[branch] + '가 이끕니다. 이 자리의 중심은 ' + GOD_PLAIN[mainGod] + '이라 ' +
          (grin === '인성' ? '학교·자격·배움 쪽으로 방향이 열렸고, 실력으로 인정받는 길이 빨랐을 것입니다.' :
            grin === '식상' ? '기술이나 재주로 남보다 먼저 인정받는 시기였을 것입니다.' :
              grin === '재성' ? '아르바이트·영업처럼 직접 벌어 보는 일이 빨랐고, 돈을 다루는 감각이 일찍 생겼을 것입니다.' :
                grin === '관성' ? '조직에 들어가 자리를 잡는 길이 자연스러웠을 것입니다.' :
                  '동료와 함께 시작한 일이 오래 남았을 것입니다.') + ' 기세는 ' + stageName + ' — ' + stageRead + '입니다.';
      } else if (sd.id === 'prime') {
        p1 = '서른 이후, 내 힘으로 판을 만들던 시절은 태어난 날의 자리, ' + BRANCH_H[branch] + '가 맡습니다. 이 자리는 ' + GOD_PLAIN[mainGod] + '이라 ' +
          (grin === '재성' ? '돈과 생활이 중심에 놓였고, 버는 일과 지키는 일 사이에서 많이 배웠을 것입니다.' :
            grin === '관성' ? '책임이 무거워지는 자리에 섰고, 그 무게를 견디며 사람을 이끄는 법을 익혔을 것입니다.' :
              grin === '식상' ? '내 이름으로 무언가를 만들어 세상에 내놓는 일이 많았을 것입니다.' :
                grin === '인성' ? '배움과 자격이 실제 수입으로 이어지는 시기였을 것입니다.' :
                  '내 힘으로 버티는 시기였고, 그만큼 혼자 감당한 몫이 컸을 것입니다.') + ' 기세는 ' + stageName + ' — ' + stageRead + '입니다.';
      } else {
        p1 = '마흔여섯 이후는 태어난 시간의 자리, ' + BRANCH_H[branch] + '가 이끕니다. 이 자리는 자녀와 말년, 그리고 남에게 나누는 몫을 뜻합니다. 중심은 ' + GOD_PLAIN[mainGod] + '이고 기세는 ' + stageName + ' — ' + stageRead + '입니다. ' +
          (grin === '관성' || grin === '식상' ? '아랫사람과 자녀에게 무엇을 남기느냐가 이 시기의 중심이 됩니다.' :
            '모은 것을 지키고 정리하면서, 남는 것을 사람에게 나누는 시기로 쓰면 좋습니다.');
      }
      var p2 = '';
      if (dn && dn.list) {
        var spans = dn.list.filter(function (d) { return d.toAge > sd.from && d.fromAge < Math.min(sd.to, dn.age); });
        if (spans.length) {
          p2 = '그 시절 실제로 지나온 10년의 흐름은 ' + spans.map(function (d) {
            return d.fromAge + '~' + d.toAge + '세 ' + d.name + '(' + GOD_PLAIN[d.godStem] + '·' + (STAGE_PLAIN[d.stage] || '') + ')';
          }).join(', ') + '입니다. 이 흐름은 ' +
            (spans.some(function (d) { return ['편관', '정관'].indexOf(d.godStem) >= 0; }) ? '책임과 직책이 늘어나는 쪽으로, ' : '') +
            '지금의 성격과 살아온 방식을 만들었을 것입니다. 다르게 지나왔다면 지금 상황을 알려 주시면 더 정확하게 맞춰 드립니다.';
        } else {
          p2 = '이 시기의 10년 흐름은 출생 시각과 대운 계산에 따라 달라, 지금은 큰 방향만 짚었습니다.';
        }
      }
      T.push({
        id: sd.id, no: sd.no, title: sd.title, emoji: sd.id === 'early' ? '👶' : sd.id === 'youth' ? '🎒' : sd.id === 'prime' ? '💼' : '🌾',
        headline: BRANCH_KO[branch] + ' 자리 · ' + GOD_PLAIN[mainGod],
        story: [p1, p2].filter(Boolean),
        ev: [
          { k: '이 시기의 자리', v: BRANCH_KO[branch] + '(' + BRANCH_H[branch] + ')' },
          { k: '이 자리의 힘', v: GOD_PLAIN[mainGod] },
          { k: '기세', v: stageName }
        ],
        when: stageRead,
        do: []
      });
    });

    /* ⑦ 지금 — 대운·세운·월운 */
    (function () {
      if (!cur) {
        T.push({ id: 'now', no: 7, title: '지금 내 상황', emoji: '🌤', headline: '흐름을 계산할 수 없습니다',
          story: ['생년월일과 성별을 확인해 주시면 지금 흐름을 정확히 짚어 드립니다.'], ev: [], when: '', do: [] });
        return;
      }
      var luck = luckOf(a, D, cur.stem, cur.branch, '대운');
      var ysLuck = ys ? luckOf(a, D, ys.yS, ys.yB, '세운') : null;
      var ROLD = { '용신': '도움', '희신': '도움', '기신': '부담', '구신': '부담', '한신': '보통' };
      var duRole = ROLD[cur.role] || roleOf(a, cur.el);
      var duRoleB = ROLD[cur.roleB] || roleOf(a, cur.elB);
      var yRole = ysLuck ? roleOf(a, STEM_EL[ys.yS]) : '보통';
      var good = ['도움'].indexOf(duRole) >= 0 || ['도움'].indexOf(duRoleB) >= 0;
      var bad = ['부담'].indexOf(duRole) >= 0 && ['부담'].indexOf(duRoleB) >= 0;
      var mode = good ? (['도움'].indexOf(yRole) >= 0 ? 'go' : 'seed') : (bad ? 'hold' : 'fix');
      var verdict = mode === 'go' ? '움직일 때 — 지금 밀면 결실이 남습니다' :
        mode === 'seed' ? '씨를 뿌릴 때 — 올해는 밑그림, 결실은 다음' :
          mode === 'hold' ? '지킬 때 — 새 판을 벌이면 손실이 큽니다' : '정비할 때 — 방향을 고쳐 잡기 좋습니다';
      var p1 = '지금 당신은 ' + cur.fromAge + '세부터 ' + cur.toAge + '세까지의 ' + cur.name + ' 흐름 안에 있습니다. ' +
        '이 10년은 겉으로 오는 기운이 ' + GOD_PLAIN[cur.godStem] + ', 속으로 깔리는 기운이 ' + GOD_PLAIN[cur.godBranch] + '입니다. ' +
        (['도움'].indexOf(duRole) >= 0 && ['부담'].indexOf(duRoleB) >= 0 ? '겉은 순조로운데 속이 무거운 구간입니다. 보이는 성과는 나지만 몸과 마음이 먼저 지칠 수 있으니, 일을 벌이는 만큼 회복 시간을 함께 예약해 두세요.' :
          ['부담'].indexOf(duRole) >= 0 && ['도움'].indexOf(duRoleB) >= 0 ? '겉은 답답한데 속은 차오르는 구간입니다. 남에게 보이지 않아도 실력과 자산이 쌓이고 있으니 조급해하지 마세요.' :
            good ? '이 10년은 내게 필요한 기운이 들어오는 쪽입니다.' :
              bad ? '이 10년은 부담이 되는 기운이 들어오는 쪽입니다.' : '이 10년은 크게 돕지도 해치지도 않는 쪽입니다.');
      var p2 = '';
      if (luck.open.length) {
        p2 = '이 흐름이 원국과 부딪히는 자리가 있습니다 — ' + luck.open.map(function (x) {
          var A = x.ko.charAt(0), B = x.ko.charAt(1);
          return '원국의 ' + j(A, '과', '와') + ' 이번 흐름의 ' + j(B, '이', '가') + ' 부딪히는 자리(' + (x.with === '일' ? '나·배우자' : x.with === '월' ? '직장·사업' : x.with === '년' ? '가족·환경' : '자녀·말년') + ')';
        }).join(', ') + '입니다. 부딪히는 자리는 그 자리가 맡던 일이 흔들린다는 뜻이라, ' +
          (luck.open.some(function (x) { return x.with === '월'; }) ? '직장이나 사업의 판이 바뀌는 일이 생깁니다.' :
            luck.open.some(function (x) { return x.with === '일'; }) ? '몸과 관계를 함께 살펴야 합니다.' : '가족과 생활의 기반이 흔들립니다.');
      } else {
        p2 = '이 흐름은 원국과 크게 부딪히지 않습니다. 크게 깨지는 일은 없지만, 스스로 움직이지 않으면 변화도 오지 않습니다.';
      }
      if (luck.hold.length) p2 += ' 반대로 ' + luck.hold.map(function (x) { return j(x.ko, '이', '가') + ' 묶인 ' + x.how; }).join(', ') + ' 자리는 이 10년 동안 잠잠합니다. 기대를 걸기보다 다른 문을 두드리는 편이 낫습니다.';
      var p3 = '';
      if (ysLuck) {
        p3 = '올해(' + ysLuck.name + '년)는 ' + GOD_PLAIN[ysLuck.godS] + '·' + GOD_PLAIN[ysLuck.godB] + '의 기운이 들어오고, 기세는 ' + (STAGE_PLAIN[ysLuck.stage] || '평범한 때') + '입니다. ' +
          (ysLuck.open.length ? '올해는 ' + ysLuck.open.map(function (x) { return x.ko + '가 ' + x.how; }).join(', ') + ' 자리가 열려, 미뤄 둔 일이 표면으로 나옵니다.' :
            '올해는 원국을 크게 건드리지 않아 벌이기보다 다지는 해입니다.') +
          (['도움'].indexOf(yRole) >= 0 ? ' 흐름 자체는 내 편이니 결정을 미루지 마세요.' : ' 흐름이 내 편은 아니니 확장보다 정비가 이득입니다.');
        var mL = monthLuck(a, D, ys.yS);
        var goodM = mL.filter(function (x) { return ['도움'].indexOf(roleOf(a, STEM_EL2(x.stem))) >= 0 || ['식신', '정재', '정관', '정인'].indexOf(x.god) >= 0; }).map(function (x) { return MONTH_NAMES[x.m]; });
        var careM = mL.filter(function (x) { return goodM.indexOf(MONTH_NAMES[x.m]) < 0 && (['편관', '상관'].indexOf(x.god) >= 0 || ['절', '병', '사'].indexOf(x.stage) >= 0); }).map(function (x) { return MONTH_NAMES[x.m]; });
        M.months = { good: goodM, care: careM };
        p3 += ' 올해 달별로는 ' + (goodM.length ? listKo(goodM) + '에 결실이 붙고, ' : '') + (careM.length ? listKo(careM) + '에는 무리한 결정을 피하는 것이 좋습니다.' : '달마다 큰 굴곡은 없습니다.');
      }
      T.push({
        id: 'now', no: 7, title: '지금 내 상황 (10년·올해·달별)', emoji: '🌤',
        headline: verdict, story: [p1, p2, p3].filter(Boolean),
        ev: [
          { k: '지금 10년', v: cur.name + ' (' + cur.fromAge + '~' + cur.toAge + '세) · 겉 ' + duRole + ' · 속 ' + duRoleB },
          { k: '올해', v: ysLuck ? ysLuck.name + '년 · ' + GOD_PLAIN[ysLuck.godS] : '—' },
          { k: '부딪힘 / 묶임', v: luck.open.length + '곳 / ' + luck.hold.length + '곳' },
          { k: '좋은 달', v: (M.months && M.months.good.length) ? M.months.good.join('·') : '—' }
        ],
        when: '지금 10년 ' + cur.fromAge + '~' + cur.toAge + '세 / 올해 ' + (ysLuck ? ysLuck.name + '년' : '—'),
        do: mode === 'go' ? ['미뤄 둔 결정을 올해 안에 끝내세요.', '늘리기보다 있는 것을 키우는 쪽이 남습니다.']
          : mode === 'seed' ? ['새 판은 한 박자 늦추고, 실력·인맥·자격에 씨를 뿌리세요.', '결실은 다음 해에 옵니다.']
            : ['큰 지출·보증·새 사업은 한 박자 늦추세요.', '실력·자격·건강처럼 빼앗기지 않는 것에 쓰세요.']
      });
    })();

    function STEM_EL2(s) { return STEM_EL[s]; }

    /* ⑧ 직업 */
    (function () {
      var gwan = g.관성, inS = g.인성, sik = g.식상, jae = g.재성;
      var org = gwan >= 1.2 && inS >= 1.0;
      var indep = sik >= 1.6 || jae >= 2.0;
      var best = Object.keys(D.godCnt).sort(function (x, y) { return D.godCnt[y] - D.godCnt[x]; })[0] ||
        godOf(dS, HIDDEN[r.branches[1]][HIDDEN[r.branches[1]].length - 1]);
      var p1 = '일하는 방식은 사주가 정해 둡니다. 이 사주는 ' +
        (org && !indep ? '조직 안에서 인정받는 쪽이 뚜렷합니다.' : indep && !org ? '혼자 판을 벌이는 쪽이 뚜렷합니다.' : '조직과 독립 사이에서 흔들리는 구조입니다.');
      var p2 = org && !indep ? '규칙과 절차가 있는 곳에서 오래 일할수록 자리가 올라갑니다. 회사·공공기관·학교·병원처럼 체계가 잡힌 곳이 맞고, 혼자 나오면 그 힘을 잃습니다.' :
        indep && !org ? '남이 정한 규칙 안에 있으면 능력의 절반도 안 나옵니다. 내 이름을 걸 수 있는 사업·전문직·프리랜서 쪽이 맞습니다. 대신 스스로 기준을 세우지 않으면 흐지부지됩니다.' :
          '한 곳에 오래 붙기보다, 조직에 있으면서 내 이름의 일을 하나씩 쌓는 방식이 안전합니다. 부업·전문 자격이 안전장치가 됩니다.';
      var p3 = '잘 맞는 직업군은 ' + GOD_JOB[best] + '입니다. ' +
        (String(job).indexOf('사업') >= 0 ? '지금 사업을 하고 있다면, 이 사주의 승부처는 사람이 아니라 구조입니다. 판을 키우기 전에 새는 곳을 먼저 막으세요.' :
          String(job).indexOf('직장') >= 0 ? '지금 회사를 다니고 있다면, 이직은 급여가 아니라 이 자리에서 내 재주를 쓸 수 있는지로 판단하세요.' :
            String(job).indexOf('전환') >= 0 ? '준비·전환기라면, 새 판을 벌이기 전에 실력을 쌓는 구간이 더 잘 맞습니다. 전환은 10년 흐름이 바뀌는 해에 맞추세요.' :
              '지금 하는 일의 형태를 알려 주시면 더 정확히 짚어 드립니다.');
      var move = nearestLuck(dn, function (d) { return ['편관', '정관'].indexOf(d.godStem) >= 0 || ['편관', '정관'].indexOf(d.godBranch) >= 0; });
      T.push({
        id: 'work', no: 8, title: '직업과 일 — 직장인가, 사업인가', emoji: '🧭',
        headline: org && !indep ? '조직에서 강한 사람' : indep && !org ? '혼자서 강한 사람' : '두 다리(조직+내 일)가 맞는 사람',
        story: [p1, p2, p3],
        ev: [
          { k: '맞는 일의 결', v: GOD_JOB[best] },
          { k: '조직의 힘', v: grade(gwan) }, { k: '만들고 표현하는 힘', v: grade(sik) },
          { k: '배우고 쌓는 힘', v: grade(inS) }
        ],
        when: move ? move.name + ' 흐름 ' + move.fromAge + '~' + move.toAge + '세 (' + move.fromYear + '~' + move.toYear + ')' : '앞으로 30년 안에 판이 크게 바뀌는 흐름은 없습니다',
        do: ['업종보다 "무엇을 만들어 누구에게 넘기는가"로 자리를 고르세요.',
             org && !indep ? '체계가 잡힌 조직에서 직책을 올리는 길이 가장 빠릅니다.' : '내 이름으로 남는 결과물을 꾸준히 쌓으세요.',
             '이직·창업은 흐름이 바뀌는 해의 앞뒤 1년에 결정하세요.']
      });
    })();

    /* ⑨ 재물 */
    (function () {
      var jae = g.재성, sik = g.식상, bi = g.비겁;
      var jeong = D.godCnt['정재'] || 0, pyeon = D.godCnt['편재'] || 0;
      var hiddenJae = [];
      D.hidden.forEach(function (h) { h.items.forEach(function (it) { if (it.grp === '재성' && !it.exposed) hiddenJae.push(h.key + ' 자리 ' + GOD_PLAIN[it.god]); }); });
      var style = pyeon > jeong ? '크게 벌고 크게 쓰는 쪽' : jeong > 0 ? '정해진 돈을 꾸준히 모으는 쪽' : '돈의 문이 아직 좁은 쪽';
      var p1 = '돈은 성격이 아니라 구조에서 나옵니다. 이 사주는 돈을 담는 그릇이 ' + grade(jae) + ' 편이고, 돈을 만들어 내는 통로가 ' + grade(sik) + ' 편입니다. 그래서 당신의 방식은 ' + style + '입니다.';
      var p2 = (sik >= 1.2 && jae >= 1.2) ? '만들어서 파는 힘과 담는 그릇이 함께 있어, 내 기술과 콘텐츠가 곧 수입이 되는 구조입니다. 이 통로를 막는 것이 가장 아깝습니다.' :
        (sik < 0.8 && jae >= 1) ? '벌 곳은 보이는데 직접 만들어 내는 힘이 약합니다. 남이 만든 판에 얹혀 벌기 쉬우니, 기술 하나를 끝까지 파는 것이 재산이 됩니다.' :
          bi >= 2 ? '내 힘으로 버는 힘은 좋지만, 그만큼 돈이 새는 구멍도 큽니다. 동업·보증·인맥 지출에서 나갑니다.' :
            '돈의 흐름이 크지 않은 대신 새는 곳도 적습니다. 한 우물을 깊게 파는 방식이 맞습니다.';
      var leaks = [];
      if (bi >= 1.8) leaks.push('동업·보증·지인 돈처럼 나눠 갖는 구조');
      if (hiddenJae.length) leaks.push('겉으로 드러나지 않는 씀씀이(' + hiddenJae.length + '곳)');
      D.rels.forEach(function (x) { if (x.type === '충' && (x.a === '일' || x.b === '일')) leaks.push('생활 기반에서 새는 지출'); });
      var p3 = leaks.length ? '돈이 새는 곳은 분명합니다 — ' + leaks.join(', ') + '. 이 구멍을 막는 것만으로도 체감 수입이 달라집니다.' :
        '큰 구멍은 보이지 않습니다. 다만 들어오는 돈을 지키는 장치(통장 분리·자동이체)를 스스로 만들어야 합니다.';
      var nextJ = nearestLuck(dn, function (d) { return ['편재', '정재'].indexOf(d.godStem) >= 0 || ['편재', '정재'].indexOf(d.godBranch) >= 0; });
      var p4 = nextJ ? '돈이 크게 도는 시기는 ' + nextJ.fromAge + '~' + nextJ.toAge + '세(' + nextJ.fromYear + '~' + nextJ.toYear + '년)입니다. ' +
        (dn.age >= nextJ.fromAge ? '지금이 그 구간이니 벌어서 쌓는 순서를 정하는 것이 급합니다.' : '그 전까지는 그릇을 키우는 시기로 쓰세요.') :
        '돈이 크게 도는 흐름이 뚜렷하지 않습니다. 큰돈을 노리기보다 새는 곳을 막고 한 우물을 깊게 파는 쪽이 맞습니다.';
      T.push({
        id: 'money', no: 9, title: '재물운 — 버는 구조와 시기', emoji: '💰',
        headline: style + ' · ' + (leaks.length ? '새는 곳 ' + leaks.length + '가지' : '큰 구멍 없음'),
        story: [p1, p2, p3, p4],
        ev: [
          { k: '돈의 그릇', v: grade(jae) }, { k: '버는 통로', v: grade(sik) }, { k: '나눠 갖는 힘', v: grade(bi) },
          { k: '숨은 씀씀이', v: hiddenJae.length ? hiddenJae.join(' · ') : '없음' }
        ],
        when: nextJ ? nextJ.fromAge + '~' + nextJ.toAge + '세 (' + nextJ.fromYear + '~' + nextJ.toYear + ')' : '뚜렷한 재물 흐름 없음',
        do: ['수입 통장과 지출 통장을 나누고 이름에 목적을 붙이세요.', '동업·보증·지인 돈은 문서 없이 하지 마세요.', '내가 만든 결과물을 상품으로 굳히세요.']
      });
    })();

    /* ⑩ 학업·시험 */
    (function () {
      var inS = g.인성, sik = g.식상, gwan = g.관성;
      var inExposed = D.exposedGods.some(function (x) { return godGroup(x) === '인성'; });
      var p1 = '공부와 시험은 세 가지가 함께 봐야 합니다 — 배우고 쌓는 힘, 시험지에 쏟아내는 힘, 합격이라는 문을 여는 힘. ' +
        '이 사주는 각각 ' + grade(inS) + ', ' + grade(sik) + ', ' + grade(gwan) + ' 편입니다.';
      var p2 = (inS >= 1.2 && sik >= 1.2) ? '배운 것을 시험지에 풀어내는 힘까지 갖췄습니다. 꾸준히 앉아 있는 힘이 있으니, 시험은 길게 보고 준비할수록 유리합니다.' :
        inS >= 1.2 ? '배우고 정리하는 힘은 좋은데, 시험장에서 풀어내는 힘이 약합니다. 모의고사를 실제 시험처럼 반복해 몸에 익히는 것이 핵심입니다.' :
          sik >= 1.2 ? '머리는 빠른데 앉아 있는 힘이 약합니다. 짧게 몰아치는 공부가 맞고, 마감이 있는 학원·스터디가 도움이 됩니다.' :
            '공부의 흐름이 강한 사주는 아닙니다. 다만 한 과목을 깊게 파면 그 과목에서는 남보다 멀리 갈 수 있습니다.';
      var p3 = '합격운은 ' + (inExposed ? '배움의 힘이 겉으로 드러나 있어 자격·시험에서 실력이 그대로 나옵니다.' : '배움의 힘이 안쪽에 있어, 자격증처럼 한 번에 매듭짓는 시험보다 오래 쌓는 공부에 유리합니다.') +
        ' 시험을 준비한다면, 서른 전후와 마흔 전후처럼 배움의 흐름이 들어오는 구간에 맞추면 훨씬 수월합니다.';
      var studyLuck = nearestLuck(dn, function (d) { return ['편인', '정인', '정관'].indexOf(d.godStem) >= 0 || ['편인', '정인'].indexOf(d.godBranch) >= 0; });
      T.push({
        id: 'study', no: 10, title: '학업운과 시험 합격운', emoji: '📚',
        headline: (inS + sik >= 2.2 ? '꾸준히 쌓아 합격하는 형' : '몰아치는 공부가 맞는 형') + ' · ' + (inExposed ? '자격·시험에 강함' : '깊게 파는 공부에 강함'),
        story: [p1, p2, p3],
        ev: [{ k: '배우고 쌓는 힘', v: grade(inS) }, { k: '풀어내는 힘', v: grade(sik) }, { k: '합격의 문', v: grade(gwan) }],
        when: studyLuck ? studyLuck.fromAge + '~' + studyLuck.toAge + '세 (' + studyLuck.fromYear + '~' + studyLuck.toYear + ')' : '배움의 흐름은 해마다 조금씩 옵니다',
        do: ['짧게라도 매일 같은 시간에 앉는 습관을 만드세요.', '모의시험을 실제처럼 반복해 시험장 습관을 몸에 익히세요.', '자격은 한 번에 매듭짓는 시험을 고르세요.']
      });
    })();

    /* ⑪ 결혼·배우자 */
    (function () {
      var spGod = godOf(dS, HIDDEN[r.branches[2]][HIDDEN[r.branches[2]].length - 1]);
      var starGods = String(meta.gender) === '여' ? ['편관', '정관'] : ['편재', '정재'];
      var starCnt = (D.godCnt[starGods[0]] || 0) + (D.godCnt[starGods[1]] || 0);
      var chung = D.rels.filter(function (x) { return ['충', '형', '원진'].indexOf(x.type) >= 0 && (x.a === '일' || x.b === '일'); });
      var spStage = D.twelve['일'];
      var p1 = '배우자 자리는 태어난 날의 아래 글자, ' + BRANCH_KO[r.branches[2]] + '입니다. 이 자리의 중심은 ' + GOD_PLAIN[spGod] + '이라 ' +
        (godGroup(spGod) === '재성' ? '현실적이고 생활력 있는 사람에게 끌립니다. 말보다 행동으로 챙겨 주는 사람이 맞습니다.' :
          godGroup(spGod) === '관성' ? '책임감 있고 반듯한 사람에게 끌립니다. 기대는 만큼 서운함도 커질 수 있습니다.' :
            godGroup(spGod) === '인성' ? '생각이 깊고 나를 편안하게 해 주는 사람에게 끌립니다. 다만 표현이 적어 오해가 생깁니다.' :
              godGroup(spGod) === '식상' ? '재미와 표현이 있는 사람에게 끌립니다. 생활의 안정은 내가 잡아야 합니다.' :
                '나와 비슷한 사람에게 끌립니다. 편한 대신 서로 물러서지 않으면 부딪힙니다.') +
        ' 기세는 ' + (spStage || '—') + ' — ' + (STAGE_PLAIN[spStage] || '') + '.';
      var p2 = '인연의 별은 이 사주에 ' + starCnt + '개가 드러나 있습니다. ' +
        (starCnt >= 2 ? '인연이 여러 번 스칩니다. 한 사람으로 정리되지 않는 시기가 있으니, 관계를 시작할 때 조건을 흐리지 마세요.' :
          starCnt === 1 ? '한 사람에게 깊어지는 편입니다. 다만 그 한 사람에게 모든 것을 걸면 흔들림도 큽니다.' :
            '드러난 인연의 별이 적습니다. 스스로 다가가고 표현해야 관계가 열립니다. 앉아서 기다리면 늦습니다.');
      var p3 = chung.length ? '부딪히는 지점은 분명합니다 — ' + chung.map(function (x) { return '나 자리와 ' + (x.a === '일' ? x.b : x.a) + ' 쪽의 ' + x.type; }).join(', ') +
        '. 이 자리는 상대를 바꾸려 할 때 가장 크게 다툽니다. 바꾸려는 대신 "무엇을 함께 하지 않을지"를 정하는 편이 관계를 지킵니다.' :
        '배우자 자리가 부딪히지 않아 관계 자체는 안정적입니다. 다만 잔잔한 만큼 표현하지 않으면 서로를 잊습니다. 말로 확인하는 습관이 필요합니다.';
      var loveDn = nearestLuck(dn, function (d) { return starGods.indexOf(d.godStem) >= 0 || starGods.indexOf(d.godBranch) >= 0; });
      var p4 = loveDn ? '인연이 움직이는 시기는 ' + loveDn.fromAge + '~' + loveDn.toAge + '세(' + loveDn.fromYear + '~' + loveDn.toYear + '년)입니다.' :
        '배우자 기운이 강한 흐름은 뚜렷하지 않아, 해마다 오는 기운의 움직임으로 시기를 봅니다.';
      if (String(marital).indexOf('기혼') >= 0) p4 += ' 이미 가정이 있다면, 위의 부딪히는 지점을 미리 알아 두는 것이 이 자료의 쓸모입니다.';
      else if (String(marital).indexOf('미혼') >= 0) p4 += ' 아직 혼인 전이라면, 위 시기를 기준으로 사람을 만나는 자리를 늘리는 것이 실제 도움이 됩니다.';
      T.push({
        id: 'love', no: 11, title: '결혼운 · 배우자운', emoji: '💞',
        headline: (starCnt >= 2 ? '인연이 여러 번 스치는 구조' : starCnt === 1 ? '한 사람에게 깊어지는 구조' : '먼저 다가가야 열리는 구조') + ' · 부딪힘 ' + chung.length + '곳',
        story: [p1, p2, p3, p4],
        ev: [{ k: '배우자 자리', v: BRANCH_KO[r.branches[2]] + ' · ' + GOD_PLAIN[spGod] }, { k: '인연의 별', v: starCnt + '개' },
             { k: '부딪힘', v: chung.length ? chung.map(function (x) { return x.type; }).join(' · ') : '없음' }],
        when: loveDn ? loveDn.fromAge + '~' + loveDn.toAge + '세 (' + loveDn.fromYear + '~' + loveDn.toYear + ')' : '해마다 오는 기운으로 판단',
        do: ['상대를 바꾸려 하지 말고, 함께 하지 않을 것을 정하세요.', '인연은 기다리는 것이 아니라 만나는 자리를 늘리는 것입니다.', '큰 결정은 10년 흐름이 바뀌는 해에 맞추세요.']
      });
    })();

    /* ⑫ 자식 */
    (function () {
      var hasHour = r.branches[3] !== null && r.branches[3] !== undefined;
      var childGod = String(meta.gender) === '여' ? '식상' : '관성';
      var childCnt = String(meta.gender) === '여' ? g.식상 : g.관성;
      var p1 = '';
      if (!hasHour) {
        p1 = '태어난 시간을 몰라 자녀 자리(시주)가 비어 있습니다. 자녀에 대한 결은 시간을 알려 주시면 정확히 짚어 드릴 수 있습니다.';
      } else {
        var cGod = godOf(dS, HIDDEN[r.branches[3]][HIDDEN[r.branches[3]].length - 1]);
        var cStage = D.twelve['시'];
        p1 = '자녀 자리는 태어난 시간, ' + BRANCH_H[r.branches[3]] + ' 자리입니다. 이 자리의 중심은 ' + GOD_PLAIN[cGod] + '이고 기세는 ' + cStage + ' — ' + (STAGE_PLAIN[cStage] || '') + '. ' +
          (godGroup(cGod) === '관성' ? '자녀가 반듯하고 책임감 있게 자랄 결입니다. 다만 기대가 크면 아이가 그 무게를 느낍니다.' :
            godGroup(cGod) === '식상' ? '자녀와 말이 잘 통하고 재주가 있는 아이로 자랄 결입니다.' :
              godGroup(cGod) === '재성' ? '자녀가 현실적이고 씀씀이가 분명한 아이로 자랄 결입니다.' :
                godGroup(cGod) === '인성' ? '자녀가 생각이 깊고 배움을 좋아하는 아이로 자랄 결입니다.' :
                  '자녀와 친구처럼 지내는 결입니다. 다만 선을 분명히 해야 합니다.');
      }
      var p2 = '자녀와의 인연은 ' + (childCnt >= 1.2 ? '두텁습니다. 자녀가 내 삶의 중심에 놓이고, 그만큼 마음 쓰는 일도 많습니다.' :
        childCnt >= 0.6 ? '보통입니다. 서로의 생활을 존중할 때 가장 편안합니다.' :
          '얇은 편입니다. 자녀가 일찍 독립하고 각자의 길을 갑니다. 서운해하기보다 그 독립을 응원하는 편이 좋습니다.');
      T.push({
        id: 'child', no: 12, title: '자식운 — 자녀 성향과 인연', emoji: '🌿',
        headline: hasHour ? (childCnt >= 1.2 ? '자녀 인연이 두터운 구조' : childCnt >= 0.6 ? '서로 존중할 때 편한 구조' : '일찍 독립하는 구조') : '태어난 시간을 알면 정확해집니다',
        story: [p1, p2],
        ev: hasHour ? [{ k: '자녀 자리', v: BRANCH_H[r.branches[3]] }, { k: '자녀와의 인연', v: grade(childCnt) }] : [],
        when: '',
        do: hasHour ? ['아이의 재주를 내 기준으로 재단하지 마세요.', '자녀와의 약속은 작은 것도 지키세요. 신뢰가 인연을 만듭니다.'] : ['태어난 시간을 알려 주시면 자녀운을 보강해 드립니다.']
      });
    })();

    /* ⑬ 부모 */
    (function () {
      var pGod = godOf(dS, HIDDEN[r.branches[1]][HIDDEN[r.branches[1]].length - 1]); /* 월지 = 부모 자리 */
      var inS = g.인성;
      var helpMe = inS >= 1.2;
      var p1 = '부모 자리는 태어난 달, ' + BRANCH_H[r.branches[1]] + ' 자리입니다. 이 자리의 중심은 ' + GOD_PLAIN[pGod] + '으로 ' +
        (godGroup(pGod) === '인성' ? '부모의 도움과 보살핌이 큰 편입니다.' :
          godGroup(pGod) === '재성' ? '부모가 현실적이고 살림에 강한 분들이었습니다.' :
            godGroup(pGod) === '관성' ? '부모가 엄격하고 원칙이 분명한 편이었습니다.' :
              godGroup(pGod) === '식상' ? '부모와 말이 잘 통하고 정이 많은 편이었습니다.' : '부모와 기질이 비슷해 부딪히기도 했습니다.');
      var p2 = helpMe ? '이 사주는 받는 힘(배움·보살핌)이 두터워, 부모나 윗사람의 도움을 받으며 자랐을 것입니다. 지금도 도움을 청하는 데 거리낌이 없어야 그 힘이 이어집니다.' :
        '받는 힘이 얇아, 어릴 때부터 내 일은 내가 해야 하는 편이었습니다. 반대로 지금은 부모를 챙기는 쪽에 서 있을 가능성이 큽니다. 그 몫이 버거우면 형제·가족과 나눠 가지세요.';
      var p3 = '부모와의 관계는 나이가 들수록 역할이 바뀝니다. 지금 내가 받는 쪽인지, 드리는 쪽인지에 따라 마음 쓰는 방향이 달라야 서로 편합니다.';
      T.push({
        id: 'parent', no: 13, title: '부모운 — 도움을 받는가, 드리는가', emoji: '🏡',
        headline: helpMe ? '받는 힘이 두터운 구조' : '내가 챙기는 쪽에 선 구조',
        story: [p1, p2, p3],
        ev: [{ k: '부모 자리', v: BRANCH_H[r.branches[1]] + ' · ' + GOD_PLAIN[pGod] }, { k: '받는 힘', v: grade(inS) }],
        when: '',
        do: helpMe ? ['도움을 청하는 것을 미루지 마세요. 그게 인연을 이어 줍니다.'] : ['혼자 다 떠안지 말고 가족과 몫을 나누세요.']
      });
    })();

    /* ⑭ 건강·수명 */
    (function () {
      var cnt = r.elements || [0, 0, 0, 0, 0];
      var over = [], lack = [];
      [0, 1, 2, 3, 4].forEach(function (e) { if (cnt[e] >= 3) over.push(e); if (cnt[e] === 0) lack.push(e); });
      var BODY = ['간·근육·눈', '심장·혈압·정신', '위장·소화기·살', '폐·기관지·피부', '신장·방광·생식기'];
      var p1 = '몸은 다섯 기운의 균형을 그대로 따릅니다. 이 사주는 ' +
        (over.length ? listKo(over.map(function (e) { return EL_KO[e]; })) + ' 기운이 넘치고 ' : '') +
        (lack.length ? listKo(lack.map(function (e) { return EL_KO[e]; })) + ' 기운이 비어 있습니다.' : '다섯 기운이 고르게 있습니다.');
      var p2 = over.length ? '넘치는 기운은 병이 됩니다 — ' + over.map(function (e) { return EL_KO[e] + '(' + BODY[e] + ')'; }).join(', ') + ' 쪽이 과열되기 쉽습니다. 그 기운을 더하는 습관(과로·과식·흥분·음주)을 줄이는 것이 첫 번째 관리입니다.' :
        '급격히 넘치는 기운은 없어, 갑작스러운 병보다 만성 피로를 살피는 편이 좋습니다.';
      var p3 = lack.length ? '비어 있는 기운은 채워야 버팁니다 — ' + lack.map(function (e) { return EL_KO[e] + '(' + BODY[e] + ')'; }).join(', ') + '. ' +
        '생활에서는 ' + listKo(lack.map(function (e) { return ['아침 산책과 화초 기르기', '햇볕 쬐기와 가벼운 운동', '규칙적인 식사', '호흡 운동과 정리정돈', '수면과 물 마시기'][e]; })) + ' 같은 습관이 실제로 도움이 됩니다.' : '';
      var risks = [];
      if (dn && dn.list) {
        dn.list.forEach(function (d) {
          D.pillar.forEach(function (p) {
            if (p.branch === null || p.branch === undefined) return;
            if (inPair(CHUNG, p.branch, d.branch) && ['일', '월'].indexOf(p.key) >= 0 && d.toAge > dn.age - 6 && d.fromAge <= Math.min(dn.age + 25, 80)) {
              risks.push(d.fromAge + '~' + d.toAge + '세(' + d.fromYear + '~' + d.toYear + ')');
            }
          });
        });
      }
      var p4 = risks.length ? '몸이 신호를 보내기 쉬운 구간은 ' + risks.slice(0, 2).join(', ') + '입니다. 이 시기에는 검진과 휴식을 미루지 마세요.' :
        '충이 크게 걸린 구간이 없어, 급한 사고보다 생활 습관이 수명을 가릅니다.';
      var longev = (a.level === '중화' || cnt.filter(function (x) { return x > 0; }).length >= 4) ?
        '다섯 기운이 고루 섞여 있어 수명운은 안정된 편입니다. 다만 균형은 관리해야 유지됩니다.' :
        '기운이 한쪽으로 몰려 있어, 젊을 때의 무리가 나이 들어 드러나기 쉽습니다. 서른부터 관리하는 습관이 노년의 수명을 바꿉니다.';
      T.push({
        id: 'health', no: 14, title: '건강운과 수명 — 체질과 주의 시기', emoji: '🍃',
        headline: (lack.length ? listKo(lack.map(function (e) { return EL_KO[e]; })) + ' 보충이 핵심' : '균형 유지가 핵심') + ' · 주의 구간 ' + risks.length + '곳',
        story: [p1, p2, p3, p4, longev].filter(Boolean),
        ev: [{ k: '오행 분포', v: ['나무', '불', '흙', '쇠', '물'].map(function (n, i) { return n + ' ' + cnt[i]; }).join(' · ') },
             { k: '넘침 / 비어 있음', v: (over.length ? over.map(function (e) { return EL_KO[e]; }).join('·') : '없음') + ' / ' + (lack.length ? lack.map(function (e) { return EL_KO[e]; }).join('·') : '없음') }],
        when: risks.length ? risks.slice(0, 2).join(' · ') : '충이 큰 구간 없음',
        do: [lack.length ? listKo(lack.map(function (e) { return ['아침 산책과 화초 기르기', '햇볕 쬐기와 가벼운 운동', '규칙적인 식사', '호흡 운동과 정리정돈', '수면과 물 마시기'][e]; })) + '를 일상에 넣으세요.' : '규칙적인 수면과 식사가 최고의 보약입니다.',
             over.length ? listKo(over.map(function (e) { return EL_KO[e]; })) + ' 기운을 더하는 습관을 줄이세요.' : '무리한 일정은 몸이 먼저 신호를 보냅니다.',
             '주의 구간 1년 전부터 검진 주기를 당기세요.']
      });
    })();

    /* ⑮ 결론 */
    (function () {
      var t1 = T[0], t2 = T.filter(function (x) { return x.id === 'now'; })[0] || T[2];
      var p1 = '지금까지의 계산을 한 문장으로 줄이면 이렇습니다 — ' + t1.headline + ', 그리고 ' + (t2 ? t2.headline : '') + '.';
      var p2 = '올해 할 일은 세 가지입니다. 첫째, ' + (t2 && t2.do[0] ? t2.do[0] : '무리한 확장을 피하세요.') +
        ' 둘째, ' + ((T.filter(function (x) { return x.id === 'money'; })[0] || {}).do || [''])[0] +
        ' 셋째, ' + ((T.filter(function (x) { return x.id === 'health'; })[0] || {}).do || [''])[0];
      var p3 = '기운을 보태는 방법은 간단합니다. ' + EL_KO[a.yong] + ' 기운을 ' + ['초록·청록·연두', '빨강·주황·분홍', '노랑·베이지·황토', '흰색·은색·회색', '검정·남색·파랑'][a.yong] +
        ' 색과 ' + ['동쪽', '남쪽', '중앙', '서쪽', '북쪽'][a.yong] + ' 방향으로 채우세요. 좋은 일은 ' + ['동쪽', '남쪽', '중앙', '서쪽', '북쪽'][a.yong] + '에서, 큰 결정은 오전에 하는 것이 이 사주에 맞습니다.';
      T.push({
        id: 'final', no: 15, title: '결론과 행동 처방', emoji: '🧾',
        headline: t1.headline + ' / ' + (t2 ? t2.headline : ''),
        story: [p1, p2, p3], ev: [{ k: '도움이 되는 기운', v: EL_KO[a.yong] }],
        when: t2 ? t2.when : '',
        do: (t2 && t2.do ? t2.do.slice(0, 2) : []).concat(((T.filter(function (x) { return x.id === 'element'; })[0] || {}).do || []).slice(0, 1))
      });
    })();

    M.topics = T;
    M.oneLine = T[0].headline + ' · ' + (T.filter(function (x) { return x.id === 'now'; })[0] || {}).headline;
    return M;
  }

  global.MGM = { build: build, godOf: godOf, twelveOf: twelveOf, hiddenOf: hiddenOf,
                 STEM_KO: STEM_KO, BRANCH_KO: BRANCH_KO, STEM_H: STEM_H, BRANCH_H: BRANCH_H,
                 EL_KO: EL_KO, STAGE_PLAIN: STAGE_PLAIN };

  var lastKey = null, lastVal = null;
  global.MGMBuild = function (a) {
    if (!a || !a.r) return null;
    var k = [a.r.stems.join(','), a.r.branches.join(','), a.level, JSON.stringify(a.meta && a.meta.situation || {})].join('|');
    if (k === lastKey && lastVal) return lastVal;
    try { lastVal = build(a); lastKey = k; } catch (e) { console.warn('MGM build failed', e); lastVal = null; }
    return lastVal;
  };
})(window);

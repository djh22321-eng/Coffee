/* =====================================================================
   명운사주 핵심 계산·판정 코어 v3  (assets/saju_core_v3.js)
   ---------------------------------------------------------------------
   216편 강의(청하·청하비젼·김동화·박청현)의 통변 공식을 코드로 옮긴 계산기.
   · 판정은 여덟 글자에서만 나온다.
   · 궁위: 년=조부·초년 / 월=부모·청년·직장 / 일지=배우자·집·내 몸 /
           시=자녀·말년·투자
   · 강약: 득령(월령)·득지(일지)·득세(세력)·득생(생조)으로 판정
   · 용신: 억부 + 조후를 함께 본다 (여름 흙은 물, 겨울 흙은 불)
   ===================================================================== */
(function (root) {
  'use strict';

  var STEM = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
  var STEMH = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  var BR = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
  var BRH = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  var EL = ['목', '화', '토', '금', '수'];
  var ELKO = ['나무', '불', '흙', '쇠', '물'];
  var ELHAN = ['木', '火', '土', '金', '水'];
  var STEM_EL = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];
  var BR_EL = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  var HID = {
    0: [9], 1: [9, 7, 5], 2: [4, 2, 0], 3: [0, 1], 4: [1, 9, 4], 5: [4, 6, 2],
    6: [2, 5, 3], 7: [3, 1, 5], 8: [4, 8, 6], 9: [6, 7], 10: [7, 3, 4], 11: [4, 0, 8]
  };
  var GROUP = { 비견: '비겁', 겁재: '비겁', 식신: '식상', 상관: '식상', 편재: '재성', 정재: '재성', 편관: '관성', 정관: '관성', 편인: '인성', 정인: '인성' };
  var TWELVE = ['장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절', '태', '양'];
  var TWELVE_START = { 0: 11, 1: 6, 2: 2, 3: 9, 4: 2, 5: 9, 6: 5, 7: 0, 8: 8, 9: 3 };
  var YUKHAP = [['자', '축'], ['인', '해'], ['묘', '술'], ['진', '유'], ['사', '신'], ['오', '미']];
  var SAMHAP = [['신', '자', '진'], ['해', '묘', '미'], ['인', '오', '술'], ['사', '유', '축']];
  var SAMHAP_EL = ['수', '목', '화', '금'];
  var BANGHAP = [['인', '묘', '진'], ['사', '오', '미'], ['신', '유', '술'], ['해', '자', '축']];
  var CHUNG = [['자', '오'], ['축', '미'], ['인', '신'], ['묘', '유'], ['진', '술'], ['사', '해']];
  var HYEONG3 = [['인', '사', '신'], ['축', '술', '미']];
  var HYEONG2 = [['자', '묘']];
  var PA = [['자', '유'], ['축', '진'], ['인', '해'], ['묘', '오'], ['사', '신'], ['술', '미']];
  var HAE = [['자', '미'], ['축', '오'], ['인', '사'], ['묘', '진'], ['신', '해'], ['유', '술']];
  var WONJIN = [['자', '미'], ['축', '오'], ['인', '유'], ['묘', '신'], ['진', '해'], ['사', '술']];
  var CHEONGAN_HAP = [['갑', '기'], ['을', '경'], ['병', '신'], ['정', '임'], ['무', '계']];
  var CHEONGAN_CHUNG = [['갑', '경'], ['을', '신'], ['병', '임'], ['정', '계']];
  var CHEONEUL = { 0: ['축', '미'], 1: ['자', '신'], 2: ['해', '유'], 3: ['해', '유'], 4: ['축', '미'], 5: ['자', '신'], 6: ['축', '미'], 7: ['오', '인'], 8: ['묘', '사'], 9: ['묘', '사'] };
  var MUNCHANG = { 0: '사', 1: '오', 2: '신', 3: '유', 4: '신', 5: '유', 6: '해', 7: '자', 8: '인', 9: '묘' };
  var YEOKMA = { 신: '인', 자: '인', 진: '인', 해: '사', 묘: '사', 미: '사', 인: '신', 오: '신', 술: '신', 사: '해', 유: '해', 축: '해' };
  var DOHWA = { 신: '유', 자: '유', 진: '유', 해: '자', 묘: '자', 미: '자', 인: '묘', 오: '묘', 술: '묘', 사: '오', 유: '오', 축: '오' };
  var HWAGAE = { 신: '진', 자: '진', 진: '진', 해: '미', 묘: '미', 미: '미', 인: '술', 오: '술', 술: '술', 사: '축', 유: '축', 축: '축' };
  var JANGSEONG = { 신: '자', 자: '자', 진: '자', 해: '묘', 묘: '묘', 미: '묘', 인: '오', 오: '오', 술: '오', 사: '유', 유: '유', 축: '유' };
  var GEONROK = { 0: '인', 1: '묘', 2: '사', 3: '오', 4: '사', 5: '오', 6: '신', 7: '유', 8: '해', 9: '자' };
  var YANGIN = { 0: '묘', 2: '오', 4: '오', 6: '유', 8: '자' };

  /* 일간 기준 관계: 0 비겁 · 1 식상 · 2 재성 · 3 관성 · 4 인성 */
  function rel(fromEl, toEl) { return (toEl - fromEl + 5) % 5; }
  function godOf(dS, s) {
    var r = rel(STEM_EL[dS], STEM_EL[s]);
    var same = (dS % 2) === (s % 2);
    if (r === 0) return same ? '비견' : '겁재';
    if (r === 1) return same ? '식신' : '상관';
    if (r === 2) return same ? '편재' : '정재';
    if (r === 3) return same ? '편관' : '정관';
    return same ? '편인' : '정인';
  }
  function brGod(dS, b) { return godOf(dS, HID[b][HID[b].length - 1]); }
  function twelve(dS, b) {
    var start = TWELVE_START[dS];
    var yin = (dS % 2) === 1;
    var idx = yin ? (start - b + 12) % 12 : (b - start + 12) % 12;
    return TWELVE[idx];
  }
  function hasBatchim(w) {
    if (!w) return false;
    var c = w.charCodeAt(w.length - 1);
    if (c < 0xAC00 || c > 0xD7A3) return false;
    return ((c - 0xAC00) % 28) !== 0;
  }
  function j(w, a, b) { return w + (hasBatchim(w) ? a : b); }
  function withJ(w, a, b) { return j(w, a, b); }
  function matchPair(set, a, b) {
    for (var i = 0; i < set.length; i++) {
      if ((set[i][0] === a && set[i][1] === b) || (set[i][0] === b && set[i][1] === a)) return true;
    }
    return false;
  }
  function pairList(set) {
    var out = [];
    for (var i = 0; i < set.length; i++) {
      for (var k = 0; k < set[i].length; k++) {
        for (var m = 0; m < set[i].length; m++) {
          if (k !== m) out.push([set[i][k], set[i][m]]);
        }
      }
    }
    return out;
  }
  var HYEONG_PAIRS = pairList(HYEONG3).concat(HYEONG2);

  /* ---------------- 원국 해부 ---------------- */
  function dissect(R) {
    var dS = R.dS, names = ['년', '월', '일', '시'];
    var pillars = [];
    for (var i = 0; i < 4; i++) {
      var s = R.stems[i], b = R.branches[i];
      if (s === null || s === undefined) continue;
      pillars.push({
        key: names[i], pos: i, isDay: i === 2,
        stem: s, branch: b,
        sKo: STEM[s], bKo: b !== null && b !== undefined ? BR[b] : '',
        sH: STEMH[s], bH: b !== null && b !== undefined ? BRH[b] : '',
        sEl: STEM_EL[s], bEl: b !== null && b !== undefined ? BR_EL[b] : null,
        sGod: i === 2 ? '일간' : godOf(dS, s),
        bGod: b !== null && b !== undefined ? brGod(dS, b) : null,
        hidden: b !== null && b !== undefined ? HID[b].map(function (x, k, arr) {
          var role = arr.length === 1 ? '정기' : (k === arr.length - 1 ? '정기' : (arr.length === 3 && k === 1 ? '중기' : '여기'));
          return { stem: x, ko: STEM[x], god: godOf(dS, x), el: STEM_EL[x], role: role, exposed: R.stems.indexOf(x) >= 0 && R.stems.indexOf(x) !== 2 };
        }) : [],
        stage: b !== null && b !== undefined ? twelve(dS, b) : null
      });
    }
    var elCount = [0, 0, 0, 0, 0];
    var godCount = {};
    var godGroup = { 비겁: 0, 인성: 0, 식상: 0, 재성: 0, 관성: 0 };
    var godPos = {};  /* god -> [{pos, part}] */
    pillars.forEach(function (p) {
      elCount[p.sEl] += 1;
      if (!p.isDay) {
        godCount[p.sGod] = (godCount[p.sGod] || 0) + 1;
        godGroup[GROUP[p.sGod]] += 1;
        (godPos[p.sGod] = godPos[p.sGod] || []).push({ key: p.key, part: '천간' });
      }
      if (p.branch !== null && p.branch !== undefined) {
        elCount[p.bEl] += 1;
        godCount[p.bGod] = (godCount[p.bGod] || 0) + 1;
        godGroup[GROUP[p.bGod]] += 1;
        (godPos[p.bGod] = godPos[p.bGod] || []).push({ key: p.key, part: '지지' });
        p.hidden.forEach(function (h) {
          (godPos[h.god] = godPos[h.god] || []).push({ key: p.key, part: h.role, hidden: true });
        });
      }
    });
    var month = pillars[1] || pillars[0];
    var season = ['봄', '여름', '가을', '겨울'][[3, 3, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3][month.branch]];
    return {
      dS: dS, dEl: STEM_EL[dS], dKo: STEM[dS], dH: STEMH[dS],
      pillars: pillars, elCount: elCount, godCount: godCount, godGroup: godGroup, godPos: godPos,
      month: month, season: season
    };
  }

  /* ---------------- 강약 ---------------- */
  var W = { 년: [5, 8], 월: [12, 34], 일: [0, 18], 시: [7, 16] };
  function strength(D) {
    var sup = 0, opp = 0;
    D.pillars.forEach(function (p) {
      var w = W[p.key] || [8, 10];
      if (!p.isDay) {
        var g1 = GROUP[p.sGod];
        if (g1 === '비겁' || g1 === '인성') sup += w[0]; else opp += w[0];
      }
      if (p.branch !== null && p.branch !== undefined) {
        var g2 = GROUP[p.bGod];
        if (g2 === '비겁' || g2 === '인성') sup += w[1]; else opp += w[1];
        var hid = HID[p.branch];
        hid.forEach(function (h, i) {
          var isLast = (i === hid.length - 1);
          var isJung = (hid.length === 3 && i === 1);
          if (isLast) return;
          var ww = isJung ? 4 : 2;
          var g3 = GROUP[godOf(D.dS, h)];
          if (g3 === '비겁' || g3 === '인성') sup += ww; else opp += ww;
        });
      }
    });
    var total = (sup + opp) || 1;
    var pct = sup / total;
    var level = pct >= 0.62 ? '신강' : pct >= 0.53 ? '중화신강' : pct >= 0.44 ? '중화신약' : '신약';
    var mEl = D.month.bEl;
    var deukryeong = (mEl === D.dEl) || rel(D.dEl, mEl) === 4;
    var dDay = D.pillars[2];
    var deukji = dDay && dDay.bEl === D.dEl;
    var deukse = D.pillars.some(function (p) {
      if (p.isDay) return false;
      return p.sEl === D.dEl || (p.branch !== null && p.bEl === D.dEl) ||
        (p.branch !== null && p.hidden.some(function (h) { return h.el === D.dEl; }));
    });
    var deuksaeng = D.pillars.some(function (p) {
      if (p.isDay) return false;
      var pe = rel(D.dEl, p.sEl) === 4;
      var pb = p.branch !== null && rel(D.dEl, p.bEl) === 4;
      return pe || pb;
    });
    return { pct: pct, level: level, sup: sup, opp: opp, deukryeong: deukryeong, deukji: deukji, deukse: deukse, deuksaeng: deuksaeng };
  }

  /* ---------------- 조후 ---------------- */
  var JOOHU = {
    0: { name: '한습', need: 1, temp: '차가운 겨울 물' }, 1: { name: '한습', need: 1, temp: '얼어붙은 흙' },
    2: { name: '한랭', need: 1, temp: '이른 봄의 찬 기운' }, 3: { name: '온화', need: 0, temp: '봄기운' },
    4: { name: '습', need: 1, temp: '봄 끝의 물기' }, 5: { name: '조열', need: 4, temp: '초여름의 열기' },
    6: { name: '조열', need: 4, temp: '한여름의 뜨거운 기운' }, 7: { name: '조열', need: 4, temp: '마른 늦여름 흙' },
    8: { name: '조', need: 4, temp: '초가을의 건조함' }, 9: { name: '조', need: 4, temp: '가을의 건조함' },
    10: { name: '한랭', need: 1, temp: '늦가을의 서늘함' }, 11: { name: '한습', need: 1, temp: '초겨울의 얼음' }
  };
  function joohu(D) {
    var b = JOOHU[D.month.branch] || { name: '온화', need: 1, temp: '' };
    var cnt = D.elCount;
    /* 물이 한 개도 없으면 조열이 더 심하고, 불이 없으면 한랭이 더 심하다 */
    var dry = cnt[4] === 0 && (b.need === 4);
    var cold = cnt[1] === 0 && (b.need === 1);
    return { name: b.name + (dry ? '·건조' : '') + (cold ? '·한랭' : ''), need: b.need, temp: b.temp, max: dry || cold };
  }

  /* ---------------- 격국 ---------------- */
  function gyeok(D) {
    var m = D.month, hid = HID[m.branch];
    var jeong = hid[hid.length - 1];
    var jung = hid.length === 3 ? hid[1] : null;
    var exposed = function (st) { return D.pillars.some(function (p) { return !p.isDay && p.stem === st; }); };
    var out;
    if (exposed(jeong)) out = { by: '월지 정기가 천간에 드러남', stem: jeong, god: godOf(D.dS, jeong) };
    else if (jung !== null && exposed(jung)) out = { by: '월지 중기가 천간에 드러남', stem: jung, god: godOf(D.dS, jung) };
    else out = { by: '월지 본기로 잡음(투출 없음)', stem: jeong, god: godOf(D.dS, jeong) };
    var g = out.god;
    var name = g === '비견' ? '건록격' : g === '겁재' ? '양인격' : g === '식신' ? '식신격' : g === '상관' ? '상관격'
      : g === '편재' ? '편재격' : g === '정재' ? '정재격' : g === '편관' ? '편관격' : g === '정관' ? '정관격'
        : g === '편인' ? '편인격' : '정인격';
    return { name: name, god: g, group: GROUP[g], by: out.by, stem: out.stem, stemKo: STEM[out.stem] };
  }

  /* ---------------- 용신 ---------------- */
  function yongsin(D, S, JK) {
    var de = D.dEl, cnt = D.elCount, need = JK.need;
    var yong, hee, gi, gu, why, kind;
    var sik = (de + 1) % 5, jae = (de + 2) % 5, gwan = (de + 3) % 5, in_ = (de + 4) % 5;
    if (S.level === '신강' || S.level === '중화신강') {
      if (need === 4 && cnt[4] <= 1) {
        yong = jae === 4 ? 4 : 4; hee = 3; kind = '조열을 식히는 물';
        why = '일간이 강하고 태어난 달이 ' + JK.temp + '이라, 마른 땅을 적셔 줄 ' + j('물', '이', '가') + ' 가장 급합니다.';
      } else if (need === 1 && cnt[1] === 0) {
        yong = in_ === 1 ? 1 : 1; hee = 2; kind = '찬 기운을 데우는 불';
        why = '일간이 강하지만 몸을 데워 줄 불기운이 없어, 따뜻하게 해 주는 쪽이 필요합니다.';
      } else {
        var order = [sik, jae, gwan].sort(function (a, b) { return cnt[a] - cnt[b]; });
        yong = order[0]; hee = order[1]; kind = '힘을 빼는 식상·재성';
        why = '일간이 강해 만들고(식상) 벌어들이는(재성) 쪽으로 힘을 빼 주는 것이 필요합니다.';
      }
      gi = de; gu = in_;
    } else {
      var order2 = [in_, de].sort(function (a, b) { return cnt[a] - cnt[b]; });
      yong = order2[0]; hee = order2[1];
      if (need === 1 && yong !== 1) hee = 1;
      if (need === 4 && yong !== 4) hee = 4;
      kind = '나를 받쳐 주는 인성·비겁';
      why = '일간이 약해 나를 받쳐 주고 힘을 실어 주는 쪽이 필요합니다.';
      gi = gwan; gu = sik;
    }
    return { yong: yong, hee: hee, gi: gi, gu: gu, why: why, kind: kind, need: need };
  }

  /* ---------------- 합·충·형·파·해 ---------------- */
  var POSNAME = { 년: '조부·초년 자리', 월: '부모·직장 자리', 일: '배우자·내 자리', 시: '자녀·말년 자리' };
  function relationsOf(items) {
    var out = [];
    for (var i = 0; i < items.length; i++) {
      for (var k = i + 1; k < items.length; k++) {
        var A = items[i], B = items[k];
        if (A.bKo === '' || B.bKo === '') continue;
        var where = (POSNAME[A.key] || A.key) + '·' + (POSNAME[B.key] || B.key);
        if (matchPair(YUKHAP, A.bKo, B.bKo)) out.push({ type: '육합', a: A.key, b: B.key, text: A.bKo + B.bKo + ' 육합', where: where });
        if (matchPair(CHUNG, A.bKo, B.bKo)) out.push({ type: '충', a: A.key, b: B.key, text: A.bKo + B.bKo + ' 충', where: where });
        if (matchPair(HYEONG_PAIRS, A.bKo, B.bKo)) out.push({ type: '형', a: A.key, b: B.key, text: A.bKo + B.bKo + ' 형', where: where });
        if (matchPair(HYEONG3, A.bKo, B.bKo)) out.push({ type: '형', a: A.key, b: B.key, text: A.bKo + B.bKo + ' 형', where: where });
        if (matchPair(PA, A.bKo, B.bKo)) out.push({ type: '파', a: A.key, b: B.key, text: A.bKo + B.bKo + ' 파', where: where });
        if (matchPair(HAE, A.bKo, B.bKo)) out.push({ type: '해', a: A.key, b: B.key, text: A.bKo + B.bKo + ' 해', where: where });
        if (matchPair(WONJIN, A.bKo, B.bKo)) out.push({ type: '원진', a: A.key, b: B.key, text: A.bKo + B.bKo + ' 원진', where: where });
      }
    }
    var chars = items.map(function (p) { return p.bKo; });
    SAMHAP.forEach(function (g, gi) {
      if (g.every(function (c) { return chars.indexOf(c) >= 0; })) out.push({ type: '삼합', text: g.join('') + ' 삼합(' + SAMHAP_EL[gi] + ')', where: '원국 전체' });
    });
    BANGHAP.forEach(function (g) {
      if (g.every(function (c) { return chars.indexOf(c) >= 0; })) out.push({ type: '방합', text: g.join('') + ' 방합', where: '원국 전체' });
    });
    /* 천간 */
    var stems = items.filter(function (p) { return p.key !== '일' && p.sKo; });
    for (var x = 0; x < stems.length; x++) {
      for (var y = x + 1; y < stems.length; y++) {
        if (matchPair(CHEONGAN_HAP, stems[x].sKo, stems[y].sKo)) out.push({ type: '천간합', text: stems[x].sKo + stems[y].sKo + ' 합', where: stems[x].key + '자리·' + stems[y].key + '자리' });
        if (matchPair(CHEONGAN_CHUNG, stems[x].sKo, stems[y].sKo)) out.push({ type: '천간충', text: stems[x].sKo + stems[y].sKo + ' 충', where: stems[x].key + '자리·' + stems[y].key + '자리' });
      }
    }
    return out;
  }

  /* ---------------- 신살 ---------------- */
  function sinsal(D) {
    var out = [];
    var all = D.pillars.filter(function (p) { return p.branch !== null && p.branch !== undefined; });
    function addAt(target, name, note, kind) {
      if (!target) return;
      var hit = all.filter(function (p) { return p.bKo === target; }).map(function (p) { return p.key; });
      if (!hit.length) return;
      if (out.some(function (o) { return o.name === name && o.target === target; })) return;
      out.push({ name: name, at: hit, note: note, target: target, kind: kind || 'good' });
    }
    var yb = D.pillars[0] ? D.pillars[0].bKo : null;
    var db = D.pillars[2] ? D.pillars[2].bKo : null;
    if (yb) addAt(YEOKMA[yb], '역마', '움직임·이동·외지', 'mix');
    if (db && db !== yb) addAt(YEOKMA[db], '역마', '움직임·이동·외지', 'mix');
    if (yb) addAt(DOHWA[yb], '도화', '인기·이성·끌림', 'mix');
    if (db && db !== yb) addAt(DOHWA[db], '도화', '인기·이성·끌림', 'mix');
    if (yb) addAt(HWAGAE[yb], '화개', '고독·집중·종교성', 'mix');
    if (yb) addAt(JANGSEONG[yb], '장성', '장악력·리더십');
    addAt(MUNCHANG[D.dS], '문창', '문서·계약·글재주');
    addAt(GEONROK[D.dS], '건록', '내 힘으로 서는 자리');
    if (YANGIN[D.dS]) addAt(YANGIN[D.dS], '양인', '칼날·승부·전문 기술', 'mix');
    (CHEONEUL[D.dS] || []).forEach(function (t) { addAt(t, '천을귀인', '큰 도움·귀인'); });
    return out;
  }

  /* 공망: 일주 순(旬)에서 비는 두 지지 */
  function gongmang(D) {
    var dPillar = -1;
    for (var i = 0; i < 60; i++) {
      if (i % 10 === D.dS && i % 12 === D.pillars[2].branch) { dPillar = i; break; }
    }
    if (dPillar < 0) return { branches: [], at: [] };
    var start = dPillar - (dPillar % 10); /* 순의 첫 간지 인덱스 */
    var b1 = (start + 10) % 12, b2 = (start + 11) % 12;
    var names = [BR[b1], BR[b2]];
    var at = D.pillars.filter(function (p) { return p.bKo === names[0] || p.bKo === names[1]; }).map(function (p) { return p.key; });
    return { branches: names, at: at };
  }

  /* ---------------- 대운 ---------------- */
  var TERM_C = { 1: 5.4055, 2: 3.87, 3: 5.63, 4: 4.81, 5: 5.52, 6: 5.678, 7: 7.108, 8: 7.348, 9: 7.5, 10: 8.318, 11: 7.438, 12: 7.18 };
  function termDay(y, m) {
    var Y = y % 100;
    return Math.floor(Y * 0.2422 + TERM_C[m]) - Math.floor(Y / 4);
  }
  function daeunStart(R, gender) {
    var s = R.solar || { y: 1970, m: 1, d: 1 };
    var y = s.y, m = s.m, d = s.d;
    var yangYear = (R.yS % 2 === 0);
    var forward = (yangYear && gender === '남') || (!yangYear && gender === '여');
    var dist;
    if (forward) {
      var nm = m + 1, ny = y;
      if (nm > 12) { nm = 1; ny = y + 1; }
      var nd = termDay(ny, nm);
      dist = (nm === m + 1) ? (nd - d) : (30 - d + nd);
      if (dist <= 0) dist += 30;
    } else {
      var td = termDay(y, m);
      dist = d - td;
      if (dist <= 0) dist += 30;
    }
    return Math.max(1, Math.round(dist / 3));
  }
  function daeunList(R, gender, nowYear) {
    var out = [];
    if (!R || R.mS === null || R.mS === undefined) return out;
    var yangYear = (R.yS % 2 === 0);
    var forward = (yangYear && gender === '남') || (!yangYear && gender === '여');
    var startAge = R.startAge || daeunStart(R, gender);
    var mIdx = -1;
    for (var i = 0; i < 60; i++) if (i % 10 === R.mS && i % 12 === R.mB) { mIdx = i; break; }
    if (mIdx < 0) return out;
    for (var k = 1; k <= 9; k++) {
      var idx = ((mIdx + (forward ? k : -k)) % 60 + 60) % 60;
      var s = idx % 10, b = idx % 12;
      out.push({
        idx: k, stem: s, branch: b, sKo: STEM[s], bKo: BR[b], ko: STEM[s] + BR[b], han: STEMH[s] + BRH[b],
        fromAge: startAge + (k - 1) * 10, toAge: startAge + k * 10 - 1,
        fromYear: R.solar.y + startAge + (k - 1) * 10, toYear: R.solar.y + startAge + k * 10 - 1,
        current: false
      });
    }
    if (nowYear) out.forEach(function (d) { if (nowYear >= d.fromYear && nowYear <= d.toYear) d.current = true; });
    return out;
  }
  function seunList(R, fromYear, count) {
    var out = [];
    for (var i = 0; i < count; i++) {
      var y = fromYear + i;
      var g = yearGanji(y);
      out.push({ year: y, age: y - R.solar.y + 1, stem: g.stem, branch: g.branch, ko: g.ko, han: g.han, sKo: g.sKo, bKo: g.bKo });
    }
    return out;
  }
  function yearGanji(y) {
    var idx = ((y - 4) % 60 + 60) % 60;
    var s = idx % 10, b = idx % 12;
    return { stem: s, branch: b, ko: STEM[s] + BR[b], han: STEMH[s] + BRH[b], sKo: STEM[s], bKo: BR[b] };
  }
  /* 월운: 그 해의 월주 (인월부터) */
  function monthList(y, count) {
    var g = yearGanji(y);
    var startStem = ((g.stem % 5) * 2 + 2) % 10; /* 甲己年 丙寅 시작 */
    var out = [];
    for (var i = 0; i < (count || 12); i++) {
      var b = (2 + i) % 12;
      var s = (startStem + i) % 10;
      out.push({ m: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1][i], term: STEM[s] + BR[b], stem: s, branch: b, ko: STEM[s] + BR[b], sKo: STEM[s], bKo: BR[b] });
    }
    return out;
  }

  function roleOfEl(e, Y) {
    if (e === Y.yong) return '용신';
    if (e === Y.hee) return '희신';
    if (e === Y.gi) return '기신';
    if (e === Y.gu) return '구신';
    return '한신';
  }
  var ROLE_RANK = { '용신': 0, '희신': 1, '한신': 2, '구신': 3, '기신': 4 };
  function bestRole(a, b) { return ROLE_RANK[a] <= ROLE_RANK[b] ? a : b; }

  /* ---------------- 종합 ---------------- */
  function analyze(R, opts) {
    opts = opts || {};
    var D = dissect(R);
    var S = strength(D);
    var JK = joohu(D);
    var G = gyeok(D);
    var Y = yongsin(D, S, JK);
    var rels = relationsOf(D.pillars);
    var ss = sinsal(D);
    var gm = gongmang(D);
    var gender = opts.gender || '남';
    var nowYear = opts.nowYear || new Date().getFullYear();
    var dn = daeunList(R, gender, nowYear);
    var seun = seunList(R, nowYear - 1, 11);
    var cur = dn.filter(function (d) { return d.current; })[0] || null;
    /* 대운·세운과 원국의 관계 */
    dn.forEach(function (d) {
      var items = D.pillars.map(function (p) { return { key: p.key, sKo: p.sKo, bKo: p.bKo }; });
      items.push({ key: '대운', sKo: d.sKo, bKo: d.bKo });
      d.rels = relationsOf(items).filter(function (x) { return x.a === '대운' || x.b === '대운' || x.where === '원국 전체'; });
      d.sGod = godOf(D.dS, d.stem);
      d.bGod = brGod(D.dS, d.branch);
      d.stage = twelve(D.dS, d.branch);
      var rs = roleOfEl(STEM_EL[d.stem], Y), rb = roleOfEl(BR_EL[d.branch], Y);
      d.roleS = rs; d.roleB = rb;
      d.role = bestRole(rs, rb);
    });
    seun.forEach(function (s) {
      var items = D.pillars.map(function (p) { return { key: p.key, sKo: p.sKo, bKo: p.bKo }; });
      items.push({ key: '세운', sKo: s.sKo, bKo: s.bKo });
      s.sGod = godOf(D.dS, s.stem);
      s.bGod = brGod(D.dS, s.branch);
      s.stage = twelve(D.dS, s.branch);
      s.rels = relationsOf(items).filter(function (x) { return x.a === '세운' || x.b === '세운' || x.where === '원국 전체'; });
      var rs2 = roleOfEl(STEM_EL[s.stem], Y), rb2 = roleOfEl(BR_EL[s.branch], Y);
      s.roleS = rs2; s.roleB = rb2;
      s.role = bestRole(rs2, rb2);
    });
    return {
      R: R, D: D, S: S, JK: JK, G: G, Y: Y, rels: rels, sinsal: ss, gongmang: gm,
      daeun: dn, cur: cur, seun: seun, nowYear: nowYear, gender: gender,
      strengthPct: Math.round(S.pct * 100)
    };
  }

  var API = {
    STEM: STEM, STEMH: STEMH, BR: BR, BRH: BRH, EL: EL, ELKO: ELKO, ELHAN: ELHAN,
    STEM_EL: STEM_EL, BR_EL: BR_EL, HID: HID, GROUP: GROUP, TWELVE: TWELVE, POSNAME: POSNAME,
    rel: rel, godOf: godOf, brGod: brGod, twelve: twelve, j: j, withJ: withJ, hasBatchim: hasBatchim,
    dissect: dissect, strength: strength, joohu: joohu, gyeok: gyeok, yongsin: yongsin,
    relationsOf: relationsOf, sinsal: sinsal, gongmang: gongmang,
    daeunList: daeunList, daeunStart: daeunStart, seunList: seunList, yearGanji: yearGanji, monthList: monthList,
    analyze: analyze, termDay: termDay
  };
  root.SAJU_CORE_V3 = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

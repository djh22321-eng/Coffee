/* =====================================================================
   명운사주 — 직설 통변 v3 (2026-12-10)
   ---------------------------------------------------------------------
   동호님 지시: "명확하게 탁탁 집어서", "딱딱 끊어서", "전문용어 100% 제거".
   · 계산은 saju_core_v3.js + analyse() 가 끝낸 값을 그대로 받아 쓴다.
   · 한 분야 = [탁 집는 결론 1~2줄] + [핵심 3~4줄] + [시기] + [할 일]
   · 설명문 금지. 단호한 판정 + 숫자(나이·연도)로만 말한다.
   ===================================================================== */
(function (global) {
  'use strict';
  var C = global.SAJU_CORE_V3;
  if (!C) return;
  var EL = C.EL, ELKO = C.ELKO, j = C.j;
  var GP = { 비겁: '내 힘', 인성: '배움과 보호', 식상: '재주와 표현', 재성: '돈과 현실', 관성: '책임과 직장' };
  var POS = { 년: '집안·초년', 월: '부모·직장', 일: '배우자·내 집', 시: '자녀·말년' };
  var EL_COLOR = ['초록·청록', '빨강·주황', '노랑·황토', '흰색·은색', '검정·남색'];
  var EL_DIR = ['동쪽', '남쪽', '가까운 중앙', '서쪽', '북쪽'];
  var EL_PLACE = ['공원·숲·창가', '햇볕 드는 남향', '텃밭·낮은 언덕', '정돈된 사무공간', '강·바다·물가'];
  var EL_FOOD = ['채소·새싹나물', '따뜻한 차·양념', '뿌리채소·곡물', '견과·버섯', '해산물·국물'];
  var SIN_PLAIN = {
    역마: '옮겨 다닐 때 돈과 인연이 붙습니다.',
    도화: '사람을 끄는 힘이 있습니다. 영업·방송에서 돈이 됩니다.',
    문창: '계약서·문서를 다루는 재주가 있습니다.',
    장성: '사람을 이끄는 힘이 있습니다.',
    건록: '월급보다 내 사업에서 힘이 납니다.',
    양인: '한 번에 끊는 결단이 있습니다.',
    천을귀인: '어려울 때 도와주는 사람이 붙습니다.',
    화개: '혼자 파고드는 힘이 있습니다.'
  };

  function P(CF, key) { return (CF.D.pillars || []).filter(function (p) { return p.key === key; })[0] || null; }
  function g(CF, grp) { return CF.D.godGroup[grp] || 0; }
  function gAll(CF, grp) {
    var names = ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'], seen = {};
    names.forEach(function (n) {
      if (C.GROUP[n] !== grp) return;
      (CF.D.godPos[n] || []).forEach(function (x) { seen[x.key + x.part] = 1; });
    });
    return Object.keys(seen).length;
  }
  function span(d) { return d.fromYear + '~' + d.toYear + '년(' + d.fromAge + '~' + d.toAge + '세)'; }
  function spanS(d) { return d.fromAge + '~' + d.toAge + '세'; }
  function age(CF) { return CF.nowYear - CF.R.solar.y + 1; }
  function sinsalAt(CF, n, key) {
    var s = (CF.sinsal || []).filter(function (x) { return x.name === n; })[0];
    return !!(s && key && s.at.indexOf(key) >= 0);
  }
  function sinsalHas(CF, n) { return (CF.sinsal || []).some(function (x) { return x.name === n && x.at.length; }); }
  function touch(CF, key, types) {
    return (CF.rels || []).filter(function (r) {
      return (r.a === key || r.b === key) && (!types || types.indexOf(r.type) >= 0);
    });
  }
  function daeunWith(CF, key, types, fromAge, toAge) {
    return (CF.daeun || []).filter(function (d) {
      if (fromAge && d.toAge < fromAge) return false;
      if (toAge && d.fromAge > toAge) return false;
      return (d.rels || []).some(function (r) {
        var other = r.a === '대운' ? r.b : (r.b === '대운' ? r.a : null);
        if (other !== key) return false;
        return !types || types.indexOf(r.type) >= 0;
      });
    });
  }
  function daeunRole(CF, grpList, fromAge, toAge) {
    return (CF.daeun || []).filter(function (d) {
      if (fromAge && d.toAge < fromAge) return false;
      if (toAge && d.fromAge > toAge) return false;
      return grpList.indexOf(C.GROUP[d.sGod]) >= 0 || grpList.indexOf(C.GROUP[d.bGod]) >= 0;
    });
  }
  function strongGroup(CF) {
    return Object.keys(CF.D.godGroup).sort(function (a, b) { return CF.D.godGroup[b] - CF.D.godGroup[a]; })[0];
  }
  function moneyPos(CF) {
    var out = [];
    ['년', '월', '일', '시'].forEach(function (k) {
      var p = P(CF, k); if (!p) return;
      if (p.bGod && C.GROUP[p.bGod] === '재성') out.push(k + '지');
      if (p.sGod && C.GROUP[p.sGod] === '재성') out.push(k + '간');
    });
    return out;
  }
  function firstSinsal(CF) {
    var arr = (CF.sinsal || []).filter(function (x) { return x.at.length && SIN_PLAIN[x.name]; });
    return arr.length ? arr[0] : null;
  }
  var MISSING = {
    0: '나무가 없습니다. 새 일의 첫 단추가 약합니다. 계획을 종이에 먼저 쓰세요.',
    1: '불이 없습니다. 좋은 일도 말로 안 하면 아무 일도 안 생깁니다. 좋으면 좋다고 말하세요.',
    2: '흙이 없습니다. 중간에서 조율하는 힘이 약합니다. 사람 사이에 서는 일은 피하세요.',
    3: '쇠가 없습니다. 끊고 정리하는 힘이 약합니다. 안 되는 일은 기한을 정해 끊으세요.',
    4: '물이 없습니다. 쉬면서 채우는 힘이 약합니다. 잠과 물을 일부러 챙기세요.'
  };

  /* ① 나는 어떤 사람인가 */
  function tTalent(CF) {
    var strong = strongGroup(CF), over = (CF.S.level === '신강' || CF.S.level === '중화신강');
    var lead = over
      ? '밀어붙이는 힘이 셉니다. 꺾는 법을 몰라 크게 다칩니다.'
      : '혼자 밀면 못 이깁니다. 사람을 내 편으로 만들 때 판이 커집니다.';
    var p1 = {
      식상: '무기는 재주입니다. 직접 만들어 보여 주는 자리에서만 실력이 드러납니다.',
      재성: '무기는 셈입니다. 돈이 걸린 자리에서 손해를 덜 봅니다.',
      관성: '무기는 책임입니다. 맡겨진 자리를 끝까지 해냅니다.',
      인성: '무기는 배움입니다. 배운 것을 남에게 설명하는 힘이 있습니다.',
      비겁: '무기는 내 힘입니다. 남 밑에 오래 있으면 병이 납니다.'
    }[strong] || '';
    var p2 = !g(CF, '관성') ? '직장과 윗사람에게 눌리는 구조가 아닙니다. 내 규칙을 내가 만들어야 오래갑니다.'
      : !g(CF, '재성') ? '번 돈이 손에 붙지 않습니다. 통장을 나눠야 남습니다.'
        : !g(CF, '식상') ? '재주를 돈으로 바꾸는 통로가 막혀 있습니다. 기술 하나를 깊게 파야 합니다.'
          : !g(CF, '인성') ? '배움을 남이 시켜 주지 않습니다. 혼자 파고들어야 합니다.'
            : !g(CF, '비겁') ? '경쟁 논리가 약합니다. 남과 나눠 갖는 계산을 일부러 해야 합니다.'
              : '다섯 힘을 다 갖췄습니다. 방향을 남에게 맡기면 소모됩니다.';
    var p3 = over ? '힘을 못 쓰면 고집으로 남습니다. 사람이 아니라 일에서 이기세요.'
      : '혼자 밀면 3년을 못 갑니다. 사람과 제도에 기대세요.';
    var ss = firstSinsal(CF);
    var p4 = '';
    return {
      id: 'talent', no: 1, title: '나는 어떤 사람인가', emoji: '🌱',
      lead: lead, points: [p1, p2, p3, p4].filter(Boolean),
      ref: '타고난 날 ' + C.STEM[CF.D.dS] + ' · 받쳐 주는 힘 ' + CF.strengthPct + '% · 가장 센 힘 ' + GP[strong] + ' ' + CF.D.godGroup[strong] + '개',
      when: '',
      do: [over ? '결정은 하루 묵혔다 말하세요. 급하게 밀면 사람을 잃습니다.' : '혼자 정하지 말고 한 사람에게 먼저 물으세요.',
        '내 이름이 걸린 일을 하나만 정하세요.']
    };
  }

  /* ② 도움이 되는 기운 */
  function tElement(CF) {
    var Y = CF.Y, need = ELKO[Y.yong], gi = ELKO[Y.gi];
    var lack = [0, 1, 2, 3, 4].filter(function (i) { return CF.D.elCount[i] === 0; });
    var lead = Y.yong === 4 ? '약은 물입니다. 마르면 판단이 급해지고 돈이 샙니다.'
      : Y.yong === 1 ? '약은 불입니다. 몸이 차면 벌여도 결실이 안 남습니다.'
        : '약은 ' + need + '입니다. 이 기운이 붙는 자리에서 결정이 됩니다.';
    var pts = [];
    pts.push(EL_COLOR[Y.yong] + '·' + EL_DIR[Y.yong] + '. 옷·지갑부터 바꾸세요.');
    pts.push(gi + '은 피하세요. ' + gi + '이 겹치면 기회가 막힙니다.');
    if (lack.length) pts.push(MISSING[lack[0]]);
    return {
      id: 'element', no: 2, title: '약이 되는 기운 · 색 · 자리', emoji: '🎨',
      lead: lead, points: pts.slice(0, 4),
      ref: '기운 수 — 나무 ' + CF.D.elCount[0] + ' · 불 ' + CF.D.elCount[1] + ' · 흙 ' + CF.D.elCount[2] + ' · 쇠 ' + CF.D.elCount[3] + ' · 물 ' + CF.D.elCount[4],
      when: '',
      do: [EL_COLOR[Y.yong] + ' 소품을 몸에 지니세요.', EL_DIR[Y.yong] + ' 자리에서 큰 결정을 하세요.']
    };
  }

  /* ③ 지나온 길 — 판이 바뀐 지점만 */
  function tTrace(CF) {
    var nowAge = age(CF);
    var list = (CF.daeun || []).filter(function (d) { return d.toAge >= 12 && d.toAge <= nowAge; });
    var hits = list.filter(function (d) {
      return (d.rels || []).some(function (r) {
        return (r.a === '대운' || r.b === '대운') && ['충', '형', '파', '해'].indexOf(r.type) >= 0;
      });
    });
    var good = list.filter(function (d) { return d.role === '용신' || d.role === '희신'; });
    var pick = hits.slice(-3);
    if (pick.length < 2) pick = pick.concat(good.filter(function (d) { return pick.indexOf(d) < 0; })).slice(0, 3);
    var lead = pick.length ? '판이 바뀐 지점은 ' + pick.length + '곳입니다. 그때 이사·직장·사람이 바뀌었습니다.'
      : '판이 바뀐 지점이 없습니다. 내가 손대지 않으면 그대로 갑니다.';
    var pts = pick.map(function (d) {
      var where = (d.rels || []).filter(function (r) { return r.a === '대운' || r.b === '대운'; })
        .map(function (r) { var o = r.a === '대운' ? r.b : r.a; return POS[o] || ''; }).filter(Boolean);
      var uniq = where.filter(function (x, i2) { return where.indexOf(x) === i2; });
      return d.fromAge + '~' + d.toAge + '세(' + d.fromYear + '~' + d.toYear + ') — ' +
        (uniq.length ? j(uniq.join('·'), '이', '가') + ' 흔들렸습니다.' : '내가 움직였습니다.');
    });
    if (!pts.length) pts.push('20대 이후 흐름이 고르게 지나갔습니다. 바꾸려면 내가 먼저 손대야 합니다.');
    return {
      id: 'trace', no: 3, title: '지나온 길 · 판이 바뀐 지점', emoji: '🧭',
      lead: lead, points: pts.slice(0, 3),
      ref: '20세 이후 10년 흐름 ' + list.length + '구간',
      when: pick.length ? pick.map(function (d) { return d.fromYear + '년'; }).join(' · ') : '',
      do: ['그때 바뀐 것을 그대로 두지 말고 지금 자리에 맞게 정리하세요.']
    };
  }

  /* ③b 현대 인생 구간 */
  function tPhase(CF) {
    return {
      id: 'phase', no: 4, title: '인생 구간 (현대 기준)', emoji: '📅',
      lead: '70세까지가 현역입니다. 50대 중반~60대 후반이 최대 승부처입니다.',
      points: [
        '초년 0~20대 초반은 성장·학습, 청년 20대 중반~30대는 사회 진출과 기반 구축입니다.',
        '장년 40~50대는 독립과 실전 축적, 신중년 50대 중반~60대 후반은 내 간판으로 판을 키우는 승부처입니다.',
        '70세부터가 노년·완성기입니다. 모은 것을 결실로 바꾸는 때입니다.'
      ],
      ref: '현대 수명 기준 — 여덟 글자 기운과 활동 연령을 함께 봅니다',
      when: '', do: []
    };
  }

  /* ⑦ 지금 */
  function tNow(CF) {
    var d = CF.cur;
    if (!d) return null;
    var s = (CF.seun || []).filter(function (x) { return x.year === CF.nowYear; })[0];
    var s2 = (CF.seun || []).filter(function (x) { return x.year === CF.nowYear + 1; })[0];
    var good = d.role === '용신' || d.role === '희신';
    var peak = age(CF) >= 50;
    var lead = age(CF) + '세, ' + spanS(d) + ' ' + d.ko + ' 10년입니다. ' +
      (good ? '힘이 실립니다. 벌이는 만큼 남습니다.' : '힘을 아껴 실속을 챙기는 구간입니다.') +
      (peak ? ' 옛날처럼 쉬는 나이가 아닙니다. 50~70대가 가장 치열한 현장입니다.' : '');
    var pts = [];
    if (s) pts.push('올해 ' + s.year + '년은 ' + (s.role === '용신' || s.role === '희신' ? '밀어도 됩니다. 미룬 일을 끝내세요.' : '정리하는 해입니다. 새 지출·계약을 줄이세요.'));
    if (peak) pts.push('지금이 간판의 결실을 보는 때입니다. 접지 말고 판을 키우세요.');
    else if (s2) pts.push('내년 ' + s2.year + '년은 ' + (s2.role === '용신' || s2.role === '희신' ? '시작해도 됩니다.' : '속도를 낮추세요.'));
    var risk = (d.rels || []).filter(function (r) { return r.type === '충' || r.type === '형'; });
    if (risk.length) pts.push('이 10년에 ' + j(POS[risk[0].a] || POS[risk[0].b] || '집안', '이', '가') + ' 한 번 흔들립니다. 이사·직장이 바뀝니다.');
    return {
      id: 'now', no: 3, title: '지금 움직일 때인가', emoji: '📈',
      lead: lead, points: pts.slice(0, 4),
      ref: '지금 10년 ' + d.ko + ' · 올해 ' + (s ? s.ko : '—'),
      when: s ? s.year + '년 · ' + s2.year + '년' : '',
      do: ['6개월 안에 끝낼 일 하나를 정하세요.', '큰 지출과 큰 계약은 서두르지 마세요.']
    };
  }

  /* ⑧ 일 */
  function tWork(CF) {
    var G = CF.G, strong = strongGroup(CF);
    var lead = g(CF, '관성') >= 2 ? '조직에서 자리를 잡는 사주입니다. 이름과 절차가 분명한 곳에서 승진합니다.'
      : g(CF, '관성') === 0 ? '남 밑에서 월급 받으면 3년을 못 버팁니다. 기술·중개·내 간판으로 직접 파는 자리에서만 돈이 붙습니다.'
        : '회사와 내 일을 같이 가져가야 합니다. 한쪽만 하면 답답해집니다.';
    var job = {
      식상: '맞는 일은 기술·중개·영업·콘텐츠입니다. 결과물이 눈에 보이는 일만 하세요.',
      재성: '맞는 일은 유통·부동산·금융·판매입니다. 돈을 직접 만지는 자리입니다.',
      관성: '맞는 일은 공공·대기업·자격직입니다. 이름과 절차가 있는 곳입니다.',
      인성: '맞는 일은 교육·자문·문서·연구입니다. 배운 것을 파는 자리입니다.',
      비겁: '맞는 일은 내 사업·영업·현장입니다. 혼자 판을 짜는 자리입니다.'
    }[strong];
    var pts = [job];
    var gyeokTxt = ({ 건록격: '내 힘으로 서는 구조', 양인격: '내 힘으로 끊는 구조' })[G.name] ||
      (G.group === '관성' ? '책임과 절차가 분명한 구조' : G.group === '재성' ? '돈이 걸린 실무 구조' : G.group === '식상' ? '만들어 파는 구조' : '배운 것을 파는 구조');
    pts.push(gyeokTxt + '입니다. 한 우물만 파야 남습니다.');
    var good = daeunRole(CF, ['관성', '재성'], Math.max(20, age(CF) - 2), 72);
    var bad = daeunWith(CF, '월', ['충', '형'], 25, 72);
    good = good.filter(function (d) { return bad.indexOf(d) < 0; });
    if (good.length) pts.push('간판을 걸 구간은 ' + good.slice(0, 2).map(span).join(', ') + '.');
    if (bad.length) pts.push(bad.slice(0, 2).map(span).join(', ') + '에는 확장 금지. 회수되지 않습니다.');
    if (age(CF) >= 48) pts.push('50~60대가 승부처입니다. 경험과 간판으로 판을 키우세요.');
    return {
      id: 'work', no: 4, title: '어떤 일로 돈을 버나', emoji: '💼',
      lead: lead, points: pts.slice(0, 4),
      ref: '격 ' + (G.name || '—') + ' · 직장의 별 ' + g(CF, '관성') + '개 · 재주 ' + g(CF, '식상') + '개',
      when: good.length ? span(good[0]) : '',
      do: ['간판 하나를 정하고 나머지는 도구로 쓰세요.', '동업은 지분·정산을 문서로 남기세요.']
    };
  }

  /* ⑨ 돈 */
  function tMoney(CF) {
    var jae = g(CF, '재성'), bi = g(CF, '비겁'), sik = g(CF, '식상');
    var pos = moneyPos(CF);
    var atDay = pos.some(function (x) { return x.indexOf('일') === 0; });
    var lead = atDay ? '재산은 혼자 이름으로는 못 모읍니다. 배우자 명의나 공동 문서로 묶어 둘 때만 돈이 남습니다.'
      : jae === 0 ? '번 돈이 손에 남지 않는 사주입니다. 버는 것보다 지키는 장치가 먼저입니다.'
        : '돈의 통로가 하나로 정해져 있습니다. 그 하나를 넓혀야 하고, 새 통로를 만들면 다 샙니다.';
    var pts = [];
    if (pos.length) pts.push('돈줄은 ' + pos.join('·') + ' 하나입니다. 여기만 키우세요.');
    pts.push(sik >= 2 && jae >= 1 ? '재주가 곧 돈입니다. 직접 만들어 파세요.'
      : '벌이보다 지키는 쪽이 맞습니다. 새 일을 벌이면 샙니다.');
    var leak = (CF.daeun || []).filter(function (d) { return d.fromAge >= 25 && (C.GROUP[d.bGod] === '비겁' || C.GROUP[d.sGod] === '비겁'); });
    pts.push(leak.length ? '새는 구간은 ' + leak.slice(0, 2).map(span).join(', ') + '. 보증·동업 금지.' : '새는 구간은 없습니다. 몰아 넣는 습관만 조심하세요.');
    if (bi >= 2) pts.push('사람에게 돈이 샙니다. 정기 지출부터 끊으세요.');
    var leap = (CF.daeun || []).filter(function (d) { return d.fromAge >= 48 && d.fromAge <= 72 && (d.role === '용신' || d.role === '희신'); });
    if (leap.length) pts.push('50~70대 ' + spanS(leap[0]) + '에 두 번째 판이 열립니다. 은퇴가 아니라 재도약입니다.');
    return {
      id: 'money', no: 5, title: '돈은 어떻게 벌고 지키나', emoji: '💰',
      lead: lead, points: pts.slice(0, 4),
      ref: '돈의 별 ' + jae + '개 · 같은 편 ' + bi + '개 · 재주 ' + sik + '개',
      when: (function () { var f = leak.filter(function (d) { return d.toAge >= age(CF); }); return f.length ? span(f[0]) : ''; })(),
      do: ['버는 통장과 지키는 통장을 나누세요.', '사람과 돈이 걸린 일은 종이에 남기세요.']
    };
  }

  /* ⑩ 공부 */
  function tStudy(CF) {
    var in_ = g(CF, '인성'), gwan = g(CF, '관성'), mun = sinsalHas(CF, '문창');
    var lead = in_ === 0 ? '혼자 파고든 공부만 남습니다. 시켜 주는 공부는 3년을 못 갑니다.'
      : gwan === 0 ? '학위·직책으로는 인정 못 받습니다. 자격증과 실적으로 이름을 만드세요.'
        : '자격과 직책으로 묶을 때 값이 붙습니다.';
    var pts = [];
    if (mun) pts.push('문서·계약 재주가 있습니다. 법무·행정·부동산·강의에서 돈이 됩니다.');
    else pts.push('배움의 힘은 ' + in_ + '개. 한 갈래로 몰아야 빠릅니다.');
    var good = (CF.seun || []).filter(function (s) { return s.year >= CF.nowYear && (C.GROUP[s.sGod] === '인성' || C.GROUP[s.bGod] === '인성' || C.GROUP[s.sGod] === '관성'); });
    if (good.length) pts.push('시험·자격은 ' + good.slice(0, 3).map(function (s) { return s.year + '년'; }).join(', ') + '에 몰아 두세요. 그 밖의 해에 하면 두 배로 듭니다.');
    pts.push('공부는 기한을 정해 한 번에 끝내세요. 끌면 두 배로 듭니다.');
    return {
      id: 'study', no: 6, title: '공부·시험·자격', emoji: '📚',
      lead: lead, points: pts.slice(0, 4),
      ref: '배움의 별 ' + in_ + '개 · 직장의 별 ' + gwan + '개' + (mun ? ' · 문서 재주 있음' : ''),
      when: good.length ? good.slice(0, 3).map(function (s) { return s.year + '년'; }).join(' · ') : '',
      do: ['형태가 남는 자격·수료를 고르세요.', (good.length ? good[0].year + '년' : '올해') + '에 시험 일정을 몰아 두세요.']
    };
  }

  /* ⑪ 결혼 */
  function marriageEvents(CF) {
    var birth = (CF.R.solar && CF.R.solar.y) || (CF.nowYear - 40), out = { past: [], future: [] };
    (CF.daeun || []).forEach(function (d) {
      (d.rels || []).forEach(function (r) {
        var other = r.a === '대운' ? r.b : (r.b === '대운' ? r.a : null);
        if (other !== '일') return;
        if (['육합', '합', '충'].indexOf(r.type) < 0) return;
        var it = { year: d.fromYear, age: d.fromAge, ko: d.ko };
        if (d.toYear < CF.nowYear) out.past.push(it); else if (d.fromYear > CF.nowYear) out.future.push(it);
      });
    });
    (CF.seun || []).forEach(function (s) {
      var hit = (s.rels || []).some(function (r) {
        var other = r.a === '세운' ? r.b : (r.b === '세운' ? r.a : null);
        return other === '일' && ['육합', '합', '충'].indexOf(r.type) >= 0;
      });
      if (hit && s.year >= CF.nowYear) out.future.push({ year: s.year, age: s.year - birth + 1, ko: s.ko });
    });
    out.past = out.past.filter(function (x) { return x.age >= 20; }).slice(-2);
    out.future = out.future.slice(0, 2);
    return out;
  }
  function tLove(CF) {
    var sp = P(CF, '일'), mar = marriageEvents(CF);
    var grp = C.GROUP[sp.bGod];
    var lead = grp === '재성' ? '배우자는 살림을 아는 사람입니다. 재산은 배우자와 묶어야 남습니다.'
      : grp === '관성' ? '배우자는 반듯한 사람입니다. 예의를 지키면 오래, 감정으로 부딪히면 끊깁니다.'
        : grp === '인성' ? '배우자는 나를 감싸 주는 사람입니다. 기대는 만큼 오래갑니다.'
          : '배우자는 나와 다릅니다. 각자의 자리를 인정해야 오래갑니다.';
    var pts = [];
    var early = mar.past.filter(function (x) { return x.age <= 36; });
    var late = mar.past.filter(function (x) { return x.age > 36; });
    if (early.length) pts.push('결혼은 ' + early.map(function (x) { return x.year + '년(' + x.age + '세)'; }).join(', ') + '에 정해졌습니다.');
    else if (late.length) pts.push('24~36세에는 이 자리가 안 움직였습니다. 움직인 해는 ' + late.map(function (x) { return x.year + '년(' + x.age + '세)'; }).join(', ') + ', 이때는 집·가족 구성이 바뀌었습니다.');
    var clash = daeunWith(CF, '일', ['충', '형'], 30, 85);
    if (clash.length) pts.push('부부가 부딪히는 구간은 ' + clash.slice(0, 2).map(spanS).join(', ') + '. 각자의 자리를 먼저 정리하세요.');
    if (mar.future.length) pts.push('앞으로 움직이는 해는 ' + mar.future.map(function (x) { return x.year + '년(' + x.age + '세)'; }).join(', ') + '. 집·가족에 변화가 옵니다.');
    if (sinsalHas(CF, '도화')) pts.push('사람을 끄는 힘. 영업에서 쓰면 돈, 사적으로 쓰면 가정이 흔들립니다.');
    return {
      id: 'love', no: 7, title: '결혼·배우자', emoji: '💞',
      lead: lead, points: pts.slice(0, 4),
      ref: '배우자 자리 ' + sp.bKo + (sinsalHas(CF, '도화') ? ' · 사람 끄는 힘 있음' : ''),
      when: mar.future.length ? mar.future[0].year + '년' : (mar.past.length ? mar.past[mar.past.length - 1].year + '년' : ''),
      do: ['집·재산은 공동 명의나 문서로 묶으세요.', '큰 결정은 함께 하되 책임은 한 사람이 지세요.']
    };
  }

  /* ⑫ 자녀 */
  function tChild(CF) {
    var h = P(CF, '시');
    if (!h || h.branch === null || h.branch === undefined) return null;
    var isSon = CF.gender === '남', star = isSon ? '관성' : '식상';
    var vis = g(CF, star), all = gAll(CF, star);
    var lead = vis === 0 && all > 0 ? '자녀 인연은 늦습니다. 대신 한 번 이어지면 끝까지 갑니다.'
      : vis === 0 ? '자녀와의 인연이 얕습니다. 멀리서 지켜보는 관계가 됩니다.'
        : '자녀와의 인연은 분명합니다. 내 이름을 이어 줍니다.';
    var pts = [];
    pts.push({
      관성: '자녀는 반듯하고 결정은 자기가 합니다.',
      식상: '자녀는 재주로 이름을 남깁니다. 시키면 안 하고, 하고 싶은 일에서 이깁니다.',
      재성: '자녀는 돈 다루는 일에 재능이 있습니다.',
      인성: '자녀는 배움에 강하고 혼자 있는 시간을 좋아합니다.',
      비겁: '자녀는 사람을 좋아하고 주관이 강합니다.'
    }[C.GROUP[h.bGod]] || '');
    if (vis === 0 && all > 0) pts.push('자녀 인연은 늦습니다. 말이 아니라 시간으로 채우세요.');
    else if (vis >= 2) pts.push('자녀 인연이 두텁습니다. 자녀로 흔들리지 않습니다.');
    var rel = touch(CF, '시');
    if (rel.length) pts.push(rel.some(function (r) { return r.type === '충'; }) ? '자녀가 크면 거리가 벌어집니다. 붙잡지 마세요.' : '자녀는 커서도 곁에 둡니다. 손주까지 봅니다.');
    else pts.push('간섭하지 말고 뒤에서 돕는 쪽이 맞습니다.');
    if (sinsalAt(CF, '도화', '시')) pts.push('자녀는 사람을 끄는 재주로 방송·예술에서 빛납니다.');
    return {
      id: 'child', no: 8, title: '자녀 인연', emoji: '👶',
      lead: lead, points: pts.slice(0, 4),
      ref: '자녀 자리 ' + h.bKo + ' · 자녀의 별 ' + vis + '개(속 ' + all + ')',
      when: '', do: ['자녀에게는 말보다 기술·일을 가르치세요.', '가족 모임을 정기적으로 잡으세요.']
    };
  }

  /* ⑬ 부모 */
  function tParent(CF) {
    var in_ = g(CF, '인성'), jae = g(CF, '재성');
    var help = daeunRole(CF, ['인성'], 15, 85);
    var care = daeunRole(CF, ['재성'], Math.max(35, age(CF) - 10), 72);
    var lastHelp = help.length ? help[help.length - 1] : null;
    var lead = lastHelp ? '부모 복은 ' + lastHelp.toAge + '세까지입니다. ' + (lastHelp.toAge + 1) + '세부터는 내가 집안을 떠받칩니다.'
      : '부모 복이 일찍 끊겼습니다. 10대부터 내가 집안을 떠받쳤습니다.';
    var pts = [];
    pts.push(in_ === 0 ? '어머니 인연은 겉으로 없습니다. 일찍 혼자 섰습니다.'
      : in_ >= 2 ? '어머니 인연이 두텁습니다. 배움·집으로 도움을 받았습니다.'
        : '어머니 인연은 한 갈래. 결정적인 순간에만 들어옵니다.');
    pts.push(jae === 0 ? '아버지 인연은 멉니다. 집을 비운 자리입니다.'
      : jae >= 2 ? '아버지 인연이 넓습니다. 일과 돈을 아버지에게 배웠습니다.'
        : '아버지 인연은 한두 장면. 그 장면이 지금의 돈 기준입니다.');
    if (help.length) pts.push('부모 덕이 힘이 된 때는 ' + help.slice(0, 3).map(spanS).join(', ') + '.');
    if (care.length) pts.push('내가 부모를 챙기는 때는 ' + care.slice(0, 2).map(spanS).join(', ') + '. 미리 정리하세요.');
    return {
      id: 'parent', no: 9, title: '부모·집안 인연', emoji: '🍂',
      lead: lead, points: pts.slice(0, 4),
      ref: '어머니 별 ' + in_ + '개 · 아버지 별 ' + jae + '개',
      when: lastHelp ? (lastHelp.toYear + 1) + '년(' + (lastHelp.toAge + 1) + '세)부터' : (care.length ? care[0].fromYear + '년 이후' : ''),
      do: ['부모 재산·의료는 형제와 문서로 정리하세요.', care.length ? care[0].fromYear + '년 전후로 부모의 건강과 거처를 점검하세요.' : '부모와의 시간을 정해 두세요.']
    };
  }

  /* ⑭ 건강 */
  function tHealth(CF) {
    var cnt = CF.D.elCount, over = [], lack = [];
    [0, 1, 2, 3, 4].forEach(function (i) { if (cnt[i] >= 3) over.push(i); if (cnt[i] === 0) lack.push(i); });
    var org = ['간·담·눈', '심장·혈압', '위·소화기', '폐·피부', '신장·허리'];
    var lead = CF.JK.need === 4 ? '열 많고 건조한 몸입니다. 물을 안 채우면 혈압부터 무너집니다.'
      : CF.JK.need === 1 ? '차고 습한 몸입니다. 데우지 않으면 소화기·관절부터 무너집니다.'
        : '생활 리듬이 곧 약입니다. 무리한 날이 곧 병입니다.';
    var pts = [];
    if (over.length) pts.push('넘치는 ' + over.map(function (i) { return ELKO[i]; }).join('·') + ' — ' + over.map(function (i) { return org[i]; }).join(' / ') + '가 먼저 망가집니다.');
    if (lack.length) pts.push('비어 있는 ' + lack.map(function (i) { return ELKO[i]; }).join('·') + ' — ' + lack.map(function (i) { return org[i]; }).join(' / ') + '은 따로 챙기세요.');
    pts.push(CF.JK.need === 4 ? '물 1.5리터, 술과 뜨거운 곳을 끊으세요. 절반은 막힙니다.' : CF.JK.need === 1 ? '찬 음식과 냉방을 끊으세요.' : '자는 시간을 일정하게 두세요.');
    var risk = (CF.daeun || []).filter(function (d) {
      return d.fromAge >= age(CF) - 1 && d.toAge <= 82 && ((d.rels || []).some(function (r) { return (r.a === '대운' || r.b === '대운') && (r.type === '충' || r.type === '형'); }) || d.role === '기신');
    });
    if (risk.length) pts.push('몸이 신호를 보내는 구간은 ' + risk.slice(0, 2).map(spanS).join(', ') + '. 이때 검진을 미루면 회복이 늦습니다.');
    return {
      id: 'health', no: 10, title: '건강·체력', emoji: '🩺',
      lead: lead, points: pts.slice(0, 4),
      ref: '넘침 ' + (over.map(function (i) { return ELKO[i]; }).join('·') || '없음') + ' · 비어 있음 ' + (lack.map(function (i) { return ELKO[i]; }).join('·') || '없음'),
      when: risk.length ? spanS(risk[0]) : '',
      do: [CF.JK.need === 4 ? '물을 하루 1.5리터 이상 마시세요.' : '몸을 데우고 찬 음식을 끊으세요.',
        (lack.length ? org[lack[0]] : '혈압') + ' 검진을 1년에 한 번 받으세요.']
    };
  }

  /* ⑮ 조심할 것 */
  function tFinal(CF) {
    var tips = [];
    if (!g(CF, '관성')) tips.push('계약이 평생 숙제입니다. 말로 한 약속이 손해가 됩니다.');
    if (g(CF, '비겁') >= 2) tips.push('사람과 돈이 섞이면 갈라섭니다. 지분은 문서로.');
    if (CF.JK.need === 4) tips.push('몸이 마르면 판단이 급해집니다. 결정 전에 하루를 두세요.');
    tips.push('큰 결정은 시기 줄의 해 앞뒤 1년 안에서 잡으세요.');
    return {
      id: 'final', no: 11, title: '평생 조심할 것', emoji: '🧭',
      lead: tips[0], points: tips.slice(1, 3), ref: '', when: '',
      do: ['올해 안에 끝낼 일 하나를 정하세요.', '사람과 돈이 걸린 일은 종이에 남기세요.']
    };
  }

  function build(CF) {
    var out = [
      tTalent(CF), tElement(CF), tTrace(CF), tPhase(CF),
      tNow(CF), tWork(CF), tMoney(CF), tStudy(CF), tLove(CF), tChild(CF), tParent(CF), tHealth(CF), tFinal(CF)
    ].filter(Boolean);
    out.forEach(function (t, i) { t.no = i + 1; });
    out.forEach(function (t) {
      if (t.points && t.points.length > 3) t.points = t.points.slice(0, 3);
      t.headline = t.lead;
      t.verdict = '';
      t.story = (t.points || []).slice();
      t.ev = t.ref ? [{ k: '참고', v: t.ref }] : [];
    });
    return out;
  }

  global.MGM_PLAIN = { build: build };
})(typeof window !== 'undefined' ? window : globalThis);

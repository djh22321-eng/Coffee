/* =====================================================================
   명운사주 통변 엔진 v3  (assets/myeongun_method.js)
   ---------------------------------------------------------------------
   · 계산은 assets/saju_core_v3.js 가 한다(만세력·강약·격국·용신·합충·신살·대운·세운).
   · 이 파일은 그 계산 위에 216편 강의의 통변 공식(조건 → 해석 → 사건)을 얹어
     15개 분야의 스토리텔링을 만든다.
   · 원칙
     1) 여덟 글자에 없는 것은 말하지 않는다. 있는 글자만 근거로 쓴다.
     2) 모든 결론에 나이와 연도를 붙인다.
     3) 두루뭉술한 덕담 대신 단호하게 말한다. 근거 상자에 글자를 밝힌다.
     4) 전문용어는 본문에 쓰지 않고 쉬운 말로 바꾼다.
   ===================================================================== */
(function (global) {
  'use strict';

  var C = global.SAJU_CORE_V3;
  if (!C) return;
  var STEM = C.STEM, BR = C.BR, EL = C.EL, ELKO = C.ELKO;
  var j = C.j;

  var G_PLAIN = {
    비견: '내 힘으로 서는 힘', 겁재: '판을 뒤집는 승부수', 식신: '만들어 내는 재주', 상관: '드러내는 말과 재주',
    편재: '크게 벌어들이는 돈', 정재: '차곡차곡 쌓는 돈', 편관: '압박과 책임', 정관: '직책과 명예',
    편인: '남다른 전문성', 정인: '배움과 보호'
  };
  var G_SHORT = { 비견: '자기 힘', 겁재: '승부', 식신: '재주', 상관: '표현', 편재: '큰돈', 정재: '살림돈', 편관: '책임', 정관: '명예', 편인: '전문', 정인: '배움' };
  var EL_FACET = {
    목: '성장·기획·교육', 화: '열정·홍보·예술', 토: '중개·부동산·신뢰', 금: '기술·결단·금융', 수: '정보·유통·지혜'
  };
  var EL_COLOR = ['초록·청록', '빨강·주황', '노랑·황토', '흰색·은색', '검정·남색'];
  var EL_DIR = ['동쪽', '남쪽', '가까운 중앙', '서쪽', '북쪽'];
  var EL_PLACE = ['공원·숲·창가', '햇볕 드는 남향', '텃밭·낮은 언덕', '정돈된 사무공간', '강·바다·물가'];
  var EL_FOOD = ['채소·새싹나물', '따뜻한 차·양념', '뿌리채소·곡물', '견과·버섯·무기질', '해산물·국물'];
  var EL_NUM = ['3·8', '2·7', '5·10', '4·9', '1·6'];

  var STAGE_PLAIN = {
    장생: '새로 시작하는 힘이 붙는 때', 목욕: '끌림과 감정이 앞서는 때', 관대: '자리를 잡고 이름을 얻는 때',
    건록: '내 힘으로 서는 때', 제왕: '기세가 가장 센 때', 쇠: '속도를 줄이고 지키는 때',
    병: '몸과 마음을 돌보는 때', 사: '끝을 정리하는 때', 묘: '드러나지 않게 쌓는 때',
    절: '끊고 새로 시작하는 때', 태: '아직 모습 없이 속으로 자라는 때', 양: '천천히 키워야 결실이 커지는 때'
  };
  var ILJU_IMAGE = ['큰 나무', '풀과 덩굴', '한낮의 해', '촛불', '큰 산', '기름진 밭', '무쇠', '보석', '큰 바다', '시냇물과 비'];
  var ILJU_KEY = ['곧게 밀고 나가는 힘', '감아 올라 남이 못 하는 틈을 찾는 감각', '환하게 비추어 사람을 끄는 힘', '작은 것도 밝히는 통찰',
    '흔들리지 않고 자리를 지키는 안정감', '넓게 품고 실제로 해내는 실무력', '단번에 끊고 결정하는 결단력', '끝까지 다듬어 완성도를 높이는 손',
    '크게 받아들이고 멀리 보는 그릇', '스며들어 흐르게 하는 지혜'];

  /* ---------------- 도우미 ---------------- */
  function span(d) { return d.fromAge + '~' + d.toAge + '세(' + d.fromYear + '~' + d.toYear + ')'; }
  function spanS(d) { return d.fromAge + '~' + d.toAge + '세'; }
  function spanShort(d) { return d.fromAge + '~' + d.toAge + '세'; }
  function pillar(CF, key) { return CF.D.pillars.filter(function (p) { return p.key === key; })[0] || null; }
  function groupOfPos(CF, key, part) {
    var p = pillar(CF, key);
    if (!p) return null;
    var g = part === 'branch' ? p.bGod : p.sGod;
    return g ? C.GROUP[g] : null;
  }
  function hasPos(CF, key) { var p = pillar(CF, key); return !!(p && p.branch !== null && p.branch !== undefined); }
  function relsAt(CF, key) {
    return (CF.rels || []).filter(function (r) { return r.a === key || r.b === key; });
  }
  function relsWith(CF, type) { return (CF.rels || []).filter(function (r) { return r.type === type; }); }
  function sinsalAt(CF, name, key) {
    var s = (CF.sinsal || []).filter(function (x) { return x.name === name; })[0];
    return !!(s && key && s.at.indexOf(key) >= 0);
  }
  function sinsalHas(CF, name) { return (CF.sinsal || []).some(function (x) { return x.name === name; }); }
  function gCount(CF, group) { return CF.D.godGroup[group] || 0; }
  function gCountAll(CF, group) {
    var gods = ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'];
    var seen = {};
    gods.forEach(function (g) {
      if (C.GROUP[g] !== group) return;
      (CF.D.godPos[g] || []).forEach(function (x) { seen[x.key + x.part] = 1; });
    });
    return Object.keys(seen).length;
  }
  function godCnt(CF, god) { return CF.D.godCount[god] || 0; }
  function elCnt(CF, e) {
    var map = { 목: 0, 화: 1, 토: 2, 금: 3, 수: 4 };
    return CF.D.elCount[map[e]] || 0;
  }
  function elOfGod(g) { /* 십성이 가리키는 오행 관계 이름 */
    var G = { 비견: '비겁', 겁재: '비겁', 식신: '식상', 상관: '식상', 편재: '재성', 정재: '재성', 편관: '관성', 정관: '관성', 편인: '인성', 정인: '인성' };
    return G[g] || '';
  }
  function daeunByGroup(CF, group) {
    return (CF.daeun || []).filter(function (d) { return C.GROUP[d.sGod] === group || C.GROUP[d.bGod] === group; });
  }
  function daeunByElement(CF, elName) {
    var idx = { 목: 0, 화: 1, 토: 2, 금: 3, 수: 4 }[elName];
    return (CF.daeun || []).filter(function (d) { return C.STEM_EL[d.stem] === idx || C.BR_EL[d.branch] === idx; });
  }
  function ageNow(CF) { return CF.nowYear - CF.R.solar.y + 1; }
  function tension(d) { /* 그 10년이 원국을 흔드는가 */
    return (d.rels || []).filter(function (r) { return r.type === '충' || r.type === '형' || r.type === '파' || r.type === '해'; });
  }
  function dLabel(d) {
    var g = C.GROUP[d.sGod];
    var base = g === '재성' ? '돈의 운' : g === '식상' ? '재주·확장의 운' : g === '관성' ? '명예·책임의 운'
      : g === '인성' ? '배움·문서의 운' : '경쟁·분배의 운';
    var tail = '';
    if (d.roleB === '용신' || d.roleS === '용신') tail = ' · 힘이 실림';
    else if (d.roleB === '희신' || d.roleS === '희신') tail = ' · 순조로움';
    else if (d.roleB === '기신' || d.roleS === '기신') tail = ' · 눌림';
    else if (d.roleB === '구신' || d.roleS === '구신') tail = ' · 막힘';
    if ((d.rels || []).some(function (r) { return r.a === '대운' || r.b === '대운'; })) tail += ' · 판이 바뀜';
    return base + tail;
  }
  function dLine(d) { return spanS(d) + ' ' + d.ko + '(' + dLabel(d) + ')'; }
  function touchD(d, key) { return (d.rels || []).filter(function (r) { return r.a === key || r.b === key; }); }
  function listNames(arr) { return arr.join(' · '); }

  /* 지지 하나가 인생에서 맡는 자리 */
  var POSROLE = {
    년: '조부모·집안 형편·초년의 환경', 월: '부모·형제·청년의 직장', 일: '배우자·내 집·내 몸',
    시: '자녀·말년·투자와 노후'
  };
  var GODPOS_TEXT = {
    비견: '형제·친구처럼 나와 어깨를 나란히 하는 사람', 겁재: '경쟁자·동업자·판을 흔드는 사람',
    식신: '내가 만들어 낸 결과물과 재주', 상관: '내 말과 재주가 세상에 드러나는 통로',
    편재: '크게 오가는 돈과 사업의 판', 정재: '내 통장과 살림을 지키는 돈',
    편관: '나를 압박하는 책임과 승부', 정관: '내 이름을 걸 직책과 명예',
    편인: '남다른 전문성과 고독한 몰입', 정인: '배움·문서·집과 보호'
  };

  /* =====================================================================
     15개 분야
     ===================================================================== */
  function buildTopics(CF, meta) {
    var T = [];
    var D = CF.D, S = CF.S, JK = CF.JK, G = CF.G, Y = CF.Y;
    var dS = D.dS, de = D.dEl;
    var dKo = STEM[dS], image = ILJU_IMAGE[dS], key = ILJU_KEY[dS];
    var elKo = EL[de];
    var pct = CF.strengthPct;
    var strongGodGroup = Object.keys(D.godGroup).sort(function (a, b) { return D.godGroup[b] - D.godGroup[a]; })[0];
    var absentGroups = Object.keys(D.godGroup).filter(function (g) { return D.godGroup[g] === 0; });
    var hiddenGroups = ['비겁', '인성', '식상', '재성', '관성'].filter(function (g) { return D.godGroup[g] === 0 && groupInHidden(CF, g); });
    var yongEl = EL[Y.yong];
    var giEl = EL[Y.gi];
    var cur = CF.cur;

    /* ---------- ① 성격·장단점 ---------- */
    (function () {
      var p1 = '당신을 자연에 빗대면 ' + image + '입니다. ' + j(dKo, '이라는', '라는') + ' 간지는 ' + key + '을 타고났고, 태어난 달이 ' + D.month.bKo + '월(' + D.season + ')이라 그 위에 ' + D.season + '의 기운이 깔려 있습니다.';
      var hot = JK.need === 4;
      var p2 = '이 사주는 나를 받쳐 주는 힘이 ' + pct + '%로 ' +
        (S.level === '신강' ? '센 편입니다. ' : S.level === '중화신강' ? '센 편에 가깝습니다. ' : S.level === '중화신약' ? '약한 편에 가깝습니다. ' : '약한 편입니다. ') +
        (S.level === '신강' || S.level === '중화신강'
          ? '그래서 결정이 빠르고, 한번 정하면 남이 말려도 밀고 나갑니다. 문제는 그 힘을 밖으로 못 쓰면 고집으로 남는다는 점입니다.'
          : '혼자 밀어붙이면 오래 못 갑니다. 사람과 제도, 배움을 내 편으로 만들 때 실력이 두 배가 됩니다.');
      var p3 = '실제로 가장 센 힘은 ' + j(groupPlain(strongGodGroup), '입니다', '입니다') + '. ' + strongGroupText(CF, strongGodGroup) +
        (hiddenGroups.length ? ' 반대로 ' + j(hiddenGroups.map(groupPlain).join('·'), '은', '는') + ' 여덟 글자에 겉으로 드러나지 않고 지장간에만 숨어 있어, 그 부분은 인생에서 늘 갈증으로 남습니다.' : '');
      var p4 = '';
      if (absentGroups.length) {
        p4 = '이 사주에서 아예 비어 있는 것은 ' + listNames(absentGroups.map(groupPlain)) + '입니다. ' + absentText(CF, absentGroups[0]) + ' ' +
          (absentGroups.length > 1 ? absentText(CF, absentGroups[1]) : '');
      }
      var p5 = doubleSided(CF, strongGodGroup, absentGroups);
      var p6 = '';
      var ss = (CF.sinsal || []).filter(function (x) { return x.at.length; });
      if (ss.length) {
        p6 = '타고난 특기로는 ' + ss.map(function (x) { return j(x.name, '이', '가') + ' ' + x.at.map(function (k) { return ({ 년: '년주', 월: '월주', 일: '일지', 시: '시지' })[k] || k; }).join('·') + '에 있습니다'; }).join(', ') + '. ' +
          sinsalGift(ss);
      }
      T.push({
        id: 'talent', no: 1, title: '타고난 성격과 성향 · 강점과 약점', emoji: '🌱',
        headline: image + ' — ' + key + ' / 받쳐 주는 힘 ' + pct + '%',
        verdict: (S.level === '신강' || S.level === '중화신강' ? '내 판을 직접 벌여야 성공하는 사람' : '사람과 조직을 등에 업을 때 크게 되는 사람'),
        story: [p1, p2, p3, p4, p5, p6].filter(Boolean),
        ev: [
          { k: '나를 상징하는 글자', v: j(dKo, '(', '(') + C.STEMH[dS] + ') · ' + elKo },
          { k: '태어난 달', v: D.month.bKo + '월 · ' + D.season + ' · ' + JK.name },
          { k: '가장 센 힘', v: groupPlain(strongGodGroup) + ' (' + D.godGroup[strongGodGroup] + '개)' },
          { k: '받쳐 주는 힘', v: pct + '% · ' + S.level }
        ],
        when: '',
        do: [
          strongGodGroup === '식상' ? '내 재주를 돈으로 바꾸는 자리를 하나 정해 두세요. 말·기술·중개가 이 사주의 무기입니다.' :
            strongGodGroup === '비겁' ? '내 몫을 문서로 남기세요. 말로만 정리하면 사람과 돈이 함께 새어 나갑니다.' :
              strongGodGroup === '재성' ? '버는 것보다 남기는 장치를 먼저 만드세요. 통장 분리와 자동이체가 약입니다.' :
                strongGodGroup === '관성' ? '책임을 혼자 지지 말고 위로 넘기는 법을 익히세요.' : '배운 것을 밖으로 꺼내 결과물로 만드세요.',
          '결정이 급할 때는 하루 묵혀 말하세요. 이 사주는 말이 먼저 나가 손해를 봅니다.'
        ]
      });
    })();

    /* ---------- ② 도움 되는 기운·색·환경 ---------- */
    (function () {
      var cnt = D.elCount;
      var over = [], lack = [];
      [0, 1, 2, 3, 4].forEach(function (e) { if (cnt[e] >= 3) over.push(EL[e]); if (cnt[e] === 0) lack.push(EL[e]); });
      var p1 = '이 사주의 다섯 기운 분포는 ' + ['목', '화', '토', '금', '수'].map(function (n, i) { return n + ' ' + cnt[i]; }).join(' · ') + '입니다. ' +
        (over.length ? j(over.join('·'), '이', '가') + ' 넘치고 ' : '') + (lack.length ? j(lack.join('·'), '이', '가') + ' 아예 없습니다.' : '고르게 있습니다.');
      var p2 = '그래서 이 사람에게 약이 되는 기운은 ' + j(yongEl, '입니다', '입니다') + '. ' + Y.why +
        (JK.need === 4 ? ' 특히 몸에 물기를 계속 대 주어야 합니다. 마르면 판단이 급해지고 화가 먼저 나옵니다.' : '');
      var p3 = '색은 ' + EL_COLOR[Y.yong] + ', 방향은 ' + EL_DIR[Y.yong] + ', 숫자는 ' + EL_NUM[Y.yong] + '입니다. 옷·지갑·방석처럼 몸에 닿는 것부터 이 색으로 바꾸면 실제로 결정이 차분해집니다.';
      var cntGi = cnt[Y.gi] || 0;
      var p4 = '반대로 ' + j(giEl, '은', '는') + ' 이 사주를 누르는 기운입니다. ' +
        (giEl === '토' ? '흙이 이미 ' + cntGi + '개로 두터워, 여기에 흙을 더하면 판단이 굳고 기회가 막힙니다. 답답할 때는 자리를 옮기고 몸을 움직이는 것이 풀리는 길입니다.' :
          giEl === '화' ? '불기운이 이미 강해 조열하므로, 뜨거운 곳·과한 흥분·자극은 몸과 판단을 함께 망칩니다.' :
            giEl === '금' ? '쇠 기운이 과해지면 말이 날카로워지고 사람을 자르게 됩니다. 결정을 서두르지 마세요.' :
              giEl === '수' ? '물기운이 과해지면 생각이 많아지고 실행이 늦어집니다. 몸을 따뜻하게 하세요.' :
                '나무 기운이 과해지면 시작만 하고 끝맺지 못합니다. 하나를 끝내는 데 집중하세요.');
      var p5 = '생활 처방은 ' + EL_PLACE[Y.yong] + '에 오래 머무는 것입니다. 집이나 사무실에서 ' + EL_DIR[Y.yong] + ' 자리에 앉아 중요한 결정을 하고, ' + EL_FOOD[Y.yong] + '을 자주 드세요.';
      T.push({
        id: 'element', no: 2, title: '도움이 되는 기운 · 색 · 환경', emoji: '🎨',
        headline: '도움 ' + yongEl + ' / 부담 ' + giEl,
        verdict: '평생 ' + yongEl + ' 기운을 가까이 두면 판단과 건강이 함께 좋아집니다',
        story: [p1, p2, p3, p4, p5],
        ev: [
          { k: '필요한 기운', v: yongEl + ' (' + EL_COLOR[Y.yong] + ' · ' + EL_DIR[Y.yong] + ')' },
          { k: '피할 기운', v: giEl + ' (' + EL_COLOR[Y.gi] + ')' },
          { k: '오행 분포', v: ['목', '화', '토', '금', '수'].map(function (n, i) { return n + cnt[i]; }).join(' ') }
        ],
        when: '',
        do: [EL_COLOR[Y.yong] + ' 소품을 몸 가까이 두세요.', EL_DIR[Y.yong] + ' 자리에서 큰 결정을 하세요.', EL_FOOD[Y.yong] + '을 일상에 넣으세요.']
      });
    })();

    /* ---------- ③④⑤⑥ 인생 전 과정 ---------- */
    var stageDefs = [
      { key: '년', id: 'early', no: 3, title: '초년 (0~15세) — 태어난 집안과 어린 시절', from: 0, to: 15, emoji: '👶' },
      { key: '월', id: 'youth', no: 4, title: '청년 (16~30세) — 사회로 나가던 시절', from: 16, to: 30, emoji: '🎒' },
      { key: '일', id: 'prime', no: 5, title: '장년 (31~45세) — 내 이름으로 판을 만들던 시절', from: 31, to: 45, emoji: '💼' },
      { key: '시', id: 'later', no: 6, title: '중년 이후 (46세~) — 거두고 나누는 시절', from: 46, to: 120, emoji: '🌾' }
    ];
    stageDefs.forEach(function (sd) {
      var p = pillar(CF, sd.key);
      if (!p || p.branch === null || p.branch === undefined) {
        T.push({ id: sd.id, no: sd.no, title: sd.title, emoji: sd.emoji, headline: '태어난 시간을 몰라 이 시기는 비워 둡니다', verdict: '', story: ['태어난 시간을 넣으면 이 시기까지 정확히 짚어 드립니다.'], ev: [], when: '', do: [] });
        return;
      }
      var stageGod = p.bGod, stageGroup = C.GROUP[stageGod];
      var spanD = (CF.daeun || []).filter(function (d) { return d.toAge >= sd.from && d.fromAge <= Math.min(sd.to, ageNow(CF)); });
      var p1 = '';
      if (sd.id === 'early') {
        p1 = '초년은 태어난 해 자리, ' + p.bKo + '가 이끕니다. 이 자리는 ' + POSROLE.년 + '이고 중심은 ' + GODPOS_TEXT[stageGod] + '입니다. ' +
          earlyText(CF, stageGroup, stageGod);
      } else if (sd.id === 'youth') {
        p1 = '청년기는 태어난 달 자리, ' + p.bKo + '가 이끕니다. 이 자리는 ' + POSROLE.월 + '이고 중심은 ' + GODPOS_TEXT[stageGod] + '입니다. ' +
          youthText(CF, stageGroup, stageGod);
      } else if (sd.id === 'prime') {
        p1 = '서른 이후는 태어난 날 자리, ' + p.bKo + '가 맡습니다. 이 자리는 ' + POSROLE.일 + '이고 중심은 ' + GODPOS_TEXT[stageGod] + '입니다. ' +
          primeText(CF, stageGroup, stageGod);
      } else {
        p1 = '마흔여섯 이후는 태어난 시간 자리, ' + p.bKo + '가 이끕니다. 이 자리는 ' + POSROLE.시 + '이고 중심은 ' + GODPOS_TEXT[stageGod] + '입니다. ' +
          laterText(CF, stageGroup, stageGod);
      }
      p1 += ' 이 자리의 기세는 ' + p.stage + ' — ' + STAGE_PLAIN[p.stage] + '입니다.';
      var p2 = '';
      if (spanD.length) {
        p2 = '그 시절 실제 10년 흐름은 ' + spanD.map(function (d) {
          return spanShort(d) + ' ' + d.ko + '(' + G_PLAIN[d.sGod] + '·' + (STAGE_PLAIN[d.stage] || '') + ')';
        }).join(', ') + '입니다. ' + daeunSpanText(CF, spanD);
      }
      var p3 = stageEventText(CF, sd, spikeOf(CF, sd));
      T.push({
        id: sd.id, no: sd.no, title: sd.title, emoji: sd.emoji,
        headline: p.bKo + ' 자리 · ' + GODPOS_TEXT[stageGod] + ' / 기세 ' + p.stage,
        verdict: stageVerdict(CF, sd, stageGroup),
        story: [p1, p2, p3].filter(Boolean),
        ev: [
          { k: '이 시기의 자리', v: p.key + '주 ' + p.sKo + p.bKo + ' (' + POSROLE[p.key] + ')' },
          { k: '중심 힘', v: GODPOS_TEXT[stageGod] },
          { k: '기세', v: p.stage + ' — ' + STAGE_PLAIN[p.stage] },
          { k: '10년 흐름', v: spanD.length ? spanD.map(function (d) { return spanS(d) + ' ' + d.ko; }).join(' / ') : '—' }
        ],
        when: spanD.length ? spanD.map(function (d) { return spanS(d) + ' ' + d.ko; }).join(' · ') : '',
        do: stageDo(CF, sd, stageGroup)
      });
    });


    /* ---------- ⑦~⑮ 분야 ---------- */
    var EXTRA = [domainNow, domainWork, domainMoney, domainStudy, domainLove, domainChild, domainParent, domainHealth, domainFinal];
    EXTRA.forEach(function (fn) {
      var t = fn(CF);
      if (t) T.push(t);
    });
    T.sort(function (a, b) { return a.no - b.no; });
    return T;
  }

  /* ---------------- 보조 텍스트 ---------------- */
  function groupPlain(g) {
    return { 비겁: '나와 같은 편의 힘', 인성: '받쳐 주고 가르치는 힘', 식상: '만들고 표현하는 힘', 재성: '벌고 지키는 돈의 힘', 관성: '책임과 명예의 힘' }[g] || g;
  }
  function groupInHidden(CF, g) {
    var names = ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'];
    return names.some(function (n) {
      return C.GROUP[n] === g && (CF.D.godPos[n] || []).some(function (x) { return x.hidden; });
    });
  }
  function strongGroupText(CF, g) {
    var n = CF.D.godGroup[g];
    if (g === '식상') return '만들고 말하고 중개하는 재주가 ' + n + '개나 됩니다. 이 사주는 무엇을 하든 "내가 직접 만들어 파는" 구조가 맞고, 남이 만든 것을 받아 파는 일은 재미도 성과도 없습니다.';
    if (g === '비겁') return '나와 같은 편의 힘이 ' + n + '개로, 자기 확신이 강하고 사람을 가립니다. 힘은 좋지만 돈이 사람을 통해 새는 구조이기도 합니다.';
    if (g === '재성') return '돈을 보는 눈과 현실 감각이 ' + n + '개로 강합니다. 다만 재물이 배로 늘어나는 판보다, 들어온 돈을 지키고 굴리는 쪽에 강합니다.';
    if (g === '관성') return '책임을 지고 자리를 지키는 힘이 ' + n + '개입니다. 조직·직책·자격처럼 이름이 걸린 자리에서 강합니다.';
    return '배우고 정리하는 힘이 ' + n + '개입니다. 머리가 좋고 설명을 잘하지만, 생각이 길어 실행이 늦을 수 있습니다.';
  }
  function absentText(CF, g) {
    var map = {
      비겁: '비견·겁재가 없으면 경쟁의 논리가 약하고, 사고가 내 중심으로 흐르기 쉽습니다. 남과 나눠 갖는 계산을 일부러 해야 합니다.',
      식상: '식상이 없으면 내 재주를 돈으로 바꾸는 통로가 없습니다. 자격·기술 하나를 깊게 파서 "이것 하나는 나"라는 무기를 만들어야 합니다.',
      재성: '재성이 없으면 돈이 손에 붙는 힘이 약합니다. 버는 능력과 남기는 능력을 분리해서, 통장·자산을 시스템으로 묶어야 합니다.',
      관성: '관성이 없으면 조직생활이 답답하고 윗사람이 부담스럽습니다. 자유업·전문직·사업이 맞고, 대신 스스로 규칙을 만들어야 오래 갑니다.',
      인성: '인성이 없으면 배움을 남이 시켜 주지 않습니다. 독학으로 파고들되, 자격증처럼 형태를 남기는 공부가 유리합니다.'
    };
    return map[g] || '';
  }
  function doubleSided(CF, strong, absent) {
    var parts = [];
    if (strong === '식상') parts.push('말과 재주가 앞서서 사람을 웃게 만들고 일도 빨리 벌입니다. 다만 그 말이 상대의 급소를 찌르면, 잘해 놓은 일까지 접히게 됩니다. 이 사주의 양면은 "똑똑함"과 "참견"이 종이 한 장 차이라는 점입니다.');
    if (strong === '비겁') parts.push('자기 확신이 강해 위기에서 흔들리지 않습니다. 반대로 내 사람에게는 관대하고 남에게는 냉정해, 사람이 편을 갈라지는 일이 생깁니다.');
    if (strong === '인성') parts.push('배경지식과 통찰이 깊어 남이 못 보는 것을 봅니다. 다만 결정을 미루는 사이 기회가 지나가고, 혼자 있는 시간이 길어지면 사람과 멀어집니다.');
    if (strong === '관성') parts.push('책임감이 세서 맡은 일은 끝까지 해냅니다. 그 무게를 혼자 지다 몸이 먼저 상하는 것이 이 사주의 함정입니다.');
    if (strong === '재성') parts.push('현실 감각이 좋아 손해를 덜 봅니다. 반대로 셈이 앞서면 사람이 떠나고, 혼자 벌어 혼자 지키는 판이 됩니다.');
    if (!absent.length) parts.push('다섯 갈래 힘이 모두 갖춰져 있어 어느 판에도 붙일 수 있는 사람입니다. 대신 스스로 방향을 정하지 않으면 남의 판에서 소모됩니다.');
    return parts.join(' ');
  }
  function sinsalGift(ss) {
    var map = {
      역마: '역마는 한자리에 머무는 것보다 움직일 때 돈과 인연이 붙는다는 표시입니다.',
      도화: '도화는 사람의 시선을 끄는 힘으로, 영업·방송·서비스에서 그대로 돈이 됩니다.',
      문창: '문창은 계약서와 문서를 다루는 재주로, 부동산·법무·강의 쪽에서 특히 살아납니다.',
      장성: '장성은 사람을 장악하는 힘으로, 조직이나 단체를 맡으면 힘이 나옵니다.',
      건록: '건록은 월급보다 내 사업으로 서는 힘입니다.',
      양인: '양인은 칼을 잡는 힘입니다. 의료·법·기술처럼 정밀하고 결단이 필요한 일에 맞습니다.',
      천을귀인: '천을귀인은 결정적인 순간에 도와주는 사람이 나타난다는 표시입니다.',
      화개: '화개는 혼자 파고드는 힘으로, 종교·연구·예술에서 빛납니다.'
    };
    return ss.map(function (s) { return map[s.name] || ''; }).filter(Boolean).join(' ');
  }
  function earlyText(CF, grp, god) {
    if (grp === '비겁') return '집안에 형제나 친척이 많거나, 어릴 때부터 "내 몫은 내가 챙겨야 한다"는 분위기에서 자랐을 것입니다. 부모가 대신 해 주기보다 스스로 하게 두는 집안이었습니다.';
    if (grp === '식상') return '집안이 먹고사는 일에 민감했고, 어릴 때부터 재주를 보이는 아이였습니다. 말이나 손재주로 어른들의 눈에 들었을 것입니다.';
    if (grp === '재성') return '집안 형편이 넉넉지 않거나 반대로 돈 이야기가 자주 오갔습니다. 그 덕에 돈을 보는 눈이 일찍 열렸습니다.';
    if (grp === '관성') return '집안의 규칙이 분명하고 어른의 기준이 강했습니다. 그 덕에 예의와 절차를 일찍 익혔지만, 어린 마음을 누르는 일도 있었습니다.';
    return '집안에 배움을 중시하는 분위기가 있었습니다. 책이나 이야기를 곁에 두고 자랐고, 혼자 생각하는 시간이 많았습니다.';
  }
  function youthText(CF, grp, god) {
    if (grp === '비겁') return '스무 살 전후로 친구·동료와 함께 시작한 일이 있었고, 그 인연이 지금까지 남아 있을 것입니다. 혼자보다 여럿이 움직일 때 힘이 났던 시기입니다.';
    if (grp === '식상') return '기술이나 재주로 남보다 먼저 인정받았습니다. 대학이나 직장보다 "손에 잡히는 일"에서 성과가 났고, 그때 만든 기술이 지금도 밥값을 합니다.';
    if (grp === '재성') return '아르바이트·영업처럼 직접 돈을 만져 본 경험이 빠른 사람입니다. 월급의 크기보다 돈이 도는 구조를 일찍 이해했습니다.';
    if (grp === '관성') return '조직에 들어가 자리를 잡는 길이 자연스러웠습니다. 다만 윗사람의 기준에 맞추느라 내 뜻을 미뤘던 시기이기도 합니다.';
    return '학교·자격·배움 쪽으로 방향이 열렸습니다. 그때 쌓은 공부가 뒤늦게 큰 무기가 됩니다.';
  }
  function primeText(CF, grp, god) {
    if (grp === '재성') return '서른 이후는 돈과 생활이 중심이 된 시기였습니다. 버는 일과 지키는 일 사이에서 여러 번 배웠고, 집과 가족의 형태도 이때 정해졌습니다.';
    if (grp === '관성') return '책임이 무거워지는 자리에 섰습니다. 그 무게를 견디며 사람을 이끄는 법을 익혔고, 지금의 이름값도 이때 만들어졌습니다.';
    if (grp === '식상') return '내 이름으로 무언가를 만들어 세상에 내놓은 시기입니다. 그때 만든 결과물이 지금의 간판입니다.';
    if (grp === '비겁') return '내 힘으로 버틴 시기였고, 혼자 감당한 몫이 컸습니다. 동업이나 공동 투자에서 한 번쯤 크게 배운 일이 있었을 것입니다.';
    return '배움과 자격이 실제 수입으로 이어지는 시기였습니다. 사람을 가르치거나 정리하는 일이 늘었습니다.';
  }
  function laterText(CF, grp, god) {
    if (grp === '관성') return '마흔여섯 이후는 아랫사람과 자녀에게 무엇을 남기느냐가 중심입니다. 책임을 나눠 주는 법을 배우는 시기입니다.';
    if (grp === '식상') return '마흔여섯 이후에도 만들고 표현하는 일이 계속됩니다. 이 시기의 결과물이 곧 노후의 이름이 됩니다.';
    if (grp === '재성') return '마흔여섯 이후는 모은 것을 굴리는 시기입니다. 새로 벌기보다 지키고 불리는 쪽이 이득입니다.';
    if (grp === '비겁') return '마흔여섯 이후는 사람과의 관계가 재산보다 중요해집니다. 내 편을 얼마나 남겼는지가 이 시기의 크기를 정합니다.';
    return '마흔여섯 이후는 배운 것을 정리해 남기는 시기입니다. 글·강의·자문처럼 지식을 파는 일이 잘 맞습니다.';
  }
  function stageVerdict(CF, sd, grp) {
    var map = {
      early: { 비겁: '스스로 서는 법을 일찍 배운 초년', 인성: '배움의 환경이 있던 초년', 식상: '재주로 사랑받은 초년', 재성: '돈의 감각이 일찍 열린 초년', 관성: '규칙이 강한 집안의 초년' },
      youth: { 비겁: '사람과 함께 판을 연 청년', 인성: '배움으로 방향을 잡은 청년', 식상: '기술로 앞서간 청년', 재성: '돈을 직접 만져 본 청년', 관성: '조직에 뿌리내린 청년' },
      prime: { 비겁: '혼자 감당한 장년', 인성: '자격이 수입이 된 장년', 식상: '내 이름을 만든 장년', 재성: '돈이 중심이 된 장년', 관성: '책임이 커진 장년' },
      later: { 비겁: '사람이 재산이 되는 중년 이후', 인성: '배운 것을 남기는 중년 이후', 식상: '만들기가 계속되는 중년 이후', 재성: '모은 것을 굴리는 중년 이후', 관성: '자리를 넘겨주는 중년 이후' }
    };
    return (map[sd.id] || {})[grp] || '';
  }
  function stageDo(CF, sd, grp) {
    var base = {
      early: '이 시기에 굳어진 집안의 습관을 한 번 점검해 보세요. 지금의 돈 습관이 그때 만들어졌습니다.',
      youth: '그때 시작한 일 중 아직 살아 있는 것을 찾아보세요. 그것이 지금도 무기입니다.',
      prime: '그때 만든 결과물 중 하나를 다시 꺼내 쓰세요. 새로 벌이는 것보다 빠릅니다.',
      later: '모은 것을 누구에게 어떻게 넘길지 지금 정하세요. 미루면 사람 사이가 상합니다.'
    };
    return [base[sd.id]];
  }
  function spikeOf(CF, sd) {
    var d = (CF.daeun || []).filter(function (x) { return x.fromAge <= sd.to && x.toAge >= sd.from; });
    return d;
  }
  function daeunSpanText(CF, list) {
    var bad = [], good = [];
    list.forEach(function (d) {
      if (d.role === '기신' || tension(d).some(function (r) { return r.a === '대운' || r.b === '대운'; })) bad.push(d);
      if (d.role === '용신' || d.role === '희신') good.push(d);
    });
    var out = '';
    if (good.length) out += j(good.map(function (d) { return spanS(d) + ' ' + d.ko; }).join(', '), '은', '는') + ' 이 사주에 힘을 실어 준 구간으로, 그때 시작한 일이 오래 남았을 것입니다. ';
    if (bad.length) out += j(bad.map(function (d) { return spanS(d) + ' ' + d.ko; }).join(', '), '은', '는') + ' 원국을 흔든 구간으로, 거처·직장·사람이 바뀌는 일이 겹쳤을 것입니다. ';
    return out;
  }
  function stageEventText(CF, sd, daeunList) {
    var hits = [];
    daeunList.forEach(function (d) {
      (d.rels || []).forEach(function (r) {
        if (r.a !== '대운' && r.b !== '대운') return;
        var other = r.a === '대운' ? r.b : r.a;
        if (other !== sd.key) return;
        hits.push(spanS(d) + ' ' + r.text + '(' + (POSROLE[other] || '') + ')');
      });
    });
    if (!hits.length) return '';
    return '특히 ' + hits.join(', ') + ' 시기에 이 자리가 직접 흔들렸습니다. 그 무렵 이 자리가 뜻하는 사람(또는 집·직장)과의 관계에 실제 변화가 있었을 것입니다.';
  }



  /* ---------- ⑦ 지금 : 대운·세운·월운 ---------- */
  function domainNow(CF) {
    var cur = CF.cur, Y = CF.Y, nowYear = CF.nowYear, age = ageNow(CF);
    var seun = (CF.seun || []).filter(function (s) { return s.year === nowYear; })[0];
    var next = (CF.seun || []).filter(function (s) { return s.year === nowYear + 1; })[0];
    var story = [], ev = [], when = '', verdict = '';
    if (!cur) return null;
    var dTen = cur.sGod + '·' + cur.bGod;
    var p1 = '지금은 ' + span(cur) + ' ' + cur.ko + ' 대운 안에 있습니다. 이 10년의 중심은 ' + j(G_PLAIN[cur.sGod], '과', '와') + ' ' + j(G_PLAIN[cur.bGod], '이고', '고') + ', 기세는 ' + cur.stage + '(' + STAGE_PLAIN[cur.stage] + ')입니다.';
    var p2 = nowDaeunText(CF, cur);
    story.push(p1, p2);
    var badRels = (cur.rels || []).filter(function (r) { return r.a === '대운' || r.b === '대운'; });
    if (badRels.length) {
      story.push('이 대운이 원국의 ' + badRels.map(function (r) { return r.text + '(' + r.where.replace(/·대운$/, '').replace(/대운·/, '') + ')'; }).join(', ') + '과 직접 부딪히고 맞물립니다. ' +
        (badRels.some(function (r) { return r.type === '충'; }) ? '충은 "지금 있던 것이 자리를 옮기는" 신호입니다. 집·직장·가족의 형태가 실제로 바뀌는 일이 이 10년 안에 한 번은 옵니다.' :
          badRels.some(function (r) { return r.type === '형'; }) ? '형은 사람 사이의 앙금이 드러나는 신호입니다. 가족·동업자와의 금전 문제를 문서로 정리해야 하는 시기입니다.' :
            '해와 원진은 겉으로는 조용한데 속이 상하는 신호입니다. 말하지 않고 쌓아 두면 몸이 먼저 반응합니다.'));
    } else {
      story.push('이 대운은 원국을 크게 흔들지 않습니다. 바깥 변화보다 안에서 실속을 쌓는 10년으로 쓰면 남는 것이 많습니다.');
    }
    if (seun) {
      story.push(seunText(CF, seun));
      ev.push({ k: '올해 세운', v: seun.year + '년 ' + seun.ko + ' · ' + G_PLAIN[seun.sGod] + '·' + G_PLAIN[seun.bGod] + ' · ' + seun.role });
    }
    if (next) {
      story.push('내년 ' + next.year + '년은 ' + j(next.ko, '으로', '로') + ' 바뀝니다. ' + seunAdvice(CF, next));
    }
    var months = C.monthList(nowYear, 12);
    var scored = months.map(function (m) {
      var sc = 0;
      [C.STEM_EL[m.stem], C.BR_EL[m.branch]].forEach(function (e) {
        var r = C.roleOfEl ? C.roleOfEl(e, Y) : '한신';
        sc += (r === '용신' ? 2 : r === '희신' ? 1 : r === '기신' ? -2 : r === '구신' ? -1 : 0);
      });
      return { m: m.m, sc: sc };
    }).sort(function (a, b) { return b.sc - a.sc; });
    var goodM = scored.filter(function (x) { return x.sc >= 2; }).slice(0, 4).sort(function (a, b) { return a.m - b.m; });
    var badM = scored.filter(function (x) { return x.sc <= -1; }).slice(-3).sort(function (a, b) { return a.m - b.m; });
    if (goodM.length || badM.length) {
      story.push('올해 안에서도 달마다 기운이 다릅니다. ' +
        (goodM.length ? j(goodM.map(function (x) { return x.m + '월'; }).join('·'), '이', '가') + ' 힘이 실리는 달이고, ' : '') +
        (badM.length ? j(badM.map(function (x) { return x.m + '월'; }).join('·'), '은', '는') + ' 돈이 나가고 판단이 급해지는 달입니다. ' : '') +
        '계약과 지출은 힘 실리는 달로 미루세요.');
    }
    verdict = nowVerdict(CF, cur, seun);
    ev.push({ k: '현재 대운', v: span(cur) + ' ' + cur.ko + ' · ' + dTen });
    ev.push({ k: '이 대운의 성격', v: cur.role + ' · 기세 ' + cur.stage });
    return {
      id: 'now', no: 7, title: '지금 — 대운 · 세운 · 월운', emoji: '⏳',
      headline: spanS(cur) + ' ' + cur.ko + ' 대운 · ' + nowYear + '년 ' + (seun ? seun.ko : ''),
      verdict: verdict, story: story, ev: ev,
      when: (seun ? seun.year + '년 ' + seun.ko : '') + (next ? ' → ' + next.year + '년 ' + next.ko : ''),
      do: nowDo(CF, cur, seun)
    };
  }
  function nowDaeunText(CF, d) {
    var Y = CF.Y, s = '';
    if (d.role === '용신' || d.role === '희신') s = '이 10년은 필요한 기운이 들어오는 구간입니다. 미뤄 둔 일을 밀어붙이면 실제로 열립니다.';
    else if (d.role === '기신') s = '이 10년은 기운이 눌리는 구간입니다. 새로 크게 벌이기보다 지키고 다지는 쪽이 남습니다. 확장은 다음 대운으로 미루는 것이 유리합니다.';
    else s = '이 10년은 좋고 나쁨이 내 쓰기에 달린 구간입니다. 정한 목표 하나에만 힘을 모으면 성과가 남습니다.';
    var g = C.GROUP[d.sGod];
    if (g === '관성') s += ' 직책·책임·명예가 올라오는 자리라, 이름을 걸 일을 하나 잡으면 그대로 남습니다. 대신 몸이 먼저 지칩니다.';
    if (g === '재성') s += ' 돈이 실제로 도는 자리입니다. 다만 들어온 돈을 지킬 장치(통장 분리·세금 정리)를 함께 만들어야 합니다.';
    if (g === '식상') s += ' 내 재주가 세상에 팔리는 자리입니다. 말·기술·중개·콘텐츠 중 하나를 골라 밀면 성과가 큽니다.';
    if (g === '비겁') s += ' 사람과 돈이 함께 움직입니다. 동업·보증·지인 투자는 이 10년의 가장 큰 위험입니다.';
    if (g === '인성') s += ' 배움·문서·부동산·자격이 중심입니다. 공부를 시작하면 그 자체가 재산이 됩니다.';
    return s;
  }
  function seunText(CF, s) {
    var Y = CF.Y;
    var t = s.year + '년은 ' + j(s.ko, '으로', '로') + ' ' + j(G_PLAIN[s.sGod], '과', '와') + ' ' + j(G_PLAIN[s.bGod], '이', '가') + ' 들어오는 해입니다. ';
    if (s.role === '용신' || s.role === '희신') t += '필요한 기운이 들어와 막혔던 일이 풀리고, 미뤄 둔 결정을 실행할 힘이 생깁니다.';
    else if (s.role === '기신' || s.role === '구신') t += '기운이 눌리는 해라, 새 일을 벌이기보다 정리와 관리가 이득입니다.';
    else t += '좋고 나쁨이 반반이라, 내가 무엇을 하느냐에 따라 결과가 갈립니다.';
    var hits = (s.rels || []).filter(function (r) { return r.a === '세운' || r.b === '세운'; });
    if (hits.length) {
      t += ' 올해 이 글자가 원국의 ' + hits.map(function (r) { return r.text + '(' + r.where + ')'; }).join(', ') + '과 만나므로, ' +
        (hits.some(function (r) { return r.type === '충'; }) ? '집·직장·가족 중 하나가 실제로 자리를 옮기는 일이 생깁니다. 이사·이직·계약은 이 신호를 보고 정하세요.' :
          hits.some(function (r) { return r.type === '합'; }) ? '사람과 일이 묶이는 일이 생깁니다. 계약·인연·동업 제안이 이때 들어옵니다.' :
            '사람 사이의 앙금이 드러납니다. 말을 아끼고 문서로 남기세요.');
    }
    return t;
  }
  function seunAdvice(CF, s) {
    var Y = CF.Y;
    if (s.role === '용신' || s.role === '희신') return '미뤄 둔 큰 결정(이사·계약·투자·이직)은 이 해에 실행하는 것이 유리합니다.';
    if (s.role === '기신') return '새로 벌이지 말고, 지금 가진 것을 정리하고 다지는 데 쓰세요. 건강검진과 세금 정리가 실제 이득입니다.';
    return '한 가지 목표만 정해 집중하세요. 여러 개를 동시에 벌이면 어느 것도 남지 않습니다.';
  }
  function nowVerdict(CF, cur, seun) {
    if (!cur) return '';
    var a = ageNow(CF);
    var phase = a < 30 ? '초년' : a < 46 ? '청년' : a < 61 ? '장년' : '말년';
    if (cur.role === '기신') return '지키는 10년 — 확장보다 정리, 새 일보다 익숙한 일';
    if (cur.role === '용신') return '미뤄 둔 일을 실제로 이루는 10년';
    return '한 우물을 파면 남는 10년';
  }
  function nowDo(CF, cur, seun) {
    var out = [];
    if (cur && cur.role === '기신') out.push('올해와 내년은 큰 지출·보증·동업을 피하세요. 기운이 눌리는 구간에는 계약이 오래 묶입니다.');
    else out.push('지금이 미뤄 둔 결정을 실행할 구간입니다. 6개월 안에 하나를 끝내세요.');
    if (seun) {
      var hits = (seun.rels || []).filter(function (r) { return r.type === '충' || r.type === '형' || r.type === '파'; });
      if (hits.length) out.push('올해 ' + hits[0].text + '이 오는 자리(' + hits[0].where + ')와 관련된 계약은 서두르지 말고 서면으로 남기세요.');
    }
    out.push('중요한 결정은 필요한 기운의 달(' + (function () {
      var Y = CF.Y, ms = C.monthList(CF.nowYear, 12).filter(function (m) { return C.STEM_EL[m.stem] === Y.yong || C.BR_EL[m.branch] === Y.yong; });
      return ms.map(function (m) { return m.m + '월'; }).join('·') || '봄·가을';
    })() + ')에 하세요.');
    return out;
  }

  /* ---------- ⑧ 직업·사업·전문직 ---------- */
  function domainWork(CF) {
    var D = CF.D, Y = CF.Y, G = CF.G, S = CF.S;
    var gwan = gCount(CF, '관성'), sik = gCount(CF, '식상'), jae = gCount(CF, '재성'), in_ = gCount(CF, '인성'), bi = gCount(CF, '비겁');
    var strong = Object.keys(D.godGroup).sort(function (a, b) { return D.godGroup[b] - D.godGroup[a]; })[0];
    var fields = [];
    var p1 = '이 사주의 격은 ' + G.name + '입니다(' + G.by + '). ' + gyeokPlain(G) + ' ' + Y.why;
    var p2 = '';
    if (gwan === 0) {
      p2 = '여덟 글자에 직장의 별(관성)이 겉으로 없습니다. 이 사람은 조직의 규칙과 윗사람에게 눌리는 구조가 아니고, 스스로 판을 만드는 쪽이 맞습니다. 직장을 다녀도 결국 "내 이름으로 하는 일"을 따로 갖게 됩니다.';
    } else if (gwan >= 2) {
      p2 = '직장의 별이 ' + gwan + '개로 자리를 잡는 힘이 있습니다. 조직·공공·자격이 있는 곳에서 승진과 명예가 따라붙고, 대신 책임이 무거워집니다.';
    } else {
      p2 = '직장의 별이 하나 있어, 조직과 자유업 사이에서 오갑니다. 회사에 있으면 안정되고, 나오면 내 재주로 삽니다. 결국 두 길을 다 가 보는 사람입니다.';
    }
    var p3 = '';
    if (sik >= 2) {
      p3 = '만들고 표현하는 힘이 ' + sik + '개로, 이 사람의 밥그릇입니다. ' + EL_FACET[EL[C.STEM_EL[D.pillars.map(function(p){return p.stem;}).length ? D.dEl : 0]]] +
        ' 계열의 일, 즉 내 손으로 만들어 보여 줄 수 있는 일에서 성과가 납니다.';
      fields.push('기술·중개·영업·콘텐츠처럼 결과물이 눈에 보이는 일');
    }
    if (in_ >= 1 && (godCnt(CF, '정인') + godCnt(CF, '편인')) >= 1) fields.push('자격·문서·교육처럼 공부가 무기인 일');
    if (sinsalHas(CF, '문창')) { fields.push('계약서·문서를 다루는 일(부동산·법무·행정)'); }
    if (sinsalHas(CF, '역마')) { fields.push('이동·유통·무역·영업처럼 자리를 옮겨야 돈이 되는 일'); }
    if (sinsalHas(CF, '양인')) { fields.push('의료·법·정밀기술처럼 결단이 필요한 일'); }
    if (sinsalHas(CF, '장성')) { fields.push('사람을 묶어 이끄는 자리(단체·관리·대표)'); }
    if (jae >= 2) fields.push('돈을 직접 만지는 일(금융·유통·중개·사업)');
    fields = uniq(fields);
    var p4 = fields.length ? '어울리는 분야는 ' + fields.slice(0, 3).join(', ') + '입니다. 이 중 하나를 간판으로 정하면 나머지는 그 간판을 받쳐 주는 도구가 됩니다.' : '';
    var jobTime = (CF.daeun || []).filter(function (d) { return d.toAge >= 25 && d.fromAge <= 70 && (d.role === '용신' || d.role === '희신' || C.GROUP[d.sGod] === '관성'); });
    var p5 = jobTime.length ? '일의 판이 실제로 커지는 구간은 ' + jobTime.slice(0, 3).map(function (d) { return span(d) + ' ' + d.ko; }).join(', ') + '입니다. 이 중 지금 구간에 힘을 모으면 남는 것이 큽니다.' : '';
    var bid = (CF.daeun || []).filter(function (d) { return d.toAge >= 20 && d.role === '기신' && (C.GROUP[d.sGod] === '비겁' || C.GROUP[d.bGod] === '비겁'); });
    var p6 = bid.length ? '반대로 ' + bid.map(function (d) { return span(d); }).join(', ') + '에는 동업·보증·확장에 돈을 넣지 마세요. 그 구간의 확장은 대부분 회수되지 않습니다.' : '';
    return {
      id: 'work', no: 8, title: '직업 · 사업 · 전문직', emoji: '💼',
      headline: G.name + ' · ' + (gwan === 0 ? '자유업·전문직형' : gwan >= 2 ? '조직·관리자형' : '겸업형'),
      verdict: gwan === 0 ? '조직에 매이지 말고 내 이름의 일을 가져야 크게 되는 사람' : '직책을 맡을 때 이름값이 오르는 사람',
      story: [p1, p2, p3, p4, p5, p6].filter(Boolean),
      ev: [
        { k: '격', v: G.name + ' (' + G.by + ')' },
        { k: '직장의 별', v: '겉으로 ' + gwan + '개 · 지장간 포함 ' + gCountAll(CF, '관성') + '자리' },
        { k: '재주의 별', v: sik + '개' },
        { k: '유리한 분야', v: fields.slice(0, 3).join(' / ') || '—' }
      ],
      when: jobTime.length ? jobTime.slice(0, 3).map(span).join(' · ') : '',
      do: [
        fields.length ? fields[0] + '을 간판으로 정하세요.' : '한 가지 기술을 깊게 파세요.',
        '동업 제안은 문서(지분·정산) 없이는 받지 마세요.',
        bid.length ? bid.map(span).join(', ') + '에는 확장을 미루세요.' : '확장은 용신 대운에 하세요.'
      ]
    };
  }
  function gyeokPlain(G) {
    var m = {
      건록격: '월지가 내 힘의 자리라 스스로 서는 구조입니다. 남 밑에서 오래 일하기보다 자기 이름으로 하는 일에서 힘이 납니다.',
      양인격: '칼날 같은 힘을 타고났습니다. 결단과 정밀함이 필요한 일에서 남보다 빠릅니다.',
      식신격: '만들어 내는 재주가 격으로 자리 잡았습니다. 결과물이 곧 이름이 됩니다.',
      상관격: '말과 재주가 격입니다. 사람을 설득하고 드러내는 일에 강합니다.',
      편재격: '큰 돈이 도는 판이 격입니다. 사업·중개·영업에서 판이 커집니다.',
      정재격: '살림을 지키는 힘이 격입니다. 안정된 수입과 자산을 쌓는 데 강합니다.',
      편관격: '압박을 이겨내는 힘이 격입니다. 경쟁·승부·책임이 있는 자리에서 강합니다.',
      정관격: '직책과 명예가 격입니다. 이름을 걸고 책임지는 자리에서 강합니다.',
      편인격: '남다른 전문성이 격입니다. 한 우물을 깊게 파는 사람입니다.',
      정인격: '배움과 보호가 격입니다. 가르치고 정리하는 일에서 강합니다.'
    };
    return m[G.name] || '';
  }
  function uniq(a) { var o = []; a.forEach(function (x) { if (x && o.indexOf(x) < 0) o.push(x); }); return o; }

  /* ---------- ⑨ 재물 ---------- */
  function domainMoney(CF) {
    var D = CF.D, Y = CF.Y, S = CF.S;
    var jae = gCount(CF, '재성'), sik = gCount(CF, '식상'), bi = gCount(CF, '비겁'), gwan = gCount(CF, '관성');
    var jaePos = [];
    ['년', '월', '일', '시'].forEach(function (k) {
      var p = pillar(CF, k); if (!p) return;
      if (p.bGod && C.GROUP[p.bGod] === '재성') jaePos.push(k + '지(' + POSROLE[k] + ')');
      if (p.sGod && C.GROUP[p.sGod] === '재성') jaePos.push(k + '간');
    });
    var p1 = '돈의 별(재성)은 ' + jae + '개입니다. ' + (jae === 0
      ? '겉으로 드러난 돈의 별이 없습니다. 이 사람은 돈이 "들어오는 구조"를 먼저 만들고, 그다음에 모으는 법을 배워야 하는 사주입니다. 통장을 쪼개고 자산을 묶어 두지 않으면 벌어도 손에 남지 않습니다.'
      : jae >= 3 ? '돈의 별이 여러 개라 돈이 오가는 판이 넓습니다. 다만 여러 곳에 걸쳐 있어 한 곳에 집중하지 않으면 어느 것도 크지 않습니다.'
        : '돈의 별이 하나로 분명합니다. 이 하나가 어디 앉았느냐가 돈의 성격을 정합니다.');
    var p2 = jaePos.length ? '재물이 앉은 자리는 ' + jaePos.join(', ') + '입니다. ' +
      (jaePos.some(function (x) { return x.indexOf('일지') >= 0; }) ? '배우자 자리에 돈이 앉았으니, 재산은 배우자와 함께 만들고 함께 지킬 때 남습니다. 혼자 벌어 혼자 쓰면 새는 구조입니다. ' : '') +
      (jaePos.some(function (x) { return x.indexOf('월') >= 0; }) ? '부모·직장 자리에 돈이 있으니, 직장이나 집안의 기반이 돈의 출발점입니다. ' : '') +
      (jaePos.some(function (x) { return x.indexOf('시') >= 0; }) ? '자녀·말년 자리에 돈이 있으니, 후반으로 갈수록 재산이 커집니다. 투자·부동산은 이 자리를 통해 들어옵니다. ' : '') : '';
    var p3 = '';
    if (sik >= 2 && jae >= 1) p3 = '재주가 돈을 만드는 구조(식상생재)입니다. 월급만으로는 크지 않고, 내 기술·중개·영업이 곧바로 돈이 됩니다. 이 사주는 "파는 능력"이 재산입니다.';
    else if (sik >= 2 && jae === 0) p3 = '재주는 넘치는데 돈이 붙는 통로가 좁습니다. 만든 것을 팔아 본 경험이 적다는 뜻이니, 판매·계약·정산을 직접 해 보아야 돈이 남습니다.';
    else if (bi >= 3) p3 = '나와 같은 편의 힘이 많아 돈이 사람을 통해 새기 쉽습니다. 형제·친구·동료와의 돈 거래를 줄이는 것만으로도 재산이 남습니다.';
    else p3 = '돈이 크게 요동하지 않는 대신 새지 않습니다. 급등을 노리기보다 매달 들어오는 수입을 쌓는 쪽이 이깁니다.';
    var p4 = '';
    if (gwan === 0) p4 = '또한 돈을 지켜 줄 울타리(관성)가 겉으로 없습니다. 큰돈은 버는 능력보다 "지킬 장치"가 없으면 사라집니다. 세금·보증·계약서를 사람에게 맡기지 말고 직접 확인하세요.';
    var moneyTimes = (CF.daeun || []).filter(function (d) {
      return d.toAge >= 25 && (C.GROUP[d.sGod] === '재성' || C.GROUP[d.bGod] === '재성' || d.role === '용신');
    });
    var nowY = CF.nowYear, ageN = ageNow(CF);
    var pastM = moneyTimes.filter(function (d) { return d.toYear < nowY; });
    var nowM = moneyTimes.filter(function (d) { return d.current; });
    var nextM = moneyTimes.filter(function (d) { return d.fromYear > nowY && d.fromAge <= 80; });
    var p5 = '';
    if (pastM.length) p5 += '돈이 실제로 모인 구간은 ' + pastM.map(dLine).join(', ') + '입니다. 이때 만든 수입 구조가 지금의 재산을 떠받치고 있습니다. ';
    else {
      var prev = (CF.daeun || []).filter(function (d) { return d.toYear < nowY && d.toAge >= 30; }).slice(-1)[0];
      p5 += prev ? '지난 ' + span(prev) + ' ' + prev.ko + '은 ' + dLabel(prev) + ' 구간이었습니다. 돈이 크게 불어나는 운은 아니었으니, 그때는 버는 것보다 구조를 만드는 데 쓰인 시기였습니다. ' : '';
    }
    if (nowM.length) p5 += '지금(' + spanS(nowM[0]) + ' ' + nowM[0].ko + ')은 ' + dLabel(nowM[0]) + ' 구간으로, 새로 벌기보다 이미 만든 구조에서 돈이 나오는 시기입니다. 이 10년에 남긴 것이 노후의 크기를 정합니다.';
    else if (nextM.length) p5 += '앞으로 ' + nextM.slice(0, 2).map(dLine).join(', ') + '에 다시 돈이 도는 구간이 옵니다. 그때를 위해 지금 현금흐름을 정리해 두세요.';
    var leak = (CF.daeun || []).filter(function (d) { return d.toAge >= 25 && (C.GROUP[d.sGod] === '비겁' || C.GROUP[d.bGod] === '비겁'); });
    var p6 = leak.length ? '반대로 ' + leak.map(function (d) { return span(d); }).join(', ') + '에는 돈이 사람을 통해 나갑니다. 보증·동업·지인 투자·큰 명절 지출이 이 구간에 몰립니다.' : '';
    /* 부동산 */
    var toCnt = elCnt(CF, '토');
    var houseRels = (CF.rels || []).filter(function (r) { return r.type === '충' && (r.a === '일' || r.b === '일'); });
    var p7 = '집과 땅은 흙 기운으로 봅니다. 이 사주는 흙이 ' + toCnt + '개' +
      (toCnt >= 3 ? '로 많아 부동산을 직접 만지거나 지키는 일이 어울립니다. 다만 흙이 많으면 재산 다툼도 함께 생깁니다.' : toCnt <= 1 ? '로 적어, 부동산은 버는 수단보다 지키는 그릇으로 접근해야 합니다.' : '로 무난합니다.') + ' ' +
      (sinsalAt(CF, '역마', '일') ? '역마가 내 자리에 있어 거처가 한 곳에 머물지 않습니다. 이사·이전이 잦고, 집을 옮길 때마다 재산의 형태도 바뀝니다.' :
        houseRels.length ? '배우자·집 자리가 충을 맞는 대운에 이사나 매도가 실제로 일어납니다.' : '배우자·집 자리가 충을 맞지 않아 큰 이사 없이 한 곳에 오래 사는 편입니다.') +
      (houseRels.length && sinsalAt(CF, '역마', '일') ? ' 대운에서 충이 오는 ' + (CF.daeun || []).filter(function (d) { return touchD(d, '일').some(function (r) { return r.type === '충'; }); }).map(span).join(', ') + ' 시점이 실제 이사·매도 시기입니다.' : '');
    var verdict = jae === 0 ? '버는 능력은 좋으나 지키는 장치가 약한 사주' : (sik >= 2 && jae >= 1 ? '내 재주를 팔아 돈을 만드는 사주' : '새지 않게 쌓는 사주');
    return {
      id: 'money', no: 9, title: '재물 — 돈이 들어오는 방식과 새는 구멍', emoji: '💰',
      headline: '돈의 별 ' + jae + '개 · 재주 ' + sik + '개 · 같은 편 ' + bi + '개',
      verdict: verdict, story: [p1, p2, p3, p4, p5, p6, p7].filter(Boolean),
      ev: [
        { k: '돈의 별', v: jae + '개 (' + (jaePos.join(', ') || '겉으로 없음') + ')' },
        { k: '만드는 힘', v: sik + '개' },
        { k: '새는 힘', v: bi + '개' },
        { k: '돈이 모이는 구간', v: moneyTimes.slice(0, 3).map(function (d) { return spanS(d) + ' ' + d.ko; }).join(' / ') || '—' }
      ],
      when: moneyTimes.slice(0, 3).map(span).join(' · '),
      do: [
        '통장을 셋으로 나누세요(생활·세금·비상금). 이 사주는 나누지 않으면 새는 구조입니다.',
        jaePos.some(function (x) { return x.indexOf('일지') >= 0; }) ? '재산은 배우자와 공동으로 관리하세요. 혼자 결정하면 기회와 손실이 함께 커집니다.' : '큰 지출은 필요한 달로 미루세요.',
        leak.length ? leak.map(span).join(', ') + '에는 보증·동업·지인 투자를 하지 마세요.' : '투자는 한 곳에만, 현금흐름이 있는 자산으로 하세요.'
      ]
    };
  }

  /* ---------- ⑩ 학업·합격 ---------- */
  function domainStudy(CF) {
    var D = CF.D, Y = CF.Y;
    var in_ = gCount(CF, '인성'), gwan = gCount(CF, '관성');
    var mun = sinsalHas(CF, '문창');
    var p1 = '배움의 별(인성)은 ' + in_ + '개' + (in_ === 0 ? '로 겉으로 없습니다. 남이 시켜 주는 공부보다 혼자 파고든 공부가 맞고, 자격증처럼 형태가 남는 공부에 강합니다.' : '입니다. ' + (in_ >= 2 ? '배우고 정리하는 힘이 좋아, 한번 배운 것은 오래 남습니다.' : '배움의 힘이 하나로 분명해, 목표가 정해지면 집중이 빠릅니다.'));
    var p2 = (mun ? '문창성이 ' + (CF.sinsal.filter(function (x) { return x.name === '문창'; })[0].at.join('·')) + '자리에 있어 글·문서·계약에 재주가 있습니다. 시험이나 자격 시험에서 그 힘이 드러납니다.' : '') +
      (gwan ? ' 직책의 별이 있어 배운 것을 자격·직책으로 묶을 때 값이 붙습니다.' : ' 직책의 별이 없어 학위보다 실력으로 인정받는 쪽입니다.');
    var good = (CF.daeun || []).filter(function (d) { return d.toAge >= 20 && (C.GROUP[d.sGod] === '인성' || C.GROUP[d.bGod] === '인성'); });
    var p3 = good.length ? '공부가 실제 힘으로 바뀌는 구간은 ' + good.map(function (d) { return span(d) + ' ' + d.ko; }).join(', ') + '입니다.' : '';
    var goodYear = (CF.seun || []).filter(function (s) { return s.year >= CF.nowYear && (C.GROUP[s.sGod] === '인성' || C.GROUP[s.bGod] === '인성' || C.GROUP[s.sGod] === '관성'); });
    var p4 = goodYear.length ? '앞으로 ' + goodYear.slice(0, 3).map(function (s) { return s.year + '년(' + s.ko + ')'; }).join(', ') + '에는 배움·시험·자격에 힘이 실립니다. 합격이나 자격 취득은 이 해에 두는 것이 유리합니다.' : '';
    return {
      id: 'study', no: 10, title: '학업 · 합격 · 자격', emoji: '📚',
      headline: '배움의 별 ' + in_ + '개' + (mun ? ' · 문서의 재주 있음' : ''),
      verdict: in_ === 0 ? '독학과 자격으로 길을 여는 사람' : '배운 것을 쌓아 전문성으로 서는 사람',
      story: [p1, p2, p3, p4].filter(Boolean),
      ev: [{ k: '배움의 별', v: in_ + '개' }, { k: '문서의 재주', v: mun ? '있음(문창)' : '없음' }, { k: '직책의 별', v: gwan + '개' }],
      when: goodYear.slice(0, 3).map(function (s) { return s.year + '년'; }).join(' · '),
      do: ['목표를 자격·수료처럼 형태로 남기는 공부를 고르세요.',
        (goodYear.length ? goodYear[0].year + '년' : '올해') + '에 시험·자격 일정을 몰아 두세요.']
    };
  }

  /* ---------- ⑪ 결혼·배우자 ---------- */
  function domainLove(CF) {
    var D = CF.D, Y = CF.Y;
    var sp = pillar(CF, '일');
    var spGod = sp ? sp.bGod : null;
    var jae = gCount(CF, '재성');
    var p1 = '배우자 자리(일지)는 ' + j(sp ? sp.bKo : '', '입니다', '입니다') + '. 그 자리에 앉은 힘은 ' + GODPOS_TEXT[spGod] + '이라, 배우자는 ' + spouseType(spGod, sp) + '입니다.';
    var p2 = '그 자리의 기세는 ' + sp.stage + ' — ' + STAGE_PLAIN[sp.stage] + '입니다. ' + stageLove(sp.stage);
    var relSp = (CF.rels || []).filter(function (r) { return r.a === '일' || r.b === '일'; });
    var p3 = '';
    if (relSp.length) {
      p3 = '배우자 자리가 원국의 ' + relSp.map(function (r) { return r.text + '(' + r.where + ')'; }).join(', ') + '과 얽혀 있습니다. ' +
        (relSp.some(function (r) { return r.type === '육합'; }) ? '육합은 배우자와 실제로 붙어 사는 힘입니다. 집·살림·재산이 함께 묶여, 쉽게 갈라지지 않습니다.' :
          relSp.some(function (r) { return r.type === '충'; }) ? '충은 배우자와의 거리 조절이 평생의 과제라는 뜻입니다. 부부가 같이 있으면 부딪히고, 각자의 일이 있으면 오래 갑니다.' :
            '생각이 달라 말이 부딪히는 자리입니다. 같은 일을 함께 하지 않는 편이 오래갑니다.');
    } else {
      p3 = '배우자 자리가 다른 글자와 부딪히지 않습니다. 큰 파란 없이 오래 가는 대신, 관계에 변화를 스스로 만들어야 지루해지지 않습니다.';
    }
    var jaePos = [];
    ['년', '월', '일', '시'].forEach(function (k) {
      var p = pillar(CF, k); if (!p) return;
      if (p.bGod && C.GROUP[p.bGod] === '재성') jaePos.push(k);
      if (p.sGod && C.GROUP[p.sGod] === '재성') jaePos.push(k);
    });
    var amhap = '';
    if (sp && sp.branch !== null) {
      var pairs = [[11, 6, '정임'], [4, 8, '무계'], [2, 6, '병신'], [5, 11, '정임']];
      pairs.forEach(function (pp) {
        if ((sp.branch === pp[0] || sp.branch === pp[1])) {
          var other = sp.branch === pp[0] ? pp[1] : pp[0];
          if (CF.D.pillars.some(function (x) { return x.branch === other && x.key !== '일'; })) {
            var ok = (pp[2] === '정임' && [5, 10].indexOf(sp.branch) >= 0);
            amhap = '배우자 자리가 다른 자리와 속으로 맞물려(암합) 있습니다. 겉으로 드러나지 않는 정이 있어, 부부가 말없이도 통하는 부분이 있습니다.';
          }
        }
      });
    }
    var p4 = '이성의 인연은 ' + (jae === 0 ? '겉으로 드러난 별이 없어, 스스로 찾기보다 일이나 인연을 통해 자연스럽게 맺어집니다.' :
      '돈의 별(재성)과 같은 자리에 있습니다. 실제로 인연은 나이·경제력·생활력이 맞는 사람에게서 옵니다.') +
      (sinsalHas(CF, '도화') ? ' 도화성이 있어 사람을 끄는 힘이 있습니다. 그 힘을 쓰면 인연이 많아지고, 잘못 쓰면 가정이 흔들립니다.' : '') + (amhap ? ' ' + amhap : '');
    var mar = marriageTime(CF);
    var ageN2 = ageNow(CF);
    var p5 = '';
    var marEarly = (mar.past || []).filter(function (x) { return x.age >= 20 && x.age <= 36; });
    var marLate = (mar.past || []).filter(function (x) { return x.age > 36; });
    if (marEarly.length) {
      p5 += '혼인이 정해졌을 신호는 ' + marEarly.map(function (x) { return x.year + '년(' + x.age + '세, ' + x.ko + ', ' + x.why + ')'; }).join(', ') +
        ' 부근입니다. 20~36세 사이에 배우자 자리가 직접 움직였으니, 이 무렵 인연이 정해졌거나 결혼·동거의 형태가 바뀌었을 것입니다. ';
    } else if (marLate.length) {
      p5 += '20~36세 혼인 적령기에는 배우자 자리가 크게 흔들리지 않았습니다. 배우자 자리가 실제로 움직인 해는 ' +
        marLate.map(function (x) { return x.year + '년(' + x.age + '세, ' + x.ko + ', ' + x.why + ')'; }).join(', ') +
        '입니다. 그 무렵은 초혼 시기로 단정하지 않고, 부부 관계의 형태가 바뀌거나 집·가족 구성이 달라지는 쪽으로 봅니다(이사·자녀 독립·사업 확장 등). ';
    }
    if (mar.future.length) p5 += '앞으로 이 자리가 다시 움직이는 해는 ' + mar.future.map(function (x) { return x.year + '년(' + x.age + '세, ' + x.ko + ', ' + x.why + ')'; }).join(', ') + '입니다. ' +
      (ageN2 >= 45 ? '자녀의 혼사나 거처·가족 구성의 변화가 이때 옵니다.' : '결혼·동거처럼 관계의 형태가 정해지는 일이 이때 옵니다.');
    if (!p5) p5 = '배우자 자리가 좀처럼 움직이지 않아, 관계는 크게 흔들리지 않는 대신 스스로 새로 만드는 노력이 필요합니다.';
    var risk = (CF.daeun || []).filter(function (d) { return d.toAge >= 30 && touchD(d, '일').some(function (r) { return r.type === '충' || r.type === '형'; }); });
    var p6 = risk.length ? '부부 사이가 실제로 시험대에 오르는 구간은 ' + risk.map(span).join(', ') + '입니다. 이 구간에는 함께 결정하기보다 각자의 자리를 먼저 정리해야 오래 갑니다.' : '';
    return {
      id: 'love', no: 11, title: '결혼 · 배우자 · 가정', emoji: '💞',
      headline: '배우자 자리 ' + (sp ? sp.bKo : '—') + ' · ' + GODPOS_TEXT[spGod],
      verdict: spGod && C.GROUP[spGod] === '재성' ? '배우자와 재산·살림이 한 몸으로 묶이는 사주' : '배우자와 각자의 자리가 분명할 때 오래 가는 사주',
      story: [p1, p2, p3, p4, p5, p6].filter(Boolean),
      ev: [
        { k: '배우자 자리', v: (sp ? sp.bKo + '(' + C.BRH[sp.branch] + ')' : '—') + ' · ' + GODPOS_TEXT[spGod] },
        { k: '기세', v: sp.stage },
        { k: '얽힘', v: relSp.map(function (r) { return r.text; }).join(', ') || '없음' }
      ],
      when: (mar.future.length ? mar.future[0].year + '년' : (mar.past.length ? mar.past.slice(-1)[0].year + '년' : '')),
      do: [
        relSp.some(function (r) { return r.type === '충'; }) ? '배우자와 같은 일을 하지 마세요. 각자의 일이 있어야 오래 갑니다.' : '집·재산은 함께 명의로 두세요.',
        '큰 결정은 배우자와 상의하되, 결정은 한 사람이 책임지세요.',
        risk.length ? risk.map(span).join(', ') + '에는 부부 간 금전 문제를 문서로 남기세요.' : '기념일과 여행처럼 관계를 새로 만드는 일에 투자하세요.'
      ]
    };
  }
  function homeTone(god) {
    var g = C.GROUP[god];
    if (g === '비겁') return '형제·친척이 가까이 붙어 사는 집안';
    if (g === '식상') return '재주와 입으로 먹고사는 집안';
    if (g === '재성') return '돈을 직접 만지고 살림에 민감한 집안';
    if (g === '관성') return '규칙과 직책을 중시하는 집안';
    return '배움과 보호가 두터운 집안';
  }
  function spouseType(god, p) {
    var m = {
      정재: '살림을 아는 사람, 생활력이 강하고 돈을 지킬 줄 아는 사람',
      편재: '활동적이고 사람을 만나는 일을 하는 사람',
      정관: '반듯하고 책임감이 강한 사람',
      편관: '기세가 있고 승부를 아는 사람',
      정인: '배움이 있고 나를 감싸 주는 사람',
      편인: '남다른 전문성이 있는 사람',
      식신: '성실하고 손재주가 있는 사람',
      상관: '말과 재주가 좋은 사람',
      비견: '나와 비슷한 사람, 친구 같은 배우자',
      겁재: '나보다 강한 사람, 관계가 곧 승부'
    };
    return m[god] || '나와 다른 결을 가진 사람';
  }
  function stageLove(st) {
    var m = {
      장생: '새로운 인연이 붙는 자리라, 첫 만남이 오래갑니다.', 목욕: '감정이 앞서는 자리라, 시작이 빠르고 정리가 늦습니다.', 관대: '배우자가 자리를 잡는 동안 관계도 단단해집니다.',
      건록: '배우자도 자기 일을 하는 사람입니다. 각자의 일이 관계를 지킵니다.', 제왕: '관계의 주도권을 서로 놓지 않으려 합니다.', 쇠: '한때의 열정보다 생활이 중요해집니다.',
      병: '한쪽이 아프거나 힘들 때 관계가 시험대에 오릅니다.', 사: '관계의 끝과 시작이 반복됩니다.', 묘: '속마음을 잘 드러내지 않아 서운함이 쌓입니다.',
      절: '인연이 끊겼다 다시 이어지는 일이 있습니다.', 태: '보호받고 싶은 마음이 강합니다.', 양: '돌보고 기르는 사랑을 합니다.'
    };
    return m[st] || '';
  }
  function marriageTime(CF) {
    var out = { past: [], future: [] };
    var now = CF.nowYear;
    var birth = (CF.R.solar && CF.R.solar.y) || (now - 40);
    (CF.daeun || []).forEach(function (d) {
      (d.rels || []).forEach(function (r) {
        if ((r.a !== '대운' && r.b !== '대운')) return;
        var other = r.a === '대운' ? r.b : r.a;
        if (other !== '일') return;
        if (r.type !== '육합' && r.type !== '합' && r.type !== '충') return;
        var item = { year: d.fromYear, ko: d.ko, why: r.type === '충' ? '배우자 자리와 충' : '배우자 자리와 합', age: d.fromAge };
        if (d.toYear < now) out.past.push(item); else if (d.fromYear > now) out.future.push(item);
      });
    });
    (CF.seun || []).forEach(function (s) {
      var hit = (s.rels || []).some(function (r) { return (r.a === '세운' || r.b === '세운') && (r.a === '일' || r.b === '일') && (r.type === '육합' || r.type === '합' || r.type === '충'); });
      if (hit && s.year >= now) out.future.push({ year: s.year, ko: s.ko, why: '배우자 자리와 합충', age: s.year - birth + 1 });
    });
    out.past = out.past.filter(function (x) { return x.age >= 22; }).slice(-2);
    out.future = out.future.slice(0, 2);
    return out;
  }

  /* ---------- ⑫ 자식 ---------- */
  function domainChild(CF) {
    var h = pillar(CF, '시');
    if (!h || h.branch === null || h.branch === undefined) {
      return {
        id: 'child', no: 12, title: '자식 · 자녀 인연', emoji: '👶', headline: '태어난 시간을 몰라 비워 둡니다',
        verdict: '', story: ['태어난 시간을 넣으면 자녀의 기질과 인연의 거리까지 정확히 짚어 드립니다.'], ev: [], when: '', do: []
      };
    }
    var gwan = gCount(CF, '관성');
    var god = h.bGod;
    var isSon = CF.gender === '남';
    var childStar = isSon ? '관성' : '식상';
    var p1 = '자녀 자리(시주)는 ' + h.bKo + '이고, 중심은 ' + GODPOS_TEXT[god] + '입니다. ' + childTrait(god, h);
    var csVis = gCount(CF, childStar), csAll = gCountAll(CF, childStar);
    var p2 = '이 사주에서 자녀의 별(' + (isSon ? '관성' : '식상') + ')은 겉으로 ' + csVis + '개, 지장간까지 세면 ' + csAll + '자리입니다. ' +
      (csVis === 0 && csAll > 0 ? '겉으로 드러나지 않고 속에만 있으니, 자녀 인연이 늦거나 표현이 서툴러 서운함이 쌓이기 쉽습니다. 대신 한번 이어지면 깊게 갑니다.' :
        csVis === 0 ? '자녀의 별이 거의 없어, 인연이 늦거나 거리를 두고 지내게 됩니다.' : '자녀와의 인연이 분명합니다.');
    var relS = (CF.rels || []).filter(function (r) { return r.a === '시' || r.b === '시'; });
    var p3 = relS.length ? '자녀 자리는 ' + relS.map(function (r) { return r.text + '(' + r.where + ')'; }).join(', ') + '과 얽혀 있습니다. ' +
      (relS.some(function (r) { return r.type === '충'; }) ? '충이 있어 자녀가 자라며 거리가 벌어집니다. 함께 사는 것보다 각자의 생활을 존중하는 편이 관계가 오래갑니다.' :
        '합이 있어 자녀와 붙어 지내는 힘이 강합니다. 손주까지 곁에 두고 지내게 됩니다.') : '';
    var p4 = '자녀의 기세는 ' + h.stage + ' — ' + STAGE_PLAIN[h.stage] + '입니다. ' + stageChild(h.stage);
    var p5 = (sinsalAt(CF, '도화', '시') ? '자녀 자리에 도화가 있어 자녀가 사람을 끄는 재주를 타고납니다. 방송·예술·서비스 쪽에서 빛납니다. ' : '') +
      (sinsalAt(CF, '역마', '시') ? '자녀 자리에 역마가 있어 자녀가 외지에서 자리 잡거나 해외와 인연이 있습니다.' : '');
    return {
      id: 'child', no: 12, title: '자식 · 자녀 인연', emoji: '👶',
      headline: h.bKo + ' 자리 · ' + GODPOS_TEXT[god] + ' / 자녀의 별 ' + gCount(CF, childStar) + '개',
      verdict: csVis === 0 ? '자녀와의 인연이 늦되, 늦을수록 깊어지는 사주' : '자녀가 내 이름을 이어 주는 사주',
      story: [p1, p2, p3, p4, p5].filter(Boolean),
      ev: [
        { k: '자녀 자리', v: h.bKo + ' · ' + GODPOS_TEXT[god] },
        { k: '기세', v: h.stage },
        { k: '자녀의 별', v: (isSon ? '관성' : '식상') + ' 겉 ' + csVis + ' · 지장간 포함 ' + csAll }
      ],
      when: '',
      do: ['자녀에게 재주를 물려주는 쪽으로 관계를 만드세요. 말보다 기술·일을 가르치면 붙습니다.',
        relS.some(function (r) { return r.type === '충'; }) ? '자녀와 거리를 두는 것이 서운함이 아니라 배려입니다.' : '가족 모임을 정기적으로 잡으면 관계가 단단해집니다.']
    };
  }
  function childTrait(god, p) {
    var g = C.GROUP[god];
    if (g === '관성') return '자녀는 반듯하고 책임감이 강하게 자랍니다. 부모 말을 따르지만 속으로 자기 기준이 분명합니다.';
    if (g === '식상') return '자녀는 재주가 많고 표현이 분명합니다. 시키는 일보다 하고 싶은 일에서 성과가 납니다.';
    if (g === '재성') return '자녀는 현실 감각이 좋고 돈을 다루는 일에 재능이 있습니다.';
    if (g === '인성') return '자녀는 배움에 강하고 혼자 생각하는 시간이 많은 아이입니다.';
    return '자녀는 사람을 좋아하고 자기 주관이 강합니다. 친구와 어울려 판을 만드는 일에 재능이 있습니다.';
  }
  function stageChild(st) {
    var m = {
      장생: '자녀가 새 일을 시작할 때마다 집안에 기운이 붙습니다.', 관대: '자녀가 자기 자리를 잡으면 집안이 안정됩니다.',
      건록: '자녀가 자기 힘으로 서는 사람입니다.', 제왕: '자녀의 기세가 세서 부모보다 앞서 나갑니다.',
      쇠: '자녀가 부모의 기운을 이어받아 안정됩니다.', 태: '자녀가 부모의 보호를 오래 받습니다.',
      묘: '자녀가 속을 잘 드러내지 않아 서운할 수 있습니다.', 절: '자녀와의 인연이 늦거나 한 번 끊겼다 이어집니다.'
    };
    return m[st] || '';
  }

  /* ---------- ⑬ 부모 ---------- */
  function domainParent(CF) {
    var y = pillar(CF, '년'), m = pillar(CF, '월');
    var in_ = gCount(CF, '인성'), jae = gCount(CF, '재성');
    var p1 = '부모 자리는 태어난 해(' + (y ? y.bKo : '—') + ')와 태어난 달(' + (m ? m.bKo : '—') + ') 두 자리로 봅니다. ' +
      '집안의 결은 ' + (y ? homeTone(y.bGod) : '—') + '이고, 부모 세대의 결은 ' + (m ? homeTone(m.bGod) : '—') + '입니다.';
    var inPos = [];
    ['년', '월', '일', '시'].forEach(function (k) {
      var p = pillar(CF, k); if (!p) return;
      if (p.sGod && C.GROUP[p.sGod] === '인성') inPos.push(k + '간');
      if (p.bGod && C.GROUP[p.bGod] === '인성') inPos.push(k + '지');
    });
    var p2 = '어머니의 별(인성)은 ' + in_ + '개' + (in_ === 0 ? '로 겉으로 없습니다. 어머니와 정서적으로 거리가 있거나, 일찍부터 스스로 서야 했던 환경입니다. 대신 지장간에 인성이 있으면 늦게 그 정을 확인하게 됩니다.' : in_ >= 2 ? '입니다. 어머니의 영향이 오래 남고, 배움·집·문서로 보호받는 힘이 있습니다.' : '입니다. 그 하나가 ' + (inPos.join('·') || '지장간') + '에 앉아, 어머니와의 인연은 한 갈래로 분명합니다. 다만 그 힘이 하나뿐이라 곁에 기대기보다 스스로 서는 힘으로 바뀌었고, 결정적인 순간에만 어머니의 도움이 들어옵니다.');
    var jaePos = [];
    ['년', '월', '일', '시'].forEach(function (k) {
      var p = pillar(CF, k); if (!p) return;
      if (p.sGod && C.GROUP[p.sGod] === '재성') jaePos.push(k + '간');
      if (p.bGod && C.GROUP[p.bGod] === '재성') jaePos.push(k + '지');
    });
    var jaeD = (CF.daeun || []).filter(function (d) { return d.toAge >= 18 && d.fromAge <= 62 && (C.GROUP[d.sGod] === '재성' || C.GROUP[d.bGod] === '재성'); });
    var p3 = '아버지의 별(재성)은 ' + jae + '개' + (jae === 0 ? '로 겉으로 없습니다. 아버지와의 인연이 멀거나, 아버지가 집을 오래 비우는 환경이었습니다. 그 빈자리는 돈을 직접 벌어야 한다는 기준으로 남았습니다.' :
      jae === 1 ? '로, ' + (jaePos.join('·') || '지장간') + ' 한 자리에만 앉아 있습니다. 아버지의 기운이 한 갈래로 모여 있다는 뜻이라, 인연은 넓게 퍼지기보다 한두 번의 결정적인 장면으로 남습니다. 그 별은 집안의 살림과 초년의 형편을 통해 ‘내 손으로 벌어야 한다’는 기준으로 들어왔습니다.' :
        '로 ' + jaePos.join('·') + '에 퍼져 있습니다. 아버지의 영향이 집안·직장·내 자리까지 넓게 닿아, 일과 돈을 다루는 방식을 아버지에게서 배운 쪽입니다.') +
      (jaeD.length ? ' 아버지와의 인연이 재물·일로 얽히는 구간은 ' + jaeD.map(span).join(', ') + '입니다. 이 시기에 아버지의 일이나 집안 재산 문제가 내 결정에 직접 들어옵니다.' : '');
    var relP = (CF.rels || []).filter(function (r) { return r.a === '년' || r.b === '년' || r.a === '월' || r.b === '월'; });
    var p4 = relP.length ? '부모 자리는 ' + relP.map(function (r) { return r.text + '(' + r.where + ')'; }).join(', ') + '과 얽혀 있습니다. ' +
      (relP.some(function (r) { return r.type === '충'; }) ? '충이 있어 부모와의 거리, 혹은 부모의 형편 변화가 일찍 찾아옵니다. 그 시기를 지나면 오히려 관계가 편해집니다.' :
        relP.some(function (r) { return r.type === '육합'; }) ? '합이 있어 부모와 붙어 지내는 힘이 강합니다. 부모의 영향이 성인이 되어서도 크게 남습니다.' :
          '서로 부딪히지 않아 부모와 적당한 거리를 유지합니다.') : '';
    var inD = (CF.daeun || []).filter(function (d) { return d.toAge >= 18 && (C.GROUP[d.sGod] === '인성' || C.GROUP[d.bGod] === '인성'); });
    var p5 = inD.length ? '부모의 기운이 실제로 나에게 힘으로 들어오는 구간은 ' + inD.map(span).join(', ') + '입니다. 이 시기에 배움·집·문서의 도움을 받았을 것입니다.' : '';
    var careD = (CF.daeun || []).filter(function (d) { return (C.GROUP[d.sGod] === '재성' || C.GROUP[d.bGod] === '재성') && d.fromAge >= 30 && d.fromAge <= 62; });
    var p6 = careD.length ? '반대로 ' + careD.map(function (d) { return spanS(d); }).join(', ') + '에는 내가 부모를 챙기는 쪽으로 역할이 뒤바뀝니다. 그때를 대비해 부모의 의료·재산 문제를 미리 정리해 두는 것이 좋습니다.' : '';
    return {
      id: 'parent', no: 13, title: '부모 · 집안 인연', emoji: '🍂',
      headline: '어머니의 별 ' + in_ + '개 · 아버지의 별 ' + jae + '개',
      verdict: in_ === 0 ? '부모에게 기대기보다 일찍 스스로 선 사주' : '부모의 보호와 가르침이 오래 남는 사주',
      story: [p1, p2, p3, p4, p5, p6].filter(Boolean),
      ev: [
        { k: '년주(집안·초년)', v: y ? y.sKo + y.bKo + ' · ' + GODPOS_TEXT[y.bGod] : '—' },
        { k: '월주(부모·직장)', v: m ? m.sKo + m.bKo + ' · ' + GODPOS_TEXT[m.bGod] : '—' },
        { k: '어머니의 별', v: in_ + '개' }, { k: '아버지의 별', v: jae + '개' }
      ],
      when: careD.length ? careD[0].fromYear + '년 이후' : '',
      do: ['부모 관련 재산·의료 결정은 형제와 문서로 정리하세요.',
        careD.length ? careD[0].fromYear + '년 전후로 부모의 건강과 거처를 함께 점검하세요.' : '부모와의 시간을 정해 두세요.']
    };
  }

  /* ---------- ⑭ 건강·수명 ---------- */
  function domainHealth(CF) {
    var D = CF.D, S = CF.S, Y = CF.Y, JK = CF.JK;
    var cnt = D.elCount;
    var organs = { 목: '간·담·눈', 화: '심장·혈관·혈압', 토: '위·비장·소화기', 금: '폐·대장·피부', 수: '신장·방광·허리' };
    var over = [], lack = [];
    [0, 1, 2, 3, 4].forEach(function (e) { if (cnt[e] >= 3) over.push(EL[e]); if (cnt[e] === 0) lack.push(EL[e]); });
    var p1 = '이 사주에서 넘치는 기운은 ' + (over.length ? over.join('·') : '없음') + ', 비어 있는 기운은 ' + (lack.length ? lack.join('·') : '없음') + '입니다. ' +
      (over.length ? j(over.map(function (e) { return organs[e]; }).join(' / '), '은', '는') + ' 과열되기 쉽고, ' : '') +
      (lack.length ? j(lack.map(function (e) { return organs[e]; }).join(' / '), '은', '는') + ' 약해집니다. ' : '');
    var p2 = '태어난 달이 ' + JK.name + '이라 몸의 바탕은 ' + (JK.need === 4 ? '열이 많고 건조한 쪽입니다. 물을 자주 마시고, 뜨거운 곳·과한 술·자극을 줄여야 합니다. 혈압과 혈관이 평생의 숙제입니다.' : JK.need === 1 ? '차고 습한 쪽입니다. 몸을 따뜻하게 하고, 찬 음식과 냉방을 줄여야 합니다. 소화기와 관절이 약해집니다.' : '무난하지만 계절 변화에 민감합니다.');
    var p3 = '배우자·내 몸 자리(일지)의 기세는 ' + (pillar(CF, '일') ? pillar(CF, '일').stage : '—') + ' — ' + STAGE_PLAIN[(pillar(CF, '일') || {}).stage] + '입니다. ' +
      (['태', '양', '목욕', '병', '사', '절', '묘'].indexOf((pillar(CF, '일') || {}).stage) >= 0 ? '체력이 골고루 나오는 편이 아니라 몰아서 쓰고 몰아서 앓는 형태입니다. 정해진 시간에 자고 먹는 것이 가장 큰 보약입니다.' : '기본 체력은 좋은 편입니다. 다만 과신하면 크게 앓습니다.');
    var clash = (CF.daeun || []).filter(function (d) { return d.toAge >= 25 && (touchD(d, '일').some(function (r) { return r.type === '충' || r.type === '형'; }) || (d.role === '기신' && (C.GROUP[d.sGod] === '관성' || C.GROUP[d.bGod] === '관성'))); });
    var p4 = clash.length ? '몸이 실제로 신호를 보내는 구간은 ' + clash.map(span).join(', ') + '입니다. 이 구간에는 검진을 미루지 말고, 특히 ' + j((lack.length ? organs[lack[0]] : '혈압·소화기'), '을', '를') + ' 먼저 보세요.' : '';
    var p5 = '수명은 여덟 글자만으로 단정하지 않습니다. 다만 이 사주는 ' + (S.level === '신강' || S.level === '중화신강' ? '기본 기운이 두터워 회복력이 좋습니다. 관리를 게을리해 생기는 병이 문제이지, 타고난 약함 때문은 아닙니다.' : '기운이 얇아 무리하면 오래 앓습니다. 60세 이후에는 일의 양을 줄이는 것이 곧 수명 관리입니다.');
    return {
      id: 'health', no: 14, title: '건강 · 체력 · 수명', emoji: '🩺',
      headline: '넘침 ' + (over.join('·') || '없음') + ' / 비어 있음 ' + (lack.join('·') || '없음'),
      verdict: JK.need === 4 ? '열을 식히는 것이 평생의 건강 과제' : JK.need === 1 ? '몸을 따뜻하게 지키는 것이 평생의 과제' : '생활 리듬이 곧 약',
      story: [p1, p2, p3, p4, p5],
      ev: [
        { k: '넘치는 기운', v: over.length ? over.map(function (e) { return e + '(' + organs[e] + ')'; }).join(', ') : '없음' },
        { k: '비어 있는 기운', v: lack.length ? lack.map(function (e) { return e + '(' + organs[e] + ')'; }).join(', ') : '없음' },
        { k: '조후', v: JK.name + ' · ' + JK.temp }
      ],
      when: clash.length ? clash.slice(0, 2).map(span).join(' · ') : '',
      do: [JK.need === 4 ? '물을 하루 1.5리터 이상, 술과 자극은 줄이세요.' : '찬 음식과 냉방을 줄이고 몸을 따뜻하게 하세요.',
        (lack.length ? organs[lack[0]] : '혈압') + ' 검진을 1년에 한 번 받으세요.',
        clash.length ? clash[0].fromYear + '~' + clash[0].toYear + '년에는 무리한 일정을 줄이세요.' : '수면 시간을 일정하게 유지하세요.']
    };
  }

  /* ---------- ⑮ 행동 처방 ---------- */
  function domainFinal(CF) {
    var Y = CF.Y, G = CF.G;
    var best = (CF.daeun || []).filter(function (d) { return d.toAge >= 25 && d.fromAge <= 75 && (d.role === '용신' || d.role === '희신'); });
    var worst = (CF.daeun || []).filter(function (d) { return d.toAge >= 25 && (d.role === '기신' || d.role === '구신'); });
    var p1 = '이 사주의 결론은 한 문장으로 정리됩니다. ' + finalLine(CF);
    var curD = CF.cur;
    var p2 = curD ? '지금(' + span(curD) + ' ' + curD.ko + ')이 ' + dLabel(curD) + ' 구간입니다. ' +
      (curD.fromAge <= ageNow(CF) && curD.toAge >= ageNow(CF) ? '이 10년이 남은 인생의 크기를 정하는 마지막 판입니다. 여기서 벌인 일과 정리한 것이 그대로 노후로 이어집니다.' : '') : '';
    var p3 = worst.length ? '반대로 ' + worst.map(function (d) { return span(d) + '(' + dLabel(d) + ')'; }).join(', ') + ' 구간에는 새로 벌이지 말고, 지키고 정리하는 데 힘을 쓰세요. 이 구간의 확장은 대부분 회수되지 않습니다.' : '';
    var p4 = '평생 지킬 세 가지: ' + j(EL[Y.yong], '을', '를') + ' 몸과 생활 가까이에 두기, 결정을 하루 묵히기, 사람과 돈의 경계를 문서로 남기기.';
    return {
      id: 'final', no: 15, title: '행동 처방 — 무엇을 하고 무엇을 피할까', emoji: '🧭',
      headline: finalLine(CF),
      verdict: finalLine(CF),
      story: [p1, p2, p3, p4].filter(Boolean),
      ev: [
        { k: '결론', v: finalLine(CF) },
        { k: '좋은 구간', v: best.slice(0, 3).map(span).join(' / ') || '—' },
        { k: '조심할 구간', v: worst.map(span).join(' / ') || '—' }
      ],
      when: best.length ? best.slice(0, 2).map(function (d) { return span(d); }).join(' · ') : '',
      do: [
        curD ? '지금 ' + spanS(curD) + '에는 ' + (C.GROUP[curD.sGod] === '관성' ? '이름을 걸 일 하나를 정해 끝내세요' : '현금흐름과 자산 구조를 정리하세요') + '.' : '한 우물을 정해 끝내세요.',
        (worst.length ? worst.map(span).join(', ') : '눌리는 구간') + '에는 확장을 멈추세요.',
        j(EL[Y.yong], '을', '를') + ' 일상에 넣으세요(' + EL_COLOR[Y.yong] + ', ' + EL_DIR[Y.yong] + ', ' + EL_FOOD[Y.yong] + ').'
      ]
    };
  }
  function finalLine(CF) {
    var D = CF.D, Y = CF.Y, G = CF.G;
    if (CF.S.level === '신강' || CF.S.level === '중화신강') {
      if (D.godGroup['식상'] >= 2 && D.godGroup['재성'] >= 1) return '내 재주를 직접 팔아 돈을 만드는 사람 — 조직보다 내 간판이 맞습니다';
      if (D.godGroup['관성'] >= 2) return '책임을 맡을 때 커지는 사람 — 이름을 걸고 끝까지 해내는 힘이 재산입니다';
      return '내 힘으로 서는 사람 — 사람을 가리고 몫을 문서로 남기면 오래 갑니다';
    }
    return '사람과 배움을 내 편으로 만들 때 커지는 사람 — 혼자 벌이면 오래 못 갑니다';
  }

  global.MGM_DOMAINS = {
    now: domainNow, work: domainWork, money: domainMoney, study: domainStudy,
    love: domainLove, child: domainChild, parent: domainParent, health: domainHealth, final: domainFinal,
    finalLine: finalLine
  };

  global.MGM_TOPICS = { buildTopics: buildTopics };

  /* =====================================================================
     지식 카드 매칭 (assets/saju_knowledge_cards.json → assets/saju_kb.js)
     ===================================================================== */
  function elAt(CF, name) { return { 목: 0, 화: 1, 토: 2, 금: 3, 수: 4 }[name]; }
  function atomOk(key, val, CF) {
    var D = CF.D, Y = CF.Y;
    var posIndex = { 년: 0, 월: 1, 일: 2, 시: 3 };
    function posGodAt(pos) {
      var idx = pos.length > 1 ? posIndex[pos[0]] : posIndex[pos];
      var p = D.pillars[idx];
      if (!p) return null;
      return pos.length > 1 ? p.bGod : p.sGod;
    }
    switch (key) {
      case 'dayEl': return [].concat(val).indexOf(EL[D.dEl]) >= 0;
      case 'dayStem': return [].concat(val).indexOf(STEM[D.dS]) >= 0;
      case 'monthBranch': return [].concat(val).indexOf(D.month.bKo) >= 0;
      case 'season': return [].concat(val).indexOf(D.season) >= 0;
      case 'strength': return [].concat(val).indexOf(CF.S.level) >= 0;
      case 'yongEl': return [].concat(val).indexOf(EL[Y.yong]) >= 0;
      case 'giEl': return [].concat(val).indexOf(EL[Y.gi]) >= 0;
      case 'gyeok': return [].concat(val).indexOf(CF.G.name) >= 0;
      case 'hourKnown': return !!(D.pillars[3] && D.pillars[3].branch !== null);
      case 'gender': return [].concat(val).indexOf(CF.gender) >= 0;
      case 'stageDay': return [].concat(val).indexOf((D.pillars[2] || {}).stage) >= 0;
      case 'joohu': return [].concat(val).indexOf(CF.JK.name) >= 0;
      case 'missingEl':
        return [].concat(val).every(function (e) { return D.elCount[elAt(CF, e)] === 0; });
      case 'groupAtLeast':
        return Object.keys(val).every(function (g) { return (D.godGroup[g] || 0) >= val[g]; });
      case 'groupAbsent':
        return [].concat(val).every(function (g) { return (D.godGroup[g] || 0) === 0; });
      case 'godPresent':
        return [].concat(val).every(function (g) { return ((D.godPos[g] || []).length > 0); });
      case 'godAbsent':
        return [].concat(val).every(function (g) { return ((D.godPos[g] || []).length === 0); });
      case 'atGod':
        return Object.keys(val).every(function (pos) {
          var g = posGodAt(pos);
          return g && [].concat(val[pos]).indexOf(g) >= 0;
        });
      case 'sinsal':
        return [].concat(val).every(function (n) { return (CF.sinsal || []).some(function (s) { return s.name === n && s.at.length; }); });
      case 'sinsalAt':
        return Object.keys(val).every(function (n) {
          var s = (CF.sinsal || []).filter(function (x) { return x.name === n; })[0];
          return s && [].concat(val[n]).some(function (p) { return s.at.indexOf(p) >= 0; });
        });
      case 'rel':
        return [].concat(val).every(function (t) { return (CF.rels || []).some(function (r) { return r.type === t; }); });
      case 'relAbsent':
        return [].concat(val).every(function (t) { return !(CF.rels || []).some(function (r) { return r.type === t; }); });
      case 'relAt':
        return Object.keys(val).every(function (t) {
          return [].concat(val[t]).some(function (p) {
            return (CF.rels || []).some(function (r) { return r.type === t && (r.a === p || r.b === p); });
          });
        });
      case 'elCount':
        return Object.keys(val).every(function (e) {
          var want = String(val[e]), n = D.elCount[elAt(CF, e)] || 0;
          var m = want.match(/^(>=|<=|==)?(\d+)$/);
          if (!m) return false;
          var op = m[1] || '==', v = Number(m[2]);
          return op === '>=' ? n >= v : op === '<=' ? n <= v : n === v;
        });
      case 'ageAtLeast':
        return ageNow(CF) >= val;
      case 'ageAtMost':
        return ageNow(CF) <= val;
      case 'currentDaeunGod':
        return CF.cur && ([].concat(val).indexOf(CF.cur.sGod) >= 0);
      default:
        return false;
    }
  }
  function cardOk(card, CF) {
    var m = card.match || {};
    if (m.all && !m.all.every(function (a) {
      return Object.keys(a).every(function (k) { return atomOk(k, a[k], CF); });
    })) return false;
    if (m.any && m.any.length && !m.any.some(function (a) {
      return Object.keys(a).every(function (k) { return atomOk(k, a[k], CF); });
    })) return false;
    return true;
  }
  /* ---------------- 문장·문단 중복 제거 (2026-12-10) ---------------- */
  function normKey(s) { return String(s || '').replace(/[^가-힣a-zA-Z0-9]/g, ''); }
  function bigramMap(s) {
    var t = normKey(s), m = {}, i, g;
    for (i = 0; i < t.length - 1; i++) { g = t.substr(i, 2); m[g] = (m[g] || 0) + 1; }
    return { m: m, n: Math.max(0, t.length - 1) };
  }
  function dice(a, b) {
    if (!a || !b) return 0;
    var ka = normKey(a), kb = normKey(b);
    if (!ka || !kb) return 0;
    if (ka === kb) return 1;
    var A = bigramMap(ka), B = bigramMap(kb), common = 0, k;
    if (!A.n || !B.n) return 0;
    for (k in A.m) { if (B.m[k]) common += Math.min(A.m[k], B.m[k]); }
    return (2 * common) / (A.n + B.n);
  }
  function splitSent(p) {
    return String(p || '').split(/(?<=[.!?])\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
  }
  /* 같은 항목 안에서 거의 같은 문장·문단을 하나만 남긴다 */
  function dedupeStory(story) {
    var paras = []   /* { p: 문단, heads: [], sents: [] } */;
    (story || []).forEach(function (p) {
      if (!p || !String(p).trim()) return;
      var sents = splitSent(p);
      var head = sents[0] || String(p);
      for (var i = 0; i < paras.length; i++) {
        if (dice(p, paras[i].p) >= 0.62 || dice(head, paras[i].head) >= 0.72) return;
      }
      paras.push({ p: String(p), head: head, sents: sents });
    });
    var seen = [], out = [];
    paras.forEach(function (o) {
      var keep = [];
      o.sents.forEach(function (s) {
        var dup = false;
        for (var i = 0; i < seen.length; i++) { if (dice(s, seen[i]) >= 0.68) { dup = true; break; } }
        if (!dup) { seen.push(s); keep.push(s); }
      });
      if (keep.length) out.push(keep.join(' '));
    });
    return out;
  }

  function enrich(CF, T, kb) {
    if (!kb || !kb.cards) return T;
    var byId = {};
    T.forEach(function (t) { byId[t.id] = t; });
    var used = {};
    /* weight가 높은 카드부터 배치해, 한 항목에 담기는 문단이 더 정확한 규칙으로 채워지게 한다 (2026-12-11) */
    kb.cards.slice().sort(function (a, b) { return (b.weight || 0) - (a.weight || 0); }).forEach(function (card) {
      if (!cardOk(card, CF)) return;
      var t = byId[card.domain];
      if (!t) return;
      (card.story || []).forEach(function (p) {
        if (!p || used[p]) return;
        if ((t.story || []).indexOf(p) >= 0) return;
        if (t.story.length >= 9) return;
        t.story.push(p);
        used[p] = 1;
      });
      (card.basis || []).forEach(function (b) {
        if (b && !(t.ev || []).some(function (e) { return e.v === b; })) {
          t.ev.push({ k: card.evLabel || '강의 규칙', v: b });
        }
      });
      if (card.verdict && !t.verdict) t.verdict = card.verdict;
    });
    return T;
  }

  /* 짧은 통변용 — 강의 카드에서 한 문장만 포인트로 보탠다 */
  function enrichShort(CF, T, kb) {
    if (!kb || !kb.cards) return T;
    var byId = {};
    T.forEach(function (t) { byId[t.id] = t; });
    /* weight가 높은 카드부터 배치해, 한 항목에 담기는 문단이 더 정확한 규칙으로 채워지게 한다 (2026-12-11) */
    kb.cards.slice().sort(function (a, b) { return (b.weight || 0) - (a.weight || 0); }).forEach(function (card) {
      if (!cardOk(card, CF)) return;
      var t = byId[card.domain];
      if (!t) return;
      if ((t.points || []).length >= 2) return;
      if (!card.verdict) return;
      var first = card.verdict;
      if (/육합|합충|합으로|합이 |충|형|파|해|격국|운성|조후|조열|신살|도화|역마|문창|장성|건록|양인|공망|식상|비겁|재성|관성|인성|천간|지지|지장간|대운|세운|기세|胎/.test(first)) return;
      var leadFirst = splitSent(t.lead || '')[0] || '';
      var dup = (t.points || []).some(function (p) { return dice(p, first) >= 0.42 || dice(leadFirst, first) >= 0.34; });
      if (dup) return;
      t.points.push(first);
      if (t.story) t.story.push(first);
    });
    return T;
  }

  /* =====================================================================
     엔트리: MGMBuild(a) — index.html 의 analyse() 결과를 받아 15분야를 만든다
     ===================================================================== */
  function MGMBuild(a) {
    if (!a || !a.r) return null;
    var r = a.r;
    var meta = a.meta || {};
    var R = {
      dS: r.dS, yS: r.yS, mS: r.mS, mB: r.mB,
      stems: r.stems, branches: r.branches,
      solar: r.solar || { y: (new Date()).getFullYear() - 30, m: 1, d: 1 },
      gender: meta.gender || '남'
    };
    if (a.wg && a.wg.daeun && a.wg.daeun.list && a.wg.daeun.list.length) {
      var first = a.wg.daeun.list[0];
      if (first && typeof first.fromAge === 'number') R.startAge = first.fromAge;
    }
    var CF = C.analyze(R, { gender: R.gender, nowYear: (new Date()).getFullYear() });
    CF.meta = meta;
    var T;
    if (global.MGM_PLAIN) {
      /* 쉽고 짧은 직설 통변 (2026-12-10) */
      T = global.MGM_PLAIN.build(CF);
      if (global.SAJU_KB) enrichShort(CF, T, global.SAJU_KB);
    } else {
      T = buildTopics(CF, meta);
      if (global.SAJU_KB) enrich(CF, T, global.SAJU_KB);
    }
    /* 같은 항목 안의 중복 문장·문단을 걷어낸다 (2026-12-10) */
    T.forEach(function (t) {
      t.story = dedupeStory(t.story);
      if (t.do) t.do = t.do.filter(function (d, i, arr) { return d && arr.indexOf(d) === i; });
    });
    /* 지면에 맞게 다듬는다: 한 항목이 A4 한 쪽을 넘지 않도록 */
    T.forEach(function (t) {
      if (t.story && t.story.length > 6) t.story = t.story.slice(0, 6);
      if (t.ev && t.ev.length > 6) {
        var core = t.ev.filter(function (e) { return e.k !== '강의 규칙'; });
        var rule = t.ev.filter(function (e) { return e.k === '강의 규칙'; }).slice(0, 2);
        t.ev = core.slice(0, 4).concat(rule);
      }
      if (t.do && t.do.length > 3) t.do = t.do.slice(0, 3);
    });

    /* 리포트 호환: M.D.twelve / M.D.hidden */
    var twelve = {}, hidden = [];
    CF.D.pillars.forEach(function (p) {
      twelve[p.key] = p.stage;
      hidden.push({ key: p.key, items: p.hidden.map(function (h) { return { stem: h.stem, god: h.god, role: h.role }; }) });
    });
    var M = {
      topics: T, CF: CF,
      oneLine: (global.MGM_DOMAINS ? global.MGM_DOMAINS.finalLine(CF) : T[0].verdict),
      D: { twelve: twelve, hidden: hidden, pillars: CF.D.pillars, dS: CF.D.dS, grp: CF.D.godGroup }
    };
    return M;
  }

  global.MGMBuild = MGMBuild;
  global.MGM = { STEM_H: C.STEMH, BRANCH_H: C.BRH, STEM_KO: C.STEM, BRANCH_KO: C.BR };

})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

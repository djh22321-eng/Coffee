
/* =========================================================
   명운사주 — A4 사주풀이 분석 자료 (인쇄 · PDF)
   ---------------------------------------------------------
   · 정회원 전용. @media print 로 A4 23쪽 조판.
   · 한지(아이보리) · 앤틱 골드 · 딥브라운 서식
   · 12지신 태극 로고 · 임동호 대표 프로필/소개
   · 의뢰인 생년월일시 · 진태양시 보정 · 원국 8자 · 오행 균형
   · 용신/조후 · 대운 흐름 · 2026 병오년 세운 · 6대 영역 종합 풀이
   ========================================================= */
const A4_EL_CLS = ['wood', 'fire', 'earth', 'metal', 'water'];
const A4_TOTAL_PAGES = 23;
const A4_MAIL = 'llanodiscovery@naver.com';

function a4Pad(n){ return String(n == null ? 0 : n).padStart(2, '0'); }
function a4First(s){
  const t = String(s == null ? '' : s).trim();
  const m = t.split(/\.\s|\.(?=\s|$)/)[0];
  if (!m) return '';
  return /[.!?]$/.test(m) ? m : m + '.';
}
let A4_SAMPLE_CTX = null;
function a4Context(){
  if (state && state.a4sample && A4_SAMPLE_CTX) return A4_SAMPLE_CTX;
  if (!state || !state.last) return null;
  const a = state.analysis || analyse(state.last.result, state.last.meta);
  return { a: a, r: a.r, meta: a.meta, lunar: state.last.lunarInfo, input: state.last.input };
}
function a4Today(){
  const d = new Date();
  return `${d.getFullYear()}. ${a4Pad(d.getMonth() + 1)}. ${a4Pad(d.getDate())}`;
}
function a4DocNo(meta){
  const d = new Date();
  const nm = String((meta && meta.name) || 'SAJU');
  let h = 0;
  for (let i = 0; i < nm.length; i++) h = (h * 31 + nm.charCodeAt(i)) % 9000 + 1000;
  return `MS-${d.getFullYear()}${a4Pad(d.getMonth() + 1)}${a4Pad(d.getDate())}-${h}`;
}
function a4Foot(n){
  return `<div class="rp-foot">
    <span><b>명운사주</b> · 사주풀이 분석 자료 · 상담·문의 <b>${A4_MAIL}</b></span>
    <span>${n} / ${A4_TOTAL_PAGES}</span>
  </div>`;
}
function a4Head(docno, issued){
  return `<div class="rp-head">
    <div class="rp-brand">
      <img src="assets/logo_mark.png" alt="명운사주 로고" />
      <div>
        <b>명운사주</b>
        <span>Myeongun Saju · Four Pillars Analysis</span>
      </div>
    </div>
    <div class="rp-docno">
      문서번호 <b>${docno}</b><br />
      발행일 ${issued}<br />
      입춘·24절기 절입 시각 기준 정밀 만세력
    </div>
  </div>`;
}
function a4Run(){
  const nm = (state.last && state.last.meta && state.last.meta.name) || '고객';
  const il = (state.analysis && state.analysis.ilju) || null;
  return `<div class="rp-run"><span><b>명운사주</b> · 사주풀이 분석 자료</span><span>${nm}님${il ? ' · ' + il.name + '(' + il.hanja + ') 일주' : ''}</span></div>`;
}
function a4Page(n, inner){
  return `<section class="a4-page" data-page="${n}"><div class="rp-body">${n > 1 ? a4Run() : ''}${inner}</div>${a4Foot(n)}</section>`;
}
function a4Chips(arr){
  return `<div class="rp-chips">${arr.map(c => `<span class="rp-chip${c.hot ? ' hot' : ''}">${c.label ? `<span>${c.label}</span>` : ''}${c.text}</span>`).join('')}</div>`;
}
function a4Verdict(label, text){
  return `<div class="rp-verdict"><span class="vk">${label}</span><p>${text}</p></div>`;
}
function a4Card(title, body, cls){
  return `<div class="rp-card${cls ? ' ' + cls : ''}">${title ? `<h4>${title}</h4>` : ''}${body}</div>`;
}
function a4H2(num, title){
  return `<div class="rp-h2"><span class="num">${num}</span>${title}</div>`;
}
/* 이 자료의 구성 */
function a4ContentsBox(){
  const items = [
    ['1쪽', '의뢰인 정보 · 사주 원국 8자 · 오행 분포 · 총운 결론'],
    ['2쪽', '6단계 핵심 해석 — 한눈에 보는 상담 요약 표 · 단계별 맞춤 해석'],
    ['3쪽', '성격·기질 — 타고난 나 · 계절 · 자리별 풀이'],
    ['4쪽', '살아온 궤적(초년·청년·최근 3년) · 지금 고민 정곡 진단'],
    ['5쪽', '한눈에 보는 17대 핵심 사주풀이 요약'],
    ['6쪽', '17대 심층 ①~④ — 강점·약점 · 부모복 · 결혼운 · 부부운'],
    ['7쪽', '17대 심층 ⑤~⑧ — 이혼운 · 자식운 · 사업운 · 직장·직종'],
    ['8쪽', '17대 심층 ⑨~⑫ — 시험·자격 · 건강 · 색상 · 이사·입지'],
    ['9쪽', '17대 심층 ⑬~⑰ — 역마·해외 · 띠 · 시기 · 대운 · 세운'],
    ['10쪽', '인생의 큰 틀 · 서로 맞물리고 부딪히는 자리 · 타고난 별'],
    ['11쪽', '재물·사업 — 돈의 그릇과 통로, 새는 곳'],
    ['12쪽', '직업·사업 — 일에 쓰는 기운과 유망 분야'],
    ['13쪽', '애정·가정 — 배우자 자리 · 궁합 · 인연 흐름'],
    ['14쪽', '건강과 개운 처방 — 색·방위·음식·하루 루틴'],
    ['15쪽', '지금 필요한 기운 처방과 10년 흐름표'],
    ['16쪽', `2026년의 기운 — 돈·일·시기와 월별 흐름`],
    ['23쪽', '종합 정리 · 대표 소개 · 상담 안내']
  ];
  return `<div class="rp-contents">
    <div class="ct-h">이 자료의 구성 <span>전 ${A4_TOTAL_PAGES}쪽</span></div>
    <ol>${items.map(([n, t]) => `<li><b>${n}</b><span>${t}</span></li>`).join('')}</ol>
  </div>`;
}
/* 2026 월별 흐름 */
function a4MonthRows(a){
  const r = a.r;
  const rows = [];
  for (let m = 1; m <= 12; m++){
    const c = computeSaju({ y: a.cur.sajuYear, m: m, d: 15, h: 12, mi: 0, hourUnknown: true, lateZi: false });
    const gs = tenGod(r.dS, c.mS), gb = tenGod(r.dS, BRANCH_MAIN[c.mB]);
    rows.push({ m: m, han: STEM_H[c.mS] + BRANCH_H[c.mB], ko: STEM_KO[c.mS] + BRANCH_KO[c.mB], gs: gs, gb: gb });
  }
  return rows;
}
function a4MonthLine(g){
  if (['편재', '정재'].indexOf(g) >= 0) return '재물·거래·정산이 움직입니다. 수금·계약을 마무리하세요.';
  if (['편관', '정관'].indexOf(g) >= 0) return '책임·계약·시험 이슈. 순서를 정해 하나씩 끝내세요.';
  if (['식신', '상관'].indexOf(g) >= 0) return '표현·시작의 달. 미뤄 둔 연락·제안을 꺼내세요.';
  if (['편인', '정인'].indexOf(g) >= 0) return '배움·문서·정리의 달. 나를 채우는 일에 쓰세요.';
  return '사람·경쟁의 달. 내 몫을 문서로 분명히 하세요.';
}

/* ---------- 원국 8자 표 ---------- */
function a4PillarTable(a){
  const r = a.r;
  const cols = [{ label: '시주', i: 3 }, { label: '일주', i: 2 }, { label: '월주', i: 1 }, { label: '년주', i: 0 }];
  const empty = c => (r.stems[c.i] === null && r.branches[c.i] === null);
  const stemCell = c => {
    const s = r.stems[c.i];
    if (s === null || s === undefined) return '<span class="rp-sub">시간 미상</span>';
    return `<span class="rp-glyph rp-el-${A4_EL_CLS[STEM_EL[s]]}">${STEM_H[s]}</span><span class="rp-sub">${EL_NAME[STEM_EL[s]]}</span>`;
  };
  const branchCell = c => {
    const b = r.branches[c.i];
    if (b === null || b === undefined) return '<span class="rp-sub">—</span>';
    return `<span class="rp-glyph rp-el-${A4_EL_CLS[BRANCH_EL[b]]}">${BRANCH_H[b]}</span><span class="rp-sub">${BRANCH_KO[b]} · ${EL_NAME[BRANCH_EL[b]]}</span>`;
  };
  const tenCell = c => {
    if (empty(c)) return '<span class="rp-sub">—</span>';
    const gs = c.i === 2 ? '일간' : r.gods[['year', 'month', 'day', 'hour'][c.i]].stem;
    const gb = r.gods[['year', 'month', 'day', 'hour'][c.i]].branch;
    return `<span class="rp-ten">${gs}</span><span class="rp-sub">지지 ${gb}</span>`;
  };
  const hidCell = c => {
    const b = r.branches[c.i];
    if (b === null || b === undefined) return '<span class="rp-sub">—</span>';
    return `<span class="rp-hidden">${BRANCH_HIDDEN[b].map(x => STEM_H[x]).join(' ')}</span>`;
  };
  const stageCell = c => {
    const k = ['년', '월', '일', '시'][c.i];
    const st = (a.wg && a.wg.stage) ? a.wg.stage[k] : twelveStage(r.dS, r.branches[c.i]);
    return st ? `<span class="rp-ten">${st}</span>` : '<span class="rp-sub">—</span>';
  };
  return `<table class="rp-pillars">
    <thead><tr><th></th>${cols.map(c => `<th>${c.label}</th>`).join('')}</tr></thead>
    <tbody>
      <tr><th>천간</th>${cols.map(c => `<td>${stemCell(c)}</td>`).join('')}</tr>
      <tr><th>지지</th>${cols.map(c => `<td>${branchCell(c)}</td>`).join('')}</tr>
      <tr><th>십신</th>${cols.map(c => `<td>${tenCell(c)}</td>`).join('')}</tr>
      <tr><th>지장간</th>${cols.map(c => `<td>${hidCell(c)}</td>`).join('')}</tr>
      <tr><th>12운성</th>${cols.map(c => `<td>${stageCell(c)}</td>`).join('')}</tr>
    </tbody>
  </table>`;
}

/* ---------- 오행 막대 ---------- */
function a4Oheng(r){
  const total = r.elements.reduce((x, y) => x + y, 0) || 1;
  return `<div class="rp-oh">${r.elements.map((n, i) => {
    const pct = Math.round(n / total * 100);
    return `<div class="rp-oh-row">
      <span class="rp-oh-name">${EL_NAME[i]}(${EL_HAN[i]})</span>
      <span class="rp-oh-track"><span class="rp-oh-fill" style="width:${Math.max(pct, n ? 4 : 0)}%;background:${EL_HEX[i]}"></span></span>
      <span class="rp-oh-val">${n}개 · ${pct}%</span>
    </div>`;
  }).join('')}</div>`;
}

/* ---------- 1쪽 : 표지 + 원국 ---------- */
function a4Page1(d, docno, issued){
  const a = d.a, r = d.r, meta = d.meta;
  const b = r.solar;
  const lunarTxt = d.lunar
    ? `${d.lunar.y}. ${a4Pad(d.lunar.m)}. ${a4Pad(d.lunar.d)}${d.lunar.isLeap ? ' (윤달)' : ''}`
    : '—';
  const clockTxt = meta.hourUnknown ? '태어난 시간 미상 (시주 제외)' : `${a4Pad(r.regionClock.h)}:${a4Pad(r.regionClock.mi)}`;
  const trueTxt = (r.regionApplied && !meta.hourUnknown)
    ? `${a4Pad(r.regionTrue.h)}:${a4Pad(r.regionTrue.mi)} (${r.regionApplied}분 보정${meta.regionLabel ? ' · ' + meta.regionLabel.split('(')[0].trim() : ''})`
    : '보정 안 함';
  const dn = a.wg && a.wg.daeun;
  return a4Page(1,
    a4Head(docno, issued) +
    `<h1 class="rp-title">사주풀이 분석 자료<em>Four Pillars Analysis Report</em></h1>` +
    `<p class="rp-lead">태어난 시각까지 정밀하게 계산해 여덟 글자를 세우고, 다섯 기운의 균형과 10년 흐름, 올해의 기운을 겹쳐 읽은 분석 자료입니다. 어려운 말은 빼고, 실제 생활에서 어떻게 나타나는지 이야기로 풀었습니다.</p>` +

    a4H2(1, '의뢰인 정보') +
    `<table class="rp-tbl kv">
      <tr><th>성명</th><td><b>${meta.name || '고객'}</b></td><th>성별</th><td>${meta.gender || '—'}</td></tr>
      <tr><th>생년월일</th><td>${b.y}. ${a4Pad(b.m)}. ${a4Pad(b.d)} (양력)</td><th>음력</th><td>${lunarTxt}</td></tr>
      <tr><th>출생 시각</th><td>${clockTxt}</td><th>진태양시</th><td>${trueTxt}</td></tr>
      <tr><th>띠</th><td>${ZODIAC[r.zodiacBranch]}띠 (${BRANCH_H[r.zodiacBranch]}${BRANCH_KO[r.zodiacBranch]})</td><th>지금의 10년</th><td>${dn && dn.current ? `${dn.current.fromAge}~${dn.current.toAge}세` : '첫 흐름 전'}</td></tr>
    </table>` +

    a4H2(2, '사주 원국 8자') +
    a4PillarTable(a) +
    `<p class="rp-note">위쪽 글자는 겉으로 드러나는 모습, 아래쪽 글자는 삶의 바탕입니다. 각 자리의 이름표는 태어난 날의 나(${STEM_KO[r.dS]})를 기준으로 붙였고, 12운성은 그 자리에서 누리는 기운의 결입니다.${meta.hourUnknown ? ' 태어난 시간 미상이라 시주를 제외하고 세웠습니다.' : ''}</p>` +

    a4H2(3, '오행 분포와 균형') +
    a4Oheng(r) +
    `<p class="rp-p">${ohengSummary(r)}</p>` +

    a4H2(4, '총운 한 줄 결론') +
    a4Verdict('총운 결론', coreVerdictText(a)) +
    a4Chips(coreChipsData(a).slice(0, 5)) +
    a4ContentsBox()
  );
}

/* ---------- 2쪽 : 6단계 핵심 해석 (상담 순서) ---------- */
function a4PageSteps(d){
  const c = (typeof c6Build === 'function') ? c6Build(d.a) : null;
  if (!c) return a4Page(2, a4H2(5, '6단계 핵심 해석') + `<p class="rp-p">6단계 자료를 불러오지 못했습니다.</p>`);
  const rows = c.steps.map(s => `<tr>
      <td class="c"><b>${s.n}단계</b><span class="rp-sub">${s.title.replace(/\s*\(.*$/, '')}</span></td>
      <td>${s.q}</td>
      <td>${s.chk}</td>
      <td><b>${s.msg}</b></td>
    </tr>`).join('');
  const cards = c.steps.map(s => `
    <div class="a4-c6-card">
      <h5><b>${s.n}</b> ${s.icon} ${s.title}</h5>
      <p class="v">${s.verdict}</p>
      <p>${s.paras[0]}</p>
      <p>${s.paras[2]}</p>
      <p class="t">→ ${s.todo}</p>
    </div>`).join('');
  return a4Page(2,
    a4H2(5, '6단계 핵심 해석 — 상담 순서로 읽는 이 사주') +
    `<p class="rp-lead">사주 상담은 아래 여섯 단계 순서로 들으면 가장 빨리 정리됩니다. 표는 한눈에 보는 요약이고, 그 아래는 이 사주의 실제 값(받쳐 주는 힘·태어난 계절·10년 흐름·올해의 기운·돈의 구조·배우자 자리·다섯 기운의 균형)을 하나하나 대입해 풀어 쓴 단계별 이야기입니다. 뒤쪽의 17대 풀이와 2026년 이야기가 그대로 이어집니다.</p>` +
    `<div class="rp-h3">한눈에 보는 상담 요약 표</div>` +
    `<table class="a4-c6-sum">
      <thead><tr><th style="width:15%">단계</th><th style="width:21%">의뢰인의 궁금증</th><th style="width:30%">이 사주에서 확인한 것</th><th>이 사주에 맞춘 답</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>` +
    `<div class="rp-h3">단계별 맞춤 해석</div>` +
    `<div class="a4-c6-grid">${cards}</div>` +
    `<p class="rp-note">※ 여섯 단계 이야기는 여덟 글자의 다섯 기운 많고 적음, 태어난 계절, 10년 흐름과 그 해의 기운을 규칙으로 계산해 풀었습니다. 같은 생년월일시라면 같은 결과가 나옵니다.</p>`
  );
}

/* ---------- 2쪽 : 성격 · 기질 ---------- */
function a4Page2(d){
  const a = d.a, r = d.r;
  const il = a.ilju;
  const g = a.wg;
  const mBranch = `${BRANCH_KO[r.branches[1]]}${hEl(a.mEl)}`;
  const deuk = a.deukryeong
    ? `태어난 달 <b>${mBranch}</b>의 기운이 나를 밀어 올려 주는 자리입니다. 계절의 힘을 받아 뿌리가 단단한 사주예요.`
    : `태어난 달 <b>${mBranch}</b>의 기운은 나를 밀어 올려 주지 않습니다. 환경의 압력을 이겨 내는 힘이 필요한 자리예요.`;
  const stDay = (g && g.stage) ? g.stage['일'] : twelveStage(r.dS, r.branches[2]);

  return a4Page(3,
    a4H2(6, '성격 · 기질 — 타고난 중심축') +
    a4Verdict('성격 결론',
      `태어난 날의 나는 <b>${STEM_KO[r.dS]}(${STEM_H[r.dS]})</b>, 나를 받쳐 주는 힘은 <b>${Math.round(a.strength * 100)}%</b>. ${ILGAN_TRAIT[r.dS]}${josa(ILGAN_TRAIT[r.dS], '이', '가')} 중심을 잡는 사람입니다.`) +

    (il ? a4Card(`${il.name}(${il.hanja}) 일주 — ${il.animal}`,
      `<p>${il.core}</p><p><b>이렇게 쓰면 강점이 삽니다</b> — ${il.advice}</p>`) : '') +

    a4Card('타고난 중심축',
      `<p>${STEM_KO[r.dS]} — <b>${ILGAN_TRAIT[r.dS]}</b>${josa(ILGAN_TRAIT[r.dS], '을', '를')} 타고났습니다. ${EL_TRAIT[a.de]}${josa(EL_TRAIT[a.de], '이', '가')} 필요한 자리에서 강점이 드러납니다.</p><p>${levelText(a)}</p>`) +

    a4Card('계절과 자리의 힘',
      `<p>${deuk}</p><p>배우자 자리 <b>${BRANCH_KO[r.branches[2]]}(${EL_HAN[a.dEl]})</b>${josa(BRANCH_KO[r.branches[2]], '은', '는')} ${a.deukji ? '나를 받쳐 주는 자리라 내 자리가 든든합니다.' : '나를 받쳐 주지 않는 자리라, 내 자리에서 힘을 쓰는 편이 좋습니다.'} ${a4First((WG && WG.twelve[stDay]) ? WG.twelve[stDay].read : '')}</p>`) +

    (a.wolji ? a4Card(`태어난 달 — ${a.wolji.key}`,
      `<p>태어난 달 <b>${BRANCH_KO[r.branches[1]]}(${BRANCH_H[r.branches[1]]})</b>${josa(BRANCH_KO[r.branches[1]], '은', '는')} <b>${a.wolji.season}</b>의 자리이고, 그 계절의 결은 <b>${['한랭', '한습', '서늘'].indexOf(a.wolji.joohu) >= 0 ? '차고 서늘함' : ['조열', '건조', '조고'].indexOf(a.wolji.joohu) >= 0 ? '뜨겁고 마름' : '열과 습이 함께 있음'}</b>입니다.</p><p>${C17_SEASON_STORY[a.wolji.season] || ''}</p><p><b>나에게 약이 되는 기운</b> — ${a.wolji.yongsin}</p>`) : '') +

    (g && g.gyeok ? a4Card(`사주의 큰 틀 — ${c17Gyeok(g.gyeok)}`,
      `<p>${g.gyeok.read}</p><p><b>재물</b> — ${g.gyeok.wealth}</p><p><b>조언</b> — ${g.gyeok.advice}</p>`) : '') +

    (g && g.daeun && g.daeun.current ? a4Card('지금 10년이 성격에 얹는 결',
      `<p>지금의 10년은 <b>${g.daeun.current.fromAge}~${g.daeun.current.toAge}세</b>입니다. ${WG.daeunGod[g.daeun.current.godStem]} ${a4First(WG.yongRole[g.daeun.current.roleB] || '')}</p>`) : '') +

    `<div class="rp-h3">자리별 풀이 — 태어난 해 · 달 · 날 · 시간</div>` +
    `<table class="rp-tbl">
      <thead><tr><th style="width:19%">자리</th><th style="width:17%">글자</th><th style="width:19%">기운 이름 · 12운성</th><th>풀이</th></tr></thead>
      <tbody>${[['년', 0], ['월', 1], ['일', 2], ['시', 3]].map(([p, i]) => {
        const s = r.stems[i], b = r.branches[i];
        if (s === null && b === null) return `<tr><th>${p}주</th><td colspan="3">태어난 시간 미상으로 시주를 세우지 않았습니다.</td></tr>`;
        const gs = i === 2 ? '일간' : r.gods[['year', 'month', 'day', 'hour'][i]].stem;
        const gb = r.gods[['year', 'month', 'day', 'hour'][i]].branch;
        const st = (g && g.stage) ? g.stage[p] : twelveStage(r.dS, b);
        const mainGod = gs === '일간' ? gb : gs;
        const posTxt = (g && mainGod && mainGod !== '일간') ? wgPos(mainGod, p) : '';
        return `<tr><th>${p}주<br /><span class="rp-sub">${PILLAR_MEAN[p]}</span></th>
          <td class="c"><span class="rp-glyph">${STEM_H[s] || '—'}</span>${BRANCH_H[b] || ''}</td>
          <td class="c"><span class="rp-ten">${gs}·${gb}</span><span class="rp-sub">${st || '—'}</span></td>
          <td>${(posTxt ? a4First(posTxt) : ((WG && WG.twelve[st]) ? a4First(WG.twelve[st].read) : '')).slice(0, 92)}</td></tr>`;
      }).join('')}</tbody>
    </table>`
  );
}

/* ---------- 3쪽 : 살아온 궤적 · 지금 고민 ---------- */
function a4PageTrace(d){
  const a = d.a;
  const c = (typeof c17Build === 'function') ? c17Build(a) : null;
  if (!c) return a4Page(4, a4H2(7, '살아온 궤적 · 지금 고민') + `<p class="rp-p">17대 풀이 자료를 불러오지 못했습니다.</p>`);
  const tr = c.trace, nw = c.now;
  const heads = ['초년 — 태어난 집안의 기운', '청년기 — 사회로 나선 방식', '최근 3년 — 왜 그런 일이 있었나'];
  return a4Page(4,
    a4H2(7, '살아온 궤적 — 초년 · 청년기 · 최근 3년') +
    a4Verdict('지나온 삶', `${tr.early} · ${tr.youth}`) +
    tr.paras.map((p, i) => a4Card(heads[i], `<p>${p}</p>`)).join('') +
    a4H2(8, '지금 고민 정곡 진단 — 돈 · 사람 · 건강') +
    a4Verdict('현재 진단', nw.headline) +
    a4Chips([
      { label: '돈', text: nw.money, hot: true },
      { label: '판세', text: nw.headline.indexOf('버티') >= 0 ? '버티며 지킬 때' : '승부수를 던질 때' },
      { label: '10년 흐름', text: a.wg && a.wg.daeun && a.wg.daeun.current ? (a.wg.daeun.current.roleB === '용신' || a.wg.daeun.current.roleB === '희신' ? '내 편' : a.wg.daeun.current.roleB === '기신' ? '지킬 때' : '무난함') : '—' },
      { label: '모자란 기운', text: (a.missing.length ? a.missing : [a.weakEl]).map(i => EL_NAME[i]).join('·') }
    ]) +
    a4Card('지금, 이 사람의 현실', nw.paras.map(p => `<p>${p}</p>`).join('')) +
    a4Card('당장 할 일 · 조심할 것', `<ul class="rp-list tight">${nw.actions.map(x => `<li>${x}</li>`).join('')}</ul>`) +
    (function(){
      const E = a.r.elements;
      const st = a.strongEl, yg = a.yong, gi = a.avoid;
      const cur = a.wg && a.wg.daeun && a.wg.daeun.current;
      const y26 = c17Year(a, 2026);
      return a4Card('한 문장으로 정리하면',
        `<p>이 사주는 <b>${c17El(st)} ${E[st]}개</b>의 힘으로 여기까지 왔습니다. ${EL_TRAIT[st]}${josa(EL_TRAIT[st], '이', '가')} 삶의 중심축이고, ${a.level === '신강' ? '밀고 나가는 힘이 센 대신 과하면 주변을 잃습니다' : a.level === '신약' ? '사람과 시스템을 쓰는 감각이 강한 대신 혼자 지면 먼저 지칩니다' : '어느 판에도 빠르게 적응합니다'}.</p>` +
        `<p>지금은 <b>${cur ? cur.fromAge + '~' + cur.toAge + '세의 10년' : '첫 10년 흐름 전'}</b>을 지나며 <b>2026년</b>의 기운 위에 서 있습니다. 나에게 약이 되는 기운은 <b>${c17El(yg)}</b>, 줄여야 할 기운은 <b>${c17El(gi)}</b> — 이 두 가지만 지켜도 판이 달라집니다.</p>`, 'good');
    })()
  );
}

/* ---------- 4쪽 : 한눈에 보는 17대 요약 ---------- */
function a4Page17Sum(d){
  const c = (typeof c17Build === 'function') ? c17Build(d.a) : null;
  if (!c) return a4Page(5, a4H2(9, '17대 핵심') + `<p class="rp-p">자료를 불러오지 못했습니다.</p>`);
  const rows = c.items.map(it => `<tr>
      <td class="c"><b>${it.n}</b></td>
      <td class="c17a-nm">${it.icon} ${it.title}</td>
      <td><b>${it.one}</b></td>
      <td class="c17a-evc">${it.ev}</td>
    </tr>`).join('');
  return a4Page(5,
    a4H2(9, '한눈에 보는 17대 핵심 사주풀이') +
    `<p class="rp-p">의뢰인이 가장 먼저 보는 요약표입니다. 모든 결론은 이 사주의 <b>다섯 기운의 많고 적음, 태어난 계절, 지금의 10년 흐름과 그 해의 기운</b>을 직접 대입해 계산했습니다. 뒤쪽 5~8쪽에 항목별 심층 풀이가 이어집니다.</p>` +
    `<table class="rp-tbl rp-17tbl">
      <thead><tr><th style="width:6%">#</th><th style="width:23%">항목</th><th style="width:47%">핵심 결론</th><th style="width:24%">기운 근거</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>` +
    (function(){
      const keys = [c.items[14], c.items[15], c.items[16]];
      return a4Card('지금 가장 먼저 볼 3가지',
        keys.map(it => `<p><b>${A4_CIRC[it.n - 1]} ${it.title}</b> — ${it.one}<br /><span class="rp-sub">→ ${it.todo}</span></p>`).join(''));
    })()
  );
}

/* ---------- 5~8쪽 : 17대 심층 ---------- */
const A4_17_PARTS = [
  { from: 0, to: 4, title: '①~④ — 강점·약점 · 부모복 · 결혼운 · 부부운' },
  { from: 4, to: 8, title: '⑤~⑧ — 이혼운 · 자식운 · 사업운 · 직장·직종' },
  { from: 8, to: 12, title: '⑨~⑫ — 시험·자격 · 건강 · 색상 · 이사·입지' },
  { from: 12, to: 17, title: '⑬~⑰ — 역마·해외 · 띠 · 시기 · 대운 · 세운' }
];
const A4_CIRC = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫', '⑬', '⑭', '⑮', '⑯', '⑰'];
function a4C17Item(it){
  return `<div class="rp-card c17a">
    <h4><span class="c17a-n">${A4_CIRC[it.n - 1]}</span>${it.icon} ${it.title}</h4>
    <p class="c17a-one">${it.one}</p>
    <p class="c17a-ev">기운 근거 — ${it.ev}</p>
    <p class="c17a-tx">${it.deep.join(' ')}</p>
    <p class="c17a-todo"><b>→ 지금 할 것</b> ${it.todo}</p>
  </div>`;
}
function a4Page17Detail(d, part){
  const c = (typeof c17Build === 'function') ? c17Build(d.a) : null;
  const P = A4_17_PARTS[part];
  if (!c) return a4Page(5 + part, a4H2(9 + part, P.title) + `<p class="rp-p">자료를 불러오지 못했습니다.</p>`);
  return a4Page(5 + part, a4H2(9 + part, P.title) + c.items.slice(P.from, P.to).map(a4C17Item).join(''));
}

/* ---------- 9쪽 : 핵심 구도 · 합충 · 신살 ---------- */
function a4Page3(d){
  const a = d.a, r = a.r;
  const g = a.wg;
  if (!g) return a4Page(10, a4H2(14, '핵심 구도 · 합충 · 신살') + `<p class="rp-p">원국 정밀 데이터를 불러오지 못했습니다.</p>`);
  const pats = (g.patterns || []).slice(0, 4);
  const rels = groupRels(g.rels || []);
  const sinsalRows = [];
  if (a.sinsal){
    [['cheoneul', '천을귀인'], ['yeokma', '역마살'], ['dohwa', '도화살'], ['hwagae', '화개살']].forEach(pair => {
      const hits = a.sinsal[pair[0]] || [];
      if (!hits.length || !a.pd || !a.pd.sinsal[pair[0]]) return;
      const dd = a.pd.sinsal[pair[0]];
      sinsalRows.push(`<li><b>${dd.name}(${dd.hanja})</b> — ${hits.map(h => h.pillar + '지').join(' · ')}. ${a4First(dd.modern)}</li>`);
    });
    const gm = a.sinsal.gongmang;
    if (gm && gm.hits && gm.hits.length && a.pd)
      sinsalRows.push(`<li><b>공망</b> — ${gm.hits.map(h => h.pillar + '지').join(' · ')}. ${a4First(a.pd.sinsal.gongmang.modern)}</li>`);
  }
  Object.keys(g.sinsalExt || {}).forEach(k => {
    const hits = g.sinsalExt[k];
    if (!hits || !hits.length || !WG || !WG.sinsalExt[k]) return;
    const dd = WG.sinsalExt[k];
    sinsalRows.push(`<li><b>${dd.name}(${dd.hanja})</b> — ${hits.map(h => h.pillar + (h.from === '천간' ? '간' : '지')).join(' · ')}. ${a4First(dd.modern)}</li>`);
  });

  return a4Page(10,
    a4H2(14, `인생의 큰 틀 — ${pats.length}가지 흐름`) +
    (pats.length
      ? pats.map(p => a4Card(`${p.d.name} · ${p.d.grade}`,
          `<p>${p.d.desc}</p><p><b>잘 쓰면</b> ${p.d.good} <b>조심하면</b> ${p.d.bad}</p><p><b>→</b> ${p.d.advice}</p>`,
          p.d.grade === '주의' ? 'warn' : (p.d.grade === '길' ? 'good' : ''))).join('')
      : `<p class="rp-p">이름 붙는 큰 틀이 뚜렷하지 않습니다. 이 경우 다섯 기운의 균형과 태어난 계절이 길흉을 가르므로, 계절과 10년 흐름을 중심으로 보세요.</p>`) +

    a4H2(15, `서로 맞물리고 부딪히는 자리 — ${rels.length}곳`) +
    (rels.length
      ? `<div class="rp-rels">${rels.map(x => `<div class="rp-rel ${(x.type === '충' || x.type === '형' || x.type === '파' || x.type === '해' || x.type === '원진' || x.type === '귀문' || x.type === '천간충') ? 'clash' : 'harm'}">
          <span class="t">${x.type}</span>
          <span class="w">${(typeof plainText === "function" ? plainText(x.where) : x.where)}</span>
          <span class="n">${x.name}${x.han ? ' ' + x.han : ''}</span>
          <span class="tx">${x.text}</span>
        </div>`).join('')}</div>`
      : `<p class="rp-p">천간·지지 사이에 뚜렷한 합이나 충이 없습니다. 흔들림이 적은 대신, 스스로 판을 만들어야 변화가 옵니다.</p>`) +

    a4H2(16, `타고난 별 — ${sinsalRows.length}가지`) +
    (sinsalRows.length
      ? `<ul class="rp-list">${sinsalRows.join('')}</ul>`
      : `<p class="rp-p">도움을 주는 귀인별, 움직이는 별, 사람을 끄는 별 어느 것도 뚜렷이 걸리지 않았습니다. 별의 이름표 없이 여덟 글자 자체의 힘으로 흐르는 사주입니다.</p>`) +
    `<p class="rp-note">별은 좋고 나쁨을 단정하는 도구가 아니라 사주의 구조를 보조하는 이름표로 읽었습니다. 어느 자리에 붙었는지, 다른 글자와 맞물리거나 부딪히는지에 따라 작용이 달라집니다.</p>`
  );
}

/* ---------- 4쪽 : 재물 · 사업 ---------- */
function a4Page4(d){
  const a = d.a, r = d.r;
  const g = a.wg;
  const de = a.de;
  const pyeon = r.godCount['편재'] || 0, jeong = r.godCount['정재'] || 0;
  const pos = positionsOf(r, ['편재', '정재']);
  const jaePos = [];
  if (g && g.gods){
    ['년', '월', '일', '시'].forEach((p, i) => {
      const gs = (r.stems[i] === null) ? null : wgGod(a, i, true);
      const gb = wgGod(a, i, false);
      if (['편재', '정재'].indexOf(gs) >= 0) jaePos.push(`<li><b>${p}간 ${gs}</b> — ${wgPos(gs, p)}</li>`);
      if (['편재', '정재'].indexOf(gb) >= 0) jaePos.push(`<li><b>${p}지 ${gb}</b> — ${wgPos(gb, p)}</li>`);
    });
  }
  const moneyPats = g ? (g.patterns || []).filter(p => ['식신생재', '상관생재', '재다신약', '비겁쟁재', '군겁쟁재', '재관쌍미'].indexOf(p.key) >= 0).slice(0, 2) : [];
  const nextJae = (g && g.daeun) ? g.daeun.list.find(x => x.fromAge > g.daeun.age && (['편재', '정재'].indexOf(x.godStem) >= 0 || ['편재', '정재'].indexOf(x.godBranch) >= 0)) : null;

  return a4Page(11,
    a4H2(17, '재물 · 사업 — 돈의 그릇과 통로') +
    a4Verdict('재물 결론', moneyVerdictText(a)) +
    a4Chips([
      { label: '돈의 별', text: `${a.jae}개 (큰 거래 ${pyeon} · 꾸준한 돈 ${jeong})`, hot: true },
      { label: '돈이 도는 곳', text: hEl(a.strongEl) },
      { label: '약이 되는 기운', text: hEl(a.yong) },
      { label: '조심할 기운', text: hEl(a.avoid) }
    ]) +
    a4Card('돈이 들어오는 통로 — 어디서 돈이 나오는가',
      `<p>가장 강한 <b>${hEl(a.strongEl)}</b> 기운이 돈이 들어오는 통로입니다. ${EL_TRAIT[a.strongEl]}${josa(EL_TRAIT[a.strongEl], '이', '가')} 필요한 일 — <b>${EL_INFO[a.strongEl].job}</b> 분야에서 성과가 빨리 납니다.</p>` +
      `<p>${a.level === '신강' ? '스스로 미는 힘이 세니, 그 힘을 <b>행동</b>과 <b>거래</b>로 바꿔야 돈이 됩니다. 생각만 하고 미루면 돈이 흐르지 않습니다.' : a.level === '신약' ? '나를 받쳐 주는 힘이 얇으니, <b>전문성과 자격</b>을 먼저 세우고 그 위에 <b>수입</b>을 얹는 순서가 안전합니다.' : '버는 힘과 지키는 힘이 균형이라, 한 우물을 정해 꾸준히 쌓는 방식이 맞습니다.'}</p>`) +
    (a.ilju ? a4Card('일주 물상으로 본 재물', `<p>${a.ilju.wealth}</p><p>${a.level === '신강'
      ? '지금의 힘으로 이 통로를 밀면 성과가 빨리 납니다. 다만 벌이는 힘이 센 만큼 지키는 구조(고정수입·적립)를 함께 두세요.'
      : a.level === '신약'
        ? '나를 받쳐 주는 힘이 얇으니, 통로를 무리하게 넓히기보다 하나를 골라 실력으로 굳힌 뒤 확장하는 편이 안전합니다.'
        : '버는 힘과 지키는 힘이 균형이라, 이 통로를 한 우물로 정해 꾸준히 쌓는 방식이 맞습니다.'}</p>`) : '') +
    a4Card('돈의 별이 앉은 자리',
      (jaePos.length ? `<ul class="rp-list tight">${jaePos.join('')}</ul>` : `<p>돈의 별이 겉으로 드러나지 않았습니다. 돈이 없는 사주가 아니라, <b>기술</b>이나 <b>신용·문서</b>를 거쳐 들어오는 구조입니다.</p>`) +
      `<p>${pos.includes('월지') ? '태어난 달 자리에 돈의 별이 있으면 <b>직장·사업 초반부터 돈이 도는 구조</b>입니다. ' : ''}${pos.includes('일지') ? '배우자 자리에 돈의 별이 있으면 <b>배우자·내 사업장이 돈과 직결</b>됩니다. ' : ''}${(pos.includes('시지') || pos.includes('시간')) ? '말년 자리에 돈의 별이 있으면 <b>후반으로 갈수록 돈이 커지는</b> 흐름입니다.' : ''}${!pos.length ? '실력과 평판 뒤에 돈이 따라오는 유형입니다.' : ''}</p>`) +
    a4Card('사업과 직장 — 어느 쪽이 맞나',
      `<p>${a.sik >= a.gwan
        ? `표현·창작의 기운(${a.sik})이 책임·조직(${a.gwan})보다 많아 <b>사업·독립·전문직</b> 쪽에 적성이 있습니다. 내 방식으로 만들어 팔 때 돈이 커집니다.`
        : `책임·조직의 기운(${a.gwan})이 표현·창작(${a.sik})보다 많아 <b>조직·직장</b>에서 안정적으로 쌓는 쪽이 맞습니다. 책임과 신뢰가 곧 돈이 됩니다.`}</p>` +
      `<p>돈의 별 ${a.jae}개 · 표현의 기운 ${a.sik}개 조합은 ${(a.jae >= 1 && a.sik >= 1) ? '<b>만들어서 파는 구조가 살아있는</b> 조합입니다.' : '재물이 직접 나오는 구조가 아니므로 <b>월급·고정수입·전문 수수료</b>처럼 정해진 통로를 만드는 것이 유리합니다.'}</p>`) +
    (moneyPats.length ? a4Card('돈을 움직이는 흐름',
      moneyPats.map(p => `<p><b>${p.d.name}</b> — ${a4First(p.d.desc)} ${p.d.advice}</p>`).join('')) : '') +
    a4Card('돈이 새는 곳',
      `<p><b>${hEl(a.avoid)}</b> 기운이 과해질 때 지출·충동·인간관계 비용이 커집니다. ${a.avoid === de ? '내 고집대로 밀다가 손실이 나지 않도록 큰 지출 전 하루만 묵혀 두세요.' : '이 기운에 해당하는 소비(취미·모임·투기)를 줄이면 새는 돈이 눈에 띄게 줄어듭니다.'}</p>` +
      `<p>${a.missing.length ? `<span class="hl">${a.missing.map(hEl).join(' · ')} 기운이 없어</span> 그 자리의 돈 통로가 비어 있습니다. 이 기운의 색·방위·습관을 채우면 돈을 감당하는 힘이 커집니다.` : '다섯 기운이 모두 있어 벌어들인 것을 지키는 힘도 갖췄습니다.'}</p>`, 'warn') +
    (nextJae ? a4Card('돈이 열리는 다음 구간',
      `<p><b>${nextJae.fromAge}세~${nextJae.toAge}세 (${nextJae.fromYear}~${nextJae.toYear}년)</b>의 10년입니다. ${WG.daeunGod[nextJae.godStem]} 돈의 기운이 들어오는 10년에 수입의 문이 열리므로, 그 전에 실력을 쌓아 두는 것이 중요합니다.</p>`) : '') +
    (g && g.daeun && g.daeun.current ? a4Card('지금 10년의 돈 신호',
      `<p>지금은 <b>${g.daeun.current.fromAge}~${g.daeun.current.toAge}세</b>의 10년입니다. ${g.daeun.current.roleB === '기신' ? '힘이 덜 실리는 구간이라 투자보다 현금 확보와 빚 정리가 맞습니다.' : (g.daeun.current.roleB === '용신' || g.daeun.current.roleB === '희신') ? '내 편이 들어온 구간이라 들어온 돈을 구조화하면 남습니다.' : '무난한 구간이라 벌이보다 씀씀이를 관리하는 쪽이 이깁니다.'}</p>`) : '') +
    a4Card('돈을 지키는 3원칙',
      `<ul class="rp-list tight">
        <li><b>고정 저축을 먼저 뗍니다</b> — 수입이 들어오는 날, 10%를 손대지 않는 계좌로 옮깁니다.</li>
        <li><b>${hEl(a.avoid)} 소비에 상한을 둡니다</b> — ${EL_INFO[a.avoid].color} 계열 지출(취미·모임·투기)은 월 한도액을 정해 둡니다.</li>
        <li><b>큰 지출은 하루 뒤에</b> — 100만 원이 넘는 결정은 하루 밀두고, 계약은 말이 아니라 문서로 남깁니다.</li>
      </ul>`) +
    a4Card(`${a.cur.sajuYear}년 재물 흐름`,
      `<p>${a.cur.sajuYear}년은 <b>${a.yGodS}</b>·<b>${a.yGodB}</b>의 기운이 들어오는 해입니다. ${yearMoneyLine(a)}</p>`)
  );
}

/* ---------- 5쪽 : 직업 · 사업 ---------- */
function a4Page5(d){
  const a = d.a, r = d.r, g = a.wg;
  const de = a.de;
  const rel = a.relCount, total = a.relTotal || 1;
  const jobGroups = [['식상', '표현·창작'], ['관성', '조직·책임'], ['인성', '배움·전문'], ['재성', '거래·재물'], ['비겁', '자립·경쟁']];
  const fieldList = [];
  fieldList.push(`<li><b>${EL_INFO[a.strongEl].job}</b> — 가장 강한 ${hEl(a.strongEl)} 기운을 그대로 쓰는 분야</li>`);
  if (a.de !== a.strongEl) fieldList.push(`<li><b>${EL_INFO[de].job}</b> — 타고난 성향 ${EL_NAME[de]} 기운과 맞는 분야</li>`);
  fieldList.push(`<li><b>${a.domRel === '식상' ? '기획·콘텐츠·전문기술·1인 사업' : a.domRel === '관성' ? '관리·공공·법무·대기업 조직' : a.domRel === '인성' ? '연구·교육·자격 전문직' : a.domRel === '재성' ? '영업·금융·유통·중개' : '자영업·현장직·영업·스포츠'}</b> — ${REL_KO[a.domRel]} 우세에 맞는 역할</li>`);
  fieldList.push(`<li><b>${EL_INFO[a.yong].job}</b> — 부족한 ${hEl(a.yong)} 기운을 채워 주는 보완 분야</li>`);

  const jobPats = g ? (g.patterns || []).filter(p => ['관인상생', '살인상생', '상관패인', '상관견관', '식신제살', '양인합살', '관살혼잡', '편인도식'].indexOf(p.key) >= 0).slice(0, 2) : [];

  return a4Page(12,
    a4H2(18, '직업 · 사업 — 일의 방향') +
    a4Verdict('직업 결론', jobVerdictText(a)) +
    a4Chips([
      { label: '기질', text: JOB_TYPE[a.domRel], hot: true },
      { label: '중심 기운', text: `${REL_KO[a.domRel]} ${rel[a.domRel]}개` },
      { label: '유망 기운', text: hEl(a.strongEl) },
      { label: '약이 되는 기운', text: hEl(a.yong) }
    ]) +
    a4Card('일에 쓰는 기운 — 무엇이 나를 움직이는가',
      jobGroups.map(([k, d2]) => {
        const p = Math.round(rel[k] / total * 100);
        return `<div class="rp-oh-row" style="grid-template-columns:29mm 1fr 22mm">
          <span class="rp-oh-name">${REL_KO[k]} <span class="rp-sub">${d2}</span></span>
          <span class="rp-oh-track"><span class="rp-oh-fill" style="width:${Math.min(100, p)}%;background:linear-gradient(90deg,#C9A45C,#8C5E1A)"></span></span>
          <span class="rp-oh-val">${rel[k]}개 · ${p}%</span>
        </div>`;
      }).join('') +
      `<p style="margin-top:4px">${a.domRel === '식상' ? '내 재능을 직접 드러내는 일에서 강점이 살아납니다.' : a.domRel === '관성' ? '책임과 신뢰를 쌓는 자리에서 인정받습니다.' : a.domRel === '인성' ? '배우고 파고드는 힘이 직업의 무기가 됩니다.' : a.domRel === '재성' ? '숫자와 거래를 다루는 감각이 뛰어납니다.' : '내 힘으로 밀고 나가는 추진력이 강점입니다.'}</p>`) +
    (g && g.gyeok ? a4Card('사주의 큰 틀이 말하는 직업의 방향',
      `<p>큰 틀은 <b>${c17Gyeok(g.gyeok)}</b>입니다. ${g.gyeok.advice}</p>`) : '') +
    a4Card('유망 분야 — 이쪽으로 방향을 잡으세요',
      `<ul class="rp-list tight">${fieldList.join('')}</ul>`) +
    (jobPats.length ? a4Card('일이 풀리는 흐름',
      jobPats.map(p => `<p><b>${p.d.name}</b> — ${a4First(p.d.desc)} ${p.d.advice}</p>`).join('')) : '') +
    a4Card('맞지 않는 환경',
      `<p>${a.avoid === de ? '내 고집이 그대로 통하는 1인 체제보다, 피드백이 오는 조직·파트너 구조가 안전합니다.' : `${hEl(a.avoid)} 기운이 강한 환경(속도만 앞선 곳, 정리되지 않은 조직)에서는 에너지가 새기 쉽습니다.`}</p>` +
      `<p>${a.level === '신약' ? '특히 <b>혼자 모든 책임을 지는 자리</b>는 오래 버티기 어렵습니다. 역할이 나뉜 조직이 유리합니다.' : '반대로 <b>결정권이 없는 자리</b>에 오래 있으면 답답함이 커집니다. 책임과 권한이 함께 주어지는 자리를 택하세요.'}</p>`, 'warn') +
    a4Card(`${a.cur.sajuYear}년 직업운`,
      `<p>${a.cur.sajuYear}년은 <b>${a.yGodS}</b>·<b>${a.yGodB}</b>의 해입니다. ${yearJobLine(a)}</p>`) +
    (g && g.daeun && g.daeun.current ? a4Card('지금 10년이 미는 일',
      `<p>지금은 <b>${g.daeun.current.fromAge}~${g.daeun.current.toAge}세</b>의 10년입니다. ${WG.daeunGod[g.daeun.current.godStem]}</p>` +
      `<p>이 10년의 직업 선택은 <b>${plainText(g.daeun.current.godStem)}</b>${josa(plainText(g.daeun.current.godStem), '이', '가')} 가리키는 방향과 어긋나지 않게 하면 풀립니다.</p>`) : '') +
    a4Card('직업을 고를 때 3가지 기준',
      `<ul class="rp-list tight">
        <li><b>${EL_INFO[a.strongEl].job}</b>처럼 ${hEl(a.strongEl)} 기운을 그대로 쓰는 일인가.</li>
        <li>결정권과 책임이 함께 주어지는 자리인가 (${a.level === '신약' ? '혼자 모든 책임을 지는 자리는 피하세요' : '결정권 없는 자리는 오래 버티기 어렵습니다'}).</li>
      </ul>`)
  );
}

/* ---------- 6쪽 : 애정 · 가정 ---------- */
function a4Page6(d){
  const a = d.a, r = d.r;
  const g = a.wg;
  const se = a.spouseEl;
  const isMale = a.gender !== '여';
  const starGods = isMale ? ['편재', '정재'] : ['편관', '정관'];
  const starName = '인연의 별';
  const starCount = starGods.reduce((s, x) => s + (r.godCount[x] || 0), 0);
  const hap = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2][r.branches[2]];
  const chung = (r.branches[2] + 6) % 12;
  const recEl1 = (a.de + 4) % 5, recEl2 = (a.de + 1) % 5;
  const dayRels = (g && g.rels) ? g.rels.filter(x => String(x.a).indexOf('일') === 0 || String(x.b).indexOf('일') === 0 || (x.c && String(x.c).indexOf('일') === 0)) : [];
  const dn = g && g.daeun;
  const nextLove = dn ? dn.list.find(x => x.fromAge > dn.age && (starGods.indexOf(x.godStem) >= 0 || starGods.indexOf(x.godBranch) >= 0)) : null;

  return a4Page(13,
    a4H2(19, '애정 · 가정 — 인연의 그릇') +
    a4Verdict('인연 결론', loveVerdictText(a)) +
    a4Chips([
      { label: '배우자 자리', text: `${BRANCH_KO[r.branches[2]]}(${EL_HAN[se]})`, hot: true },
      { label: starName, text: `${starCount}개` },
      { label: '잘 맞는 상대', text: `${EL_NAME[recEl1]}·${EL_NAME[recEl2]}` },
      { label: '부딪히는 띠', text: `${BRANCH_KO[chung]}띠` }
    ]) +
    a4Card('배우자상 — 어떤 사람인가',
      `<p>배우자 자리는 <b>${BRANCH_KO[r.branches[2]]}(${EL_HAN[se]})</b>입니다. <b>${C17_GOD[a.spouseGod] || a.spouseGod}</b>의 성향이 배어 있어 <b>${EL_TRAIT[se]}</b> 쪽 사람과 인연이 깊습니다.</p>` +
      `<p>${starCount >= 1 ? `${starName}이 ${positionsOf(r, starGods).length ? `<b>${posText(positionsOf(r, starGods))}</b>에` : '사주에'} 자리해 인연의 통로가 열려 있습니다.` : `${starName}이 겉으로 드러나지 않아 <b>스스로 선택하고 결정할 때</b> 인연이 성립합니다.`}</p>` +
      '') +
    (a.ilju ? a4Card('일주 물상으로 본 인연',
      `<p>${a.ilju.love}</p><p>${(a.sinsal && a.sinsal.dohwa && a.sinsal.dohwa.length)
        ? `여기에 <b>도화살</b>이 ${a.sinsal.dohwa.map(h => h.pillar + '지').join('·')}에 있어 첫인상과 분위기로 인연을 끄는 힘이 더해집니다. 다만 인기가 많아 오해가 따르기 쉬우니 관계의 선을 분명히 해 두면 오래갑니다.`
        : '도화살은 뚜렷이 걸리지 않아, 눈에 띄는 매력보다 <b>신뢰가 쌓이며 깊어지는</b> 쪽으로 인연이 전개됩니다.'}</p>`) : '') +
    a4Card('나의 연애 방식',
      `<p>${a.level === '신강' ? '주도권을 쥐려는 힘이 강합니다. 상대를 고르는 눈은 정확하지만, <b>맞추는 연습</b>이 관계를 오래 가게 합니다.' : a.level === '신약' ? '상대에게 맞추는 힘이 큽니다. 배려가 장점이지만 <b>내 의견을 먼저 말하는 연습</b>이 필요합니다.' : '주도와 배려가 균형을 이뤄 관계의 속도를 조절하는 힘이 좋습니다.'}</p>`) +
    a4Card('잘 맞는 상대 — 기운으로 보는 궁합',
      `<ul class="rp-list tight">
        <li><b>${EL_NAME[recEl1]}(${EL_HAN[recEl1]}) 기운이 강한 사람</b> — 나를 채워 주는 사람. 곁에 있으면 마음이 편해집니다. <b>1순위</b>.</li>
        <li><b>${EL_NAME[recEl2]}(${EL_HAN[recEl2]}) 기운이 강한 사람</b> — 내가 챙겨 주고 싶어지는 사람. 관계가 자연스럽습니다.</li>
        <li>배우자 자리와 잘 맞물리는 <b>${BRANCH_KO[hap]}띠</b>는 첫인상부터 편안합니다.</li>
        <li>부딪히는 <b>${BRANCH_KO[chung]}띠</b>와는 주도권 다툼이 생기기 쉬우니 대화 규칙을 정해 두세요.</li>
      </ul>`) +
    (dayRels.length ? a4Card('배우자 자리가 부딪히고 맞물리는 곳',
      groupRels(dayRels).map(x => `<p><b>${plainText(x.where)} · ${x.name}</b> — ${a4First(x.text)}</p>`).join('')) : '') +
    `<p class="rp-p" style="margin-top:2px">${nextLove && nextLove.fromAge - (dn ? dn.age : 0) <= 20 ? `다음 인연이 움직이는 구간은 <b>${nextLove.fromAge}세~${nextLove.toAge}세 (${nextLove.fromYear}~${nextLove.toYear}년)</b>입니다.` : '가까운 20년 안에는 인연의 별이 10년 흐름에 직접 들어오지 않습니다. 그 해의 기운과 소개·모임 같은 통로로 시기를 보세요.'}</p>` +
    a4Card(`${a.cur.sajuYear}년 인연 흐름`, `<p>${yearLoveLine(a)}</p>`) +
    a4Card('인연을 오래 가게 하는 3가지',
      `<ul class="rp-list tight">
        <li><b>${EL_NAME[recEl1]} 기운의 사람</b>과 만나면 내가 채워집니다. ${EL_NAME[a.avoid]} 기운이 강한 사람과는 주도권 다툼이 생기기 쉽습니다.</li>
        <li>감정이 올 때는 <b>말이 아니라 태도</b>를 보세요. 그 자리가 신뢰를 쌓거나 무너뜨립니다.</li>
        <li>${a.level === '신강' ? '맞추는 연습을 한 달에 한 번이라도 해 두면 관계가 길어집니다.' : a.level === '신약' ? '내 의견을 먼저 말하는 연습이 관계의 균형을 만듭니다.' : '관계의 속도를 조절하는 힘이 이미 있으니 기준만 분명히 하세요.'}</li>
      </ul>`) +
    (dn ? a4Card('인연이 구체화되는 10년',
      `<ul class="rp-list tight">${dn.list.filter(x => x.fromAge > dn.age - 1 && (starGods.indexOf(x.godStem) >= 0 || starGods.indexOf(x.godBranch) >= 0)).slice(0, 2).map(x => `<li><b>${x.fromAge}세~${x.toAge}세 (${x.fromYear}~${x.toYear}년)</b> — 인연의 별이 들어오는 10년입니다. ${WG.daeunGod[x.godStem]}</li>`).join('') || '<li>가까운 10년 흐름에는 인연의 별이 뚜렷이 들어오지 않습니다. 그 해의 기운과 소개·모임으로 시기를 보세요.</li>'}</ul>`) : '')
  );
}

/* ---------- 7쪽 : 건강 + 개운 처방 ---------- */
function a4Page7(d){
  const a = d.a, r = d.r, g = a.wg;
  const j = g && g.joohu;
  const weak = a.missing.length ? a.missing : [a.weakEl];
  const y = EL_INFO[a.yong], y2 = EL_INFO[a.yong2];
  const ORGAN = { 0: '간·담·눈·힘줄', 1: '심장·소장·혈압·수면', 2: '위장·비장·소화·근육', 3: '폐·대장·피부·호흡기', 4: '신장·방광·생식기·뼈' };
  const SEASON_CARE = {
    한랭: '몸을 데우는 것이 먼저입니다. 아랫배·발을 따뜻하게, 반신욕, 생강차, 붉은 조명, 남향 자리. 겨울철 새벽 운동은 피하세요.',
    한습: '습과 냉을 함께 빼야 합니다. 온수 반신욕, 마른 수건, 자주 환기, 집의 결로·곰팡이 관리가 그대로 건강 관리입니다.',
    서늘: '아침 햇볕을 15분 쬐고, 따뜻한 차와 붉은 색 소품으로 기운을 올리세요. 봄에는 무리하게 벗지 마세요.',
    온화: '지금의 리듬이 가장 좋은 계절입니다. 다만 목(木)이 넘치면 간의 열이 오르니 짜증·음주를 줄이세요.',
    습윤: '물기를 빼는 것이 핵심입니다. 따뜻한 음식, 환기, 걷기, 습기 제거. 붓기와 소화기를 보세요.',
    조열: '열을 식히는 것이 먼저입니다. 물 자주 마시기, 서늘한 색·소재, 밤 작업 줄이기, 심장·혈압 관리.',
    조습: '열을 내리고 습을 말립니다. 미지근한 물, 곡물 위주 식사, 습기 제거와 위장 관리.',
    건조: '윤기를 채우세요. 가습, 폐·피부 보습, 기름진 음식은 적당히. 가을엔 목을 아끼세요.',
    조고: '마른 땅을 적셔야 합니다. 물·국물, 보습, 목욕, 변비 관리가 곧 개운입니다.'
  };
  const dn = g && g.daeun;

  return a4Page(14,
    a4H2(20, '건강 — 기운과 몸의 자리') +
    a4Verdict('건강 결론',
      `모자란 기운 <b>${weak.map(hEl).join(' · ')}</b>이 먼저 신호를 보냅니다. ${j ? `태어난 계절은 <b>${(a.wg.joohu && a.wg.joohu.season) || j.season}</b>의 결이고, 그 계절이 요구하는 기운은 <b>${hEl(j.need)}</b>입니다.` : ''}${a.level === '신약' ? ' 나를 받쳐 주는 힘이 얇으니, 무리한 확장과 과로를 먼저 줄이세요.' : ' 과해지기 쉬운 기운의 몸의 자리를 정기적으로 살피세요.'}`) +
    a4Card('기운이 약한 몸의 자리',
      `<p>${weak.map(i => `<b>${hEl(i)}</b> → ${ORGAN[i]}`).join(' · ')}${josa(ORGAN[weak[weak.length - 1]], '이', '가')} — 이 자리가 먼저 신호를 보냅니다.</p>` +
      `<p>${g && g.stage ? `${a4First(WG.twelve[g.stage['일']].health)}` : ''}</p>`) +
    (j ? a4Card(`태어난 계절 — ${j.season}`, `<p><b>실천</b> — ${SEASON_CARE[j.season] || '계절의 기운에 맞춰 잠과 식사를 일정하게 두세요.'}</p>`) : '') +
    (dn && dn.current ? a4Card('지금 10년의 건강 신호',
      `<p>지금 10년은 ${EL_NAME[dn.current.elB]}(${EL_HAN[dn.current.elB]}) 기운이 중심입니다. 이 기운이 과해지면 <b>${ORGAN[dn.current.elB]}</b>${josa(ORGAN[dn.current.elB], '이', '가')} 먼저 지칩니다. ${dn.current.roleB === '기신' ? '힘이 덜 실리는 구간이니 무리한 확장·과로를 줄이고 정기 검진을 앞당기세요.' : '평소의 리듬을 지키면 크게 흔들리지 않습니다.'}</p>`) : '') +
    `<p class="rp-note">건강 이야기는 여덟 글자의 기운 균형과 태어난 계절을 규칙으로 읽은 참고 자료입니다. 진단이나 처방이 아니므로, 몸의 이상은 의료기관에서 확인하세요.</p>` +
    (g && g.sinsalExt && Object.keys(g.sinsalExt).length ? a4Card('타고난 별이 말하는 주의점',
      `<ul class="rp-list tight">${Object.keys(g.sinsalExt).filter(k => g.sinsalExt[k] && g.sinsalExt[k].length && WG && WG.sinsalExt[k]).slice(0, 4).map(k => `<li><b>${WG.sinsalExt[k].name}</b> — ${WG.sinsalExt[k].care}</li>`).join('')}</ul>`) : '') +

    a4H2(21, '개운 처방 — 오늘부터 할 수 있는 것') +
    a4Card(`가장 필요한 ${hEl(a.yong)} 기운 채우기`,
      `<ul class="rp-list tight">
        <li><b>색</b> — ${y.color} 계열을 옷·소품·인테리어에 쓰세요.</li>
        <li><b>방위</b> — ${y.dir} 방향의 자리·창가·산책로가 좋습니다.</li>
        <li><b>음식</b> — ${y.food}. <b>숫자</b> — ${y.num}.</li>
        <li><b>습관</b> — ${y.habit}.</li>
        <li><b>환경·일</b> — ${y.env} · ${y.job} 분야가 이 기운을 채웁니다.</li>
      </ul>`) +
    a4Card(`그다음 ${hEl(a.yong2)} · 줄일 기운 ${hEl(a.avoid)}`,
      `<p>${y2.color} 색과 ${y2.dir} 방위, ${y2.food}${josa(y2.food, '을', '를')} 곁들이면 1순위 기운을 받쳐 줍니다.</p>` +
      `<p><b>${hEl(a.avoid)}</b>${josa(EL_NAME[a.avoid], '은', '는')} 과해지기 쉬운 기운입니다. ${EL_INFO[a.avoid].color} 색과 소품을 줄이고, ${EL_INFO[a.avoid].dir} 방향으로 무리하게 확장하지 마세요.</p>`, 'warn') +
    a4Card('하루 루틴',
      `<p><b>아침</b> — ${routineMorning(a.yong)}</p><p><b>저녁</b> — ${routineEvening(a.yong)}</p>`)
  );
}

/* ---------- 8쪽 : 용신 · 조후 + 대운 ---------- */
function a4Page8(d){
  const a = d.a, r = a.r, g = a.wg;
  if (!g || !g.daeun) return a4Page(15, a4H2(22, '대운 10년 흐름') + `<p class="rp-p">대운 계산 자료를 불러오지 못했습니다. 태어난 시각을 확인한 뒤 다시 풀어 주세요.</p>`);
  const dn = g.daeun, cur = dn.current, j = g.joohu;
  const yearIn = cur ? Math.max(1, Math.floor((dn.ageMonths - cur.fromMonths) / 12) + 1) : 0;
  const gD = godGroupOf(cur ? cur.godBranch : '비견');
  const gS = godGroupOf(tenGod(r.dS, BRANCH_MAIN[g.ys.yB]));
  const cross = CROSS_READ[`${gD}>${gS}`] || '대운과 세운의 기운이 크게 부딪히지 않아, 계획대로 밀고 가기 좋은 해입니다.';

  return a4Page(15,
    a4H2(22, '지금 필요한 기운 — 계절과 균형') +
    (j ? a4Verdict('처방', `태어난 계절이 <b>${(a.wg.joohu && a.wg.joohu.season) || j.season}</b>의 결이라 몸과 마음에 <b>${hEl(j.need)}</b> 기운이 필요합니다. 가장 먼저 채울 기운은 <b>${hEl(j.primary)}</b>, 곁들일 기운은 <b>${hEl(j.secondary)}</b>, 줄일 기운은 <b>${hEl(a.avoid)}</b>입니다.`)
      : a4Verdict('처방', careVerdictText(a))) +
    (j ? a4Card(`계절이 말하는 보완 — ${j.season}`,
      `<p>${c17SeasonLine ? '' : ''}${C17_SEASON_STORY[j.season] || '계절의 결에 맞춰 몸과 마음을 돌보세요.'}</p>` +
      `<p><b>계절이 요구하는 기운</b> ${hEl(j.need)} (보조 ${hEl(j.need2)}) · <b>균형이 요구하는 기운</b> ${hEl(a.yong)}</p>` +
      `<p>${EL_INFO[j.primary].color} 색, ${EL_INFO[j.primary].dir} 방위, ${EL_INFO[j.primary].food}, ${EL_INFO[j.primary].habit}</p>`) : '') +

    a4H2(23, '10년 흐름표') +
    `<p class="rp-p">${dn.dirText} · 10년 흐름이 시작되는 나이는 <b>${dn.startYears}년 ${dn.startRem}개월</b>입니다. ${cur ? `지금은 <b>${cur.fromAge}세~${cur.toAge}세</b>의 10년 중 ${yearIn}년째입니다.` : '아직 첫 흐름 전입니다.'}</p>` +
    `<table class="rp-daeun">
      <thead><tr><th>구분</th><th>간지</th><th>나이</th><th>연도</th><th>겉의 기운</th><th>속의 기운</th><th>12운성</th><th>내게 작용</th></tr></thead>
      <tbody>${dn.list.map(x => `<tr class="${cur && cur.k === x.k ? 'cur' : ''}">
        <td>${x.k}운${cur && cur.k === x.k ? ' ◀' : ''}</td>
        <td><b>${x.hanja}</b> ${x.name}</td>
        <td>${x.fromAge}~${x.toAge}세</td>
        <td>${x.fromYear}~${x.toYear}</td>
        <td>${x.godStem}</td>
        <td>${x.godBranch}</td>
        <td>${x.stage || '—'}</td>
        <td>${x.roleB}</td>
      </tr>`).join('')}</tbody>
    </table>` +
    `<p class="rp-note">10년 흐름이 시작되는 나이는 태어난 시각과 절기가 바뀌는 시각의 차이를 3일=1년으로 환산해 계산했습니다. 절기는 태양의 실제 위치로 계산합니다.</p>` +

    (cur ? a4Card(`지금의 10년 — ${cur.fromAge}~${cur.toAge}세`,
      `<p>${cur.fromYear}~${cur.toYear}년 · ${a4First(WG.twelve[cur.stage].read)}</p>` +
      `<p><b>이 10년의 주제</b> — ${WG.daeunGod[cur.godStem]}</p>` +
      (cur.godStem !== cur.godBranch ? `<p><b>바탕에 깔린 결</b> — ${WG.daeunGod[cur.godBranch]}</p>` : '') +
      `<p><b>내게 어떻게 작용하나</b> — ${cur.roleB === '용신' ? '모자란 곳을 채워 주는 10년입니다. 미뤄 둔 일을 여기서 시작하면 남습니다.' : cur.roleB === '희신' ? '약을 거들어 주는 10년입니다. 큰 변화보다 완만하게 좋아집니다.' : cur.roleB === '기신' ? '힘이 덜 실리는 10년입니다. 확장보다 현금·건강·신용을 지키세요.' : '무난하게 흐르는 10년입니다. 하던 일을 깊게 파면 값이 오릅니다.'}</p>`) : '') +

    (cur ? a4Card('이 10년 안에서 올해가 갖는 의미',
      `<p>${cur.fromAge}세에 시작한 이 10년은 올해로 <b>${yearIn}년째</b>이고, <b>${Math.max(0, cur.toAge - dn.age)}년</b>이 남았습니다.</p>` +
      `<p>10년 흐름의 바탕은 <b>${plainText(gD)}</b>, 올해의 바탕은 <b>${plainText(gS)}</b>입니다. <b>${cross}</b></p>` +
      `<p><b>올해 할 일</b> — 10년 흐름이 깔아 둔 ${plainText(gD)}의 판 위에서, 올해의 ${plainText(gS)}${josa(plainText(gS), '을', '를')} 짧은 재료로 쓰세요. 10년의 방향을 바꾸는 결단은 흐름이 바뀌는 해에 하고, 올해는 그 방향 안에서 한 칸씩 쌓는 해입니다.</p>`) : '')
  );
}

/* 2026년 총론 — 쉬운 말 요약 (A4 세운 쪽 맨 위) */
function a4PlainYearCard(a){
  let p;
  try { p = c17PlainYear(a, 2026); } catch (e){ return ''; }
  if (!p) return '';
  const keep = (p.keep || []).map((x, i) => `${'①②③'[i] || '·'} ${x}`).join(' &nbsp; ');
  return `<div class="rp-card plain-a4">
    <h4>${p.year}년 총론 — 말로 풀어 드리는 요약</h4>
    <p class="pa4-lead">${p.oneLine}</p>
    <div class="pa4-grid">
      <p><b>돈</b> ${p.money}</p>
      <p><b>일</b> ${p.work}</p>
      <p><b>사람</b> ${p.people}</p>
      <p><b>조심</b> ${p.avoid}</p>
    </div>
    ${keep ? `<p class="pa4-keep"><b>올해 꼭 챙길 세 가지</b> ${keep}</p>` : ''}
  </div>`;
}

/* ---------- 15쪽 : 2026 세운 ---------- */
function a4Page9(d){
  const a = d.a, r = a.r, g = a.wg;
  const ys = g && g.ys;
  if (!ys) return a4Page(16, a4H2(24, '세운') + `<p class="rp-p">세운 자료를 불러오지 못했습니다.</p>`);
  const yGod = tenGod(r.dS, ys.yS), yGodB = tenGod(r.dS, BRANCH_MAIN[ys.yB]);
  return a4Page(16,
    a4H2(24, `${ys.sajuYear}년 — 한 해의 처방`) +
    a4PlainYearCard(a) +
    a4Verdict('세운 결론', yearVerdictText(a)) +
    a4Chips([
      { label: '올해', text: `${ys.sajuYear} ${STEM_H[ys.yS]}${BRANCH_H[ys.yB]}년`, hot: true },
      { label: '겉의 기운', text: `${STEM_H[ys.yS]} · ${REL_DESC[elRel(a.de, ys.sYEl)] || yGod}` },
      { label: '속의 기운', text: `${BRANCH_H[ys.yB]} · ${yGodB}` },
      { label: '중심', text: REL_DESC[a.yRole] }
    ]) +
    a4Card('돈 · 일 · 시기',
      `<p><b>재물</b> — ${yearMoneyLine(a)}</p>` +
      `<p><b>직업</b> — ${yearJobLine(a)}</p>` +
      `<p><b>시기</b> — 더위가 몰리는 5~7월에는 ${roleMonth(a, 'strong')} 겨울 11~1월에는 ${roleMonth(a, 'weak')}</p>`) +
    a4Card('주의 — 넘지 말아야 할 선',
      `<p>${hEl(a.avoid)} 기운이 과해지는 순간에 실수가 나옵니다. ${a.avoid === a.de ? '내 방식만 고집하지 말고 한 번 더 확인하세요.' : `${EL_NAME[a.avoid]} 기운이 강한 사람·장소·소비를 줄이면 흐름이 부드러워집니다.`}</p>` +
      `<p>${a.level === '신약' ? '특히 <b>무리한 확장과 보증·대출</b>은 올해 피하는 것이 좋습니다.' : '특히 <b>감정적인 계약 파기와 즉흥 지출</b>을 조심하세요.'}</p>`, 'warn') +
    (g && g.relsYear && g.relsYear.length ? a4Card('올해가 여덟 글자와 부딪히고 맞물리는 곳',
      groupRels(g.relsYear).map(x => `<p><b>${plainText(x.where)} · ${x.name}</b> — ${a4First(x.text)}</p>`).join('')) : '') +
    `<div class="rp-h3">${ys.sajuYear}년 월별 흐름 — 각 달 15일 기준 절기 월</div>` +
    `<table class="rp-tbl rp-months">
      <thead><tr><th style="width:10%">양력 월</th><th style="width:17%">간지</th><th style="width:15%">천간·지지</th><th>흐름</th></tr></thead>
      <tbody>${a4MonthRows(a).map(x => `<tr><td class="c"><b>${x.m}월</b></td><td class="c">${x.han} <span class="rp-sub" style="display:inline">${x.ko}</span></td><td class="c">${x.gs}·${x.gb}</td><td>${a4MonthLine(x.gs)}</td></tr>`).join('')}</tbody>
    </table>` +
    `<p class="rp-note">월별 흐름은 각 달 15일을 기준으로 잡은 절기 월의 기운입니다. 실제로는 절기가 바뀌는 날(매달 4~8일경)에 기운이 넘어갑니다.</p>`
  );
}

/* ---------- 23쪽 : 종합 · 상담 안내 ---------- */
function a4Page10(d, docno, issued){
  const a = d.a, r = d.r, meta = d.meta;
  const summary = [
    ['성격', `${ILGAN_TRAIT[r.dS]} 중심 · 받쳐 주는 힘 <b>${Math.round(a.strength * 100)}%</b>`, a.ilju ? `${a.ilju.name} — ${a4First(a.ilju.core)}` : ''],
    ['재물·사업', `돈의 별 ${a.jae}개 · ${a.level === '신강' ? '벌고 지키는 힘' : a.level === '신약' ? '전문성으로 붙는 돈' : '균형형 돈'}`, a4First(moneyVerdictText(a))],
    ['직업', JOB_TYPE[a.domRel], a4First(jobVerdictText(a))],
    ['애정·가정', `${BRANCH_KO[r.branches[2]]}(${EL_HAN[a.spouseEl]}) 배우자 자리`, a4First(loveVerdictText(a))],
    ['건강', `${(a.missing.length ? a.missing : [a.weakEl]).map(i => EL_NAME[i]).join('·')} 기운 보충`, a4First(careVerdictText(a))],
    [`${a.cur.sajuYear} 세운`, `${STEM_H[a.cur.yS]}${BRANCH_H[a.cur.yB]} ${a.yGodS}·${a.yGodB}`, a4First(yearVerdictText(a))]
  ];
  return a4Page(17,
    a4H2(25, '여섯 영역 종합 정리') +
    `<table class="rp-tbl">
      <thead><tr><th style="width:16%">영역</th><th style="width:26%">한 줄 결론</th><th>근거</th></tr></thead>
      <tbody>${summary.map(([k, one, why]) => `<tr><th>${k}</th><td><b>${one}</b></td><td>${why}</td></tr>`).join('')}</tbody>
    </table>` +

    a4H2(26, '대표 소개 · 상담 안내') +
    `<div class="rp-sign">
      <img src="assets/profile.jpg" alt="명운사주 대표" />
      <div>
        <b>명운사주 원장</b>
        <span>정통 사주명리 · 입춘 24절기 정밀 만세력 · 1:1 전화 상담<br />“명확한 운세를 아는 사주, 명운사주” — 자신을 알고 부족한 부분을 채워 다가올 대운을 붙잡으시길 바랍니다.</span>
      </div>
    </div>` +
    `<p class="rp-p" style="margin-top:6px">이 자료는 여덟 글자와 10년·한 해의 기운을 규칙으로 계산해 풀었습니다. 자료에 담기지 않은 <b>시기별 결단(이직·투자·계약·인연)</b>은 대표가 직접 통화로 듣는 1:1 상담에서 함께 매듭짓는 것을 권합니다.</p>` +
    `<table class="rp-tbl" style="margin-top:4px">
      <thead><tr><th>상품</th><th>내용</th><th style="width:27%">이용료</th></tr></thead>
      <tbody>
        <tr><td>기본 사주풀이</td><td>여덟 글자 · 기운의 이름 · 다섯 기운 분포 · 일주 요약</td><td>기본 제공</td></tr>
        <tr><td>24시간 AI 상담 (정회원)</td><td>웹 심층 풀이 전체 + AI 상담</td><td>9,900원</td></tr>
        <tr><td>A4 사주풀이 분석 자료</td><td>이 자료 1부 (인쇄·PDF)</td><td>19,000원</td></tr>
        <tr><td>1:1 전화 상담</td><td>10분 / 30분 / 60분(가족)</td><td>20,000 / 40,000 / 70,000원</td></tr>
      </tbody>
    </table>` +
    `<p class="rp-p" style="margin-top:6px">상담·자료 문의 — <b>${A4_MAIL}</b> · <b>myeongunsaju.com</b></p>` +
    a4Card('상담을 받으면 좋은 시점',
      `<ul class="rp-list tight">
        <li><b>10년 흐름이 바뀌는 해</b> — 방향이 바뀌므로 직업·거처·투자 결정을 함께 정리할 때입니다.</li>
        <li><b>그 해 기운이 여덟 글자와 부딪히는 해</b> — 계약·이직·이사처럼 되돌리기 어려운 일을 미리 점검할 때입니다.</li>
        <li><b>큰 지출·계약 앞</b> — 이 자료의 재물 흐름과 시기 처방을 종이에 적어 두고 통화하시면 판단이 빨라집니다.</li>
      </ul>`) +
    a4Card('자주 묻는 질문',
      `<p><b>Q. 자료를 다시 받을 수 있나요?</b> 같은 생년월일시로 다시 풀면 동일한 원국이 나오며, 이 자료는 정회원 화면에서 언제든 다시 인쇄·저장할 수 있습니다.</p>` +
      `<p><b>Q. 태어난 시간을 모르면?</b> 시주를 제외하고 계산합니다. 시주가 빠지면 자녀·말년·투자 영역의 정밀도가 떨어지므로, 시간을 아시면 다시 풀어 보시길 권합니다.</p>` +
      `<p><b>Q. 상담은 어떻게 신청하나요?</b> 홈페이지 <b>상담예약</b>에서 10분·30분·60분을 고르고 신청서를 접수하면 확인 연락으로 일정과 결제 방법을 안내드립니다.</p>`) +
    `<p class="rp-note">문서번호 ${docno} · 발행일 ${issued} · 의뢰인 ${meta.name || '고객'}(${meta.gender || '—'}).<br />
    본 자료는 전통 명리학 규칙에 따른 참고·오락 자료이며, 의료·법률·투자 등 중요한 결정의 근거로 삼지 마세요. © 2026 명운사주.</p>`
  );
}

/* ---------- 조립 ---------- */
function buildA4Report(){
  if (typeof buildMGReportBook === 'function'){
    const book = buildMGReportBook();
    if (book) return book;
  }
  if (typeof buildMGReport === 'function'){
    const mg = buildMGReport();
    if (mg) return mg;
  }
  const d = a4Context();
  if (!d) return '';
  const issued = a4Today();
  const docno = a4DocNo(d.meta);
  return a4Page1(d, docno, issued) +
    a4PageSteps(d) +
    a4Page2(d) +
    a4PageTrace(d) +
    a4Page17Sum(d) +
    a4Page17Detail(d, 0) +
    a4Page17Detail(d, 1) +
    a4Page17Detail(d, 2) +
    a4Page17Detail(d, 3) +
    a4Page3(d) +
    a4Page4(d) +
    a4Page5(d) +
    a4Page6(d) +
    a4Page7(d) +
    a4Page8(d) +
    a4Page9(d) +
    a4Page10(d, docno, issued);
}

/* ---------- 열기 · 닫기 · 인쇄 ---------- */
function a4SyncTitle(prefix){
  const t = document.getElementById('a4Title');
  const doc = document.getElementById('a4Doc');
  if (!t) return;
  const n = doc ? doc.querySelectorAll('.a4-page').length : 0;
  t.textContent = prefix + (n ? ' · 전 ' + n + '쪽' : '');
}
function openA4Report(){
  if (!state || !state.last){
    if (typeof mysToast === 'function') mysToast('먼저 위에서 생년월일과 태어난 시간을 넣고 사주풀이를 시작해 주세요.');
    const sec = document.getElementById('free-saju');
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  if (typeof memberIsMember === 'function' && !memberIsMember()){
    memberNeedLock('A4 사주풀이 분석 자료는 정회원 전용입니다. 로그인 또는 정회원 신청 후 이용해 주세요.');
    return;
  }
  if (typeof MNV === 'object' && MNV && MNV.close) { try { MNV.close(); } catch (e) {} }
  try { if (window.MYS_SECRETARY && MYS_SECRETARY.close) MYS_SECRETARY.close(); } catch (e) {}
  const html = buildA4Report();
  const doc = document.getElementById('a4Doc');
  if (!doc) return;
  doc.innerHTML = html;
  const root = document.getElementById('a4PrintRoot');
  root.classList.add('open');
  document.body.classList.add('a4-open');
  root.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  state.a4open = true;
  a4SyncTitle('명운사주 A4 사주풀이 분석 자료');
  if (typeof mysAiShowButton === 'function') mysAiShowButton();
}
function closeA4Report(){
  const root = document.getElementById('a4PrintRoot');
  if (!root) return;
  root.classList.remove('open', 'sample');
  document.body.classList.remove('a4-open');
  document.body.style.overflow = '';
  state.a4open = false;
  state.a4sample = false;
  const t = document.getElementById('a4Title');
  if (t) t.textContent = '명운사주 A4 사주풀이 분석 자료 (23쪽)';
  ['a4SampleNote', 'a4SampleCta', 'a4SampleTag'].forEach(function(id){
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  });
  const doc = document.getElementById('a4Doc');
  if (doc) doc.innerHTML = '';
}

/* =========================================================
   예시 샘플 리포트 — 가상 인물 이하준 (1992.11.07 06:20 남 · 양력)
   · 실제 사주 엔진(computeSaju → analyse → buildA4Report)으로 그대로 계산
   · 잠금 없이 23쪽 전체를 보여 주고, 결제 전에 완성도를 확인하게 한다
   ========================================================= */
const A4_SAMPLE = { name: '이하준', gender: '남', y: 1992, m: 11, d: 7, h: 6, mi: 20 };
const A4_SAMPLE_NOTE = '※ 예시 샘플(가상 인물 이하준 · 1992.11.07 06:20 남 · 양력) — 본인 사주는 신청 시 전체 열람';

function a4SampleHTML(){
  const keep = { last: state.last, analysis: state.analysis };
  let html = '';
  try {
    const input = {
      y: A4_SAMPLE.y, m: A4_SAMPLE.m, d: A4_SAMPLE.d, h: A4_SAMPLE.h, mi: A4_SAMPLE.mi,
      hourUnknown: false, lateZi: false, dst: false, regionMin: 0
    };
    const result = computeSaju(input);
    const meta = {
      name: A4_SAMPLE.name, gender: A4_SAMPLE.gender, hourUnknown: false, ziRule: 'normal',
      region: 0, regionLabel: '', situation: { job: '', marital: '' }, sample: true
    };
    let lunarInfo = null;
    try {
      if (typeof solarToLunar === 'function') lunarInfo = solarToLunar(A4_SAMPLE.y, A4_SAMPLE.m, A4_SAMPLE.d);
    } catch (e){ lunarInfo = null; }
    state.last = { input: input, result: result, name: A4_SAMPLE.name, meta: meta, lunarInfo: lunarInfo };
    state.analysis = analyse(result, meta);
    A4_SAMPLE_CTX = { a: state.analysis, r: state.analysis.r, meta: meta, lunar: lunarInfo, input: input };
    html = buildA4Report();
  } finally {
    state.last = keep.last;
    state.analysis = keep.analysis;
  }
  /* 1쪽 본문 머리에 샘플 표기를 넣어 인쇄·PDF에도 남게 한다 */
  html = html.replace(/· 상담·문의/g, '· <b style="color:#A63428">예시 샘플 · 가상 인물 이하준</b> · 상담·문의');
  return html;
}

function openA4SampleReport(){
  try { if (window.MYS_SECRETARY && MYS_SECRETARY.close) MYS_SECRETARY.close(); } catch (e) {}
  /* 메뉴판 뷰(#mnView)가 열려 있으면 먼저 닫아야 리포트가 가려지지 않습니다 (2026-12-12) */
  if (typeof MNV === 'object' && MNV && MNV.close) { try { MNV.close(); } catch (e) {} }
  const doc = document.getElementById('a4Doc');
  const root = document.getElementById('a4PrintRoot');
  if (!doc || !root) return;
  doc.innerHTML = a4SampleHTML();
  root.classList.add('open', 'sample');
  document.body.classList.add('a4-open');
  ['a4SampleNote', 'a4SampleCta', 'a4SampleTag'].forEach(function(id){
    const el = document.getElementById(id);
    if (el) el.hidden = false;
  });
  const t = document.getElementById('a4Title');
  if (t) t.textContent = '심층 사주 분석 리포트 — 예시 샘플 (전체) · 이하준';
  a4SyncTitle('심층 사주 분석 리포트 — 예시 샘플 (전체) · 이하준');
  root.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  state.a4open = true;
  state.a4sample = true;
  if (typeof mysAiShowButton === 'function') mysAiShowButton();
  if (typeof mysToast === 'function'){
    mysToast('가상 인물 이하준으로 실제 전체 리포트를 그대로 만들었습니다. 본인 사주는 신청하면 이대로 나옵니다.');
  }
}

function a4SampleToPay(){
  closeA4Report();
  if (typeof openPay === 'function') openPay('심층 사주 분석 리포트', 19000, 'report');
  else if (typeof openAuth === 'function') openAuth('intro');
}
function printA4Report(){
  const root = document.getElementById('a4PrintRoot');
  if (!root || !root.classList.contains('open')) return;
  try { window.print(); }
  catch (e){ if (typeof mysToast === 'function') mysToast('인쇄 창을 열 수 없습니다. 브라우저 메뉴의 인쇄를 이용해 주세요.'); }
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && state && state.a4open) closeA4Report();
});

/* ---------- 부팅 ---------- */
(function(){
  if (typeof memberBoot === 'function') memberBoot();
})();


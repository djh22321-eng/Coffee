
/* =========================================================
   A. 공통 유틸 · 상태
   ========================================================= */
const $id = id => document.getElementById(id);
const EL_COLOR = ['#2E8B57','#CE3B33','#A5712E','#6F7276','#2563EB'];
const TEN_ORDER = ['비견','겁재','식신','상관','편재','정재','편관','정관','편인','정인'];
const TEN_MEAN = {
  '비견':'자립심과 주관','겁재':'추진력과 승부욕','식신':'표현력과 여유','상관':'재능과 변화',
  '편재':'활동력과 재테크','정재':'성실함과 관리','편관':'책임감과 돌파력','정관':'질서와 신뢰',
  '편인':'직관과 전문성','정인':'배움과 보호'
};

const state = { gender:'남', cal:'solar', last:null };
const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 스크롤 등장 모션 */
function initReveal(){
  if (reduceMotion || !('IntersectionObserver' in window)) return;
  const groups = [
    { sel:'.svc-head', step:0 },
    { sel:'.svc-card', step:85 },
    { sel:'.fortune-grid > .panel-card', step:90 },
    { sel:'.about-grid > *', step:90 },
    { sel:'.guide-card', step:0 }
  ];
  groups.forEach(g => {
    document.querySelectorAll(g.sel).forEach((el, i) => {
      el.classList.add('reveal');
      if (g.step) el.style.transitionDelay = (i * g.step) + 'ms';
    });
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting){
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { threshold:0.02, rootMargin:'0px 0px -4% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}
initReveal();

/* =========================================================
   B. 입력 폼 초기화
   ========================================================= */
(function initSelects(){
  const ySel = $id('inYear');
  let yOpts = '';
  for (let y = 1900; y <= 2049; y++) yOpts += `<option value="${y}">${y}년</option>`;
  ySel.innerHTML = yOpts;
  ySel.value = 1990;

  const mSel = $id('inMonth');
  let mOpts = '';
  for (let m = 1; m <= 12; m++) mOpts += `<option value="${m}">${m}월</option>`;
  mSel.innerHTML = mOpts;
  mSel.value = 1;

  const hSel = $id('inHour12');
  let hOpts = '';
  for (let h = 1; h <= 12; h++) hOpts += `<option value="${h}">${h}시</option>`;
  hSel.innerHTML = hOpts;
  hSel.value = 12;

  const minSel = $id('inMin');
  let miOpts = '';
  for (let m = 0; m < 60; m += 5) miOpts += `<option value="${m}">${String(m).padStart(2,'0')}분</option>`;
  minSel.innerHTML = miOpts;
  minSel.value = 0;

  rebuildDays();
})();

function rebuildDays(){
  const y = Number($id('inYear').value);
  const m = Number($id('inMonth').value);
  const isLunar = state.cal === 'lunar';
  const max = isLunar ? 30 : new Date(y, m, 0).getDate();
  const dSel = $id('inDay');
  const prev = Number(dSel.value) || 1;
  let opts = '';
  for (let d = 1; d <= max; d++) opts += `<option value="${d}">${d}일</option>`;
  dSel.innerHTML = opts;
  dSel.value = Math.min(prev, max);
}

$id('inYear').addEventListener('change', rebuildDays);
$id('inMonth').addEventListener('change', rebuildDays);

document.querySelectorAll('#genderSeg button').forEach(btn => {
  btn.addEventListener('click', () => {
    state.gender = btn.dataset.g;
    document.querySelectorAll('#genderSeg button').forEach(b => {
      const on = b === btn;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  });
});

document.querySelectorAll('#calSeg button').forEach(btn => {
  btn.addEventListener('click', () => {
    state.cal = btn.dataset.cal;
    document.querySelectorAll('#calSeg button').forEach(b => b.classList.toggle('on', b === btn));
    $id('leapWrap').style.display = state.cal === 'lunar' ? 'inline-flex' : 'none';
    clearError();
    rebuildDays();
  });
});

$id('inHourUnknown').addEventListener('change', e => {
  const on = e.target.checked;
  $id('inAmpm').disabled = on;
  $id('inHour12').disabled = on;
  $id('inMin').disabled = on;
  clearError();
});

function toggleAdv(){
  const box = $id('advBox');
  box.classList.toggle('open');
  $id('advCaret').textContent = box.classList.contains('open') ? '▴' : '▾';
}

function showError(msg){
  const el = $id('formErr');
  el.textContent = msg;
  el.classList.add('show');
}
function clearError(){ $id('formErr').classList.remove('show'); }

const MYS_BIRTH_DRAFT_KEY = 'mys_form_draft_v1';
function mysSaveBirthDraft(){
  try {
    const d = {
      name: ($id('inName') && $id('inName').value) || '',
      gender: state.gender === '여' ? '여' : '남',
      cal: state.cal === 'lunar' ? 'lunar' : 'solar',
      leap: !!($id('inLeap') && $id('inLeap').checked),
      year: Number($id('inYear') && $id('inYear').value) || 1990,
      month: Number($id('inMonth') && $id('inMonth').value) || 1,
      day: Number($id('inDay') && $id('inDay').value) || 1,
      hourUnknown: !!($id('inHourUnknown') && $id('inHourUnknown').checked),
      ampm: ($id('inAmpm') && $id('inAmpm').value) || 'am',
      hour12: Number($id('inHour12') && $id('inHour12').value) || 12,
      min: Number($id('inMin') && $id('inMin').value) || 0,
      region: ($id('inRegion') && $id('inRegion').value) || '-32',
      situation: ($id('inSituation') && $id('inSituation').value) || '',
      marital: ($id('inMarital') && $id('inMarital').value) || ''
    };
    localStorage.setItem(MYS_BIRTH_DRAFT_KEY, JSON.stringify(d));
  } catch (e){}
}
function mysRestoreBirthDraft(){
  try {
    const raw = localStorage.getItem(MYS_BIRTH_DRAFT_KEY);
    if (!raw) return;
    const d = JSON.parse(raw);
    if (!d || typeof d !== 'object') return;
    if ($id('inName') && typeof d.name === 'string') $id('inName').value = d.name;
    if (d.gender === '여' || d.gender === '남'){
      state.gender = d.gender;
      document.querySelectorAll('#genderSeg button').forEach(b => {
        const on = b.dataset.g === state.gender;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    if (d.cal === 'lunar' || d.cal === 'solar'){
      state.cal = d.cal;
      document.querySelectorAll('#calSeg button').forEach(b => b.classList.toggle('on', b.dataset.cal === state.cal));
      if ($id('leapWrap')) $id('leapWrap').style.display = state.cal === 'lunar' ? 'inline-flex' : 'none';
    }
    if ($id('inLeap')) $id('inLeap').checked = !!d.leap;
    if ($id('inYear') && d.year >= 1900 && d.year <= 2049) $id('inYear').value = String(d.year);
    if ($id('inMonth') && d.month >= 1 && d.month <= 12) $id('inMonth').value = String(d.month);
    rebuildDays();
    if ($id('inDay') && d.day >= 1 && d.day <= 31){
      const opt = Array.prototype.slice.call($id('inDay').options).some(o => Number(o.value) === Number(d.day));
      if (opt) $id('inDay').value = String(d.day);
    }
    if ($id('inHourUnknown')){
      const unk = !!d.hourUnknown;
      $id('inHourUnknown').checked = unk;
      if ($id('inAmpm')) $id('inAmpm').disabled = unk;
      if ($id('inHour12')) $id('inHour12').disabled = unk;
      if ($id('inMin')) $id('inMin').disabled = unk;
    }
    if ($id('inAmpm') && (d.ampm === 'am' || d.ampm === 'pm')) $id('inAmpm').value = d.ampm;
    if ($id('inHour12') && d.hour12 >= 1 && d.hour12 <= 12) $id('inHour12').value = String(d.hour12);
    if ($id('inMin') && d.min >= 0 && d.min < 60) $id('inMin').value = String(d.min);
    if ($id('inRegion') && d.region != null) $id('inRegion').value = String(d.region);
    if ($id('inSituation') && typeof d.situation === 'string') $id('inSituation').value = d.situation;
    if ($id('inMarital') && typeof d.marital === 'string') $id('inMarital').value = d.marital;
  } catch (e){}
}
mysRestoreBirthDraft();
window.addEventListener('pageshow', mysRestoreBirthDraft);

['inName','inYear','inMonth','inDay','inAmpm','inHour12','inMin','inLeap','inHourUnknown','inRegion','inSituation','inMarital'].forEach(id => {
  const el = $id(id);
  if (el) el.addEventListener('input', () => { clearError(); mysSaveBirthDraft(); });
  if (el) el.addEventListener('change', () => { clearError(); mysSaveBirthDraft(); });
});
document.querySelectorAll('#genderSeg button, #calSeg button').forEach(btn => {
  btn.addEventListener('click', () => { setTimeout(mysSaveBirthDraft, 0); });
});

/* =========================================================
   C. 계산 실행
   ========================================================= */
$id('sajuForm').addEventListener('submit', e => {
  e.preventDefault();
  clearError();
  mysSaveBirthDraft();

  const name = $id('inName').value.trim() || '고객';
  const yy = Number($id('inYear').value);
  const mm = Number($id('inMonth').value);
  const dd = Number($id('inDay').value);
  const hourUnknown = $id('inHourUnknown').checked;

  let h12 = Number($id('inHour12').value);
  const mi = hourUnknown ? 0 : Number($id('inMin').value);
  const isPM = $id('inAmpm').value === 'pm';
  let h = h12 % 12 + (isPM ? 12 : 0);

  let solar = { y: yy, m: mm, d: dd };
  let lunarInfo = null;

  if (state.cal === 'lunar'){
    if (yy < 1900 || yy > 2049){ showError('음력 변환은 1900~2049년까지 지원합니다.'); return; }
    const isLeap = $id('inLeap').checked;
    const jdn = lunarToSolarJDN(yy, mm, dd, isLeap);
    if (jdn === null){
      showError(`${yy}년 음력 ${mm}월 ${isLeap ? '(윤달) ' : ''}${dd}일은 없는 날짜입니다. 윤달 표시나 일자를 확인해 주세요.`);
      return;
    }
    solar = jdnToParts(jdn);
    lunarInfo = { y: yy, m: mm, d: dd, isLeap };
  } else if (solar.y < 1900 || solar.y > 2049){
    showError('1900~2049년 출생만 계산할 수 있습니다.');
    return;
  }

  const input = {
    y: solar.y, m: solar.m, d: solar.d,
    h: hourUnknown ? 12 : h, mi: hourUnknown ? 0 : mi,
    hourUnknown, ziRule: (($id('inZi') && $id('inZi').value) || 'ya'), dst: $id('inDst').value === 'on',
    regionMin: hourUnknown ? 0 : Number(($id('inRegion') && $id('inRegion').value) || 0)
  };

  let result;
  try {
    result = computeSaju(input);
  } catch (err){
    console.error(err);
    showError('계산 중 문제가 발생했습니다. 입력값을 확인해 주세요.');
    return;
  }

  if (!lunarInfo){
    const l = solarToLunar(solar.y, solar.m, solar.d);
    if (l) lunarInfo = l;
  }

  const meta = { name, gender: state.gender, hourUnknown, ziRule: $id('inZi').value,
    region: input.regionMin,
    regionLabel: input.regionMin ? ($id('inRegion').selectedOptions[0] ? $id('inRegion').selectedOptions[0].textContent : '') : '',
    situation: {
      job: ($id('inSituation') && $id('inSituation').value) || '',
      marital: ($id('inMarital') && $id('inMarital').value) || ''
    } };
  state.last = { input, result, name, meta, lunarInfo };
  renderAll(result, meta, lunarInfo);

  document.getElementById('fortune').scrollIntoView({ behavior:'smooth', block:'start' });
});

/* =========================================================
   D. 리포트 렌더링
   ========================================================= */
function animateChart(){
  if (reduceMotion) return;
  let done = false;
  const run = () => { if (done) return; done = true; runChartAnimation(); };

  /* 결과 영역이 화면에 들어온 뒤 순차 등장 (스크롤 중 놓치지 않도록) */
  if ('IntersectionObserver' in window){
    const target = document.getElementById('fortune');
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.intersectionRatio > 0.18){ io.disconnect(); run(); }
      });
    }, { threshold:[0, 0.18, 0.35] });
    io.observe(target);
    setTimeout(() => { io.disconnect(); run(); }, 1800);
  } else {
    setTimeout(run, 420);
  }
}

function runChartAnimation(){
  const table = document.querySelector('#pillarWrap table.pillars');
  if (table) table.classList.add('anim');

  document.querySelectorAll('#pillarWrap .glyph-row td').forEach((td, i) => {
    td.style.animationDelay = (70 + i * 60) + 'ms';
  });
  document.querySelectorAll('#pillarWrap tr.mid td').forEach((td, i) => {
    td.style.animationDelay = (650 + i * 45) + 'ms';
  });
  document.querySelectorAll('#pillarWrap tr.hidden-row td').forEach((td, i) => {
    td.style.animationDelay = (790 + i * 35) + 'ms';
  });

  const fills = [...document.querySelectorAll('#ohengRows .oh-fill')];
  fills.forEach((f, i) => { f.style.transitionDelay = (720 + i * 110) + 'ms'; });
  const grow = () => fills.forEach(f => { f.style.width = (f.dataset.w || 0) + '%'; });
  if (window.requestAnimationFrame) requestAnimationFrame(() => requestAnimationFrame(grow));
  else setTimeout(grow, 30);
}

function renderAll(r, meta, lunarInfo){
  const pad = n => String(n).padStart(2,'0');
  const solarTxt = `${r.solar.y}-${pad(r.solar.m)}-${pad(r.solar.d)}`;
  let lunarTxt = '';
  if (lunarInfo) lunarTxt = ` · 음력 ${lunarInfo.y}-${pad(lunarInfo.m)}-${pad(lunarInfo.d)}${lunarInfo.isLeap ? '(윤달)' : ''}`;

  $id('repWho').innerHTML =
    `<b>${meta.name}</b>님 · ${meta.gender} · 양력 ${solarTxt} ${meta.hourUnknown ? '(태어난 시간 미상)' : pad(r.regionClock.h) + ':' + pad(r.regionClock.mi)}${lunarTxt}` +
    ` · ${ZODIAC[r.zodiacBranch]}띠` +
    (r.regionApplied ? `<span class="tz-note">진태양시 보정 ${r.regionApplied}분 → ${pad(r.regionTrue.h)}:${pad(r.regionTrue.mi)}</span>` : '');

  $id('pillarWrap').innerHTML = pillarTableHTML(r, true);
  $id('tenChips').innerHTML = tenChipsHTML(r);
  renderOheng(r, true);
  animateChart();

  /* 기준 안내 */
  const term = jdToKST(r.curTerm.jd);
  const lichun = jdToKST(r.lichun.jd);
  const ziVal = ($id('inZi') && $id('inZi').value) || 'ya';
  const zi = ziVal === 'jo' ? '조자시' : ziVal === 'jeong' ? '정자시' : '야자시';
  $id('basisNote').textContent =
    `입춘 ${fmtKST(lichun)} 기준 년주 ${r.sajuYear}년 · ${r.curTerm.name}(${r.curTerm.han}) ${fmtKST(term)} 이후 월주` +
    ` · 기준일(JDN) 일주 · ${meta.hourUnknown ? '시각 미상(시주 제외)' : zi + (r.atLateZi ? (ziVal === 'jo' ? ' · 23시 이후 다음날 일주' : ziVal === 'jeong' ? ' · 23~24시 해시' : ' · 23시 이후 일주 그대로') : '')}` +
    (r.regionApplied ? ` · 진태양시 ${r.regionApplied}분 보정` : '') +
    (r.dstApplied ? ' · 서머타임 1시간 보정' : '');

  document.querySelector('.fortune-grid').classList.add('stretch');
  renderAnalysis(r, meta);
  seedChat(r, meta);
}

function pillarTableHTML(r, animate){
  const cols = r ? [
    { label:'시주', s:r.stems[3], b:r.branches[3], g:r.gods.hour, gb:r.gods.hour.branch },
    { label:'일주', s:r.stems[2], b:r.branches[2], g:r.gods.day,   gb:r.gods.day.branch },
    { label:'월주', s:r.stems[1], b:r.branches[1], g:r.gods.month, gb:r.gods.month.branch },
    { label:'년주', s:r.stems[0], b:r.branches[0], g:r.gods.year,  gb:r.gods.year.branch }
  ] : [
    { label:'시주' }, { label:'일주' }, { label:'월주' }, { label:'년주' }
  ];

  const cellGlyph = (idx, isStem) => {
    if (idx === null || idx === undefined) return `<span class="glyph" style="color:#C7CBD1;">—</span>`;
    const el = isStem ? STEM_EL[idx] : BRANCH_EL[idx];
    const ch = isStem ? STEM_H[idx] : BRANCH_H[idx];
    return `<span class="glyph hanja el-${['wood','fire','earth','metal','water'][el]}">${ch}</span>` +
           `<span class="glyph-sub el-${['wood','fire','earth','metal','water'][el]}">${EL_NAME[el]}</span>`;
  };
  const cellTen = c => {
    if (!c.g) return `<span class="ten-cell" style="color:#C7CBD1;">—</span>`;
    const sub = (c.gb && c.gb !== c.g.stem && c.gb !== c.g) ? `<i>지지 ${c.gb}</i>` : '';
    return `<span class="ten-cell">${c.g.stem}${sub}</span>`;
  };
  const cellHidden = c => (c.b === null || c.b === undefined)
    ? `<span class="hidden-cell" style="color:#C7CBD1;">—</span>`
    : `<span class="hidden-cell">${BRANCH_HIDDEN[c.b].map(x => STEM_H[x]).join(' ')}</span>`;

  return `<table class="pillars${animate ? ' anim' : ''}">
    <thead><tr><th></th>${cols.map(c => `<th>${c.label}</th>`).join('')}</tr></thead>
    <tbody>
      <tr class="glyph-row"><th>천간</th>${cols.map(c => `<td>${cellGlyph(c.s, true)}</td>`).join('')}</tr>
      <tr class="glyph-row"><th>지지</th>${cols.map(c => `<td>${cellGlyph(c.b, false)}</td>`).join('')}</tr>
      <tr class="mid"><th>십신</th>${cols.map(c => `<td>${cellTen(c)}</td>`).join('')}</tr>
      <tr class="hidden-row"><th>지장간</th>${cols.map(c => `<td>${cellHidden(c)}</td>`).join('')}</tr>
    </tbody>
  </table>`;
}

function tenChipsHTML(r){
  if (!r) return '사주를 풀면 십성 구성을 함께 정리해 드립니다.';
  const items = TEN_ORDER.filter(k => r.godCount[k]).map(k => `${k} ${r.godCount[k]}`);
  return items.length
    ? `<b>십성 구성</b> — ${items.join(' · ')}`
    : '<b>십성 구성</b> — 시각을 입력하면 더 정확해집니다.';
}

function pctArray(counts){
  const total = counts.reduce((a,b) => a + b, 0);
  if (!total) return counts.map(() => 0);
  const raw = counts.map(c => c / total * 100);
  const base = raw.map(Math.floor);
  let left = 100 - base.reduce((a,b) => a + b, 0);
  const order = raw.map((v,i) => ({ i, frac: v - base[i] })).sort((a,b) => b.frac - a.frac);
  let k = 0;
  while (left > 0){ base[order[k % order.length].i]++; left--; k++; }
  return base;
}

function renderOheng(r, animate){
  const rows = $id('ohengRows');
  const total = r ? r.elements.reduce((a,b) => a + b, 0) : 0;
  const pcts = r ? pctArray(r.elements) : [0,0,0,0,0];
  let html = '';
  for (let i = 0; i < 5; i++){
    const n = r ? r.elements[i] : 0;
    const pct = pcts[i];
    const w = total ? Math.min(100, Math.max(n ? 4 : 0, pct * 2.35)) : 0;
    html += `<div class="oh-row">
      <span class="oh-badge" style="background:${EL_COLOR[i]}">${EL_NAME[i]}</span>
      <span class="oh-name">${EL_NAME[i]}(${EL_HAN[i]})</span>
      <span class="oh-track"><span class="oh-fill" data-w="${w}" style="width:${animate ? 0 : w}%;background:${EL_COLOR[i]}"></span></span>
      <span class="oh-pct">${total ? pct + '%' : '—'}</span>
    </div>`;
  }
  rows.innerHTML = html;
  $id('ohengSum').innerHTML = r ? ohengSummary(r) : '사주를 풀면 오행의 강약과 보완점을 정리해 드립니다.';
}

function ohengSummary(r){
  const el = r.elements;
  const total = el.reduce((a,b) => a + b, 0);
  if (!total) return '';
  const order = [0,1,2,3,4].sort((a,b) => el[b] - el[a]);
  const strong = order[0];
  const maxV = el[strong];
  const minV = el[order[4]];
  const names = i => `${EL_NAME[i]}(${EL_HAN[i]})`;
  const idxs = [0,1,2,3,4];
  const mins = idxs.filter(i => el[i] === minV);
  const missing = idxs.filter(i => el[i] === 0);
  let s = '';
  if (idxs.every(i => el[i] === maxV)){
    s = `다섯 기운이 모두 ${maxV}개씩 고르게 자리한 사주입니다. `;
  } else {
    s = `<b>${names(strong)}</b> 기운이 ${maxV}개로 가장 많은 사주입니다. `;
    if (missing.length){
      s += `${missing.map(names).join(' · ')} 기운이 아예 없어, 그 기운을 채워 주는 선택이 균형을 잡아 줍니다. `;
    } else if (mins.length > 1){
      s += `${mins.map(names).join(' · ')} 기운이 ${minV}개로 적은 편이라, ${EL_NAME[strong]} 기운을 살리면서 그 자리를 함께 채우면 균형이 잡힙니다. `;
    } else {
      s += `${names(mins[0])} 기운이 ${minV}개로 가장 적어, 이 기운을 채우면 흐름이 한결 부드러워집니다. `;
    }
  }
  s += `태어난 날의 나는 ${STEM_KO[r.dS]}(${STEM_H[r.dS]}) — ${ILGAN_TRAIT[r.dS]}이 중심을 잡습니다.`;
  return s;
}

/* =========================================================
   D-2. 원국 기반 해석 엔진 (6가지 기능별 해석)
   ========================================================= */
const REL_KO = { 비겁:'동료·경쟁', 인성:'배움·보호', 식상:'표현·창작', 재성:'돈·거래', 관성:'책임·조직' };
const REL_SHORT = { 비겁:'동료', 인성:'배움', 식상:'표현', 재성:'돈', 관성:'책임' };
const REL_DESC = {
  비겁:'내 힘·동료·경쟁', 인성:'배움·보호·문서', 식상:'표현·창작·활동',
  재성:'재물·거래·현실 감각', 관성:'조직·책임·명예'
};
const GODS_BY_REL = {
  비겁:['비견','겁재'], 인성:['편인','정인'], 식상:['식신','상관'],
  재성:['편재','정재'], 관성:['편관','정관']
};
const REL_PRIORITY = { 재성:0, 식상:1, 관성:2, 인성:3, 비겁:4 };
const JOB_TYPE = {
  식상:'표현·창작형', 관성:'조직·관리형', 인성:'전문·연구형', 재성:'거래·영업형', 비겁:'자립·현장형'
};
const EL_INFO = {
  0:{ color:'청록·연두·초록', dir:'동쪽', food:'신선한 채소·나물·녹차', habit:'아침 산책, 새 일 먼저 시작하기, 화분 기르기', env:'창가 자리, 나무 소재 가구', season:'봄', num:'3·8', job:'교육·기획·출판·원예·의료' },
  1:{ color:'붉은색·주황·자주', dir:'남쪽', food:'따뜻한 차·생강·붉은 과일', habit:'아침 햇볕 쬐기, 사람 만나기, 발표하기', env:'밝은 조명, 따뜻한 색 소품', season:'여름', num:'2·7', job:'방송·마케팅·영업·요식·에너지' },
  2:{ color:'황토색·베이지·노랑', dir:'중앙·남서쪽', food:'곡물·고구마·단호박·두부', habit:'규칙적인 식사와 취침, 맨발 걷기', env:'흙·도자기 소품, 정돈된 책상', season:'환절기', num:'5·10', job:'부동산·건설·중개·농업·행정' },
  3:{ color:'흰색·은색·연회색', dir:'서쪽', food:'배·도라지·견과·버섯', habit:'정리정돈, 호흡 운동, 결정 미루지 않기', env:'금속 소품, 깔끔한 수납', season:'가을', num:'4·9', job:'금융·법률·회계·제조·기술' },
  4:{ color:'검정·짙은 남색', dir:'북쪽', food:'미역·검은콩·물 충분히', habit:'7시간 수면, 명상, 기록하기', env:'조용한 방, 물소리, 어두운 침실', season:'겨울', num:'1·6', job:'연구·상담·무역·물류·IT' }
};
const EL_BRANCH_SEASON = ['겨울','봄','봄','봄','환절기','여름','여름','여름','가을','가을','가을','겨울'];

/* ---------- 어려운 명리 용어를 일상어로 바꾸는 필터 ---------- */
const PLAIN_MAP = [
  ['편관(칠살)의 강한 압박', '강한 압박'], ['편관(칠살)', '강한 압박'], ['정관격', '반듯한 책임의 틀'], ['편관격', '강한 압박의 틀'],
  ['관인상생', '배움과 책임이 이어지는 흐름'], ['살인상생', '배움으로 압박을 넘기는 흐름'], ['관살혼잡', '책임이 뒤섞이는 흐름'],
  ['상관패인', '재능으로 막힘을 뚫는 흐름'], ['상관견관', '재능이 윗사람과 부딪히는 흐름'], ['식신제살', '차분함으로 압박을 다스리는 흐름'],
  ['양인합살', '강한 힘으로 압박을 잡는 흐름'], ['편인도식', '생각이 많은 흐름'], ['인성과다', '배움·보호가 넘치는 흐름'],
  ['식상과다', '표현이 넘치는 흐름'], ['관성과다', '책임이 넘치는 흐름'], ['비겁과다', '동료·경쟁이 넘치는 흐름'],
  ['식신생재', '만들어서 파는 흐름'], ['상관생재', '재능으로 버는 흐름'], ['재다신약', '돈이 많아 지키기 어려운 흐름'],
  ['군겁쟁재', '여럿이 돈을 다투는 흐름'], ['비겁쟁재', '동료와 돈을 다투는 흐름'], ['재관쌍미', '돈과 이름이 함께 오는 흐름'],
  ['천간투출', '겉으로 드러난 기운'], ['지지삼합', '세 글자가 힘을 모은 자리'],
  ['조후 용신', '계절을 다스리는 약'], ['편관', '강한 압박'], ['정관', '반듯한 책임'],
  ['편재', '큰 거래의 돈'], ['정재', '꾸준한 돈'], ['식신', '편안한 표현'], ['상관', '톡톡 튀는 재능'],
  ['편인', '직관과 전문성'], ['정인', '배움과 보호'], ['비견', '동료의 힘'], ['겁재', '경쟁과 승부'],
  ['관성(官星)', '책임·조직'], ['관성', '책임·조직의 기운'], ['인성(印星)', '배움·보호'], ['인성', '배움·보호의 기운'],
  ['재성(財星)', '돈'], ['재성(妻星)', '인연'], ['재성(夫星)', '인연'], ['재성', '돈·결과의 기운'],
  ['식상', '표현·창작의 기운'], ['비겁', '동료·경쟁의 기운'],
  ['용신', '약이 되는 기운'], ['희신', '거들어 주는 기운'], ['기신', '과하면 탈이 나는 기운'],
  ['구신', '길을 막는 기운'], ['한신', '무난한 기운'],
  ['조후급박', '계절의 결이 급함'], ['조후', '계절의 결'], ['조열', '뜨겁고 마른'], ['한랭', '차고 습한'], ['한습', '차고 습한'],
  ['격국', '사주의 큰 틀'], ['일간', '나'], ['월령', '계절의 힘'], ['십성', '기운의 이름'], ['십신', '기운의 이름'],
  ['월지', '태어난 달'], ['일지', '배우자 자리'], ['년지', '집안 자리'], ['시지', '말년 자리'],
  ['천간', '겉의 글자'], ['원국', '여덟 글자'],
  ['세운', '그 해의 기운'], ['대운', '10년 흐름'], ['충(沖)', '부딪힘'], ['형(刑)', '서로 깎는 기운'],
  ['파(破)', '금이 가는 기운'], ['해(害)', '서운함'], ['원진(怨嗔)', '묘한 앙금'],
  ['공망', '비어 있는 자리'], ['역마살', '움직이는 별'], ['역마', '움직이는 기운'], ['화개살', '깊이 파고드는 별'],
  ['12운성', '기운의 결']
];
function plainText(t){
  if (t === null || t === undefined) return t;
  let x = String(t);
  for (let i = 0; i < PLAIN_MAP.length; i++){
    if (x.indexOf(PLAIN_MAP[i][0]) >= 0) x = x.split(PLAIN_MAP[i][0]).join(PLAIN_MAP[i][1]);
  }
  return x;
}
function plainIlju(il){
  if (!il) return il;
  const o = Object.assign({}, il);
  ['core', 'wealth', 'love', 'advice'].forEach(k => { if (o[k]) o[k] = plainText(o[k]); });
  return o;
}

function lastKoChar(s){
  const t = String(s).replace(/<[^>]+>/g, '');
  for (let i = t.length - 1; i >= 0; i--){
    const c = t.charCodeAt(i);
    if (c >= 0xAC00 && c <= 0xD7A3) return t[i];
  }
  return '';
}
function josa(s, withBatchim, withoutBatchim){
  const ch = lastKoChar(s);
  if (!ch) return withoutBatchim;
  return (ch.charCodeAt(0) - 0xAC00) % 28 !== 0 ? withBatchim : withoutBatchim;
}
function elRel(myEl, el){
  if (el === myEl) return '비겁';
  if (el === (myEl + 4) % 5) return '인성';
  if (el === (myEl + 1) % 5) return '식상';
  if (el === (myEl + 2) % 5) return '재성';
  return '관성';
}
function elRoleText(myEl, el){
  const g = elRel(myEl, el);
  return `${EL_NAME[el]}(${EL_HAN[el]})${josa(EL_NAME[el], '은', '는')} 내 일간 기준 <b>${g}</b> — ${REL_DESC[g]}`;
}
function hEl(i){ return `${EL_NAME[i]}(${EL_HAN[i]})`; }
/* 숫자 읽기 받침에 맞는 조사 (1·3·6·7·8·10 → 을, 2·4·5·9 → 를) */
function numJosa(numStr){
  const last = String(numStr).split('·').pop().trim();
  const n = Number(last);
  return [1,3,6,7,8,10].indexOf(n) >= 0 ? '을' : '를';
}

/* 원국 → 해석 데이터 */
function analyse(r, meta){
  const de = STEM_EL[r.dS];
  /* ---- 정밀 명리 데이터 (60갑자 일주 · 일간×월지 120격국 · 신살) ---- */
  const PD = (typeof window !== 'undefined' && window.SAJU_PRECISION_DATA) || null;
  const ilju = PD ? plainIlju(PD.getIlju(r.stems[2], r.branches[2])) : null;
  const wolji = PD ? PD.getWolji(r.dS, r.mB) : null;
  const sinsal = PD ? PD.sinsalOf(r.stems, r.branches) : null;
  const gender = (meta && meta.gender) || '남';
  const W = [1.0, 1.2, 1.3, 3.0, 1.6, 1.0, 1.2];
  const items = [
    { k:'년간', el:STEM_EL[r.stems[0]], w:W[0] },
    { k:'년지', el:BRANCH_EL[r.branches[0]], w:W[1] },
    { k:'월간', el:STEM_EL[r.stems[1]], w:W[2] },
    { k:'월지', el:BRANCH_EL[r.branches[1]], w:W[3] },
    { k:'일지', el:BRANCH_EL[r.branches[2]], w:W[4] }
  ];
  if (r.stems[3] !== null) items.push({ k:'시간', el:STEM_EL[r.stems[3]], w:W[5] });
  if (r.branches[3] !== null) items.push({ k:'시지', el:BRANCH_EL[r.branches[3]], w:W[6] });

  const grp = { 비겁:0, 인성:0, 식상:0, 재성:0, 관성:0 };
  items.forEach(it => { it.g = elRel(de, it.el); grp[it.g] += it.w; });

  const sup = grp.비겁 + grp.인성;
  const drn = grp.식상 + grp.재성 + grp.관성;
  let strength = sup / (sup + drn);
  let level = strength >= 0.55 ? '신강' : strength <= 0.45 ? '신약' : '중화';

  const mEl = BRANCH_EL[r.branches[1]];
  const dEl = BRANCH_EL[r.branches[2]];
  const deukryeong = (mEl === de || (mEl + 1) % 5 === de);
  const deukji = (dEl === de || (dEl + 1) % 5 === de);

  const cnt = r.elements;
  const byCount = a => a.slice().sort((x, y) => cnt[x] - cnt[y] || REL_PRIORITY[elRel(de, x)] - REL_PRIORITY[elRel(de, y)]);
  let yong, yong2, avoid;
  if (level === '신강'){
    const cand = byCount([(de + 1) % 5, (de + 2) % 5, (de + 3) % 5]);
    yong = cand[0]; yong2 = cand[1];
    avoid = grp.인성 >= grp.비겁 ? (de + 4) % 5 : de;
  } else if (level === '신약'){
    const cand = byCount([(de + 4) % 5, de]);
    yong = cand[0]; yong2 = cand[1];
    avoid = grp.관성 >= grp.재성 ? (de + 3) % 5 : (de + 2) % 5;
  } else {
    const cand = byCount([0, 1, 2, 3, 4]);
    yong = cand[0]; yong2 = cand[1];
    avoid = [0, 1, 2, 3, 4].slice().sort((x, y) => cnt[y] - cnt[x])[0];
  }

  /* ===== v3 코어 통일 (2026-12-10) =====
     17대 핵심·6단계·A4 리포트가 모두 같은 용신·기신·강약을 쓰도록
     saju_core_v3.js 의 판정으로 값을 덮어쓴다. */
  let v3 = null;
  try {
    if (typeof window !== 'undefined' && window.SAJU_CORE_V3) {
      v3 = window.SAJU_CORE_V3.analyze({
        dS: r.dS, yS: r.yS, mS: r.mS, mB: r.mB,
        stems: r.stems, branches: r.branches, solar: r.solar || null, gender
      }, { gender, nowYear: (new Date()).getFullYear() });
    }
  } catch (e) { v3 = null; }
  if (v3 && v3.Y) {
    yong = v3.Y.yong; yong2 = v3.Y.hee; avoid = v3.Y.gi;
    strength = v3.S.pct;
    level = (v3.S.level === '신강' || v3.S.level === '중화신강') ? '신강'
      : v3.S.level === '신약' ? '신약' : '중화';
  }

  const strongEl = [0, 1, 2, 3, 4].slice().sort((x, y) => cnt[y] - cnt[x])[0];
  const weakEl = [0, 1, 2, 3, 4].slice().sort((x, y) => cnt[x] - cnt[y])[0];
  const missing = [0, 1, 2, 3, 4].filter(i => cnt[i] === 0);

  const relCount = {};
  let relTotal = 0;
  Object.keys(GODS_BY_REL).forEach(k => {
    relCount[k] = GODS_BY_REL[k].reduce((s, g) => s + (r.godCount[g] || 0), 0);
    relTotal += relCount[k];
  });
  const domRel = Object.keys(relCount).sort((a, b) => relCount[b] - relCount[a])[0];

  /* 세운·월운 (오늘 기준) */
  const now = new Date();
  const cur = computeSaju({ y:now.getFullYear(), m:now.getMonth() + 1, d:now.getDate(), h:12, mi:0, hourUnknown:true, lateZi:false });
  const yGodS = tenGod(r.dS, cur.yS);
  const yGodB = tenGod(r.dS, BRANCH_MAIN[cur.yB]);
  const yElS = STEM_EL[cur.yS], yElB = BRANCH_EL[cur.yB];
  const yRole = elRel(de, yElS);
  const mGodS = tenGod(r.dS, cur.mS);
  const mGodB = tenGod(r.dS, BRANCH_MAIN[cur.mB]);
  const mStemEl = STEM_EL[cur.mS];
  const mRole = elRel(de, mStemEl);

  const jae = (r.godCount['편재'] || 0) + (r.godCount['정재'] || 0);
  const sik = (r.godCount['식신'] || 0) + (r.godCount['상관'] || 0);
  const gwan = (r.godCount['편관'] || 0) + (r.godCount['정관'] || 0);
  const inSung = (r.godCount['편인'] || 0) + (r.godCount['정인'] || 0);
  const biGyeop = (r.godCount['비견'] || 0) + (r.godCount['겁재'] || 0);

  /* 원국 8자 정밀 통변 (12운성·구도·합충·신살·대운) */
  const wg = (typeof buildWonguk === 'function')
    ? buildWonguk(r, { level, yong, yong2, avoid, gender, now })
    : null;

  return {
    r, meta, de, gender, items, grp, strength, level, deukryeong, deukji,
    mEl, dEl, yong, yong2, avoid, strongEl, weakEl, missing,
    relCount, relTotal, domRel, jae, sik, gwan, inSung, biGyeop,
    cur, yGodS, yGodB, yElS, yElB, yRole, mGodS, mGodB, mStemEl, mRole,
    spouseEl:dEl, spouseGod:r.gods.day.branch,
    pd:PD, ilju, wolji, sinsal, wg, v3
  };
}

function verdictHTML(label, text){
  return `<div class="verdict"><span class="vk">${label}</span><p>${text}</p></div>`;
}
function pcardHTML(n, title, body){
  return `<div class="pcard"><h5><span class="n">${n}</span>${title}</h5>${body}</div>`;
}
function chipsHTML(arr){
  return `<div class="sum-chips">${arr.map(c => `<span class="sum-chip${c.hot ? ' hot' : ''}">${c.label ? `<span>${c.label}</span>` : ''}${c.text}</span>`).join('')}</div>`;
}
function gaugeHTML(label, pct, val){
  return `<div class="gauge"><span class="g-label">${label}</span><span class="g-track"><span class="g-fill" data-w="${pct}%" style="width:${pct}%"></span></span><span class="g-val">${val}</span></div>`;
}
function paneMore(topic, label){
  return `<button class="pane-more" type="button" onclick="askQuick('${topic}','${label}')">AI 상담에 이어서 묻기<svg viewBox="0 0 24 24"><path d="M4 12h15"/><path d="M13.5 6.5 19.5 12l-6 5.5"/></svg></button>`;
}
function positionsOf(r, names){
  const map = [
    ['년간', r.gods.year.stem], ['월간', r.gods.month.stem], ['시간', r.gods.hour.stem],
    ['년지', r.gods.year.branch], ['월지', r.gods.month.branch], ['일지', r.gods.day.branch], ['시지', r.gods.hour.branch]
  ];
  return map.filter(([, v]) => names.includes(v)).map(([k]) => k);
}
function posText(pos){
  if (!pos.length) return '천간·지지에 드러난 자리가 없습니다';
  const toPillar = p => p.startsWith('년') ? '년주' : p.startsWith('월') ? '월주' : p === '일지' ? '일지' : '시주';
  const desc = { 년주:'집안·초년의 환경', 월주:'사회 초년·직장', '일지':'내 자리(배우자궁)', 시주:'말년·자녀·투자' };
  const groups = ['년주','월주','일지','시주'].filter(k => pos.some(p => toPillar(p) === k));
  return groups.map(g => `${g} — ${desc[g]}`).join(' · ');
}
function levelText(a){
  const p = Math.round(a.strength * 100);
  if (a.level === '신강')
    return `나를 받쳐 주는 힘(곁의 사람·배움·환경)이 <b>${p}%</b>로 큰 편입니다. 밀고 나가는 힘이 세서 결정이 빠른 대신, 한 방향으로 과하게 몰리기 쉽습니다. 그 힘을 밖으로 쓰는 일에서 성과가 납니다.`;
  if (a.level === '신약')
    return `나를 받쳐 주는 힘(곁의 사람·배움·환경)이 <b>${p}%</b>로 얇은 편입니다. 혼자 밀어붙이기보다 배움·사람·시스템의 도움을 받을 때 실력이 두 배로 나옵니다. 무리한 확장보다 내실이 유리합니다.`;
  return `나를 받쳐 주는 힘이 <b>${p}%</b>로 균형을 이룹니다. 한쪽으로 치우치지 않아 어떤 환경에도 적응이 빠르고, 필요한 기운을 스스로 채우는 힘이 있습니다.`;
}

/* ---------- ⓪ 정밀 명리 렌더 — 일주 · 계절 · 별 ---------- */
const ICON_QUILL = '<svg viewBox="0 0 24 24"><path d="M4.4 19.6c2.8-.2 4.6-.9 6-2.3 1.9-1.9 3-4.5 4.3-7 1-2 2.1-3.6 3.5-4.8"/><path d="M4.4 19.6c3.2.2 5.8-.7 7.7-2.6"/><path d="M15.4 3.5c1.9-.4 3.6.3 3.6.3s.7 1.7.3 3.6"/></svg>';

function iljuPlateHTML(a, withAdvice){
  const il = a.ilju;
  if (!il) return '';
  const adv = (withAdvice === undefined) ? true : !!withAdvice;
  return `<div class="ilju-plate">
    <div class="ip-top">
      <div class="ip-seal">${il.hanja}</div>
      <div class="ip-title">
        <div class="ip-kicker">60갑자 일주</div>
        <div class="ip-name">${il.name}<small>(${il.hanja})</small> 일주</div>
        <div class="ip-animal">${il.animal}</div>
      </div>
    </div>
    <p class="ip-core">${il.core}</p>
    ${adv ? `<div class="ip-advice">${ICON_QUILL}<span>${il.advice}</span></div>` : ''}
  </div>`;
}

function woljiCardHTML(a, num){
  const w = a.wolji, r = a.r;
  if (!w) return '';
  const bi = r.branches[1];
  return pcardHTML(num, `태어난 달이 정하는 결 — ${w.key}`,
    `<p>태어난 달 <b>${BRANCH_KO[bi]}(${BRANCH_H[bi]})</b>${josa(BRANCH_KO[bi], '은', '는')} <b>${w.season}</b>의 자리이고, 그 계절의 온도는 <b>${['한랭', '한습', '서늘'].indexOf(w.joohu) >= 0 ? '차고 서늘함' : ['조열', '건조', '조고'].indexOf(w.joohu) >= 0 ? '뜨겁고 마름' : '열과 습이 함께 있음'}</b>입니다. 이 계절이 나에게 ${w.deungnyeong === '득령' || w.deungnyeong === '득령(得令)' ? '힘을 실어 주는 자리' : '힘을 빼는 자리'}입니다.</p>` +
    `<p>${w.summary}</p>` +
    `<p><b>나에게 약이 되는 기운</b> — ${w.yongsin}</p>` +
    `<p class="wol-tip">${w.tip}</p>`);
}

const SINSAL_VIEW = [
  { k:'cheoneul', cls:'good' },
  { k:'yeokma',   cls:'move' },
  { k:'dohwa',    cls:'love' },
  { k:'hwagae',   cls:'deep' }
];

function sinsalBlockHTML(a){
  const s = a.sinsal, PD = a.pd;
  if (!s || !PD) return '';
  const rows = [];
  SINSAL_VIEW.forEach(v => {
    const hits = s[v.k] || [];
    if (!hits.length) return;
    const d = PD.sinsal[v.k];
    const where = hits.map(h => `${h.pillar}지 ${h.branch}`).join(' · ');
    const pos = hits.length <= 2
      ? hits.map(h => `${h.pillar}지 — ${d.byPillar[h.pillar]}`).join('<br>')
      : '';
    rows.push(`<div class="sinsal-row">
      <div class="sb-head">
        <span class="sinsal-badge sb-${v.cls}">${d.name}<small>${d.hanja}</small></span>
        <span class="sb-where">${where}</span>
        <span class="sb-kind">${d.kind}</span>
      </div>
      <p>${d.modern}</p>
      ${pos ? `<p class="sb-pos">${pos}</p>` : ''}
    </div>`);
  });
  const gm = s.gongmang;
  if (gm && gm.hits && gm.hits.length){
    const d = PD.sinsal.gongmang;
    rows.push(`<div class="sinsal-row">
      <div class="sb-head">
        <span class="sinsal-badge sb-empty">${d.name}<small>${d.hanja}</small></span>
        <span class="sb-where">${gm.ilju} 일주 순의 ${gm.branches.join('·')} 중 ${gm.hits.map(h => `${h.pillar}지 ${h.branch}`).join(' · ')}</span>
        <span class="sb-kind">${d.kind}</span>
      </div>
      <p>${d.modern}</p>
    </div>`);
  }
  const cnt = rows.length;
  const body = cnt
    ? `<div class="sinsal-grid">${rows.join('')}</div>`
    : `<p class="sinsal-none">도움을 주는 귀인별, 움직이는 별, 사람을 끄는 별 어느 것도 또렷이 걸리지 않았습니다. 별이 없다는 것은 삶이 밋밋하다는 뜻이 아니라, 별의 이름표 없이 여덟 글자 자체의 힘으로 흐르는 사주라는 뜻입니다. 위 일주와 조후의 기질이 이 사주의 중심축입니다.</p>`;
  return `<div class="sinsal-wrap">
    <div class="sinsal-head"><h5>타고난 별 · 귀인</h5><span class="sh-cnt">${cnt}종</span></div>
    ${body}
    <p class="basis-note" style="margin-top:9px;">※ 신살은 길흥을 단정하는 도구가 아니라 사주의 구조를 보조하는 이름표로 읽었습니다. 붙은 자리(년·월·일·시)와 다른 글자와의 합·충에 따라 작용이 달라집니다.</p>
  </div>`;
}

/* 다른 탭에 결합하는 일주 한 줄 카드 */
function iljuNoteHTML(a, title, text, bridge){
  const il = a.ilju;
  if (!il || !text) return '';
  return `<div class="pcard pcard-ilju">
    <h5>${title}<span class="hp-ilju">${il.name} ${il.hanja} 일주</span></h5>
    <p>${text}</p>
    ${bridge ? `<p>${bridge}</p>` : ''}
  </div>`;
}

/* 오행 보완 탭 — 월지 조후 용신과 규칙 계산의 조화 */
function woljiCareHTML(a){
  const w = a.wolji;
  if (!w) return '';
  const yName = EL_NAME[a.yong];
  const yText = `${w.yongsin || ''} ${w.summary || ''}`;
  const hit = yText.indexOf(yName) >= 0;
  const bridge = hit
    ? `태어난 계절이 권하는 기운과 아래 규칙으로 계산한 <b>${hEl(a.yong)}</b>가 같은 방향을 가리킵니다. 두 계산이 겹치는 만큼 <b>${hEl(a.yong)}</b>${josa(EL_NAME[a.yong], '을', '를')} 먼저 채우면 됩니다.`
    : `태어난 계절이 권하는 기운과 다섯 기운 개수로 고른 <b>${hEl(a.yong)}</b>${josa(EL_NAME[a.yong], '은', '는')} 조금 다릅니다. 계절의 기후를 다스리는 쪽을 먼저 두고, ${hEl(a.yong)}${josa(EL_NAME[a.yong], '을', '를')} 생활 습관으로 함께 채우면 균형이 잡힙니다.`;
  return `<div class="pcard pcard-ilju">
    <h5>태어난 달이 말하는 보완<span class="hp-ilju">${w.key}</span></h5>
    <p>${['한랭', '한습', '서늘', '습윤'].indexOf(w.joohu) >= 0 ? '몸이 차고 서늘한 계절에 태어나, 몸을 데우는 기운이 약이 됩니다.' : ['조열', '건조', '조고'].indexOf(w.joohu) >= 0 ? '몸에 열이 오르고 마른 계절에 태어나, 열을 식히는 기운이 약이 됩니다.' : '열과 습이 함께 있는 계절에 태어나, 비우고 말리는 기운이 약이 됩니다.'}</p>
    <p><b>계절이 권하는 기운</b> — ${a.wg && a.wg.joohu ? hEl(a.wg.joohu.need) : hEl(a.yong)}</p>
    <p class="wol-tip">${w.tip}</p>
    <p style="margin-top:7px;">${bridge}</p>
  </div>`;
}

/* ---------- ① 총운 · 원국 (기본 : 결론·십성·오행·일주 요약 / 정회원 : 정밀 통변) ---------- */
function coreVerdictText(a){
  const r = a.r, de = a.de;
  return `태어난 날의 나는 <b>${STEM_KO[r.dS]}(${STEM_H[r.dS]})</b>, 나를 받쳐 주는 힘은 <b>${Math.round(a.strength * 100)}%</b>. 나에게 약이 되는 기운은 <b>${hEl(a.yong)}</b>, 과해지면 탈이 나는 기운은 <b>${hEl(a.avoid)}</b>입니다. ${ILGAN_TRAIT[r.dS]}으로 승부하는 사주입니다.`;
}

function coreChipsData(a){
  const r = a.r, de = a.de, il = a.ilju;
  const chips = [];
  if (il) chips.push({ label:'일주', text:`${il.name}(${il.hanja})`, hot:true });
  chips.push(
    { label:'태어난 날', text:`${STEM_KO[r.dS]}(${STEM_H[r.dS]})` },
    { label:'받쳐 주는 힘', text:`${Math.round(a.strength * 100)}%`, hot:true },
    { label:'계절의 힘', text:a.deukryeong ? '받는 편' : '스스로 서야' },
    { label:'약이 되는 기운', text:hEl(a.yong), hot:true },
    { label:'과하면 탈 나는 기운', text:hEl(a.avoid) }
  );
  return chips;
}

function coreFreeHTML(a){
  return verdictHTML('총운 결론', coreVerdictText(a)) +
    chipsHTML(coreChipsData(a)) +
    iljuPlateHTML(a, memberIsMember());
}
function coreDeepHTML(a){
  const r = a.r, de = a.de;
  const mBranch = `${BRANCH_KO[r.branches[1]]}${hEl(a.mEl)}`;
  const deuk = a.deukryeong
    ? `태어난 달 <b>${mBranch}</b>의 기운이 나를 밀어 올려 주는 자리입니다. 계절의 힘을 받아 뿌리가 단단합니다.`
    : `태어난 달 <b>${mBranch}</b>의 기운은 나를 밀어 올려 주지 않습니다. 환경의 압력을 이겨 내는 힘이 필요합니다.`;
  return (
    woljiCardHTML(a, 1) +
    pcardHTML(2, '타고난 중심축', `<p>${STEM_KO[r.dS]} — <b>${ILGAN_TRAIT[r.dS]}</b>${josa(ILGAN_TRAIT[r.dS], '을', '를')} 타고났습니다. ${EL_TRAIT[de]}${josa(EL_TRAIT[de], '이', '가')} 필요한 자리에서 강점이 드러납니다.</p><p>${levelText(a)}</p>`) +
    pcardHTML(3, '계절과 자리의 힘', `<p>${deuk}</p><p>배우자 자리 <b>${BRANCH_KO[r.branches[2]]}(${EL_HAN[a.dEl]})</b>${josa(BRANCH_KO[r.branches[2]], '은', '는')} ${a.deukji ? '나를 받쳐 주는 자리라 내 자리가 든든합니다.' : '나를 받쳐 주지 않는 자리라, 내 자리에서 힘을 쓰는 편이 좋습니다.'}</p>`) +
    pcardHTML(4, '다섯 기운의 균형',
      `<p>가장 강한 기운은 <b>${hEl(a.strongEl)} ${r.elements[a.strongEl]}개</b>, 가장 약한 기운은 <b>${hEl(a.weakEl)} ${r.elements[a.weakEl]}개</b>입니다.` +
      (a.missing.length ? ` <span class="hl">${a.missing.map(hEl).join(' · ')} 기운이 아예 없습니다.</span>` : ' 다섯 기운이 모두 있습니다.') + `</p>` +
      `<p>그래서 지금 가장 필요한 기운은 <b>${hEl(a.yong)}</b>, 이어서 <b>${hEl(a.yong2)}</b>입니다. 반대로 <b>${hEl(a.avoid)}</b>${josa(EL_NAME[a.avoid], '이', '가')} 과해지면 균형이 무너집니다.</p>`) +
    `<p class="basis-note" style="margin-top:12px;">※ 위 판정은 여덟 글자의 다섯 기운 개수와 태어난 계절을 규칙으로 계산한 결과입니다.${a.meta && a.meta.hourUnknown ? ' 태어난 시간 미상이라 시주를 제외하고 계산했습니다.' : ''}</p>` +
    sinsalBlockHTML(a)
  );
}

/* ---------- ② 재물 · 사업운 ---------- */
function moneyVerdictText(a){
  const r = a.r;
  const pyeon = r.godCount['편재'] || 0, jeong = r.godCount['정재'] || 0;
  const jae = a.jae;
  if (a.level === '신강' && jae >= 2)
    return `돈의 별이 <b>${jae}개</b>(큰 거래 ${pyeon} · 꾸준한 돈 ${jeong})이고, 스스로 미는 힘도 세서 <b>돈을 감당하는 힘이 있습니다</b>. 벌고 지키는 힘이 함께 있는 <b>그릇이 큰 사주</b>입니다.`;
  if (a.level === '신강' && jae <= 1)
    return `돈의 별은 <b>${jae}개</b>로 많지 않지만, 스스로 미는 힘이 세서 <b>한 번 잡은 돈을 지키는 힘</b>이 강합니다. 넓게 벌리기보다 한 우물을 깊게 파는 방식이 맞습니다.`;
  if (a.level === '신약' && jae >= 2)
    return `돈의 별은 <b>${jae}개</b>로 많은데 나를 받쳐 주는 힘이 얇습니다. <b>돈이 커지면 감당이 벅차</b> 지출과 부채로 새기 쉬우니, 버는 것보다 <b>고정수입과 관리</b>에 집중해야 합니다.`;
  if (a.level === '신약' && jae <= 1)
    return `돈의 별은 <b>${jae}개</b>, 나를 받쳐 주는 힘은 얇은 편입니다. 직접 벌기보다 <b>전문성과 평판을 따라 돈이 붙는 유형</b>이라, 실력이 곧 수입이 됩니다.`;
  return `돈의 별 <b>${jae}개</b>, 나를 받쳐 주는 힘은 균형입니다. 버는 힘과 지키는 힘이 함께 있어 <b>무리하지 않는 선에서 꾸준히 쌓는 돈</b>이 맞습니다.`;
}

function moneyHTML(a){
  const r = a.r, de = a.de;
  const pyeon = r.godCount['편재'] || 0, jeong = r.godCount['정재'] || 0;
  const jae = a.jae;
  const pos = positionsOf(r, ['편재', '정재']);
  const verdictTxt = moneyVerdictText(a);

  const flow = a.level === '신강'
    ? `스스로 미는 힘이 세니, 그 힘을 <b>행동</b>과 <b>거래</b>로 바꿔야 돈이 됩니다. 생각만 하고 미루면 돈이 흐르지 않습니다.`
    : `나를 받쳐 주는 힘이 얇으니, <b>전문성과 자격</b>을 먼저 세우고 그 위에 <b>수입</b>을 얹는 순서가 안전합니다.`;

  const moneyBridge = a.level === '신강'
    ? '지금의 힘으로 이 통로를 밀면 성과가 빨리 납니다. 다만 벌이는 힘이 센 만큼 지키는 구조(고정수입·적립)를 함께 두세요.'
    : a.level === '신약'
      ? '나를 받쳐 주는 힘이 얇으니 통로를 무리하게 넓히기보다, 하나를 골라 실력으로 굳힌 뒤 확장하는 편이 안전합니다.'
      : '버는 힘과 지키는 힘이 균형이라, 한 우물을 정해 꾸준히 쌓는 방식이 맞습니다.';

  return (
    verdictHTML('재물 결론', verdictTxt) +
    chipsHTML([
      { label:'돈의 별', text:`${jae}개 (큰 거래 ${pyeon} · 꾸준한 돈 ${jeong})`, hot:true },
      { label:'돈이 도는 곳', text:hEl(a.strongEl) },
      { label:'약이 되는 기운', text:hEl(a.yong) },
      { label:'조심할 기운', text:hEl(a.avoid) }
    ]) +
    pcardHTML(1, '돈이 들어오는 통로 — 어디서 돈이 나오는가',
      `<p>가장 강한 <b>${hEl(a.strongEl)}</b> 기운이 돈이 들어오는 통로입니다. ${EL_TRAIT[a.strongEl]}${josa(EL_TRAIT[a.strongEl], '이', '가')} 필요한 일 — <b>${EL_INFO[a.strongEl].job}</b> 분야에서 성과가 빨리 납니다.</p>` +
      `<p>${flow}</p>`) +
    iljuNoteHTML(a, '일주 물상으로 본 재물', a.ilju && a.ilju.wealth, moneyBridge) +
    pcardHTML(2, '돈의 별이 놓인 자리',
      (pos.length
        ? `<p>돈의 별이 드러난 자리: <b>${posText(pos)}</b>.</p>`
        : `<p>돈의 별이 겉으로 드러난 자리가 없습니다.</p>`) +
      `<p>${pos.includes('월지') ? '태어난 달 자리에 돈의 별이 있으면 <b>직장·사업 초반부터 돈이 도는 구조</b>라 사회생활이 돈의 중심입니다. ' : ''}${pos.includes('일지') ? '배우자 자리에 돈의 별이 있으면 <b>배우자·내 사업장이 돈과 직결</b>됩니다. ' : ''}${pos.includes('시지') || pos.includes('시간') ? '말년 자리에 돈의 별이 있으면 <b>후반으로 갈수록 돈이 커지는</b> 흐름입니다.' : ''}${!pos.length ? '돈의 별이 겉으로 드러나지 않아 <b>실력과 평판 뒤에 돈이 따라오는</b> 유형입니다.' : ''}</p>`) +
    pcardHTML(3, '사업과 직장 — 어느 쪽이 맞나',
      `<p>${a.sik >= a.gwan
        ? `표현·창작의 기운(${a.sik})이 책임·조직(${a.gwan})보다 많아 <b>사업·독립·전문직</b> 쪽에 적성이 있습니다. 내 방식으로 만들어 팔 때 돈이 커집니다.`
        : `책임·조직의 기운(${a.gwan})이 표현·창작(${a.sik})보다 많아 <b>조직·직장</b>에서 안정적으로 쌓는 쪽이 맞습니다. 책임과 신뢰가 곧 돈이 됩니다.`}</p>` +
      `<p>돈의 별 ${jae}개 · 표현의 기운 ${a.sik}개 조합은 ${(jae >= 1 && a.sik >= 1) ? '<b>만들어서 파는 구조가 살아있는</b> 조합입니다.' : '돈이 직접 나오는 구조가 아니므로 <b>월급·고정수입·전문 수수료</b>처럼 정해진 통로를 만드는 것이 유리합니다.'}</p>`) +
    pcardHTML(4, '돈이 새는 곳',
      `<p><b>${hEl(a.avoid)}</b> 기운이 과해질 때 지출·충동·인간관계 비용이 커집니다. ${a.avoid === de ? '내 고집대로 밀다가 손실이 나지 않도록, 큰 지출 전 하루만 묵혀 두세요.' : '이 기운에 해당하는 소비(취미·모임·투기)를 줄이면 새는 돈이 눈에 띄게 줄어듭니다.'}</p>` +
      `<p>${a.missing.length ? `<span class="hl">${a.missing.map(hEl).join(' · ')} 기운이 없어</span> 그 자리의 돈 통로가 비어 있습니다. 이 기운의 색·방위·습관을 채우면 돈을 감당하는 힘이 커집니다.` : '다섯 기운이 모두 있어 벌어들인 것을 지키는 힘도 갖췄습니다.'}</p>`) +
    pcardHTML(5, `${a.cur.sajuYear}년 돈의 흐름`,
      `<p>${a.cur.sajuYear}년은 <b>${a.yGodS}</b>·<b>${a.yGodB}</b>의 기운이 들어오는 해입니다. ${yearMoneyLine(a)}</p>`) +
    paneMore('money', '재물운')
  );
}

function yearMoneyLine(a){
  const g = [a.yGodS, a.yGodB];
  const hasJae = g.includes('편재') || g.includes('정재');
  const hasGwan = g.includes('편관') || g.includes('정관');
  const hasSik = g.includes('식신') || g.includes('상관');
  if (hasJae) return a.level === '신약'
    ? '재성 기운이 들어와 <b>수입의 문이 열리지만</b>, 신약이라 크게 걸기보다 <b>작게 시험하고 회수</b>하는 방식이 맞습니다.'
    : '<b>재물이 직접 움직이는 해</b>입니다. 계약·판매·투자 검토를 미루지 말고 상반기에 승부를 거세요.';
  if (hasGwan) return '<b>책임·계약·직장</b> 이슈로 재물이 따라오는 해입니다. 안정적인 소득은 늘지만 지출도 함께 늘어납니다.';
  if (hasSik) return '<b>새 수입원·부업·콘텐츠</b>가 열리는 해입니다. 벌이는 쪽보다 <b>새 통로를 만드는</b> 데 쓰면 다음 해에 결실이 납니다.';
  return '<b>재물은 크게 요동치지 않는 해</b>입니다. 지출 구조를 정리하고 저축·관리에 집중하면 내실이 커집니다.';
}

/* ---------- ③ 직업 · 적성운 ---------- */
function jobVerdictText(a){
  const rel = a.relCount, total = a.relTotal || 1;
  const dom = a.domRel;
  const pct = Math.round(rel[dom] / total * 100);
  const domName = JOB_TYPE[dom];
  return `<b>${REL_KO[dom]}</b> 쪽 기운이 <b>${rel[dom]}개(${pct}%)</b>로 가장 두터운 <b>${domName}</b>입니다. ${REL_DESC[dom]}${josa(REL_DESC[dom], '이', '가')} 일의 중심축이고, ${hEl(a.strongEl)} 기운을 쓰는 일에서 성과가 납니다.`;
}

function jobHTML(a){
  const rel = a.relCount, total = a.relTotal || 1;
  const dom = a.domRel;
  const pct = Math.round(rel[dom] / total * 100);
  const domName = JOB_TYPE[dom];
  const verdictTxt = jobVerdictText(a);

  const fieldList = [];
  fieldList.push(`<li><b>${EL_INFO[a.strongEl].job}</b> — 가장 강한 ${hEl(a.strongEl)} 기운을 그대로 쓰는 분야</li>`);
  if (a.de !== a.strongEl) fieldList.push(`<li><b>${EL_INFO[a.de].job}</b> — 타고난 성향 ${EL_NAME[a.de]} 기운과 맞는 분야</li>`);
  fieldList.push(`<li><b>${dom === '식상' ? '기획·콘텐츠·전문기술·1인 사업' : dom === '관성' ? '관리·공공·법무·대기업 조직' : dom === '인성' ? '연구·교육·자격 전문직' : dom === '재성' ? '영업·금융·유통·중개' : '자영업·현장직·영업·스포츠'}</b> — ${REL_KO[dom]} 기운이 많은 사람에게 맞는 역할</li>`);
  fieldList.push(`<li><b>${EL_INFO[a.yong].job}</b> — 모자란 ${hEl(a.yong)} 기운을 채워 주는 분야</li>`);

  const badEnv = a.avoid === a.de
    ? '내 고집이 그대로 통하는 1인 체제보다, 피드백이 오는 조직·파트너 구조가 안전합니다.'
    : `${hEl(a.avoid)} 기운이 강한 환경(속도만 앞선 곳, 정리되지 않은 조직)에서는 에너지가 새기 쉽습니다.`;

  return (
    verdictHTML('직업 결론', verdictTxt) +
    chipsHTML([
      { label:'기질', text:domName, hot:true },
      { label:'중심 기운', text:`${REL_KO[dom]} ${rel[dom]}개` },
      { label:'유망 기운', text:hEl(a.strongEl) },
      { label:'약이 되는 기운', text:hEl(a.yong) }
    ]) +
    pcardHTML(1, '일에 쓰는 기운 — 무엇이 나를 움직이는가',
      [['식상', '표현·창작'], ['관성', '조직·책임'], ['인성', '배움·전문'], ['재성', '거래·돈'], ['비겁', '자립·경쟁']]
        .map(([k, d]) => gaugeHTML(`${REL_KO[k]} ${d}`, Math.round(rel[k] / total * 100), `${rel[k]}`)).join('') +
      `<p style="margin-top:8px;">${dom === '식상' ? '내 재능을 직접 드러내는 일에서 강점이 살아납니다.' : dom === '관성' ? '책임과 신뢰를 쌓는 자리에서 인정받습니다.' : dom === '인성' ? '배우고 파고드는 힘이 직업의 무기가 됩니다.' : dom === '재성' ? '숫자와 거래를 다루는 감각이 뛰어납니다.' : '내 힘으로 밀고 나가는 추진력이 강점입니다.'}</p>`) +
    pcardHTML(2, '유망 분야 — 이쪽으로 방향을 잡으세요',
      `<ul>${fieldList.join('')}</ul>`) +
    pcardHTML(3, '맞지 않는 환경',
      `<p>${badEnv}</p><p>${a.level === '신약' ? '특히 <b>혼자 모든 책임을 지는 자리</b>는 오래 버티기 어렵습니다. 역할이 나뉜 조직이 유리합니다.' : '반대로 <b>결정권이 없는 자리</b>에 오래 있으면 답답함이 커집니다. 책임과 권한이 함께 주어지는 자리를 택하세요.'}</p>`) +
    pcardHTML(4, `${a.cur.sajuYear}년 직업운`,
      `<p>${a.cur.sajuYear}년은 <b>${a.yGodS}</b>·<b>${a.yGodB}</b>의 기운이 들어오는 해입니다. ${yearJobLine(a)}</p>`) +
    paneMore('job', '직업·적성')
  );
}

function yearJobLine(a){
  const g = [a.yGodS, a.yGodB];
  if (g.includes('정관') || g.includes('편관')) return '책임·조직의 기운이 들어와 <b>승진·이직·계약·시험</b> 같은 일이 실제로 움직입니다. 준비된 사람에게 기회가 옵니다.';
  if (g.includes('식신') || g.includes('상관')) return '표현·창작의 기운이 들어와 <b>새 프로젝트·발표·부업</b>이 열립니다. 몸으로 부딪히는 일이 성과로 이어집니다.';
  if (g.includes('편인') || g.includes('정인')) return '배움·보호의 기운이 들어와 <b>공부·자격·문서</b>가 힘을 발휘합니다. 실력을 쌓아 두면 다음 해에 값이 매겨집니다.';
  if (g.includes('편재') || g.includes('정재')) return '돈·거래의 기운이 들어와 <b>성과가 돈으로 환산</b>되는 시기입니다. 결과를 숫자로 남기세요.';
  return '동료·경쟁의 기운이 들어와 <b>동업·경쟁·인맥</b>이 일의 변수로 작용합니다. 내 몫을 문서로 확정해 두는 것이 안전합니다.';
}

function loveVerdictText(a){
  const r = a.r, de = a.de, se = a.spouseEl;
  const starNames = a.gender === '여' ? ['편관', '정관'] : ['편재', '정재'];
  const starCount = starNames.reduce((s, g) => s + (r.godCount[g] || 0), 0);
  return `배우자 자리(태어난 날의 아래 글자)는 <b>${BRANCH_KO[r.branches[2]]}(${EL_HAN[se]})</b>, 인연의 별은 <b>${starCount}개</b>입니다. ${EL_TRAIT[se]}${josa(EL_TRAIT[se], '을', '를')} 함께 나누는 사람과 인연이 깊고, ${starCount >= 2 ? '인연의 실마리가 사주 안에 또렷하게 자리합니다' : starCount === 1 ? '인연이 한 번 깊어지면 오래 가는 편입니다' : '인연이 늦게 무르익는 편이라 신뢰를 쌓는 쪽이 오래갑니다'}.`;
}

function loveHTML(a){
  const r = a.r, de = a.de, se = a.spouseEl;
  const starNames = a.gender === '여' ? ['편관', '정관'] : ['편재', '정재'];
  const starLabel = a.gender === '여' ? '관성(夫星)' : '재성(妻星)';
  const starCount = starNames.reduce((s, g) => s + (r.godCount[g] || 0), 0);
  const starPos = positionsOf(r, starNames);
  const hap = [1,0,11,10,9,8,7,6,5,4,3,2][r.branches[2]];
  const chung = (r.branches[2] + 6) % 12;
  const recEl1 = (de + 4) % 5, recEl2 = (de + 1) % 5;

  const verdictTxt = loveVerdictText(a);

  const dohwaHits = (a.sinsal && a.sinsal.dohwa) || [];
  const loveBridge = dohwaHits.length
    ? `여기에 <b>도화살</b>이 ${dohwaHits.map(h => h.pillar + '지').join('·')}에 함께 있어 첫인상과 분위기로 인연을 끄는 힘이 더해집니다. 다만 인기가 많아 오해와 소문이 따르기 쉬우니 관계의 선을 분명히 해 두면 오래갑니다.`
    : `도화살은 원국에 뚜렷이 걸리지 않아, 눈에 띄는 매력보다 <b>신뢰가 쌓이며 깊어지는</b> 쪽으로 인연이 전개됩니다.`;

  return (
    verdictHTML('인연 결론', verdictTxt) +
    chipsHTML([
      { label:'배우자궁', text:`${BRANCH_KO[r.branches[2]]}(${EL_HAN[se]})`, hot:true },
      { label:starLabel, text:`${starCount}개` },
      { label:'잘 맞는 기운', text:`${EL_NAME[recEl1]}·${EL_NAME[recEl2]}` },
      { label:'주의', text:`${BRANCH_H[chung]}(${BRANCH_KO[chung]}) 충` }
    ]) +
    pcardHTML(1, '배우자상 — 어떤 사람인가',
      `<p>일지 <b>${BRANCH_KO[r.branches[2]]}(${EL_HAN[se]})</b>${josa(EL_NAME[se], '은', '는')} 배우자궁입니다. ${a.spouseGod !== '일간' ? `<b>${a.spouseGod}</b>의 성향이 배우자에게 배어` : '일간과 같은 기운이 배우자 자리에 있어'} <b>${EL_TRAIT[se]}</b> 쪽 사람과 인연이 깊습니다.</p>` +
      `<p>${starCount >= 1 ? `${starLabel}이 ${starPos.length ? `<b>${posText(starPos)}</b>에` : '사주에'} 자리해 인연의 통로가 열려 있습니다.` : `${starLabel}이 드러나지 않아 <b>스스로 선택하고 결정할 때</b> 인연이 성립합니다.`}</p>`) +
    iljuNoteHTML(a, '일주 물상으로 본 인연', a.ilju && a.ilju.love, loveBridge) +
    pcardHTML(2, '나의 연애 방식',
      `<p>${a.level === '신강' ? '주도권을 쥐려는 힘이 강합니다. 상대를 고르는 눈은 정확하지만, <b>맞추는 연습</b>이 관계를 오래 가게 합니다.' : a.level === '신약' ? '상대에게 맞추는 힘이 큽니다. 배려가 장점이지만 <b>내 의견을 먼저 말하는 연습</b>이 필요합니다.' : '주도와 배려가 균형을 이뤄 관계의 속도를 조절하는 힘이 좋습니다.'}</p>` +
      `<p>감정 기복이 올 때는 상대의 말보다 <b>태도</b>를 보세요. 그 자리가 인연의 방향을 가릅니다.</p>`) +
    pcardHTML(3, '잘 맞는 상대 — 오행으로 보는 궁합',
      `<ul>
        <li><b>${EL_NAME[recEl1]}(${EL_HAN[recEl1]}) 일간</b> — 나를 생해 주는 기운. 나를 채워주고 안정을 주는 사람입니다. <b>1순위</b>.</li>
        <li><b>${EL_NAME[recEl2]}(${EL_HAN[recEl2]}) 일간</b> — 내가 생해 주는 기운. 내가 챙겨주고 싶은 사람으로, 관계가 자연스럽습니다.</li>
        <li>내 일지 <b>${BRANCH_H[r.branches[2]]}</b>와 육합하는 <b>${BRANCH_H[hap]}(${BRANCH_KO[hap]})</b> 기운의 상대는 첫인상부터 편안합니다.</li>
        <li>내 일지와 충하는 <b>${BRANCH_H[chung]}(${BRANCH_KO[chung]})</b> 기운이 강한 상대와는 주도권 다툼이 생기기 쉬우니 대화 규칙을 정해 두세요.</li>
      </ul>`) +
    pcardHTML(4, `${a.cur.sajuYear}년 인연 흐름`,
      `<p>${yearLoveLine(a)}</p>`) +
    paneMore('love', '연애·인연')
  );
}
function yearLoveLine(a){
  const starEl = a.gender === '여' ? (a.de + 3) % 5 : (a.de + 2) % 5;
  const yearEls = [a.yElS, a.yElB];
  if (yearEls.includes(starEl)) return `${a.cur.sajuYear}년에는 <b>${hEl(starEl)}</b> 기운이 들어와 <b>인연이 실제로 움직이는 해</b>입니다. 소개·모임·계약 자리에서 인연이 구체화됩니다.`;
  if (yearEls.includes((a.de + 1) % 5)) return `${a.cur.sajuYear}년은 <b>표현의 기운</b>이 강해 <b>만남과 대화</b>가 늘어나는 해입니다. 먼저 다가가는 쪽이 인연을 만듭니다.`;
  return `${a.cur.sajuYear}년은 인연 자체보다 <b>내 생활을 정리하는 해</b>입니다. 관계의 기준을 분명히 해 두면 다음 해 인연이 흔들리지 않습니다.`;
}

function yearVerdictText(a){
  const r = a.r, de = a.de, cur = a.cur;
  const yStr = `${STEM_KO[cur.yS]}${BRANCH_KO[cur.yB]}`;
  const yHan = `${STEM_H[cur.yS]}${BRANCH_H[cur.yB]}`;
  return `${cur.sajuYear}년은 <b>${yHan}(${yStr})년</b>으로, <b>${EL_NAME[a.yElS]}</b>과 <b>${EL_NAME[a.yElB]}</b> 기운이 함께 들어오는 해입니다. 내게는 <b>${a.yGodS}</b>·<b>${a.yGodB}</b>${josa(a.yGodB, '으로', '로')} 작용해, 올해의 중심은 <b>${REL_DESC[a.yRole]}</b>입니다.`;
}

function yearHTML(a, opt){
  opt = opt || {};
  const N = opt.start || 1;
  const r = a.r, de = a.de, cur = a.cur;
  const yStr = `${STEM_KO[cur.yS]}${BRANCH_KO[cur.yB]}`;
  const yHan = `${STEM_H[cur.yS]}${BRANCH_H[cur.yB]}`;
  const mStr = `${STEM_KO[cur.mS]}${BRANCH_KO[cur.mB]}`;
  const fireRole = elRel(de, 1);

  const verdictTxt = yearVerdictText(a);
  const yearElsTxt = `${hEl(a.yElS)}${a.yElS === a.yElB ? ' 기운이 천간·지지에 겹쳐' : ''} 강하게 들어오는 해`;

  return (
    (opt.noVerdict ? '' : verdictHTML('올해 결론', verdictTxt)) +
    (opt.noChips ? '' : chipsHTML([
      { label:'세운', text:`${cur.sajuYear} ${yHan}(${yStr})`, hot:true },
      { label:'천간', text:`${STEM_H[cur.yS]} ${a.yGodS}` },
      { label:'지지', text:`${BRANCH_H[cur.yB]} ${a.yGodB}` },
      { label:'일간 강약', text:`${a.level} · 지지 ${Math.round(a.strength * 100)}%` }
    ])) +
    pcardHTML(N + 0, '세운 구성 — 무엇이 들어오는가',
      `<p>${yearElsTxt}입니다. ${elRoleText(de, a.yElS)}.</p>` +
      `<p>천간 <b>${STEM_H[cur.yS]}(${EL_NAME[a.yElS]})</b>${josa(EL_NAME[a.yElS], '은', '는')} <b>${a.yGodS}</b>, 지지 <b>${BRANCH_H[cur.yB]}(${EL_NAME[a.yElB]})</b>의 본기는 <b>${a.yGodB}</b>${josa(a.yGodB, '으로', '로')} 들어옵니다. 겉으로 드러나는 일과 실제로 체감하는 일이 ${a.yGodS === a.yGodB ? '같은 방향이라 흐름이 또렷합니다' : '조금 달라, 말보다 결과로 확인해야 합니다'}.</p>`) +
    pcardHTML(N + 1, '재물 — 올해 돈의 결론',
      `<p>${yearMoneyLine(a)}</p>` +
      `<p>${fireRole === '재성' ? `화(火)가 내게 재성이라 <b>돈의 이슈가 전면에 나오는 해</b>입니다. 수입·지출·계약을 숫자로 관리하세요.` : `올해 재물은 화(火) 기운의 <b>${fireRole}</b> 작용을 통해 들어옵니다. ${REL_DESC[fireRole]} 쪽에서 돈이 움직입니다.`}</p>`) +
    pcardHTML(N + 2, '직업·일 — 올해의 결론',
      `<p>${yearJobLine(a)}</p>`) +
    pcardHTML(N + 3, '시기 — 언제 움직이나',
      `<p>화(火) 기운이 몰리는 <b>5~7월(사·오·미월)</b>에 ${roleMonth(a, 'strong')}</p>` +
      `<p>수(水) 기운의 <b>11~1월(해·자·축월)</b>에는 ${roleMonth(a, 'weak')}</p>`) +
    pcardHTML(N + 4, '이달 — ' + `${cur.solar.m}월 ${mStr}월`,
      `<p>이번 달은 <b>${STEM_H[cur.mS]}${BRANCH_H[cur.mB]}(${mStr})월</b>로, 천간이 <b>${a.mGodS}</b>, 지지 본기가 <b>${a.mGodB}</b>${josa(a.mGodB, '으로', '로')} 작용합니다.</p>` +
      `<p>${monthLine(a)}</p>`) +
    pcardHTML(N + 5, '주의 — 넘지 말아야 할 선',
      `<p>${hEl(a.avoid)} 기운이 과해지는 순간에 실수가 나옵니다. ${a.avoid === de ? '내 방식만 고집하지 말고 한 번 더 확인하세요.' : `${EL_NAME[a.avoid]} 기운이 강한 사람·장소·소비를 줄이면 흐름이 부드러워집니다.`}</p>` +
      `<p>${a.level === '신약' ? '특히 <b>무리한 확장과 보증·대출</b>은 올해 피하는 것이 좋습니다.' : '특히 <b>감정적인 계약 파기와 즉흥 지출</b>을 조심하세요.'}</p>`) +
    paneMore('year', '올해 운세')
  );
}
function roleMonth(a, which){
  const role = elRel(a.de, 1); // 화
  if (which === 'strong'){
    return {
      재성:'재물·거래·계약이 몰립니다. 큰 결정은 이 구간에 하세요.',
      관성:'책임·계약·시험·승진 이슈가 몰립니다. 준비한 사람에게 기회가 옵니다.',
      식상:'발표·확장·새 프로젝트가 터집니다. 시작하기에 가장 좋은 구간입니다.',
      인성:'공부·문서·자격 이슈가 들어옵니다. 배움에 투자하세요.',
      비겁:'인맥·경쟁·동업 이슈가 몰립니다. 내 몫을 문서로 확정하세요.'
    }[role];
  }
  return {
    재성:'들어온 돈을 정리하고 지출을 줄이는 달입니다. 회수와 마감에 집중하세요.',
    관성:'책임을 내려놓고 재충전하는 구간입니다. 무리한 승부는 미루세요.',
    식상:'성과를 정리하고 다음 해 계획을 세우는 구간입니다.',
    인성:'배운 것을 실제로 쓰는 구간입니다. 시험·계약을 이때 마무리하세요.',
    비겁:'내 몫을 확정하고 사람을 정리하는 구간입니다.'
  }[role];
}
function monthLine(a){
  const g = [a.mGodS, a.mGodB];
  if (g.includes('편재') || g.includes('정재')) return '이달은 <b>재물·거래</b>가 직접 움직입니다. 미뤄 둔 수금·정산·계약을 지금 처리하세요.';
  if (g.includes('편관') || g.includes('정관')) return '이달은 <b>책임·업무 압박</b>이 커지는 달입니다. 서두르지 말고 순서를 정해 하나씩 끝내세요.';
  if (g.includes('식신') || g.includes('상관')) return '이달은 <b>표현·시작</b>의 달입니다. 미뤄 둔 연락·제안·발표를 지금 꺼내면 반응이 옵니다.';
  if (g.includes('편인') || g.includes('정인')) return '이달은 <b>배움·정리</b>의 달입니다. 공부·서류·건강 검진처럼 나를 채우는 일에 쓰면 좋습니다.';
  return '이달은 <b>사람·경쟁</b>의 달입니다. 감정적 대응을 줄이고 내 몫을 분명히 하세요.';
}

/* ---------- ⑥ 오행 보완 · 개운법 ---------- */
function careVerdictText(a){
  const y = EL_INFO[a.yong];
  return `지금 가장 필요한 기운은 <b>${hEl(a.yong)}</b>입니다. 색은 <b>${y.color}</b>, 방위는 <b>${y.dir}</b>, 습관은 <b>${y.habit}</b>. 과해지면 탈이 나는 기운은 <b>${hEl(a.avoid)}</b>입니다.`;
}

function careHTML(a){
  const y = EL_INFO[a.yong], y2 = EL_INFO[a.yong2], av = EL_INFO[a.avoid];
  const verdictTxt = careVerdictText(a);
  const missing = a.missing.length ? a.missing : [a.weakEl];
  return (
    verdictHTML('개운 결론', verdictTxt) +
    chipsHTML([
      { label:'1순위', text:hEl(a.yong), hot:true },
      { label:'2순위', text:hEl(a.yong2) },
      { label:'피할 기운', text:hEl(a.avoid) },
      { label:'부족', text:missing.map(hEl).join('·') }
    ]) +
    woljiCareHTML(a) +
    pcardHTML(1, `1순위 보완 — ${hEl(a.yong)}`,
      `<ul>
        <li><b>색</b> — ${y.color} 계열을 옷·소품·인테리어에 쓰세요.</li>
        <li><b>방위</b> — ${y.dir} 방향의 자리·창가·산책로가 좋습니다.</li>
        <li><b>음식</b> — ${y.food}.</li>
        <li><b>습관</b> — ${y.habit}.</li>
        <li><b>환경</b> — ${y.env}. 숫자는 ${y.num}${numJosa(y.num)} 기억하세요.</li>
        <li><b>일</b> — ${y.job} 분야가 이 기운을 채웁니다.</li>
      </ul>`) +
    pcardHTML(2, `2순위 보완 — ${hEl(a.yong2)}`,
      `<p>${y2.color} 색과 ${y2.dir} 방위, ${y2.food}${josa(y2.food, '을', '를')} 곁들이면 1순위 기운을 받쳐 줍니다. 습관은 <b>${y2.habit}</b>.</p>`) +
    pcardHTML(3, `피할 기운 — ${hEl(a.avoid)}`,
      `<p>${hEl(a.avoid)}${josa(EL_NAME[a.avoid], '은', '는')} 지금 내 사주에서 <b>과해지기 쉬운 기운</b>입니다. ${av.color} 색·소품을 줄이고, ${av.food}${josa(av.food, '은', '는')} 과하지 않게 드세요. ${av.dir} 방향으로 무리하게 확장하지 않는 것이 좋습니다.</p>`) +
    pcardHTML(4, '부족한 오행 — 비어 있는 자리',
      a.missing.length
        ? `<ul>${a.missing.map(i => `<li><b>${hEl(i)}</b>${josa(EL_NAME[i], '이', '가')} 아예 없습니다 — ${EL_INFO[i].color} 색, ${EL_INFO[i].dir} 방위, ${EL_INFO[i].food}${josa(EL_INFO[i].food, '으로', '로')} 채우세요.</li>`).join('')}</ul>`
        : `<p>다섯 기운이 모두 있습니다. 다만 <b>${hEl(a.weakEl)}</b>${josa(EL_NAME[a.weakEl], '이', '가')} 가장 약하니 ${EL_INFO[a.weakEl].color} 색과 ${EL_INFO[a.weakEl].dir} 방위로 살짝 보태 주세요.</p>`) +
    pcardHTML(5, '하루 루틴 — 오늘부터',
      `<p><b>아침</b> — ${routineMorning(a.yong)}</p><p><b>저녁</b> — ${routineEvening(a.yong)}</p>`) +
    pcardHTML(6, '직업·환경 보완',
      `<p>일하는 자리에는 <b>${y.color}</b> 소품과 <b>${y.env}</b>${josa(y.env, '을', '를')} 두세요. 가능하면 ${y.dir} 방향 자리에 앉는 것이 좋습니다.</p>`) +
    `<p class="basis-note" style="margin-top:12px;">※ 원국의 오행 개수·월지 계절만으로 계산한 규칙 기반 참고 해석입니다. 큰 결정은 전문가 상담과 함께하세요.</p>` +
    paneMore('care', '부족한 기운 보완')
  );
}
function routineMorning(el){
  return ['창가에서 10분 햇볕과 스트레칭으로 나무 기운을 깨우세요.',
          '따뜻한 물 한 잔과 5분 스트레칭으로 불 기운을 올리세요.',
          '아침을 정해진 시간에 먹고 10분 걷기로 흙 기운을 다지세요.',
          '할 일을 세 가지로 정리하고 첫 일을 바로 끝내세요.',
          '5분 명상으로 머리를 비우고 하루를 천천히 여세요.'][el];
}

function routineEvening(el){
  return ['잠들기 전 5분 산책이나 스트레칭으로 몸을 풀어 두세요.',
          '따뜻한 차 한 잔으로 몸을 데우고 화면은 일찍 끄세요.',
          '저녁을 가볍게 먹고 내일의 식사·일정을 미리 정해 두세요.',
          '책상과 가방을 정리하고 미결 사항을 하나만 남기세요.',
          '7시간 잠을 지키고 잠들기 전 오늘을 한 줄 기록하세요.'][el];
}

function renderAnalysis(r, meta){
  const a = analyse(r, meta);
  const wgx = (typeof wongukExtras === 'function') ? wongukExtras(a) : { core:'', flow:'' };
  $id('coreSummary').innerHTML = coreFreeHTML(a) +
    gateDeep(coreDeepHTML(a) + (wgx.core || ''), {
      kind:'core', lines:10, title:'6대 영역 심층 풀이 · 원국 정밀 통변은 정회원 전용',
      desc:'기본 풀이에서는 만세력 원국 8자·십신·오행 분포·진태양시 보정·일주 핵심 요약까지 공개됩니다.<br />일간의 중심축, 계절과 자리의 힘, 정밀 통변, 합충·신살, 6대 영역 심층 본문은 정회원 전용입니다.'
    });
  $id('pane-money').innerHTML = gateDeep(moneyHTML(a), {
    kind:'money', lines:8, title:'재물 · 사업 심층 풀이는 정회원 전용',
    desc:'재물의 그릇·재성이 앉은 자리·사업 vs 직장·돈이 새는 곳·2026 재물 흐름은 정회원에게 공개됩니다.'
  });
  $id('pane-job').innerHTML = gateDeep(jobHTML(a), {
    kind:'job', lines:8, title:'직업 · 사업 심층 풀이는 정회원 전용',
    desc:'십성 비율·유망 분야·맞지 않는 환경·2026 직업운과 격국이 말하는 직업의 방향은 정회원에게 공개됩니다.'
  });
  $id('pane-love').innerHTML = gateDeep(loveHTML(a), {
    kind:'love', lines:8, title:'애정 · 가정 심층 풀이는 정회원 전용',
    desc:'배우자상·배우자성·연애 방식·오행 궁합·2026 인연 흐름은 정회원에게 공개됩니다.'
  });
  const yearPane = $id('pane-year');
  if (yearPane) yearPane.innerHTML = gateDeep(yearHTML(a), { kind:'year', lines:8, title:'2026 세운 상세는 정회원 전용' });
  $id('pane-care').innerHTML = gateDeep(careHTML(a), {
    kind:'care', lines:8, title:'건강 · 개운 처방은 정회원 전용',
    desc:'계절 조후와 억부를 겹친 용신 처방, 약한 장부, 색·방위·음식·하루 루틴은 정회원에게 공개됩니다.'
  });
  const flow = $id('pane-flow');
  if (flow) flow.innerHTML = ((typeof yfPanelHTML === 'function') ? yfPanelHTML(a) : '') + gateDeep(wgx.flow || yearHTML(a), {
    kind:'flow', lines:10, title:'대운 10년 · 세운 교차 정밀 처방은 정회원 전용',
    desc:'대운표(10년 주기), 현재 대운의 용신·기신 판정, 대운×세운 교차, 용신·조후 상세 처방은 정회원에게 공개됩니다.'
  });
  const needsPane = $id('pane-needs');
  if (needsPane) needsPane.innerHTML = (typeof needsMenuHTML === 'function') ? needsMenuHTML(a) : '';
  state.analysis = a;

  /* 잠금 안내 중복 방지 — 원국 아래 게이트가 있으면 하단 lockbox는 숨긴다 */
  const lb = document.getElementById('lockBox');
  if (lb) lb.style.display = (typeof memberIsMember === 'function' && memberIsMember()) || document.querySelector('#coreSummary .mgate') ? 'none' : '';

  /* 보이는 탭의 카드 모션 재시작 */
  const act = document.querySelector('.rep-pane.on');
  if (act){ act.classList.remove('on'); void act.offsetWidth; act.classList.add('on'); }
  document.querySelectorAll('.rep-pane.on .g-fill').forEach(g => { g.style.width = '0%'; });
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.querySelectorAll('.rep-pane.on .g-fill').forEach((g, i) => {
      setTimeout(() => { g.style.width = g.dataset.w || '0%'; }, 220 + i * 90);
    });
  }));
}

function selectPane(key){
  state.pane = key;
  document.querySelectorAll('.rep-tab').forEach(b => {
    const on = b.dataset.pane === key;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  document.querySelectorAll('.rep-pane').forEach(p => p.classList.toggle('on', p.id === 'pane-' + key));
  const pane = $id('pane-' + key);
  if (pane && !state.last && key !== 'core'){
    pane.innerHTML = emptyPaneHTML();
  }
  if (pane){
    pane.classList.remove('on');
    void pane.offsetWidth;
    pane.classList.add('on');
    const gs = pane.querySelectorAll('.g-fill');
    gs.forEach(g => { g.style.width = '0%'; });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      gs.forEach((g, i) => setTimeout(() => { g.style.width = g.dataset.w || '0%'; }, 170 + i * 80));
    }));
  }
}
function emptyPaneHTML(){
  return verdictHTML('안내',
    '아직 사주가 입력되지 않았습니다. 위쪽 <b>사주풀이</b>에서 생년월일과 태어난 시간을 넣으면 이 탭이 <b>즉시</b> 계산됩니다.') +
    `<button class="pane-more" type="button" onclick="document.getElementById('free-saju').scrollIntoView({behavior:'smooth',block:'start'})">사주 입력하러 가기<svg viewBox="0 0 24 24"><path d="M12 19V5"/><path d="M6.5 10.5 12 5l5.5 5.5"/></svg></button>`;
}
function initTabs(){
  document.querySelectorAll('.rep-tab').forEach(btn => {
    btn.addEventListener('click', () => selectPane(btn.dataset.pane));
  });
  ['money', 'job', 'love', 'flow', 'care', 'needs'].forEach(k => {
    const el = $id('pane-' + k);
    if (el) el.innerHTML = emptyPaneHTML();
  });
}

/* =========================================================
   E. AI 상담
   ========================================================= */
function nowStamp(){
  const d = new Date();
  let h = d.getHours();
  const ampm = h < 12 ? '오전' : '오후';
  h = h % 12 || 12;
  return `${ampm} ${h}:${String(d.getMinutes()).padStart(2,'0')}`;
}

const ICON_AI = '<svg viewBox="0 0 24 24"><rect x="4.6" y="8" width="14.8" height="10.6" rx="3.2"/><path d="M12 5v3"/><circle cx="9.6" cy="12.9" r=".9" fill="currentColor" stroke="none"/><circle cx="14.4" cy="12.9" r=".9" fill="currentColor" stroke="none"/><path d="M10.2 15.6h3.6"/></svg>';
const ICON_ME = '<svg viewBox="0 0 24 24"><circle cx="12" cy="8.4" r="3.4"/><path d="M5.2 19.4c1.2-3.2 3.8-4.8 6.8-4.8s5.6 1.6 6.8 4.8"/></svg>';

function addMsg(kind, html, stamp){
  const body = $id('chatBody');
  const wrap = document.createElement('div');
  wrap.className = 'row ' + (kind === 'user' ? 'user' : 'ai');
  if (kind === 'user'){
    wrap.innerHTML = `<div class="bubble user">${html}${stamp ? `<span class="stamp">${stamp}</span>` : ''}</div><span class="avatar me">${ICON_ME}</span>`;
  } else {
    wrap.innerHTML = `<span class="avatar ai">${ICON_AI}</span><div class="bubble ai">${html}</div>`;
  }
  body.appendChild(wrap);
  body.scrollTop = body.scrollHeight;
}

function seedChat(r, meta){
  $id('chatBody').innerHTML = '';
  addMsg('user', '저는 재물운과 직업운이 어떤가요?<br />앞으로 어떤 분야가 잘 맞을까요?', nowStamp());
  addMsg('ai', answerHTML(r, meta, 'all'));
  $id('chatBody').scrollTop = 0;
}

function sendChat(){
  const input = $id('chatInput');
  const q = input.value.trim();
  if (!q) return;
  addMsg('user', q.replace(/</g,'&lt;'), nowStamp());
  input.value = '';
  /* 실시간 음성 상담이 열려 있으면 글도 같은 목소리로 답합니다. */
  /* 🧪 무료 테스트 모드(관리자 로그인) — 글로 물어도 0원 대화로 답합니다 */
  if (typeof VXFT !== 'undefined' && VXFT.on() && typeof vrtAskText === 'function'){
    try { VXFT.unlock(); } catch (e){}
    if (!vrtAskText(q)) addMsg('ai', '무료 테스트 모드에서 답을 만들지 못했어요. 다시 한 번 보내 주세요.');
    return;
  }
  if (typeof VRT !== 'undefined' && VRT.on && typeof vrtAskText === 'function'){
    if (!vrtAskText(q)) addMsg('ai', '음성 연결이 잠시 끊겼어요. 음성 대화 버튼을 다시 눌러 주세요.');
    return;
  }

  const last = state.last;
  window.setTimeout(() => {
    if (!last){
      addMsg('ai',
        '먼저 위쪽 <b>사주풀이</b>에서 생년월일과 태어난 시간을 넣어 주세요. ' +
        '사주 원국이 세워지면 그 구성에 맞춰 재물운·직업운·인연운을 하나씩 풀어 드립니다.' +
        tipHTML('사주를 먼저 풀면 훨씬 구체적으로 답변드릴 수 있어요!'));
      return;
    }
    const ym = (typeof yfParseQuery === 'function') ? yfParseQuery(q) : null;
    if (ym && typeof yfChatHTML === 'function'){
      addMsg('ai', yfChatHTML(last.result, last.meta, ym));
      return;
    }
    const nmLast = window.__NM_LAST;
    if (/궁합/.test(q) && nmLast && typeof needMatchResultHTML === 'function'){
      const nmA = state.analysis || analyse(last.result, last.meta);
      addMsg('ai', needMatchResultHTML(nmA, nmLast.r, nmLast.name || '', nmLast.gender));
      return;
    }
    addMsg('ai', answerHTML(last.result, last.meta, topicOf(q)));
  }, 450);
}
$id('chatInput').addEventListener('keydown', e => { if (e.key === 'Enter'){ e.preventDefault(); sendChat(); } });

/* 원클릭 빠른 질문 */
function askQuick(topic, label){
  const text = label || '질문';
  addMsg('user', text, nowStamp());
  if (typeof VRT !== 'undefined' && VRT.on && typeof vrtAskText === 'function'){
    vrtAskText(text);
    return;
  }
  const last = state.last;
  window.setTimeout(() => {
    if (!last){
      addMsg('ai',
        '먼저 위쪽 <b>사주풀이</b>에서 생년월일과 태어난 시간을 넣어 주세요. ' +
        '사주 원국이 세워지면 그 구성에 맞춰 재물운·직업운·인연운·올해 운세·보완 기운을 하나씩 풀어 드립니다.' +
        tipHTML('사주를 먼저 풀면 훨씬 구체적으로 답변드릴 수 있어요!'));
      return;
    }
    addMsg('ai', answerHTML(last.result, last.meta, topic));
  }, 380);
}

function topicOf(q){
  if (/올해|세운|월운|올 한 해|연운/.test(q)) return 'year';
  if (/부족|보완|개운|기운|오행/.test(q)) return 'care';
  if (/재물|돈|금전|수입|투자|재테크|월급|사업/.test(q)) return 'money';
  if (/직업|일|커리어|이직|취업|적성|분야|진로/.test(q)) return 'job';
  if (/연애|결혼|애정|배우자|궁합|인연/.test(q)) return 'love';
  if (/건강|몸|병/.test(q)) return 'health';
  return 'all';
}

function answerHTML(r, meta, topic){
  if (typeof memberIsMember === 'function' && !memberIsMember()) return freeAnswerHTML(r, meta, topic);
  const g = r.godCount;
  const jae = (g['정재'] || 0) + (g['편재'] || 0);
  const sik = (g['식신'] || 0) + (g['상관'] || 0);
  const gwan = (g['편관'] || 0) + (g['정관'] || 0);
  const inSung = (g['편인'] || 0) + (g['정인'] || 0);
  const dayEl = STEM_EL[r.dS];
  const el = r.elements;
  const total = el.reduce((a,b) => a + b, 0);
  const order = [0,1,2,3,4].sort((a,b) => el[b] - el[a]);
  const strong = order[0];
  const missing = [];
  el.forEach((n,i) => { if (n === 0) missing.push(EL_NAME[i]); });
  const name = meta && meta.name ? meta.name : '고객';
  const A = analyse(r, meta);

  const intro = `${name}님의 사주는 일간 <b>${STEM_KO[r.dS]}${EL_NAME[dayEl]}(${STEM_H[r.dS]})</b>에 ` +
    `${EL_NAME[strong]}(${EL_HAN[strong]}) 기운이 ${el[strong]}개로 가장 강하고, ` +
    `<b>${A.level}</b>(지지 ${Math.round(A.strength * 100)}%)입니다. 필요한 기운은 <b>${EL_NAME[A.yong]}(${EL_HAN[A.yong]})</b>, ` +
    `피할 기운은 <b>${EL_NAME[A.avoid]}(${EL_HAN[A.avoid]})</b>${josa(EL_NAME[A.avoid], '으로', '로')} 계산됩니다.` +
    (A.ilju ? ` 일주는 <b>${A.ilju.name}(${A.ilju.hanja})</b> — ${A.ilju.animal}.` : '');

  /* 정밀 데이터(일주·조후·신살) 문장 */
  const ss = A.sinsal;
  const ssNames = [];
  if (ss){
    [['cheoneul', '천을귀인'], ['yeokma', '역마살'], ['dohwa', '도화살'], ['hwagae', '화개살']].forEach(pair => {
      const hits = ss[pair[0]] || [];
      if (hits.length) ssNames.push(`${pair[1]}(${hits.map(h => h.pillar + '지').join('·')})`);
    });
    if (ss.gongmang && ss.gongmang.hits.length) ssNames.push(`공망(${ss.gongmang.hits.map(h => h.pillar + '지').join('·')})`);
  }
  const precSec = (A.ilju && A.wolji) ? `
    <h5>🔮 일주 · 조후 · 신살</h5>
    <ul>
      <li>일주 <b>${A.ilju.name}(${A.ilju.hanja})</b> — ${A.ilju.core}</li>
      <li>월지 조후 — ${A.wolji.summary} <b>용신 힌트</b>: ${A.wolji.yongsin}</li>
      <li>신살 — ${ssNames.length
        ? `${ssNames.join(' · ')}. 살의 이름보다 붙은 자리가 중요하며, 길흥을 단정하지 않고 구조를 보는 이름표로 읽습니다.`
        : '천을귀인·역마·도화·화개·공망 중 뚜렷이 걸린 자리는 없습니다. 원국 자체의 힘으로 흐르는 사주입니다.'}</li>
    </ul>` : '';

  const yearSec = `
    <h5>📅 ${A.cur.sajuYear}년 · 이달 운세</h5>
    <ul>
      <li>${A.cur.sajuYear}년 <b>${STEM_H[A.cur.yS]}${BRANCH_H[A.cur.yB]}</b>년은 내 일간 기준 <b>${A.yGodS}</b>·<b>${A.yGodB}</b>입니다. ${yearMoneyLine(A)}</li>
      <li>직업·일 — ${yearJobLine(A)}</li>
      <li>시기 — 화(火)가 몰리는 5~7월(사·오·미월)에 ${roleMonth(A, 'strong')} 11~1월(해·자·축월)에는 ${roleMonth(A, 'weak')}</li>
      <li>이달(${A.cur.solar.m}월) — ${monthLine(A)}</li>
    </ul>`;

  const careSec = `
    <h5>🌿 부족한 기운 보완</h5>
    <ul>
      <li>1순위 <b>${EL_NAME[A.yong]}(${EL_HAN[A.yong]})</b> — 색은 ${EL_INFO[A.yong].color}, 방위는 ${EL_INFO[A.yong].dir}, 습관은 ${EL_INFO[A.yong].habit}.</li>
      <li>2순위 <b>${EL_NAME[A.yong2]}(${EL_HAN[A.yong2]})</b> — ${EL_INFO[A.yong2].color} 색과 ${EL_INFO[A.yong2].dir} 방위를 곁들이세요.</li>
      <li>피할 기운 <b>${EL_NAME[A.avoid]}</b> — ${EL_INFO[A.avoid].color} 소비와 ${EL_INFO[A.avoid].dir} 방향의 무리한 확장을 줄이세요.</li>
      <li>${A.missing.length ? `${A.missing.map(x => EL_NAME[x]).join('·')} 기운이 아예 없어 그 자리를 채우는 선택이 균형을 잡습니다.` : `가장 약한 ${EL_NAME[A.weakEl]} 기운을 살짝 보태면 흐름이 부드러워집니다.`}</li>
      ${A.wolji ? `<li><b>조후 보완</b> — ${A.wolji.yongsin} ${A.wolji.tip}</li>` : ''}
    </ul>`;

  const money = `
    <h5>💰 재물운</h5>
    <ul>
      <li>재성(財星)이 <b>${jae}개</b>입니다. ${jae >= 2
        ? '재물을 다루는 감각이 또렷해 소득의 길이 여러 갈래로 열리는 구성입니다.'
        : jae === 1
          ? '한 우물을 깊게 파서 소득으로 연결하는 힘이 좋은 구성입니다.'
          : '재물이 앞에 드러나기보다 전문성과 평판을 따라오는 유형입니다.'}</li>
      <li>가장 강한 ${EL_NAME[strong]}(${EL_HAN[strong]}) 기운을 쓰는 일에서 성과가 빨리 납니다. ${EL_TRAIT[strong]} 쪽이 재물의 통로입니다.</li>
      <li>${missing.length
        ? `${missing.map(x => `${x}(${EL_HAN[EL_NAME.indexOf(x)]})`).join('·')} 기운이 없어, 그 기운을 채워 주는 선택(색·방위·환경)이 재물의 그릇을 키웁니다.`
        : '오행이 두루 갖춰져 있어 벌어들인 것을 지키는 힘도 함께 있는 편입니다.'}</li>
      ${A.ilju ? `<li><b>일주 재물</b> — ${A.ilju.wealth}</li>` : ''}
    </ul>`;

  const job = `
    <h5>💼 직업운</h5>
    <ul>
      <li>식상(표현·창작) <b>${sik}개</b>, 관성(조직·책임) <b>${gwan}개</b>, 인성(배움·전문성) <b>${inSung}개</b>입니다. ${sik >= gwan
        ? '내 재능을 직접 드러내는 일(기획, 콘텐츠, 전문직, 사업)에서 강점이 살아납니다.'
        : '조직 안에서 책임과 신뢰를 쌓는 자리에서 인정받기 쉬운 구성입니다.'}</li>
      <li>일간 ${STEM_KO[r.dS]}${EL_NAME[dayEl]}의 ${ILGAN_TRAIT[r.dS]}${josa(ILGAN_TRAIT[r.dS], '이', '가')} 강점이라, ${EL_TRAIT[dayEl]}${josa(EL_TRAIT[dayEl], '이', '가')} 필요한 일에서 존재감이 커집니다.</li>
      <li>${strong === 0 ? '성장·기획 쪽' : strong === 1 ? '표현·영업·교육 쪽' : strong === 2 ? '중재·관리·부동산 쪽' : strong === 3 ? '판단·기술·금융 쪽' : '분석·상담·연구 쪽'}으로 방향을 잡으면 흐름이 빨라집니다.</li>
      ${A.ilju ? `<li><b>일주 조언</b> — ${A.ilju.advice} 이 태도를 일에서 그대로 쓰면 강점이 살아납니다.</li>` : ''}
    </ul>`;

  const love = `
    <h5>💗 인연운</h5>
    <ul>
      <li>배우자 자리(일지)는 ${BRANCH_KO[r.branches[2]]}${EL_NAME[BRANCH_EL[r.branches[2]]]}(${BRANCH_H[r.branches[2]]}) 자리로, ${EL_TRAIT[BRANCH_EL[r.branches[2]]]}${josa(EL_TRAIT[BRANCH_EL[r.branches[2]]], '을', '를')} 함께 나누는 사람과 인연이 깊습니다.</li>
      <li>${meta && meta.gender === '여' ? '관성(夫星)' : '재성(妻星)'}이 ${meta && meta.gender === '여' ? gwan : jae}개 — ${(meta && meta.gender === '여' ? gwan : jae) >= 1
        ? '인연의 실마리가 사주 안에 또렷하게 자리하고 있습니다.'
        : '인연이 늦게 무르익는 편이라 서두르기보다 신뢰를 쌓는 쪽이 오래갑니다.'}</li>
      <li>감정 기복이 오는 시기에는 상대의 말보다 태도를 보세요. 그 자리가 인연의 방향을 가릅니다.</li>
      ${A.ilju ? `<li><b>일주 인연</b> — ${A.ilju.love}</li>` : ''}
    </ul>`;

  const health = `
    <h5>🌿 건강</h5>
    <ul>
      <li>${missing.length ? `${missing.join('·')} 기운이 약해 그 자리에 해당하는 장부와 생활 리듬을 살피면 좋습니다.` : '오행이 고르게 갖춰져 있어 큰 결핍은 적은 편입니다.'}</li>
      <li>가장 강한 ${EL_NAME[strong]} 기운이 과해질 때 컨디션이 흔들리기 쉬우니, 같은 패턴이 반복되는 시기를 기록해 두세요.</li>
      <li>수면 시간을 일정하게 두는 것만으로도 운의 흐름을 타는 힘이 달라집니다.</li>
    </ul>`;

  let body = intro;
  const parts = [];
  if (topic === 'money') parts.push(money);
  else if (topic === 'job') parts.push(job);
  else if (topic === 'love') parts.push(love);
  else if (topic === 'health') parts.push(health);
  else if (topic === 'year') parts.push(yearSec);
  else if (topic === 'care') parts.push(careSec);
  else { parts.push(money, job); }

  parts.forEach((p, i) => {
    if (i > 0) body += '<div class="divider"></div>';
    body += p;
  });
  if (precSec){
    if (parts.length) body += '<div class="divider"></div>';
    body += precSec;
  }
  body += (typeof wongukChatSection === 'function') ? wongukChatSection(A, topic) : '';
  body += tipHTML('더 자세한 운의 흐름과 시기별 분석은 전문가 심층 상담을 통해 확인해보세요!');
  return body;
}

function tipHTML(text){
  return `<div class="tip-box"><svg viewBox="0 0 24 24"><path d="m12 3.6 2.4 5 5.4.7-4 3.8 1 5.4-4.8-2.6-4.8 2.6 1-5.4-4-3.8 5.4-.7z"/></svg><span><b>AI 상담 팁</b> · ${text}</span></div>`;
}

/* 일반 회원·비회원 AI 상담 — 원국 기준 핵심 요약 + 정회원 안내 */
function freeAnswerHTML(r, meta, topic){
  const A = analyse(r, meta);
  const name = (meta && meta.name) ? meta.name : '고객';
  const de = STEM_EL[r.dS];
  const il = A.ilju;
  const one = {
    money: '재물은 <b>돈의 별</b>이 앉은 자리와 받쳐 주는 힘을 겹쳐 읽습니다. 심층 풀이에서 재물의 그릇·돈이 새는 곳·2026 재물 흐름을 짚어 드립니다.',
    job: '직업은 <b>표현·책임·배움</b>의 기운 비율로 방향을 잡습니다. 심층 풀이에서 유망 분야와 맞지 않는 환경까지 정리합니다.',
    love: '인연은 <b>배우자 자리</b>와 인연의 별로 봅니다. 심층 풀이에서 배우자상·궁합·2026 인연 흐름을 풀어 드립니다.',
    health: '건강은 <b>모자란 기운과 태어난 계절</b>부터 살핍니다. 심층 풀이에서 약한 장부와 계절 실천법을 드립니다.',
    year: '올해는 <b>10년 흐름과 그 해의 기운</b>을 겹쳐 읽습니다. 심층 풀이에서 2026 병오년의 재물·직업·시기를 월별로 짚어 드립니다.',
    care: '모자란 기운은 <b>색·방위·음식·습관</b>으로 채웁니다. 심층 풀이에서 계절과 균형을 겹친 최종 처방을 드립니다.'
  }[topic] || '재물과 직업부터 순서대로 풀어 드립니다. 심층 풀이에서는 6대 영역을 하나씩 처방까지 이어서 드립니다.';
  return `${name}님은 태어난 날의 기운이 <b>${STEM_KO[r.dS]}(${STEM_H[r.dS]})</b>, 나를 받쳐 주는 힘이 <b>${Math.round(A.strength * 100)}%</b>입니다. 나에게 약이 되는 기운은 <b>${EL_NAME[A.yong]}(${EL_HAN[A.yong]})</b>, 과해지면 탈이 나는 기운은 <b>${EL_NAME[A.avoid]}(${EL_HAN[A.avoid]})</b>입니다.` +
    (il ? ` 일주는 <b>${il.name}(${il.hanja})</b> — ${il.animal}.` : '') +
    `<div class="divider"></div>${one}` +
    memberLockHTML({
      kind:'chat', lines:4, title:'AI 심층 상담은 정회원 전용',
      desc:'기본 풀이에서는 원국 기준 핵심 요약까지 답변드립니다.<br />재물·직업·인연·2026 세운의 심층 해석과 시기별 처방은 정회원 전용입니다.'
    }) +
    tipHTML('정회원이 되면 같은 질문에 원국·대운·세운을 겹쳐 구체적으로 답변드립니다.');
}

/* =========================================================
   F. 모달 · 메뉴
   ========================================================= */
/* ===== 결제·예약 연결 지점 =====
   실제 링크(스마트스토어·카카오톡 채널 등)가 오면 아래 세 칸만 채우면 됩니다.
   값이 있으면 모달 대신 해당 링크가 새 창으로 열립니다. */
const PAY_LINKS = {
  chat:   '',   // 24시간 AI 채팅 상담 (1회 신청)
  report: '',   // 심층 사주 분석 리포트 (PDF)
  call:   ''    // 1:1 전문가 전화 상담 예약
};

/* 예약 신청서 접수 메일 */
const BOOK_MAIL = 'llanodiscovery@naver.com';

/* 상품별 옵션 — 문의·표·카드와 같은 금액으로 맞춰 둔다. */
const PAY_OPTIONS = {
  chat:   [ { label:'24시간 AI 채팅 상담 (1회 신청)', price:9900 } ],
  report: [ { label:'심층 사주 분석 리포트 (PDF)', price:19000 } ],
  call:   [
    { label:'10분 집중사주 상담', price:20000 },
    { label:'30분 무제한 사주 상담', price:40000 },
    { label:'60분 무제한 · 가족사주 상담', price:70000 }
  ]
};
let payKey = 'chat';

function won(n){ return Number(n || 0).toLocaleString('ko-KR') + '원'; }

/* ---------- 가족 추가 할인 (2인~ · 추가 1인당 30%) ---------- */
function famWon(base, kind){
  const b = Number(base) || 0;
  if (!b) return 0;
  const r = b * 0.7;
  return kind === 'pdf' ? Math.floor(r / 1000) * 1000 : Math.floor(r / 100) * 100;
}
function mysPaintFamPrices(ai, pdf){
  const a = ai != null ? ai : (typeof MYS_PRICE === 'object' ? MYS_PRICE.ai : 9900);
  const p = pdf != null ? pdf : (typeof MYS_PRICE === 'object' ? MYS_PRICE.pdf : 19000);
  const put = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = won(v); };
  put('ipFamAi', famWon(a, 'ai')); put('ipFamPdf', famWon(p, 'pdf'));
  put('prGuideFamAi', famWon(a, 'ai')); put('prGuideFamPdf', famWon(p, 'pdf'));
  put('payFamAi', famWon(a, 'ai')); put('payFamPdf', famWon(p, 'pdf'));
  put('opFamAi', famWon(a, 'ai')); put('opFamPdf', famWon(p, 'pdf'));
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ try { mysPaintFamPrices(); } catch (e) {} });
else { try { mysPaintFamPrices(); } catch (e) {} }

/* 상단 1:1 전문가 상담 — 바로 예약 모달 */
function navCall(e){
  if (e && e.preventDefault) e.preventDefault();
  openPay('1:1 전문가 전화 상담', 20000, 'call');
}
/* ── 원장님 직접 전화(발신 010-8693-8472) · 비밀 보장 안내 상자 ──
   1:1 전화 상담 예약(payKey==='call')에서만 보이고, AI 수제자·PDF 신청에서는 숨깁니다. */
function callNoticeSync(key){
  const box = document.getElementById('callNoticeBox');
  if (!box) return;
  box.hidden = (key !== 'call');
}
function openPay(title, price, key){
  key = (key && PAY_OPTIONS[key]) ? key : 'chat';
  const url = PAY_LINKS[key];
  if (url){ window.open(url, '_blank', 'noopener'); return; }
  payKey = key;
  const opts = PAY_OPTIONS[key];
  const sel = $id('payOption');
  sel.innerHTML = opts.map((o, i) =>
    `<option value="${i}">${o.label} — ${won(o.price)}</option>`).join('');
  sel.selectedIndex = 0;
  $id('modalTitle').textContent = key === 'call' ? '1:1 전화 상담 예약'
    : key === 'report' ? '심층 리포트 신청' : 'AI 상담 신청';
  syncPayOption();
  try { if (typeof wonjangPrevSync === 'function') wonjangPrevSync(key); } catch (e) {}
  try { callNoticeSync(key); } catch (e) {}
  if (typeof payTeacherInit === 'function') payTeacherInit(key);
  if (typeof memberShowPayAccount === 'function') memberShowPayAccount();
  if (typeof mysWhenInit === 'function') mysWhenInit();
  $id('payModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
/* ── 담당 선생님 선택 (2026-12-12) — AI 상담 신청 시 누가 볼지 고르게 ── */
function payTeacherInit(key){
  var sel = $id('payTeacher'), fld = $id('payTeacherField');
  if (!sel) return;
  var isAi = !key || key === 'chat' || key === 'report';
  if (fld) fld.hidden = !isAi;
  var C = window.M40_C || [];
  var keep = sel.value || 'auto';
  sel.innerHTML = '<option value="auto">✨ 내 고민에 맞는 추천 선생님 자동 연결 (추천)</option>' +
    C.map(function(c, i){ return '<option value="' + i + '">' + (i + 1) + '. ' + c.n + ' 선생님 — ' + c.sp + '</option>'; }).join('');
  sel.value = keep;
  if (sel.value !== keep) sel.value = 'auto';
  payTeacherSync();
}
function payTeacherSync(){
  var sel = $id('payTeacher'), tip = $id('payTeacherTip');
  if (!sel) return;
  var C = window.M40_C || [];
  var v = sel.value;
  if (v === 'auto' || v === ''){
    if (tip) tip.textContent = '고르지 않으시면 접수 내용의 고민에 가장 맞는 선생님으로 자동 연결합니다.';
    try { localStorage.removeItem('mys_pay_teacher'); } catch(e){}
    return;
  }
  var c = C[Number(v)];
  if (!c) return;
  if (tip) tip.textContent = '신청 후 상담실에서 ' + c.n + ' 선생님이 바로 이어 받습니다 · ' + c.sp;
  try { localStorage.setItem('mys_pay_teacher', c.n); } catch(e){}
  try { if (window.M40_PRESET) window.M40_PRESET(Number(v)); } catch(e){}
}
function payTeacherName(){
  var sel = $id('payTeacher');
  var C = window.M40_C || [];
  if (!sel || sel.value === 'auto' || sel.value === '') return '추천 선생님 자동 연결';
  var c = C[Number(sel.value)];
  return c ? c.n + ' 선생님 (' + c.sp + ')' : '추천 선생님 자동 연결';
}
function currentPayOption(){
  const opts = PAY_OPTIONS[payKey] || [];
  const sel = $id('payOption');
  const i = sel && sel.selectedIndex >= 0 ? sel.selectedIndex : 0;
  return opts[i] || opts[0] || { label:'', price:0 };
}
function syncPayOption(){
  const o = currentPayOption();
  $id('modalPrice').textContent = o.price
    ? '선택 금액 : ' + won(o.price) + ''
    : '';
  /* 상품(15/40/60분)을 바꾸면 예약 가능한 시간표를 다시 받아 옵니다. */
  if (typeof bookSync === 'function') bookSync();
}
function openLogin(){
  if (typeof openAuth === 'function'){ openAuth('login'); return; }
  $id('authModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id){
  $id(id).classList.remove('open');
  document.body.style.overflow = '';
}

/* ----- 토스트 ----- */
let toastTimer = null;
function toast(msg){
  const el = $id('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 3200);
}

/* ----- 예약 신청서 ----- */
function bookingFields(){
  const call = (typeof bookIsCall === 'function') && bookIsCall();
  return {
    name:  ($id('payName').value || '').trim(),
    phone: ($id('payPhone').value || '').trim(),
    birth: ($id('payBirth').value || '').trim(),
    time:  ($id('payTime').value || '').trim(),
    when:  call ? bookWhenText() : ($id('payWhen').value || '').trim(),
    memo:  ($id('payMemo').value || '').trim(),
    consultDate: call ? BOOKING.date : '',
    consultTime: call ? BOOKING.time : '',
    durationMin: call ? bookMinutes() : 0
  };
}
function bookingValid(){
  const v = bookingFields();
  const o = currentPayOption();
  if (!o.label || !o.price){ toast('상품과 상담 시간을 먼저 선택해 주세요.'); return false; }
  if (!v.name){ toast('신청자 성함을 입력해 주세요.'); $id('payName').focus(); return false; }
  if (!v.phone){ toast('연락처를 입력해 주세요.'); $id('payPhone').focus(); return false; }
  if (!v.birth){ toast('생년월일을 입력해 주세요.'); $id('payBirth').focus(); return false; }
  if (payKey === 'call'){
    if (!BOOKING.date || !BOOKING.time){ toast('상담 날짜와 시간을 선택해 주세요.'); const t = $id('bookTimes'); if (t) t.scrollIntoView({ block: 'nearest' }); return false; }
    if (BOOKING.loading){ toast('예약 시간표를 불러오는 중입니다. 잠시만 기다려 주세요.'); return false; }
    if (BOOKING.error){ toast('예약 시간표를 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.'); return false; }
  }
  return true;
}
/* =========================================================
   1:1 전화 상담 날짜·시간 예약 (2026-12-10)
   · 서버 /saju/slots 에서 그 날 이미 잡힌 시간을 받아 '예약 마감'으로 잠급니다.
   · 접수와 동시에 서버가 그 시간을 잠그고, 겹치면 409(SLOT_TAKEN)로 막습니다.
   ========================================================= */
const BOOKING = { date: '', time: '', end: '', slots: [], loading: false, error: '', minDate: '', maxDate: '', loadedKey: '', autoJumped: false };
const BOOK_PRODUCTS = ['call15', 'call40', 'call60'];
function bookIsCall(){ return payKey === 'call'; }
function bookProductIndex(){
  const sel = $id('payOption');
  const i = sel && sel.selectedIndex >= 0 ? sel.selectedIndex : 0;
  return (i >= 0 && i < BOOK_PRODUCTS.length) ? i : 0;
}
function bookProductKey(){
  return BOOK_PRODUCTS[bookProductIndex()] || 'call15';
}
/* 시간표 바로 위 10·30·60분 버튼 — 실제 상품 가격(관리자 설정 반영)을 함께 보여 줍니다. */
function bookRenderDurs(){
  const box = $id('bookDurs');
  if (!box) return;
  const opts = (typeof PAY_OPTIONS === 'object' && PAY_OPTIONS.call) ? PAY_OPTIONS.call : [];
  const durs = ['10분', '30분', '60분'];
  const cur = bookProductIndex();
  box.innerHTML = opts.map(function(o, i){
    const on = i === cur;
    const label = durs[i] || ((i + 1) * 15 + '분');
    return '<button type="button" class="book-dur' + (on ? ' on' : '') + '" data-i="' + i + '" aria-pressed="' + (on ? 'true' : 'false') + '"'
      + ' onclick="bookSetProduct(' + i + ')"><b>' + label + '</b><i>' + won(o.price) + '</i></button>';
  }).join('');
}
function bookSetProduct(i){
  if (!bookIsCall()) return;
  const sel = $id('payOption');
  if (!sel) return;
  if (sel.selectedIndex === i){ bookRenderDurs(); return; }
  sel.selectedIndex = i;
  /* 상품명 · 결제 금액 · 시간표가 한 번에 바뀝니다. */
  syncPayOption();
}
function bookMinutes(){ const k = bookProductKey(); return (k === 'call15' || k === 'call40') ? 30 : 60; }
function bookDuration(){ const k = bookProductKey(); return k === 'call15' ? '10분' : (k === 'call40' ? '30분' : '60분'); }
function bookToday(){ return new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10); }
function bookAddDays(s, n){ return new Date(Date.parse(s + 'T00:00:00+09:00') + n * 86400000 + 9 * 3600000).toISOString().slice(0, 10); }
function bookParts(s){ const d = new Date(Date.parse(s + 'T00:00:00+09:00') + 9 * 3600000); return { m: d.getUTCMonth() + 1, d: d.getUTCDate(), w: ['일', '월', '화', '수', '목', '금', '토'][d.getUTCDay()] }; }
function bookDayLabel(s){ const p = bookParts(s); return p.m + '/' + p.d + '(' + p.w + ')'; }
function bookLong(s){ const p = bookParts(s); return p.m + '월 ' + p.d + '일(' + p.w + ')'; }
function bookWhenText(){ if (!bookIsCall() || !BOOKING.date || !BOOKING.time) return ''; return bookLong(BOOKING.date) + ' ' + BOOKING.time + '~' + BOOKING.end + ' · ' + bookDuration(); }
function bookShow(on){ const b = $id('bookBox'); if (b) b.hidden = !on; const f = $id('payWhenField'); if (f) f.hidden = !!on; }
function bookState(msg, err){ const el = $id('bookState'); if (!el) return; el.textContent = msg; el.style.color = err ? '#A8452F' : ''; }
function bookKey(){ return BOOKING.date + '|' + bookProductKey(); }
function bookRenderDays(){
  const box = $id('bookDays');
  if (!box) return;
  const today = bookToday();
  let out = '';
  for (let i = 0; i < 8; i++){
    const d = bookAddDays(today, i);
    const on = BOOKING.date === d;
    const pp = bookParts(d);
    const top = i === 0 ? '오늘' : (i === 1 ? '내일' : pp.m + '/' + pp.d);
    const sub = (i === 0 || i === 1) ? (pp.m + '/' + pp.d + '(' + pp.w + ')') : pp.w;
    out += '<button type="button" class="book-d' + (on ? ' on' : '') + '" aria-pressed="' + (on ? 'true' : 'false') + '" onclick="bookSetDate(\'' + d + '\')">' + top + '<i>' + sub + '</i></button>';
  }
  box.innerHTML = out;
}
function bookRenderTimes(){
  const box = $id('bookTimes');
  if (!box) return;
  if (BOOKING.loading){ box.innerHTML = '<div class="book-load">시간표 불러오는 중…</div>'; return; }
  if (BOOKING.error){ box.innerHTML = '<div class="book-load err">' + BOOKING.error + '</div>'; return; }
  const list = BOOKING.slots || [];
  if (!list.length){ box.innerHTML = '<div class="book-load">예약 가능한 시간이 없습니다.</div>'; return; }
  box.innerHTML = list.map(function(s){
    const on = BOOKING.time === s.time;
    const off = !s.available && !on;
    let sub = s.end + '까지';
    if (s.booked) sub = '예약 마감';
    else if (s.reason === 'past') sub = '지난 시간';
    return '<button type="button" class="book-t' + (on ? ' on' : '') + (off ? ' off' : '') + '"' +
      (off ? ' disabled aria-disabled="true"' : '') + ' aria-pressed="' + (on ? 'true' : 'false') + '"' +
      ' onclick="bookPick(\'' + s.time + '\')"><b>' + s.time + '</b><i>' + sub + '</i></button>';
  }).join('');
  const sum = $id('bookSum');
  if (sum) sum.innerHTML = BOOKING.time
    ? ('선택: <b>' + bookLong(BOOKING.date) + ' ' + BOOKING.time + '~' + BOOKING.end + '</b> · 접수와 동시에 이 시간이 <b>예약 마감</b>으로 잠깁니다.')
    : '날짜와 시간을 고르면 접수와 동시에 그 시간이 <b>예약 마감</b>으로 잠깁니다.';
}
async function bookLoad(force){
  if (!bookIsCall()) return;
  const key = bookKey();
  if (!force && BOOKING.loadedKey === key && !BOOKING.error && (BOOKING.slots || []).length) return;
  BOOKING.loading = true; BOOKING.error = '';
  bookRenderTimes(); bookState('시간표 불러오는 중…');
  const r = (typeof mysApi === 'function')
    ? await mysApi('/saju/slots?date=' + encodeURIComponent(BOOKING.date) + '&product=' + encodeURIComponent(bookProductKey()))
    : null;
  BOOKING.loading = false;
  if (!r || !r.ok){
    BOOKING.slots = []; BOOKING.loadedKey = '';
    BOOKING.error = '예약 시간표를 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.';
    bookRenderTimes(); bookState('전화 상담 예약은 지금 잠시 후 다시 시도해 주세요.', true);
    return;
  }
  BOOKING.loadedKey = key;
  BOOKING.slots = r.slots || [];
  BOOKING.minDate = r.minDate || BOOKING.date;
  BOOKING.maxDate = r.maxDate || BOOKING.maxDate;
  const any = BOOKING.slots.some(function(s){ return s.available; });
  if (!any && !BOOKING.autoJumped && BOOKING.date === bookToday()){
    BOOKING.autoJumped = true;
    bookSetDate(bookAddDays(bookToday(), 1));
    return;
  }
  bookRenderTimes();
  bookState(any ? '고른 시간은 접수와 동시에 잠깁니다.' : '이 날은 예약 가능한 시간이 없습니다. 다른 날짜를 골라 주세요.', !any);
}
function bookSetDate(d){
  if (!d || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return;
  BOOKING.date = d; BOOKING.time = ''; BOOKING.end = '';
  const inp = $id('bookDate'); if (inp) inp.value = d;
  bookRenderDays(); bookLoad(true);
}
function bookPick(t){
  const s = (BOOKING.slots || []).filter(function(x){ return x.time === t; })[0];
  if (!s || !s.available) return;
  BOOKING.time = s.time; BOOKING.end = s.end;
  bookRenderTimes();
  bookState('선택한 시간은 접수와 동시에 잠깁니다.');
}
function bookSync(){
  const on = bookIsCall();
  bookShow(on);
  if (!on) return;
  bookRenderDurs();
  const today = bookToday();
  const inp = $id('bookDate');
  if (inp){ inp.min = today; inp.max = bookAddDays(today, 30); }
  if (!BOOKING.date || BOOKING.date < today || BOOKING.date > bookAddDays(today, 30)) BOOKING.date = today;
  if (inp) inp.value = BOOKING.date;
  const dur = $id('bookDurLabel'); if (dur) dur.textContent = bookDuration() + ' 상담';
  const unit = $id('bookUnitLabel'); if (unit) unit.textContent = bookMinutes() === 30 ? '매일 10:00~20:00 · 30분 단위' : '매일 10:00~20:00 · 1시간 단위';
  bookRenderDays();
  if (BOOKING.time && BOOKING.loadedKey === bookKey()){ bookRenderTimes(); return; }
  BOOKING.time = ''; BOOKING.end = '';
  bookLoad();
}
function bookConflict(r){
  BOOKING.time = ''; BOOKING.end = '';
  if (r && r.date && /^\d{4}-\d{2}-\d{2}$/.test(r.date)) BOOKING.date = r.date;
  bookLoad(true);
  bookState('방금 다른 분이 예약했습니다. 다른 시간을 골라 주세요.', true);
}
function bookAfterBooked(){
  BOOKING.time = ''; BOOKING.end = '';
  bookLoad(true);
  bookState('예약이 접수되어 이 시간은 예약 마감으로 잠겼습니다.');
}

function bookingText(){
  const o = currentPayOption();
  const v = bookingFields();
  const priceLine = won(o.price) + '';
  const birthLine = (v.birth || '-') + (v.time ? ' ' + v.time : '');
  const focusLine = (typeof memberFocusValues === 'function') ? memberFocusValues() : '';
  const nowLine = (typeof memberTargetValues === 'function') ? (memberTargetValues().label || '') : '';
  return [
    '[명운사주 예약 신청]',
    '· 상품 : ' + o.label + ' (' + priceLine + ')',
    '· 성함 : ' + (v.name || '-'),
    '· 연락처 : ' + (v.phone || '-'),
    '· 생년월일시 : ' + birthLine,
    '· 상담 희망 시간 : ' + (v.when || '-'),
    '· 담당 선생님 : ' + (typeof payTeacherName === 'function' ? payTeacherName() : '추천 선생님 자동 연결'),
    '· 집중 분석 : ' + (focusLine || '-'),
    (nowLine ? '· 집중 시기 : ' + nowLine : null),
    '· 질문 메모 : ' + (v.memo || '-'),
    '· 신청일 : ' + new Date().toLocaleString('ko-KR'),
    '',
    '위 내용으로 예약 신청합니다. 상담 일정과 결제 방법을 연락처로 안내해 주세요.'
  ].filter(function (x){ return x !== null; }).join('\n');
}
function legacyCopy(text){
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.top = '-1000px';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch(e){ ok = false; }
  document.body.removeChild(ta);
  return ok;
}
function copyBooking(){
  if (!bookingValid()) return;
  if (typeof adminRecordBooking === 'function') adminRecordBooking();
  const text = bookingText();
  const done = () => toast('예약 신청서를 복사했습니다. 문자·메신저에 붙여넣어 보내 주세요.');
  const fail = () => toast('복사가 막혀 있습니다. 신청서를 길게 눌러 직접 복사해 주세요.');
  if (navigator.clipboard && window.isSecureContext){
    navigator.clipboard.writeText(text).then(done).catch(() => { legacyCopy(text) ? done() : fail(); });
  } else {
    legacyCopy(text) ? done() : fail();
  }
}
function bookingMailto(){
  const o = currentPayOption();
  const v = bookingFields();
  const subject = '[명운사주 예약] ' + o.label + ' - ' + (v.name || '');
  return 'mailto:' + BOOK_MAIL
    + '?subject=' + encodeURIComponent(subject)
    + '&body=' + encodeURIComponent(bookingText());
}
function mailBooking(){
  if (!bookingValid()) return false;
  if (typeof adminRecordBooking === 'function') adminRecordBooking();
  const a = $id('mailBookingBtn');
  a.setAttribute('href', bookingMailto());
  toast('메일 앱이 열립니다. 내용을 확인한 뒤 전송해 주세요.');
  return true; /* 기본 동작(mailto 이동)을 그대로 둔다 */
}
document.querySelectorAll('.modal-bg').forEach(bg => {
  bg.addEventListener('click', e => { if (e.target === bg) closeModal(bg.id); });
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('.modal-bg.open').forEach(m => closeModal(m.id));
});

function toggleMenu(){
  const menu = $id('mobileMenu');
  const open = menu.classList.toggle('open');
  document.querySelector('.burger').setAttribute('aria-expanded', open ? 'true' : 'false');
}
function closeMenu(){
  $id('mobileMenu').classList.remove('open');
  document.querySelector('.burger').setAttribute('aria-expanded', 'false');
}

/* 스크롤 스파이 */
(function scrollSpy(){
  const links = [...document.querySelectorAll('.nav > a:not(.nav-login)')];
  const targets = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const onScroll = () => {
    const y = window.scrollY + 120;
    let active = 0;
    targets.forEach((t, i) => { if (t.offsetTop <= y) active = i; });
    links.forEach((a, i) => a.classList.toggle('active', i === active));
  };
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();
})();

/* 초기 빈 상태 렌더 */
$id('pillarWrap').innerHTML = pillarTableHTML(null, false);
renderOheng(null, false);
initTabs();
addMsg('ai', '안녕하세요, 명운사주 AI 상담사입니다.<br />위쪽에서 <b>사주풀이</b>를 시작하면 사주 원국을 기준으로 재물운·직업운·인연운을 차례로 풀어드려요.' +
  tipHTML('사주를 먼저 풀면 훨씬 구체적으로 답변드릴 수 있어요!'));


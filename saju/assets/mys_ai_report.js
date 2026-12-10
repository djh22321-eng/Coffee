/* =========================================================
   AI 정밀 통변 — 유료 심층 리포트에 덧붙이는 상담사 문체 통변 (2026-12-10)
   · Worker(llano-api)의 POST /saju/ai/report 를 부릅니다. OpenAI 키는 브라우저로 오지 않습니다.
   · Worker 가 아직 배포되지 않았으면(404) 버튼이 나타나지 않습니다.
     → 고객 화면에 눌러도 안 되는 버튼을 남기지 않고, 배포되면 자동으로 켜집니다.
   ========================================================= */
function mysAiBase(){
  try{
    const v = (window.LLANO_API_BASE || (window.localStorage && localStorage.getItem('llanoApiBase')) || '').toString().trim();
    return (v || 'https://llano-api.djh22321.workers.dev').replace(/\/+$/, '');
  }catch(e){ return 'https://llano-api.djh22321.workers.dev'; }
}
let __mysAiReady = null;
async function mysAiReady(){
  if (__mysAiReady !== null) return __mysAiReady;
  try{
    const c = sessionStorage.getItem('mysAiReady1');
    if (c === '0' || c === '1'){ __mysAiReady = (c === '1'); return __mysAiReady; }
  }catch(e){}
  try{
    const r = await fetch(mysAiBase() + '/saju/health');
    const j = await r.json().catch(function(){ return {}; });
    __mysAiReady = !!(r.ok && j && j.aiReport === true);
  }catch(e){ __mysAiReady = false; }
  try{ sessionStorage.setItem('mysAiReady1', __mysAiReady ? '1' : '0'); }catch(e){}
  return __mysAiReady;
}
function mysAiShowButton(){
  const b = document.getElementById('a4AiBtn');
  if (!b) return;
  mysAiReady().then(function(ok){ if (ok) b.hidden = false; });
}
const MYS_AI_EL = ['나무','불','흙','쇠','물'];
function mysAiFacts(){
  const d = a4Context();
  if (!d || !d.r) return '';
  const r = d.r;
  const C = window.SAJU_CORE_V3;
  if (!C) return '';
  const a = C.analyze({ dS: r.dS, yS: r.yS, mS: r.mS, mB: r.mB, stems: r.stems, branches: r.branches,
    solar: r.solar || null, gender: r.gender || (d.meta && d.meta.gender) || '남' },
    { gender: r.gender || (d.meta && d.meta.gender) || '남', nowYear: new Date().getFullYear() });
  const D = a.D, ec = D.elCount, out = [];
  const birth = (d.input && d.input.y) ? (d.input.y + '년 ' + d.input.m + '월 ' + d.input.d + '일 ' +
      (d.input.hourUnknown ? '시간 모름' : (d.input.h + '시'))) : '';
  out.push('■ 손님: ' + ((d.meta && d.meta.name) || '손님') + ' (' +
    ((d.meta && d.meta.gender) || '남') + ', ' + birth + '생)');
  out.push('■ 기준 나이: ' + new Date().getFullYear() + '년 = 만 ' + (new Date().getFullYear() - (d.input ? d.input.y : 0)) + '세');
  out.push('■ 여덟 글자 (시·일·월·년)');
  D.pillars.slice().reverse().forEach(function(p){
    out.push('  ' + p.key + '주: ' + p.sKo + p.bKo + ' | 위 글자 기운: ' + p.sGod + ' | 아래 글자 기운: ' + p.bGod);
  });
  out.push('■ 다섯 기운 개수: ' + MYS_AI_EL.map(function(n, i){ return n + ' ' + ec[i]; }).join(', '));
  out.push('■ 기운 묶음: 내 힘 ' + D.godGroup['비겁'] + ' · 받쳐주는 힘 ' + D.godGroup['인성'] +
    ' · 재주 ' + D.godGroup['식상'] + ' · 돈 ' + D.godGroup['재성'] + ' · 조직·규율 ' + D.godGroup['관성']);
  out.push('■ 격: ' + a.G.name);
  out.push('■ 힘의 세기: ' + a.strengthPct + '% (' + a.S.level + ')');
  out.push('■ 계절·온도: ' + D.season + ', ' + a.JK.temp + ' → ' + a.JK.name);
  out.push('■ 약이 되는 기운: ' + MYS_AI_EL[a.Y.yong] + ' / 도움: ' + MYS_AI_EL[a.Y.hee] +
    ' / 부담: ' + MYS_AI_EL[a.Y.gi] + ' / 조심: ' + MYS_AI_EL[a.Y.gu]);
  out.push('■ 10년 단위 흐름 (만 나이/연도)');
  a.daeun.forEach(function(x){
    out.push('  ' + x.fromAge + '~' + x.toAge + '세 (' + x.fromYear + '~' + x.toYear + ') ' +
      x.ko + ' | 위:' + x.sGod + ' 아래:' + x.bGod + ' | 성격:' + x.role + (x.current ? ' ← 지금 여기' : ''));
  });
  out.push('■ 해마다 들어오는 기운');
  a.seun.forEach(function(s){
    const yr = s.year || s.y;
    out.push('  ' + yr + '년 (' + (yr - (d.input ? d.input.y : 0)) + '세) ' + s.ko +
      ' | 위:' + s.sGod + ' 아래:' + s.bGod);
  });
  out.push('■ 특이 표시: ' + (a.sinsal || []).map(function(x){ return x.name + '(' + (x.at || []).join(',') + ')'; }).join(', '));
  return out.join('\n');
}
function mysAiStyle(){
  if (document.getElementById('mysAiStyle')) return;
  const st = document.createElement('style');
  st.id = 'mysAiStyle';
  st.textContent = '.mys-ai-v{background:#FFFCF6;border-left:3px solid #A63428;padding:9px 11px;margin:8px 0 10px;font-size:11pt;font-weight:800;line-height:1.6;}' +
    '.mys-ai-p{font-size:9.9pt;line-height:1.75;margin:0 0 7px;color:#3A3126;}' +
    '.mys-ai-p b{color:#B8862D;font-size:8pt;margin-right:4px;}' +
    '.mys-ai-t{width:100%;border-collapse:collapse;margin-top:6px;font-size:9pt;}' +
    '.mys-ai-t td{border-bottom:1px solid #EFE4D2;padding:4px 3px;vertical-align:top;}' +
    '.mys-ai-t td:first-child{width:17mm;color:#5B3B1D;font-weight:700;white-space:nowrap;}' +
    '.mys-ai-t td:nth-child(2){width:17mm;color:#B8862D;white-space:nowrap;}' +
    '.mys-ai-note{font-size:8pt;color:#8C7B62;margin-top:8px;}';
  document.head.appendChild(st);
}
function mysAiPageHTML(it, idx, total){
  const why = (it.why || []).map(function(w){
    return '<p class="mys-ai-p">' + (w.lead ? '<b>' + w.lead + '</b>' : '') + w.text + '</p>';
  }).join('');
  const tl = (it.timeline || []).map(function(t){
    let age = String(t.age || ''), yr = String(t.year || '');
    const y = yr.replace(/\D/g, '');
    if (y && age.indexOf(y) >= 0) age = age.replace(new RegExp('\\(?' + y + '년?\\)?'), '').trim();
    return '<tr><td>' + age + '</td><td>' + yr + '</td><td>' + (t.event || '') + '</td></tr>';
  }).join('');
  const doLi = (it['do'] || []).map(function(x){ return '<li>' + x + '</li>'; }).join('');
  const dontLi = (it.dont || []).map(function(x){ return '<li>' + x + '</li>'; }).join('');
  return '<div class="a4-page mys-ai-page">' +
    '<div class="rp-head"><div class="rp-brand"><img src="assets/logo_mark.png" alt="명운사주 로고" />' +
    '<div><b>명운사주</b><span>AI Precision Reading</span></div></div>' +
    '<div class="rp-docno">AI 정밀 통변 <b>' + (idx + 1) + ' / ' + total + '</b><br>만세력 판정 + 강의 규칙 · OpenAI</div></div>' +
    '<h2 class="rp-title">' + (it.title || '') + '</h2>' +
    '<div class="mys-ai-v">' + (it.head || '') + '</div>' + why +
    (tl ? '<table class="mys-ai-t">' + tl + '</table>' : '') +
    (doLi || dontLi ? '<div style="display:flex;gap:10px;margin-top:9px;font-size:9pt;">' +
      (doLi ? '<div style="flex:1;"><b style="color:#B8862D;">지킬 것</b><ul style="margin:4px 0 0 14px;">' + doLi + '</ul></div>' : '') +
      (dontLi ? '<div style="flex:1;"><b style="color:#A63428;">피할 것</b><ul style="margin:4px 0 0 14px;">' + dontLi + '</ul></div>' : '') +
      '</div>' : '') +
    '<div class="mys-ai-note">이 장은 사주 엔진의 판정 자료를 AI가 상담사 문체로 풀어 쓴 것입니다. 나이는 만 나이입니다.</div>' +
    '<div class="rp-foot"><span><b>명운사주</b> · AI 정밀 통변 · 상담·문의 ' + A4_MAIL + '</span><span>AI ' + (idx + 1) + '</span></div>' +
    '</div>';
}
async function mysAiGenerate(){
  const btn = document.getElementById('a4AiBtn');
  const doc = document.getElementById('a4Doc');
  if (!doc) return;
  const facts = mysAiFacts();
  if (!facts) { if (typeof mysToast === 'function') mysToast('먼저 사주풀이를 시작해 주세요.'); return; }
  const old = doc.getElementById ? null : null;
  document.querySelectorAll('.mys-ai-page').forEach(function(e){ e.remove(); });
  if (btn) { btn.disabled = true; btn.dataset.t = btn.textContent; btn.textContent = 'AI 통변 작성 중… (1분 안팎)'; }
  mysAiStyle();
  const load = document.createElement('div');
  load.className = 'a4-page mys-ai-page';
  load.innerHTML = '<div class="rp-head"><div class="rp-brand"><img src="assets/logo_mark.png" alt="" /><div><b>명운사주</b><span>AI Precision Reading</span></div></div></div>' +
    '<h2 class="rp-title">AI 정밀 통변을 쓰고 있습니다</h2><p class="mys-ai-p">여덟 글자 판정 자료를 읽고 상담사 문체로 풀어 쓰는 중입니다. 보통 40~90초 걸립니다.</p>';
  doc.appendChild(load);
  load.scrollIntoView({ behavior: 'smooth', block: 'start' });
  try{
    const r = await fetch(mysAiBase() + '/saju/ai/report', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ facts: facts, sections: ['personality', 'money', 'now'], mode: 'quick',
        profile: { name: (a4Context().meta && a4Context().meta.name) || '', gender: (a4Context().meta && a4Context().meta.gender) || '',
                   birth: (a4Context().input ? (a4Context().input.y + '.' + a4Context().input.m + '.' + a4Context().input.d) : '') } })
    });
    const j = await r.json().catch(function(){ return {}; });
    load.remove();
    if (!j || !j.ok || !j.items || !j.items.length){
      if (typeof mysToast === 'function') mysToast((j && j.message) || 'AI 통변을 만들지 못했습니다. 잠시 뒤 다시 시도해 주세요.');
      return;
    }
    const html = j.items.map(function(it, i){ return mysAiPageHTML(it, i, j.items.length); }).join('');
    doc.insertAdjacentHTML('beforeend', html);
    const first = doc.querySelectorAll('.mys-ai-page')[0];
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (typeof mysToast === 'function') mysToast('AI 정밀 통변 ' + j.items.length + '장을 리포트 뒤에 붙였습니다. 인쇄하면 PDF에 함께 들어갑니다.');
  }catch(e){
    load.remove();
    if (typeof mysToast === 'function') mysToast('AI 통변 서버에 연결하지 못했습니다.');
  }finally{
    if (btn) { btn.disabled = false; btn.textContent = btn.dataset.t || 'AI 정밀 통변'; }
  }
}

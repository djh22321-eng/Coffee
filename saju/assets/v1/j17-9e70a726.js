
/* =========================================================
   명운사주 — ⚙️ 관리자(ADMIN) 메뉴
   ---------------------------------------------------------
   · 관리자 전용 (대표 계정 llano7295 로그인 시에만 열림)
   · ① 회원·정회원 승인  ② 상담·PDF·정회원 접수 내역(CSV)
   · ③ 의뢰인 A4 분석자료 즉시 발행(23쪽 인쇄/PDF)
   · ④ 상품 가격·상단 안내 문구 설정
   · 회원·접수·승인은 서버(llano-api)와 실시간 연동 — 다른 기기에서도 동일
   · 서버에 닿지 않으면 이 브라우저(localStorage) 자료로 동작
   ========================================================= */
const MYS_KEY_ORDERS = 'mys_orders_v1';
const MYS_KEY_SET    = 'mys_settings_v2';
const MYS_SET_DEF = {
  ai: 9900, pdf: 19000, call15: 20000, call40: 40000, call60: 70000,
  notice: '정회원 가입 시 6대 영역 심층 풀이와 A4 사주풀이 분석 자료(PDF 23쪽)를 바로 이용하실 수 있습니다.'
};
const ADM_KIND = { chat: 'AI 상담', report: 'PDF 리포트', call: '전화 상담', issue: 'A4 발행', member: '정회원 신청' };
let adminFilter = 'all';

/* ---------- 공통 ---------- */
function adm$(id){ return document.getElementById(id); }
function admEsc(s){
  return String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function admNum(n){ return Number(n || 0).toLocaleString('ko-KR'); }
function admWon(n){ return admNum(n) + '원'; }
function admDate(iso){
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '-';
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
function admIsAdmin(){ return typeof memberIsAdmin === 'function' && memberIsAdmin(); }

/* ---------- 저장 ---------- */
function adminOrdersRaw(){ const v = mysRead(MYS_KEY_ORDERS, []); return Array.isArray(v) ? v : []; }
function adminOrdersSave(list){ return mysWrite(MYS_KEY_ORDERS, list); }
function adminSettingsGet(){
  const v = mysRead(MYS_KEY_SET, null);
  return Object.assign({}, MYS_SET_DEF, (v && typeof v === 'object') ? v : {});
}
function adminSettingsSave(s){ return mysWrite(MYS_KEY_SET, s); }

/* ---------- 서버 실시간 연동 (2026-12-09) ----------
   · 라노 API(llano-api)의 /saju/admin/* 에서 모든 기기의 접수·회원을 읽고 승인합니다.
   · 관리자 PIN(Worker Secret ADMIN_PIN · 라노 관리자와 같은 값)은 서버에서만 대조합니다.
     2026-12-11 보안 개편 — PIN 을 localStorage(브라우저에 계속 남음)에 두지 않고,
     이 창(sessionStorage)에만 둡니다. 창을 닫으면 지워지므로 다시 열 때 한 번 더 넣습니다.
   · 서버에 닿지 않으면 지금처럼 이 브라우저(localStorage) 자료만 보여 줍니다. */
const MYS_KEY_PIN = 'mys_admin_pin_v1';
const ADM_SRV = { ok: false, tried: false, at: 0, orders: [], members: [], stats: null, error: '', busy: false };
let ADM_TIMER = null;

/* 이 창에서만 쓰는 관리자 PIN — localStorage 에 남기지 않습니다. */
function admPinSs(){ try { return String(sessionStorage.getItem(MYS_KEY_PIN) || '').trim(); } catch (e) { return ''; } }
function admPin(){ return admPinSs(); }
function admPinSave(v){
  const t = String(v || '').trim();
  try { if (t) sessionStorage.setItem(MYS_KEY_PIN, t); else sessionStorage.removeItem(MYS_KEY_PIN); } catch (e) {}
  try { localStorage.removeItem(MYS_KEY_PIN); } catch (e) {}   /* 예전에 남은 PIN 정리 */
}
function admSrvHead(){ return { 'X-Admin-Pin': admPin() }; }

async function admServerLoad(force){
  if (typeof mysApi !== 'function') return null;
  if (ADM_SRV.busy) return null;
  if (!force && ADM_SRV.tried && (Date.now() - ADM_SRV.at) < 4000) return ADM_SRV;
  ADM_SRV.busy = true;
  ADM_SRV.tried = true;
  try {
    if (!admPin()){
      ADM_SRV.ok = false; ADM_SRV.error = 'PIN';
      return ADM_SRV;
    }
    const [o, m] = await Promise.all([
      mysApi('/saju/admin/orders', { headers: admSrvHead() }),
      mysApi('/saju/admin/members', { headers: admSrvHead() })
    ]);
    if (o && o.ok){ ADM_SRV.orders = o.orders || []; ADM_SRV.stats = o; ADM_SRV.ok = true; ADM_SRV.error = ''; }
    else { ADM_SRV.ok = false; ADM_SRV.error = (o && (o.message || o.error)) || 'ERR'; }
    if (m && m.ok) ADM_SRV.members = m.members || [];
    ADM_SRV.at = Date.now();
  } finally { ADM_SRV.busy = false; }
  return ADM_SRV;
}
function admSrvBadge(){
  if (!admPin()) return '<span class="adm-sub">서버 미연결 · ④ 가격·공지에서 PIN 입력</span>';
  if (ADM_SRV.ok) return '<span class="adm-sub" style="color:#1F7A4D;font-weight:800;">● 서버 실시간 연결</span>';
  if (ADM_SRV.error === 'ADMIN_PIN') return '<span class="adm-sub" style="color:#B3261E;font-weight:800;">PIN이 맞지 않습니다</span>';
  return '<span class="adm-sub" style="color:#B3261E;font-weight:800;">서버 연결 실패</span>';
}
async function admServerPost(path, body){
  const r = await mysApi(path, { method: 'PATCH', headers: admSrvHead(), body: body });
  if (r && r.ok) return r;
  if (r && (r.error === 'ADMIN_PIN')) mysToast('관리자 PIN이 맞지 않습니다. ④ 가격·공지 탭에서 PIN을 다시 입력해 주세요.');
  else if (r && r.offline) mysToast('서버에 연결하지 못했습니다. 잠시 뒤 다시 시도해 주세요.');
  else mysToast((r && (r.message || r.error)) || '처리하지 못했습니다.');
  return r;
}
function admRefreshAll(){
  adminRenderMembers();
  adminRenderOrders();
}

/* ---------- 열기 · 닫기 · 탭 ---------- */
function adminOpen(){
  if (!admIsAdmin()){
    mysToast('관리자만 열 수 있습니다. 대표 계정으로 로그인해 주세요.');
    if (typeof openAuth === 'function') openAuth('login');
    return;
  }
  adminApplySettings();
  adminTab('members');
  const m = adm$('adminModal');
  if (m){
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  admServerLoad(true).then(() => { adminRenderMembers(); adminRenderOrders(); admServerNote(); });
  /* 2026-12-13 — 20초마다 서버 목록을 다시 읽어 KV 무료 한도(list 1,000회/일)를
     금방 써 버렸습니다. 자동 새로고침을 60초로 늘리고, 서버도 30초 캐시를 씁니다.
     창을 열 때와 탭을 바꿀 때는 그대로 최신 상태를 확인합니다. */
  if (!ADM_TIMER) ADM_TIMER = setInterval(() => {
    const mod = adm$('adminModal');
    if (!mod || !mod.classList.contains('open')) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    admServerLoad(false).then(() => { adminRenderMembers(); adminRenderOrders(); });
  }, 60000);
}
function adminOnLogout(){
  const m = adm$('adminModal');
  if (m){ m.classList.remove('open'); document.body.style.overflow = ''; }
  if (ADM_TIMER){ clearInterval(ADM_TIMER); ADM_TIMER = null; }
}
function adminTab(name){
  document.querySelectorAll('#adminModal .adm-tab').forEach(b => {
    const on = b.dataset.atab === name;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  document.querySelectorAll('#adminModal .adm-pane').forEach(p => p.classList.toggle('on', p.id === 'admPane-' + name));
  if (name === 'members' || name === 'orders'){
    admServerLoad(false).then(() => { adminRenderMembers(); adminRenderOrders(); });
  }
  if (name === 'members') adminRenderMembers();
  if (name === 'orders') adminRenderOrders();
  if (name === 'issue'){ adminInitIssueForm(); adminRenderIssueHistory(); }
  if (name === 'settings') adminFillSettingsUI();
}

/* =========================================================
   ① 회원 · 정회원 승인  (서버 회원 + 이 브라우저 회원)
   ========================================================= */
function adminMemberRowsLocal(){
  return mysUsers().map(u => ({
    name: u.name || '(이름 없음)',
    email: u.email || '',
    plan: u.plan === 'member' ? 'member' : (u.plan === 'pending' ? 'pending' : 'free'),
    since: u.since || null,
    expireAt: u.expireAt || null,
    admin: false,
    by: u.by || '',
    src: 'local'
  }));
}
function adminMemberRows(){
  const rows = [];
  rows.push({ name: MYS_ADMIN.name + ' (대표)', email: MYS_ADMIN.id, emailRaw: '', plan: 'admin', since: null, admin: true, by: '', src: 'admin' });
  if (ADM_SRV.ok && ADM_SRV.members.length){
    const seen = {};
    ADM_SRV.members.forEach(m => {
      seen[String(m.email || '').toLowerCase()] = 1;
      rows.push({
        name: m.name || '(이름 없음)', email: m.email || '', plan: m.active ? 'member' : (m.plan === 'admin' ? 'admin' : (m.pendingOrder ? 'pending' : 'free')),
        since: m.since || null, expireAt: m.expireAt || null, memberCode: m.memberCode || '', admin: false, by: '', src: 'server'
      });
    });
    adminMemberRowsLocal().forEach(r => {
      if (r.plan !== 'free' && !seen[String(r.email || '').toLowerCase()]) rows.push(Object.assign({}, r, { src: 'local' }));
    });
  } else {
    adminMemberRowsLocal().forEach(r => rows.push(r));
  }
  return rows;
}
function adminGradeHTML(plan){
  const map = {
    admin:   ['admin', '👑 관리자'],
    member:  ['member', '정회원'],
    pending: ['pending', '승인 대기'],
    free:    ['free', '일반회원']
  };
  const m = map[plan] || map.free;
  return `<span class="adm-grade ${m[0]}">${m[1]}</span>`;
}
function admExpireText(iso){
  if (!iso) return '-';
  const t = Date.parse(iso);
  if (!isFinite(t)) return '-';
  if (t < Date.now()) return '<span class="adm-sub">만료</span>';
  const d = new Date(t);
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}까지`;
}
function adminRenderMembers(){
  if (!adm$('admMemberTbl')) return;
  const rows = adminMemberRows();
  const nAll = rows.length;
  const nMember = rows.filter(r => r.plan === 'member' || r.plan === 'admin').length;
  const nFree = rows.filter(r => r.plan === 'free').length;
  const nPend = rows.filter(r => r.plan === 'pending').length;
  const srv = ADM_SRV.ok && ADM_SRV.stats ? '' : '';
  adm$('admMemberStats').innerHTML =
    `<div class="adm-stat"><span>전체 회원</span><b>${nAll}<i>명</i></b></div>` +
    `<div class="adm-stat"><span>정회원</span><b>${nMember}<i>명</i></b></div>` +
    `<div class="adm-stat"><span>일반회원</span><b>${nFree}<i>명</i></b></div>` +
    `<div class="adm-stat"><span>승인 대기</span><b>${nPend}<i>건</i></b></div>`;

  const head = `<thead><tr><th>이름</th><th>아이디(이메일)</th><th>등급</th><th>정회원 기간</th><th>가입일</th><th style="text-align:right;">관리</th></tr></thead>`;
  const body = rows.map(r => {
    const acts = r.admin
      ? `<span class="adm-sub">최고 관리자</span>`
      : `<div class="adm-acts">` +
          (r.plan === 'member'
            ? `<button class="adm-btn sm" type="button" onclick="adminSetPlan('${admEsc(r.email)}','free')">정회원 해제</button>`
            : `<button class="adm-btn sm primary" type="button" onclick="adminSetPlan('${admEsc(r.email)}','member')">정회원 승인</button>`) +
          `<button class="adm-btn sm danger" type="button" onclick="adminDelMember('${admEsc(r.email)}')" title="회원 삭제">×</button>` +
        `</div>`;
    const tag = r.src === 'server' ? ' <span class="adm-sub">●</span>' : (r.src === 'local' ? ' <span class="adm-sub">(이 브라우저)</span>' : '');
    return `<tr>
      <td><b>${admEsc(r.name)}</b></td>
      <td>${admEsc(r.email)}${tag}${r.memberCode ? `<br /><span class="adm-sub">${admEsc(r.memberCode)}</span>` : ''}</td>
      <td>${adminGradeHTML(r.plan)}</td>
      <td class="adm-sub">${admExpireText(r.expireAt)}</td>
      <td class="adm-sub">${r.since ? admDate(r.since).slice(0, 10) : '-'}</td>
      <td>${acts}</td>
    </tr>`;
  }).join('');
  adm$('admMemberTbl').innerHTML = head + `<tbody>${body}</tbody>`;
  admServerNote();
}
function admServerNote(){
  const el = adm$('admServerNote');
  if (el) el.innerHTML = admSrvBadge() + (ADM_SRV.ok ? ` · 접수 ${(ADM_SRV.stats && ADM_SRV.stats.stats ? ADM_SRV.stats.stats.total : ADM_SRV.orders.length)}건 · 회원 ${ADM_SRV.members.length}명` : '');
}
async function adminSetPlan(email, plan){
  if (!admIsAdmin()) return;
  const list = mysUsers();
  const u = list.find(x => (x.email || '').toLowerCase() === String(email).toLowerCase());
  if (u){
    u.plan = plan;
    mysSaveUsers(list);
    if (MEMBER.user && (MEMBER.user.email || '').toLowerCase() === u.email.toLowerCase()){
      MEMBER.user.plan = plan;
      mysWrite(MYS_KEY_SESS, MEMBER.user);
      if (typeof memberApply === 'function') memberApply();
    }
  }
  if (admPin()){
    const r = await admServerPost('/saju/admin/members', { email: email, plan: plan, days: plan === 'member' ? 365 : 0 });
    if (r && r.ok){ await admServerLoad(true); }
  }
  adminRenderMembers();
  adminRenderOrders();
  mysToast(`${email} 님을 ${plan === 'member' ? '정회원으로 승인' : '일반회원으로'} 변경했습니다.`);
}
async function adminDelMember(email){
  if (!admIsAdmin()) return;
  const list = mysUsers();
  const u = list.find(x => (x.email || '').toLowerCase() === String(email).toLowerCase());
  if (!window.confirm(`${u ? u.name : email} 회원을 삭제할까요? 되돌릴 수 없습니다.`)) return;
  if (u) mysSaveUsers(list.filter(x => x !== u));
  if (admPin()){
    const r = await admServerPost('/saju/admin/members', { email: email, action: 'delete' });
    if (r && r.ok) await admServerLoad(true);
  }
  adminRenderMembers();
  mysToast('회원을 삭제했습니다.');
}
function adminGenPw(){
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let s = '';
  for (let i = 0; i < 3; i++) s += chars[Math.floor(Math.random() * chars.length)];
  adm$('admNewPw').value = 'ms' + s + Math.floor(100 + Math.random() * 900);
}
async function adminAddMember(){
  if (!admIsAdmin()) return;
  const name = (adm$('admNewName').value || '').trim();
  const email = (adm$('admNewEmail').value || '').trim();
  let pw = (adm$('admNewPw').value || '').trim();
  const plan = adm$('admNewPlan').value === 'member' ? 'member' : 'free';
  if (!name){ mysToast('이름을 입력해 주세요.'); adm$('admNewName').focus(); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ mysToast('이메일(아이디) 형식을 확인해 주세요.'); adm$('admNewEmail').focus(); return; }
  if (pw.length < 6){ adminGenPw(); pw = adm$('admNewPw').value; }
  const list = mysUsers();
  if (list.some(x => (x.email || '').toLowerCase() === email.toLowerCase())){
    mysToast('이미 등록된 이메일입니다. 등급은 회원 목록에서 바꿀 수 있습니다.');
    return;
  }
  list.push({ name, email, hash: mysHash(pw), plan, since: Date.now(), by: 'admin' });
  mysSaveUsers(list);
  let srvOk = false;
  if (admPin()){
    const r = await admServerPost('/saju/admin/members', { action: 'create', name: name, email: email, pwLegacy: mysHash(pw), plan: plan });
    if (r && r.ok){ srvOk = true; await admServerLoad(true); }
  }
  const box = adm$('admIssueBox');
  if (box){
    box.hidden = false;
    box.innerHTML =
      `<b>${admEsc(name)}</b>님 회원을 추가했습니다${srvOk ? ' (서버 저장 · 어느 기기에서나 로그인)' : ' (이 브라우저에만)'}. 아래 내용을 의뢰인에게 전달해 주세요.<br />` +
      `· 아이디(이메일) <span class="k">${admEsc(email)}</span><br />` +
      `· 비밀번호 <span class="k">${admEsc(pw)}</span><br />` +
      `· 등급 ${plan === 'member' ? '정회원' : '일반회원'}<br />` +
      `<button class="adm-btn sm" type="button" onclick="adminCopyIssue('${admEsc(email)}','${admEsc(pw)}','${admEsc(name)}')">전달 문구 복사</button>`;
  }
  adm$('admNewName').value = '';
  adm$('admNewEmail').value = '';
  adm$('admNewPw').value = '';
  adminRenderMembers();
  mysToast(name + '님을 회원으로 추가했습니다.');
}
function adminCopyIssue(email, pw, name){
  const text = `[명운사주] ${name}님 정회원 안내\n· 접속 주소 https://myeongunsaju.com\n· 아이디(이메일) ${email}\n· 비밀번호 ${pw}\n로그인하시면 6대 영역 심층 풀이와 A4 사주풀이 분석 자료(PDF)를 바로 이용하실 수 있습니다.`;
  const done = () => mysToast('전달 문구를 복사했습니다. 문자·메신저에 붙여넣어 보내 주세요.');
  if (navigator.clipboard && window.isSecureContext){
    navigator.clipboard.writeText(text).then(done).catch(() => { legacyCopy(text) ? done() : mysToast('복사가 막혀 있습니다. 내용을 직접 선택해 복사해 주세요.'); });
  } else {
    legacyCopy(text) ? done() : mysToast('복사가 막혀 있습니다. 내용을 직접 선택해 복사해 주세요.');
  }
}

/* =========================================================
   ② 상담 · PDF · 정회원 접수  (서버 접수 = 모든 기기)
   ========================================================= */
function adminOrderAdd(o){
  const rec = Object.assign({
    id: 'MS' + Date.now().toString(36).toUpperCase() + Math.floor(Math.random() * 90 + 10),
    at: new Date().toISOString(),
    kind: 'call', product: '', price: 0,
    name: '', phone: '', birth: '', time: '', when: '', memo: '', focus: '',
    status: '대기', source: '사이트 신청서'
  }, o || {});
  const list = adminOrdersRaw();
  if (list.some(x => x.id === rec.id)) return rec;
  list.unshift(rec);
  adminOrdersSave(list.slice(0, 800));
  const tbl = adm$('admOrderTbl');
  if (tbl && adm$('adminModal') && adm$('adminModal').classList.contains('open')) adminRenderOrders();
  return rec;
}
function adminRecordBooking(){
  /* 신청서 제출(복사·이메일 접수) 시 이 브라우저의 접수 내역에 자동 기록한다 */
  const o = (typeof currentPayOption === 'function') ? currentPayOption() : { label: '', price: 0 };
  const v = (typeof bookingFields === 'function') ? bookingFields() : {};
  if (!v || !v.name) return null;
  const now = Date.now();
  const dup = adminOrdersRaw().some(r =>
    r.name === v.name && r.phone === v.phone && r.product === o.label &&
    (now - new Date(r.at).getTime()) < 120000);
  if (dup) return null;
  return adminOrderAdd({
    kind: (typeof payKey !== 'undefined') ? payKey : 'call',
    product: o.label, price: o.price,
    name: v.name, phone: v.phone, birth: v.birth, time: v.time, when: v.when, memo: v.memo,
    focus: (typeof memberFocusValues === 'function') ? memberFocusValues() : '',
    status: '대기', source: '사이트 신청서'
  });
}
/* 서버 접수 → 화면 행 모양으로 */
function admServerOrderRows(){
  return ADM_SRV.orders.map(o => ({
    id: o.id, receipt: o.receipt, at: o.at,
    kind: o.product === 'ai' ? 'chat' : (o.product === 'pdf' ? 'report' : (String(o.product).indexOf('call') === 0 ? 'call' : 'member')),
    product: o.productLabel || o.product, price: o.price,
    name: o.name || '', phone: o.contact || '', birth: o.birth || '', time: o.time || '',
    when: o.when || '', memo: [o.focus, o.memo].filter(Boolean).join(' · '), depositor: o.depositor || '',
    focus: o.focus || '',
    status: o.status, statusLabel: o.statusLabel, expiresAt: o.expiresAt || null,
    source: o.source || '서버', src: 'server', email: o.email || ''
  }));
}
function adminFilteredOrders(){
  if (ADM_SRV.ok){
    const all = admServerOrderRows();
    if (adminFilter === 'all') return all;
    return all.filter(r => r.status === adminFilter);
  }
  const all = adminOrdersRaw();
  return adminFilter === 'all' ? all : all.filter(r => r.status === adminFilter);
}
function adminStatusTag(r){
  const s = r.status;
  const map = { wait: ['wait', '입금 대기'], approved: ['done', '정회원 승인'], rejected: ['wait', '반려'], done: ['done', '완료'], '대기': ['wait', '대기'], '완료': ['done', '완료'] };
  const m = map[s] || ['wait', r.statusLabel || s || '대기'];
  return `<span class="adm-st ${m[0]}">${admEsc(m[1])}</span>`;
}
function adminRenderOrders(){
  if (!adm$('admOrderTbl')) return;
  const all = adminFilteredOrders();
  const isSrv = ADM_SRV.ok;
  const wait = all.filter(r => r.status === 'wait' || r.status === '대기').length;
  const done = all.filter(r => r.status === 'approved' || r.status === 'done' || r.status === '완료').length;
  const today = new Date().toISOString().slice(0, 10);
  const nToday = all.filter(r => String(r.at || '').slice(0, 10) === today).length;
  const revenue = isSrv && ADM_SRV.stats ? (ADM_SRV.stats.revenue || 0) : 0;
  adm$('admOrderStats').innerHTML =
    `<div class="adm-stat"><span>전체 접수</span><b>${all.length}<i>건</i></b></div>` +
    `<div class="adm-stat"><span>입금 대기</span><b>${wait}<i>건</i></b></div>` +
    `<div class="adm-stat"><span>승인·완료</span><b>${done}<i>건</i></b></div>` +
    `<div class="adm-stat"><span>오늘 접수</span><b>${nToday}<i>건</i></b></div>` +
    (isSrv ? `<div class="adm-stat"><span>승인 매출</span><b>${admNum(revenue)}<i>원</i></b></div>` : '');

  document.querySelectorAll('#admFilters .adm-chip').forEach(b => b.classList.toggle('on', b.dataset.of === adminFilter));

  const rows = all;
  const head = `<thead><tr><th>접수일시</th><th>접수번호</th><th>의뢰인 · 연락처</th><th>상품 · 금액</th><th>입금자명</th><th>생년월일시</th><th>상태</th><th style="text-align:right;">관리</th></tr></thead>`;
  if (!rows.length){
    adm$('admOrderTbl').innerHTML = head + `<tbody><tr><td colspan="8"><div class="adm-empty">${adminFilter === 'all' ? '아직 접수된 내역이 없습니다.' : '이 상태의 접수가 없습니다.'}</div></td></tr></tbody>`;
    return;
  }
  const body = rows.map(r => {
    const priceLine = r.price ? `<span class="adm-sub">${admWon(r.price)}</span>` : '';
    const birth = [r.birth, r.time].filter(Boolean).join(' ') || '-';
    const acts = r.src === 'server'
      ? `<div class="adm-acts">` +
          (r.status === 'wait' ? `<button class="adm-btn sm ok" type="button" onclick="adminSrvApprove('${admEsc(r.id)}')">승인</button>` +
            `<button class="adm-btn sm" type="button" onclick="adminSrvStatus('${admEsc(r.id)}','rejected')">반려</button>` : '') +
          (r.status === 'approved' ? `<button class="adm-btn sm" type="button" onclick="adminSrvStatus('${admEsc(r.id)}','done')">완료</button>` : '') +
          `<button class="adm-btn sm danger" type="button" onclick="adminSrvDelete('${admEsc(r.id)}')" title="삭제">×</button>` +
        `</div>`
      : `<div class="adm-acts">
          <button class="adm-btn sm ${r.status === '완료' ? '' : 'ok'}" type="button" onclick="adminOrderStatus('${admEsc(r.id)}')">${r.status === '완료' ? '대기로' : '완료'}</button>
          <button class="adm-btn sm danger" type="button" onclick="adminOrderDel('${admEsc(r.id)}')" title="삭제">×</button>
        </div>`;
    return `<tr>
      <td class="adm-sub" style="white-space:nowrap;">${admDate(r.at)}</td>
      <td style="white-space:nowrap;"><b style="font-size:11.4px;">${admEsc(r.receipt || r.id)}</b></td>
      <td><b>${admEsc(r.name || '-')}</b><br /><span class="adm-sub">${admEsc(r.phone || '-')}${r.email ? ' · ' + admEsc(r.email) : ''}</span>${r.focus ? `<br /><span class="adm-sub adm-focus">🎯 ${admEsc(r.focus)}</span>` : ''}</td>
      <td><b style="font-size:11.6px;">${admEsc(shortProd(r))}</b><br />${priceLine}</td>
      <td class="adm-sub">${admEsc(r.depositor || r.name || '-')}</td>
      <td class="adm-sub">${admEsc(birth)}</td>
      <td>${adminStatusTag(r)}${r.expiresAt ? `<br /><span class="adm-sub">${admExpireText(r.expiresAt)}</span>` : ''}</td>
      <td>${acts}</td>
    </tr>`;
  }).join('');
  adm$('admOrderTbl').innerHTML = head + `<tbody>${body}</tbody>`;
}
function shortProd(r){
  const k = ADM_KIND[r.kind] || '';
  return (k ? k + ' · ' : '') + (r.product || '');
}
function adminOrderFilter(f){
  adminFilter = f;
  adminRenderOrders();
}
async function adminSrvApprove(id){
  if (!admIsAdmin()) return;
  const r = await admServerPost('/saju/admin/orders', { id: id, action: 'approve' });
  if (r && r.ok){ await admServerLoad(true); admRefreshAll(); mysToast('정회원으로 승인했습니다. 의뢰인이 로그인하면 바로 열립니다.'); }
}
async function adminSrvStatus(id, st){
  if (!admIsAdmin()) return;
  const r = await admServerPost('/saju/admin/orders', { id: id, action: st });
  if (r && r.ok){ await admServerLoad(true); adminRenderOrders(); mysToast('상태를 바꿨습니다.'); }
}
async function adminSrvDelete(id){
  if (!admIsAdmin()) return;
  if (!window.confirm('이 접수를 삭제할까요? 되돌릴 수 없습니다.')) return;
  const r = await admServerPost('/saju/admin/orders', { id: id, action: 'delete' });
  if (r && r.ok){ await admServerLoad(true); adminRenderOrders(); mysToast('접수를 삭제했습니다.'); }
}
function adminOrderStatus(id){
  if (!admIsAdmin()) return;
  const list = adminOrdersRaw();
  const r = list.find(x => x.id === id);
  if (!r) return;
  r.status = r.status === '완료' ? '대기' : '완료';
  adminOrdersSave(list);
  adminRenderOrders();
  mysToast(`접수 상태를 ‘${r.status}’로 바꿨습니다.`);
}
function adminOrderDel(id){
  if (!admIsAdmin()) return;
  const list = adminOrdersRaw();
  const r = list.find(x => x.id === id);
  if (!r) return;
  if (!window.confirm(`${r.name || '접수'} 건을 삭제할까요?`)) return;
  adminOrdersSave(list.filter(x => x.id !== id));
  adminRenderOrders();
  mysToast('접수 내역을 삭제했습니다.');
}
function adminClearOrders(){
  if (!admIsAdmin()) return;
  if (!adminOrdersRaw().length){ mysToast('삭제할 내역이 없습니다.'); return; }
  if (!window.confirm('이 브라우저에 저장된 접수 내역을 모두 삭제할까요? 서버 접수는 ② 목록에서 건별로 삭제합니다.')) return;
  adminOrdersSave([]);
  adminRenderOrders();
  mysToast('이 브라우저의 접수 내역을 모두 삭제했습니다.');
}
function adminAddTestOrder(){
  if (!admIsAdmin()) return;
  adminOrderAdd({
    kind: 'call',
    product: '30분 무제한 사주 상담',
    price: 40000,
    name: '테스트 의뢰인',
    phone: '010-0000-0000',
    birth: '1980-03-15 오전 9:20',
    time: '',
    when: '테스트 접수 (확인용)',
    memo: '관리자 화면 확인용 예시입니다.',
    status: '대기',
    source: '관리자 테스트'
  });
  mysToast('테스트 접수 1건을 추가했습니다.');
}
function adminExportCSV(){
  if (!admIsAdmin()) return;
  const rows = adminFilteredOrders();
  if (!rows.length){ mysToast('내보낼 접수 내역이 없습니다.'); return; }
  const head = ['접수일시', '접수번호', '구분', '상품', '금액', '의뢰인', '연락처', '로그인 이메일', '입금자명', '생년월일', '태어난시간', '희망시간', '메모', '상태', '경로'];
  const q = s => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"';
  const lines = [head.join(',')].concat(rows.map(r => [
    admDate(r.at), r.receipt || r.id, ADM_KIND[r.kind] || '', r.product, r.price, r.name, r.phone,
    r.email || '', r.depositor || '', r.birth, r.time, r.when, r.memo, r.statusLabel || r.status, r.source
  ].map(q).join(',')));
  const csv = '\ufeff' + lines.join('\r\n');
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  const name = `myeongunsaju_orders_${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}.csv`;
  try {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1200);
    mysToast('CSV 파일을 내려받았습니다. (엑셀에서 바로 열립니다)');
  } catch (e){
    mysToast('이 브라우저에서 CSV 저장이 막혀 있습니다. 접수 내역을 직접 복사해 주세요.');
  }
}

/* =========================================================
   ③ 의뢰인 A4 분석자료 즉시 발행
   ========================================================= */
function adminIssueA4(printAfter){
  if (!admIsAdmin()) return;
  const name = (adm$('aiName').value || '').trim() || '고객';
  const y = Number(adm$('aiYear').value);
  const mo = Number(adm$('aiMonth').value);
  const d = Number(adm$('aiDay').value);
  if (!y || !mo || !d){ mysToast('생년월일을 선택해 주세요.'); return; }
  if (y < 1900 || y > 2049){ mysToast('1900~2049년 출생만 발행할 수 있습니다.'); return; }
  const hourUnknown = adm$('aiHourUnknown').checked;
  const h12 = Number(adm$('aiHour').value || 12);
  const isPM = adm$('aiAmpm').value === 'pm';
  const h = hourUnknown ? 12 : (h12 % 12) + (isPM ? 12 : 0);
  const mi = hourUnknown ? 0 : Number(adm$('aiMin').value || 0);
  const regionMin = hourUnknown ? 0 : Number(adm$('aiRegion').value || 0);
  const gender = adm$('aiGender').value === '여' ? '여' : '남';
  const job = adm$('aiJob').value || '';
  const marital = adm$('aiMarital').value || '';
  const note = (adm$('aiNote').value || '').trim();
  const regionText = adm$('aiRegion').selectedOptions && adm$('aiRegion').selectedOptions[0]
    ? adm$('aiRegion').selectedOptions[0].textContent : '';

  const input = { y, m: mo, d, h, mi, hourUnknown, ziRule: 'ya', dst: true, regionMin };
  let result;
  try { result = computeSaju(input); }
  catch (err){ console.error(err); mysToast('계산 중 문제가 발생했습니다. 생년월일시를 확인해 주세요.'); return; }

  let lunarInfo = null;
  try { if (typeof solarToLunar === 'function') lunarInfo = solarToLunar(y, mo, d); } catch (e){ lunarInfo = null; }

  const meta = {
    name, gender, hourUnknown, ziRule: 'ya', region: regionMin, regionLabel: regionText,
    situation: { job, marital }
  };

  /* 의뢰인 사주로 갈아끼우고 A4 미리보기를 연다 (닫으면 원래 화면 상태로 복구) */
  window.__admPrevLast = (typeof state !== 'undefined') ? state.last : null;
  window.__admPrevAnalysis = (typeof state !== 'undefined') ? state.analysis : null;
  state.last = { input, result, name, meta, lunarInfo };
  state.analysis = analyse(result, meta);

  adminOrderAdd({
    kind: 'issue',
    product: 'A4 사주풀이 분석 자료 (23쪽) 발행',
    price: 0,
    name,
    phone: '',
    birth: `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
    time: hourUnknown ? '시간 모름' : `${String(h).padStart(2, '0')}:${String(mi).padStart(2, '0')}`,
    when: '',
    memo: [regionText, job, marital, note].filter(Boolean).join(' · '),
    status: '완료',
    source: '관리자 발행'
  });

  closeModal('adminModal');
  if (typeof openA4Report === 'function') openA4Report();
  if (printAfter){
    setTimeout(() => { try { printA4Report(); } catch (e){} }, 420);
  }
  adminRenderIssueHistory();
  mysToast(`${name}님 A4 분석자료를 열었습니다. 위의 ‘PDF로 저장 / 인쇄’ 버튼을 눌러 주세요.`);
}
function adminRenderIssueHistory(){
  const box = adm$('admIssueHistory');
  if (!box) return;
  const rows = adminOrdersRaw().filter(r => r.kind === 'issue').slice(0, 5);
  if (!rows.length){ box.innerHTML = '<div class="adm-empty" style="padding:10px 4px;">아직 발행한 자료가 없습니다.</div>'; return; }
  box.innerHTML = '<table class="adm-tbl" style="min-width:420px;"><thead><tr><th>발행일시</th><th>의뢰인</th><th>생년월일시</th><th>비고</th></tr></thead><tbody>' +
    rows.map(r => `<tr><td class="adm-sub">${admDate(r.at)}</td><td><b>${admEsc(r.name)}</b></td><td class="adm-sub">${admEsc([r.birth, r.time].filter(Boolean).join(' '))}</td><td class="adm-sub">${admEsc(r.memo || '-')}</td></tr>`).join('') +
    '</tbody></table>';
}

/* ---------- 발행 폼(년·월·일 / 오전·오후·시·분) 채우기 ---------- */
function adminFillDays(){
  const y = Number(adm$('aiYear').value) || 1980;
  const m = Number(adm$('aiMonth').value) || 1;
  const daySel = adm$('aiDay');
  if (!daySel) return;
  const prev = Number(daySel.value) || 1;
  const last = new Date(y, m, 0).getDate();
  daySel.innerHTML = '';
  for (let i = 1; i <= last; i++) daySel.add(new Option(i + '일', i));
  daySel.value = String(Math.min(prev, last));
}
function adminTimeToggle(){
  const off = adm$('aiHourUnknown').checked;
  ['aiAmpm', 'aiHour', 'aiMin'].forEach(id => { const el = adm$(id); if (el) el.disabled = off; });
}
function adminInitIssueForm(){
  const y = adm$('aiYear');
  if (!y || y.options.length) return;
  for (let i = 1900; i <= 2049; i++) y.add(new Option(i + '년', i));
  const m = adm$('aiMonth');
  for (let i = 1; i <= 12; i++) m.add(new Option(i + '월', i));
  const h = adm$('aiHour');
  for (let i = 1; i <= 12; i++) h.add(new Option(i + '시', i));
  const mi = adm$('aiMin');
  for (let i = 0; i < 60; i += 5) mi.add(new Option(String(i).padStart(2, '0') + '분', i));
  m.addEventListener('change', adminFillDays);
  y.addEventListener('change', adminFillDays);
  y.value = '1980';
  adminFillDays();
  m.value = '1';
  h.value = '12';
  mi.value = '0';
  adminTimeToggle();
}

/* =========================================================
   ④ 가격 · 상단 안내 문구
   ========================================================= */
function adminFillSettingsUI(){
  const s = adminSettingsGet();
  const set = (id, v) => { const el = adm$(id); if (el) el.value = v; };
  set('stAi', s.ai); set('stPdf', s.pdf);
  /* PIN 은 화면에 다시 채워 넣지 않습니다(노출 방지). 이미 이 창에서 연결됐으면 그 사실만 알려 줍니다. */
  const pinEl = adm$('stPin');
  if (pinEl) pinEl.value = '';
  const pn = adm$('stPinNote');
  if (pn) pn.textContent = admPin() ? (ADM_SRV.ok ? '서버 연결됨' : 'PIN 저장됨 · 연결 확인 필요') : '아직 PIN을 넣지 않았습니다.';
  set('stCall15', s.call15); set('stCall40', s.call40); set('stCall60', s.call60);
  set('stNotice', s.notice || '');
  const note = adm$('stSavedNote');
  if (note) note.textContent = '';
}
function adminSaveSettingsUI(){
  if (!admIsAdmin()) return;
  const num = (id, fallback) => {
    const v = Number(String(adm$(id).value || '').replace(/[^\d]/g, ''));
    return (isFinite(v) && v >= 0) ? v : fallback;
  };
  const cur = adminSettingsGet();
  const s = {
    ai: num('stAi', cur.ai), pdf: num('stPdf', cur.pdf),
    call15: num('stCall15', cur.call15), call40: num('stCall40', cur.call40), call60: num('stCall60', cur.call60),
    notice: (adm$('stNotice').value || '').trim()
  };
  adminSettingsSave(s);
  adminApplySettings();
  adminFillSettingsUI();
  const note = adm$('stSavedNote');
  if (note) note.textContent = '저장 완료 · 사이트 표시 금액에 반영했습니다.';
  mysToast('가격·안내 문구를 저장했습니다.');
}
function adminResetSettings(){
  if (!admIsAdmin()) return;
  if (!window.confirm('가격·안내 문구를 기본값(9,900 / 19,000 / 20,000·40,000·70,000)으로 되돌릴까요?')) return;
  adminSettingsSave({});
  adminApplySettings();
  adminFillSettingsUI();
  const note = adm$('stSavedNote');
  if (note) note.textContent = '기본값으로 되돌렸습니다.';
  mysToast('기본값으로 복원했습니다.');
}
async function adminSavePin(){
  if (!admIsAdmin()) return;
  const v = (adm$('stPin').value || '').trim();
  if (!v){ mysToast('관리자 PIN을 입력해 주세요.'); return; }
  admPinSave(v);
  ADM_SRV.tried = false;
  await admServerLoad(true);
  const pn = adm$('stPinNote');
  if (ADM_SRV.ok){
    if (pn) pn.textContent = `연결됨 · 접수 ${ADM_SRV.orders.length}건 · 회원 ${ADM_SRV.members.length}명`;
    mysToast('서버에 연결했습니다. 모든 기기의 접수·회원이 보입니다.');
  } else {
    if (pn) pn.textContent = ADM_SRV.error === 'ADMIN_PIN' ? 'PIN이 맞지 않습니다.' : '서버에 연결하지 못했습니다.';
    mysToast(ADM_SRV.error === 'ADMIN_PIN' ? '관리자 PIN이 맞지 않습니다.' : '서버에 연결하지 못했습니다.');
  }
  adminRenderMembers();
  adminRenderOrders();
}
function adminApplySettings(){
  const s = adminSettingsGet();
  if (typeof MYS_PRICE === 'object'){
    MYS_PRICE.ai = Number(s.ai) || 0;
    MYS_PRICE.pdf = Number(s.pdf) || 0;
  }
  if (typeof PAY_OPTIONS === 'object'){
    PAY_OPTIONS.chat = [{ label: '24시간 AI 채팅 상담 (1회 신청)', price: Number(s.ai) || 0 }];
    PAY_OPTIONS.report = [{ label: '심층 사주 분석 리포트 (PDF)', price: Number(s.pdf) || 0 }];
    PAY_OPTIONS.call = [
      { label: '10분 집중사주 상담', price: Number(s.call15) || 0 },
      { label: '30분 무제한 사주 상담', price: Number(s.call40) || 0 },
      { label: '60분 무제한 · 가족사주 상담', price: Number(s.call60) || 0 }
    ];
  }
  const setHTML = (id, html) => { const el = adm$(id); if (el) el.innerHTML = html; };
  setHTML('prChat', admNum(s.ai) + '<small>원</small>');
  setHTML('c3pAi', admWon(s.ai)); setHTML('c3pPdf', admWon(s.pdf));
  setHTML('c3pCall', admWon(s.call15) + '~');
  setHTML('ssAi', admWon(s.ai)); setHTML('ssPdf', admWon(s.pdf)); setHTML('ssCall', admWon(s.call15) + '~');
  setHTML('prReport', admNum(s.pdf) + '<small>원</small>');
  setHTML('prCall', admNum(s.call15) + '<small class="tilde">원~</small>');
  setHTML('prCall15', admNum(s.call15));
  setHTML('prCall40', admNum(s.call40));
  setHTML('prCall60', admNum(s.call60));
  setHTML('prGate', 'AI 상담 ' + admWon(s.ai) + ' · 단건 PDF ' + admWon(s.pdf));
  setHTML('prGuideAi', admWon(s.ai));
  setHTML('prGuidePdf', admWon(s.pdf));
  setHTML('prGuideCall', admWon(s.call15) + ' / ' + admWon(s.call40) + ' / ' + admWon(s.call60));
  setHTML('ipAi', admWon(s.ai));
  if (typeof mysPaintFamPrices === 'function') mysPaintFamPrices(Number(s.ai) || 0, Number(s.pdf) || 0);
  setHTML('ipPdf', admWon(s.pdf));
  const bAi = adm$('btnAi'); if (bAi) bAi.textContent = 'AI 상담 신청 (' + admWon(s.ai) + ')';
  const bPdf = adm$('btnPdf'); if (bPdf) bPdf.textContent = 'PDF 자료 신청 (' + admWon(s.pdf) + ')';

  const nb = adm$('noticeBar'), tx = adm$('noticeTx');
  if (nb && tx){
    if (s.notice){ tx.textContent = s.notice; nb.hidden = false; }
    else { nb.hidden = true; }
  }
}

/* ---------- 로그인 모달의 🔑 관리자 진입 ---------- */
function adminPrefillLogin(){
  const id = adm$('lgId');
  if (id) id.value = MYS_ADMIN.id;
  const pw = adm$('lgPw');
  if (pw){ pw.value = ''; try { pw.focus({ preventScroll: true }); } catch (e){} }
  mysToast('대표 계정 아이디를 채웠습니다. 비밀번호를 입력하고 로그인해 주세요.');
}

/* ---------- 부팅 ---------- */
(function(){
  /* A4 미리보기를 닫으면 관리자 발행 전 화면 상태로 되돌린다 */
  if (typeof window.closeA4Report === 'function' && !window.__admWrappedA4){
    const orig = window.closeA4Report;
    window.__admWrappedA4 = true;
    window.closeA4Report = function(){
      orig.apply(this, arguments);
      if (typeof state !== 'undefined' && window.__admPrevLast !== undefined){
        state.last = window.__admPrevLast;
        state.analysis = window.__admPrevAnalysis;
        window.__admPrevLast = undefined;
        window.__admPrevAnalysis = undefined;
      }
    };
  }
  adminApplySettings();
  adminInitIssueForm();
  if (admIsAdmin()) adminRenderMembers();
})();


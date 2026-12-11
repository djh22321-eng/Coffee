/* ══════════════════════════════════════════════════════════════════════
   명운사주 소장본 리포트 — 심층 분석 리포트 (2026-12-12)
   ----------------------------------------------------------------
   · 표지(금장 소장본) → SUMMARY → 정통 만세력 → 십신·관계 정밀표
     → 15개 분야 본문(핵심 결론 · 쉬운 이야기체 · 근거 세 가지 ·
        시기 표 · 지킬 것/피할 것) → 2026~2028 시기 처방 → 안내
   · 본문은 엔진(MGMBuild → M.topics)이 계산한 실제 원국 값만 씁니다.
   · 전 17쪽. 화면 미리보기와 PDF 인쇄가 같은 조판을 씁니다.
   ══════════════════════════════════════════════════════════════════════ */
(function (global) {
  'use strict';

  var TOTAL = 17;

  function esc(s) { return String(s == null ? '' : s); }
  function strip(s) { return String(s == null ? '' : s).replace(/<[^>]*>/g, ''); }

  var BK_CSS = ''
    + '.a4-page.bk,.bk-doc{--bk-ink:#2A2118;--bk-ink2:#4A3E2C;--bk-cream:#FCF7EC;--bk-gold:#A97922;--bk-gold2:#C9A45C;--bk-line:#E3D3B4;--bk-red:#A4302A}'
    + '.a4-page.bk{background:var(--bk-cream);padding:15mm 14mm 11mm;display:flex;flex-direction:column;position:relative}'
    + '.a4-page.bk:before{content:"";position:absolute;left:0;top:0;bottom:0;width:7mm;background:linear-gradient(180deg,#8A6A24,#C9A45C 32%,#8A6A24 68%,#C9A45C)}'
    + '.a4-page.bk:after{content:"";position:absolute;inset:3.2mm 3.2mm 3.2mm 9.2mm;border:1px solid rgba(169,121,34,.34);border-radius:1mm;pointer-events:none}'
    + '.a4-page.bk>*{position:relative;z-index:1}'
    + '.bk-top{display:flex;align-items:flex-start;justify-content:space-between;gap:8mm;padding-bottom:5mm}'
    + '.bk-brand{display:flex;align-items:center;gap:3mm}'
    + '.bk-brand img{width:12mm;height:12mm;border-radius:50%;object-fit:cover;box-shadow:0 0 0 1.5px rgba(169,121,34,.45)}'
    + '.bk-brand b{display:block;font-size:15pt;font-weight:900;letter-spacing:-.06em;color:#1E1710}'
    + '.bk-brand span{display:block;font-size:7.4pt;letter-spacing:.22em;color:#A08553;font-weight:800;margin-top:1mm}'
    + '.bk-meta{text-align:right;font-size:8.2pt;color:#5B4A2E;line-height:1.7;font-weight:700}'
    + '.bk-meta b{color:#2A2118;font-weight:900}'
    + '.bk-eye{font-size:8pt;letter-spacing:.34em;color:#A97922;font-weight:800;margin:6mm 0 2mm}'
    + '.bk-h1{margin:0;font-size:33pt;line-height:1.16;font-weight:800;letter-spacing:-.055em;color:#1B150E}'
    + '.bk-sub{margin:2mm 0 0;font-size:10.4pt;color:#5B4A2E;font-weight:700;letter-spacing:-.02em}'
    + '.bk-name-row{display:flex;align-items:baseline;gap:4mm;margin:9mm 0 4mm;border-top:1px solid var(--bk-line);padding-top:6mm}'
    + '.bk-name{font-size:21pt;font-weight:900;letter-spacing:-.06em;color:#1B150E}'
    + '.bk-birth{font-size:9.4pt;color:#5B4A2E;font-weight:700}'
    + '.bk-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm}'
    + '.bk-card{border:1px solid #E7D8BA;border-radius:2mm;background:#FFFDF7;padding:3mm 2mm;text-align:center}'
    + '.bk-card .k{font-size:7.6pt;letter-spacing:.3em;color:#A08553;font-weight:800}'
    + '.bk-card .hz{font-size:23pt;line-height:1.14;font-weight:700;color:#1E1710;font-family:"Noto Serif KR","Nanum Myeongjo",serif}'
    + '.bk-card .rl{font-size:7.4pt;color:#7A6647;font-weight:800;border-top:1px dashed #E7D8BA;margin-top:2mm;padding-top:1.4mm;line-height:1.5}'
    + '.bk-card .hd{font-size:8pt;color:#8A7350;letter-spacing:.14em;margin-top:1mm}'
    + '.bk-one{margin-top:6mm;border-left:1.6mm solid var(--bk-red);background:#FFFDF8;border-radius:0 2mm 2mm 0;padding:5mm 6mm;box-shadow:0 1px 0 #EDE1C8}'
    + '.bk-one .k{font-size:7.8pt;letter-spacing:.28em;color:#A4302A;font-weight:800}'
    + '.bk-one h3{margin:2mm 0 1.5mm;font-size:16pt;font-weight:800;letter-spacing:-.04em;color:#1B150E;line-height:1.35}'
    + '.bk-one p{margin:0;font-size:9.6pt;line-height:1.75;color:#3A3020;font-weight:600}'
    + '.bk-seal{position:absolute;right:14mm;bottom:24mm;width:26mm;height:26mm;border:1.4mm solid rgba(164,48,42,.62);border-radius:50%;'
    + 'display:flex;align-items:center;justify-content:center;transform:rotate(-13deg);color:rgba(164,48,42,.72);font-weight:900;font-size:10pt;letter-spacing:.06em;text-align:center;line-height:1.25}'
    + '.bk-sign{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;gap:6mm;border-top:1px solid var(--bk-line);padding-top:3mm;font-size:8.2pt;color:#8A7350;font-weight:700}'
    + '.bk-sign .sg{text-align:center;min-width:46mm}'
    + '.bk-sign .sg i{display:block;font-style:normal;font-size:8pt;color:#5B4A2E;letter-spacing:.1em}'
    + '.bk-sign .sg b{display:block;margin-top:2mm;border-bottom:1px solid #B9A37C;height:7mm}'
    + '.bk-ch{margin:2mm 0 4mm;display:flex;align-items:center;gap:3mm;font-size:16pt;font-weight:900;letter-spacing:-.045em;color:#1E1710;border-bottom:1px solid #EADFC6;padding-bottom:2.5mm}'
    + '.bk-ch .n{display:inline-flex;align-items:center;justify-content:center;width:7.6mm;height:7.6mm;border-radius:50%;background:#5B3B1D;color:#FBF3E1;font-size:11pt;font-weight:900;flex:0 0 7.6mm}'
    + '.bk-ch i{margin-left:auto;font-style:normal;font-size:7.2pt;letter-spacing:.28em;color:#B3A17F;font-weight:800}'
    + '.bk-verdict{border-left:1.4mm solid var(--bk-red);background:#FFFDF8;border-radius:0 1.6mm 1.6mm 0;padding:4mm 5mm;margin:0 0 5mm}'
    + '.bk-verdict .k{font-size:7.4pt;letter-spacing:.26em;color:#A4302A;font-weight:800}'
    + '.bk-verdict h4{margin:1.6mm 0 0;font-size:13.2pt;font-weight:800;line-height:1.45;letter-spacing:-.035em;color:#1B150E}'
    + '.bk-p{margin:0 0 3.2mm;font-size:10.2pt;line-height:1.82;color:#2E2618;font-weight:600;letter-spacing:-.012em;word-break:keep-all}'
    + '.bk-p b{color:#8A4A12;font-weight:900}'
    + '.bk-ev{border:1px dashed #D8C6A2;border-radius:2mm;background:#FFFCF4;padding:4mm 5mm;margin:4mm 0}'
    + '.bk-ev h5{margin:0 0 2.4mm;font-size:8.6pt;letter-spacing:.06em;color:#8A5A0B;font-weight:900}'
    + '.bk-ev ol{margin:0;padding-left:5mm}'
    + '.bk-ev li{font-size:9pt;line-height:1.65;color:#3A3020;font-weight:600;margin-bottom:1.2mm}'
    + '.bk-ev li b{color:#A4302A;font-weight:900}'
    + '.bk-when{width:100%;border-collapse:collapse;margin:3mm 0 4mm}'
    + '.bk-when th,.bk-when td{border-bottom:1px solid #EADFC6;padding:2.4mm 2mm;vertical-align:top;font-size:9pt;line-height:1.6}'
    + '.bk-when th{width:15mm;text-align:left;font-weight:900;color:#5B3B1D;white-space:nowrap}'
    + '.bk-when td.yr{width:18mm;color:#A97922;font-weight:900}'
    + '.bk-when td{color:#2E2618;font-weight:600}'
    + '.bk-two{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-top:3mm}'
    + '.bk-box{border:1px solid #E7D8BA;border-radius:2mm;background:#FFFDF8;padding:3.4mm 4mm}'
    + '.bk-box h6{margin:0 0 2mm;font-size:8.6pt;letter-spacing:.06em;font-weight:900;color:#2C6B3A}'
    + '.bk-box.avoid h6{color:#A4302A}'
    + '.bk-box ul{margin:0;padding-left:4mm}'
    + '.bk-box li{font-size:8.8pt;line-height:1.6;color:#3A3020;font-weight:600;margin-bottom:1.2mm}'
    + '.bk-foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--bk-line);padding-top:2.4mm;font-size:7.6pt;color:#A2907A;font-weight:700}'
    + '.bk-foot b{color:#5B4A2E}'
    + '.bk-sum{width:100%;border-collapse:collapse;margin:1mm 0 5mm}'
    + '.bk-sum th,.bk-sum td{border-bottom:1px solid #EADFC6;padding:2.6mm 2mm;text-align:left;vertical-align:top;font-size:9.6pt;line-height:1.6}'
    + '.bk-sum th{width:36mm;font-weight:900;color:#5B3B1D}'
    + '.bk-sum td{color:#241C11;font-weight:700}'
    + '.bk-life{display:grid;grid-template-columns:repeat(5,1fr);gap:2.4mm;margin:2mm 0 5mm}'
    + '.bk-life div{border:1px solid #E7D8BA;border-radius:1.6mm;background:#FFFDF8;padding:2.6mm;text-align:center}'
    + '.bk-life b{display:block;font-size:8.6pt;font-weight:900;color:#3A2A12}'
    + '.bk-life span{display:block;font-size:7.6pt;color:#8A7350;margin-top:1mm;font-weight:700}'
    + '.bk-life em{display:block;font-size:7.2pt;color:#A97922;font-style:normal;margin-top:.6mm;font-weight:800}'
    + '.bk-life div.now{background:#FBF0DA;border-color:#C9A45C;box-shadow:inset 0 0 0 1px rgba(201,164,92,.5)}'
    + '.bk-bar{display:grid;gap:2mm;margin:2mm 0 3mm}'
    + '.bk-bar .row{display:grid;grid-template-columns:16mm 1fr 12mm;align-items:center;gap:3mm;font-size:9pt;font-weight:800;color:#3A2A12}'
    + '.bk-bar .tr{height:3.4mm;background:#F1E7D2;border-radius:99px;overflow:hidden}'
    + '.bk-bar .fl{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#C9A45C,#8A6A24)}'
    + '.bk-note{border-left:1mm solid #C9A45C;background:#FBF4E4;padding:3mm 4mm;font-size:8.6pt;line-height:1.65;color:#4A3E2C;font-weight:600;margin:3mm 0}'
    + '.bk-grid2{display:grid;grid-template-columns:1fr 1fr;gap:4mm}'
    + '.bk-tbl{width:100%;border-collapse:collapse;font-size:8.8pt}'
    + '.bk-tbl th,.bk-tbl td{border:1px solid #E7D8BA;padding:1.8mm 2mm;text-align:left;line-height:1.5}'
    + '.bk-tbl th{background:#F7EDD8;color:#5B3B1D;font-weight:900;white-space:nowrap}'
    + '.bk-tbl td{color:#2E2618;font-weight:600}'
    + '.bk-tbl tr.cur td{background:#F2F7FF;box-shadow:inset 0 0 0 1.5px #2563EB}'
    + '.bk-year{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin:2mm 0 4mm}'
    + '.bk-year div{border:1px solid #E7D8BA;border-radius:2mm;background:#FFFDF8;padding:3mm 3.4mm}'
    + '.bk-year div.now{border-color:#C9A45C;background:#FBF0DA}'
    + '.bk-year b{display:block;font-size:10pt;font-weight:900;color:#1E1710}'
    + '.bk-year span{display:block;font-size:8pt;color:#A97922;font-weight:900;margin-top:.8mm}'
    + '.bk-year p{margin:1.6mm 0 0;font-size:8.4pt;line-height:1.6;color:#3A3020;font-weight:600}'
    + '.bk-month{width:100%;border-collapse:collapse;font-size:8pt}'
    + '.bk-month th,.bk-month td{border:1px solid #EADFC6;padding:1.5mm 1.4mm;text-align:center;line-height:1.45}'
    + '.bk-month th{background:#F7EDD8;color:#5B3B1D;font-weight:900}'
    + '.bk-month td{color:#2E2618;font-weight:700}'
    + '.bk-month td.cur{background:#F2F7FF;box-shadow:inset 0 0 0 1.5px #2563EB}'
    + '.bk-month td small{display:block;font-size:7pt;color:#8A7350;font-weight:700}'
    + '@media (max-width:700px){'
    + '.a4-page.bk{padding:9mm 6mm 7mm !important}'
    + '.a4-page.bk:before{width:4mm}'
    + '.a4-page.bk:after{inset:2.4mm 2.4mm 2.4mm 6.4mm}'
    + '.a4-page.bk .bk-top{flex-direction:column;gap:2mm;padding-bottom:3mm}'
    + '.a4-page.bk .bk-meta{text-align:left;font-size:7.4pt}'
    + '.a4-page.bk .bk-brand b{font-size:13pt}.a4-page.bk .bk-brand img{width:10mm;height:10mm}'
    + '.a4-page.bk .bk-h1{font-size:22pt}'
    + '.a4-page.bk .bk-eye{margin:3mm 0 1mm;font-size:7pt}'
    + '.a4-page.bk .bk-sub{font-size:9pt}'
    + '.a4-page.bk .bk-name-row{margin:5mm 0 3mm;padding-top:4mm;flex-wrap:wrap}'
    + '.a4-page.bk .bk-name{font-size:16pt}.a4-page.bk .bk-birth{font-size:8.4pt}'
    + '.a4-page.bk .bk-cards{grid-template-columns:repeat(2,1fr);gap:2mm}'
    + '.a4-page.bk .bk-card .hz{font-size:19pt}'
    + '.a4-page.bk .bk-one{padding:4mm;margin-top:4mm}.a4-page.bk .bk-one h3{font-size:13pt}'
    + '.a4-page.bk .bk-seal{width:17mm;height:17mm;right:6mm;bottom:16mm;font-size:7.4pt;border-width:1mm}'
    + '.a4-page.bk .bk-ch{font-size:13pt}.a4-page.bk .bk-ch i{display:none}'
    + '.a4-page.bk .bk-p{font-size:9.4pt;line-height:1.72}'
    + '.a4-page.bk .bk-verdict h4{font-size:11.4pt}'
    + '.a4-page.bk .bk-two{grid-template-columns:1fr}'
    + '.a4-page.bk .bk-year{grid-template-columns:1fr}'
    + '.a4-page.bk .bk-life{grid-template-columns:repeat(2,1fr)}'
    + '.a4-page.bk .bk-sum th{width:26mm;font-size:8.8pt}'
    + '.a4-page.bk .bk-sum td{font-size:8.8pt}'
    + '.a4-page.bk .bk-month{font-size:6.6pt}'
    + '.a4-page.bk .bk-month th,.a4-page.bk .bk-month td{padding:1mm .6mm}'
    + '.a4-page.bk .bk-when th{width:12mm;font-size:8.2pt}.a4-page.bk .bk-when td{font-size:8.2pt}'
    + '}'
    + '@media print{'
    + '@page{size:A4;margin:0}'
    + '.a4-page.bk{min-height:0!important;height:296mm!important;padding:13mm 12mm 9mm!important;margin:0!important;box-shadow:none!important;break-after:page;page-break-after:always;break-inside:avoid}'
    + '.a4-page.bk:last-child{break-after:auto;page-break-after:auto}'
    + '.bk-verdict,.bk-ev,.bk-two,.bk-when,.bk-year,.bk-month,.bk-card{break-inside:avoid;page-break-inside:avoid}'
    + '}';

  function css() {
    if (!document.getElementById('bkCss')) {
      var st = document.createElement('style');
      st.id = 'bkCss'; st.textContent = BK_CSS;
      document.head.appendChild(st);
    }
    return '<style>' + BK_CSS + '</style>';
  }

  /* ── 공통 ─────────────────────────────────────────────── */
  function head(ctx, docno, issued, label) {
    var meta = ctx.meta || {};
    return '<div class="bk-top"><div class="bk-brand"><img src="assets/logo_mark.png" alt="" /><div>' +
      '<b>명운사주</b><span>MYEONGUN SAJU</span></div></div>' +
      '<div class="bk-meta">문서번호 <b>' + docno + '</b><br />발행일 ' + issued + '<br />' + (label || '심층 분석 리포트') + '</div></div>';
  }
  function foot(ctx, n) {
    var meta = ctx.meta || {};
    return '<div class="bk-foot"><span><b>명운사주</b> · 24시간 AI 사주 상담 · myeongunsaju.com</span>' +
      '<span>' + esc(meta.name || '고객') + ' 님 · ' + n + ' / ' + TOTAL + '</span></div>';
  }
  function section(inner, n) {
    return { inner: inner, n: n };
  }
  function ch(title, no, chapter) {
    return '<div class="bk-ch"><span class="n">' + no + '</span>' + title +
      (chapter ? '<i>CHAPTER ' + (chapter < 10 ? '0' + chapter : chapter) + '</i>' : '') + '</div>';
  }
  function verdict(text) {
    return '<div class="bk-verdict"><div class="k">핵심 결론</div><h4>' + text + '</h4></div>';
  }
  function paras(arr) {
    return (arr || []).filter(Boolean).map(function (p) { return '<p class="bk-p">' + p + '</p>'; }).join('');
  }
  function autoEv(CF) {
    if (!CF) return [];
    var out = [];
    var grp = (CF.D && CF.D.godGroup) || {};
    var top = Object.keys(grp).sort(function (a, b) { return grp[b] - grp[a]; })[0];
    var cnt = (CF.D && CF.D.elCount) || [0,0,0,0,0];
    out.push({ k: '일간', v: (CF.D && CF.D.dS != null ? EL_NAME[CF.D.dEl] + '(' + EL_HAN[CF.D.dEl] + ')' : '') + ' 기운을 타고남' });
    out.push({ k: '태어난 달', v: (CF.D && CF.D.month ? CF.D.month.bKo + '월 · ' + CF.D.season : '') });
    out.push({ k: '가장 두터운 힘', v: top + ' (' + (grp[top] || 0).toFixed(1) + ')' });
    out.push({ k: '오행 분포', v: [0,1,2,3,4].map(function (i) { return EL_HAN[i] + (cnt[i] || 0); }).join(' · ') });
    out.push({ k: '받쳐 주는 힘', v: Math.round(CF.strengthPct || 0) + '% · ' + (CF.S ? CF.S.level : '') });
    return out;
  }
  function evBox(ev, fallback, CF) {
    var items = (ev || []).filter(function (e) { return e && e.v; }).slice(0, 3);
    if (items.length < 3 && CF) {
      autoEv(CF).forEach(function (e) {
        if (items.length < 3 && !items.some(function (x) { return x.k === e.k; })) items.push(e);
      });
    }
    if (!items.length) items = (fallback || []).map(function (v) { return { k: '', v: v }; });
    if (!items.length) return '';
    return '<div class="bk-ev"><h5>이 결론이 나오는 근거 ' + (items.length === 3 ? '세 가지' : items.length + '가지') + '</h5><ol>' +
      items.map(function (e) {
        var t = String(e.v == null ? '' : e.v);
        return '<li>' + (e.k ? '<b>' + e.k + '</b> ' : '') + t + '</li>';
      }).join('') + '</ol></div>';
  }

  /* ── 대운/세운 문장 ───────────────────────────────────── */
  var G_PLAIN = {
    비견: '내 힘으로 서는 힘', 겁재: '판을 뒤집는 승부수', 식신: '만들어 내는 재주', 상관: '드러내는 말과 재주',
    편재: '크게 벌어들이는 돈', 정재: '차곡차곡 쌓는 돈', 편관: '압박과 책임', 정관: '직책과 명예',
    편인: '남다른 전문성', 정인: '배움과 보호'
  };
  var STAGE_PLAIN = {
    장생: '새로 시작하는 힘이 붙는 때', 목욕: '끌림과 감정이 앞서는 때', 관대: '자리를 잡고 이름을 얻는 때',
    건록: '내 힘으로 서는 때', 임관: '내 힘으로 서는 때', 제왕: '기세가 가장 센 때', 쇠: '속도를 줄이고 지키는 때',
    병: '몸과 마음을 돌보는 때', 사: '끝을 정리하는 때', 묘: '드러나지 않게 쌓는 때', 절: '끊고 새로 시작하는 때',
    태: '아직 모습 없이 속으로 자라는 때', 양: '천천히 키워야 결실이 커지는 때'
  };
  var ROLE_TEXT = {
    용신: '모자란 것을 채워 주는 흐름이라 미뤄 둔 일을 여기서 시작하면 남습니다',
    희신: '약을 거들어 주는 흐름이라 큰 변화 없이 완만하게 좋아집니다',
    기신: '힘이 덜 실리는 흐름이라 확장보다 현금·건강·신용을 지켜야 합니다',
    구신: '중간에 끼어 일을 막는 흐름이라 결정을 서두르지 마세요',
    한신: '무난하게 흐르는 흐름이라 하던 일을 깊게 파면 값이 오릅니다'
  };
  function dText(d) {
    var stg = STAGE_PLAIN[d.stage] || d.stage || '';
    return d.sGod + '·' + d.bGod + ' — ' + G_PLAIN[d.sGod] + ' / ' + G_PLAIN[d.bGod] +
      (stg ? ' · ' + stg : '') + '. ' + (ROLE_TEXT[d.roleB] || '') + '.';
  }
  function whenHTML(CF, pick, limit) {
    var list = (CF.daeun || []).filter(pick).slice(0, limit || 3);
    if (!list.length) return '';
    var rows = list.map(function (d) {
      return '<tr><th>' + d.fromAge + '세</th><td class="yr">' + d.fromYear + '년</td><td>' + dText(d) + '</td></tr>';
    }).join('');
    return '<table class="bk-when"><tbody>' + rows + '</tbody></table>';
  }
  var AVOID_GROUP = {
    비겁: '동업·보증·지인 대출은 문서 없이 시작하지 마세요. 내 몫이 흐려지면 돈도 사람도 함께 잃습니다.',
    식상: '말이 앞서 나가면 애써 쌓은 신용이 한 번에 깎입니다. 계약서에 없는 약속은 하지 마세요.',
    재성: '버는 속도보다 새는 속도를 먼저 줄이세요. 큰 지출은 하루 묵혀 결정하십시오.',
    관성: '책임을 혼자 떠안지 마세요. 윗사람에게 넘길 일과 내가 끝낼 일을 처음에 나누십시오.',
    인성: '공부만 하고 실행을 미루면 기회가 지나갑니다. 배운 것은 한 달 안에 결과물로 꺼내세요.'
  };
  var AVOID_EL = {
    목: '새 일을 동시에 벌리지 마세요. 하나를 끝내는 데 집중해야 다음 판이 열립니다.',
    화: '흥분·과음·밤샘은 이 사주의 판단을 가장 먼저 흐립니다. 열을 올리는 자리를 줄이세요.',
    토: '답답할 때 자리를 박차고 나오세요. 같은 자리에 오래 앉아 있으면 판단이 굳습니다.',
    금: '말이 날카로워지는 순간이 손실의 시작입니다. 결정을 서두르지 마세요.',
    수: '생각이 많아져 실행이 늦어집니다. 몸을 따뜻하게 하고 작은 일부터 지금 시작하세요.'
  };
  function avoidList(CF, t) {
    var out = [];
    var g = t && t.__group;
    if (!g) {
      var grp = (CF.D && CF.D.godGroup) || {};
      g = Object.keys(grp).sort(function (a, b) { return grp[b] - grp[a]; })[0];
    }
    if (AVOID_GROUP[g]) out.push(AVOID_GROUP[g]);
    var gi = (CF.Y && CF.Y.gi != null && typeof EL_NAME !== 'undefined') ? EL_NAME[CF.Y.gi] : '';
    if (gi && AVOID_EL[gi]) out.push(AVOID_EL[gi]);
    var tens = (CF.rels || []).filter(function (r) { return r.type === '충' || r.type === '형'; });
    if (tens.length) {
      out.push(tens[0].name + ' — ' + strip(tens[0].text || '').slice(0, 60) + ' 이 자리가 흔들리는 해에는 큰 계약을 미루세요.');
    }
    if (out.length < 2) out.push('큰 결정은 오전에, 서명은 하루 뒤에 하세요. 이 사주는 저녁 판단이 급해집니다.');
    return out.slice(0, 3);
  }

  function topicPage(ctx, t, opt) {
    opt = opt || {};
    if (!t) return null;
    var CF = ctx.CF;
    var story = (t.story || []).filter(Boolean);
    if (opt.trim) story = story.slice(0, 3);
    var keeps = (t.do || []).filter(Boolean).slice(0, 3);
    var inner = ch(t.title, t.no, t.no);
    inner += verdict(t.lead || t.headline || t.verdict || '');
    inner += paras(story);
    var dp = DEEP(ctx, t.id);
    if (dp.length) inner += paras(dp);
    if (!opt.noEv) inner += evBox(null, null, ctx.CF);
    if (opt.whenPick && !opt.trim) inner += whenHTML(CF, opt.whenPick, opt.limit || 3);
    inner += '<div class="bk-two"><div class="bk-box"><h6>지킬 것</h6><ul>' +
      keeps.map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul></div>' +
      '<div class="bk-box avoid"><h6>피할 것</h6><ul>' +
      avoidList(CF, t).map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul></div></div>';
    return section(head(ctx, ctx.docno, ctx.issued, '심층 분석 리포트') + inner);
  }


  /* ── 정밀 통변 — 원국 값으로만 쓰는 보강 문단 (2026-12-12) ── */
  function G(){ return (global.SAJU_CORE_V3 && global.SAJU_CORE_V3.GROUP) || {}; }
  function grpW(CF){ return (CF.D && CF.D.godGroup) || {}; }
  function topGroups(CF, n){
    var g = grpW(CF);
    return ['비겁','식상','재성','관성','인성'].filter(function (k) { return (g[k] || 0) > 0; })
      .sort(function (a, b) { return (g[b] || 0) - (g[a] || 0); }).slice(0, n || 2);
  }
  function whereGod(CF, group){
    var out = [], G_ = G();
    (CF.D.pillars || []).forEach(function (p) {
      if (p.stem != null && G_[p.sGod] === group) out.push(p.key + '간');
      if (p.branch != null && G_[p.bGod] === group) out.push(p.key + '지');
    });
    return out;
  }
  function pillarOf(CF, key){
    return (CF.D.pillars || []).filter(function (p) { return p.key === key; })[0] || null;
  }
  function nowDaeun(CF){
    var age = (new Date()).getFullYear() - CF.R.solar.y + 1;
    return (CF.daeun || []).filter(function (d) { return d.fromAge <= age && d.toAge >= age; })[0] || null;
  }
  function seunNow(CF, plus){
    var y = (new Date()).getFullYear() + (plus || 0);
    var c = computeSaju({ y: y, m: 6, d: 15, h: 12, mi: 0, hourUnknown: true, lateZi: false });
    return { y: y, stem: c.yS, branch: c.yB, ko: STEM_KO[c.yS] + BRANCH_KO[c.yB], han: STEM_H[c.yS] + BRANCH_H[c.yB],
      god: tenGod(CF.D.dS, c.yS), godB: tenGod(CF.D.dS, BRANCH_MAIN[c.yB]), el: STEM_EL[c.yS] };
  }
  function elCnt(CF){ return (CF.D && CF.D.elCount) || [0,0,0,0,0]; }
  function yongGi(CF){ return (CF.Y && CF.Y.yong != null) ? CF.Y.yong : 0; }
  function DEEP(ctx, id){
    var CF = ctx.CF, D = CF.D;
    if (!CF || !D) return [];
    var g = grpW(CF), cnt = elCnt(CF), dS = D.dS, de = D.dEl;
    var pct = Math.round(CF.strengthPct || 0);
    var lvl = (CF.S && CF.S.level) || '';
    var top = topGroups(CF, 2), low = ['비겁','식상','재성','관성','인성']
      .filter(function (k) { return (g[k] || 0) < 0.4; });
    var dn = nowDaeun(CF);
    var s0 = seunNow(CF, 0), s1 = seunNow(CF, 1), s2 = seunNow(CF, 2);
    var dayP = pillarOf(CF, '일'), hourP = pillarOf(CF, '시'), yearP = pillarOf(CF, '년'), monP = pillarOf(CF, '월');
    var out = [];
    var name = { 비겁:'비겁(나·경쟁)', 식상:'식상(재주·표현)', 재성:'재성(돈·거래)', 관성:'관성(직책·규율)', 인성:'인성(배움·문서)' };
    var where = function (grp) { var w = whereGod(CF, grp); return w.length ? w.join('·') : '겉으로 드러난 자리 없음(지장간에만 있음)'; };

    if (id === 'talent'){
      out.push('여덟 글자를 세어 보면 ' + top.map(function (k) { return '<b>' + name[k] + '</b> ' + (g[k] || 0).toFixed(1); }).join(', ') +
        ' 순으로 두텁습니다. 받쳐 주는 힘은 <b>' + pct + '%(' + lvl + ')</b>이라 ' +
        (pct >= 55 ? '한번 정한 것을 끝까지 미는 힘이 있습니다. 다만 그 힘이 사람을 밀어내지 않도록 말의 각도를 한 번만 낮추면 결과가 두 배로 남습니다.' :
          pct >= 45 ? '혼자 밀기보다 사람과 제도를 붙일 때 결과가 커집니다. 결정 전에 한 사람에게 먼저 물어보는 습관이 실제 성과를 바꿉니다.' :
            '혼자 오래 버티는 구조가 아닙니다. 내 편을 먼저 만들고, 그 위에서 실력을 쓰면 판이 커집니다.') +
        (low.length ? ' 반대로 ' + low.map(function (k) { return name[k]; }).join('·') + '은(는) 얇아서, 그 자리에서 오는 기회는 스스로 만들어야 잡힙니다.' : ''));
      if (top[0]) out.push('<b>' + name[top[0]] + '</b>은 ' + where(top[0]) + '에 붙어 있습니다. 같은 힘이라도 ' +
        '월지에 있으면 직장·사회에서, 일지에 있으면 배우자·내 사업에서, 시지에 있으면 자식·투자·노후에서 먼저 작동합니다. ' +
        '그래서 이 사주의 강점은 ' + (whereGod(CF, top[0]).indexOf('월지') >= 0 ? '조직 안에서 이름을 얻는 방식' :
          whereGod(CF, top[0]).indexOf('일지') >= 0 ? '내 이름을 건 판에서' :
            whereGod(CF, top[0]).indexOf('시지') >= 0 ? '후배·투자·노후 설계에서' : '겉으로 드러난 자리에서') + ' 가장 크게 드러납니다.');
    }
    if (id === 'element'){
      var lack = [], over = [];
      cnt.forEach(function (v, i) { if (!v) lack.push(EL_NAME[i] + '(' + EL_HAN[i] + ')'); if (v >= 3) over.push(EL_NAME[i]); });
      out.push('오행은 ' + [0,1,2,3,4].map(function (i) { return EL_HAN[i] + ' ' + cnt[i]; }).join(' · ') + '입니다. ' +
        (lack.length ? '<b>' + lack.join('·') + '</b>이 아예 없습니다. ' : '') + (over.length ? '<b>' + over.join('·') + '</b>이 넘칩니다. ' : '') +
        '가장 필요한 기운은 <b>' + EL_NAME[yongGi(CF)] + '(' + EL_HAN[yongGi(CF)] + ')</b>, 줄일 기운은 <b>' + EL_NAME[CF.Y.gi] + '</b>입니다.');
      out.push('이 기운을 채우는 방법은 생활에 붙여 두는 것입니다 — ' + EL_NAME[yongGi(CF)] + ' 계열의 색(옷·지갑·방석), ' +
        (typeof A4_EL === 'object' ? '' : '') + '그 방향의 자리, 그리고 그 기운이 도는 시간대에 중요한 결정을 두는 것입니다. ' +
        '특히 지금 ' + (dn ? '<b>' + dn.fromAge + '~' + dn.toAge + '세 ' + dn.ko + ' 대운</b>' : '첫 대운 전') + '에는 ' +
        (dn && (dn.roleB === '용신' || dn.roleB === '희신') ? '이 기운이 이미 들어와 있어 미뤄 둔 일을 시작하기 좋습니다.' : '이 기운을 일부러 더 채워야 결정이 편해집니다.'));
    }
    if (id === 'trace' || id === 'phase'){
      var list = (CF.daeun || []).slice(0, 6).map(function (d) {
        return d.fromAge + '~' + d.toAge + '세 <b>' + d.ko + '</b>(' + STAGE_PLAIN[d.stage] + ')';
      });
      out.push('지나온 10년 흐름을 순서대로 세우면 ' + list.join(' → ') + '입니다. 각 구간의 십신이 그 시절의 사건 종류를 정하고, 12운성이 그 시절의 속도를 정합니다.');
      out.push('판이 바뀐 지점은 대운이 원국과 <b>충·형</b>으로 부딪힌 해입니다. ' +
        ((CF.daeun || []).filter(function (d) { return (d.rels || []).some(function (r) { return r.type === '충' || r.type === '형'; }); })
          .slice(0, 3).map(function (d) { return d.fromAge + '세(' + d.fromYear + '년) ' + d.ko; }).join(' · ') || '이 사주는 큰 충 없이 흐르는 편입니다') +
        ' — 이때는 이사·이직·계약처럼 판을 옮기는 일이 겹칩니다. 지금은 <b>' + (dn ? dn.fromAge + '~' + dn.toAge + '세' : '첫 대운 전') + '</b> 구간입니다.');
    }
    if (id === 'now'){
      out.push('지금 서 있는 10년은 <b>' + (dn ? dn.fromAge + '~' + dn.toAge + '세 · ' + dn.ko + '</b>(' + dn.sGod + '·' + dn.bGod + ')' : '아직 첫 대운 전') +
        '이고, ' + s0.y + '년 세운은 <b>' + s0.ko + '(' + s0.han + ')</b>로 내게 <b>' + s0.god + '·' + s0.godB + '</b>으로 들어옵니다.');
      out.push('올해는 ' + (CF.Y && CF.Y.yong === s0.el ? '모자란 기운이 들어오는 해' : CF.Y && CF.Y.gi === s0.el ? '부담이 되는 기운이 들어오는 해' : '무난한 기운이 들어오는 해') +
        '입니다. 내년 ' + s1.y + '년 <b>' + s1.ko + '</b>은 ' + s1.god + ', ' + s2.y + '년 <b>' + s2.ko + '</b>은 ' + s2.god +
        '으로 이어지니, 큰 결정은 ' + (s0.god === '정관' || s0.god === '편관' ? '올해 상반기에 문서로 확정하고' : '올해 안에 조건을 정리해 두고') + ' 내년에 실행하는 순서가 안전합니다.');
    }
    if (id === 'work'){
      var gwan = (g['관성'] || 0), ins = (g['인성'] || 0), sik = (g['식상'] || 0), bi = (g['비겁'] || 0);
      out.push('직장 운의 뼈대는 <b>관성 ' + gwan.toFixed(1) + ' · 인성 ' + ins.toFixed(1) + ' · 식상 ' + sik.toFixed(1) + ' · 비겁 ' + bi.toFixed(1) + '</b>입니다. ' +
        (gwan >= ins && gwan >= sik ? '관성이 가장 두터워 조직·직책·자격이 있는 자리에서 힘을 씁니다. 규정과 문서가 나를 보호합니다.' :
          ins >= sik ? '인성이 두터워 배움·자격·문서로 서는 쪽이 편합니다. 전문직·교육·상담·기획이 맞습니다.' :
            '식상이 두터워 내 재주를 직접 파는 쪽이 빠릅니다. 영업·제작·중개·콘텐츠에서 성과가 먼저 납니다.'));
      out.push('이 사주에 맞는 일의 결은 <b>' + ['성장·기획·교육','열정·홍보·예술','중개·부동산·신뢰','기술·결단·금융','정보·유통·지혜'][de] + '</b>이고, ' +
        '조직에서는 ' + (gwan >= 1 ? '직책을 맡되 결재선을 문서로 남기는 자리' : '실무 전문가로 이름을 얻는 자리') + '가 맞습니다. ' +
        s0.y + '년 <b>' + s0.god + '</b> 세운은 ' + (['정관','편관'].indexOf(s0.god) >= 0 ? '이직·승진·계약이 실제로 움직이는 해' : '실력을 쌓아 두고 다음 해를 기다리는 해') + '입니다.');
    }
    if (id === 'money'){
      var jae = (g['재성'] || 0), bi = (g['비겁'] || 0), sik = (g['식상'] || 0);
      out.push('돈의 그릇은 <b>재성 ' + jae.toFixed(1) + '</b>, 버는 통로는 <b>식상 ' + sik.toFixed(1) + '</b>, 새는 곳은 <b>비겁 ' + bi.toFixed(1) + '</b>입니다. ' +
        (jae >= 1.5 ? '재성이 두터워 돈이 오가는 판 자체는 큽니다. ' : '재성이 얇아 한 번에 크게 버는 구조가 아닙니다. ') +
        (bi >= jae ? '다만 비겁이 재성보다 세서, 들어온 돈이 사람·동업·지출로 먼저 빠져나갑니다.' : '비겁이 재성보다 약해 번 돈이 남는 편입니다.'));
      out.push('재성은 ' + where('재성') + '에 있습니다. ' + (whereGod(CF, '재성').indexOf('일지') >= 0 ? '배우자 자리에 돈이 붙어 있어 가정과 재산이 함께 움직입니다. ' : '') +
        '올해 ' + s0.y + '년 <b>' + s0.god + '</b> 세운은 ' + (['정재','편재'].indexOf(s0.god) >= 0 ? '수금·정산·거래가 실제로 도는 해' : '돈이 직접 오기보다 준비가 쌓이는 해') + '이니, ' +
        (bi >= jae ? '통장을 용도별로 나누고 자동이체로 먼저 떼어 두는 장치가 약보다 낫습니다.' : '큰 지출은 하루 묵혀 결정하면 그대로 남습니다.'));
    }
    if (id === 'study'){
      out.push('배움의 힘은 <b>인성 ' + (g['인성'] || 0).toFixed(1) + '</b>이고 ' + where('인성') + '에 있습니다. ' +
        ((g['인성'] || 0) >= 1 ? '문서·자격·시험이 실제 성과로 바뀌는 구조입니다.' : '인성이 얇아 혼자 책으로만 버티기보다 학원·스터디처럼 사람과 함께해야 붙습니다.'));
      out.push('시험·자격은 ' + (['정관','편관','정인','편인'].indexOf(s0.god) >= 0 ? s0.y + '년이 가장 좋은 창입니다' : s1.y + '년 ' + s1.god + ' 흐름이 시험에 유리합니다') +
        '. 준비는 6개월 전부터, 접수는 서두르고 시험은 늦게 보는 순서가 이 사주에 맞습니다.' +
        (hourP && hourP.branch != null ? ' 시주 ' + hourP.bKo + '가 말년의 공부·자격 자리라 늦게 시작해도 값이 남습니다.' : ''));
    }
    if (id === 'love'){
      var spouseGod = dayP ? dayP.bGod : '';
      var sal = (CF.sinsal || []).filter(function (x) { return ['도화','홍염','역마'].indexOf(x.name) >= 0 && x.at && x.at.length; });
      out.push('배우자 자리(일지)는 <b>' + (dayP ? dayP.bKo + ' · ' + spouseGod : '—') + '</b>입니다. ' +
        (['정재','편재'].indexOf(spouseGod) >= 0 ? '배우자가 살림과 돈을 챙기는 쪽이라, 재산 관리를 맡기면 관계가 안정됩니다.' :
          ['정관','편관'].indexOf(spouseGod) >= 0 ? '배우자가 규율과 책임을 세우는 쪽이라, 서로의 일에 간섭하지 않는 선을 정하는 게 오래 갑니다.' :
            ['식신','상관'].indexOf(spouseGod) >= 0 ? '배우자가 표현이 많은 쪽이라 말의 온도가 관계를 좌우합니다.' :
              ['정인','편인'].indexOf(spouseGod) >= 0 ? '배우자가 돌보고 채워 주는 쪽이라, 받는 것에 익숙해지면 상대가 지칩니다.' :
                '배우자가 나와 같은 결이라 편하지만, 결정을 미루면 둘 다 멈춥니다.'));
      out.push((sal.length ? '인연의 별로는 ' + sal.map(function (x) { return x.name + '(' + x.at.join('·') + ')'; }).join(', ') + '이 있어 ' +
        (sal.some(function (x) { return x.name === '역마'; }) ? '이동·여행·출장에서 인연이 닿습니다. ' : '') +
        (sal.some(function (x) { return x.name === '도화'; }) ? '눈에 띄는 자리에서 먼저 말을 거는 쪽이 유리합니다. ' : '') : '') +
        '올해 ' + s0.y + '년 <b>' + s0.god + '</b> 세운은 ' + (['정재','편재','정관'].indexOf(s0.god) >= 0 ? '인연이 실제 관계로 넘어가기 좋은 해' : '관계를 서두르기보다 조건을 확인하는 해') + '입니다.');
    }
    if (id === 'child'){
      out.push('자녀 자리(시주)는 <b>' + (hourP && hourP.branch != null ? hourP.bKo + ' · ' + hourP.bGod : '시간 미상으로 비어 있음') + '</b>이고 식상은 <b>' + (g['식상'] || 0).toFixed(1) + '</b>입니다. ' +
        ((g['식상'] || 0) >= 1 ? '자녀·후배와의 인연이 실제로 이어지는 구조입니다.' : '식상이 얇아 자녀·후배와의 일은 서두르지 않는 편이 좋습니다.'));
      out.push((hourP && hourP.branch != null ? '시지 ' + hourP.bKo + '의 기운이 말년의 재산·투자 성향을 정합니다. ' : '') +
        '자녀와의 관계는 ' + s1.y + '~' + s2.y + '년 사이에 한 번 크게 움직입니다(' + s1.god + '·' + s2.god + '). 그때는 결정을 자녀에게 넘기고 나는 뒤에서 받쳐 주는 역할이 맞습니다.');
    }
    if (id === 'parent'){
      out.push('집안 자리(년주)는 <b>' + (yearP ? yearP.bKo + ' · ' + yearP.bGod : '—') + '</b>, 부모·직장 자리(월주)는 <b>' + (monP ? monP.bKo + ' · ' + monP.bGod : '—') + '</b>입니다. ' +
        '인성 ' + (g['인성'] || 0).toFixed(1) + '은 부모·스승의 도움을 받는 두께입니다. ' +
        ((g['인성'] || 0) >= 1.2 ? '보호받는 자리가 있어 어려울 때 손을 내미는 쪽이 유리합니다.' : '보호가 얇아 스스로 서는 연습이 일찍 시작됩니다.'));
      out.push('부모·집안과의 금전 문제는 문서로 남기는 것이 이 사주의 규칙입니다. ' +
        (whereGod(CF, '재성').indexOf('년지') >= 0 || whereGod(CF, '재성').indexOf('월지') >= 0 ? '특히 재성이 년·월 자리에 있어 집안과 돈이 직접 연결됩니다.' : '재성이 집안 자리에서 떨어져 있어 경계를 정하기가 비교적 쉽습니다.'));
    }
    if (id === 'health'){
      var weak = [0,1,2,3,4].sort(function (a, b) { return cnt[a] - cnt[b]; }).slice(0, 2);
      var ORGAN = { 0:'간·담·눈·힘줄', 1:'심장·소화·혈압·수면', 2:'위장·비장·근육', 3:'폐·대장·피부·호흡기', 4:'신장·방광·뼈' };
      out.push('가장 얇은 기운은 <b>' + weak.map(function (i) { return EL_NAME[i] + '(' + EL_HAN[i] + ')'; }).join('·') + '</b>이고, 몸에서는 <b>' +
        weak.map(function (i) { return ORGAN[i]; }).join(' · ') + '</b>가 먼저 신호를 보냅니다. ' +
        (cnt[weak[0]] === 0 ? '아예 없는 기운이라 평소에 의식적으로 채워야 합니다.' : '수치가 낮아 계절이 바뀔 때 먼저 흔들립니다.'));
      out.push('지금 ' + (dn ? '<b>' + dn.ko + '</b> 대운' : '첫 대운 전') + '은 ' + (dn ? EL_NAME[dn.elB] + ' 기운이 중심' : '') + '이라 ' +
        (dn && dn.roleB === '기신' ? '무리한 확장을 줄이고 수면·검진을 앞당기는 편이 안전합니다.' : '평소의 리듬을 지키면 크게 흔들리지 않습니다.') +
        ' 건강 이야기는 참고이며, 이상이 느껴지면 병원에서 확인하세요.');
    }
    if (id === 'final'){
      out.push('앞의 열세 장을 한 문장으로 줄이면 <b>' + strip(CF.oneLine || '') + '</b>입니다. ' +
        '올해 할 일은 ' + s0.y + '년 <b>' + s0.god + '</b> 세운에 맞춰 정하고, ' + s1.y + '년 <b>' + s1.ko + '</b>에 실행하면 됩니다.');
    }
    return out.filter(Boolean).slice(0, 2);
  }

  /* ── 표지 ─────────────────────────────────────────────── */
  function cover(ctx, M) {
    var r = ctx.r, meta = ctx.meta || {}, b = r.solar;
    var keys = [['시', 3, '자녀 · 말년'], ['일', 2, '배우자 · 내 몸'], ['세', 1, '부모 · 직장'], ['년', 0, '집안 · 초년']];
    var cards = keys.map(function (k) {
      var i = k[1], s = r.stems[i], br = r.branches[i];
      var hid = (br === null || br === undefined) ? '—' : BRANCH_HIDDEN[br].map(function (x) { return STEM_H[x]; }).join(' ');
      return '<div class="bk-card"><div class="k">' + k[0] + '</div>' +
        '<div class="hz">' + (s === null || s === undefined ? '—' : STEM_H[s]) + '<br />' + (br === null || br === undefined ? '—' : BRANCH_H[br]) + '</div>' +
        '<div class="rl">' + k[2] + '</div><div class="hd">' + hid + '</div></div>';
    }).join('');
    var first = (M.topics[0] && (M.topics[0].lead || M.topics[0].story && M.topics[0].story[0])) || '';
    return section(
      head(ctx, ctx.docno, ctx.issued, '심층 분석 리포트') +
      '<div class="bk-eye">DEEP READING</div>' +
      '<h1 class="bk-h1">심층 분석<br />리포트</h1>' +
      '<p class="bk-sub">만세력 · 여덟 글자 판정 · 10년 흐름 · 올해의 운을 하나로 엮은 통변</p>' +
      '<div class="bk-name-row"><span class="bk-name">' + esc(meta.name || '고객') + '</span>' +
      '<span class="bk-birth">' + b.y + '년 ' + b.m + '월 ' + b.d + '일 ' +
      (meta.hourUnknown ? '시간 미상' : a4Pad(r.regionClock.h) + '시 ' + a4Pad(r.regionClock.mi) + '분') +
      ' · ' + (meta.gender || '—') + ' · 만세력 절입 기준</span></div>' +
      '<div class="bk-cards">' + cards + '</div>' +
      '<div class="bk-one"><div class="k">한 문장으로</div><h3>' + strip(M.oneLine || '') + '</h3><p>' + first + '</p></div>' +
      '<div class="bk-seal">명운사주<br />직인</div>' +
      '<div class="bk-sign"><span>문서번호 ' + ctx.docno + '<br />발행일 ' + ctx.issued + '</span>' +
      '<div class="sg"><i>명운사주 대표</i><b></b><span>서명 · 직인</span></div></div>');
  }

  /* ── SUMMARY ──────────────────────────────────────────── */
  function summary(ctx, M) {
    var by = {};
    (M.topics || []).forEach(function (t) { by[t.id] = t; });
    var CF = ctx.CF;
    var pick = function (id) { return by[id] ? (by[id].headline || by[id].lead || '') : '—'; };
    var rows = [
      ['나는 어떤 사람인가', pick('talent')],
      ['지나온 길', pick('trace')],
      ['지금 내 위치', pick('now')],
      ['어떤 일로 돈을 버나', pick('work')],
      ['돈은 어떻게 벌고 지키나', pick('money')],
      ['결혼 · 배우자', pick('love')],
      ['건강 · 평생의 약', pick('health')],
      ['지금 당장 할 일', pick('final')]
    ];
    var age = (new Date()).getFullYear() - ctx.r.solar.y + 1;
    var dn = (CF.daeun || []).filter(function (d) { return d.fromAge <= age && d.toAge >= age; })[0];
    var life = [
      ['초년', '0~15세', ctx.r.solar.y + 0 + '-' + (ctx.r.solar.y + 15), false],
      ['청년', '16~30세', (ctx.r.solar.y + 16) + '-' + (ctx.r.solar.y + 30), false],
      ['장년', '31~45세', (ctx.r.solar.y + 31) + '-' + (ctx.r.solar.y + 45), false],
      ['중년', '46~60세', (ctx.r.solar.y + 46) + '-' + (ctx.r.solar.y + 60), age >= 46 && age <= 60],
      ['노년', '61세~', (ctx.r.solar.y + 61) + '-', age >= 61]
    ].map(function (x) {
      return '<div' + (x[3] ? ' class="now"' : '') + '><b>' + x[0] + '</b><span>' + x[1] + '</span><em>' + x[2] + '</em></div>';
    }).join('');
    var cnt = ctx.r.elements || [0, 0, 0, 0, 0];
    var total = cnt.reduce(function (a, b) { return a + b; }, 0) || 1;
    var bars = [0, 1, 2, 3, 4].map(function (i) {
      var p = Math.round(cnt[i] / total * 100);
      return '<div class="row"><span>' + EL_NAME[i] + '(' + EL_HAN[i] + ')</span>' +
        '<span class="tr"><span class="fl" style="width:' + (cnt[i] ? Math.max(p, 5) : 0) + '%"></span></span>' +
        '<b>' + cnt[i] + '</b></div>';
    }).join('');
    var evs = (by.talent && by.talent.ev || []).slice(0, 3);
    var evHTML = evs.length ? ('<div class="bk-ev"><h5>이 결론이 나오는 근거 세 가지</h5><ol>' +
      evs.map(function (e, i) { return '<li><b>' + (i + 1) + '</b> <b>' + e.k + '</b> ' + e.v + '</li>'; }).join('') + '</ol></div>') : '';
    return section(
      head(ctx, ctx.docno, ctx.issued, '심층 분석 리포트') +
      '<div class="bk-eye">SUMMARY</div>' +
      '<h1 class="bk-h1" style="font-size:23pt">한눈에 보는 여덟 줄</h1>' +
      '<p class="bk-p" style="margin-top:2mm;color:#5B4A2E">아래 여덟 줄이 이 리포트의 결론입니다. 뒤에서 항목마다 왜 그런지, 몇 살에 무슨 일이 있었고 앞으로 언제 무엇이 오는지를 하나씩 풉니다.</p>' +
      '<table class="bk-sum"><tbody>' + rows.map(function (r) {
        return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<div class="bk-ch" style="font-size:11pt;margin-top:1mm"><span class="n" style="width:6mm;height:6mm;font-size:9pt">◈</span>인생 구간 — 현대 수명 기준</div>' +
      '<div class="bk-life">' + life + '</div>' +
      evHTML +
      '<div class="bk-bar" style="margin-top:3mm">' + bars + '</div>' +
      '<p class="bk-p" style="font-size:9.4pt">' + (function () {
        var over = [], lack = [];
        cnt.forEach(function (v, i) { if (v >= 3) over.push(EL_NAME[i]); if (v === 0) lack.push(EL_NAME[i]); });
        return (over.length ? over.join('·') + '이 넘치고 ' : '') + (lack.length ? lack.join('·') + '이 비어 있습니다. ' : '고르게 퍼져 있습니다. ') +
          '가장 필요한 기운은 ' + EL_NAME[ctx.a.yong] + '(' + EL_HAN[ctx.a.yong] + ')이고, 줄일 기운은 ' + EL_NAME[ctx.a.avoid] + '입니다.';
      })() + '</p>' +
      '<div class="bk-note"><b>읽는 법</b> — 항목마다 맨 위 굵은 글씨가 결론입니다. 그 아래는 왜 여덟 글자에서 그렇게 되는지 쉬운 말로 풀었고, 표는 나이와 연도별로 벌어지는 일입니다. 나이는 만 나이로 세었습니다.</div>');
  }

  /* ── 정통 만세력 ──────────────────────────────────────── */
  function mansePage(ctx, a) {
    var r = ctx.r, CF = ctx.CF;
    var inner = ch('정통 만세력 — 원국 · 지장간 · 12운성 · 신살', 'man', 2);
    inner += '<p class="bk-p" style="font-size:9.4pt">입춘과 24절기 절입 시각까지 계산한 원국입니다. 위쪽 한자는 하늘의 기운(천간), 아래쪽은 땅의 기운(지지)이고, 그 아래 지장간은 지지 속에 숨은 기운을 초·중·정기로 나눈 것입니다. 십신은 태어난 날의 나를 기준으로 붙인 관계 이름입니다.</p>';
    inner += (typeof global.mzTableHTML === 'function')
      ? global.mzTableHTML(r, a, { mode: 'a4', strips: true })
      : '<p class="bk-p">만세력 표를 불러오지 못했습니다.</p>';
    inner += '<div class="bk-note" style="margin-top:3mm"><b>보는 법</b> — 파란 테두리는 지금 서 있는 10년(대운)과 올해(세운)입니다. 12신살은 년지를 기준으로 잡았고, 일지를 기준으로 다르게 잡히는 것은 연한 색으로 함께 적었습니다. 공망은 그 기둥의 기운이 비어 있는 자리, 천을귀인은 어려울 때 사람이 와서 돕는 자리입니다.</div>';
    return section(head(ctx, ctx.docno, ctx.issued, '심층 분석 리포트') + inner);
  }

  /* ── 십신 · 관계 정밀표 ───────────────────────────────── */
  function precisionPage(ctx) {
    var CF = ctx.CF, D = CF.D;
    var gods = ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'];
    var gAll = {};
    gods.forEach(function (g) { gAll[g] = (D.godCount && D.godCount[g]) || 0; });
    var sum = gods.reduce(function (s, g) { return s + gAll[g]; }, 0);
    var grp = D.godGroup || {};
    var rows = gods.map(function (g) {
      return '<tr><th>' + g + '</th><td>' + (G_PLAIN[g] || '') + '</td><td style="text-align:center">' + gAll[g] + '개</td></tr>';
    }).join('');
    var grpRows = ['비겁', '식상', '재성', '관성', '인성'].map(function (k) {
      return '<tr><th>' + k + '</th><td>' + (grp[k] || 0).toFixed(1) + '</td><td>' +
        (k === '비겁' ? '나·경쟁·동업' : k === '식상' ? '재주·표현·영업' : k === '재성' ? '돈·재물·거래' : k === '관성' ? '직책·규율·책임' : '배움·문서·보호') + '</td></tr>';
    }).join('');
    var rels = (CF.rels || []).map(function (r) {
      return '<tr><td>' + r.a + '·' + r.b + '</td><td><b>' + r.type + '</b> ' + (r.han || '') + '</td><td>' + strip(r.text || '').slice(0, 74) + '</td></tr>';
    }).join('');
    var ss = (CF.sinsal || []).filter(function (x) { return x.at && x.at.length; }).map(function (x) {
      return '<tr><td>' + x.name + '</td><td>' + x.at.join('·') + '주</td><td>' + strip(x.means || x.desc || '') + '</td></tr>';
    }).join('');
    var inner = ch('십신 · 형충회합 · 신살 정밀표', 'prec', 3);
    inner += '<p class="bk-p" style="font-size:9.4pt">같은 사주라도 어느 힘이 몇 개 있고 어디에 붙어 있느냐에 따라 해석이 달라집니다. 아래 세 표가 이 리포트의 모든 문장에 쓰인 실제 계산값입니다.</p>';
    inner += '<div class="bk-grid2"><div><div class="bk-ch" style="font-size:10pt"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">1</span>십신 열 가지</div>' +
      '<table class="bk-tbl"><tbody>' + rows + '</tbody></table></div>' +
      '<div><div class="bk-ch" style="font-size:10pt"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">2</span>다섯 묶음의 세기</div>' +
      '<table class="bk-tbl"><tbody>' + grpRows + '</tbody></table>' +
      '<p class="bk-p" style="font-size:8.6pt;margin-top:2mm">세기는 자리와 계절을 반영한 가중치입니다. 이 사주는 <b>' +
      (Object.keys(grp).sort(function (x, y) { return grp[y] - grp[x]; })[0]) + '</b>이 가장 두텁고, 받쳐 주는 힘은 <b>' + Math.round(CF.strengthPct || 0) + '%</b>입니다.</p></div></div>';
    inner += '<div class="bk-ch" style="font-size:10pt;margin-top:2mm"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">3</span>형충회합 — 부딪히고 맞물리는 자리</div>' +
      (rels ? '<table class="bk-tbl"><thead><tr><th>자리</th><th>관계</th><th>뜻</th></tr></thead><tbody>' + rels + '</tbody></table>'
            : '<p class="bk-p">여덟 글자 안에 직접 부딪히거나 맞물리는 자리가 없습니다. 흐름이 비교적 고르게 갑니다.</p>');
    inner += '<div class="bk-ch" style="font-size:10pt;margin-top:3mm"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">4</span>타고난 별(신살)</div>' +
      (ss ? '<table class="bk-tbl"><thead><tr><th>별</th><th>자리</th><th>뜻</th></tr></thead><tbody>' + ss + '</tbody></table>'
          : '<p class="bk-p">두드러지는 신살이 없습니다. 흐름과 오행으로만 읽어도 충분한 사주입니다.</p>');
    return section(head(ctx, ctx.docno, ctx.issued, '심층 분석 리포트') + inner);
  }

  /* ── 2026~2028 시기 처방 ─────────────────────────────── */
  function yearsPage(ctx, a, no) {
    var r = ctx.r, CF = ctx.CF, dS = r.dS;
    var Y = (new Date()).getFullYear();
    var cards = '';
    for (var k = 0; k < 3; k++) {
      var y = Y + k;
      var c = computeSaju({ y: y, m: 6, d: 15, h: 12, mi: 0, hourUnknown: true, lateZi: false });
      var gs = tenGod(dS, c.yS), gb = tenGod(dS, BRANCH_MAIN[c.yB]);
      var st = mzStage(dS, c.yB);
      var gi = (CF.Y && CF.Y.gi === STEM_EL[c.yS]) || (CF.Y && CF.Y.gi === BRANCH_EL[c.yB]);
      var ys = (CF.Y && CF.Y.yong === STEM_EL[c.yS]) || (CF.Y && CF.Y.yong === BRANCH_EL[c.yB]);
      var body = gs + '·' + gb + '의 해. ' + (STAGE_PLAIN[st.name] || '') + '. ' +
        (gi ? '내게 부담이 되는 기운이 들어오니 확장보다 정리·점검이 맞습니다.' :
          ys ? '모자란 기운이 들어오는 해라 미뤄 둔 일을 시작하기 좋습니다.' :
            '무난하게 흐르는 해라 하던 일을 깊게 파면 값이 오릅니다.') +
        ' ' + (gs === '정관' || gs === '편관' ? '계약·직책·시험은 상반기에 마무리하세요.' :
          gs === '정재' || gs === '편재' ? '돈이 오가는 일이 많으니 수금·정산을 달마다 확인하세요.' :
            gs === '식신' || gs === '상관' ? '말·재주로 돈이 되는 자리를 하나 만들기 좋습니다.' :
              '배움·문서·자격을 하나 더 갖추면 다음 해가 편해집니다.');
      cards += '<div' + (k === 0 ? ' class="now"' : '') + '><b>' + y + '년</b><span>' + STEM_H[c.yS] + BRANCH_H[c.yB] + ' · ' + STEM_KO[c.yS] + BRANCH_KO[c.yB] + '년</span><p>' + body + '</p></div>';
    }
    var mon = mzMonthlyData(r);
    var head1 = '<tr><th>월</th>' + mon.list.map(function (m) { return '<th' + (m.cur ? ' class="cur"' : '') + '>' + m.top + '</th>'; }).join('') + '</tr>';
    var row2 = '<tr><th>간지</th>' + mon.list.map(function (m) { return '<td' + (m.cur ? ' class="cur"' : '') + '>' + m.han + '</td>'; }).join('') + '</tr>';
    var row3 = '<tr><th>십신</th>' + mon.list.map(function (m) { return '<td' + (m.cur ? ' class="cur"' : '') + '>' + m.godStem + '<small>' + m.godBranch + '</small></td>'; }).join('') + '</tr>';
    var row4 = '<tr><th>12운성</th>' + mon.list.map(function (m) { return '<td' + (m.cur ? ' class="cur"' : '') + '>' + m.stage + '</td>'; }).join('') + '</tr>';
    var advice = {
      편재: '수금·계약', 정재: '정산·저축', 편관: '책임·점검', 정관: '문서·시험',
      식신: '시작·제안', 상관: '홍보·발표', 편인: '공부·정리', 정인: '자격·계약서',
      비견: '내 몫 확정', 겁재: '지출 주의'
    };
    var row5 = '<tr><th>이 달에</th>' + mon.list.map(function (m) {
      return '<td' + (m.cur ? ' class="cur"' : '') + '>' + (advice[m.godStem] || '균형') + '</td>';
    }).join('') + '</tr>';
    var inner = ch('2026~2028 시기별 처방 — 해와 달로 보는 실행표', 'yr', 14);
    inner += '<p class="bk-p" style="font-size:9.4pt">10년 흐름(대운)이 판을 깔고, 해마다 오는 기운(세운)이 그 위에서 실제 일을 만듭니다. 아래는 올해부터 3년과, 올해 12달의 처방입니다.</p>';
    inner += '<div class="bk-year">' + cards + '</div>';
    inner += '<div class="bk-ch" style="font-size:10pt"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">月</span>' + Y + '년 월운 — 양력 1~12월</div>';
    inner += '<table class="bk-month"><tbody>' + head1 + row2 + row3 + row4 + row5 + '</tbody></table>';
    inner += '<div class="bk-two" style="margin-top:3mm"><div class="bk-box"><h6>올해 반드시 끝낼 것</h6><ul>' +
      '<li>' + (ctx.a.yong != null ? EL_NAME[ctx.a.yong] + ' 기운을 채우는 일 — ' + (r.dS != null ? '색·방위·음식' : '') + '을 일상에 고정하기' : '') + '</li>' +
      '<li>미뤄 둔 계약·서류 하나를 이번 달 안에 마무리하기</li>' +
      '<li>현금·건강검진처럼 나를 지키는 항목을 달마다 확인하기</li></ul></div>' +
      '<div class="bk-box avoid"><h6>올해 미룰 것</h6><ul>' +
      '<li>' + (ctx.a.avoid != null ? EL_NAME[ctx.a.avoid] + ' 기운이 강한 달(위 표의 십신)' + '의 큰 지출·보증' : '큰 지출·보증') + '</li>' +
      '<li>충·형이 걸린 달의 부동산 계약과 법적 서명</li>' +
      '<li>사람을 급히 바꾸는 결정 — 최소 하루 묵혀 결정하기</li></ul></div></div>';
    return section(head(ctx, ctx.docno, ctx.issued, '심층 분석 리포트') + inner);
  }

  /* ── 마무리 ───────────────────────────────────────────── */
  function closing(ctx, M, no) {
    var by = {};
    (M.topics || []).forEach(function (t) { by[t.id] = t; });
    var f = by.final || {};
    var inner = ch('이 자료를 쓰는 방법', 'end');
    inner += '<div class="bk-verdict"><div class="k">마지막 한마디</div><h4>' + strip(f.headline || M.oneLine || '') + '</h4></div>';
    inner += paras((f.story || []).slice(0, 3));
    inner += '<div class="bk-box" style="margin-top:3mm"><h6>이 소장본을 쓰는 순서</h6><ul>' +
      '<li>급하면 2쪽 <b>한눈에 보는 여덟 줄</b>만 보십시오. 결론이 한 줄씩 들어 있습니다.</li>' +
      '<li>3쪽 만세력에서 파란 테두리(지금 대운·올해)를 먼저 확인하십시오.</li>' +
      '<li>시기가 걸린 결정은 16쪽 <b>시기별 처방</b>의 해·달을 기준으로 잡으십시오.</li>' +
      '<li>납득이 안 되는 문장은 그 항목의 <b>근거</b> 상자를 보십시오. 실제 글자로 적어 두었습니다.</li></ul></div>';
    inner += '<p class="bk-p" style="margin-top:3mm">문의 · 상담 — 명운사주 24시간 AI 상담 <b>myeongunsaju.com</b> · llanodiscovery@naver.com<br />' +
      '본 자료는 전통 명리 규칙에 따른 참고 자료이며, 의료·법률·투자 결정의 근거로 삼지 마십시오. © 2026 명운사주.</p>';
    return section(head(ctx, ctx.docno, ctx.issued, '심층 분석 리포트') + inner);
  }

  /* ── 두 분야를 한 쪽에 (분량이 짧은 장) ── */
  function comboPage(ctx, t1, t2) {
    var picks = [t1, t2].filter(Boolean);
    if (!picks.length) return null;
    var inner = '';
    picks.forEach(function (t, idx) {
      if (idx === 0) {
        inner += ch(t.title, t.no, t.no) + verdict(t.lead || t.headline || '') + paras((t.story || []).slice(0, 3)) + paras(DEEP(ctx, t.id).slice(0,1)) + evBox(null, null, ctx.CF);
      } else {
        inner += '<div class="bk-ch" style="font-size:12pt;margin-top:4mm"><span class="n" style="width:6mm;height:6mm;font-size:9pt">' +
          t.no + '</span>' + t.title + '</div>' + verdict(t.lead || t.headline || '') + paras((t.story || []).slice(0, 2));
      }
    });
    var keeps = (picks[picks.length - 1].do || []).filter(Boolean).slice(0, 3);
    inner += '<div class="bk-two" style="margin-top:2mm"><div class="bk-box"><h6>지킬 것</h6><ul>' +
      keeps.map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul></div>' +
      '<div class="bk-box avoid"><h6>피할 것</h6><ul>' +
      avoidList(ctx.CF, picks[picks.length - 1]).map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul></div></div>';
    return section(head(ctx, ctx.docno, ctx.issued, '심층 분석 리포트') + inner);
  }

  /* ── 조립 ─────────────────────────────────────────────── */
  var ROLE_STAGE = function (d) { return d.roleB === '용신' || d.roleB === '희신'; };
  function assemble(ctx, M, a) {
    var by = {};
    (M.topics || []).forEach(function (t) { by[t.id] = t; });
    if (!by.talent) return [];
    var P = [];
    P.push(cover(ctx, M));
    P.push(summary(ctx, M));
    P.push(mansePage(ctx, a));
    P.push(precisionPage(ctx));
    P.push(topicPage(ctx, by.talent, { limit: 3 }));
    P.push(topicPage(ctx, by.element, { whenPick: ROLE_STAGE }));
    P.push(topicPage(ctx, by.trace, { whenPick: function (d) { return !!(d.rels && d.rels.length); }, limit: 3 }));
    P.push(topicPage(ctx, by.phase, { whenPick: function (d) { return d.roleB === '용신' || d.roleB === '기신'; }, limit: 3 }));
    P.push(topicPage(ctx, by.now, { whenPick: function (d) { return d.roleB === '용신' || d.roleB === '기신' || d.roleB === '희신'; } }));
    P.push(topicPage(ctx, by.work, { whenPick: function (d) { return d.sGod === '정관' || d.sGod === '편관' || d.bGod === '정관' || d.bGod === '편관'; } }));
    P.push(topicPage(ctx, by.money, { whenPick: function (d) { return d.sGod === '정재' || d.sGod === '편재' || d.bGod === '정재' || d.bGod === '편재'; } }));
    P.push(topicPage(ctx, by.study, { whenPick: function (d) { return d.sGod === '정인' || d.sGod === '편인' || d.bGod === '정인' || d.bGod === '편인'; } }));
    P.push(comboPage(ctx, by.love, by.child));
    P.push(topicPage(ctx, by.parent, { whenPick: function (d) { return d.sGod === '정인' || d.sGod === '편인'; }, limit: 2 }));
    P.push(topicPage(ctx, by.health, { whenPick: function (d) { return d.roleB === '기신' || d.roleB === '구신'; }, limit: 2 }));
    P.push(yearsPage(ctx, a));
    P.push(closing(ctx, M));
    return P.filter(Boolean);
  }

  function buildMGReportBook() {
    var ctx = (typeof global.a4Context === 'function') ? global.a4Context() : null;
    if (!ctx) return '';
    var a = ctx.a;
    var M = global.MGMBuild ? global.MGMBuild(a) : null;
    if (!M) return '';
    ctx.CF = M.CF; ctx.a = a;
    ctx.docno = global.a4DocNo(ctx.meta || {});
    ctx.issued = global.a4Today();
    var pages = assemble(ctx, M, a);
    if (!pages.length) return '';
    TOTAL = pages.length;
    return css() + pages.map(function (p, i) {
      var n = i + 1;
      return '<section class="a4-page bk" data-page="' + n + '">' + p.inner + foot(ctx, n) + '</section>';
    }).join('');
  }

  global.buildMGReportBook = buildMGReportBook;
})(window);

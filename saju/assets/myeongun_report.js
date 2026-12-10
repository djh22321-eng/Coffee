/* =====================================================================
   명운사주 심층 리포트 — 스토리텔링 개편판  (assets/myeongun_report.js)
   · 엔진(assets/myeongun_method.js)이 계산한 항목별 결론을 그대로 받아
     화면과 A4 리포트로 그린다.
   · 본문은 쉬운 우리말, 근거는 작은 글씨의 '왜 그런가' 상자에 담는다.
   ===================================================================== */
(function (global) {
  'use strict';

  function esc(s) { return String(s == null ? '' : s); }

  var MG_CSS = '' +
    '.mg-wrap{display:block}' +
    '.mg-hero{border:1px solid #E7D3A8;background:linear-gradient(165deg,#FFFDF6,#FBF1DA);border-radius:14px;padding:16px 18px;margin:0 0 12px}' +
    '.mg-hero .mg-k{font-size:8.4pt;letter-spacing:.18em;color:#A08553;font-weight:800;text-transform:uppercase}' +
    '.mg-hero h3{margin:4px 0 6px;font-size:15pt;font-weight:800;letter-spacing:-.045em;color:#241D14;line-height:1.32}' +
    '.mg-hero p{margin:0;font-size:10pt;color:#4A3E2C;line-height:1.75}' +
    '.mg-topic{border:1px solid #EFE3CB;border-radius:13px;background:#FFFDF8;padding:15px 17px;margin:0 0 10px}' +
    '.mg-topic>.mg-th{display:flex;align-items:center;gap:8px;margin:0 0 8px}' +
    '.mg-topic .mg-num{display:inline-flex;width:19px;height:19px;border-radius:6px;background:linear-gradient(160deg,#C9A45C,#A97922);color:#FFF8E7;font-size:9pt;font-weight:800;align-items:center;justify-content:center;flex:0 0 19px}' +
    '.mg-topic h4{margin:0;font-size:11.6pt;font-weight:800;color:#3A2A12;letter-spacing:-.035em}' +
    '.mg-topic .mg-emoji{font-size:11pt}' +
    '.mg-verdict{background:#FBF2DF;border:1px solid #EFDFBE;border-left:3px solid #B8862D;border-radius:9px;padding:9px 12px;margin:0 0 9px;font-size:10.8pt;font-weight:800;color:#7A4C12;line-height:1.6}' +
    '.mg-topic p{margin:0 0 7px;font-size:10.5pt;line-height:1.95;color:#42382A}' +
    '.mg-topic p b{color:#241D14;font-weight:800}' +
    '.mg-why{background:#F7F4EC;border:1px dashed #DCCDAE;border-radius:9px;padding:7px 10px;margin:6px 0 0}' +
    '.mg-why .mg-why-h{font-size:8pt;font-weight:800;color:#8A7550;letter-spacing:.04em;margin:0 0 3px}' +
    '.mg-why ul{margin:0;padding-left:0;list-style:none;display:grid;gap:2px}' +
    '.mg-why li{font-size:8.2pt;color:#6A5B45;line-height:1.55}' +
    '.mg-why li b{color:#5B3B1D;font-weight:800;margin-right:5px}' +
    '.mg-when{display:flex;gap:6px;align-items:flex-start;margin:7px 0 0;font-size:8.6pt;color:#7A4C12;background:#FFF7E6;border:1px solid #F0DFBB;border-radius:8px;padding:6px 9px;line-height:1.55}' +
    '.mg-when b{font-weight:800;flex:0 0 auto}' +
    '.mg-do{margin:7px 0 0;padding:0;list-style:none;display:grid;gap:4px}' +
    '.mg-do li{font-size:9.2pt;color:#3E3427;line-height:1.6;padding-left:15px;position:relative}' +
    '.mg-do li::before{content:"→";position:absolute;left:0;color:#B8862D;font-weight:800}' +
    '.mg-sum{width:100%;border-collapse:collapse;font-size:9pt}' +
    '.mg-sum th,.mg-sum td{border:1px solid #E4D3B2;padding:5px 7px;text-align:left;vertical-align:top;line-height:1.55}' +
    '.mg-sum th{background:#F7EDD8;font-weight:800;color:#5B3B1D;white-space:nowrap;width:31mm}' +
    '.mg-pill{display:inline-flex;align-items:center;justify-content:center;min-width:19mm;padding:2px 7px;border-radius:999px;background:#F6E7C6;border:1px solid #E7D3A8;font-size:8pt;font-weight:800;color:#7A4C12}' +
    '.mg-grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}' +
    '.mg-cell{border:1px solid #E7D3A8;border-radius:10px;padding:7px 8px;background:#FFFDF6;text-align:center}' +
    '.mg-cell span{display:block;font-size:7.6pt;color:#8A7550;font-weight:700}' +
    '.mg-cell b{display:block;font-size:14pt;font-weight:800;color:#3A2A12;line-height:1.25}' +
    '.mg-cell i{display:block;font-style:normal;font-size:7.8pt;color:#6A5B45}' +
    '.mg-note{font-size:7.6pt;color:#8C7B62;line-height:1.6;margin:6px 0 0}' +
    '@media print{.mg-topic,.mg-hero{break-inside:avoid;page-break-inside:avoid}' +
    '@page{size:A4;margin:0}' +
    '.a4-page{min-height:0!important;height:auto!important;padding:11mm 12mm 13mm!important;margin:0!important;box-shadow:none!important;break-after:page;page-break-after:always}' +
    '.a4-page:last-child{break-after:auto;page-break-after:auto}' +
    '.a4-page .rp-body{flex:0 0 auto}' +
    '.a4-page .rp-head{margin-bottom:9px}}';

  function css() { return '<style>' + MG_CSS + '</style>'; }

  function topicBlock(t) {
    var h = '<section class="mg-topic">' +
      '<div class="mg-th"><span class="mg-num">' + t.no + '</span><h4>' + t.title + '</h4><span class="mg-emoji">' + (t.emoji || '') + '</span></div>' +
      '<div class="mg-verdict">' + t.headline + '</div>' +
      (t.verdict ? '<p style="margin:-4px 0 8px;font-size:9.6pt;font-weight:800;color:#7A4C12">→ ' + t.verdict + '</p>' : '');
    (t.story || []).forEach(function (p) { h += '<p>' + p + '</p>'; });
    if (t.ev && t.ev.length) {
      h += '<div class="mg-why"><div class="mg-why-h">왜 그런가 — 이 사주의 실제 글자</div><ul>';
      t.ev.forEach(function (e) { h += '<li><b>' + e.k + '</b>' + e.v + '</li>'; });
      h += '</ul></div>';
    }
    if (t.when) h += '<div class="mg-when"><b>시기</b><span>' + t.when + '</span></div>';
    if (t.do && t.do.length) {
      h += '<ul class="mg-do">' + t.do.filter(Boolean).map(function (d) { return '<li>' + d + '</li>'; }).join('') + '</ul>';
    }
    h += '</section>';
    return h;
  }

  function findTopic(M, id) {
    return (M.topics || []).filter(function (t) { return t.id === id; })[0] || null;
  }

  /* ---------- 화면용 ---------- */
  function mgWebHTML(a) {
    var M = global.MGMBuild ? global.MGMBuild(a) : null;
    if (!M) return '';
    var h = css() + '<div class="mg-wrap">';
    h += '<div class="mg-hero"><div class="mg-k">핵심 통변</div><h3>' + M.oneLine + '</h3>' +
      '<p>아래 여덟 가지는 이 사주의 글자를 실제로 계산해 얻은 결론입니다. 각 항목 끝의 <b>‘왜 그런가’</b>에 근거를 함께 적었으니, 궁금한 항목만 읽어도 됩니다.</p></div>';
    h += '<table class="mg-sum"><tbody>';
    (M.topics || []).forEach(function (t) {
      if (t.id === 'direct') return;
      h += '<tr><th>' + t.title + '</th><td>' + t.headline + '</td></tr>';
    });
    h += '</tbody></table>';
    (M.topics || []).forEach(function (t) { h += topicBlock(t); });
    h += '</div>';
    return h;
  }

  /* ---------- A4 리포트 ---------- */
  function pageHead(d, docno, issued, page, total, title) {
    return '<div class="rp-head">' +
      '<div class="rp-brand"><img src="assets/logo_mark.png" alt="명운사주 로고" /><div><b>명운사주</b>' +
      '<span>Myeongun Saju · Four Pillars</span></div></div>' +
      '<div class="rp-docno">문서번호 <b>' + docno + '</b><br />발행일 ' + issued + '<br />' + (title || '심층 분석 리포트') + '</div>' +
      '</div>';
  }

  function foot(n, total) {
    return '<div class="rp-foot"><span><b>명운사주</b> · 심층 분석 리포트 · 상담·문의 <b>llanodiscovery@naver.com</b></span>' +
      '<span>' + n + ' / ' + total + '</span></div>';
  }

  function page(n, total, inner, title) {
    return '<section class="a4-page" data-page="' + n + '"><div class="rp-body">' + inner + '</div>' + foot(n, total) + '</section>';
  }

  function SH(i) { return (global.MGM && global.MGM.STEM_H[i]) || ''; }
  function BH(i) { return (global.MGM && global.MGM.BRANCH_H[i]) || ''; }

  function pillarTable(a, M) {
    var r = a.r;
    var keys = ['시', '일', '월', '년'];
    var idx = { 시: 3, 일: 2, 월: 1, 년: 0 };
    var h = '<table class="rp-pillars"><thead><tr><th></th>';
    keys.forEach(function (k) { h += '<th>' + k + '주</th>'; });
    h += '</tr></thead><tbody>';
    h += '<tr><th>겉(천간)</th>';
    keys.forEach(function (k) {
      var i = idx[k], s = r.stems[i];
      h += '<td>' + (s === null || s === undefined ? '—' : '<span class="rp-glyph">' + SH(s) + '</span>') + '</td>';
    });
    h += '</tr><tr><th>속(지지)</th>';
    keys.forEach(function (k) {
      var i = idx[k], b = r.branches[i];
      h += '<td>' + (b === null || b === undefined ? '—' : '<span class="rp-glyph">' + BH(b) + '</span>') + '</td>';
    });
    h += '</tr><tr><th>12운성</th>';
    keys.forEach(function (k) { h += '<td>' + (M.D.twelve[k] || '—') + '</td>'; });
    h += '</tr><tr><th>속에 든 기운</th>';
    keys.forEach(function (k) {
      var hp = M.D.hidden[idx[k]] || { items: [] };
      h += '<td><span class="rp-hidden">' + hp.items.map(function (it) { return it.god; }).join(' · ') + '</span></td>';
    });
    h += '</tr></tbody></table>';
    return h;
  }

  function elBars(a) {
    var cnt = a.r.elements || [0, 0, 0, 0, 0];
    var max = Math.max(1, Math.max.apply(null, cnt));
    var names = ['나무', '불', '흙', '쇠', '물'];
    var cols = ['#2E6B4F', '#B23A2C', '#A9782E', '#6E6A63', '#1F3A5F'];
    var h = '<div style="display:grid;gap:3px;margin:8px 0 4px">';
    cnt.forEach(function (v, i) {
      h += '<div style="display:flex;align-items:center;gap:7px;font-size:8.4pt;color:#6A5B45">' +
        '<span style="flex:0 0 22px;font-weight:800">' + names[i] + '</span>' +
        '<span style="flex:1;height:9px;background:#F1E7D2;border-radius:99px;overflow:hidden">' +
        '<span style="display:block;height:100%;width:' + Math.round(v / max * 100) + '%;background:' + cols[i] + '"></span></span>' +
        '<span style="flex:0 0 14px;text-align:right;font-weight:800">' + v + '</span></div>';
    });
    h += '</div>';
    return h;
  }

  function sixSteps(a, M) {
    var pick = function (id) { return (M.topics || []).filter(function (t) { return t.id === id; })[0] || { headline: '', do: [] }; };
    var rows = [
      ['1단계', '나는 어떤 사람인가 — 기질과 핵심 무기', '일간의 물상 · 태어난 달의 계절 · 일지의 기운', 'talent'],
      ['2단계', '지금 움직일 때인가, 기다릴 때인가', '10년 대운 · 올해 세운 · 원국과의 부딪힘', 'now'],
      ['3단계', '어떤 일을 어떻게 해야 빛나는가', '격 · 관성·인성·식상의 구조 · 대표 재능', 'work'],
      ['4단계', '돈을 어떻게 벌고 지켜야 하는가', '재성의 두께 · 버는 통로 · 새는 곳', 'money'],
      ['5단계', '어떤 사람과 잘 맞고 무엇을 조심할까', '배우자 자리 · 인연의 별 · 부딪히는 자리', 'love'],
      ['6단계', '무엇을 조심하고 어떻게 채울까', '오행의 넘침과 비어 있음 · 주의 구간', 'health']
    ];
    var h = '<table class="mg-sum" style="font-size:8.6pt"><thead><tr><th style="width:15mm">단계</th><th style="width:44mm">의뢰인의 물음</th><th>이 사주에 내린 답</th><th style="width:40mm">바로 할 일</th></tr></thead><tbody>';
    rows.forEach(function (r) {
      var t = pick(r[3]);
      h += '<tr><th style="width:15mm;background:#FBF4E4">' + r[0] + '</th>' +
        '<td><b>' + r[1] + '</b><br /><span style="font-size:7.6pt;color:#8A7550">' + r[2] + '</span></td>' +
        '<td>' + t.headline + '</td>' +
        '<td style="font-size:8pt;color:#6A5B45">' + ((t.do && t.do[0]) || '') + '</td></tr>';
    });
    h += '</tbody></table>';
    return h;
  }

  function buildMGReport() {
    var ctx = (typeof global.a4Context === 'function') ? global.a4Context() : null;
    if (!ctx) return '';
    var a = ctx.a, meta = ctx.meta || {};
    var M = global.MGMBuild ? global.MGMBuild(a) : null;
    if (!M) return '';
    var docno = global.a4DocNo(meta), issued = global.a4Today();
    var byId = {};
    (M.topics || []).forEach(function (t) { byId[t.id] = t; });

    /* 쪽 구성 — 실제 높이를 재서 넘치지 않게 묶는다 */
    var plan = [];
    try {
      if (!document.getElementById('mgCss')) {
        var st = document.createElement('style');
        st.id = 'mgCss';
        st.textContent = MG_CSS;
        document.head.appendChild(st);
      }
      var box = document.createElement('div');
      box.style.cssText = 'position:absolute;left:-9999px;top:0;width:186mm;visibility:hidden';
      document.body.appendChild(box);
      var ids = ['talent', 'element', 'early', 'youth', 'prime', 'later', 'now', 'work', 'money', 'study', 'love', 'child', 'parent', 'health', 'final'];
      var heights = {};
      ids.forEach(function (id) {
        if (!byId[id]) return;
        box.innerHTML = '<div class="a4-page" style="width:186mm;min-height:0;padding:0;box-shadow:none;margin:0"><div class="rp-body">' + topicBlock(byId[id]) + '</div></div>';
        heights[id] = box.firstChild.getBoundingClientRect().height;
      });
      document.body.removeChild(box);
      var BUDGET = 950; /* 한 쪽에 담을 수 있는 대략의 높이(px) */
      var curPage = [], used = 0;
      ids.forEach(function (id) {
        if (!byId[id]) return;
        var h = (heights[id] || 400) + 10;
        if (curPage.length && used + h > BUDGET) { plan.push(curPage); curPage = []; used = 0; }
        curPage.push(id); used += h;
      });
      if (curPage.length) plan.push(curPage);
    } catch (e) {
      plan = [['talent'], ['element'], ['early', 'youth'], ['prime', 'later'], ['now'],
              ['work'], ['money'], ['study', 'love'], ['child', 'parent'], ['health'], ['final']];
    }
    var T = plan.length + 3; /* 표지 + 요약 + 사용법 */

    function P(n, title, inner) {
      return page(n, T, pageHead(ctx, docno, issued, n, T, title) + inner, title);
    }
    var out = '';
    var shorts = (M.topics || []).filter(function (t) { return ['talent', 'element', 'now', 'work', 'money', 'health', 'love', 'final'].indexOf(t.id) >= 0; });
    var rows = (M.topics || []).map(function (t) { return '<tr><th>' + t.title + '</th><td>' + t.headline + '</td></tr>'; }).join('');

    /* 1쪽 표지 */
    out += page(1, T,
      pageHead(ctx, docno, issued, 1, T, '심층 분석 리포트') +
      '<h1 class="rp-title">' + (meta.name || '고객') + '님의 사주 이야기<em>MYEONGUN SAJU DEEP REPORT</em></h1>' +
      '<p class="rp-lead">' + (ctx.input && ctx.input.birth ? ctx.input.birth + ' · ' : '') + (meta.gender || '—') + ' · 입춘·24절기 절입 시각 기준 정밀 만세력</p>' +
      '<div class="mg-hero" style="margin-top:8px"><div class="mg-k">한 문장으로</div><h3>' + M.oneLine + '</h3>' +
      '<p>' + M.topics[0].story[0] + '</p></div>' +
      pillarTable(a, M) +
      '<div class="rp-h2" style="margin-top:10px"><span class="num">五</span>다섯 기운의 분포</div>' + elBars(a) +
      '<p class="rp-note">이 리포트는 사주 여덟 글자와 그 속에 든 기운, 10년 단위의 흐름과 해마다 오는 기운을 계산해 쓴 분석입니다. ' +
      '어려운 용어는 쓰지 않았고, 각 항목 끝의 <b>근거</b>에 실제 글자를 적어 두었습니다.</p>',
      '표지');

    /* 2쪽 요약 */
    out += page(2, T,
      pageHead(ctx, docno, issued, 2, T, '심층 분석 리포트') +
      '<div class="rp-h2"><span class="num">1</span>한눈에 보는 이 사주</div>' +
      '<table class="mg-sum"><tbody>' + rows + '</tbody></table>' +
      '<p class="rp-note">아래부터 항목별로 자세히 이어집니다. 궁금한 항목부터 읽으셔도 좋습니다.</p>',
      '요약');

    /* 3쪽~ 항목 */
    var pno = 3;
    plan.forEach(function (ids) {
      var inner = '';
      ids.forEach(function (id) { if (byId[id]) inner += topicBlock(byId[id]); });
      out += page(pno, T, pageHead(ctx, docno, issued, pno, T, '심층 분석 리포트') + inner, '본문');
      pno++;
    });

    /* 마지막 사용법 */
    out += page(pno, T,
      pageHead(ctx, docno, issued, pno, T, '심층 분석 리포트') +
      '<div class="rp-h2"><span class="num">9</span>이 자료를 쓰는 방법</div>' +
      '<ul class="mg-do">' +
      '<li>결론이 급할 때는 2쪽 요약표만 보세요. 항목마다 한 줄 결론이 들어 있습니다.</li>' +
      '<li>납득이 안 되는 항목은 그 항목의 <b>근거</b> 상자를 보세요. 실제 글자로 근거를 적었습니다.</li>' +
      '<li>시기가 걸린 결정(이직·이사·투자·혼인)은 <b>시기</b> 줄의 앞뒤 1년을 기준으로 잡으세요.</li>' +
      '<li>1:1 상담에서는 이 자료를 들고 오시면 적혀 있지 않은 개별 사정까지 짚어 드립니다.</li>' +
      '</ul>' +
      '<div class="mg-hero" style="margin-top:12px"><div class="mg-k">마지막 한마디</div>' +
      '<h3>' + (byId['final'] ? byId['final'].headline : M.topics[0].headline) + '</h3>' +
      '<p>' + (byId['final'] ? byId['final'].story[1] : '') + '</p></div>' +
      '<p class="rp-note">문서번호 ' + docno + ' · 발행일 ' + issued + ' · 의뢰인 ' + (meta.name || '고객') + '(' + (meta.gender || '—') + ').<br />' +
      '본 자료는 전통 명리 규칙에 따른 참고 자료이며, 의료·법률·투자 등 중요한 결정의 근거로 삼지 마세요. © 2026 명운사주.</p>',
      '안내');

    return css() + out;
  }

  global.mgWebHTML = mgWebHTML;
  global.buildMGReport = buildMGReport;
})(window);

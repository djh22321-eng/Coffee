/* ══════════════════════════════════════════════════════════════════════
   명운사주 소장본 리포트 — 심층 분석 리포트 (2026-12-12)
   ----------------------------------------------------------------
   · 표지(금장 소장본) → SUMMARY → 정통 만세력 → 십신·관계 정밀표
     → 15개 분야 본문(핵심 결론 · 쉬운 이야기체 · 근거 세 가지 ·
        시기 표 · 지킬 것/피할 것) → 2026~2028 시기 처방 → 안내
   · 본문은 엔진(MGMBuild → M.topics)이 계산한 실제 원국 값만 씁니다.
   · 전 23쪽. 화면 미리보기와 PDF 인쇄가 같은 조판을 씁니다.
   ══════════════════════════════════════════════════════════════════════ */
(function (global) {
  'use strict';

  var TOTAL = 23;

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
    + '.a4-page.bk>.bk-seal{position:absolute!important;right:9mm;bottom:15mm;z-index:2}'
    + '.a4-page.bk>img.bk-seal-img{position:absolute!important;right:12mm;bottom:20mm;width:25mm;height:auto;z-index:3;opacity:.9;transform:rotate(-1.5deg);mix-blend-mode:multiply}'
    + '.bk-sign{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;gap:6mm;border-top:1px solid var(--bk-line);padding-top:3mm;font-size:8.2pt;color:#8A7350;font-weight:700}'
    + '.bk-sign .sg{text-align:center;min-width:46mm}'
    + '.bk-sign .sg i{display:block;font-style:normal;font-size:8pt;color:#5B4A2E;letter-spacing:.1em}'
    + '.bk-sign .sg b{display:block;margin-top:2mm;border-bottom:1px solid #B9A37C;height:7mm}'
    + '.bk-ch{margin:2mm 0 4mm;display:flex;align-items:center;gap:3mm;font-size:16pt;font-weight:900;letter-spacing:-.045em;color:#1E1710;border-bottom:1px solid #EADFC6;padding-bottom:2.5mm}'
    + '.bk-ch .n{display:inline-flex;align-items:center;justify-content:center;width:7.6mm;height:7.6mm;border-radius:50%;background:#5B3B1D;color:#FBF3E1;font-size:11pt;font-weight:900;flex:0 0 7.6mm}'
    + '.bk-ch i{margin-left:auto;font-style:normal;font-size:7.2pt;letter-spacing:.28em;color:#B3A17F;font-weight:800}'
    + '.bk-verdict{border-left:1.4mm solid var(--bk-red);background:#FFFDF8;border-radius:0 1.6mm 1.6mm 0;padding:3.6mm 5mm;margin:0 0 4.2mm}'
    + '.bk-verdict .k{font-size:7.4pt;letter-spacing:.26em;color:#A4302A;font-weight:800}'
    + '.bk-verdict h4{margin:1.6mm 0 0;font-size:13.2pt;font-weight:800;line-height:1.45;letter-spacing:-.035em;color:#1B150E}'
    + '.bk-p{margin:0 0 2.8mm;font-size:10.1pt;line-height:1.74;color:#2E2618;font-weight:600;letter-spacing:-.012em;word-break:keep-all}'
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
    + '.bk-5t{width:100%;border-collapse:collapse;font-size:8.4pt;margin:1mm 0 2mm}'
    + '.bk-5t th,.bk-5t td{border:1px solid #E7D8BA;padding:1.6mm 2mm;vertical-align:top;line-height:1.52}'
    + '.bk-5t th{background:#F7EDD8;color:#5B3B1D;font-weight:900;white-space:nowrap;width:22mm}'
    + '.bk-5t td{color:#2E2618;font-weight:600}'
    + '.bk-5t td b{color:#8A4A12}'
    + '.bk-tight th,.bk-tight td{padding:1mm 2mm;line-height:1.42;font-size:8.1pt}'
    + '.bk-mini{display:grid;grid-template-columns:repeat(2,1fr);gap:2mm;margin:1mm 0 2mm}'
    + '.bk-mini>div{border:1px solid #EADFC6;border-radius:1.6mm;background:#FFFDF8;padding:2.4mm 3mm}'
    + '.bk-mini h6{margin:0 0 1mm;font-size:8.6pt;font-weight:900;color:#5B3B1D}'
    + '.bk-mini p{margin:0;font-size:8.4pt;line-height:1.55;color:#3A3020;font-weight:600}'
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
    + '.a4-page.bk{overflow:hidden}'
    + '.a4-page.bk .mz-tbl{width:100%!important;table-layout:fixed!important;border-collapse:collapse}'
    + '.a4-page.bk .mz-st{width:100%!important;min-width:0!important}'
    + '.a4-page.bk .mz-tbl th,.a4-page.bk .mz-tbl td{padding:.5mm .15mm!important;font-size:6.4pt!important;line-height:1.18!important;word-break:keep-all}'
    + '.a4-page.bk .mz-tbl thead th b{font-size:6.8pt!important}.a4-page.bk .mz-tbl thead th i{font-size:5.8pt!important}'
    + '.a4-page.bk .mz-g{width:3.8mm!important;height:3.8mm!important;font-size:7.6pt!important;line-height:1!important}'
    + '.a4-page.bk .mz-st .mz-sh td b,.a4-page.bk .mz-tbl td b{font-size:6.6pt!important}'
    + '.a4-page.bk .mz-tbl td small{font-size:5.4pt!important}'
    + '.bk-rules{border:1.4px solid #C9A45C;border-radius:2.2mm;background:linear-gradient(180deg,#FBF2DF,#FFFDF7);padding:2.6mm 3.4mm 3mm;margin:0 0 2.6mm;box-shadow:0 2px 0 #E7D6B4}'
    + '.bk-client{border:1px solid #E7D8BA;border-left:1.8mm solid #A97922;border-radius:0 2mm 2mm 0;background:#FFFDF8;padding:2.8mm 3.6mm 1.4mm;margin:0 0 2.6mm}'
    + '.bk-client>.ch{display:flex;align-items:baseline;gap:2.4mm;margin:0 0 2mm;padding-bottom:1.4mm;border-bottom:1px dashed #EADFC6}'
    + '.bk-client>.ch b{font-size:9.6pt;font-weight:900;color:#5B3B1D;letter-spacing:-.02em}'
    + '.bk-client>.ch span{font-size:7.4pt;color:#9A8763;font-weight:700}'
    + '.bk-rules .rh{display:flex;align-items:center;gap:2mm;font-size:8.4pt;letter-spacing:.04em;color:#FFF6E6;font-weight:900;margin:-.4mm -0.8mm 2mm;background:linear-gradient(90deg,#6B4A16,#8A5A0B);border-radius:1mm;padding:1.2mm 2.4mm}'
    + '.bk-rules .rh i{font-style:normal;background:#FFF4DE;color:#6B4A16;border-radius:99px;padding:.5mm 2.2mm;font-size:6.8pt;letter-spacing:.02em;font-weight:900}'
    + '.bk-rules ul{margin:0;padding:0;list-style:none}'
    + '.bk-rules li{font-size:8.5pt;line-height:1.58;color:#3A2E1A;font-weight:700;padding-left:3.2mm;position:relative;margin-bottom:.9mm;word-break:keep-all}'
    + '.bk-rules li:before{content:"\\25AA";position:absolute;left:0;top:-.2mm;color:#B08A3E;font-size:7pt}'
    + '.bk-rules li b{color:#7A3E0E;font-weight:900}'
    + '.bk-rules .chips{display:flex;flex-wrap:wrap;gap:1.2mm;margin-top:1.6mm}'
    + '.bk-rules .chip{font-size:7.2pt;font-weight:800;color:#5B4A2E;background:#F4E8CF;border:1px solid #E3D3B4;border-radius:99px;padding:.5mm 2mm}'
    + '.bk-lead{font-size:11pt;line-height:1.62;font-weight:800;color:#241A0C;margin:0 0 2.4mm;letter-spacing:-.02em;word-break:keep-all}'
    + '.bk-lead b{color:#A4302A}'
    + '.bk-sh{display:flex;align-items:center;gap:2mm;font-size:9.2pt;font-weight:900;color:#8A5A0B;margin:0 0 1.8mm;letter-spacing:-.01em}'
    + '.bk-sh:before{content:"\\1F4D6";font-size:9.4pt}'
    + '.bk-key{border:1.6px solid #A4302A;border-radius:2mm;background:#FFF7F3;padding:3mm 3.8mm;margin:2mm 0 3mm;box-shadow:0 1px 0 #F3DDD6}'
    + '.bk-key .k{font-size:7.4pt;letter-spacing:.18em;color:#A4302A;font-weight:900}'
    + '.bk-key p{margin:1.2mm 0 0;font-size:10.6pt;line-height:1.55;color:#1B150E;font-weight:900;letter-spacing:-.03em;word-break:keep-all}'
    + '.bk-key p b{color:#A4302A}'
    + '.bk-kp{border:2px solid #6B4A16;border-radius:2.4mm;background:linear-gradient(180deg,#FDF6E6,#FFFDF8);padding:3.4mm 4mm;margin:2mm 0 3mm;box-shadow:0 2px 0 #E7D6B4}'
    + '.bk-kp .kh{display:flex;align-items:center;gap:2mm;font-size:9pt;font-weight:900;color:#5B3B1D;letter-spacing:-.02em;margin-bottom:2mm;border-bottom:1px solid #E3D3B4;padding-bottom:1.6mm}'
    + '.bk-kp .kh i{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:6mm;height:6mm;border-radius:50%;background:#6B4A16;color:#FDF3DF;font-size:8pt;font-weight:900}'
    + '.bk-kp .kr{display:flex;gap:2.4mm;padding:1.6mm 0;border-bottom:1px dashed #EADFC6}'
    + '.bk-kp .kr:last-child{border-bottom:0}'
    + '.bk-kp .kr .n{flex:0 0 5.2mm;height:5.2mm;border-radius:50%;background:#F1E2C6;color:#6B4A16;font-size:8pt;font-weight:900;display:flex;align-items:center;justify-content:center}'
    + '.bk-kp .kr>div>b{display:block;font-size:9.2pt;font-weight:900;color:#3A2408;letter-spacing:-.02em}'
    + '.bk-kp .kr p{margin:.8mm 0 0;font-size:8.8pt;line-height:1.6;color:#3A3020;font-weight:600;word-break:keep-all}'
    + '.bk-kp .kr p b{color:#A4302A;font-weight:900}'
    + '.bk-kp.big .kr{padding:2.8mm 0;gap:3mm}'
    + '.bk-kp.big .kr .n{flex:0 0 7mm;height:7mm;font-size:9.6pt}'
    + '.bk-kp.big .kr>div>b{font-size:10.6pt;line-height:1.4}'
    + '.bk-kp.big .kr p{font-size:9.6pt;line-height:1.68;margin-top:1.2mm}'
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
    + '.a4-page.bk{width:210mm!important;max-width:210mm!important;min-height:0!important;height:297mm!important;padding:15mm 14mm 11mm!important;margin:0 auto!important;box-shadow:none!important;break-after:page;page-break-after:always;break-inside:avoid}'
    + '.a4-page.bk>.bk-seal{display:flex!important}'
    + '.a4-page.bk>img.bk-seal-img{position:absolute!important;right:12mm;bottom:20mm;width:25mm;opacity:.9;display:block!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}'
    + '.bk-seal-img{display:block!important}'
    + '.a4-page.bk:last-child{break-after:auto;page-break-after:auto}'
    + '.bk-verdict,.bk-ev,.bk-two,.bk-when,.bk-year,.bk-month,.bk-card,.bk-rules,.bk-key,.bk-kp{break-inside:avoid;page-break-inside:avoid}'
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
  function paras(arr, trim) {
    return (arr || []).filter(Boolean).map(function (p) {
      return '<p class="bk-p"' + (trim ? ' data-trim="' + trim + '"' : '') + '>' + p + '</p>';
    }).join('');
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
  var SAL_PLAIN = {
    역마: '옮겨 다닐 때 돈과 인연이 붙는 자리', 도화: '사람을 끄는 힘 — 영업·방송에서 돈이 됨', 문창: '문서·계약서를 다루는 재주',
    장성: '사람을 이끄는 힘', 건록: '내 힘으로 서는 자리', 양인: '한 번에 끊는 결단', 화개: '혼자 파고드는 힘',
    천을귀인: '어려울 때 손을 내미는 사람', 홍염: '눈에 띄는 매력', 금여: '귀한 배우자·재물 인연',
    백호: '급하게 끊고 정리하는 힘', 괴강: '밀어붙이는 추진력', 원진: '가까운 사이에 서운함이 반복됨', 귀문: '밤에 깊어지는 생각'
  };
  function salText(x) {
    return SAL_PLAIN[x.name] || strip(x.means || x.desc || '') || '특정 자리에 붙은 힘';
  }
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
    var same = d.sGod && d.bGod && d.sGod === d.bGod;
    return d.sGod + '·' + d.bGod + ' — ' +
      (same ? G_PLAIN[d.sGod] : G_PLAIN[d.sGod] + ' / ' + G_PLAIN[d.bGod]) +
      (stg ? ' · ' + stg : '') + '. ' + (ROLE_TEXT[d.roleB] || '') + '.';
  }
  function whenHTML(CF, pick, limit) {
    var cy = (new Date()).getFullYear();
    var list = (CF.daeun || []).filter(function (d) { return d.toYear >= cy - 1; }).filter(pick).slice(0, limit || 3);
    if (!list.length) return '';
    var rows = list.map(function (d) {
      return '<tr><th>' + d.fromAge + '세</th><td class="yr">' + d.fromYear + '년</td><td>' + dText(d) + '</td></tr>';
    }).join('');
    return '<div data-trim="when"><div class="bk-ch" style="font-size:10pt;margin-top:2mm"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">時</span>앞으로의 10년 흐름 — 지금 이후</div>' +
      '<table class="bk-when"><tbody>' + rows + '</tbody></table></div>';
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
      out.push(((tens[0].a || '') + (tens[0].b ? '·' + tens[0].b : '')) + ' ' + (tens[0].type || '') + ' — ' + strip(tens[0].text || '').slice(0, 60) + ' 이 자리가 흔들리는 해에는 큰 계약을 미루세요.');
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
    var inner = ch(t.title, t.no);
    inner += verdict(t.lead || t.headline || t.verdict || '');
    inner += paras(story);
    var dp = DEEP(ctx, t.id);
    if (dp.length) inner += paras(dp, 'deep');
    if (!opt.noEv) inner += '<div data-trim="ev">' + evBox(null, null, ctx.CF) + '</div>';
    if (opt.whenPick && !opt.trim) inner += whenHTML(CF, opt.whenPick, opt.limit || 3);
    if (opt.extra) inner += '<div data-trim="extra">' + opt.extra + '</div>';
    inner += '<div class="bk-two" data-trim="boxes"><div class="bk-box"><h6>지킬 것</h6><ul>' +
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
      var r0 = ((CF.seun || []).filter(function (x) { return x.year === s0.y; })[0] || {}).role || '';
      out.push('올해는 ' + (r0 === '용신' ? '모자란 기운이 들어오는 해' : r0 === '희신' ? '약을 거들어 주는 기운이 들어오는 해' : r0 === '기신' ? '부담이 되는 기운이 들어오는 해' : r0 === '구신' ? '일을 막는 기운이 끼는 해' : '무난한 기운이 들어오는 해') +
        '입니다. 내년 ' + s1.y + '년 <b>' + s1.ko + '</b>' + josa(s1.ko, '은', '는') + ' ' + s1.god + ', ' + s2.y + '년 <b>' + s2.ko + '</b>' + josa(s2.ko, '은', '는') + ' ' + s2.god +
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
        s0.y + '년은 ' + s0.god + '·' + s0.godB + '이 들어오는 해로 ' + (['정관','편관'].indexOf(s0.god) >= 0 ? '이직·승진·계약이 실제로 움직입니다' : (['식신','상관'].indexOf(s0.god) >= 0 ? '내 재주를 밖으로 꺼내 보이는 자리를 하나 만드십시오' : '지금 자리에서 실력을 쌓아 다음 해의 기회를 준비하는 해입니다')) + '.');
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
      var goodYears = (CF.seun || []).filter(function (x) {
        return x.year >= CF.nowYear && x.year <= CF.nowYear + 4 &&
          (G()[x.sGod] === '인성' || G()[x.bGod] === '인성' || G()[x.sGod] === '관성' || G()[x.bGod] === '관성');
      });
      var laterYear = (CF.seun || []).filter(function (x) {
        return x.year > CF.nowYear + 4 && (G()[x.sGod] === '인성' || G()[x.sGod] === '관성');
      })[0];
      out.push('시험·자격은 ' + (goodYears.length ? goodYears.slice(0, 3).map(function (x) { return '<b>' + x.year + '년(' + (x.sGod || '') + (x.bGod && x.bGod !== x.sGod ? '·' + x.bGod : '') + ')</b>'; }).join(' · ') + '이 가장 좋은 창입니다'
        : (laterYear ? '가까운 4년 안에는 창이 없고, 가장 가까운 좋은 해는 <b>' + laterYear.year + '년(' + laterYear.god + ')</b>입니다' : '해를 가리지 않으니 기한을 정해 끝내는 쪽이 맞습니다')) +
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
      out.push('지금 ' + (dn ? '<b>' + dn.ko + '</b> 대운' : '첫 대운 전') + '은 ' + (dn && dn.elB != null ? EL_NAME[dn.elB] + ' 기운이 중심' : '그 흐름의 성격') + '이라 ' +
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
      '<p class="bk-sub">대가의 통찰, AI의 정밀함 — 정통 명리학 · 만세력·십년 흐름·올해의 운</p>' +
      '<div class="bk-name-row"><span class="bk-name">' + esc(meta.name || '고객') + '</span>' +
      '<span class="bk-birth">' + b.y + '년 ' + b.m + '월 ' + b.d + '일 ' +
      (meta.hourUnknown ? '시간 미상' : a4Pad(r.regionClock.h) + '시 ' + a4Pad(r.regionClock.mi) + '분') +
      ' · ' + (meta.gender || '—') + ' · 만세력 절입 기준</span></div>' +
      '<div class="bk-cards">' + cards + '</div>' +
      '<div class="bk-one"><div class="k">한 문장으로</div><h3>' + strip(M.oneLine || '') + '</h3><p>' + first + '</p></div>' +
      (function () {
        var by = {}; (M.topics || []).forEach(function (t) { by[t.id] = t; });
        var Y = new Date().getFullYear();
        var s0 = seunNow(ctx.CF, 0);
        var pick = function (id) { return by[id] ? strip(by[id].headline || by[id].lead || '') : '—'; };
        var row = [['나는', pick('talent')], ['일은', pick('work')], [Y + '년', s0.ko + '년 · ' + s0.god + (s0.godB && s0.godB !== s0.god ? '·' + s0.godB : '') + '의 해']];
        return '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin-top:5mm">' +
          row.map(function (r) {
            return '<div style="border:1px solid #E7D8BA;border-radius:1.8mm;background:#FFFDF8;padding:3mm 3.2mm">' +
              '<div style="font-size:7.6pt;letter-spacing:.2em;color:#A97922;font-weight:900">' + r[0] + '</div>' +
              '<div style="margin-top:1.2mm;font-size:9pt;line-height:1.55;color:#2E2618;font-weight:700">' + r[1] + '</div></div>';
          }).join('') + '</div>';
      })() +
      '<img class="bk-seal-img" src="assets/mys_seal_hanja.png" alt="명운사주 직인" />' +
      '<div class="bk-sign" style="padding-right:30mm"><span>문서번호 ' + ctx.docno + '<br />발행일 ' + ctx.issued + '</span>' +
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
      ['자녀 · 자식운', pick('child')],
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
    var evHTML = '';
    /* 미래 3년 — 올해·내년·내후년의 실제 간지와 십신으로 씁니다(고정 문장 금지) */
    var future = (function () {
      var Y = new Date().getFullYear();
      var parts = [], lastAct = '';
      for (var k = 0; k < 3; k++) {
        var s = seunNow(CF, k);
        var role = (CF.seun && CF.seun.filter(function (x) { return x.year === Y + k; })[0] || {}).role || '';
        var act = role === '용신' ? '미뤄 둔 일을 시작하면 남는 해'
          : role === '희신' ? '큰 변화 없이 완만하게 좋아지는 해'
            : role === '기신' ? '확장보다 현금·건강·신용을 지키는 해'
              : role === '구신' ? '결정을 서두르지 말고 조건을 다듬는 해'
                : '하던 일을 깊게 파면 값이 오르는 해';
        var gl = s.god + (s.godB && s.godB !== s.god ? '·' + s.godB : '');
        var say = (act === lastAct) ? '앞 해와 같은 결로 이어지는 해' : act;
        lastAct = act;
        parts.push(s.y + '년 <b>' + s.ko + '년</b>은 ' + gl + josa(gl, '이', '가') + ' 들어오는 해로 ' + say + '입니다');
      }
      return parts.join(' ');
    })();
    return section(
      head(ctx, ctx.docno, ctx.issued, '심층 분석 리포트') +
      '<div class="bk-eye">SUMMARY</div>' +
      '<h1 class="bk-h1" style="font-size:23pt">한눈에 보는 아홉 줄</h1>' +
      '<p class="bk-p" style="margin-top:2mm;color:#5B4A2E">아래 아홉 줄이 이 리포트의 결론입니다. <b>왜 그런지, 몇 살에 무슨 일이 있었고 앞으로 언제 무엇이 오는지</b>를 뒤에서 하나씩 풉니다. 어떤 막막함을 안고 오셨든 원인부터 답까지 여기 있습니다.</p>' +
      '<table class="bk-sum"><tbody>' + rows.map(function (r) {
        return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<div style="display:grid;gap:1.2mm;margin:2.2mm 0 .6mm">' +
        ['과거 · 지나온 길', '현재 · 서 있는 자리'].map(function (h, i) {
          var tx = i === 0 ? pick('trace') : pick('now');
          return '<div style="border-left:2.5px solid #C9971F;padding:.6mm 0 .6mm 3mm;font-size:9.4pt;line-height:1.58;color:#3A3126">' +
            '<b style="color:#8A4A12">' + h + '</b> ' + tx + '</div>';
        }).join('') +
        '<div style="border-left:2.5px solid #A63428;padding:.6mm 0 .6mm 3mm;font-size:9.4pt;line-height:1.58;color:#3A3126">' +
          '<b style="color:#A63428">미래 · 다가올 3년</b> ' + future + '</div>' +
      '</div>' +
      '<div data-trim="summary2"><div class="bk-ch" style="font-size:11pt;margin-top:1mm"><span class="n" style="width:6mm;height:6mm;font-size:9pt">◈</span>인생 구간 — 현대 수명 기준</div>' +
      '<div class="bk-life">' + life + '</div></div>' +
      '<p class="bk-p" style="font-size:9.2pt;margin-top:2mm">' + (function () {
        var over = [], lack = [];
        cnt.forEach(function (v, i) { if (v >= 3) over.push(EL_NAME[i]); if (v === 0) lack.push(EL_NAME[i]); });
        var head = over.length && lack.length ? over.join('·') + '이 넘치고 ' + lack.join('·') + '이 비어 있습니다.'
          : over.length ? over.join('·') + '이 넘칩니다.'
            : lack.length ? lack.join('·') + '이 비어 있습니다.'
              : '다섯 기운이 고르게 퍼져 있습니다.';
        return head + ' 가장 필요한 기운은 ' + EL_NAME[ctx.a.yong] + '(' + EL_HAN[ctx.a.yong] + ')이고, 줄일 기운은 ' + EL_NAME[ctx.a.avoid] + '입니다.';
      })() + '</p>' +
      '<div class="bk-note" data-trim="note"><b>읽는 법</b> — 항목마다 맨 위 굵은 글씨가 결론입니다. 표는 나이와 연도별로 벌어지는 일이고, 나이는 만 나이로 세었습니다.</div>');
  }

  /* ── 정통 만세력 (원국) ───────────────────────────────── */
  function mansePage(ctx, a) {
    var r = ctx.r, CF = ctx.CF;
    var inner = ch('정통 만세력 — 여덟 글자 · 지장간 · 12운성 · 신살', '원');
    inner += '<p class="bk-p" style="font-size:9.2pt">입춘과 24절기 절입 시각까지 계산한 원국입니다. 위 한자는 하늘의 기운(천간), 아래는 땅의 기운(지지)이고, 지장간은 지지 속에 숨은 기운을 초·중·정기로 나눈 것입니다. 십신은 태어난 날의 나를 기준으로 붙인 관계 이름입니다.</p>';
    inner += (typeof global.mzTableHTML === 'function')
      ? global.mzTableHTML(r, a, { mode: 'a4', strips: false })
      : '<p class="bk-p">만세력 표를 불러오지 못했습니다.</p>';
    inner += '<div class="bk-note" style="margin-top:2.4mm"><b>보는 법</b> — 12운성은 그 기둥의 기세이고, 신살은 년지를 기준으로 잡았습니다. 공망은 그 기둥의 기운이 비어 있는 자리, 천을귀인은 어려울 때 사람이 와서 돕는 자리입니다.</div>';
    var Dm = CF.D, cnt = (Dm && Dm.elCount) || [0,0,0,0,0];
    var top = ['비겁','식상','재성','관성','인성'].filter(function (k) { return (Dm.godGroup[k] || 0) > 0; })
      .sort(function (x, y) { return (Dm.godGroup[y] || 0) - (Dm.godGroup[x] || 0); }).slice(0, 2);
    var gp = { 비겁: '나·경쟁', 식상: '재주·표현', 재성: '돈·거래', 관성: '직책·규율', 인성: '배움·문서' };
    inner += '<div class="bk-ch" style="font-size:11pt;margin-top:2.4mm"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">解</span>이 원국을 한 번에 읽으면</div>';
    inner += '<p class="bk-p" style="font-size:9.3pt">태어난 날의 나는 <b>' + EL_NAME[Dm.dEl] + '(' + EL_HAN[Dm.dEl] + ')</b>이고, ' +
      (Dm.month ? Dm.month.bKo + '월 · ' + Dm.season : '') + '의 계절에 섰습니다. 받쳐 주는 힘은 <b>' + Math.round(CF.strengthPct || 0) + '%(' + ((CF.S && CF.S.level) || '') + ')</b>이고, 가장 두터운 힘은 <b>' +
      top.map(function (k) { return gp[k] + ' ' + (Dm.godGroup[k] || 0).toFixed(1); }).join(', ') + '</b>입니다.</p>';
    inner += '<p class="bk-p" style="font-size:9.3pt">온도는 <b>' + ((CF.JK && CF.JK.name) || '') + '</b>입니다. ' + ((CF.JK && CF.JK.temp) ? CF.JK.temp + '에 태어나 ' : '') +
      ((CF.Y && CF.Y.why) || '') + ' 그래서 이 사주에 약이 되는 기운은 <b>' + EL_NAME[(CF.Y && CF.Y.yong)] + '</b>, 부담이 되는 기운은 <b>' + EL_NAME[(CF.Y && CF.Y.gi)] + '</b>입니다.</p>';
    inner += '<p class="bk-p" style="font-size:9.3pt">사주의 틀은 <b>' + ((CF.G && CF.G.name) || '—') + '</b>입니다. ' +
      ((CF.G && CF.G.group) ? gp[CF.G.group] + ' 쪽으로 힘이 붙는 구조라, 그 방향의 일에서 같은 노력이 더 크게 남습니다.' : '틀보다 기운의 흐름으로 읽는 편이 정확합니다.') +
      ' 오행은 ' + [0,1,2,3,4].map(function (i) { return EL_HAN[i] + ' ' + cnt[i]; }).join(' · ') + '로 세어졌습니다.</p>';
    return section(head(ctx, ctx.docno, ctx.issued, '심층 분석 리포트') + inner);
  }

  /* ── 10년 흐름·세운·월운 (원국과 분리해 한 쪽에) ────────── */
  function flowPage(ctx, a) {
    var CF = ctx.CF;
    var age = (new Date()).getFullYear() - ctx.r.solar.y + 1;
    var dn = (CF.daeun || []).filter(function (d) { return d.fromAge <= age && d.toAge >= age; })[0];
    var inner = ch('10년 흐름 · 세운 · 월운 — 언제 움직이는가', '운');
    inner += '<p class="bk-p" style="font-size:9.2pt">10년 흐름(대운)이 판을 깔고, 해마다 오는 기운(세운)이 그 위에서 실제 일을 만듭니다. 지금은 ' +
      (dn ? '<b>' + dn.fromAge + '~' + dn.toAge + '세 · ' + dn.ko + '</b> 구간' : '아직 첫 10년 흐름 전') + '입니다.</p>';
    inner += (global.MZ && typeof global.MZ.strips === 'function')
      ? global.MZ.strips(ctx.r, a, { daeun: true, saewoon: true, monthly: true })
      : '<p class="bk-p">흐름 표를 불러오지 못했습니다.</p>';
    inner += '<div class="bk-note" style="margin-top:2.4mm"><b>보는 법</b> — 파란 테두리가 지금 서 있는 10년과 올해, 이번 달입니다. 십신은 그 10년·그 해에 들어오는 일의 종류를, 12운성은 그 시기의 속도를 말합니다.</div>';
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
      return '<tr><td>' + (r.a || '—') + '·' + (r.b || '—') + '</td><td><b>' + r.type + '</b> ' + (r.han || '') + '</td><td>' + strip(r.text || '').slice(0, 74) + '</td></tr>';
    }).join('');
    var ss = (CF.sinsal || []).filter(function (x) { return x.at && x.at.length; }).map(function (x) {
      return '<tr><td>' + x.name + '</td><td>' + x.at.map(function (k) { return k + '지'; }).join('·') + '</td><td>' + salText(x) + '</td></tr>';
    }).join('');
    var inner = ch('십신 · 형충회합 · 신살 정밀표', '정');
    inner += '<p class="bk-p" style="font-size:9.4pt">같은 사주라도 어느 힘이 몇 개 있고 어디에 붙어 있느냐에 따라 해석이 달라집니다. 아래 세 표가 이 리포트의 모든 문장에 쓰인 실제 계산값입니다.</p>';
    inner += '<div class="bk-grid2"><div><div class="bk-ch" style="font-size:10pt"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">1</span>십신 열 가지</div>' +
      '<table class="bk-tbl"><tbody>' + rows + '</tbody></table></div>' +
      '<div><div class="bk-ch" style="font-size:10pt"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">2</span>다섯 묶음의 세기</div>' +
      '<table class="bk-tbl"><tbody>' + grpRows + '</tbody></table>' +
      '<p class="bk-p" style="font-size:8.6pt;margin-top:2mm">세기는 자리와 계절을 반영한 가중치입니다. 이 사주는 <b>' +
      (Object.keys(grp).sort(function (x, y) { return grp[y] - grp[x]; })[0]) + '</b>이 가장 두텁고, 받쳐 주는 힘은 <b>' + Math.round(CF.strengthPct || 0) + '%</b>입니다.</p></div></div>';
    inner += '<div data-trim="prec2"><div class="bk-ch" style="font-size:10pt;margin-top:2mm"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">3</span>형충회합 — 부딪히고 맞물리는 자리</div>' +
      (rels ? '<table class="bk-tbl"><thead><tr><th>자리</th><th>관계</th><th>뜻</th></tr></thead><tbody>' + rels + '</tbody></table>'
            : '<p class="bk-p">여덟 글자 안에 직접 부딪히거나 맞물리는 자리가 없습니다. 흐름이 비교적 고르게 갑니다.</p>') + '</div>';
    inner += '<div data-trim="prec3"><div class="bk-ch" style="font-size:10pt;margin-top:3mm"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">4</span>타고난 별(신살)</div>' +
      (ss ? '<table class="bk-tbl"><thead><tr><th>별</th><th>자리</th><th>뜻</th></tr></thead><tbody>' + ss + '</tbody></table>'
          : '<p class="bk-p">두드러지는 신살이 없습니다. 흐름과 오행으로만 읽어도 충분한 사주입니다.</p>') + '</div>';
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
      var role = ((CF.seun || []).filter(function (x) { return x.year === y; })[0] || {}).role || '';
      var body = gs + '·' + gb + '의 해. ' + (STAGE_PLAIN[st.name] || '') + '. ' +
        (role === '기신' ? '내게 부담이 되는 기운이 들어오니 확장보다 정리·점검이 맞습니다.' :
          role === '용신' ? '모자란 기운이 들어오는 해라 미뤄 둔 일을 시작하기 좋습니다.' :
            role === '희신' ? '약을 거들어 주는 기운이 들어와 큰 변화 없이 완만하게 좋아집니다.' :
              role === '구신' ? '중간에 끼어 일을 막는 기운이라 결정을 서두르지 마세요.' :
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
    var inner = ch(new Date().getFullYear() + '~' + (new Date().getFullYear() + 2) + ' 시기별 처방 — 해와 달로 보는 실행표', '시');
    inner += '<p class="bk-p" style="font-size:9.4pt">10년 흐름(대운)이 판을 깔고, 해마다 오는 기운(세운)이 그 위에서 실제 일을 만듭니다. 아래는 올해부터 3년과, 올해 12달의 처방입니다.</p>';
    inner += '<div class="bk-year">' + cards + '</div>';
    inner += '<div class="bk-ch" style="font-size:10pt"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">月</span>' + Y + '년 월운 — 양력 1~12월</div>';
    inner += '<div data-trim="month"><table class="bk-month"><tbody>' + head1 + row2 + row3 + row4 + row5 + '</tbody></table></div>';
    /* 내년 상반기 — 달별 세밀 처방 (가까운 시기는 촘촘하게) */
    (function () {
      var ny = Y + 1, cells = '', adv2 = { 편재: '수금', 정재: '정산', 편관: '점검', 정관: '문서', 식신: '시작', 상관: '홍보', 편인: '공부', 정인: '자격', 비견: '몫 정리', 겁재: '지출주의' };
      for (var i = 1; i <= 6; i++) {
        var c = computeSaju({ y: ny, m: i, d: 15, h: 12, mi: 0, hourUnknown: true, lateZi: false });
        var gs = tenGod(dS, c.mS);
        cells += '<td><b>' + i + '월</b><br />' + STEM_H[c.mS] + BRANCH_H[c.mB] + '<small>' + gs + ' · ' + (adv2[gs] || '균형') + '</small></td>';
      }
      inner += '<div data-trim="month2" style="margin-top:2mm"><div class="bk-ch" style="font-size:10pt"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">月</span>' + ny + '년 상반기 — 달별로 잡는 순서</div>' +
        '<table class="bk-month"><tbody><tr>' + cells + '</tr></tbody></table></div>';
    })();
    inner += '<p class="bk-note" style="margin-top:2mm;font-size:8.2pt"><b>물상·업상 대체</b> — ' + substLine(CF) + '</p>';
    var planRows = [0, 1, 2].map(function (k) {
      var c = computeSaju({ y: Y + k, m: 6, d: 15, h: 12, mi: 0, hourUnknown: true, lateZi: false });
      var gs = tenGod(dS, c.yS), gb = tenGod(dS, BRANCH_MAIN[c.yB]);
      var role = (CF.seun && CF.seun.filter(function (x) { return x.year === Y + k; })[0] || {}).role || '';
      var doIt = role === '용신' ? '미뤄 둔 새 일·계약을 실제로 진행' : role === '희신' ? '새 일을 시작하고 사람을 만나 조건을 맞춤' : role === '기신' ? '현금·건강·신용을 지키고 확장은 미룸' : '하던 일을 깊게 파서 매출로 바꿈';
      var avoidIt = (gs === '정관' || gs === '편관') ? '문서 없는 구두 약속' : (gs === '정재' || gs === '편재') ? '수금 확인 없는 추가 지출' : (gs === '식신' || gs === '상관') ? '말로만 하는 계획' : '검증 없는 큰 결정';
      return '<tr><th>' + (Y + k) + '년</th><td>' + STEM_KO[c.yS] + BRANCH_KO[c.yB] + ' · ' + gs + '·' + gb + '</td><td>' + doIt + '</td><td>' + avoidIt + '</td></tr>';
    }).join('');
    inner += '<div data-trim="plan"><div class="bk-ch" style="font-size:10pt;margin-top:3mm"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">策</span>3년 실행표 — 무엇을 하고 무엇을 미룰까</div>' +
      '<table class="bk-tbl"><thead><tr><th>해</th><th>간지·십신</th><th>할 일</th><th>피할 일</th></tr></thead><tbody>' + planRows + '</tbody></table></div>';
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
    var inner = ch('이 자료를 쓰는 방법', '맺');
    inner += '<div class="bk-verdict"><div class="k">마지막 한마디</div><h4>' + strip(M.oneLine || f.lead || f.headline || '') + '</h4></div>';
    inner += paras((f.story || []).slice(0, 2));
    inner += '<div class="bk-box" style="margin-top:3mm"><h6>이 소장본을 쓰는 순서</h6><ul>' +
      '<li>급하면 <b>한눈에 보는 아홉 줄</b>만 보십시오. 결론이 한 줄씩 들어 있습니다.</li>' +
      '<li>만세력 쪽에서 파란 테두리(지금 10년·올해)를 먼저 확인하십시오.</li>' +
      '<li>시기가 걸린 결정은 <b>시기별 처방</b>과 <b>10년 흐름</b> 쪽의 해·달을 기준으로 잡으십시오.</li>' +
      '<li>납득이 안 되는 문장은 그 항목의 <b>근거</b> 상자를 보십시오. 실제 글자로 적어 두었습니다.</li></ul></div>';
    inner += '<div class="bk-box" style="margin-top:3mm"><h6>다음 상담 때 가져오면 좋은 것</h6><ul>' +
      '<li>지금 가장 고민인 것 한 가지 — 돈·일·인연·건강 중 하나만 정해서.</li>' +
      '<li>최근 1년 안에 실제로 바뀐 것 — 이직·이사·계약·가족 변화의 시기.</li>' +
      '<li>상대가 있으면 그 사람의 생년월일·태어난 시간(궁합은 두 사람을 같이 봐야 정확합니다).</li>' +
      '<li>이 리포트에서 이해가 안 되는 문장 한두 개 — 그 자리부터 다시 풀어 드립니다.</li></ul></div>';
    inner += '<div data-trim="qa">' + qaBlock() + '</div>';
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

  /* ══════════════════════════════════════════════════════════════════
     v2.0 실전 통변 (2026-12-12) — 직업 5단계 · 무자법/학업 · 이사/개운
     강의 216편에서 뽑은 판정 기준을 이 손님의 원국 값으로만 계산해 씁니다.
     ══════════════════════════════════════════════════════════════════ */
  var JOB_SEC = [
    ['교육·기획·출판·유통', '처음부터 끝까지 순서를 만들어 가는 일'],
    ['요식·미용·방송·광고·전자', '사람을 모으고 알리는 일'],
    ['부동산·중개·창고·물류·플랫폼', '사람과 돈을 이어 주고 보관하는 일'],
    ['금융·회계·법무·정밀·감정평가', '정확함과 결단이 값을 만드는 일'],
    ['무역·물류·여행·데이터·IT', '사람과 돈이 오가는 통로를 다루는 일']
  ];
  var JOB_AVOID = [
    '서열이 굳은 말단·반복 단순 사무에서는 오래 못 버팁니다.',
    '조용한 사무·혼자 하는 연구는 답답해집니다.',
    '빠른 유행 승부는 이 사주에 맞지 않습니다.',
    '감정 노동 중심 서비스·즉흥 판매는 소모가 큽니다.',
    '규칙만 반복하는 관료 자리는 답답합니다.'
  ];
  var EL_COLOR_DEF = ['초록·청록', '빨강·주황', '노랑·황토', '흰색·은색', '검정·남색'];
  var EL_DIR_DEF = ['동쪽', '남쪽', '가까운 중앙', '서쪽', '북쪽'];
  var GODS10 = ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'];
  var ABSENT_WORK = {
    비견: '경쟁 상대가 없어 자기중심으로 갑니다. 1인 사업은 되지만 동업과 조직 정치에는 약합니다.',
    겁재: '큰 승부수보다 안정 성장이 맞습니다.',
    식신: '생산 수단이 없어 재주 하나로 먹는 형태입니다 — 자격·중개·전문직. 손으로 만드는 일은 약합니다.',
    상관: '말발보다 실무·기술로 갑니다. 규칙을 쓰는 감각은 일부러 배워야 합니다.',
    편재: '영업 융통성이 약해 급여·전문직, 투자보다 저축이 맞습니다.',
    정재: '월급·고정 수입이 없어 성과로 받는 구조가 오히려 맞습니다.',
    편관: '규칙이 느슨한 판에서 흐트러지니 스스로 마감을 정해야 합니다.',
    정관: '안정된 조직 인연이 약해 내 이름을 건 일이 맞습니다.',
    편인: '손발·눈치가 약해 검증해 주는 사람을 곁에 둬야 합니다.',
    정인: '문서·재물 관리가 약해 세무·계약 전문가에게 맡기는 것이 개운입니다.'
  };
  function absentGods(CF) {
    var gc = (CF.D && CF.D.godCount) || {};
    return GODS10.filter(function (n) { return !(gc[n] > 0); });
  }
  function josa(w, a, b) {
    var t = String(w == null ? '' : w).replace(/\s+$/, '');
    if (!t) return a;
    var c = t.charCodeAt(t.length - 1);
    if (c < 0xAC00 || c > 0xD7A3) return a;
    return ((c - 0xAC00) % 28) ? a : b;
  }
  function elName(i) { return EL_NAME[i] || ''; }
  function topEl(CF) {
    var c = (CF.D && CF.D.elCount) || [0, 0, 0, 0, 0], m = -1, at = 0;
    c.forEach(function (v, i) { if (v > m) { m = v; at = i; } });
    return at;
  }
  function jobSay(CF) {
    var D = CF.D, cnt = (D && D.elCount) || [0, 0, 0, 0, 0], dEl = D.dEl, sEl = topEl(CF);
    var gc = (D && D.godCount) || {};
    var jk = CF.JK || {}, yong = (CF.Y && CF.Y.yong), gi = (CF.Y && CF.Y.gi);
    var isHan = /한/.test(jk.name || ''), isJo = /조/.test(jk.name || '');
    var step1 = isHan
      ? '태어난 계절이 차갑습니다. 시작은 느리지만 한 번 붙이면 오래 갑니다. 기술·연구·문서·자격·교육·보관처럼 안에서 익히는 일이 맞고, 즉흥 영업·무대 즉답은 체력부터 버티지 못합니다.'
      : isJo
        ? '몸과 판이 뜨겁고 건조합니다. 빨리 달리고 빨리 지치니 유통·영업·강연·요식처럼 활동량이 있는 일이 맞고, 불 앞에서 기다리는 일·마른 사무실은 피합니다. 물 건너는 일(해외)이 약이 됩니다.'
        : '속도와 지속이 함께 있는 계절에 태어났습니다. 사업·관리·중개·기획처럼 밀고 당기는 일이 맞습니다.';
    var hee = (CF.Y && CF.Y.hee != null) ? CF.Y.hee : yong;
    var strongGrp = Object.keys((D && D.godGroup) || {}).sort(function (a, b) { return (D.godGroup[b] || 0) - (D.godGroup[a] || 0); })[0];
    var GRP_JOB = {
      관성: '직책과 절차가 있는 자리(공공·금융·법무·교육)에서 힘이 붙습니다',
      재성: '돈이 직접 오가는 자리(거래·유통·부동산·회계)에서 판단이 빠릅니다',
      식상: '만들어서 내놓는 자리(제작·영업·콘텐츠·기술)에서 성과가 먼저 납니다',
      인성: '배우고 가르치는 자리(교육·자문·연구·문서)에서 오래 갑니다',
      비겁: '내 이름을 건 자리(1인 사업·현장·영업)에서 힘이 납니다'
    };
    var step2 = '타고난 중심은 ' + elName(dEl) + '입니다. ' + JOB_SEC[dEl][1] + '이 몸에 맞고, 약이 되는 기운은 ' + elName(yong) + josa(elName(yong), '이라', '라') + ' ' +
      JOB_SEC[yong][1] + ' 쪽을 업으로 삼으면 결정이 편해집니다.' +
      (hee !== yong ? ' 거들어 주는 기운은 ' + elName(hee) + josa(elName(hee), '이라', '라') + ' ' + JOB_SEC[hee][0] + '도 곁일로 붙이면 좋습니다.' : '') +
      ' 실제로 가장 두터운 기운은 ' + elName(sEl) + ' ' + cnt[sEl] + '개이고 가장 센 힘은 ' + (strongGrp || '—') + '이라, ' +
      (GRP_JOB[strongGrp] || '') + '.' +
      (sEl === gi ? ' 다만 ' + elName(sEl) + josa(elName(sEl), '은', '는') + ' 이 사주에 부담이 되는 기운이라 ' + JOB_SEC[sEl][0] + '을 주업으로 삼으면 오래 버티지 못합니다. 곁가지로만 두십시오.' : '');
    var jaeAt = whereGod(CF, '재성'), gwanAt = whereGod(CF, '관성');
    var posPlain = { '년간': '집안·뿌리', '년지': '집안·뿌리', '월간': '직장·사회', '월지': '직장·사회', '일간': '내 몸·내 이름', '일지': '내 사업장·배우자', '시간': '말년·먼 곳', '시지': '자녀·먼 곳·투자' };
    var atTxt = function (arr) {
      return arr.length ? arr.map(function (x) { return posPlain[x] || x; }).join('·') : '';
    };
    var step3 = '돈의 별은 ' + ((gc['정재'] || 0) + (gc['편재'] || 0)) + '개' + (jaeAt.length ? '로 ' + atTxt(jaeAt) + ' 자리에 드러나 있습니다' : '로 겉에 드러나지 않았습니다') +
      ', 직장의 별은 ' + ((gc['정관'] || 0) + (gc['편관'] || 0)) + '개' + (gwanAt.length ? '로 ' + atTxt(gwanAt) + ' 자리에 있습니다' : '로 겉에 없습니다') + '. ' +
      (jaeAt.length ? '돈은 ' + atTxt(jaeAt) + '에서 먼저 움직이니, 그 현장을 떠나면 같은 능력도 값이 떨어집니다.' : '돈의 자리가 밖에 있어 먼 곳·온라인·거래처를 직접 찾아다녀야 붙습니다.') +
      (gwanAt.length ? ' 직장은 ' + atTxt(gwanAt) + ' 자리라 그 자리의 사람과 절차가 나를 보호합니다.' : ' 직장의 별이 없어 조직에 오래 매달리면 병이 납니다. 내 이름을 건 판이 맞습니다.');
    var absent = absentGods(CF);
    var keyAbs = absent.filter(function (n) { return ['식신', '정관', '관성', '편재', '정재', '정인', '편인'].indexOf(n) >= 0; }).slice(0, 3);
    var step4 = absent.length
      ? '비어 있는 별은 ' + absent.join('·') + '입니다. ' + keyAbs.map(function (n) { return ABSENT_WORK[n] || ''; }).join(' ')
      : '열 개의 별이 모두 있습니다. 어느 하나도 결핍으로 몰지 않고, 강한 쪽을 판으로 씁니디.';
    var sal = (CF.sinsal || []).filter(function (x) { return x.at && x.at.length; }).slice(0, 2);
    var step5 = sal.length
      ? '타고난 별로는 ' + sal.map(function (x) { return x.name + '(' + x.at.map(function (k) { return k + '지'; }).join('·') + ')'; }).join(', ') + '이 있습니다. ' +
        sal.map(function (x) { return SAL_PLAIN[x.name] || ''; }).filter(Boolean).join('. ') +
        '. 이 재주를 어느 업종에 붙일지 하나만 정하면 나머지 능력은 그 판에서 값이 오릅니다.'
      : '두드러지는 신살이 없습니다. 오행과 육친만으로 판정해도 충분하고, 그 편이 오히려 흔들림이 적습니다.';
    var sec = [JOB_SEC[yong][0] + (yong === dEl ? '' : ' (약이 되는 기운)')];
    if (hee !== yong) sec.push(JOB_SEC[hee][0]);
    var gwanN = (gc['정관'] || 0) + (gc['편관'] || 0);
    if (gwanN >= 2) sec.push('자격·조직 직 — 공공·금융·법무·교육처럼 절차와 직책이 있는 자리');
    else if ((gc['정재'] || 0) >= (gc['편재'] || 0) && gc['정재']) sec.push('고정 수입 — 회계·자산관리·제조·공무');
    else if (gc['편재']) sec.push('성과 수입 — 영업·유통·사업·해외');
    else sec.push('기술 하나로 이름을 거는 프리랜서 자리');
    return { step1: step1, step2: step2, step3: step3, step4: step4, step5: step5, sec: sec.filter(Boolean).slice(0, 3), dEl: dEl, sEl: sEl, yong: yong, gi: gi, jk: jk };
  }
  function work5Page(ctx) {
    var CF = ctx.CF, J = jobSay(CF);
    var gc = (CF.D && CF.D.godCount) || {};
    var rows = [
      ['1단계 · 계절', (CF.D.month ? CF.D.month.bKo + '월 · ' + CF.D.season : '') + ' · ' + (J.jk.name || ''), J.step1],
      ['2단계 · 오행', '중심 ' + elName(J.dEl) + ' · 가장 두터운 ' + elName(J.sEl), J.step2],
      ['3단계 · 돈과 직장의 자리', '돈 ' + ((gc['정재'] || 0) + (gc['편재'] || 0)) + '개 · 직장 ' + ((gc['정관'] || 0) + (gc['편관'] || 0)) + '개', J.step3],
      ['4단계 · 비어 있는 별', absentGods(CF).join('·') || '없음', J.step4],
      ['5단계 · 타고난 별', (CF.sinsal || []).filter(function (x) { return x.at && x.at.length; }).map(function (x) { return x.name; }).join('·') || '없음', J.step5]
    ].map(function (r) {
      return '<tr><th>' + r[0] + '</th><td><span style="color:#8A7350;font-size:7.8pt;font-weight:800">' + r[1] + '</span><br />' + r[2] + '</td></tr>';
    }).join('');
    var inner = ch('직업 판정 5단계 — 무엇을 먹고 사는가', '직');
    inner += '<p class="bk-note" data-trim="note" style="margin:0 0 2mm">아래는 상담사가 쓰는 <b>직업 판정 공식표</b>입니다. 원국 값 그대로라 용어가 남아 있습니다 — 쉬운 풀이는 앞 장 「직업·재능」에 있습니다.</p>';
    inner += verdict('이 사주는 <b>' + J.sec[0] + '</b> 쪽에서 돈이 붙습니다. 한 우물을 정하고 나머지는 도구로 쓰십시오.');
    inner += '<p class="bk-p" style="font-size:9.3pt">직업은 팔자의 절반입니다. 순서를 바꾸면 답이 틀어지므로, 계절 → 오행 → 돈·직장의 자리 → 비어 있는 별 → 타고난 별 순서로 내렸습니다.</p>';
    inner += '<table class="bk-5t"><tbody>' + rows + '</tbody></table>';
    inner += '<div class="bk-verdict" style="margin-top:2mm"><div class="k">맞는 업종 세 가지</div><h4>' + J.sec.map(function (x, i) { return (i + 1) + ') ' + x; }).join(' &nbsp; ') + '</h4></div>';
    inner += '<div class="bk-mini"><div><h6>지금 할 일</h6><p>이 셋 중 하나를 골라 이름을 걸고, 나머지 둘은 보조 수입으로만 두십시오. 올해는 그 하나에 사람과 시간을 몰아넣는 해입니다.</p></div>' +
      '<div><h6>피해야 할 자리</h6><p>' + JOB_AVOID[J.dEl] + ' ' + (J.gi != null ? elName(J.gi) + ' 기운이 강한 달(여름·환절기)의 큰 계약은 하루 묵혀 결정하십시오.' : '') + '</p></div></div>';
    inner += '<p class="bk-note" style="margin-top:1mm">근거 — ' + autoEv(CF).slice(0, 3).map(function (e) { return e.k + ' ' + e.v; }).join(' · ') + '</p>';
    return section(head(ctx, ctx.docno, ctx.issued, '심층 분석 리포트') + inner);
  }

  function nojaPage(ctx) {
    var CF = ctx.CF, D = CF.D, gc = (D && D.godCount) || {};
    var absent = absentGods(CF);
    var cnt = (D && D.elCount) || [0, 0, 0, 0, 0];
    var tbl = GODS10.map(function (n) {
      var v = gc[n] || 0;
      return '<tr><th style="width:18mm">' + n + '</th><td style="width:13mm;text-align:center;font-weight:900;color:' + (v ? '#1F5B37' : '#A4302A') + '">' + (v ? v + '개' : '없음') + '</td><td>' + (v ? (G_PLAIN[n] || '') : (ABSENT_WORK[n] || '')) + '</td></tr>';
    }).join('');
    var inner = ch('없는 별(무자법)과 학업 · 전공', '무');
    inner += '<p class="bk-note" data-trim="note" style="margin:0 0 2mm">아래는 상담사가 쓰는 <b>공식 판정표</b>입니다. 용어는 원국 값 그대로이며, 쉬운 해설은 각 분야의 실전 이야기 장에 있습니다.</p>';
    inner += verdict(absent.length ? '이 사주에서 비어 있는 별은 <b>' + absent.join('·') + '</b>입니다. 없음은 나쁨이 아니라 <b>일의 형태</b>를 정합니다.'
      : '열 개의 별이 모두 있습니다. 결핍으로 몰 것이 없어 강한 쪽을 판으로 쓰면 됩니다.');
    inner += '<table class="bk-5t bk-tight" style="margin-top:1mm"><tbody>' + tbl + '</tbody></table>';
    /* 학업 */
    var ins = gc['정인'] || 0, ins2 = gc['편인'] || 0, gwan = (gc['정관'] || 0) + (gc['편관'] || 0);
    var sik = (gc['식신'] || 0) + (gc['상관'] || 0);
    var mun = (CF.sinsal || []).some(function (x) { return x.name === '문창' && x.at && x.at.length; });
    var y0 = ctx.r.solar.y;
    var piv = [18, 19].map(function (a) {
      var yy = y0 + a - 1, c = computeSaju({ y: yy, m: 6, d: 15, h: 12, mi: 0, hourUnknown: true, lateZi: false });
      return { age: a, y: yy, god: tenGod(D.dS, c.yS), ko: STEM_KO[c.yS] + BRANCH_KO[c.yB] };
    });
    var nowY = (new Date()).getFullYear();
    var past = piv[0].y < nowY;
    var major = [];
    if ((gc['정재'] || 0) >= (gc['편재'] || 0) && gc['정재']) major.push('고정성 — 회계·사무·제조·공무·의료·교육');
    if ((gc['편재'] || 0) > (gc['정재'] || 0)) major.push('변화성 — 영업·유통·사업·해외·무역');
    if (gwan >= 2) major.push('조직·자격 — 법무·행정·금융·공공·전문직');
    else if (gwan === 0) major.push('조직 밖 — 기술·프리랜서·내 사업');
    if (sik >= 2) major.push('재주·표현 — 제작·콘텐츠·영업·디자인');
    if (ins + ins2 >= 2) major.push('배움·문서 — 연구·교육·자문·강의');
    else if (ins + ins2 === 0) major.push('손으로 익히는 쪽 — 기술·자격·현장');
    inner += '<div class="bk-ch" style="font-size:11pt;margin-top:2mm"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">學</span>학업 — 어디까지 되는가</div>';
    inner += '<p class="bk-p" style="font-size:9.3pt">글공부는 <b>그릇</b>과 <b>운</b> 두 가지로 봅니다. 그릇은 격(사주의 틀)이고, 운은 청소년기의 배움·문서 기운입니다. 이 사주는 배움의 별(인성)이 ' + (ins + ins2) + '개입니다. ' +
      (mun ? '문서 재주(문창)까지 있어 시험 처리에 강합니다.' : (ins + ins2 === 0 ? '책만 파는 방식보다 기한을 정해 끝내는 방식이 맞습니다.' : '한 갈래로 몰아야 빠릅니다.')) + '</p>';
    inner += '<p class="bk-p" style="font-size:9.3pt">진로가 갈리는 두 해는 <b>' + piv[0].age + '~' + piv[1].age + '세(' + piv[0].y + '~' + piv[1].y + '년)</b>입니다. 그때 ' + piv[0].y + '년은 ' + piv[0].god + ', ' + piv[1].y + '년은 ' + piv[1].god + '이 들어왔습니다. ' +
      (piv.some(function (p) { return p.god === '정관' || p.god === '편관'; }) ? '관성이 들어온 해에는 명예·자격을 쫓느라 공부가 한 번 흔들렸고, ' : '') +
      (piv.some(function (p) { return p.god === '정인' || p.god === '편인'; }) ? '인성이 들어온 해에 집중이 붙었습니다. ' : '그 두 해의 선택이 지금의 이름을 만들었습니다. ') +
      (past ? '이미 지나온 해이니, 그때 고른 갈래가 지금 하는 일과 맞는지로 확인하십시오.' : '앞으로 오는 해라 지금 준비가 그 두 해의 결과를 가릅니다.');


    var ex = [];
    for (var ek = 0; ek < 5; ek++) {
      var ey = nowY + ek, ec = computeSaju({ y: ey, m: 6, d: 15, h: 12, mi: 0, hourUnknown: true, lateZi: false });
      var egs = tenGod(D.dS, ec.yS), egb = tenGod(D.dS, BRANCH_MAIN[ec.yB]);
      if (['정인','편인','정관','편관'].indexOf(egs) >= 0 || ['정인','편인','정관','편관'].indexOf(egb) >= 0) ex.push(ey + '년(' + egs + '·' + egb + ')');
    }
    if (major.length) {
      inner += '<p class="bk-p" style="font-size:9.3pt;margin-top:1.6mm"><b>전공·업종의 방향</b> — ' +
        major.slice(0, 3).map(function (x, i) { return (i + 1) + ') ' + x; }).join(' / ') + '. 이 방향들이 겹치는 자리에서 고르면 됩니다.</p>';
    }
    inner += '<p class="bk-p" data-trim="note" style="font-size:9.3pt;margin-top:2mm"><b>시험·자격 시기</b> — ' +
      (ex.length ? ex.slice(0, 3).join(' · ') + '이 가장 좋은 창입니다. 준비는 6개월 전부터, 접수는 서두르고 시험은 늦게 보십시오.'
        : '가까운 5년 안에는 배움·직책의 기운이 겹치는 해가 없습니다. 해를 기다리지 말고 기한을 정해 한 번에 끝내되, 형태가 남는 자격(면허·수료·등록)을 고르십시오.') + '</p>';
    return section(head(ctx, ctx.docno, ctx.issued, '심층 분석 리포트') + inner);
  }

  function movePage(ctx) {
    var CF = ctx.CF, D = CF.D;
    var age = (new Date()).getFullYear() - ctx.r.solar.y + 1;
    var dn = (CF.daeun || []).filter(function (d) { return d.fromAge <= age && d.toAge >= age; })[0];
    var grp = dn ? (G()[dn.sGod] === '식상' ? '확장' : G()[dn.sGod] === '재성' ? '축소' : (G()[dn.sGod] === '인성' ? '문서' : '정리')) : '정리';
    var typeTxt = grp === '확장' ? '활동 환경이 커지는 이사 — 더 넓은 집·큰 상권·사업장 확장'
      : grp === '축소' ? '환경이 줄어드는 이사 — 팔고 작은 곳으로, 버티면 더 새어 나갑니다'
        : grp === '문서' ? '문서 때문에 나오는 이동 — 매매·등기·권리 취득'
          : '정리하는 이동 — 살던 곳을 정돈하고 다음 자리를 준비하는 때';
    var yB = D.pillars.filter(function (p) { return p.key === '년'; })[0];
    var hB = D.pillars.filter(function (p) { return p.key === '시'; })[0];
    var y0 = (new Date()).getFullYear();
    var hits = [];
    for (var k = 0; k < 6; k++) {
      var yy = y0 + k, c = computeSaju({ y: yy, m: 6, d: 15, h: 12, mi: 0, hourUnknown: true, lateZi: false });
      var clashY = yB && yB.branch != null && ((c.yB - yB.branch + 12) % 12 === 6);
      var clashH = hB && hB.branch != null && ((c.yB - hB.branch + 12) % 12 === 6);
      if (clashY || clashH) hits.push({ y: yy, who: clashY && clashH ? '집안·문서 자리 함께' : clashY ? '집안(뿌리) 자리' : '문서·말년 자리', ko: STEM_KO[c.yS] + BRANCH_KO[c.yB] });
    }
    var dchg = (CF.daeun || []).filter(function (d) { return d.fromYear >= y0 && d.fromYear <= y0 + 12; })[0];
    var inner = ch('이사 · 주거 · 개운 — 어디로, 언제, 무엇을 바꾸는가', '집');
    inner += verdict('지금 10년은 <b>' + typeTxt + '</b>입니다.' + (hits.length ? ' 실제로 움직이는 해는 <b>' + hits.sort(function(a,b){return a.y-b.y;})[0].y + '년</b>입니다.' : ' 가까운 6년 안에 이사를 여는 자극이 없어 지금은 자리를 지키는 편이 낫습니다.'));
    inner += '<p class="bk-p" style="font-size:9.3pt">이사는 세 가지로 갈립니다 — 활동 환경이 커지는 <b>확장</b>, 환경이 줄어드는 <b>축소</b>, 매매·등기로 나오는 <b>문서</b> 이사입니다. 집안(년지)과 문서(시지) 자리가 자극을 받는 해에 실제로 움직이고, 원국에 부딪히는 자리가 남아 있으면 그해에는 못 떠나고 다음 자극에 결자해지로 이뤄집니다.</p>';
    var evs = [];
    if (dchg) evs.push({ y: dchg.fromYear, a: '10년 흐름 교체(' + dchg.fromAge + '세)', b: '주거 환경이 바뀌는 해. 3년 전부터 다음 지역·환경을 익혀 두면 훨씬 편합니다.' });
    hits.slice(0, 3).forEach(function (h) {
      evs.push({ y: h.y, a: h.ko + ' · ' + h.who + ' 자극', b: '이사·매매·등기·주소가 실제로 움직이는 해. 가계약 전에 등기부와 잔금 일정을 먼저 확인하십시오.' });
    });
    evs.sort(function (x, y) { return x.y - y.y; });
    var rows = evs.map(function (e) { return '<tr><th>' + e.y + '년</th><td>' + e.a + '</td><td>' + e.b + '</td></tr>'; });
    inner += '<table class="bk-when"><tbody>' + (rows.join('') || '<tr><td colspan="3">가까운 6년 안에 이사를 여는 자극이 없습니다. 지금 자리를 정리하는 데 쓰십시오.</td></tr>') + '</tbody></table>';
    /* 방향 */
    var yb = (yB && yB.branch != null) ? yB.branch : D.pillars[0].branch;
    var band = (yb % 12) % 4; /* 0=신자진(북) 1=사유축(서) 2=인오술(남) 3=해묘미(동) */
    var dirs = [['북쪽', '동쪽'], ['서쪽', '북쪽'], ['남쪽', '서쪽'], ['동쪽', '남쪽']];
    var faceDir = { 0: '북(원숭이·쥐·용)', 1: '서(뱀·닭·소)', 2: '남(범·말·개)', 3: '동(돼지·토끼·양)' }[band];
    var outDir = dirs[band];
    inner += '<div class="bk-mini"><div><h6>집을 고를 때 — 방향</h6><p>이 사주는 <b>' + faceDir + '</b>이 정면으로 열린 집에서 고달픕니다. 아파트라 고를 수 없으면 그 방향이 막힌 집이 무난합니다. 물(배수)은 <b>' + outDir[1] + '</b>으로 빠져야 돈이 지켜집니다.</p></div>' +
      '<div><h6>개운 — 매일 반복되는 환경</h6><p>약이 되는 기운은 <b>' + elName(CF.Y.yong) + '</b>입니다. ' + (EL_COLOR_DEF[CF.Y.yong] || '') + ' 계열 색, ' + (EL_DIR_DEF[CF.Y.yong] || '') + ' 자리, 잠은 머리를 ' + ((CF.JK && CF.JK.need === 1) ? '남쪽(불)' : (CF.JK && CF.JK.need === 4) ? '북쪽(물)' : '해가 드는 쪽') + '으로 두십시오.</p></div></div>';
    var tips = [];
    if (absentGods(CF).indexOf('정인') >= 0) tips.push('문서·재물 관리가 약한 구조입니다. 세무·계약은 전문가에게 맡기고 명의·통장을 나누십시오.');
    if (absentGods(CF).indexOf('편인') >= 0) tips.push('나를 검증해 주는 사람 한 명을 곁에 두십시오. 혼자 결정하면 한 번은 크게 새어 나갑니다.');
    if ((CF.rels || []).some(function (r) { return r.type === '형' || r.type === '원진'; })) tips.push('가까운 사이의 서운함이 반복되는 자리가 있습니다. 말을 줄이고 문서로 남기십시오.');
    tips.push('돈이 갑자기 막히면 변기·배관·누수부터 점검하십시오. 물길이 막히면 돈도 같이 막힙니다.');
    inner += '<div class="bk-two" style="margin-top:2mm"><div class="bk-box"><h6>개운 처방 — 오늘부터</h6><ul>' + tips.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>' +
      '<div class="bk-box avoid"><h6>피할 것</h6><ul><li>충년·교운기의 무리한 확장과 보증</li><li>방향이 정면으로 열린 집의 큰 계약</li><li>공기 입구 위에 선풍기를 두는 구조(들어오자마자 나가면 장사가 오래 못 갑니다)</li></ul></div></div>';
    inner += '<div class="bk-box" style="margin-top:2mm"><h6>이사·매매 전에 확인할 순서</h6><ul>' +
      '<li>등기부·건축물대장의 권리관계(근저당·가압류·위반건축물)를 먼저 뽑습니다.</li>' +
      '<li>잔금 일정과 취득세·양도세를 함께 계산합니다. 돈의 별이 약한 달에는 계약을 서두르지 않습니다.</li>' +
      '<li>전입·주소 변경에 걸린 서류(사업자등록·보험·학교·자동이체)를 한 장에 적어 두고 순서대로 옮깁니다.</li>' +
      '<li>이사 후 3개월은 현금을 넉넉히 남겨 둡니다. 집이 바뀌는 해는 예상 밖 지출이 반드시 붙습니다.</li></ul></div>';
    return section(head(ctx, ctx.docno, ctx.issued, '심층 분석 리포트') + inner);
  }

  function workExtra(ctx) {
    var CF = ctx.CF, g = (CF.D && CF.D.godGroup) || {};
    var strong = Object.keys(g).sort(function (a, b) { return g[b] - g[a]; })[0];
    var STYLE = {
      식상: '만들어서 보여 주는 일에서 실력이 드러납니다. 설명보다 결과물이 먼저입니다.',
      재성: '돈이 걸린 자리에서 손해를 덜 봅니다. 회계·정산·거래가 무기가 됩니다.',
      관성: '맡겨진 자리를 끝까지 해냅니다. 문서와 절차가 나를 보호합니다.',
      인성: '배운 것을 남에게 설명하는 힘이 있습니다. 가르치고 자문하는 자리가 맞습니다.',
      비겁: '내 힘으로 서는 힘이 셉니다. 남 밑에 오래 있으면 병이 납니다.'
    }[strong] || '';
    var Y = (new Date()).getFullYear(), moves = [];
    for (var k = 0; k < 4; k++) {
      var c = computeSaju({ y: Y + k, m: 6, d: 15, h: 12, mi: 0, hourUnknown: true, lateZi: false });
      var gs = tenGod(CF.D.dS, c.yS), gb = tenGod(CF.D.dS, BRANCH_MAIN[c.yB]);
      if (['정관', '편관'].indexOf(gs) >= 0 || ['정관', '편관'].indexOf(gb) >= 0) moves.push((Y + k) + '년(' + gs + '·' + gb + ')');
    }
    var boxes = '<div class="bk-mini" style="margin-top:2mm"><div><h6>일에서 먹히는 방식</h6><p>' + STYLE +
      ' 이 강점을 쓰려면 판을 직접 고르거나, 고른 판에서 결재권을 가져야 합니다.</p></div>' +
      '<div><h6>이직·전환을 재는 법</h6><p>' +
      (moves.length ? '가까운 4년 중 <b>' + moves.slice(0, 2).join(', ') + '</b>에 직책·계약이 실제로 움직입니다. 옮길 곳은 그 전 해에 미리 정해 두십시오.' : '가까운 4년 안에 직책이 크게 움직이는 해는 없습니다. 옮기기보다 지금 자리에서 실적을 쌓는 편이 낫습니다.') +
      ((g['비겁'] || 0) >= 2 ? ' 동업은 지분·정산을 처음부터 문서로 못 박지 않으면 같이 잃습니다.' : '') + '</p></div></div>';
    return boxes;
  }

  function leakMonths(CF) {
    var Y = (new Date()).getFullYear(), out = [];
    for (var m = 1; m <= 12; m++) {
      var c = computeSaju({ y: Y, m: m, d: 15, h: 12, mi: 0, hourUnknown: true, lateZi: false });
      var gs = tenGod(CF.D.dS, c.mS);
      var grp = (G()[gs] || '');
      if (grp === '비겁' || grp === '식상') out.push({ m: m, god: gs });
    }
    return out;
  }
  function moneyExtra(ctx) {
    var CF = ctx.CF, g = (CF.D && CF.D.godGroup) || {};
    var lm = leakMonths(CF);
    var leaks = lm.length ? lm.slice(0, 4).map(function (x) { return x.m + '월(' + x.god + ')'; }).join(' · ') : '올해는 두드러지는 달이 없습니다';
    return '<div class="bk-mini" style="margin-top:2mm"><div><h6>돈을 지키는 3단계</h6><p>1) 버는 통장과 쓰는 통장을 나눕니다. 2) 들어오는 날 자동이체로 먼저 떼어 둡니다. 3) 사람과 돈이 걸린 일은 종이(계약·정산서)에 남깁니다.</p></div>' +
      '<div><h6>올해 돈이 새기 쉬운 달</h6><p>' + leaks + '입니다. 이 달에는 큰 지출·보증·동업 제안을 하루 묵혀 결정하십시오. ' +
      ((g['비겁'] || 0) >= 2 ? '특히 사람을 통해 나가는 돈(대여·보증·지인 사업)을 끊는 것이 가장 큰 절약입니다.' : '들어오는 돈은 새 통장에 바로 옮기면 그대로 남습니다.') + '</p></div></div>';
  }

  /* ══════════════════════════════════════════════════════════════════
     v2.1 (2026-12-12) — 한 장 두 단
       ① 상단 「공식 판정 · 상담사 감별 근거」 = 통변 공식·원국 팩트
       ② 하단 「내 삶의 실전 이야기」 = 전문용어 없이 과거·현재·미래
     모든 문장은 이 원국의 실제 계산값(CF)으로만 만듭니다.
     ══════════════════════════════════════════════════════════════════ */
  var EL_PLAIN = ['나무', '불', '흙', '쇠', '물'];
  var GRP_WORD = { 비겁: '나와 비슷한 사람·경쟁', 식상: '내 재주·표현', 재성: '돈·거래', 관성: '직책·책임', 인성: '배움·보호' };
  var GOD_WORD = {
    비견: '동료·경쟁', 겁재: '치고 들어오는 사람', 식신: '만들어 내는 재주', 상관: '드러내는 말·재주',
    편재: '크게 도는 돈', 정재: '고정된 돈', 편관: '압박과 책임', 정관: '직책과 규율', 편인: '남다른 배움', 정인: '든든한 배움·문서'
  };
  var EL_JOB = ['교육·기획·출판·유통', '요식·미용·방송·광고·전자', '부동산·중개·창고·물류', '금융·회계·법무·감정평가', '무역·여행·데이터·IT'];
  var BR_IMG = ['강가·밤길·물소리', '논·습지·창고', '숲·큰 나무·언덕', '풀밭·공원·울타리', '둑·습지·창고', '언덕·번화가',
    '대로·번화가·햇볕', '마른 밭·언덕', '큰길·기계·금속', '정원·수확·금속', '고지대·마른 언덕', '바다·큰 물·물가'];
  var POS_PLAIN = { '년간': '집안·초년 자리', '년지': '집안·초년 자리', '월간': '직장·사회 자리', '월지': '직장·사회 자리', '일간': '내 자리', '일지': '내 자리(배우자)', '시간': '말년·자녀 자리', '시지': '말년·자녀 자리' };
  function posTxt(arr) { return (arr || []).map(function (x) { return POS_PLAIN[x] || x; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join('·'); }
  function godFlavor(g) {
    return (['비견', '겁재'].indexOf(g) >= 0) ? '사람과 내 몫을 다시 계산하는 해'
      : (['식신', '상관'].indexOf(g) >= 0) ? '내 재주를 밖으로 꺼내 보이는 해'
        : (['정재', '편재'].indexOf(g) >= 0) ? '돈이 실제로 오가는 해'
          : (['정관', '편관'].indexOf(g) >= 0) ? '직책과 책임이 무거워지는 해'
            : (['정인', '편인'].indexOf(g) >= 0) ? '배우고 문서를 만드는 해' : '판이 조용히 움직이는 해';
  }
  function godPlain(g) {
    return (['비견', '겁재'].indexOf(g) >= 0) ? '주관'
      : (['식신', '상관'].indexOf(g) >= 0) ? '재주'
        : (['정재', '편재'].indexOf(g) >= 0) ? '현실 감각'
          : (['정관', '편관'].indexOf(g) >= 0) ? '책임'
            : '배움';
  }
  var EL_ORGAN = ['간·담·눈·힘줄', '심장·혈압·수면', '위장·소화·근육', '폐·기관지·피부', '신장·방광·허리·뼈'];

  function pOf(CF, k) { return pillarOf(CF, k); }
  function pKoOf(p) { return (p && p.branch != null) ? (STEM_KO[p.stem] + BRANCH_KO[p.branch]) : '—'; }
  function pHanOf(p) { return (p && p.branch != null) ? (STEM_H[p.stem] + BRANCH_H[p.branch]) : '—'; }
  function pGodOf(p) { return (p && p.branch != null) ? (p.sGod + '·' + p.bGod) : '시간 미상'; }
  function starCount(CF, names) {
    var gc = (CF.D && CF.D.godCount) || {}, n = 0;
    names.forEach(function (x) { n += (gc[x] || 0); });
    return n;
  }
  function starAll(CF, names) {
    var n = starCount(CF, names);
    (CF.D.pillars || []).forEach(function (p) {
      (p.hidden || []).forEach(function (h) { if (names.indexOf(h.god) >= 0 && !h.exposed) n++; });
    });
    return n;
  }
  function relOf(CF, key) { return (CF.rels || []).filter(function (r) { return r.a === key || r.b === key; }); }
  function relKinds(CF, key) {
    var out = [];
    relOf(CF, key).forEach(function (r) { if (out.indexOf(r.type) < 0) out.push(r.type); });
    return out;
  }
  function isGong(CF, key) { return ((CF.gongmang || {}).at || []).indexOf(key) >= 0; }
  function salAt(CF, name, key) {
    return (CF.sinsal || []).some(function (x) { return x.name === name && x.at && x.at.indexOf(key) >= 0; });
  }
  function grpName(CF, k) { return GRP_WORD[k] || k; }
  function strongest(CF) { var g = grpW(CF); return Object.keys(g).sort(function (a, b) { return (g[b] || 0) - (g[a] || 0); })[0]; }
  function weakest(CF) {
    var g = grpW(CF);
    return ['비겁', '식상', '재성', '관성', '인성'].sort(function (a, b) { return (g[a] || 0) - (g[b] || 0); })[0];
  }
  function seunN(CF, n) { return (CF.seun || []).filter(function (s) { return s.year >= CF.nowYear && s.year <= CF.nowYear + (n || 6); }); }

  /* ── 상단 : 상담사 감별 근거 카드 ─────────────────────────── */
  function ruleCard(rules, chips) {
    if (!rules || !rules.length) return '';
    var rs = rules.filter(Boolean).slice(0, 3);
    var cs = (chips || []).filter(Boolean).slice(0, 4);
    return '<div class="bk-rules"><div class="rh"><i>전문가</i>전문가 감별 · 통변 규칙</div><ul>' +
      rs.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>' +
      (cs.length ? '<div class="chips">' + cs.map(function (c) { return '<span class="chip">' + c + '</span>'; }).join('') + '</div>' : '') +
      '</div>';
  }
  function keyCard(text, label) {
    if (!text) return '';
    return '<div class="bk-key"><div class="k">★ ' + (label || '이 장에서 못을 박을 한 줄') + '</div><p>' + text + '</p></div>';
  }
  function storyHead() { return '<div class="bk-sh">내 삶의 실전 이야기 — 원인부터 앞으로의 선택까지</div>'; }

  /* ── 두 단 페이지 조립 ───────────────────────────────────── */
  function page2(ctx, o) {
    var inner = ch(o.title, o.no);
    inner += ruleCard(o.rules, o.chips);
    inner += '<div class="bk-client"><div class="ch"><b>의뢰인을 위한 쉬운 해설</b><span>여기서부터는 어려운 용어 없이 읽으시면 됩니다</span></div>';
    if (o.verdict) inner += '<div class="bk-lead">' + o.verdict + '</div>';
    if (o.top) inner += o.top;   /* 결론 바로 아래 — 가장 잘하는 것 TOP 3 같은 핵심 블록 */
    inner += '<div class="bk-storyblock">' + (o.story || []).filter(Boolean).map(function (x) {
      return '<p class="bk-p" data-trim="story">' + x + '</p>';
    }).join('') + '</div></div>';
    if (o.key) inner += keyCard(o.key, o.keyLabel);
    if (o.after) inner += o.after;
    if (o.whenHtml) inner += '<div data-trim="when">' + o.whenHtml + '</div>';
    if (o.extra) inner += '<div data-trim="extra">' + o.extra + '</div>';
    var keep = (o.keep || []).filter(Boolean).slice(0, 3);
    var avoid = (o.avoid || []).filter(Boolean).slice(0, 3);
    if (keep.length || avoid.length) {
      inner += '<div class="bk-two" data-trim="boxes"><div class="bk-box"><h6>지킬 것</h6><ul>' +
        keep.map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul></div>' +
        '<div class="bk-box avoid"><h6>피할 것</h6><ul>' +
        avoid.map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul></div></div>';
    }
    return section(head(ctx, ctx.docno, ctx.issued, '심층 분석 리포트') + inner);
  }

  /* ── 공통 문장 재료 ─────────────────────────────────────── */
  function roleLine(role) {
    return role === '용신' ? '모자란 기운이 정확히 채워지는 때라 <b>미뤄 둔 일을 시작하면 남는 구간</b>입니다.'
      : role === '희신' ? '큰 변화 없이 완만하게 좋아지는 구간입니다. 조용히 실력을 쌓으면 값이 오릅니다.'
        : role === '기신' ? '부담이 커지는 구간입니다. <b>확장보다 현금·건강·신용을 지키는 쪽</b>이 맞습니다.'
          : role === '구신' ? '중간에 끼어 일을 막는 기운입니다. 결정을 서두르지 말고 조건을 다듬는 때입니다.'
            : '특별히 부딪히지 않는 구간입니다. 하던 일을 깊게 파면 값이 오릅니다.';
  }
  function strengthLine(CF) {
    var p = Math.round(CF.strengthPct || 0);
    return p >= 58 ? '혼자 밀어붙이는 힘이 강해, 한번 정하면 끝까지 갑니다. 다만 그 힘이 사람을 밀어내지 않게 말의 각도만 낮추면 결과가 두 배로 남습니다.'
      : p >= 46 ? '혼자 밀기보다 사람과 제도에 붙일 때 결과가 커집니다. 결정 전에 한 사람에게 먼저 묻는 습관이 실제 성과를 바꿉니다.'
        : '혼자 오래 버티는 구조가 아닙니다. 내 편을 먼저 만들고 그 위에서 실력을 쓰면 판이 커집니다.';
  }
  function seasonLine(CF) {
    var jk = (CF.JK && CF.JK.name) || '';
    if (/한/.test(jk)) return '몸이 차고 기운이 안쪽으로 도는 사주입니다. 시작은 느리지만 한 번 익히면 오래 갑니다.';
    if (/조|열/.test(jk)) return '몸에 열이 많고 빨리 달렸다 빨리 지치는 사주입니다. 시작은 빠르지만 마무리에서 힘이 빠집니다.';
    if (/조습|습/.test(jk)) return '물기가 많아 무겁게 시작하는 사주입니다. 흐름을 만들어 두면 무너지지 않습니다.';
    return '계절이 고르게 맞아 속도와 지속이 함께 있는 사주입니다.';
  }

  /* ── ① 나는 어떤 사람인가 ─────────────────────────────── */
  function secTalent(ctx) {
    var CF = ctx.CF, D = CF.D, g = grpW(CF), pct = Math.round(CF.strengthPct || 0);
    var top = topGroups(CF, 2), low = ['비겁', '식상', '재성', '관성', '인성'].filter(function (k) { return (g[k] || 0) < 0.5; });
    var S = CF.S || {};
    var rules = [
      '【일간·조후】 <b>' + D.dKo + '(' + EL_HAN[D.dEl] + ') 일간</b> · 월지 <b>' + (D.month ? D.month.bKo : '—') + '월(' + (D.season || '') + ')</b> → ' + ((CF.JK && CF.JK.name) || '') + ' 조후 [' + ((CF.JK && CF.JK.temp) || '') + ']',
      '【격·강약】 <b>' + ((CF.G && CF.G.name) || '—') + '</b>(' + ((CF.G && CF.G.by) || '') + ') · 받쳐 주는 힘 <b>' + pct + '%(' + (S.level || '') + ')</b> · ' +
        '득령 ' + (S.deukryeong ? 'O' : 'X') + ' · 득지 ' + (S.deukji ? 'O' : 'X') + ' · 득세 ' + (S.deukse ? 'O' : 'X'),
      '【십신 분포】 ' + ['비겁', '식상', '재성', '관성', '인성'].map(function (k) { return k + ' ' + (g[k] || 0).toFixed(1); }).join(' · ') +
        (low.length ? ' → <b>' + low.join('·') + ' 비어 있음</b>' : '')
    ];
    var chips = [
      '일간 ' + D.dKo + '(' + EL_HAN[D.dEl] + ')',
      '격 ' + ((CF.G && CF.G.name) || '—'),
      '강약 ' + pct + '%',
      ((CF.JK && CF.JK.name) || '') + ' 조후',
      '용신 ' + EL_NAME[(CF.Y && CF.Y.yong)],
      '기신 ' + EL_NAME[(CF.Y && CF.Y.gi)]
    ];
    var t0 = top[0] ? grpName(CF, top[0]) : '나';
    var verdict = '당신은 <b>' + EL_PLAIN[D.dEl] + '</b>의 기질에 <b>' + t0 + '</b>의 힘이 가장 두텁게 앉은 사람입니다. ' +
      (pct >= 58 ? '밀어붙이는 힘이 세서 <b>한번 정한 것은 반드시 해냅니다.</b>' : pct >= 46 ? '사람과 제도에 붙일 때 <b>같은 노력이 두 배로 남습니다.</b>' : '<b>내 편을 만드는 것이 실력보다 먼저</b>입니다.');
    var story = [
      '태어난 날의 기운은 <b>' + EL_PLAIN[D.dEl] + '</b>입니다. ' +
        (D.dEl === 0 ? '나무는 없던 것을 처음 만들어 내는 힘입니다. 남이 만든 판에 얹혀 있으면 답답해하고, 내가 시작한 일에는 끝까지 매달립니다.'
          : D.dEl === 1 ? '불은 안에 있는 것을 밖으로 드러내고 퍼뜨리는 힘입니다. 혼자 있을 때보다 사람들 앞에 섰을 때 능력이 커집니다.'
            : D.dEl === 2 ? '흙은 서로 다른 것 사이에 서서 묶고 버티는 힘입니다. 겉으로는 느긋해 보여도 결정적인 순간에 판을 지킵니다.'
              : D.dEl === 3 ? '쇠는 끊고 맺고 정확하게 마무리하는 힘입니다. 어설픈 것을 못 견뎌 하고, 한번 결론을 내면 뒤돌아보지 않습니다.'
                : '물은 모으고 흘려보내며 낮은 곳을 채우는 힘입니다. 눈치가 빠르고, 사람과 돈이 오가는 길목을 먼저 알아봅니다.') +
        ' 태어난 달은 <b>' + (D.month ? D.month.bKo : '—') + '월</b>, ' + (D.season || '') + '입니다. ' + seasonLine(CF),
      '여덟 글자에서 가장 두터운 힘은 <b>' + top.map(function (k) { return grpName(CF, k) + ' ' + (g[k] || 0).toFixed(1); }).join(', ') + '</b>입니다. ' +
        '그래서 당신은 ' + (top[0] === '관성' ? '맡은 자리를 끝까지 해내는 책임으로 평가받고, 그 책임이 쌓여 직함이 됩니다.'
          : top[0] === '재성' ? '돈이 오가는 자리에서 손해를 덜 보고, 계산이 빠르다는 말을 듣습니다.'
            : top[0] === '식상' ? '설명보다 결과물로 먼저 보여 주는 사람입니다. 만들어 내는 재주가 곧 이름이 됩니다.'
              : top[0] === '인성' ? '배운 것을 남에게 풀어 설명하는 힘이 있습니다. 문서와 자격이 사람을 키워 줍니다.'
                : '내 힘으로 서려는 마음이 강합니다. 남 밑에 오래 있으면 병이 나고, 내 이름을 걸면 살아납니다.') + ' ' +
        strengthLine(CF),
      '이 기질이 실제로 드러난 자리는 ' + (function () {
        var w = whereGod(CF, top[0] || '비겁');
        return w.length ? posTxt(w) : '속에만 감춰진 자리';
      })() + '입니다. ' + (function () {
        var w = whereGod(CF, top[0] || '비겁');
        var first = ['년', '월', '일', '시'].filter(function (k) { return w.some(function (x) { return x.indexOf(k) === 0; }); })[0];
        return first === '년' ? '집안과 초년의 환경이 이 기질을 만들었습니다. 어릴 때 집에서 배운 태도가 지금도 그대로 남아 있습니다.'
          : first === '월' ? '직장과 사회에서 이 기질이 먼저 쓰입니다. 조직 안에서 이름을 얻는 방식이 몸에 붙어 있습니다.'
            : first === '일' ? '내 이름을 건 일과 가까운 사람에게 이 기질이 먼저 나옵니다. 가족에게는 더 무뚝뚝하게 보일 수 있습니다.'
              : '후배·자식·투자처럼 뒤쪽 자리에서 이 기질이 쓰입니다. 나이가 들수록 강해집니다.';
      })(),
      '일하는 현장도 사주가 정합니다. 월지가 <b>' + (D.month ? D.month.bKo + '월' : '—') + '</b>이라 ' + BR_IMG[(D.month && typeof D.month.b === 'number') ? D.month.b : 0] + ' 같은 환경에서 능률이 오릅니다. ' +
        '사무실에만 갇히면 답답해지고, <b>몸을 움직이거나 사람이 오가는 현장이 섞인 자리</b>에서 실력이 드러납니다.',
      (low.length ? '반대로 <b>' + low.map(function (k) { return grpName(CF, k); }).join('·') + '</b>은 얇습니다. 그 자리에서 오는 기회는 저절로 오지 않으니 <b>스스로 만들어 잡으셔야 합니다.</b> '
        : '다섯 가지 힘이 모두 있어 어느 하나가 결핍으로 몰리지 않습니다. 대신 강한 쪽으로 삶이 기울기 쉬우니 균형을 의식하셔야 합니다.') +
        ' 지금은 <b>' + (nowDaeun(CF) ? nowDaeun(CF).fromAge + '~' + nowDaeun(CF).toAge + '세 ' + nowDaeun(CF).ko : '첫 10년 흐름 전') + '</b> 구간이라, ' +
        '이 기질을 <b>돈이 되는 형태로 한 번 정리해야 하는 때</b>입니다.'
    ];
    var key = pct >= 55
      ? '당신의 힘은 사람을 이기는 데가 아니라 <b>한번 맡은 일을 끝까지 해내는 데</b> 있습니다. 이 무기를 내려놓는 순간 경쟁은 시작되지도 않습니다.'
      : '혼자 결정하고 혼자 책임지는 방식은 <b>당신에게 가장 비싼 선택</b>입니다. 사람 하나를 내 편으로 만드는 데 시간을 쓰십시오. 그 한 사람이 10년을 바꿉니다.';
    /* ★ 가장 잘하는 것 TOP 3 — 판별 엔진(assets/saju_top3_strength.js)의 결과를 결론 바로 아래에 놓는다 */
    var top3 = '';
    try { if (global.SAJU_TOP3) top3 = global.SAJU_TOP3.bookHTML(CF); } catch (e) { top3 = ''; }
    if (top3 && story.length > 3) story = story.slice(0, 3);   /* 한 쪽을 넘지 않게 뒤 문단을 덜어 낸다 */
    return page2(ctx, {
      title: '나는 어떤 사람인가 — 기질과 무기', no: 1, rules: rules, chips: chips, verdict: verdict, story: story, key: key, top: top3,
      keep: ['결정 전에 한 사람에게 먼저 묻기', '내 이름이 걸린 일 하나만 정하기', '감정이 올라올 때 하루 묵혀 말하기'],
      avoid: ['혼자 다 짊어지고 설명 없이 밀어붙이기', '기분으로 사람을 자르는 결정', '남과 비교해 내 속도 버리기']
    });
  }

  /* ── ② 약이 되는 기운 ───────────────────────────────────── */
  function secElement(ctx) {
    var CF = ctx.CF, cnt = elCnt(CF), y = (CF.Y && CF.Y.yong != null) ? CF.Y.yong : 0, gi = (CF.Y && CF.Y.gi != null) ? CF.Y.gi : 0;
    var lack = [], over = [];
    cnt.forEach(function (v, i) { if (!v) lack.push(EL_PLAIN[i]); if (v >= 3) over.push(EL_PLAIN[i]); });
    var rules = [
      '【오행 계량】 목 ' + cnt[0] + ' · 화 ' + cnt[1] + ' · 토 ' + cnt[2] + ' · 금 ' + cnt[3] + ' · 수 ' + cnt[4] +
        (over.length ? ' → <b>' + over.join('·') + ' 과다</b>' : '') + (lack.length ? ' · <b>' + lack.join('·') + ' 결핍</b>' : ''),
      '【용신·기신】 용신 <b>' + EL_NAME[y] + '(' + EL_HAN[y] + ')</b> · 희신 ' + EL_NAME[(CF.Y && CF.Y.hee != null) ? CF.Y.hee : y] + ' · 기신 <b>' + EL_NAME[gi] + '</b> — ' + ((CF.Y && CF.Y.kind) || ''),
      '【조후 처방】 ' + ((CF.JK && CF.JK.name) || '') + ' · ' + ((CF.JK && CF.JK.temp) || '') + ' → ' + ((CF.Y && CF.Y.why) || '')
    ];
    var chips = ['용신 ' + EL_NAME[y], '희신 ' + EL_NAME[(CF.Y && CF.Y.hee != null) ? CF.Y.hee : y], '기신 ' + EL_NAME[gi], '결핍 ' + (lack.join('·') || '없음'), '과다 ' + (over.join('·') || '없음')];
    var verdict = '이 사주에 약이 되는 기운은 <b>' + EL_NAME[y] + '</b>입니다. ' + EL_NAME[y] + josa(EL_NAME[y], '이', '가') + ' 붙는 자리에서 결정을 내리면 <b>같은 선택이 더 편하게 풀립니다.</b>';
    var story = [
      '여덟 글자를 세어 보면 ' + [0, 1, 2, 3, 4].map(function (i) { return EL_PLAIN[i] + ' ' + cnt[i]; }).join(', ') + '입니다. ' +
        (lack.length ? '<b>' + lack.join('·') + josa(lack[lack.length - 1], '이', '가') + ' 아예 없습니다.</b> ' : '') +
        (over.length ? '<b>' + over.join('·') + josa(over[over.length - 1], '이', '가') + ' 넘칩니다.</b> ' : '') +
        '넘치는 기운은 그대로 두면 사람이 그 쪽으로 기울고, 비어 있는 기운은 인생에서 계속 아쉬움으로 남습니다.',
      '그래서 이 사주에는 <b>' + EL_NAME[y] + '</b>' + josa(EL_NAME[y], '을', '를') + ' 일부러 채워야 합니다. 어렵게 생각할 것 없습니다. ' +
        '옷과 지갑, 방석과 이불처럼 하루 종일 몸에 닿는 것부터 ' + (EL_COLOR_DEF[y] || '') + ' 계열로 바꾸십시오. ' +
        '집이나 사무실에서는 ' + (EL_DIR_DEF[y] || '') + ' 자리에 앉아 큰 결정을 하십시오. 같은 결정도 그 자리에서 하면 덜 흔들립니다.',
      '반대로 <b>' + EL_NAME[gi] + '</b>이 강해지는 때에는 큰 지출과 보증, 새 계약을 미루십시오. ' +
        (gi === 4 ? '물의 기운이 강한 달(겨울·이른 봄)과 물을 많이 다루는 자리에서 사고가 납니다.' :
          gi === 3 ? '쇠의 기운이 강한 달(가을)에 사람을 자르거나 계약을 끊으면 되돌리기 어렵습니다.' :
            gi === 2 ? '흙의 기운이 강한 달(환절기)에 돈이 묶이고 몸이 무거워집니다.' :
              gi === 1 ? '불의 기운이 강한 달(여름)에 조급해져 판단이 흐려집니다.' :
                '나무의 기운이 강한 달(봄)에 일이 벌어지고 손이 벌어집니다.') + ' 이때는 <b>하루 묵혀 결정하는 것만으로 손실이 막힙니다.</b>',
      '지금 ' + (nowDaeun(CF) ? '<b>' + nowDaeun(CF).ko + '</b> 구간' : '첫 10년 흐름 전') + '은 ' + (nowDaeun(CF) ? roleLine(nowDaeun(CF).roleB) : '') +
        ' 이 기운을 생활에 붙여 두는 사람과 그렇지 않은 사람의 차이가 <b>3년이면 눈에 보이게 벌어집니다.</b>'
    ];
    var key = '운은 크게 바꿀 수 없지만 <b>매일 몸에 닿는 색·자리·사람은 바꿀 수 있습니다.</b> 오늘부터 ' + (EL_COLOR_DEF[y] || '') + ' 소품 하나, ' + (EL_DIR_DEF[y] || '') + ' 자리 하나만 바꾸십시오.';
    return page2(ctx, {
      title: '약이 되는 기운 · 색 · 자리', no: 2, rules: rules, chips: chips, verdict: verdict, story: story, key: key,
      keep: [(EL_COLOR_DEF[y] || '') + ' 소품을 몸에 지니기', (EL_DIR_DEF[y] || '') + ' 자리에서 큰 결정 하기', '잠은 머리를 ' + ((CF.JK && CF.JK.need === 1) ? '남쪽' : (CF.JK && CF.JK.need === 4) ? '북쪽' : '해가 드는 쪽') + '으로'],
      avoid: [EL_NAME[gi] + ' 기운이 강한 달의 큰 계약', '충동적인 색·소품 교체', '기운을 핑계로 결정을 미루기']
    });
  }

  /* ── ③ 지나온 길 ────────────────────────────────────────── */
  function secTrace(ctx) {
    var CF = ctx.CF, age = (new Date()).getFullYear() - CF.R.solar.y + 1;
    var ds = (CF.daeun || []).filter(function (d) { return d.fromAge >= 15; }).slice(0, 6);
    var past = ds.filter(function (d) { return d.toAge < age; });
    var cur = nowDaeun(CF);
    var rules = [
      '【대운 배열】 ' + ds.map(function (d) { return d.fromAge + '~' + d.toAge + ' ' + d.ko + '(' + d.sGod + '·' + d.bGod + ')'; }).join(' → '),
      '【판이 바뀐 자리】 ' + (ds.filter(function (d) { return (d.rels || []).some(function (r) { return r.type === '충' || r.type === '형'; }); })
        .slice(0, 3).map(function (d) { return '<b>' + d.fromYear + '년(' + d.fromAge + '세) ' + d.ko + '</b>'; }).join(' · ') || '큰 충·형 없이 흐름'),
      '【현재】 ' + (cur ? '<b>' + cur.fromAge + '~' + cur.toAge + '세 ' + cur.ko + '</b>(' + cur.sGod + '·' + cur.bGod + ') · ' + cur.roleB : '첫 대운 전')
    ];
    var chips = ['현재 ' + (cur ? cur.ko : '—'), '나이 ' + age + '세', '대운 ' + ds.length + '구간'];
    var verdict = '지나온 길에서 판이 바뀐 지점은 <b>' + (ds.filter(function (d) { return (d.rels || []).length; }).length) + '곳</b>입니다. 그때 이사·직장·사람이 실제로 바뀌었습니다.';
    var story = [];
    story.push('10년마다 판을 까는 기운이 바뀝니다. 그 바뀌는 해에 사람은 이사하고, 직장을 옮기고, 가족 구성이 달라집니다. ' +
      '이 사주는 ' + (past.length ? '이미 ' + past.length + '번의 큰 전환을 지나왔습니다.' : '아직 첫 전환을 앞두고 있습니다.') +
      ' 그때 무엇이 바뀌었는지 떠올리면 지금의 선택도 훨씬 선명해집니다.');
    past.slice(-3).forEach(function (d) {
      story.push('<b>' + d.fromAge + '~' + d.toAge + '세(' + d.fromYear + '~' + d.toYear + '년)</b>은 ' + d.ko + '의 구간이었습니다. ' +
        (d.sGod === '정관' || d.sGod === '편관' ? '직장과 책임이 무거워진 때였습니다. 승진·계약·시험처럼 이름이 걸린 일이 이때 몰렸습니다.'
          : d.sGod === '정재' || d.sGod === '편재' ? '돈이 실제로 오가던 때였습니다. 벌이도 있었지만 나가는 돈도 함께 커졌습니다.'
            : d.sGod === '식신' || d.sGod === '상관' ? '내 재주를 밖으로 꺼내 보이던 때였습니다. 만들고 알리고 팔던 일이 이때 시작됐습니다.'
              : d.sGod === '정인' || d.sGod === '편인' ? '배우고 문서를 만들던 때였습니다. 자격·계약·공부가 이때 붙었습니다.'
                : '사람과 부딪히고 내 몫을 다시 계산하던 때였습니다.') +
        ((d.rels || []).some(function (r) { return r.type === '충'; }) ? ' <b>부딪히는 기운이 걸린 해라 환경이 한 번 흔들렸습니다.</b>' : ''));
    });
    if (cur) {
      story.push('지금은 <b>' + cur.fromAge + '~' + cur.toAge + '세 ' + cur.ko + '</b> 구간입니다. ' + roleLine(cur.roleB) +
        (cur.rels && cur.rels.length ? ' 이 구간에 ' + cur.rels.map(function (r) { return r.type; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join('·') + '이 걸려 있어 <b>몸과 가족, 직장 중 하나는 반드시 흔들립니다.</b>' : '') +
        ' 흔들리는 것을 막으려 하지 말고, 흔들릴 때 <b>무엇을 지킬지</b>를 미리 정해 두십시오.');
    }
    story.push('앞으로 10년이 바뀌는 해는 <b>' + ((CF.daeun || []).filter(function (d) { return d.fromYear > CF.nowYear; })[0] || {}).fromYear + '년</b>입니다. ' +
      '그 전 1년은 몸과 돈을 정리하고, 바뀌는 해에는 <b>새 판에 올라탈 준비를 끝내 두셔야 합니다.</b>');
    return page2(ctx, {
      title: '지나온 길 · 판이 바뀐 지점', no: 3, rules: rules, chips: chips, verdict: verdict, story: story,
      key: '판이 바뀌는 해에는 <b>버티는 사람이 아니라 옮겨 타는 사람이 이깁니다.</b> 바뀌기 전 1년에 무엇을 준비해 두었는지가 그 10년을 정합니다.',
      keep: ['바뀌는 해 1년 전에 현금과 서류 정리', '전환기에는 큰 지출을 미루기'],
      avoid: ['충년의 무리한 확장', '바뀌는 해에 새 빚 만들기']
    });
  }

  /* ── ④ 인생 구간 ────────────────────────────────────────── */
  function secPhase(ctx) {
    var CF = ctx.CF, age = (new Date()).getFullYear() - CF.R.solar.y + 1, cur = nowDaeun(CF);
    var rules = ['【현대 수명 기준】 초년 0~20대 초반 · 청년 20대 중반~30대 · 장년 40~50대 · 신중년 50대 중반~60대 후반 · 완성기 70세~',
      '【현재 위치】 만 ' + age + '세 · ' + (cur ? cur.fromAge + '~' + cur.toAge + '세 ' + cur.ko : '첫 대운 전') + ' · ' + (cur ? cur.roleB : '')];
    var verdict = '70세까지가 현역입니다. 이 사주의 최대 승부처는 <b>' + (age < 50 ? '50대 중반~60대 후반' : '지금부터 70세까지') + '</b>입니다.';
    var story = [
      '옛말의 노년은 60세부터였지만 지금은 다릅니다. <b>70세까지 일하는 시대</b>이고, 그 기준으로 보면 인생의 승부는 50대 이후에 한 번 더 옵니다. ' +
        '이 사주는 그 마지막 판에서 힘이 실리는 구조입니다.',
      '20대 중반까지는 환경이 나를 만들었고, 30~40대는 실력을 쌓아 이름을 거는 때였습니다. ' +
        '50대 중반부터 60대 후반은 <b>쌓아 둔 것을 돈으로 바꾸는 구간</b>입니다. 이때 새로 시작하는 것보다 <b>이미 가진 것을 크게 키우는 쪽</b>이 맞습니다.',
      '지금은 ' + (cur ? '<b>' + cur.fromAge + '~' + cur.toAge + '세</b>' : '첫 구간') + '입니다. ' + (cur ? roleLine(cur.roleB) : '') +
        ' 이 구간에 무엇을 남기느냐가 70세 이후의 생활을 정합니다.'
    ];
    return page2(ctx, {
      title: '인생 구간 — 지금 어디에 서 있는가', no: 4, rules: rules, verdict: verdict, story: story,
      key: '인생은 <b>50대 이후에 한 번 더 판이 열립니다.</b> 지금 벌이는 일이 그때의 종잣돈이 되는지부터 확인하십시오.',
      keep: ['한 우물을 깊게 파기', '60대까지 쓸 기술·자격 하나 유지'],
      avoid: ['40~50대에 전부 걸고 새 판 짜기', '노후 자금을 사업 자금으로 쓰기']
    });
  }

  /* ── 물상·업상 대체 처방 (약한 시기를 깎아내는 현실 행동) ── */
  var SUBST = {
    0: '나무 — 원예·화분·목공·종이 정리·산책',
    1: '불 — 요리·향·햇볕 쬐기·따뜻한 차·사진 정리',
    2: '흙 — 도예·화분 흙 갈기·벽 정리·창고 정돈',
    3: '쇠 — 공구 수리·금속 정리·이발·가위질·회계 정리',
    4: '물 — 수영·욕조·낚시·물 청소·통장 정리'
  };
  function substLine(CF) {
    var gi = (CF.Y && CF.Y.gi != null) ? CF.Y.gi : 4, yong = (CF.Y && CF.Y.yong != null) ? CF.Y.yong : 0;
    return '나쁜 기운이 들어오는 달에는 그 기운을 <b>일과 환경으로 먼저 써 버리십시오(물상·업상 대체)</b>. ' +
      EL_NAME[gi] + ' 기운이 부담이면 ' + SUBST[gi] + '처럼 그 성질의 일을 미리 해 두고, ' +
      '약이 되는 ' + EL_NAME[yong] + ' 기운은 ' + SUBST[yong] + '으로 매일 채우십시오. ' +
      '<b>같은 기운을 생활에서 먼저 쓰면 그 달의 충돌이 그만큼 줄어듭니다.</b>';
  }

  /* ── ⑤ 지금 움직일 때인가 ───────────────────────────────── */
  function secNow(ctx) {
    var CF = ctx.CF, cur = nowDaeun(CF), s0 = seunNow(CF, 0), s1 = seunNow(CF, 1), s2 = seunNow(CF, 2);
    var r0 = ((CF.seun || []).filter(function (x) { return x.year === s0.y; })[0] || {}).role || '';
    var rules = [
      '【대운】 ' + (cur ? '<b>' + cur.fromAge + '~' + cur.toAge + '세 ' + cur.ko + '</b>(' + cur.sGod + '·' + cur.bGod + ') · ' + cur.roleB : '첫 대운 전'),
      '【세운】 ' + s0.y + ' ' + s0.ko + '(' + s0.god + '·' + s0.godB + ') · ' + s1.y + ' ' + s1.ko + '(' + s1.god + '·' + s1.godB + ') · ' + s2.y + ' ' + s2.ko + '(' + s2.god + '·' + s2.godB + ')',
      '【올해 판정】 ' + r0 + ' — ' + (r0 === '용신' ? '모자란 기운이 들어오는 해' : r0 === '희신' ? '거들어 주는 기운이 들어오는 해' : r0 === '기신' ? '부담이 되는 기운이 들어오는 해' : r0 === '구신' ? '일을 막는 기운이 끼는 해' : '무난한 해')
    ];
    var verdict = s0.y + '년은 <b>' + s0.ko + '년</b>, 내게는 <b>' + s0.god + '·' + s0.godB + '</b>으로 들어옵니다. ' +
      (r0 === '용신' || r0 === '희신' ? '<b>올해가 움직일 때입니다.</b>' : '<b>올해는 지킬 때입니다.</b>');
    var story = [
      '지금 서 있는 10년은 <b>' + (cur ? cur.fromAge + '~' + cur.toAge + '세 ' + cur.ko : '첫 구간') + '</b>입니다. 이 10년이 판을 깔고, 해마다 오는 기운이 그 위에서 실제 일을 만듭니다.',
      '올해 ' + s0.y + '년은 <b>' + s0.ko + '년</b>입니다. ' + (r0 === '용신' ? '미뤄 둔 일을 시작하면 남는 해입니다. <b>올해 안에 하나는 반드시 끝내십시오.</b>'
        : r0 === '희신' ? '완만하게 좋아지는 해입니다. 크게 벌이기보다 <b>하던 일을 매출로 바꾸는 데 집중</b>하십시오.'
          : r0 === '기신' ? '부담이 커지는 해입니다. <b>확장은 미루고 현금·건강·신용을 지키십시오.</b>'
            : r0 === '구신' ? '중간에 끼어 일이 막히는 해입니다. <b>결정을 서두르면 조건이 나빠집니다.</b>'
              : '무난한 해입니다. 하던 일을 깊게 파면 값이 오릅니다.') +
        ' ' + (s0.god === '정관' || s0.god === '편관' ? '계약·직책·시험은 상반기에 마무리하십시오.'
          : s0.god === '정재' || s0.god === '편재' ? '수금과 정산을 달마다 확인하십시오.'
            : s0.god === '식신' || s0.god === '상관' ? '내 재주를 밖으로 꺼내 보이는 자리를 하나 만드십시오.'
              : '배움·문서·자격을 하나 더 갖추면 내년이 편해집니다.'),
      '내년 ' + s1.y + '년은 ' + godFlavor(s1.god) + ', ' + s2.y + '년은 ' + godFlavor(s2.god) + '입니다. ' +
        '큰 결정은 ' + (r0 === '용신' || r0 === '희신' ? '올해 조건을 정하고 내년에 실행하는 순서' : '올해 조건을 정리해 두고 내년 이후로 미루는 순서') + '가 안전합니다.',
      (function () {
        var now = new Date(), out = [], adv = { 편재: '수금·계약', 정재: '정산·저축', 편관: '책임·점검', 정관: '문서·시험', 식신: '시작·제안', 상관: '홍보·발표', 편인: '공부·정리', 정인: '자격·계약서', 비견: '내 몫 확정', 겁재: '지출 주의' };
        for (var i = 1; i <= 4; i++) {
          var d0 = new Date(now.getFullYear(), now.getMonth() + i, 15);
          var c0 = computeSaju({ y: d0.getFullYear(), m: d0.getMonth() + 1, d: 15, h: 12, mi: 0, hourUnknown: true, lateZi: false });
          out.push((d0.getMonth() + 1) + '월 ' + STEM_KO[c0.mS] + BRANCH_KO[c0.mB] + '(' + tenGod(CF.D.dS, c0.mS) + '·' + adv[tenGod(CF.D.dS, c0.mS)] + ')');
        }
        return '앞으로 넉 달은 <b>' + out.join(' · ') + '</b>입니다. ' + substLine(CF);
      })()
    ];
    return page2(ctx, {
      title: '지금 움직일 때인가 — 올해의 판정', no: 5, rules: rules, verdict: verdict, story: story,
      key: (r0 === '용신' || r0 === '희신') ? '<b>올해를 놓치면 다음 창은 3년 뒤입니다.</b> 6개월 안에 끝낼 일 하나를 오늘 정하십시오.'
        : '<b>올해의 확장은 손실로 돌아옵니다.</b> 지키는 것이 곧 버는 것이고, 내년에 판이 열립니다.',
      keep: ['6개월 안에 끝낼 일 하나 정하기', '달마다 현금과 일정 점검'],
      avoid: ['충동적인 이직·투자', '말로만 하는 계획']
    });
  }

  /* ── ⑥ 직업·재능 ───────────────────────────────────────── */
  function secWork(ctx) {
    var CF = ctx.CF, J = jobSay(CF), gc = (CF.D && CF.D.godCount) || {};
    var rules = [
      '【1단계 계절】 ' + ((CF.D.month ? CF.D.month.bKo + '월 · ' + CF.D.season : '')) + ' / ' + ((CF.JK && CF.JK.name) || '') + ' → ' + J.step1.split('.')[0] + '.',
      '【2단계 오행】 중심 ' + elName(J.dEl) + ' · 가장 두터운 ' + elName(J.sEl) + ' → ' + jobSecOf(J.dEl),
      '【3단계 자리】 돈 ' + ((gc['정재'] || 0) + (gc['편재'] || 0)) + '개 · 직장 ' + ((gc['정관'] || 0) + (gc['편관'] || 0)) + '개 → ' + (whereGod(CF, '재성').join('·') || '겉으로 없음'),
      '【4단계 없는 별】 ' + (absentGods(CF).join('·') || '없음'),
      '【5단계 신살】 ' + ((CF.sinsal || []).filter(function (x) { return x.at && x.at.length; }).map(function (x) { return x.name; }).join('·') || '없음')
    ];
    function jobSecOf(i) { return EL_JOB[i] || ''; }
    var verdict = '이 사주는 <b>' + J.sec[0] + '</b> 쪽에서 돈이 붙습니다. <b>한 우물을 정하고 나머지는 도구로 쓰십시오.</b>';
    var story = [
      '직업은 팔자의 절반입니다. 무엇을 먹고 사느냐가 인생의 절반을 정합니다. ' +
        '이 사주는 ' + seasonLine(CF) + ' 그래서 ' + (J.step1.indexOf('차갑') >= 0 ? '한 번 익히면 오래 가는 기술·문서·자격 쪽이 맞고, 즉석에서 말로 파는 영업은 체력이 먼저 달립니다.'
          : J.step1.indexOf('뜨겁') >= 0 ? '밖에서 움직이며 돈을 만지는 일이 맞고, 불 앞에서 기다리는 일은 오래 못 갑니다.'
            : '판을 벌이고 밀고 당기는 일이 체질에 맞습니다.') +
        ' 타고난 중심은 ' + elName(J.dEl) + '이고, 약이 되는 기운은 ' + elName(J.yong) + ', 실제로 가장 두터운 기운은 ' + elName(J.sEl) + '입니다. ' +
        '그래서 ' + EL_JOB[J.dEl] + ' 쪽 일이 몸에 맞고, ' + EL_JOB[J.yong] + ' 쪽을 업으로 삼으면 결정이 편해집니다. ' +
        (J.sEl === J.gi ? '<b>' + elName(J.sEl) + ' 기운은 이 사주에 부담이 되는 쪽</b>이라 주업으로 삼으면 오래 버티지 못합니다. 곁가지로만 두십시오.' : '<b>가장 두터운 기운을 업의 중심에 놓으십시오.</b>'),
      '돈의 별은 ' + ((gc['정재'] || 0) + (gc['편재'] || 0)) + '개이고, 직장의 별은 ' + ((gc['정관'] || 0) + (gc['편관'] || 0)) + '개입니다. ' +
        (whereGod(CF, '재성').length ? '돈은 <b>' + posTxt(whereGod(CF, '재성')) + '</b>에서 먼저 움직이니, 그 현장을 떠나면 같은 능력도 값이 떨어집니다.'
          : '돈의 자리가 겉으로 드러나지 않았습니다. <b>먼 곳·온라인·거래처를 직접 찾아다녀야 돈이 붙습니다.</b>') + ' ' +
        (whereGod(CF, '관성').length ? '직장은 <b>' + posTxt(whereGod(CF, '관성')) + '</b>라 그 자리의 사람과 절차가 나를 보호합니다.'
          : '<b>직장의 별이 없어 조직에 오래 매달리면 병이 납니다.</b> 내 이름을 건 판이 맞습니다.'),
      '비어 있는 별은 <b>' + (absentGods(CF).join('·') || '없음') + '</b>입니다. ' +
        (absentGods(CF).length ? '없음은 나쁨이 아니라 일의 형태를 정합니다. ' + absentGods(CF).slice(0, 2).map(function (n) { return ABSENT_WORK[n] || ''; }).join(' ')
          : '열 개의 별이 모두 있어 어느 하나도 결핍으로 몰지 않습니다. 강한 쪽을 판으로 쓰면 됩니다.'),
      '결론은 분명합니다. 평생 먹고살 이름 하나는 <b>' + J.sec[0] + '</b>입니다. ' +
        (J.sec[1] ? '곁일로 <b>' + J.sec[1] + '</b>을 붙이면 수입이 두 갈래로 안정됩니다. ' : '') +
        '이 셋 중 하나를 골라 이름을 걸고 나머지는 보조 수입으로만 두십시오. <b>올해는 그 하나에 사람과 시간을 몰아넣는 해입니다.</b>'
    ];
    return page2(ctx, {
      title: '직업·재능 — 무엇을 먹고 사는가', no: 6, rules: rules, verdict: verdict, story: story,
      key: '이름을 걸 업은 <b>' + J.sec[0] + '</b> 하나입니다. 여기에 시간을 몰아넣지 않으면 <b>10년 뒤에도 같은 자리</b>에 서 있습니다.',
      keep: ['이름 걸 업 하나 정하고 나머지는 곁일로', (function(){var mv=seunN(CF,3).filter(function(x){return ['정관','편관'].indexOf(x.sGod)>=0||['정관','편관'].indexOf(x.bGod)>=0;})[0];return mv? mv.year+'년 — 이직·창업은 움직여도 됩니다.':'올해와 내년은 이직·창업을 참으십시오.';})()],
      avoid: [JOB_AVOID[J.dEl] || '빠른 유행 승부', (J.gi != null ? elName(J.gi) + ' 기운이 강한 달의 큰 계약' : '검증 없는 큰 계약')]
    });
  }

  /* ── ⑦ 돈은 어떻게 벌고 지키나 ─────────────────────────── */
  function secMoney(ctx) {
    var CF = ctx.CF, g = grpW(CF), gc = (CF.D && CF.D.godCount) || {};
    var jae = (gc['정재'] || 0) + (gc['편재'] || 0), bi = g['비겁'] || 0, sik = g['식상'] || 0;
    var s0 = seunNow(CF, 0);
    var lm = leakMonths(CF);
    var jaeAt = whereGod(CF, '재성');
    var rules = [
      '【재성】 정재 ' + (gc['정재'] || 0) + ' · 편재 ' + (gc['편재'] || 0) + ' → ' + (jaeAt.join('·') || '겉으로 없음') + ' / 세기 ' + (g['재성'] || 0).toFixed(1),
      '【버는 통로】 식상 ' + sik.toFixed(1) + ' · 【새는 자리】 비겁 ' + bi.toFixed(1) + ' → ' + (bi >= (g['재성'] || 0) ? '나가는 힘이 더 셈' : '남는 구조'),
      '【시기】 올해 ' + s0.y + ' ' + s0.ko + '(' + s0.god + ') · 재성 세운 ' +
        (seunN(CF, 8).filter(function (s) { return ['정재', '편재'].indexOf(s.sGod) >= 0 || ['정재', '편재'].indexOf(s.bGod) >= 0; }).map(function (s) { return s.year; }).join('·') || '가까이 없음'),
      '【새는 달】 ' + (lm.length ? lm.slice(0, 4).map(function (x) { return x.m + '월(' + x.god + ')'; }).join(' · ') : '올해 두드러진 달 없음')
    ];
    var chips = ['재성 ' + jae + '개', '비겁 ' + bi.toFixed(1), '식상 ' + sik.toFixed(1), '올해 ' + s0.god];
    var verdict = jae >= 1.5
      ? '돈이 오가는 판은 큽니다. 다만 <b>들어온 돈이 머무는 자리</b>를 만들지 않으면 손에 남지 않습니다.'
      : '한 번에 크게 버는 구조가 아닙니다. <b>통로 하나를 넓혀 오래 벌고, 새는 곳을 막는 쪽</b>이 정답입니다.';
    var story = [
      '이 사주의 돈은 <b>' + (jaeAt.length ? posTxt(jaeAt) : '겉으로 드러나지 않은 자리') + '</b>에서 움직입니다. ' +
        (jaeAt.length ? '그 자리가 곧 당신의 현장입니다. 그 현장을 떠나면 같은 능력도 값이 떨어집니다.'
          : '돈이 집 안에 앉아 있지 않고 밖에 있습니다. <b>찾아가야 돈이 붙는 사람</b>입니다.') +
        ' 버는 통로는 재주(' + sik.toFixed(1) + ')이고, 새는 자리는 사람(' + bi.toFixed(1) + ')입니다. ' +
        (bi >= (g['재성'] || 0) ? '<b>사람을 통해 나가는 돈이 가장 큰 구멍</b>입니다. 대여·보증·지인 사업이 여기에 해당합니다.'
          : '들어온 돈이 비교적 잘 남는 구조입니다. 통장을 나눠 두면 그대로 쌓입니다.'),
      '지금 ' + (nowDaeun(CF) ? '<b>' + nowDaeun(CF).ko + '</b> 구간' : '첫 구간') + '은 ' + (nowDaeun(CF) ? roleLine(nowDaeun(CF).roleB) : '') +
        ' 이 구간에는 <b>버는 것보다 지키는 기술</b>이 더 중요합니다. 버는 통장과 쓰는 통장을 나누고, 들어오는 날 자동이체로 먼저 떼어 두십시오.',
      '올해 ' + s0.y + '년은 <b>' + s0.ko + '년</b>으로 ' + godFlavor(s0.god) + '입니다. ' +
        (['정재', '편재'].indexOf(s0.god) >= 0 ? '수금·정산·거래가 실제로 도는 해입니다. <b>미수금을 이번 해 안에 반드시 정리하십시오.</b>'
          : '돈이 직접 오기보다 준비가 쌓이는 해입니다. <b>이 해에 만든 구조가 내년의 수입을 만듭니다.</b>') +
        (lm.length ? ' 특히 <b>' + lm.slice(0, 3).map(function (x) { return x.m + '월'; }).join('·') + '</b>에 큰 지출·보증·동업 제안이 오면 하루 묵혀 결정하십시오.' : ''),
      '돈은 결국 <b>한 통로를 얼마나 깊게 팠는지</b>로 결정됩니다. 새 통로를 만들면 지금 통로까지 새기 때문에, 이 사주는 <b>하나를 넓히는 쪽</b>이 훨씬 빠릅니다.'
    ];
    return page2(ctx, {
      title: '돈은 어떻게 벌고 지키나', no: 7, rules: rules, chips: chips, verdict: verdict, story: story,
      key: (bi >= (g['재성'] || 0) ? '이 사주는 <b>투자형이 아니라 저축형</b>입니다. 크게 벌이기보다 새는 곳을 막는 쪽이 빠릅니다. ' : '이 사주는 <b>번 돈이 남는 구조</b>입니다. ' ) + '사람에게 나가는 돈을 끊는 것만으로 <b>1년 수입이 달라집니다.</b>',
      keep: ['버는 통장과 지키는 통장 분리', '사람과 돈이 걸린 일은 종이에 남기기', '수금일을 달력에 고정'],
      avoid: ['보증·대여·지인 사업 투자', '수금 확인 없는 추가 지출']
    });
  }

  /* ── ⑧ 공부·시험·자격 ──────────────────────────────────── */
  function secStudy(ctx) {
    var CF = ctx.CF, gc = (CF.D && CF.D.godCount) || {};
    var ins = (gc['정인'] || 0) + (gc['편인'] || 0), gwan = (gc['정관'] || 0) + (gc['편관'] || 0);
    var mun = (CF.sinsal || []).some(function (x) { return x.name === '문창' && x.at && x.at.length; });
    var ex = seunN(CF, 8).filter(function (s) { return ['정인', '편인', '정관', '편관'].indexOf(s.sGod) >= 0 || ['정인', '편인', '정관', '편관'].indexOf(s.bGod) >= 0; });
    var rules = [
      '【배움의 별】 인성 ' + ins + '개 · 직책의 별 ' + gwan + '개 · 문창 ' + (mun ? '있음' : '없음'),
      '【좋은 창】 ' + (ex.length ? ex.slice(0, 3).map(function (s) { return s.year + '년(' + s.sGod + ')'; }).join(' · ') : '가까운 8년 안에 겹치는 해 없음'),
      '【판정】 ' + (ins >= 2 ? '배움으로 서는 구조' : ins === 0 ? '기한을 정해 끝내는 방식이 맞음' : '한 갈래로 몰아야 빠름')
    ];
    var verdict = ins >= 2 ? '배움과 문서로 값을 만드는 사주입니다. <b>자격 하나가 평생의 방패</b>가 됩니다.'
      : '책상에 오래 앉아 있는 방식보다 <b>기한을 정해 한 번에 끝내는 방식</b>이 맞습니다.';
    var story = [
      '배움에는 두 가지가 필요합니다. 받아들이는 그릇과, 그 시기에 들어오는 운입니다. 이 사주는 배움의 별이 <b>' + ins + '개</b>입니다. ' +
        (ins >= 2 ? '한 갈래로 몰면 빠르게 깊어지는 구조입니다. 자격·면허처럼 형태가 남는 공부가 특히 잘 맞습니다.'
          : ins === 1 ? '한 갈래로 몰아야 빠릅니다. 여러 개를 동시에 벌이면 어느 것도 끝나지 않습니다.'
            : '혼자 책으로 버티는 방식이 잘 맞지 않습니다. 학원·스터디처럼 사람과 함께해야 붙습니다.'),
      '시험과 자격의 창은 ' + (ex.length ? '<b>' + ex.slice(0, 3).map(function (s) { return s.year + '년'; }).join('·') + '</b>입니다. 이 해에 맞춰 준비하십시오.'
        : '가까운 8년 안에 겹치는 해가 없습니다. <b>해를 기다리지 말고 기한을 정해 한 번에 끝내십시오.</b>') +
        ' 준비는 6개월 전부터, 접수는 서두르고 시험은 늦게 보는 순서가 이 사주에 맞습니다.',
      '공부는 결국 <b>형태가 남는 것</b>을 골라야 값이 됩니다. 수료증·면허·등록처럼 나중에 증명할 수 있는 것만 남으십시오. ' +
        (mun ? '문서 재주까지 있어 서류 처리에서 남보다 앞섭니다.' : '대신 서류와 행정은 꼼꼼히 두 번 확인하십시오.')
    ];
    return page2(ctx, {
      title: '공부·시험·자격', no: 8, rules: rules, verdict: verdict, story: story,
      key: '자격은 <b>잃어버릴 수 없는 재산</b>입니다. 올해 안에 하나를 접수하십시오. 미루면 3년이 지나갑니다.',
      keep: ['형태가 남는 자격 고르기', '6개월 준비 후 접수'],
      avoid: ['동시에 여러 개 벌이기', '기한 없는 공부']
    });
  }

  /* ── ⑨ 결혼·배우자 ─────────────────────────────────────── */
  function secLove(ctx) {
    var CF = ctx.CF, dayP = pOf(CF, '일'), h = pOf(CF, '시');
    var sp = dayP ? dayP.bGod : '';
    var rs = relOf(CF, '일');
    var sal = (CF.sinsal || []).filter(function (x) { return ['도화', '홍염', '역마'].indexOf(x.name) >= 0 && x.at && x.at.length; });
    var future = seunN(CF, 10).filter(function (s) {
      return (s.rels || []).some(function (r) { return (r.a === '일' || r.b === '일') && ['육합', '합', '충', '삼합'].indexOf(r.type) >= 0; });
    });
    var rules = [
      '【배우자궁】 일지 <b>' + (dayP ? dayP.bKo : '—') + '</b> · 배우자 별 <b>' + sp + '</b> · 12운성 ' + (dayP ? dayP.stage : '—'),
      '【관계】 일지 ' + (relKinds(CF, '일').join('·') || '충합 없음') + (isGong(CF, '일') ? ' · 공망' : ''),
      '【인연의 별】 ' + (sal.length ? sal.map(function (x) { return x.name + '(' + x.at.join('·') + ')'; }).join(' · ') : '도화·역마 없음'),
      '【시기】 ' + (future.length ? future.slice(0, 3).map(function (s) { return s.year + '년(' + s.ko + ')'; }).join(' · ') : '가까운 10년 안에 배우자 자리 자극 없음')
    ];
    var chips = ['일지 ' + (dayP ? dayP.bKo : '—'), '배우자 ' + sp, '시기 ' + (future[0] ? future[0].year + '년' : '—')];
    var verdict = (['정재', '편재'].indexOf(sp) >= 0 ? '배우자가 살림과 돈을 챙기는 사람입니다. <b>재산 관리를 맡기면 관계가 안정됩니다.</b>'
      : ['정관', '편관'].indexOf(sp) >= 0 ? '배우자가 규율과 책임을 세우는 사람입니다. <b>서로의 일에 간섭하지 않는 선</b>을 정해야 오래 갑니다.'
        : ['식신', '상관'].indexOf(sp) >= 0 ? '배우자가 표현이 많은 사람입니다. <b>말의 온도가 관계를 좌우합니다.</b>'
          : ['정인', '편인'].indexOf(sp) >= 0 ? '배우자가 돌보고 채워 주는 사람입니다. <b>받는 것에 익숙해지면 상대가 지칩니다.</b>'
            : '배우자가 나와 같은 결이라 편합니다. 다만 <b>결정을 미루면 둘 다 멈춥니다.</b>');
    var story = [
      '배우자를 보는 자리는 태어난 날의 아래 글자입니다. 이 사주는 <b>' + (dayP ? dayP.bKo : '—') + '</b>에 배우자 자리가 있고, 그 자리에 <b>' + godPlain(sp) + '의 기운</b>이 앉아 있습니다. ' +
        (['정재', '편재'].indexOf(sp) >= 0 ? '배우자는 현실 감각이 좋고 살림을 챙기는 사람입니다. 그래서 당신이 돈을 맡기면 관계가 편해집니다.'
          : ['정관', '편관'].indexOf(sp) >= 0 ? '배우자는 예의와 책임을 중요하게 여깁니다. 서로의 일에 깊이 들어가면 부딪히고, 선을 지키면 오래 갑니다.'
            : ['식신', '상관'].indexOf(sp) >= 0 ? '배우자는 말과 표현이 많은 사람입니다. 당신이 무뚝뚝해지면 서운함이 쌓입니다.'
              : ['정인', '편인'].indexOf(sp) >= 0 ? '배우자는 돌보고 채워 주는 사람입니다. 고마움을 말로 표현하지 않으면 상대가 먼저 지칩니다.'
                : '배우자는 친구처럼 편한 사람입니다. 편한 만큼 결정을 미루면 두 사람이 같이 멈춥니다.'),
      (relKinds(CF, '일').length ? '배우자 자리에 <b>' + relKinds(CF, '일').map(function (k) { return k.indexOf('합') >= 0 ? '맞물리는 기운' : k === '충' ? '부딪히는 기운' : k === '형' ? '서로 긁는 기운' : k; }).join('·') + '</b>이 걸려 있습니다. ' +
        (relKinds(CF, '일').indexOf('충') >= 0 ? '부딪히는 힘이 있어, 같은 문제로 반복해서 다툽니다. <b>감정이 올라올 때 말을 멈추는 것</b>이 유일한 해법입니다.'
          : '합이 있어 붙어 지내는 힘이 강합니다. 함께 있을수록 좋아지지만, <b>각자의 공간을 없애면 답답해집니다.</b>')
        : '배우자 자리에 특별한 충돌이 없습니다. 크게 부딪히지 않는 대신 <b>무관심해지기 쉽습니다.</b> 관심을 말로 표현하십시오.') +
        (isGong(CF, '일') ? ' 다만 이 자리가 비어 있어(공망) <b>인연이 한 번 늦거나 거리를 두게 됩니다.</b>' : ''),
      (future.length ? '인연이 실제로 움직이는 해는 <b>' + future.slice(0, 2).map(function (s) { return s.year + '년(' + s.ko + ')'; }).join(', ') + '</b>입니다. ' +
        '이 해에는 관계의 형태가 바뀌거나 집·가족 구성이 달라집니다. 결혼·동거·이사처럼 <b>형태가 정해지는 결정</b>이 이때 옵니다.'
        : '가까운 10년 안에 배우자 자리를 크게 흔드는 해가 없습니다. 지금 관계를 <b>조용히 깊게 만드는 때</b>입니다.'),
      '결혼은 감정이 아니라 <b>생활을 같이 견디는 계약</b>입니다. 이 사주는 ' + (relKinds(CF, '일').indexOf('충') >= 0 ? '부딪힐 때 <b>하루를 묵히는 규칙</b>을 정해 두면 오래 갑니다.' : '<b>고마움을 말로 하는 습관</b> 하나로 오래 갑니다.')
    ];
    return page2(ctx, {
      title: '결혼 · 배우자 — 누구와 오래 가는가', no: 9, rules: rules, chips: chips, verdict: verdict, story: story,
      key: '배우자는 <b>' + (['정관','편관'].indexOf(sp) >= 0 ? '전문직·사회활동형' : ['정재','편재'].indexOf(sp) >= 0 ? '살림·재산 관리형' : '가정·돌봄형') + '</b>입니다. 문제는 성격 차이가 아니라 <b>말의 온도</b>에서 생기니, 싸움의 순간에 한 문장을 삼키면 <b>그 관계는 10년 더 갑니다.</b>',
      keep: ['집·재산은 문서로 묶기', '큰 결정은 함께, 책임은 한 사람이', '고마움을 말로 표현'],
      avoid: ['감정으로 하는 이별 통보', '배우자 자리가 흔들리는 해의 큰 지출']
    });
  }

  /* ── ⑩ 자식·자녀 인연 (기혼/미혼 분기) ─────────────────── */
  function secChild(ctx) {
    var CF = ctx.CF, male = CF.gender === '남';
    var h = pOf(CF, '시'), hasH = !!(h && h.branch != null);
    var star = male ? ['정관', '편관'] : ['식신', '상관'];
    var starName = male ? '관성(정관·편관)' : '식상(식신·상관)';
    var vis = starCount(CF, star), all = starAll(CF, star);
    var sit = ((ctx.meta || {}).situation || {});
    var marital = sit.marital || '';
    var married = /기혼/.test(marital);
    var rs = relOf(CF, '시');
    var kinds = relKinds(CF, '시');
    var chung = kinds.indexOf('충') >= 0, hap = kinds.some(function (k) { return k.indexOf('합') >= 0; });
    var gong = isGong(CF, '시');
    var trait = !hasH ? '' : (function () {
      var grp = (G()[h.bGod] || '');
      return grp === '관성' ? '반듯하고 책임감이 강한 아이입니다. 부모 말을 따르지만 속으로는 자기 기준이 분명합니다.'
        : grp === '식상' ? '재주가 많고 표현이 분명한 아이입니다. 시키는 일보다 하고 싶은 일에서 성과가 납니다.'
          : grp === '재성' ? '현실 감각이 좋고 돈을 다루는 일에 재능이 있는 아이입니다.'
            : grp === '인성' ? '배움에 강하고 혼자 생각하는 시간이 많은 아이입니다.'
              : '사람을 좋아하고 주관이 강한 아이입니다. 친구와 어울려 판을 만드는 데 재능이 있습니다.';
    })();
    var stageTxt = !hasH ? '' : ({
      장생: '새 일을 시작할 때마다 집안에 기운이 붙습니다.', 목욕: '감정이 앞서는 자리라 시작은 빠르고 정리는 늦습니다.',
      관대: '자기 자리를 잡으면 집안이 안정됩니다.', 건록: '자기 힘으로 서는 사람입니다.', 제왕: '기세가 세서 부모보다 앞서 나갑니다.',
      쇠: '부모의 기운을 이어받아 안정됩니다.', 병: '한 번 아프거나 힘들 때 관계가 시험대에 오릅니다.', 사: '끊김과 시작이 반복됩니다.',
      묘: '속을 잘 드러내지 않아 서운할 수 있습니다.', 절: '인연이 늦거나 한 번 끊겼다 이어집니다.', 태: '부모의 보호를 오래 받습니다.', 양: '돌보고 기르는 사랑을 합니다.'
    }[h.stage] || '');
    var timing = seunN(CF, 12).filter(function (s) {
      var starHit = star.indexOf(s.sGod) >= 0 || star.indexOf(s.bGod) >= 0;
      var relHit = (s.rels || []).some(function (r) { return (r.a === '시' || r.b === '시') && ['충', '육합', '합', '형'].indexOf(r.type) >= 0; });
      return starHit || relHit;
    }).slice(0, 5);
    var dchild = (CF.daeun || []).filter(function (d) {
      return d.toYear >= CF.nowYear && (star.indexOf(d.sGod) >= 0 || star.indexOf(d.bGod) >= 0 || (d.rels || []).some(function (r) { return (r.a === '시' || r.b === '시'); }));
    })[0];

    var rules = [
      '【자녀궁】 시주 <b>' + (hasH ? pHanOf(h) + '(' + pKoOf(h) + ')' : '시간 미상') + '</b> · ' + (hasH ? h.stage : '—') + ' · ' + (hasH ? h.sGod + '·' + h.bGod : '—') +
        (hasH && h.hidden && h.hidden.length ? ' · 지장간 ' + h.hidden.map(function (x) { return x.ko + x.god; }).join(' ') : ''),
      '【자녀의 별】 ' + (male ? '남명 → ' : '여명 → ') + '<b>' + starName + '</b> 겉 ' + vis + '개 · 지장간 포함 <b>' + all + '자리</b>',
      '【관계】 ' + (kinds.join('·') || '충합 없음') + (gong ? ' · <b>공망</b>' : '') + ' / ' + (male ? '자녀는 관성, 배우자는 재성으로 따로 셈' : '자녀는 식상, 배우자는 관성으로 따로 셈'),
      '【결혼 후 시주 발현 원칙】 ' + (married ? '기혼 → 일지(배우자궁)와 시지(자녀궁)를 이어 실제 자녀로 펼쳐 읽음'
        : '미혼·미확인 → 시지의 자녀 자리는 아직 열리지 않음. 말년·재주·투자로 쓰이고, <b>결혼 후에 자녀로 발현</b>')
    ];
    var chips = [
      (married ? '기혼' : (marital ? marital : '결혼 여부 미확인')),
      '자녀 별 ' + vis + '개(속 ' + all + ')',
      '시주 ' + (hasH ? pKoOf(h) : '미상'),
      chung ? '시지 충' : hap ? '시지 합' : '시지 충합 없음'
    ];

    var verdict, story = [];
    if (married) {
      verdict = all === 0 ? '자녀 인연이 늦게 오는 사주입니다. <b>늦을수록 깊어지고, 한 번 이어지면 오래 갑니다.</b>'
        : (chung ? '자녀와의 인연은 분명하지만 <b>자라면서 거리가 벌어지는 자리</b>입니다. 붙잡기보다 각자의 생활을 존중해야 오래 갑니다.'
          : '자녀 인연이 두텁습니다. <b>내 이름을 이어 주고, 말년에 곁을 지키는 자리</b>입니다.');
      story.push('기혼이시므로 자녀 자리를 그대로 펼쳐 읽습니다. 태어난 시간 자리는 <b>' + (hasH ? pKoOf(h) + '(' + h.stage + ')' : '시간 미상') + '</b>이고, ' +
        (hasH ? '그 자리에 <b>' + godPlain(h.bGod) + '의 기운</b>이 앉아 있습니다. ' + trait : '시간을 몰라 자녀의 기질까지는 단정하지 않습니다.') + ' ' + stageTxt);
      story.push('자녀의 별은 겉으로 <b>' + vis + '개</b>, 속까지 세면 <b>' + all + '자리</b>입니다. ' +
        (vis === 0 && all > 0 ? '겉으로 드러나지 않고 속에만 있습니다. 그래서 인연이 늦거나 표현이 서툴러 서운함이 쌓이기 쉽습니다. <b>대신 한 번 이어지면 깊게 갑니다.</b>'
          : vis === 0 ? '자녀의 별이 거의 없습니다. 인연이 늦거나 거리를 두고 지내게 됩니다. <b>늦게 오는 인연을 재촉하지 마십시오.</b>'
            : all >= 3 ? '자녀의 별이 많습니다. 자녀로 인한 걱정도 많고, 자녀에게 재산이 나가는 구조입니다. <b>미리 선을 정해 두십시오.</b>'
              : '자녀와의 인연이 분명합니다. 한두 명의 인연이 깊게 이어집니다.'));
      story.push((chung ? '자녀 자리에 <b>부딪히는 기운</b>이 걸려 있습니다. 자녀가 자라면서 거리가 벌어지고, 유학·독립·외지 생활이 빠릅니다. ' +
        '이것은 서운함이 아니라 <b>배려</b>입니다. 함께 사는 것보다 각자의 생활을 존중하는 편이 관계가 오래갑니다.'
        : hap ? '자녀 자리에 <b>맞물리는 기운</b>이 걸려 있습니다. 자녀와 붙어 지내는 힘이 강해, 커서도 곁에 두고 손주까지 보게 됩니다. ' +
          '다만 <b>자녀의 생활에 깊이 들어가면 답답해합니다.</b>'
          : '자녀 자리에 특별한 충돌이 없습니다. 크게 부딪히지 않는 대신 <b>무관심해지기 쉽습니다.</b> 먼저 연락하고 먼저 물어보십시오.') +
        (gong ? ' 또 이 자리가 비어 있어(공망) <b>자녀와의 인연이 늦거나 거리를 두게 됩니다.</b>' : ''));
      story.push(timing.length ? '자녀로 인해 집안이 실제로 움직이는 해는 <b>' + timing.slice(0, 3).map(function (s) { return s.year + '년(' + s.ko + ')'; }).join(', ') + '</b>입니다. ' +
        '이 해에 자녀의 진로·결혼·독립이 정해집니다. <b>그때는 결정을 자녀에게 넘기고 당신은 뒤에서 받쳐 주는 역할</b>이 맞습니다.'
        : '가까운 12년 안에 자녀 자리를 크게 흔드는 해가 없습니다. 지금은 <b>조용히 쌓아 주는 때</b>입니다.');
      story.push('자녀에게 가장 필요한 것은 돈이 아니라 <b>당신의 기술과 태도</b>입니다. 말로 가르치면 잊고, <b>일하는 모습을 보여 주면 평생 남습니다.</b> ' +
        '자녀 문제로 서운할 때는 따지지 말고 <b>한 번만 물어보고 기다리십시오.</b>');
    } else {
      verdict = '지금은 자녀 자리가 실제 자녀로 열려 있지 않습니다. 그 자리는 <b>당신의 말년·재주·투자</b>로 먼저 쓰이고 있습니다. ' +
        '결혼을 하시면 이 자리가 자녀로 열립니다.';
      story.push('자식운은 결혼 여부에 따라 달라집니다. <b>결혼하지 않으면 자녀 자리(태어난 시간)는 실제 자녀로 열리지 않고</b>, 본인의 말년·일·재주로만 쓰입니다. ' +
        '그래서 지금 자녀 걱정보다 <b>내 재주와 일을 키우는 데 집중하는 것</b>이 이 사주에 맞습니다.' +
        (marital ? '' : ' 결혼 여부가 입력되지 않아, 두 경우를 나누어 풀어 드립니다.'));
      story.push('<b>아이를 낳아 기르면 이 자리가 켜지고, 낳지 않으면 아무리 무거운 기운이 앉아 있어도 나에게는 닿지 않습니다.</b> ' +
        '산에 들어가면 세상의 소음이 들리지 않는 것과 같습니다. 자식 자리는 자식이 있을 때만 작동하는 스위치입니다. ' +
        '그래서 지금은 이 자리를 <b>내 말년과 재주를 키우는 데 쓰고</b>, 결혼과 자녀가 생기면 그때 이 자리의 기운이 실제로 켜집니다.');
      story.push('<b>만약 결혼을 하셨거나 앞으로 결혼을 하신다면</b>, 자녀 자리 기준으로 자녀는 이런 성향과 인연으로 들어옵니다. ' +
        '자녀 자리는 <b>' + (hasH ? pKoOf(h) + '(' + h.stage + ')' : '시간 미상') + '</b>이고 ' + (hasH ? '그 자리에 <b>' + godPlain(h.bGod) + '의 기운</b>이 앉아 있습니다. ' + trait + ' ' + stageTxt : '시간을 몰라 기질까지는 단정하지 않습니다.'));
      story.push('자녀의 별은 겉으로 <b>' + vis + '개</b>, 속까지 세면 <b>' + all + '자리</b>입니다. ' +
        (all === 0 ? '결혼 후에도 인연이 늦게 옵니다. <b>늦게 오는 인연일수록 깊으니 재촉하지 마십시오.</b>'
          : vis === 0 ? '겉으로 드러나지 않고 속에만 있습니다. 결혼 후에도 자녀 인연이 늦거나 표현이 서툴러 서운함이 쌓이기 쉽습니다. <b>대신 한 번 이어지면 깊게 갑니다.</b>'
            : all >= 3 ? '자녀의 별이 많습니다. 결혼 후 자녀로 인한 걱정도 많고, 자녀에게 재산이 나가는 구조입니다. <b>미리 선을 정해 두십시오.</b>'
              : '결혼 후 자녀와의 인연이 분명하게 이어집니다. 한두 명의 인연이 깊게 이어집니다.') +
        (chung ? ' 자녀 자리에 <b>부딪히는 기운</b>이 있어 자녀가 자라며 거리가 벌어지고, 유학·독립이 빠릅니다. <b>붙잡기보다 각자의 생활을 존중하는 편</b>이 오래 갑니다.'
          : hap ? ' 자녀 자리에 <b>맞물리는 기운</b>이 있어 커서도 곁에 두고 손주까지 보게 됩니다. 다만 <b>자녀의 생활에 깊이 들어가면 답답해합니다.</b>'
            : ' 자녀 자리에 특별한 충돌이 없습니다. 크게 부딪히지 않는 대신 <b>무관심해지기 쉽습니다.</b>'));
      story.push(timing.length ? '결혼 후 자녀로 인해 집안이 움직이는 해는 <b>' + timing.slice(0, 3).map(function (s) { return s.year + '년(' + s.ko + ')'; }).join(', ') + '</b>입니다. ' +
        '이 해에 자녀의 진로·결혼·독립이 정해집니다.' : '결혼 후 자녀 자리를 흔드는 해는 <b>' + (dchild ? dchild.fromYear + '년' : '12년 뒤') + '</b>입니다.');
    }
    var key = married
      ? (chung ? '자녀와의 거리는 <b>서운함이 아니라 배려</b>입니다. 붙잡는 순간 관계가 끊어지고, 놓아 주는 순간 평생 이어집니다.'
        : '자녀에게 남길 것은 <b>재산이 아니라 일하는 태도</b>입니다. 돈으로 채우면 5년, 태도로 채우면 평생 남습니다.')
      : '<b>결혼이 자녀 인연의 문을 엽니다.</b> 그 전까지 자녀 자리는 당신의 재주와 말년을 키우는 곳으로 쓰이고 있습니다.';
    var branchTbl = '<table class="bk-tbl" style="margin-top:1mm"><thead><tr><th style="width:16mm">구분</th><th>이 리포트가 읽는 방식</th></tr></thead><tbody>' +
      '<tr><th>기혼</th><td>배우자 자리(일)와 자녀 자리(시)를 이어 <b>실제 자녀로</b> 풀어 읽습니다. 자녀의 기질·관계·독립 시기를 그대로 짚습니다.</td></tr>' +
      '<tr><th>미혼</th><td>자녀 자리는 아직 열리지 않습니다. <b>말년·재주·투자</b>로 쓰이고, 결혼 후에 자녀로 발현됩니다. <b>결혼 시점이 인연의 문을 엽니다.</b></td></tr>' +
      '</tbody></table><p class="bk-note" style="margin-top:1.6mm">이 사주는 <b>' + (married ? '기혼' : (marital ? marital : '결혼 여부 미확인')) + '</b>' + ((married || marital) ? '으로 확인되어 ' : '이라 ') +
      (married ? '<b>왼쪽(기혼)</b> 기준으로 읽었습니다.' : '<b>오른쪽(미혼)</b> 기준으로 읽고, 결혼 시의 모습을 함께 담았습니다.') + '</p>';
    var whenRows = married && timing.length ? '<div class="bk-ch" style="font-size:10pt;margin-top:1mm"><span class="n" style="width:6mm;height:6mm;font-size:8.6pt">時</span>자녀로 집안이 움직이는 해</div>' +
      '<table class="bk-when"><tbody>' + timing.slice(0, 3).map(function (s) {
        return '<tr><th>' + s.year + '년</th><td>' + s.ko + ' · ' + (star.indexOf(s.sGod) >= 0 || star.indexOf(s.bGod) >= 0 ? '자녀의 별이 들어오는 해' : '자녀 자리가 흔들리는 해') + '</td><td>' +
          (s.year <= CF.nowYear + 2 ? '자녀의 진로·결혼·독립이 이때 정해집니다. 결정은 자녀에게 넘기십시오.' : '미리 자녀와 방향을 이야기해 두면 이 해가 편합니다.') + '</td></tr>';
      }).join('') + '</tbody></table>' : '';
    return page2(ctx, {
      title: '자식·자녀 인연 — 시주로 보는 자녀운', no: 10, rules: rules, chips: chips, verdict: verdict, story: story, key: key,
      after: (married ? '' : branchTbl),
      keep: [(married ? '자녀에게 기술과 태도를 보여 주기' : '재주·일·노후 설계에 먼저 집중'), '가족 모임을 정기적으로', '자녀 결정은 자녀에게 넘기기'],
      avoid: ['자녀에게 재산을 미리 다 주기', '자녀와의 서운함을 쌓아 두기', '결혼 전 자녀 문제로 조급해하기']
    });
  }

  /* ── ⑪ 부모·집안 ───────────────────────────────────────── */
  function secParent(ctx) {
    var CF = ctx.CF, y = pOf(CF, '년'), m = pOf(CF, '월'), gc = (CF.D && CF.D.godCount) || {};
    var ins = (gc['정인'] || 0) + (gc['편인'] || 0), jae = (gc['정재'] || 0) + (gc['편재'] || 0);
    var rules = [
      '【집안】 년주 <b>' + (y ? pKoOf(y) : '—') + '</b>(' + (y ? y.sGod + '·' + y.bGod : '') + ') · 월주 <b>' + (m ? pKoOf(m) : '—') + '</b>(' + (m ? m.sGod + '·' + m.bGod : '') + ')',
      '【어머니】 인성 <b>' + ins + '개</b> · ' + (whereGod(CF, '인성').join('·') || '겉으로 없음'),
      '【아버지】 재성 <b>' + jae + '개</b> · ' + (whereGod(CF, '재성').join('·') || '겉으로 없음'),
      '【공망】 ' + (['년', '월'].filter(function (k) { return isGong(CF, k); }).map(function (k) { return k + '주'; }).join('·') || '없음')
    ];
    var verdict = ins >= 2 ? '어머니의 영향이 오래 남는 사주입니다. <b>배움과 문서로 보호받는 힘</b>이 있습니다.'
      : ins === 0 ? '보호가 얇아 <b>일찍부터 스스로 서야 했던 환경</b>입니다. 그 힘이 지금의 생존력입니다.'
        : '부모의 도움은 한 갈래로 분명합니다. <b>결정적인 순간에만 들어옵니다.</b>';
    var story = [
      '부모와 집안은 태어난 해와 달 두 자리로 봅니다. 이 사주는 집안의 결이 <b>' + (y ? y.bKo : '—') + '</b>, 부모 세대의 결이 <b>' + (m ? m.bKo : '—') + '</b>입니다. ' +
        '어머니의 별은 <b>' + ins + '개</b>, 아버지의 별은 <b>' + jae + '개</b>입니다. ' +
        (ins === 0 ? '어머니의 별이 겉으로 없습니다. 정서적으로 거리가 있거나, 일찍부터 스스로 서야 했던 환경입니다. <b>그 빈자리가 지금의 독립심</b>입니다.'
          : ins >= 2 ? '어머니의 영향이 오래 남습니다. 배움·집·문서로 보호받는 힘이 있습니다.'
            : '어머니의 인연은 한 갈래로 분명합니다. 곁에 기대기보다 스스로 서는 힘으로 바뀌었고, <b>결정적인 순간에만 도움이 들어옵니다.</b>'),
      (jae === 0 ? '아버지의 별이 없습니다. 아버지와의 인연이 멀거나 집을 오래 비우는 환경이었습니다. <b>그 빈자리는 돈을 직접 벌어야 한다는 기준</b>으로 남았습니다.'
        : jae === 1 ? '아버지의 별은 한 자리에만 앉아 있습니다. 인연이 넓게 퍼지기보다 <b>한두 번의 결정적인 장면</b>으로 남습니다.'
          : '아버지의 별이 넓게 퍼져 있습니다. 아버지의 영향이 집안·직장·내 자리까지 닿아, <b>일과 돈을 다루는 방식을 아버지에게서 배웠습니다.</b>'),
      '형제는 <b>형제의 기운 ' + ((CF.D.godCount['비견'] || 0) + (CF.D.godCount['겁재'] || 0)) + '개</b>로 봅니다. ' +
        (((CF.D.godCount['비견'] || 0) + (CF.D.godCount['겁재'] || 0)) >= 2 ? '형제나 형제 같은 친구가 많고, 어려울 때 실제로 손을 내미는 사람이 있습니다. 다만 <b>재산 문제로 한 번 다툽니다.</b>'
          : ((CF.D.godCount['비견'] || 0) + (CF.D.godCount['겁재'] || 0)) === 1 ? '형제 인연이 한 갈래로 분명합니다. 의지할 사람은 한 명이지만 그 한 명이 오래 갑니다.'
            : '형제의 도움이 적고 집안 부담을 혼자 지는 구조입니다. <b>그래서 돈 문제는 문서로 끊어 두셔야 합니다.</b>') +
        ' 부모의 살림은 아버지의 별(재성) ' + jae + '개로 보면 ' + (jae >= 2 ? '넉넉했거나 집안에 돈이 도는 편이었습니다.' : jae === 1 ? '한때는 넉넉했지만 오래 이어지지 않았습니다.' : '넉넉하지 않아 일찍 돈의 무게를 알았습니다.'),
      '부모 복은 영원하지 않습니다. 이 사주는 <b>지금부터는 내가 집안을 떠받치는 쪽</b>으로 바뀝니다. ' +
        '부모의 재산·의료·간병은 형제와 <b>문서로 정리</b>하십시오. 말로 정하면 반드시 다툽니다.',
      '부모와의 시간은 <b>남은 시간으로 계산</b>하십시오. 올해 안에 한 번은 부모가 원하는 것을 먼저 물어보는 자리를 만드십시오. 그 한 번이 오래 남습니다.'
    ];
    return page2(ctx, {
      title: '부모·집안 인연', no: 11, rules: rules, verdict: verdict, story: story,
      key: '부모 복은 <b>받는 시기에서 주는 시기로 넘어갑니다.</b> 재산과 의료는 반드시 문서로 정리하십시오. 말로 정하면 다툽니다.',
      keep: ['부모 재산·의료는 형제와 문서로', '부모와의 시간을 정해 두기'],
      avoid: ['형제 간 구두 약속', '부모 재산을 담보로 한 사업']
    });
  }

  /* ── ⑫ 건강·체질 ───────────────────────────────────────── */
  function secHealth(ctx) {
    var CF = ctx.CF, cnt = elCnt(CF), D = CF.D;
    var order = [0, 1, 2, 3, 4].sort(function (a, b) { return cnt[a] - cnt[b]; });
    var weak = order.slice(0, 2), over = order.slice(-1)[0];
    var jk = (CF.JK && CF.JK.name) || '';
    var cur = nowDaeun(CF);
    var rules = [
      '【조후】 ' + jk + ' · ' + ((CF.JK && CF.JK.temp) || '') + ' → ' + (/(한)/.test(jk) ? '한습(냉) 체질' : /(조|열)/.test(jk) ? '조열(열) 체질' : '조습(습) 체질'),
      '【오행 편중】 가장 얇은 <b>' + weak.map(function (i) { return EL_NAME[i] + ' ' + cnt[i]; }).join('·') + '</b> / 넘치는 <b>' + EL_NAME[over] + ' ' + cnt[over] + '</b>',
      '【장부 배속】 ' + weak.map(function (i) { return EL_NAME[i] + ' → ' + EL_ORGAN[i]; }).join(' · '),
      '【주의 구간】 ' + ((CF.daeun || []).filter(function (d) {
        var a0 = (new Date()).getFullYear() - CF.R.solar.y + 1;
        return d.toAge >= a0 && d.fromAge <= a0 + 25 && (d.roleB === '기신' || d.roleB === '구신');
      }).slice(0, 2).map(function (d) { return '<b>' + d.fromAge + '~' + d.toAge + '세(' + d.fromYear + '~)</b>'; }).join(' · ') || '가까운 25년 안에 두드러진 구간 없음')
    ];
    var chips = ['조후 ' + jk, '얇은 ' + EL_NAME[weak[0]], '넘침 ' + EL_NAME[over], '현재 ' + (cur ? cur.ko : '—')];
    var hot = /(열|조)/.test(jk);
    var verdict = hot ? '몸에 열이 많고 물기가 부족한 체질입니다. <b>데우면 더 타고, 식혀야 삽니다.</b>'
      : '몸이 차고 습한 체질입니다. <b>데우지 않으면 소화기와 허리부터 무너집니다.</b>';
    var story = [
      '이 사주는 ' + (hot ? '열이 많고 건조한' : '차고 습한') + ' 몸으로 태어났습니다. ' +
        (hot ? '더위에 강한 대신 열을 받으면 혈압이 오르고 잠이 얕아집니다. 찬물·냉방·그늘이 약이 됩니다.'
          : '추위에 약한 대신 열을 받으면 오래 갑니다. 따뜻한 물·햇볕·온돌이 약이 됩니다.') +
        ' 그래서 같은 병도 ' + (hot ? '여름과 불의 기운이 강한 달에 먼저 옵니다.' : '겨울과 물의 기운이 강한 달에 먼저 옵니다.'),
      '가장 얇은 기운은 <b>' + weak.map(function (i) { return EL_PLAIN[i]; }).join('·') + '</b>입니다. 몸에서는 <b>' + weak.map(function (i) { return EL_ORGAN[i]; }).join(', ') + '</b>' + josa(EL_ORGAN[weak[weak.length - 1]], '이', '가') + ' 먼저 신호를 보냅니다. ' +
        (cnt[weak[0]] === 0 ? '아예 없는 기운이라 평소에 의식적으로 채워야 합니다.' : '수치가 낮아 계절이 바뀔 때 먼저 흔들립니다.') +
        ' 반대로 <b>' + EL_PLAIN[over] + '</b>이 넘칩니다. 그 기운이 몸에서 도는 자리(혈액·체액·근육)가 피곤해집니다.',
      '지금 ' + (cur ? '<b>' + cur.ko + '</b> 구간' : '첫 구간') + '은 ' + (cur ? roleLine(cur.roleB) : '') + ' ' +
        (cur && (cur.roleB === '기신' || cur.roleB === '구신') ? '<b>이 구간에 검진을 미루면 회복이 늦습니다.</b> 혈압·혈당·허리부터 1년에 한 번 확인하십시오.'
          : '평소의 리듬을 지키면 크게 흔들리지 않습니다. 그래도 40대 이후부터는 1년에 한 번 검진하십시오.'),
      '몸의 신호는 구체적으로 이렇게 옵니다 — ' + (/(한)/.test(jk) ? '<b>손발이 차고, 아침에 일어나기 힘들며, 기름진 음식 뒤에 더부룩합니다.</b> 허리와 무릎이 시리고, 밤에 화장실을 자주 갑니다.'
        : '<b>얼굴과 목이 달아오르고, 잠이 얕으며, 입이 마릅니다.</b> 혈압이 오르내리고, 스트레스를 받으면 위가 먼저 놀랍니다.') +
        ' 계절로는 ' + (/(한)/.test(jk) ? '겨울과 이른 봄, 비 오는 날' : '여름과 건조한 날') + '에 먼저 흔들립니다. 그때는 무리한 일정을 잡지 마십시오.',
      '처방은 어렵지 않습니다. ' + (hot ? '<b>찬 음식과 냉방을 줄이고, 물을 자주 마시고, 밤 12시 전에 눕는 것</b>이 가장 큰 약입니다.'
        : '<b>찬 음식과 냉방을 끊고, 배와 허리를 데우고, 아침 햇볕을 15분 쬐는 것</b>이 가장 큰 약입니다.') +
        ' 건강 이야기는 참고이며, 이상이 느껴지면 반드시 병원에서 확인하십시오.'
    ];
    return page2(ctx, {
      title: '건강·체질 — 몸이 먼저 보내는 신호', no: 12, rules: rules, chips: chips, verdict: verdict, story: story,
      key: (hot ? '열을 식히는 생활이 곧 재산입니다. <b>밤 12시 이후의 일은 몸에서 먼저 청구서가 옵니다.</b>'
        : '몸을 데우는 생활이 곧 재산입니다. <b>찬 음식 한 잔이 다음 10년의 체력을 바꿉니다.</b>'),
      keep: [hot ? '물 자주 마시고 냉방 줄이기' : '배·허리 데우고 아침 햇볕', '1년에 한 번 혈압·혈당·허리 검진', '잠은 12시 전에'],
      avoid: [hot ? '과음·과열 환경·새벽 작업' : '찬 음식·냉방·맨몸으로 찬 바닥', '검진 미루기', '몸이 보내는 신호를 무시하기']
    });
  }

  /* ── ⑬ 이사·주거·개운 ──────────────────────────────────── */
  function secMove(ctx) {
    var CF = ctx.CF, D = CF.D;
    var age = (new Date()).getFullYear() - ctx.r.solar.y + 1;
    var cur = nowDaeun(CF);
    var grp = cur ? (G()[cur.sGod] === '식상' ? '확장' : G()[cur.sGod] === '재성' ? '축소' : (G()[cur.sGod] === '인성' ? '문서' : '정리')) : '정리';
    var typeTxt = grp === '확장' ? '활동 환경이 커지는 이사 — 더 넓은 집·큰 상권·사업장 확장'
      : grp === '축소' ? '환경이 줄어드는 이사 — 팔고 작은 곳으로, 버티면 더 새어 나갑니다'
        : grp === '문서' ? '문서 때문에 나오는 이동 — 매매·등기·권리 취득'
          : '정리하는 이동 — 살던 곳을 정돈하고 다음 자리를 준비하는 때';
    var yB = pOf(CF, '년'), hB = pOf(CF, '시');
    var hits = [];
    for (var k = 0; k < 8; k++) {
      var yy = CF.nowYear + k;
      var c = computeSaju({ y: yy, m: 6, d: 15, h: 12, mi: 0, hourUnknown: true, lateZi: false });
      var clashY = yB && yB.branch != null && ((c.yB - yB.branch + 12) % 12 === 6);
      var clashH = hB && hB.branch != null && ((c.yB - hB.branch + 12) % 12 === 6);
      if (clashY || clashH) hits.push({ y: yy, who: clashY && clashH ? '집안·문서 자리 함께' : clashY ? '집안(뿌리) 자리' : '문서·말년 자리', ko: STEM_KO[c.yS] + BRANCH_KO[c.yB] });
    }
    var rules = [
      '【대운】 ' + (cur ? cur.fromAge + '~' + cur.toAge + '세 ' + cur.ko + '(' + cur.sGod + ') → 이사 성격 <b>' + grp + '</b>' : '첫 구간'),
      '【자극】 년지 ' + (yB ? yB.bKo : '—') + ' · 시지 ' + (hB ? hB.bKo : '—') + ' → 충하는 해: ' + (hits.map(function (h) { return h.y; }).join('·') || '없음'),
      '【방향】 용신 ' + EL_NAME[(CF.Y && CF.Y.yong)] + ' ' + (EL_DIR_DEF[CF.Y.yong] || '') + ' · 색 ' + (EL_COLOR_DEF[CF.Y.yong] || '')
    ];
    var verdict = '지금 10년은 <b>' + typeTxt + '</b>입니다.' + (hits.length ? ' 실제로 움직이는 해는 <b>' + hits[0].y + '년</b>입니다.' : ' 가까운 8년 안에 이사를 여는 자극이 없어 지금은 자리를 지키는 편이 낫습니다.');
    var story = [
      '이사는 마음먹어서 되는 일이 아니라 <b>자극이 오는 해</b>에 이뤄집니다. 집안 자리와 문서 자리가 흔들리는 해에 계약·매매·등기가 실제로 움직입니다. ' +
        '이 사주는 ' + (hits.length ? '<b>' + hits.slice(0, 2).map(function (h) { return h.y + '년'; }).join('·') + '</b>이 그 자리입니다.' : '가까운 8년 안에 그 자극이 없습니다.'),
      ((CF.sinsal || []).some(function (x) { return x.name === '역마' && x.at && x.at.length; }) ? '이 사주에는 <b>역마</b>가 있어 한곳 정착보다 <b>이동·외지·출장형</b>이 맞습니다. 집을 크게 사서 묶이기보다, 필요할 때 옮길 수 있는 형태가 안전합니다. ' : '이 사주는 <b>역마가 없어 한곳 정착형</b>입니다. 이사보다 같은 권역에서 자리를 키우는 쪽이 남습니다. ') +
        '지금 10년은 <b>' + typeTxt + '</b>입니다. ' + (grp === '확장' ? '몸을 넓히는 때라 이사·확장이 맞습니다. 다만 <b>빌린 돈으로 넓히면 2년 뒤에 눌립니다.</b>'
        : grp === '축소' ? '줄이는 때라 팔고 작은 곳으로 옮기는 것이 맞습니다. <b>버티면 더 새어 나갑니다.</b>'
          : grp === '문서' ? '매매·등기로 움직이는 때입니다. <b>권리관계를 먼저 확인하고 계약하십시오.</b>'
            : '정리하는 때입니다.'),
      '태어난 집 주변은 <b>' + (yB ? BR_IMG[yB.branch] : '평지') + '</b>의 물상이었고, 지금 사는 곳도 ' + (hB ? BR_IMG[hB.branch] : '평지') + ' 쪽 성질이 강합니다. ' +
        '이 사주는 <b>' + (/한/.test(CF.JK && CF.JK.name) ? '볕이 들고 물기가 적은 언덕·남향' : '물이나 그늘이 가까운 평지') + '</b>가 몸에 맞습니다. ' +
        '계곡·절벽처럼 물이 급하게 흐르는 곳, 큰 도로가 정면으로 꽂히는 집은 피하십시오.',
      '집을 고를 때는 방향을 보십시오. 이 사주는 <b>' + (EL_DIR_DEF[CF.Y.yong] || '') + '</b>이 열린 집이 약이 되고, ' +
        '반대 방향이 정면으로 열린 집은 고달픕니다. 아파트라 고를 수 없으면 <b>그 방향이 막힌 집</b>이 무난합니다. ' +
        '물(배수)은 ' + (EL_DIR_DEF[CF.Y.yong] || '') + '으로 빠져야 돈이 지켜집니다.',
      '이사 전에는 순서를 지키십시오. 등기부·건축물대장의 권리관계를 먼저 뽑고, 잔금 일정과 취득세·양도세를 함께 계산하고, 전입·주소 변경 서류를 한 장에 적어 순서대로 옮기십시오. ' +
        '<b>이사 후 3개월은 현금을 넉넉히 남겨 두셔야 합니다.</b> 집이 바뀌는 해에는 예상 밖 지출이 반드시 붙습니다.'
    ];
    var whenRows = hits.slice(0, 4).map(function (h) {
      return '<tr><th>' + h.y + '년</th><td>' + h.ko + ' · ' + h.who + '</td><td>이사·매매·등기·주소가 실제로 움직이는 해. 가계약 전에 등기부와 잔금 일정을 먼저 확인하십시오.</td></tr>';
    }).join('');
    return page2(ctx, {
      title: '이사·주거·개운 — 어디로, 언제, 무엇을 바꾸는가', no: 13, rules: rules, verdict: verdict, story: story,
      whenHtml: whenRows ? '<table class="bk-when"><tbody>' + whenRows + '</tbody></table>' : '',
      key: (hits.length ? '<b>' + hits[0].y + '년 — 이사는 가야 합니다.</b> 그 전 6개월에 <b>권리관계와 현금</b>을 정리해 두지 않으면 좋은 자리를 놓칩니다. 올해와 ' + (hits[0].y - 1) + '년은 <b>참아야 합니다.</b>'
        : '지금은 <b>옮기는 해가 아닙니다.</b> 자리를 지키며 다음 자극을 기다리는 것이 이 사주에 맞습니다.'),
      keep: ['등기부·건축물대장 먼저 확인', '이사 후 3개월 현금 확보', '용신 방향·색으로 집 고르기'],
      avoid: ['부딪히는 해의 무리한 확장', '권리관계 확인 없는 가계약', '배수 방향이 반대로 열린 집']
    });
  }

  /* ── ★ 핵심 감별 포인트 — 이 원국에서 가장 결정적인 3가지 ── */
  function keyPoints(ctx) {
    var CF = ctx.CF, out = [];
    var jk = (CF.JK && CF.JK.name) || '';
    var cnt = elCnt(CF), order = [0, 1, 2, 3, 4].sort(function (a, b) { return cnt[a] - cnt[b]; });
    var w0 = order[0], o0 = order[4];
    /* 1. 체질·조후 — 인생 전체를 관통하는 급한 곳 */
    out.push({
      t: '체질의 급한 곳 — ' + EL_PLAIN[w0] + '(' + EL_HAN[w0] + ') 결핍',
      s: '몸과 판단의 급한 곳은 <b>' + EL_PLAIN[w0] + '</b>입니다. ' + (/한/.test(jk) ? '몸이 차서 ' : /(열|조)/.test(jk) ? '몸에 열이 많아 ' : '물기가 많아 ') +
        EL_ORGAN[w0] + '이(가) 먼저 신호를 보냅니다. <b>이 한 곳을 채우면 10년의 컨디션이 달라집니다.</b>'
    });
    /* 2. 판이 바뀌는 해 — 대운 교체·충 */
    var chg = (CF.daeun || []).filter(function (d) { return d.fromYear >= CF.nowYear - 1; })[0];
    var clash = (CF.daeun || []).filter(function (d) { return d.toYear >= CF.nowYear && (d.rels || []).some(function (r) { return r.type === '충'; }); })[0];
    if (chg) {
      out.push({
        t: '판이 바뀌는 해 — ' + chg.fromYear + '년(' + chg.fromAge + '세) ' + chg.ko,
        s: '<b>' + chg.fromYear + '년</b>에 10년 흐름이 바뀝니다. 그때 이사·이직·가족 구성 중 하나가 반드시 움직입니다. ' +
          '<b>바뀌기 1년 전에 현금과 서류를 정리해 두십시오.</b> 준비한 사람만 새 판을 탑니다.'
      });
    } else if (clash) {
      out.push({
        t: '흔들리는 구간 — ' + clash.fromAge + '~' + clash.toAge + '세',
        s: '지금 구간에 <b>충</b>이 걸려 있습니다. <b>몸·가족·직장 중 하나는 반드시 흔들립니다.</b> 막으려 하지 말고 무엇을 지킬지 먼저 정하십시오.'
      });
    }
    /* 3. 비어 있는 별 — 인생의 숙제 */
    var absent = absentGods(CF);
    var keyAbs = absent.filter(function (n) { return ['정관', '편관', '정재', '편재', '정인', '편인', '식신', '상관'].indexOf(n) >= 0; }).slice(0, 2);
    if (keyAbs.length) {
      out.push({
        t: '비어 있는 별 — ' + keyAbs.join('·'),
        s: keyAbs.map(function (n) { return ABSENT_WORK[n] || ''; }).filter(Boolean).join(' ') + ' <b>이것이 평생의 숙제이고, 동시에 남들이 못 따라오는 무기</b>입니다.'
      });
    }
    /* 4. 올해의 결정타 */
    var s0 = seunNow(CF, 0);
    var r0 = ((CF.seun || []).filter(function (x) { return x.year === s0.y; })[0] || {}).role || '';
    out.push({
      t: '올해 ' + s0.y + '년 — ' + s0.ko + '(' + s0.god + '·' + s0.godB + ')',
      s: (r0 === '용신' || r0 === '희신' ? '<b>올해가 움직일 때입니다.</b> 미뤄 둔 일을 시작하면 남습니다. 6개월 안에 하나를 끝내십시오.'
        : r0 === '기신' ? '<b>올해는 지킬 때입니다.</b> 확장하면 손실로 돌아옵니다. 현금·건강·신용을 지키면 내년에 판이 열립니다.'
          : r0 === '구신' ? '<b>올해는 결정을 서두르면 안 됩니다.</b> 조건을 다듬고 사람을 정리하는 해입니다.'
            : '<b>올해는 하던 일을 깊게 파는 해입니다.</b> 새 일보다 익숙한 일에서 값이 오릅니다.')
    });
    return out.slice(0, 3);
  }
  function keyPointCard(ctx) {
    var ks = keyPoints(ctx);
    if (!ks.length) return '';
    return '<div class="bk-kp"><div class="kh"><i>★</i>명운사주 핵심 감별 포인트 — 이 사주에서 가장 결정적인 세 가지</div>' +
      ks.map(function (k, i) {
        return '<div class="kr"><span class="n">' + (i + 1) + '</span><div><b>' + k.t + '</b><p>' + k.s + '</p></div></div>';
      }).join('') + '</div>';
  }

  /* ── ★ 핵심 감별 — 한 장 진단 (표지·요약 다음) ─────────── */
  function keyPage(ctx) {
    var ks = keyPoints(ctx);
    var CF = ctx.CF, s0 = seunNow(CF, 0), cur = nowDaeun(CF);
    var inner = ch('핵심 감별 — 이 사주에서 절대 놓치면 안 되는 세 가지', '★');
    inner += '<p class="bk-p" style="font-size:9.6pt">같은 여덟 글자도 어디에 쓰이느냐에 따라 칼이 되고 보석이 됩니다. 이 원국에서 <b>가장 결정적인 세 가지</b>만 먼저 못을 박아 두겠습니다. 뒤의 모든 장은 이 세 가지를 풀어 쓴 것입니다.</p>';
    inner += '<div class="bk-kp big">' +
      ks.map(function (k, i) {
        return '<div class="kr"><span class="n">' + (i + 1) + '</span><div><b>' + k.t + '</b><p>' + k.s + '</p></div></div>';
      }).join('') + '</div>';
    inner += '<div class="bk-key"><div class="k">★ 한 문장으로</div><p>' + strip(ctx.M && ctx.M.oneLine || '') + '</p></div>';
    inner += '<div class="bk-two"><div class="bk-box"><h6>지금 사주가 시키는 일</h6><ul>' +
      '<li>' + (cur ? '<b>' + cur.fromAge + '~' + cur.toAge + '세 ' + cur.ko + '</b> 구간의 기운을 거스르지 않기' : '첫 구간의 기운을 거스르지 않기') + '</li>' +
      '<li>' + (s0.god === '정관' || s0.god === '편관' ? '직책·계약·시험을 상반기에 확정하기' : s0.god === '정재' || s0.god === '편재' ? '수금·정산을 달마다 확인하기' : s0.god === '식신' || s0.god === '상관' ? '내 재주를 밖으로 꺼내 보이기' : '배움·문서·자격을 하나 더 갖추기') + '</li>' +
      '<li>몸의 급한 곳(' + EL_ORGAN[[0,1,2,3,4].sort(function(a,b){return elCnt(CF)[a]-elCnt(CF)[b];})[0]] + ')을 오늘부터 돌보기</li></ul></div>' +
      '<div class="bk-box avoid"><h6>절대 하지 말 것</h6><ul>' +
      '<li>' + (cur && (cur.roleB === '기신' || cur.roleB === '구신') ? '이 구간의 <b>무리한 확장과 보증</b>' : '<b>판이 바뀌는 해의 무리한 확장과 보증</b>') + '</li>' +
      '<li>사람에게 나가는 돈(대여·보증·지인 사업)</li>' +
      '<li>검진을 미루는 것</li></ul></div></div>';
    var cards = '';
    for (var k = 0; k < 3; k++) {
      var sk = seunNow(CF, k);
      var rk = ((CF.seun || []).filter(function (x) { return x.year === sk.y; })[0] || {}).role || '';
      cards += '<div' + (k === 0 ? ' class="now"' : '') + '><b>' + sk.y + '년</b><span>' + sk.ko + ' · ' + godFlavor(sk.god) + '</span><p>' +
        (rk === '용신' || rk === '희신' ? '미뤄 둔 일을 시작하면 남는 해입니다. <b>6개월 안에 하나를 끝내십시오.</b>'
          : rk === '기신' ? '확장하면 손실로 돌아옵니다. <b>현금·건강·신용을 지키십시오.</b>'
            : rk === '구신' ? '결정을 서두르면 조건이 나빠집니다. <b>조건을 다듬는 해</b>입니다.'
              : '하던 일을 깊게 파면 값이 오릅니다.') + '</p></div>';
    }
    inner += '<div class="bk-year" style="margin-top:1mm">' + cards + '</div>';
    inner += '<p class="bk-note"><b>읽는 순서</b> — ① 이 장에서 세 가지를 잡고 ② 한눈에 보는 아홉 줄로 전체를 확인한 뒤 ③ 궁금한 분야만 골라 읽으십시오. 순서대로 읽지 않아도 결론은 같습니다.</p>';
    return section(head(ctx, ctx.docno, ctx.issued, '심층 분석 리포트') + inner);
  }

  /* ── 마무리 — Q&A·추가 질문 (당당한 확신) ─────────────── */
  function qaBlock() {
    return '<div class="bk-kp" style="margin-top:3mm"><div class="kh"><i>Q</i>무엇이든 물어보세요 — 명운사주가 끝까지 답합니다</div>' +
      '<p class="bk-p" style="margin:1.6mm 0 0;font-size:9.4pt">어떤 고민과 막막함을 안고 오셨든, <b>왜 그런지 원인부터 앞으로 어떻게 풀리는지까지</b> 명운사주가 속 시원하게 전부 밝혀 드립니다. ' +
      '이 자료에 담지 못한 개별 사정(가족·회사·병력·계약 조건)까지 짚어 드리니, 궁금한 것은 무엇이든 물어보세요.</p>' +
      '<div class="bk-mini" style="margin-top:2mm"><div><h6>24시간 AI 상담</h6><p>밤에 갑자기 궁금해도 바로 묻고 답을 들을 수 있습니다. 이 리포트의 판정 기준을 그대로 쓰는 AI 선생님이 분야별로 답합니다.</p></div>' +
      '<div><h6>1:1 전화 상담</h6><p>10분 20,000원 · 30분 40,000원 · 60분 70,000원. 가족을 함께 보면 30% 할인됩니다. myeongunsaju.com에서 바로 예약됩니다.</p></div></div></div>';
  }

  /* ── 조립 (v2.1 두 단 조판) ───────────────────────────── */
  function assemble(ctx, M, a) {
    var by = {};
    (M.topics || []).forEach(function (t) { by[t.id] = t; });
    if (!by.talent) return [];
    ctx.M = M;
    var P = [];
    P.push(cover(ctx, M));
    P.push(summary(ctx, M));
    P.push(keyPage(ctx));
    P.push(mansePage(ctx, a));
    P.push(flowPage(ctx, a));
    P.push(precisionPage(ctx));
    P.push(secTalent(ctx));
    P.push(secElement(ctx));
    P.push(secTrace(ctx));
    P.push(secPhase(ctx));
    P.push(secNow(ctx));
    P.push(secWork(ctx));
    P.push(work5Page(ctx));
    P.push(nojaPage(ctx));
    P.push(secMoney(ctx));
    P.push(secStudy(ctx));
    P.push(secLove(ctx));
    P.push(secChild(ctx));
    P.push(secParent(ctx));
    P.push(secHealth(ctx));
    P.push(secMove(ctx));
    P.push(yearsPage(ctx, a));
    P.push(closing(ctx, M));
    return P.filter(Boolean);
  }

  /* ── 한 쪽에 들어가게 다듬기 (2026-12-12) ──────────────────────────
     원국마다 문장 길이가 달라 특정 쪽이 A4 한 장을 넘는 경우가 있습니다.
     넘치면 우선순위(보조 상자 → 흐름 표 → 근거 → 긴 문단 → 마지막 문단)대로 덜어 냅니다. */
  var FIT_LIMIT = 968;   /* 271mm 안쪽 여백을 뺀 실제 높이(px) — 발자국 높이 포함 */
  function fitSection(inner) {
    try {
      var box = document.getElementById('bkFitBox');
      if (!box) {
        box = document.createElement('div');
        box.id = 'bkFitBox';
        box.style.cssText = 'position:absolute;left:-99999px;top:0;width:182mm;visibility:hidden';
        document.body.appendChild(box);
      }
      box.innerHTML = inner;
      if (box.scrollHeight <= FIT_LIMIT) { box.innerHTML = ''; return inner; }
      var order = ['extra', 'when', 'plan', 'ev', 'boxes', 'deep', 'summary2', 'month2', 'note', 'month', 'prec3', 'prec2', 'story'];
      for (var k = 0; k < order.length; k++) {
        var key = order[k];
        for (var n = 0; n < 8; n++) {
          var els = box.querySelectorAll('[data-trim="' + key + '"]');
          if (!els.length) break;
          els[els.length - 1].parentNode.removeChild(els[els.length - 1]);
          if (box.scrollHeight <= FIT_LIMIT) { var out = box.innerHTML; box.innerHTML = ''; return out; }
        }
      }
      var out2 = box.innerHTML; box.innerHTML = '';
      return out2;
    } catch (e) { return inner; }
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
      var inner = (i === 0) ? p.inner : fitSection(p.inner);
      return '<section class="a4-page bk" data-page="' + n + '">' + inner + foot(ctx, n) + '</section>';
    }).join('');
  }

  global.buildMGReportBook = buildMGReportBook;
})(window);

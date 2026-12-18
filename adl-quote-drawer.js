/* ADL Facility Services — Tailored Commercial Site Scope Side Drawer */
(function(){
  if (window.__adlQuoteDrawerLoaded) return;
  window.__adlQuoteDrawerLoaded = true;

  var inSubdir = /\/hero-concepts\//.test(location.pathname);
  var logoSrc = inSubdir ? '../adl-logo-transparent.png' : './adl-logo-transparent.png';

  var css = [
    '.aqd-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.42);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;pointer-events:none;transition:opacity .32s ease;display:flex;justify-content:flex-end;align-items:stretch;padding:16px;font-family:"Poppins",sans-serif;color:#142244;}',
    '.aqd-backdrop.is-open{opacity:1;pointer-events:auto;}',
    '.aqd-drawer{position:relative;width:min(740px,calc(100vw - 32px));max-height:calc(100vh - 32px);background:#FFFFFF;border-radius:24px;box-shadow:-24px 28px 80px rgba(15,23,42,.26),0 0 0 1px rgba(20,34,68,.06);display:flex;flex-direction:column;overflow:hidden;transform:translateX(64px) scale(.96);opacity:0;transition:transform .48s cubic-bezier(.22,1.12,.36,1),opacity .32s ease;}',
    '.aqd-backdrop.is-open .aqd-drawer{transform:translateX(0) scale(1);opacity:1;}',
    '.aqd-head{position:relative;padding:22px 26px 18px;display:flex;align-items:center;gap:14px;background:linear-gradient(135deg,#142244 0%,#284688 58%,#3B7FB8 100%);color:#FFFFFF;flex:none;}',
    '.aqd-logo-badge{width:46px;height:46px;border-radius:14px;background:#FFFFFF;padding:6px;display:grid;place-items:center;flex:none;box-shadow:0 8px 18px rgba(0,0,0,.22);}',
    '.aqd-logo-badge img{width:100%;height:100%;object-fit:contain;}',
    '.aqd-head-text{text-align:left;padding-right:38px;}',
    '.aqd-head-pill{display:inline-flex;align-items:center;gap:6px;font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#CFD661;margin-bottom:2px;}',
    '.aqd-head-pill::before{content:"";width:6px;height:6px;border-radius:50%;background:#4ADE80;}',
    '.aqd-head h2{font-size:19px;font-weight:700;color:#FFFFFF;letter-spacing:-.02em;margin:0 0 2px;}',
    '.aqd-head p{font-size:12px;color:rgba(255,255,255,.80);margin:0;}',
    '.aqd-close{position:absolute;top:16px;right:16px;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.24);background:rgba(255,255,255,.12);color:#FFFFFF;font-size:18px;line-height:1;cursor:pointer;display:grid;place-items:center;transition:background .18s,transform .18s;}',
    '.aqd-close:hover{background:rgba(255,255,255,.24);transform:rotate(90deg);}',
    '.aqd-body{display:grid;grid-template-columns:204px 1fr;flex:1;min-height:0;overflow:hidden;}',
    '.aqd-side{background:#F8FAFD;border-right:1px solid #EEF2F7;padding:18px 14px;display:flex;flex-direction:column;gap:7px;}',
    '.aqd-side-lbl{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.10em;color:#94A3B8;padding:2px 8px 6px;}',
    '.aqd-tab{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;padding:10px 11px;border:1px solid transparent;border-radius:12px;background:transparent;color:#475569;font-family:inherit;font-size:12.5px;font-weight:600;cursor:pointer;text-align:left;transition:all .18s;}',
    '.aqd-tab span{display:inline-flex;align-items:center;gap:8px;}',
    '.aqd-tab b{width:20px;height:20px;border-radius:50%;background:#E2E8F0;color:#475569;font-size:10.5px;display:grid;place-items:center;flex:none;}',
    '.aqd-tab.is-active{background:#FFFFFF;color:#142244;border-color:rgba(50,78,144,.16);box-shadow:0 4px 12px rgba(20,34,68,.06);}',
    '.aqd-tab.is-active b{background:#324E90;color:#FFFFFF;}',
    '.aqd-live-box{margin-top:auto;padding:12px;border-radius:14px;background:#FFFFFF;border:1px solid rgba(50,78,144,.12);font-size:11.5px;color:#475569;display:grid;gap:5px;}',
    '.aqd-live-box small{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#53A2C7;}',
    '.aqd-live-box strong{font-size:12.5px;color:#142244;line-height:1.3;}',
    '.aqd-track{height:5px;border-radius:999px;background:#E2E8F0;overflow:hidden;margin-top:6px;}',
    '.aqd-bar{height:100%;width:33.33%;border-radius:999px;background:linear-gradient(90deg,#324E90,#53A2C7);transition:width .35s cubic-bezier(.22,1,.36,1);}',
    '.aqd-main{padding:20px 24px;overflow-y:auto;display:flex;flex-direction:column;}',
    '.aqd-pane{display:none;animation:aqdSlide .3s cubic-bezier(.22,1,.36,1) both;}',
    '.aqd-pane.is-active{display:flex;flex-direction:column;flex:1;}',
    '@keyframes aqdSlide{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}',
    '.aqd-title{font-size:15.5px;font-weight:700;color:#142244;margin-bottom:12px;}',
    '.aqd-sec-lbl{display:block;font-size:11.5px;font-weight:600;color:#475569;margin:12px 0 7px;}',
    '.aqd-fac-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px;}',
    '.aqd-fac{position:relative;cursor:pointer;}',
    '.aqd-fac input{position:absolute;opacity:0;pointer-events:none;}',
    '.aqd-fac-card{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;border:1.5px solid #E2E8F0;background:#F8FAFC;transition:all .18s ease;}',
    '.aqd-fac-card:hover{border-color:#53A2C7;background:#FFFFFF;}',
    '.aqd-fac input:checked + .aqd-fac-card{border-color:#324E90;background:#EEF5FF;box-shadow:0 6px 16px rgba(50,78,144,.12);}',
    '.aqd-fac-card .aqd-fac-ico{width:36px;height:36px;border-radius:10px;background:#FFFFFF;color:#324E90;display:flex;align-items:center;justify-content:center;flex:none;margin-top:0;box-shadow:0 3px 8px rgba(20,34,68,.07);}',
    '.aqd-fac-card .aqd-fac-ico svg{width:18px;height:18px;display:block;flex:none;}',
    '.aqd-fac-card strong{display:block;font-size:12.5px;font-weight:700;color:#142244;line-height:1.25;}',
    '.aqd-fac-card span:not(.aqd-fac-ico){display:block;font-size:10.5px;color:#64748B;margin-top:1px;}',
    '.aqd-chips{display:flex;flex-wrap:wrap;gap:7px;}',
    '.aqd-chip{position:relative;cursor:pointer;}',
    '.aqd-chip input{position:absolute;opacity:0;pointer-events:none;}',
    '.aqd-chip span{display:inline-flex;align-items:center;padding:7px 12px;border-radius:999px;border:1px solid #E2E8F0;background:#F8FAFC;font-size:12px;font-weight:500;color:#142244;transition:all .16s ease;user-select:none;}',
    '.aqd-chip:hover span{border-color:#53A2C7;}',
    '.aqd-chip input:checked + span{background:#324E90;border-color:#324E90;color:#FFFFFF;font-weight:600;box-shadow:0 4px 10px rgba(50,78,144,.22);}',
    '.aqd-quiz{display:flex;flex-direction:column;gap:9px;}',
    '.aqd-qrow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:13px;background:#F8FAFC;border:1px solid #E2E8F0;}',
    '.aqd-qq{font-size:12px;font-weight:600;color:#142244;line-height:1.35;}',
    '.aqd-qq small{display:block;font-size:10.5px;font-weight:400;color:#64748B;margin-top:2px;}',
    '.aqd-yn-pair{display:inline-flex;gap:5px;flex:none;}',
    '.aqd-yn{position:relative;cursor:pointer;}',
    '.aqd-yn input{position:absolute;opacity:0;pointer-events:none;}',
    '.aqd-yn span{display:inline-flex;align-items:center;justify-content:center;min-width:50px;height:30px;padding:0 10px;border-radius:999px;border:1px solid #CBD5E1;background:#FFFFFF;font-size:11.5px;font-weight:700;color:#475569;transition:all .16s ease;user-select:none;}',
    '.aqd-yn.is-yes input:checked + span{background:#16A34A;border-color:#16A34A;color:#FFFFFF;box-shadow:0 4px 10px rgba(22,163,74,.25);}',
    '.aqd-yn.is-no input:checked + span{background:#142244;border-color:#142244;color:#FFFFFF;}',
    '.aqd-form{display:grid;grid-template-columns:1fr 1fr;gap:12px;}',
    '.aqd-field{display:flex;flex-direction:column;gap:5px;}',
    '.aqd-field.full{grid-column:1 / -1;}',
    '.aqd-field label{font-size:11.5px;font-weight:600;color:#475569;}',
    '.aqd-field input,.aqd-field textarea{width:100%;padding:0 12px;border:1px solid #E2E8F0;border-radius:11px;background:#F8FAFC;font-family:inherit;font-size:13px;color:#142244;outline:none;transition:border-color .18s,background .18s,box-shadow .18s;}',
    '.aqd-field input{height:40px;}',
    '.aqd-field textarea{padding:10px 12px;min-height:64px;resize:vertical;}',
    '.aqd-field input:focus,.aqd-field textarea:focus{border-color:#53A2C7;background:#FFFFFF;box-shadow:0 0 0 3px rgba(83,162,199,.14);}',
    '.aqd-foot{margin-top:auto;padding-top:16px;display:flex;align-items:center;justify-content:space-between;gap:10px;}',
    '.aqd-ghost{height:40px;padding:0 16px;border-radius:999px;border:1px solid #D1D5DB;background:#FFFFFF;color:#475569;font-family:inherit;font-size:12.5px;font-weight:600;cursor:pointer;}',
    '.aqd-ghost:hover{background:#F8FAFC;}',
    '.aqd-cta{position:relative;isolation:isolate;display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 20px 0 6px;border-radius:9999px;border:1.5px solid rgba(255,255,255,.65);background:linear-gradient(120deg,#142244 0%,#284688 38%,#3B7FB8 70%,#53A2C7 100%);color:#FFFFFF;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;box-shadow:inset 0 2px 3px rgba(255,255,255,.65),0 10px 22px -4px rgba(50,78,144,.36);transition:transform .24s ease,box-shadow .24s ease;margin-left:auto;}',
    '.aqd-cta:hover{transform:translateY(-2px) scale(1.02);box-shadow:inset 0 2px 4px rgba(255,255,255,.85),0 14px 28px -4px rgba(50,78,144,.48);}',
    '.aqd-cta-b{width:30px;height:30px;border-radius:50%;background:#FFFFFF;color:#324E90;display:grid;place-items:center;position:relative;flex:none;}',
    '.aqd-cta-b svg{width:14px;height:14px;}',
    '.aqd-cta-dot{position:absolute;top:3px;right:3px;width:6px;height:6px;border-radius:50%;background:#CFD661;border:1.5px solid #FFFFFF;}',
    '.aqd-success{display:none;text-align:center;padding:24px 12px;animation:aqdSlide .35s ease both;}',
    '.aqd-success.is-active{display:block;}',
    '.aqd-sring{width:58px;height:58px;border-radius:50%;background:#DCFCE7;color:#16A34A;display:grid;place-items:center;margin:0 auto 12px;font-size:26px;font-weight:800;}',
    '.aqd-success h3{font-size:19px;font-weight:700;color:#142244;margin:0 0 8px;}',
    '.aqd-success p{font-size:13px;color:#4B5563;line-height:1.6;max-width:40ch;margin:0 auto 16px;}',
    '.aqd-summary-card{background:#F8FAFD;border:1px solid #E2E8F0;border-radius:14px;padding:12px 14px;font-size:12px;color:#142244;margin:0 auto 18px;max-width:360px;text-align:left;line-height:1.6;}',
    '@media (max-width:740px){.aqd-backdrop{padding:10px;}.aqd-drawer{width:100%;max-height:calc(100vh - 20px);border-radius:20px;}.aqd-body{grid-template-columns:1fr;}.aqd-side{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;overflow:hidden;border-right:0;border-bottom:1px solid #F1F5F9;padding:10px 10px;}.aqd-side-lbl,.aqd-live-box{display:none;}.aqd-tab{width:100%;min-width:0;padding:8px 4px;font-size:10px;justify-content:center;text-align:center;white-space:nowrap;}.aqd-tab span{gap:3px;overflow:hidden;text-overflow:ellipsis;}.aqd-tab b{width:15px;height:15px;font-size:9px;}.aqd-main{padding:16px 14px 20px;}.aqd-fac-grid,.aqd-form{grid-template-columns:1fr;}.aqd-qrow{flex-direction:column;align-items:flex-start;}.aqd-foot{gap:8px;flex-wrap:nowrap;}.aqd-ghost{white-space:nowrap;padding:0 12px;font-size:12px;flex:none;}.aqd-cta{white-space:nowrap;padding:0 14px 0 6px;font-size:12px;gap:6px;}}'
  ].join('');

  var styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  var html = [
    '<div class="aqd-backdrop" id="adlQuoteDrawer" role="dialog" aria-modal="true" aria-labelledby="aqdTitle" aria-hidden="true">',
    '  <div class="aqd-drawer">',
    '    <div class="aqd-head">',
    '      <div class="aqd-logo-badge"><img src="' + logoSrc + '" alt="ADL"></div>',
    '      <div class="aqd-head-text">',
    '        <div class="aqd-head-pill">24h Written Scope · Adelaide &amp; SA</div>',
    '        <h2 id="aqdTitle">Build Your Site Cleaning Scope</h2>',
    '        <p>Zero lock-in quotes · $20M Public Liability · 100% Police-Cleared</p>',
    '      </div>',
    '      <button class="aqd-close" type="button" id="aqdCloseBtn" aria-label="Close quote drawer">×</button>',
    '    </div>',
    '    <div class="aqd-body">',
    '      <aside class="aqd-side" aria-label="Quote steps">',
    '        <div class="aqd-side-lbl">Scope Builder</div>',
    '        <button class="aqd-tab is-active" type="button" data-aqd-step="1"><span><b>1</b> Site Profile</span></button>',
    '        <button class="aqd-tab" type="button" data-aqd-step="2"><span><b>2</b> Site Checklist</span></button>',
    '        <button class="aqd-tab" type="button" data-aqd-step="3"><span><b>3</b> Get 24h Scope</span></button>',
    '        <div class="aqd-live-box">',
    '          <small>Live Scope Summary</small>',
    '          <strong id="aqdLiveFac">Commercial Office</strong>',
    '          <span id="aqdLiveMeta">250 – 1,000 m² · Daily</span>',
    '          <div class="aqd-track"><div class="aqd-bar" id="aqdBar"></div></div>',
    '        </div>',
    '      </aside>',
    '      <div class="aqd-main">',
    '        <form id="aqdForm" style="display:flex;flex-direction:column;flex:1;">',
    '          <div class="aqd-pane is-active" data-aqd-pane="1">',
    '            <div class="aqd-title">What type of facility do you manage?</div>',
    '            <div class="aqd-fac-grid">',
    '              <label class="aqd-fac"><input type="radio" name="q_service" value="Commercial Office" checked><span class="aqd-fac-card"><span class="aqd-fac-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg></span><span><strong>Commercial Office</strong><span>Desks, kitchens, washrooms</span></span></span></label>',
    '              <label class="aqd-fac"><input type="radio" name="q_service" value="Medical & Dental"><span class="aqd-fac-card"><span class="aqd-fac-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg></span><span><strong>Medical &amp; Dental</strong><span>Infection control, clinical</span></span></span></label>',
    '              <label class="aqd-fac"><input type="radio" name="q_service" value="School & Childcare"><span class="aqd-fac-card"><span class="aqd-fac-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 22v-4a2 2 0 1 0-4 0v4"/><path d="m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2"/><path d="M18 5v17"/><path d="m4 6 8-4 8 4"/><path d="M6 5v17"/><circle cx="12" cy="9" r="2"/></svg></span><span><strong>School &amp; Childcare</strong><span>WWCC crews, child-safe</span></span></span></label>',
    '              <label class="aqd-fac"><input type="radio" name="q_service" value="Industrial & Handover"><span class="aqd-fac-card"><span class="aqd-fac-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/><path d="M6 18h12M6 14h12"/><rect x="6" y="10" width="12" height="12"/></svg></span><span><strong>Industrial &amp; Handover</strong><span>Warehouses, scrubbers</span></span></span></label>',
    '              <label class="aqd-fac"><input type="radio" name="q_service" value="Retail & Hospitality"><span class="aqd-fac-card"><span class="aqd-fac-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/></svg></span><span><strong>Retail &amp; Hospitality</strong><span>Floors, glass, kitchens</span></span></span></label>',
    '              <label class="aqd-fac"><input type="radio" name="q_service" value="Strata & Common Areas"><span class="aqd-fac-card"><span class="aqd-fac-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4M10 10h4M10 14h4M10 18h4"/></svg></span><span><strong>Strata &amp; Common Areas</strong><span>Lobbies, lifts, carparks</span></span></span></label>',
    '            </div>',
    '            <label class="aqd-sec-lbl">Approximate Site Size</label>',
    '            <div class="aqd-chips">',
    '              <label class="aqd-chip"><input type="radio" name="q_size" value="Under 250 m²"><span>Under 250 m²</span></label>',
    '              <label class="aqd-chip"><input type="radio" name="q_size" value="250 – 1,000 m²" checked><span>250 – 1,000 m²</span></label>',
    '              <label class="aqd-chip"><input type="radio" name="q_size" value="1,000 – 3,000 m²"><span>1,000 – 3,000 m²</span></label>',
    '              <label class="aqd-chip"><input type="radio" name="q_size" value="3,000+ m² / Multi-Site"><span>3,000+ m² / Multi-Site</span></label>',
    '            </div>',
    '            <label class="aqd-sec-lbl">Preferred Schedule</label>',
    '            <div class="aqd-chips">',
    '              <label class="aqd-chip"><input type="radio" name="q_freq" value="Daily" checked><span>Daily</span></label>',
    '              <label class="aqd-chip"><input type="radio" name="q_freq" value="3x Weekly"><span>3x Weekly</span></label>',
    '              <label class="aqd-chip"><input type="radio" name="q_freq" value="Weekly"><span>Weekly</span></label>',
    '              <label class="aqd-chip"><input type="radio" name="q_freq" value="One-Off / Handover"><span>One-Off / Handover</span></label>',
    '            </div>',
    '            <div class="aqd-foot"><button class="aqd-cta" type="button" data-aqd-goto="2"><span class="aqd-cta-b"><span class="aqd-cta-dot"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span><span>Next: Site Checklist →</span></button></div>',
    '          </div>',
    '          <div class="aqd-pane" data-aqd-pane="2">',
    '            <div class="aqd-title">Quick Scope &amp; Compliance Checklist</div>',
    '            <div class="aqd-quiz">',
    '              <div class="aqd-qrow"><div class="aqd-qq">After-hours / alarmed key-fob access?<small>Evening or weekend cleaning window</small></div><div class="aqd-yn-pair"><label class="aqd-yn is-yes"><input type="radio" name="aq_ah" value="Yes"><span>Yes</span></label><label class="aqd-yn is-no"><input type="radio" name="aq_ah" value="No"><span>No</span></label></div></div>',
    '              <div class="aqd-qrow"><div class="aqd-qq">Washroom consumables &amp; sanitary bins?<small>Paper towels, soap, liners restocked</small></div><div class="aqd-yn-pair"><label class="aqd-yn is-yes"><input type="radio" name="aq_con" value="Yes"><span>Yes</span></label><label class="aqd-yn is-no"><input type="radio" name="aq_con" value="No"><span>No</span></label></div></div>',
    '              <div class="aqd-qrow"><div class="aqd-qq">Periodic floor scrubbing, carpet or glass?<small>Machine scrub, strip &amp; seal, or windows</small></div><div class="aqd-yn-pair"><label class="aqd-yn is-yes"><input type="radio" name="aq_flr" value="Yes"><span>Yes</span></label><label class="aqd-yn is-no"><input type="radio" name="aq_flr" value="No"><span>No</span></label></div></div>',
    '              <div class="aqd-qrow"><div class="aqd-qq">Require WHS / SWMS &amp; $20M CoC pack?<small>Compliance docs + Police Clearances</small></div><div class="aqd-yn-pair"><label class="aqd-yn is-yes"><input type="radio" name="aq_whs" value="Yes"><span>Yes</span></label><label class="aqd-yn is-no"><input type="radio" name="aq_whs" value="No"><span>No</span></label></div></div>',
    '              <div class="aqd-qrow"><div class="aqd-qq">Free 15-min Adelaide site walk-through?<small>Meet our ops manager on site</small></div><div class="aqd-yn-pair"><label class="aqd-yn is-yes"><input type="radio" name="aq_walk" value="Yes"><span>Yes</span></label><label class="aqd-yn is-no"><input type="radio" name="aq_walk" value="No"><span>No</span></label></div></div>',
    '            </div>',
    '            <div class="aqd-foot"><button class="aqd-ghost" type="button" data-aqd-goto="1">← Back</button><button class="aqd-cta" type="button" data-aqd-goto="3"><span class="aqd-cta-b"><span class="aqd-cta-dot"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></span><span>Final Step: Contact →</span></button></div>',
    '          </div>',
    '          <div class="aqd-pane" data-aqd-pane="3">',
    '            <div class="aqd-title">Where should we send your 24h scope?</div>',
    '            <div class="aqd-form">',
    '              <div class="aqd-field"><label for="aqdName">Name / Organisation</label><input id="aqdName" type="text" placeholder="Jane Smith, Acme Corp" required></div>',
    '              <div class="aqd-field"><label for="aqdPhone">Phone Number</label><input id="aqdPhone" type="tel" placeholder="04XX XXX XXX" required></div>',
    '              <div class="aqd-field"><label for="aqdEmail">Work Email</label><input id="aqdEmail" type="email" placeholder="you@company.com.au" required></div>',
    '              <div class="aqd-field"><label for="aqdSuburb">Site Suburb</label><input id="aqdSuburb" type="text" placeholder="Adelaide CBD, Norwood"></div>',
    '              <div class="aqd-field full"><label>Preferred Response</label><div class="aqd-chips">',
    '                <label class="aqd-chip"><input type="radio" name="q_cb" value="Today ASAP" checked><span>Call Today ASAP</span></label>',
    '                <label class="aqd-chip"><input type="radio" name="q_cb" value="Morning 8:30–12"><span>Morning (8:30–12)</span></label>',
    '                <label class="aqd-chip"><input type="radio" name="q_cb" value="Afternoon 12–5"><span>Afternoon (12–5)</span></label>',
    '                <label class="aqd-chip"><input type="radio" name="q_cb" value="Email Scope Only"><span>Email Scope Only</span></label>',
    '              </div></div>',
    '              <div class="aqd-field full"><label for="aqdNotes">Extra Site Notes (optional)</label><textarea id="aqdNotes" placeholder="Specific access hours, compliance needs, or target start date..."></textarea></div>',
    '            </div>',
    '            <div class="aqd-foot"><button class="aqd-ghost" type="button" data-aqd-goto="2">← Back</button><button class="aqd-cta" type="submit"><span class="aqd-cta-b"><span class="aqd-cta-dot"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg></span><span>Send My 24h Scope →</span></button></div>',
    '          </div>',
    '        </form>',
    '        <div class="aqd-success" id="aqdSuccess">',
    '          <div class="aqd-sring">✓</div>',
    '          <h3>24h Scope Request Locked In!</h3>',
    '          <p>Our Adelaide operations team has your brief and will respond within 24 hours, or call <a href="tel:0452342956" style="color:#324E90;font-weight:700;text-decoration:none;">0452 342 956</a>.</p>',
    '          <div class="aqd-summary-card" id="aqdSummaryCard"></div>',
    '          <button class="aqd-cta" type="button" id="aqdDoneBtn" style="margin:0 auto;"><span class="aqd-cta-b"><span class="aqd-cta-dot"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m9 12 2 2 4-4"/></svg></span><span>Back to Page</span></button>',
    '        </div>',
    '      </div>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');

  var wrap = document.createElement('div');
  wrap.innerHTML = html;
  document.body.appendChild(wrap.firstChild);

  var backdrop = document.getElementById('adlQuoteDrawer');
  var form = document.getElementById('aqdForm');
  var success = document.getElementById('aqdSuccess');
  var tabs = backdrop.querySelectorAll('.aqd-tab');
  var panes = backdrop.querySelectorAll('.aqd-pane');
  var bar = document.getElementById('aqdBar');
  var liveFac = document.getElementById('aqdLiveFac');
  var liveMeta = document.getElementById('aqdLiveMeta');
  var summaryCard = document.getElementById('aqdSummaryCard');

  function updateLive(){
    var s = form.querySelector('input[name="q_service"]:checked');
    var sz = form.querySelector('input[name="q_size"]:checked');
    var fr = form.querySelector('input[name="q_freq"]:checked');
    if (liveFac && s) liveFac.textContent = s.value;
    if (liveMeta && sz && fr) liveMeta.textContent = sz.value + ' · ' + fr.value;
  }
  form.addEventListener('change', updateLive);
  updateLive();

  function setStep(num){
    tabs.forEach(function(t){ t.classList.toggle('is-active', t.getAttribute('data-aqd-step') === String(num)); });
    panes.forEach(function(p){ p.classList.toggle('is-active', p.getAttribute('data-aqd-pane') === String(num)); });
    bar.style.width = (num * 33.333) + '%';
    var mainEl = backdrop.querySelector('.aqd-main');
    if (mainEl) mainEl.scrollTop = 0;
  }

  function openDrawer(opts){
    opts = opts || {};
    form.style.display = 'flex';
    success.classList.remove('is-active');
    setStep(1);
    updateLive();
    if (opts.email) {
      var em = document.getElementById('aqdEmail');
      if (em) em.value = opts.email;
    }
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer(){
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.getElementById('aqdCloseBtn').addEventListener('click', closeDrawer);
  document.getElementById('aqdDoneBtn').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', function(e){ if (e.target === backdrop) closeDrawer(); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && backdrop.classList.contains('is-open')) closeDrawer(); });

  tabs.forEach(function(t){
    t.addEventListener('click', function(){
      if (form.style.display === 'none') return;
      setStep(Number(t.getAttribute('data-aqd-step')));
    });
  });
  backdrop.querySelectorAll('[data-aqd-goto]').forEach(function(b){
    b.addEventListener('click', function(){ setStep(Number(b.getAttribute('data-aqd-goto'))); });
  });

  form.addEventListener('submit', function(e){
    e.preventDefault();
    var s = form.querySelector('input[name="q_service"]:checked');
    var sz = form.querySelector('input[name="q_size"]:checked');
    var fr = form.querySelector('input[name="q_freq"]:checked');
    var cb = form.querySelector('input[name="q_cb"]:checked');
    if (summaryCard) {
      summaryCard.innerHTML = '<strong>Selected Scope:</strong> ' + (s ? s.value : '') + '<br><strong>Size &amp; Schedule:</strong> ' + (sz ? sz.value : '') + ' · ' + (fr ? fr.value : '') + '<br><strong>Response:</strong> ' + (cb ? cb.value : '');
    }
    form.style.display = 'none';
    success.classList.add('is-active');
    bar.style.width = '100%';
    form.reset();
    updateLive();
  });

  /* Intercept all quote.html links & footer quote forms across the site */
  document.addEventListener('click', function(e){
    var link = e.target.closest('a[href*="quote.html"], [data-open-quote]');
    if (!link) return;
    e.preventDefault();
    openDrawer();
  });

  document.addEventListener('submit', function(e){
    var f = e.target.closest('form[action*="quote.html"]');
    if (!f) return;
    e.preventDefault();
    var emInput = f.querySelector('input[type="email"]');
    openDrawer({ email: emInput ? emInput.value.trim() : '' });
  });

  window.openAdlQuoteDrawer = openDrawer;
})();

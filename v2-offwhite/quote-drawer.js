/* ADL "Get a Quote" side-drawer. Any link to quote.html (nav, hero, cards, footer) opens a right-hand
   slide-in panel over a blurred page — option cards on the left, "what happens next" timeline on the right.
   Remove the <script src="quote-drawer.js"> tags to undo (links then open quote.html normally). */
(function () {
  if (window.__adlQuoteDrawer) return;
  window.__adlQuoteDrawer = true;

  var G = '#8CC63F', N = '#1a1f52';
  var css = [
    '.qd-root{position:fixed;inset:0;z-index:2000;display:none}',
    '.qd-root.is-open{display:block}',
    '.qd-scrim{position:absolute;inset:0;background:rgba(18,24,60,.38);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);opacity:0;transition:opacity .32s ease}',
    '.qd-root.is-in .qd-scrim{opacity:1}',
    '.qd-panel{position:absolute;top:0;right:0;bottom:0;width:min(1060px,94vw);display:flex;flex-direction:column;background:#f3f5f4;color:' + N + ';font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;box-shadow:-24px 0 70px rgba(10,16,44,.34);transform:translateX(104%);transition:transform .42s cubic-bezier(.22,.8,.24,1)}',
    '.qd-root.is-in .qd-panel{transform:none}',
    '.qd-head{position:relative;background:#fff;padding:22px 34px 18px;border-bottom:1px solid #e3e7e4;flex:none}',
    '.qd-title{margin:0 0 16px;font-size:18px;font-weight:700;letter-spacing:-.01em}',
    '.qd-close{position:absolute;top:18px;right:22px;width:34px;height:34px;border:0;border-radius:50%;background:transparent;color:#4a5270;font-size:22px;line-height:1;cursor:pointer;display:grid;place-items:center;transition:background .2s ease,color .2s ease}',
    '.qd-close:hover{background:#eef1ee;color:' + N + '}',
    '.qd-meta{display:flex;align-items:center;gap:clamp(16px,3vw,38px);flex-wrap:wrap}',
    '.qd-emblem{width:38px;height:38px;border-radius:50%;background:#fff;border:1.5px solid ' + G + ';object-fit:contain;padding:2px;flex:none}',
    '.qd-meta-item{display:grid;gap:3px;font-size:12px;line-height:1.2}',
    '.qd-meta-item span{color:#7b839b;font-size:11px}',
    '.qd-meta-item b,.qd-meta-item a{font-weight:700;color:' + N + ';text-decoration:none;font-size:13px}',
    '.qd-meta-item a:hover{text-decoration:underline}',
    '.qd-body{flex:1;overflow-y:auto;padding:26px 34px 34px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);gap:clamp(22px,3vw,40px);align-items:start}',
    '.qd-col-h{margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7b839b}',
    '.qd-opts{display:grid;gap:12px}',
    '.qd-opt{background:#fff;border:1.5px solid transparent;border-radius:12px;box-shadow:0 1px 2px rgba(26,31,82,.06);transition:border-color .22s ease,box-shadow .22s ease}',
    '.qd-opt:hover{box-shadow:0 4px 14px rgba(26,31,82,.1)}',
    '.qd-opt.is-sel{border-color:' + G + ';box-shadow:0 0 0 3px rgba(140,198,63,.16),0 6px 18px rgba(26,31,82,.08)}',
    '.qd-opt-top{display:flex;align-items:center;gap:12px;padding:16px 18px;cursor:pointer;width:100%;background:none;border:0;text-align:left;font:inherit;color:inherit}',
    '.qd-radio{width:14px;height:14px;border-radius:50%;border:1.5px solid #aeb5c8;flex:none;display:grid;place-items:center;transition:border-color .2s ease}',
    '.qd-opt.is-sel .qd-radio{border-color:' + G + '}',
    '.qd-opt.is-sel .qd-radio::after{content:"";width:8px;height:8px;border-radius:50%;background:' + G + '}',
    '.qd-opt-name{font-size:14px;font-weight:700;letter-spacing:-.005em}',
    '.qd-opt-sub{margin-left:auto;font-size:11px;color:#7b839b;text-align:right}',
    '.qd-form{display:none;padding:2px 18px 20px}',
    '.qd-opt.is-sel .qd-form{display:block}',
    '.qd-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
    '.qd-f{display:grid;margin-bottom:10px}',
    '.qd-f label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}',
    '.qd-f input,.qd-f select,.qd-f textarea{width:100%;padding:11px 12px;border:1px solid #d9dee0;border-radius:7px;background:#fff;color:' + N + ';font:12.5px inherit;outline:none;transition:border-color .2s ease,box-shadow .2s ease}',
    '.qd-f textarea{min-height:76px;resize:vertical}',
    '.qd-f input::placeholder,.qd-f textarea::placeholder{color:#9aa1b5}',
    '.qd-f input:focus,.qd-f select:focus,.qd-f textarea:focus{border-color:' + G + ';box-shadow:0 0 0 3px rgba(140,198,63,.2)}',
    '.qd-submit{margin-top:4px;border:0;border-radius:999px;background:' + G + ';color:' + N + ';padding:11px 30px;font:800 12px inherit;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;box-shadow:0 6px 16px rgba(140,198,63,.34);transition:transform .2s ease,box-shadow .2s ease,filter .2s ease}',
    '.qd-submit:hover{transform:translateY(-1px);filter:brightness(1.06);box-shadow:0 10px 22px rgba(140,198,63,.46)}',
    '.qd-done{display:none;margin:2px 18px 18px;padding:16px 18px;border-radius:10px;background:rgba(140,198,63,.14);border:1px solid ' + G + ';font-size:13px;line-height:1.6}',
    '.qd-done a{color:' + N + ';font-weight:700}',
    '.qd-opt.is-done .qd-form{display:none}',
    '.qd-opt.is-done .qd-done{display:block}',
    /* right column */
    '.qd-seg{display:inline-flex;padding:3px;border-radius:999px;background:#fff;border:1px solid #e0e4e1;margin-bottom:18px;position:relative;left:50%;transform:translateX(-50%)}',
    '.qd-seg button{border:0;background:none;padding:5px 20px;border-radius:999px;font:600 11.5px inherit;color:#7b839b;cursor:pointer;transition:background .2s ease,color .2s ease}',
    '.qd-seg button.is-on{background:#eef2ee;color:' + N + '}',
    '.qd-tl{position:relative;display:grid;gap:14px;padding-left:22px}',
    '.qd-tl::before{content:"";position:absolute;left:5px;top:22px;bottom:22px;width:1px;background:#d3d9d5}',
    '.qd-step-h{position:relative;margin:4px 0 -4px;font-size:13px;color:#4a5270}',
    '.qd-step-h b{color:' + N + ';font-weight:700}',
    '.qd-step-h::before{content:"";position:absolute;left:-22px;top:3px;width:11px;height:11px;border-radius:50%;background:' + G + ';border:2.5px solid #f3f5f4;box-shadow:0 0 0 1px ' + G + '}',
    '.qd-ev{background:#fff;border:1px solid #e3e7e4;border-radius:8px;box-shadow:0 1px 2px rgba(26,31,82,.05);overflow:hidden}',
    '.qd-ev-top{display:flex;align-items:center;gap:9px;padding:11px 14px;font-size:12.5px}',
    '.qd-chip{display:inline-grid;place-items:center;min-width:34px;height:24px;padding:0 9px;border-radius:999px;font-size:10.5px;font-weight:700;color:#fff;background:#2d5bd8}',
    '.qd-chip.adl{background:' + N + ';min-width:30px;padding:0}',
    '.qd-chip.adl img{width:18px;height:18px;object-fit:contain;border-radius:50%;background:#fff}',
    '.qd-to{color:#7b839b;font-size:11.5px}',
    '.qd-badge{margin-left:auto;font-size:10.5px;font-weight:700;padding:3px 10px;border-radius:999px;background:rgba(140,198,63,.2);color:#4d7a12}',
    '.qd-badge.warn{background:#fde9e6;color:#c4412e}',
    '.qd-ev-bot{border-top:1px solid #eef0ee;padding:11px 14px;font-size:12.5px;font-weight:600;color:' + N + '}',
    '.qd-ev-bot small{display:block;font-weight:400;color:#7b839b;font-size:11.5px;margin-top:3px;line-height:1.45}',
    '.qd-time{font-size:10.5px;color:#9aa1b5;margin:-6px 0 0 4px}',
    '.qd-auto{position:relative;border:1.5px solid ' + G + ';margin-left:34px}',
    '.qd-auto-tag{position:absolute;top:-1px;left:-1px;background:' + G + ';color:' + N + ';font-size:9px;font-weight:800;letter-spacing:.08em;padding:2px 12px 2px 8px;clip-path:polygon(0 0,100% 0,88% 100%,0 100%)}',
    '.qd-auto .qd-ev-top{padding-top:18px}',
    '.qd-tl.is-list{padding-left:0;gap:8px}',
    '.qd-tl.is-list::before,.qd-tl.is-list .qd-step-h::before,.qd-tl.is-list .qd-time{display:none}',
    '.qd-tl.is-list .qd-step-h{margin:8px 0 0}',
    '.qd-tl.is-list .qd-auto{margin-left:0}',
    '@media(max-width:860px){.qd-panel{width:100vw}.qd-head{padding:18px 20px 14px}.qd-body{grid-template-columns:1fr;padding:20px 20px 28px}.qd-meta{gap:12px 22px}.qd-close{right:14px;top:14px}}',
    '@media(max-width:480px){.qd-row{grid-template-columns:1fr}.qd-opt-sub{display:none}}',
    '@media(prefers-reduced-motion:reduce){.qd-panel,.qd-scrim{transition:none}}',
    'body.qd-lock{overflow:hidden!important}'
  ].join('');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var OPTS = [
    { v: 'commercial-office', n: 'Office & retail', s: 'Corporate · Showrooms' },
    { v: 'specialist', n: 'Healthcare & education', s: 'Clinics · Childcare · Schools' },
    { v: 'industrial-construction', n: 'Industrial & strata', s: 'Warehouses · Handover' },
    { v: 'residential', n: 'Residential & other', s: 'Homes · Something else' }
  ];
  var MAP = { 'commercial-office': 'commercial-office', 'specialist': 'specialist', 'childcare-education': 'specialist',
    'healthcare-washroom': 'specialist', 'industrial-construction': 'industrial-construction',
    'facility-maintenance': 'industrial-construction', 'residential': 'residential', 'other': 'residential' };

  var root, form, opts = [], lastFocus, tl, built = false;

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function build() {
    if (built) return; built = true;
    root = el('div', 'qd-root'); root.setAttribute('aria-hidden', 'true');
    var scrim = el('div', 'qd-scrim');
    var panel = el('aside', 'qd-panel'); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-labelledby', 'qdTitle');

    var head = el('div', 'qd-head');
    head.innerHTML =
      '<h2 class="qd-title" id="qdTitle">Get a Quote</h2>' +
      '<button class="qd-close" type="button" aria-label="Close quote panel">\u00d7</button>' +
      '<div class="qd-meta">' +
        '<img class="qd-emblem" src="../adl-logo-transparent.png" alt="ADL Facility Services">' +
        '<div class="qd-meta-item"><span>Call</span><a href="tel:0452342956">0452 342 956</a></div>' +
        '<div class="qd-meta-item"><span>Email</span><a href="mailto:adlfacilityservices@gmail.com">adlfacilityservices@gmail.com</a></div>' +
        '<div class="qd-meta-item"><span>Service area</span><b>Adelaide &amp; Regional SA</b></div>' +
        '<div class="qd-meta-item"><span>Scope turnaround</span><b>Within 24h</b></div>' +
      '</div>';

    var body = el('div', 'qd-body');
    var left = el('div', ''); left.appendChild(el('h3', 'qd-col-h', 'What needs cleaning?'));
    var list = el('div', 'qd-opts');

    form = el('form', 'qd-form'); form.noValidate = false;
    form.innerHTML =
      '<div class="qd-row"><div class="qd-f"><label for="qdName">Name / Organisation</label><input id="qdName" required placeholder="Name / Organisation" autocomplete="name"></div>' +
      '<div class="qd-f"><label for="qdPhone">Phone</label><input id="qdPhone" type="tel" required placeholder="Phone (04XX XXX XXX)" autocomplete="tel"></div></div>' +
      '<div class="qd-row"><div class="qd-f"><label for="qdEmail">Email</label><input id="qdEmail" type="email" required placeholder="Email" autocomplete="email"></div>' +
      '<div class="qd-f"><label for="qdSuburb">Suburb / Location</label><input id="qdSuburb" placeholder="Suburb / Location"></div></div>' +
      '<div class="qd-f"><label for="qdFreq">Frequency</label><select id="qdFreq"><option>Daily</option><option>Weekly / Scheduled</option><option>One-off / Handover</option><option>Not sure yet</option></select></div>' +
      '<div class="qd-f"><label for="qdMsg">Tell us about the site</label><textarea id="qdMsg" placeholder="Approximate size, hours, or any specific requirements..."></textarea></div>' +
      '<button class="qd-submit" type="submit">Submit</button>';

    var done = el('div', 'qd-done'); done.setAttribute('role', 'status');
    done.innerHTML = '<strong>Quote request ready.</strong> Thank you \u2014 our team will review your details and get back to you shortly, or call us directly on <a href="tel:0452342956">0452 342 956</a>.';

    OPTS.forEach(function (o) {
      var card = el('div', 'qd-opt'); card.setAttribute('data-svc', o.v);
      var top = el('button', 'qd-opt-top');
      top.type = 'button'; top.setAttribute('role', 'radio'); top.setAttribute('aria-checked', 'false');
      top.innerHTML = '<span class="qd-radio" aria-hidden="true"></span><span class="qd-opt-name">' + o.n.replace('&', '&amp;') + '</span><span class="qd-opt-sub">' + o.s + '</span>';
      card.appendChild(top);
      top.addEventListener('click', function () { select(o.v); });
      opts.push({ card: card, top: top, v: o.v, done: null });
      list.appendChild(card);
    });
    left.appendChild(list);

    var right = el('div', '');
    right.appendChild(el('h3', 'qd-col-h', 'What happens next'));
    var seg = el('div', 'qd-seg');
    seg.innerHTML = '<button type="button" class="is-on" data-m="t">Timeline</button><button type="button" data-m="l">List</button>';
    right.appendChild(seg);
    tl = el('div', 'qd-tl');
    tl.innerHTML =
      '<div class="qd-step-h"><b>1st</b> Step</div>' +
      '<div class="qd-ev"><div class="qd-ev-top"><span class="qd-chip">You</span><span class="qd-to">to</span><span class="qd-chip adl"><img src="../adl-logo-transparent.png" alt=""></span><span class="qd-badge">Takes 1 min</span></div><div class="qd-ev-bot">Quote request submitted<small>Tell us the type of space, location and how often you need cleaning.</small></div></div>' +
      '<div class="qd-ev qd-auto"><span class="qd-auto-tag">ADL \u00b7 TEAM</span><div class="qd-ev-top"><span class="qd-chip adl"><img src="../adl-logo-transparent.png" alt=""></span><span class="qd-to">reviews</span><b style="font-size:12.5px">Your details</b><span class="qd-badge">Same business day</span></div><div class="qd-ev-bot">Request reviewed by our Adelaide team<small>Mon\u2013Fri 8:30am\u20135:30pm. After-hours enquiries are picked up next morning.</small></div></div>' +
      '<div class="qd-step-h"><b>2nd</b> Step</div>' +
      '<div class="qd-ev"><div class="qd-ev-top"><span class="qd-chip adl"><img src="../adl-logo-transparent.png" alt=""></span><span class="qd-to">to</span><span class="qd-chip">You</span><span class="qd-badge">Optional</span></div><div class="qd-ev-bot">Site walk-through or quick call<small>We confirm size, access, hours and any compliance needs (WHS &amp; SWMS).</small></div></div>' +
      '<div class="qd-step-h"><b>3rd</b> Step</div>' +
      '<div class="qd-ev"><div class="qd-ev-top"><span class="qd-chip adl"><img src="../adl-logo-transparent.png" alt=""></span><span class="qd-to">to</span><span class="qd-chip">You</span><span class="qd-badge">Within 24h</span></div><div class="qd-ev-bot">Tailored written scope<small>A practical cleaning scope shaped around your people, schedule and standards.</small></div></div>' +
      '<div class="qd-step-h"><b>4th</b> Step</div>' +
      '<div class="qd-ev"><div class="qd-ev-top"><span class="qd-chip adl"><img src="../adl-logo-transparent.png" alt=""></span><span class="qd-to">starts</span><b style="font-size:12.5px">Your service</b><span class="qd-badge">Your date</span></div><div class="qd-ev-bot">Police-cleared crew begins<small>Insured ($20M public liability) and trained to your site requirements.</small></div></div>';
    right.appendChild(tl);
    seg.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      [].forEach.call(seg.children, function (x) { x.classList.toggle('is-on', x === b); });
      tl.classList.toggle('is-list', b.getAttribute('data-m') === 'l');
    });

    body.appendChild(left); body.appendChild(right);
    panel.appendChild(head); panel.appendChild(body);
    root.appendChild(scrim); root.appendChild(panel);
    document.body.appendChild(root);

    form._done = done;
    scrim.addEventListener('click', close);
    head.querySelector('.qd-close').addEventListener('click', close);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var active = opts.filter(function (o) { return o.card.classList.contains('is-sel'); })[0];
      if (active) active.card.classList.add('is-done');
    });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = [].filter.call(panel.querySelectorAll('a[href],button,input,select,textarea'), function (n) { return !n.disabled && n.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  function select(v) {
    opts.forEach(function (o) {
      var on = o.v === v;
      o.card.classList.toggle('is-sel', on);
      o.top.setAttribute('aria-checked', on ? 'true' : 'false');
      if (on) {
        o.card.classList.remove('is-done');
        if (!o.done) { o.done = form._done; }
        o.card.appendChild(form); o.card.appendChild(form._done);
      }
    });
  }

  function open(svc) {
    build();
    lastFocus = document.activeElement;
    select(MAP[svc] || '');
    root.classList.add('is-open'); root.setAttribute('aria-hidden', 'false');
    document.body.classList.add('qd-lock');
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('is-in'); }); });
    setTimeout(function () { var n = root.querySelector('#qdName'); if (n) n.focus({ preventScroll: true }); }, 380);
  }

  function close() {
    if (!root) return;
    root.classList.remove('is-in');
    document.body.classList.remove('qd-lock');
    setTimeout(function () { root.classList.remove('is-open'); root.setAttribute('aria-hidden', 'true'); }, 420);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function quoteSvc(a) {
    var h = a.getAttribute('href') || '';
    if (!/^(?:\.?\/)?quote(?:\.html)?(?:[?#].*)?$/i.test(h.replace(/^https?:\/\/[^/]+\//i, ''))) return null;
    var m = h.match(/[?&]service=([^&#]+)/);
    return { svc: m ? decodeURIComponent(m[1]) : '' };
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank') return;
    var q = quoteSvc(a);
    if (!q) return;
    e.preventDefault();
    open(q.svc);
  }, true);

  /* Landing directly on quote.html (or /#quote) opens the panel straight away. */
  function auto() {
    var onQuotePage = /(?:^|\/)quote(?:\.html)?$/i.test(location.pathname) || location.hash === '#quote';
    if (!onQuotePage) return;
    var m = location.search.match(/[?&]service=([^&#]+)/);
    open(m ? decodeURIComponent(m[1]) : '');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();

  window.adlOpenQuote = open;
})();

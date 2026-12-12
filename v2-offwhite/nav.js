(function () {
  var css = [
    '.nav{position:fixed;top:0;left:0;right:0;z-index:40;background:transparent!important;border-bottom:0!important;gap:0!important;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:env(safe-area-inset-top,0px) 4% 0;min-height:108px;transition:min-height .28s ease,padding .28s ease}',
    '.nl,.nr{display:flex;align-items:center;gap:0;font-family:"Arial Narrow","Helvetica Neue",Arial,sans-serif;font-size:13px;letter-spacing:.01em;font-weight:500;color:#1a1f52}',
    '.nl{justify-content:flex-end;padding-right:clamp(14px,3vw,48px);--divider-angle:-21deg}',
    '.nr{justify-content:flex-start;padding-left:clamp(14px,3vw,48px);--divider-angle:21deg}',
    '.nl a,.nr a{position:relative;padding:10px clamp(9px,1.3vw,20px);text-decoration:none;white-space:nowrap;color:#1a1f52!important;font-weight:500!important}',
    '.nl a::before,.nl a:last-child::after,.nr a::before,.nr a:last-child::after{content:"";position:absolute;top:50%;width:1px;height:32px;background:linear-gradient(transparent,rgba(26,31,82,.28),transparent);transform:translateY(-50%) rotate(var(--divider-angle));pointer-events:none}',
    '.nl a::before,.nr a::before{left:0}',
    '.nl a:last-child::after,.nr a:last-child::after{right:0}',
    '.nav a:hover{text-decoration:underline;text-underline-offset:6px}',
    '.logo{padding:0 14px}.logo img{display:block;height:92px!important;width:auto!important;object-fit:contain;transition:height .28s ease}',
    '.q{background:transparent;color:inherit;border-radius:0;font-weight:500}.q:hover{text-decoration:underline!important;background:transparent}',
    '.mb,.dr{display:none}',
    '.navbg{position:fixed;left:0;right:0;top:0;height:calc(120px + env(safe-area-inset-top,0px));background:linear-gradient(180deg,rgba(246,247,244,.96) 0%,rgba(246,247,244,.82) 55%,transparent 100%);z-index:35;transition:height .28s ease,background .3s ease,border-color .3s ease;pointer-events:none;border-bottom:0}',
    'body.nav-light .navbg,body.nav-scrolled:not(.nav-dark) .navbg{height:calc(100px + env(safe-area-inset-top,0px));background:linear-gradient(180deg,rgba(246,247,244,.96) 0%,rgba(246,247,244,.82) 58%,transparent 100%)}',
    'body.nav-light .nl a,body.nav-light .nr a,body.nav-scrolled:not(.nav-dark) .nl a,body.nav-scrolled:not(.nav-dark) .nr a{color:#1a1f52;text-shadow:none}',
    'body.nav-light .nl a::before,body.nav-light .nl a:last-child::after,body.nav-light .nr a::before,body.nav-light .nr a:last-child::after,body.nav-scrolled:not(.nav-dark) .nl a::before,body.nav-scrolled:not(.nav-dark) .nl a:last-child::after,body.nav-scrolled:not(.nav-dark) .nr a::before,body.nav-scrolled:not(.nav-dark) .nr a:last-child::after{background:linear-gradient(transparent,rgba(26,31,82,.25),transparent)}',
    'body.nav-dark .navbg{height:calc(66px + env(safe-area-inset-top,0px));background:rgba(11,19,40,.94);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid rgba(255,255,255,.1)}',
    'body.nav-dark .logo img{background:radial-gradient(circle,rgba(255,255,255,.95) 54%,rgba(255,255,255,0) 70%);border-radius:50%;padding:2px}',
    'body.nav-dark .nl a,body.nav-dark .nr a,body.nav-dark .nav .q#mq,body.nav-dark .mb{color:#fff!important;border-color:#fff}',
    'body.nav-dark .nl a::before,body.nav-dark .nl a:last-child::after,body.nav-dark .nr a::before,body.nav-dark .nr a:last-child::after{background:linear-gradient(transparent,rgba(255,255,255,.45),transparent)}',
    'body.nav-scrolled .nav{min-height:66px}',
    'body.nav-scrolled .navbg{height:calc(66px + env(safe-area-inset-top,0px))}',
    'body.nav-scrolled .logo img{height:52px!important}',
    'body.nav-scrolled .nl,body.nav-scrolled .nr{font-size:13.5px}',
    'body.nav-scrolled .nav .quote-cta{padding:7px 16px;font-size:11px}',
    '@media(max-width:900px){.nl,.nr,.quote-cta{display:none}.nav{grid-template-columns:1fr auto 1fr;padding:env(safe-area-inset-top,0px) 6% 0}.nav .q#mq{grid-column:1;grid-row:1;display:inline-block!important;justify-self:start;font-size:12px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;text-decoration:none;color:#1a1f52;white-space:nowrap}.logo{grid-column:2;grid-row:1}.mb{grid-column:3;grid-row:1;display:block;justify-self:end;background:#fff;border:1.5px solid #1a1f52;color:#1a1f52;padding:7px 14px;border-radius:30px;font:700 12px inherit;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}.dr-back{position:fixed;inset:0;background:rgba(15,20,51,.55);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);opacity:0;visibility:hidden;pointer-events:none;transition:opacity .28s ease,visibility .28s ease;z-index:9998}.dr-back.o{opacity:1;visibility:visible;pointer-events:auto}.dr{position:fixed;left:0;top:0;bottom:0;width:min(82vw,310px);background:#fff;display:flex;flex-direction:column;transform:translateX(-100%);transition:transform .3s cubic-bezier(.22,1,.36,1);box-shadow:12px 0 40px rgba(10,16,32,.22);z-index:9999;overflow-y:auto;padding:0!important}.dr.o{transform:translateX(0)}.dr-head{background:linear-gradient(135deg,#1a1f52 0%,#10153a 100%);padding:calc(22px + env(safe-area-inset-top,0px)) 20px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:3px solid #8CC63F}.dr-brand{display:flex;align-items:center;gap:10px;text-decoration:none!important;color:#fff!important}.dr-brand img{width:38px;height:38px;border-radius:50%;background:#fff;padding:3px;object-fit:contain}.dr-brand strong{display:block;font-size:14px;font-weight:800;letter-spacing:.02em;color:#fff;line-height:1.15}.dr-brand small{display:block;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#8CC63F;margin-top:2px}.dr-x{width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);color:#fff;font-size:18px;line-height:1;cursor:pointer;display:grid;place-items:center}.dr-list{padding:8px 14px;display:flex;flex-direction:column;flex:1}.dr-item{display:flex;align-items:center;gap:12px;padding:12px 8px;border-bottom:1px solid rgba(26,31,82,.07);text-decoration:none!important;color:#1a1f52!important;border-radius:10px;transition:background .18s ease}.dr-item:last-child{border-bottom:0}.dr-item:active{background:#F6F7F4}.dr-ico{width:34px;height:34px;border-radius:10px;background:rgba(140,198,63,.14);color:#5d8c22;display:grid;place-items:center;flex:none}.dr-ico svg{width:17px;height:17px}.dr-item b{display:block;font-size:14px;font-weight:700;color:#1a1f52;line-height:1.2}.dr-item span{display:block;font-size:11.5px;color:#647084;margin-top:2px}.dr-foot{padding:14px 18px calc(22px + env(safe-area-inset-bottom,0px));border-top:1px solid rgba(26,31,82,.08);background:#F6F7F4}.dr-cta{display:block;width:100%;text-align:center;padding:12px 16px;border-radius:999px;background:#fff;border:2px solid #8CC63F;color:#5d8c22!important;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;text-decoration:none!important;box-shadow:0 0 16px rgba(140,198,63,.35);margin-bottom:12px;transition:background .2s ease,color .2s ease}.dr-cta:active,.dr-cta:hover{background:#8CC63F;color:#1a1f52!important}.dr-sublinks{display:flex;justify-content:space-between;font-size:11.5px}.dr-sublinks a{color:#4a5568!important;text-decoration:none;font-weight:600}}',
    '@keyframes nav-neon-flicker{0%,18%,22%,25%,53%,57%,100%{opacity:1;box-shadow:0 0 7px rgba(140,198,63,.85),0 0 20px rgba(140,198,63,.5),inset 0 0 7px rgba(140,198,63,.4)}19%,21%{opacity:.45;box-shadow:0 0 2px rgba(140,198,63,.2)}24%,55%{opacity:.65;box-shadow:0 0 4px rgba(140,198,63,.35)}54%{opacity:.3;box-shadow:none}}',
    '@media(min-width:901px){.nl,.nr{padding:0;font-size:15px}.nl a,.nr a{padding-inline:clamp(12px,1.8vw,30px)}.nav .quote-cta{display:inline-flex;align-items:center;justify-content:center;position:absolute;right:3%;top:50%;transform:translateY(-50%);background:transparent;border:2px solid #8CC63F;color:#8CC63F!important;padding:8px 18px;border-radius:999px;font-size:10.5px;letter-spacing:.24em;text-transform:uppercase;font-weight:600!important;text-decoration:none;text-shadow:0 0 6px rgba(140,198,63,.85);animation:nav-neon-flicker 4.5s infinite;transition:background .35s ease,color .35s ease,box-shadow .35s ease,border-color .35s ease}.nav .quote-cta:hover{animation:none;opacity:1;background:#F6F7F4;border-color:#b4ec64;color:#1a1f52!important;text-shadow:none;box-shadow:0 0 14px rgba(180,236,100,.95),0 0 36px rgba(140,198,63,.85),0 0 70px rgba(140,198,63,.6);text-decoration:none}}',
    '@media(prefers-reduced-motion:reduce){.nav,.navbg,.nav .quote-cta{transition:none;animation:none}}'
  ].join('');

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var bg = document.querySelector('.navbg');
  if (!bg) {
    bg = document.createElement('div');
    bg.className = 'navbg';
    bg.setAttribute('aria-hidden', 'true');
    document.body.prepend(bg);
  }

  var header = document.querySelector('header.nav') || document.querySelector('header');
  if (!header) {
    header = document.createElement('header');
    document.body.prepend(header);
  }
  header.className = 'nav';
  var isHome = /(?:^|\/)(?:index\.html)?$/.test(location.pathname);
  var careersHref = 'careers.html';
  var careersAttr = '';

  header.innerHTML =
    '<nav class="nl" aria-label="Services and industries">' +
      '<a href="services.html">Services</a>' +
      '<a href="industries.html">Industries</a>' +
      '<a href="our-work.html">Our Work</a>' +
    '</nav>' +
    '<a class="logo" href="index.html" aria-label="ADL Facility Services, home"' + (isHome ? ' aria-current="page"' : '') + '>' +
      '<img src="../adl-logo-transparent.png" alt="ADL Facility Services logo" width="64" height="64">' +
    '</a>' +
    '<nav class="nr" aria-label="Safety, contact and careers">' +
      '<a href="safety.html">Safety</a>' +
      '<a href="contact.html">Contact</a>' +
      '<a href="' + careersHref + '"' + careersAttr + '>Careers</a>' +
    '</nav>' +
    '<a class="quote-cta" href="quote.html">Get a Quote</a>' +
    '<a class="q" href="quote.html" style="display:none" id="mq">Get a Quote</a>' +
    '<button class="mb" id="mb" aria-expanded="false" aria-controls="dr">Menu</button>' +
    '<div class="dr-back" id="drBack" aria-hidden="true"></div>' +
    '<nav class="dr" id="dr" aria-label="Mobile navigation">' +
      '<div class="dr-head">' +
        '<a class="dr-brand" href="index.html"><img src="../adl-logo-transparent.png" alt="ADL"><div><strong>ADL Facility</strong><small>Adelaide &amp; SA</small></div></a>' +
        '<button type="button" class="dr-x" id="drX" aria-label="Close menu">&times;</button>' +
      '</div>' +
      '<div class="dr-list">' +
        '<a class="dr-item" href="services.html"><span class="dr-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 6h6M9 10h6M9 14h6"/></svg></span><div><b>Services</b><span>Commercial, healthcare &amp; industrial</span></div></a>' +
        '<a class="dr-item" href="industries.html"><span class="dr-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V7l7-4 7 4v14"/></svg></span><div><b>Industries</b><span>Sectors we care for across SA</span></div></a>' +
        '<a class="dr-item" href="our-work.html"><span class="dr-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg></span><div><b>Our Work</b><span>Recent Adelaide &amp; regional sites</span></div></a>' +
        '<a class="dr-item" href="safety.html"><span class="dr-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><div><b>Safety &amp; WHS</b><span>SWMS, police-cleared &amp; $20M insured</span></div></a>' +
        '<a class="dr-item" href="' + careersHref + '"' + careersAttr + '><span class="dr-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><div><b>Careers</b><span>Join our Adelaide cleaning team</span></div></a>' +
        '<a class="dr-item" href="contact.html"><span class="dr-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span><div><b>Contact</b><span>Call 0452 342 956 or send a message</span></div></a>' +
      '</div>' +
      '<div class="dr-foot">' +
        '<a class="dr-cta" href="quote.html">Get a Free Quote &nearr;</a>' +
        '<div class="dr-sublinks"><a href="tel:0452342956">0452 342 956</a><a href="privacy-policy.html">Privacy Policy</a></div>' +
      '</div>' +
    '</nav>';

  var b = document.getElementById('mb'), d = document.getElementById('dr'), bk = document.getElementById('drBack'), dx = document.getElementById('drX');
  function toggleMenu(open) {
    d.classList.toggle('o', open);
    if (bk) bk.classList.toggle('o', open);
    b.setAttribute('aria-expanded', open);
    b.textContent = open ? 'Close' : 'Menu';
  }
  b.onclick = function () { toggleMenu(!d.classList.contains('o')); };
  if (bk) bk.onclick = function () { toggleMenu(false); };
  if (dx) dx.onclick = function () { toggleMenu(false); b.focus(); };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && d.classList.contains('o')) { toggleMenu(false); b.focus(); }
  });
  d.addEventListener('click', function (e) { if (e.target.closest('a')) toggleMenu(false); });

  function onScroll() {
    document.body.classList.toggle('nav-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

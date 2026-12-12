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
    '@media(max-width:900px){.nl,.nr,.quote-cta{display:none}.nav{grid-template-columns:1fr auto 1fr;padding:env(safe-area-inset-top,0px) 9% 0}.nav .q#mq{grid-column:1;grid-row:1;display:inline-block!important;justify-self:start;font-size:13px;letter-spacing:.1em;text-transform:uppercase;font-weight:600;text-decoration:none;color:#1a1f52}.logo{grid-column:2;grid-row:1}.mb{grid-column:3;grid-row:1;display:block;justify-self:end;background:none;border:1.5px solid #1a1f52;color:#1a1f52;padding:8px 14px;border-radius:30px;font:600 13px inherit;letter-spacing:.12em;text-transform:uppercase;cursor:pointer}.dr{position:absolute;left:0;right:0;top:100%;background:#5aaa6d;padding:10px 9% 22px;flex-direction:column;gap:4px;box-shadow:0 18px 30px rgba(26,31,82,.12)}.dr.o{display:flex}.dr a{padding:12px 0;border-bottom:1px solid rgba(26,31,82,.2);font-size:14px;letter-spacing:.12em;text-transform:uppercase;font-weight:600;text-decoration:none;color:#1a1f52}}',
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
    '<nav class="dr" id="dr" aria-label="Additional navigation">' +
      '<a class="mobile-only" href="index.html">Home</a>' +
      '<a class="mobile-only" href="services.html">Services</a>' +
      '<a class="mobile-only" href="industries.html">Industries</a>' +
      '<a href="our-work.html">Our Work</a>' +
      '<a href="safety.html">Safety</a>' +
      '<a href="' + careersHref + '"' + careersAttr + '>Careers</a>' +
      '<a class="mobile-only" href="contact.html">Contact</a>' +
    '</nav>';

  var b = document.getElementById('mb'), d = document.getElementById('dr');
  function toggleMenu(open) {
    d.classList.toggle('o', open);
    b.setAttribute('aria-expanded', open);
    b.textContent = open ? 'Close' : 'Menu';
  }
  b.onclick = function () { toggleMenu(!d.classList.contains('o')); };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && d.classList.contains('o')) { toggleMenu(false); b.focus(); }
  });
  d.addEventListener('click', function (e) { if (e.target.tagName === 'A') toggleMenu(false); });

  function onScroll() {
    document.body.classList.toggle('nav-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

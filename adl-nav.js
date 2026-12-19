/* Standalone ADL Centered-Logo Angled-Divider Navbar (clean-adl)
   Strictly ADL Brand Palette: #142244 Ink, #324E90 Navy, #53A2C7 Sky, #CFD661 Lime, #F7F9FC/#FFFFFF */
(function () {
  var isInSubdir = /\/hero-concepts\//.test(location.pathname);
  var base = isInSubdir ? '../' : '';
  var file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var isHome = isInSubdir || file === '' || file === 'index.html';

  var css = [
    '.adl-nav-bg{position:fixed;left:0;right:0;top:0;height:calc(108px + env(safe-area-inset-top,0px));z-index:940;pointer-events:none;transition:height .28s ease,background .28s ease,border-color .28s ease,box-shadow .28s ease;background:rgba(247,249,252,.88);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid rgba(50,78,144,.10)}',
    'body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-bg{height:calc(120px + env(safe-area-inset-top,0px));background:linear-gradient(180deg,rgba(20,34,68,.56) 0%,rgba(20,34,68,.20) 60%,transparent 100%);backdrop-filter:none;-webkit-backdrop-filter:none;border-bottom:0}',
    'body.adl-nav-scrolled .adl-nav-bg{height:calc(68px + env(safe-area-inset-top,0px));background:rgba(247,249,252,.95);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid rgba(50,78,144,.12);box-shadow:0 8px 24px rgba(20,34,68,.08)}',

    '.adl-nav{position:fixed;top:0;left:0;right:0;z-index:950;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:env(safe-area-inset-top,0px) 4% 0;min-height:104px;background:transparent;transition:min-height .28s ease,padding .28s ease;font-family:"Poppins","Inter","Helvetica Neue",Arial,sans-serif}',
    'body.adl-nav-scrolled .adl-nav{min-height:68px}',

    '.adl-nav-l,.adl-nav-r{display:flex;align-items:center;gap:0;font-size:13.5px;letter-spacing:.01em;font-weight:500}',
    '.adl-nav-l{justify-content:flex-end;padding-right:clamp(10px,2vw,30px);--adl-div-angle:-21deg}',
    '.adl-nav-r{justify-content:flex-start;padding-left:clamp(10px,2vw,30px);--adl-div-angle:21deg}',

    '.adl-nav-l a,.adl-nav-r a{position:relative;padding:10px clamp(11px,1.5vw,24px);text-decoration:none;white-space:nowrap;color:#142244;font-weight:500;transition:color .22s ease}',
    '.adl-nav-l a::before,.adl-nav-l a:last-child::after,.adl-nav-r a::before,.adl-nav-r a:last-child::after{content:"";position:absolute;top:50%;width:1px;height:30px;background:linear-gradient(transparent,rgba(50,78,144,.32),transparent);transform:translateY(-50%) rotate(var(--adl-div-angle));pointer-events:none;transition:background .22s ease}',
    '.adl-nav-l a::before,.adl-nav-r a::before{left:0}',
    '.adl-nav-l a:last-child::after,.adl-nav-r a:last-child::after{right:0}',
    '.adl-nav-l a:hover,.adl-nav-r a:hover{color:#324E90;text-decoration:underline;text-underline-offset:6px;text-decoration-color:#53A2C7}',
    '.adl-nav-l a.is-on,.adl-nav-r a.is-on{color:#324E90;font-weight:700;text-decoration:underline;text-underline-offset:6px;text-decoration-color:#CFD661;text-decoration-thickness:2px}',

    'body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-l a,body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-r a{color:#FFFFFF}',
    'body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-l a:hover,body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-r a:hover{color:#FBFDD8;text-decoration-color:#CFD661}',
    'body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-l a::before,body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-l a:last-child::after,body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-r a::before,body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-r a:last-child::after{background:linear-gradient(transparent,rgba(255,255,255,.50),transparent)}',

    '.adl-nav-logo{padding:0 12px;display:flex;align-items:center;justify-content:center;text-decoration:none;background:transparent;border:0}',
    '.adl-nav-logo img{display:block;height:86px;width:auto;object-fit:contain;transition:height .28s ease,transform .25s ease;filter:drop-shadow(0 2px 8px rgba(20,34,68,.12))}',
    '.adl-nav-logo:hover img{transform:scale(1.05)}',
    'body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-logo img{height:92px;background:radial-gradient(circle,rgba(255,255,255,.92) 48%,rgba(255,255,255,0) 70%);border-radius:50%;padding:3px;filter:drop-shadow(0 3px 12px rgba(20,34,68,.24))}',
    'body.adl-nav-scrolled .adl-nav-logo img{height:52px}',

    '.adl-nav-cta{display:inline-flex;align-items:center;gap:8px;position:absolute;right:3%;top:50%;transform:translateY(-50%);height:38px;padding:0 16px 0 6px;border-radius:999px;text-decoration:none;color:#FFFFFF;font-size:12px;font-weight:600;letter-spacing:-.01em;background:linear-gradient(120deg,#142244 0%,#324E90 52%,#53A2C7 100%);border:1.5px solid rgba(255,255,255,.65);box-shadow:0 6px 16px -3px rgba(20,34,68,.30);transition:transform .24s ease,box-shadow .24s ease,height .24s ease}',
    '.adl-nav-cta:hover{transform:translateY(calc(-50% - 2px));box-shadow:0 10px 24px -3px rgba(50,78,144,.42);color:#FFFFFF}',
    '.adl-nav-cta-ico{position:relative;width:26px;height:26px;border-radius:50%;background:#FFFFFF;color:#324E90;display:grid;place-items:center;flex:none}',
    '.adl-nav-cta-ico svg{width:13px;height:13px}',
    '.adl-nav-cta-dot{position:absolute;top:3px;right:3px;width:5.5px;height:5.5px;border-radius:50%;background:#CFD661;border:1px solid #FFFFFF}',
    'body.adl-nav-scrolled .adl-nav-cta{height:36px;font-size:11.5px}',

    '.adl-nav-mq,.adl-nav-mb,.adl-nav-dr{display:none}',

    '@media(max-width:1120px){.adl-nav-l a,.adl-nav-r a{padding:10px 10px;font-size:12.5px}.adl-nav-cta{right:2%;padding:0 12px 0 5px;font-size:11px}}',
    '@media(max-width:960px){' +
      '.adl-nav-l,.adl-nav-r,.adl-nav-cta{display:none}' +
      '.adl-nav{grid-template-columns:1fr auto 1fr;padding:env(safe-area-inset-top,0px) 5% 0;min-height:74px}' +
      '.adl-nav-bg{height:calc(74px + env(safe-area-inset-top,0px))}' +
      'body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-bg{height:calc(82px + env(safe-area-inset-top,0px))}' +
      '.adl-nav-logo{grid-column:2;grid-row:1;padding:0 8px}' +
      '.adl-nav-logo img,body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-logo img{height:52px}' +
      'body.adl-nav-scrolled .adl-nav-logo img{height:44px}' +
      '.adl-nav-mq{grid-column:1;grid-row:1;display:inline-flex;align-items:center;justify-self:start;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;font-weight:700;text-decoration:none;color:#142244;white-space:nowrap}' +
      'body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-mq{color:#FFFFFF}' +
      '.adl-nav-mb{grid-column:3;grid-row:1;display:inline-flex;align-items:center;justify-content:center;justify-self:end;background:rgba(255,255,255,.88);border:1.5px solid rgba(50,78,144,.28);color:#142244;padding:7px 14px;border-radius:999px;font-family:inherit;font-size:11.5px;font-weight:700;letter-spacing:.10em;text-transform:uppercase;cursor:pointer}' +
      'body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-mb{background:rgba(20,34,68,.42);border-color:rgba(255,255,255,.55);color:#FFFFFF}' +
      '.adl-nav-dr{position:absolute;left:0;right:0;top:100%;background:#F7F9FC;border-bottom:1px solid rgba(50,78,144,.14);padding:10px 6% 22px;flex-direction:column;gap:2px;box-shadow:0 18px 34px rgba(20,34,68,.14)}' +
      '.adl-nav-dr.is-open{display:flex}' +
      '.adl-nav-dr a{padding:12px 4px;border-bottom:1px solid rgba(50,78,144,.10);font-size:13.5px;letter-spacing:.06em;text-transform:uppercase;font-weight:600;text-decoration:none;color:#142244}' +
      '.adl-nav-dr a:last-child{border-bottom:0}' +
      '.adl-nav-dr a.is-on{color:#324E90}' +
    '}',
    '@media(prefers-reduced-motion:reduce){.adl-nav,.adl-nav-bg,.adl-nav-logo img,.adl-nav-cta{transition:none}}'
  ].join('');

  var style = document.createElement('style');
  style.id = 'adl-nav-style';
  style.textContent = css;
  document.head.appendChild(style);

  if (isHome) {
    document.body.classList.add('adl-nav-hero');
  }

  var bg = document.querySelector('.adl-nav-bg');
  if (!bg) {
    bg = document.createElement('div');
    bg.className = 'adl-nav-bg';
    bg.setAttribute('aria-hidden', 'true');
    document.body.prepend(bg);
  }

  var oldHeader = document.querySelector('header.top-center') || document.querySelector('header#adlNavHost') || document.querySelector('header');
  var header = document.createElement('header');
  header.className = 'adl-nav';
  header.id = 'adlNavBar';
  header.setAttribute('aria-label', 'Primary navigation');

  function link(href, label) {
    var target = base + href;
    var active = (!isHome && file === href.toLowerCase()) ? ' class="is-on" aria-current="page"' : '';
    return '<a href="' + target + '"' + active + '>' + label + '</a>';
  }

  var homeHref = isInSubdir ? '../index.html' : 'hero-concepts/v4-3-salesmore-split.html';
  var logoSrc = base + 'adl-logo-transparent.png';
  var quoteHref = base + 'quote.html';

  header.innerHTML =
    '<nav class="adl-nav-l" aria-label="Services and work">' +
      link('services.html', 'Services') +
      link('industries.html', 'Industries') +
      link('our-work.html', 'Our Work') +
    '</nav>' +
    '<a class="adl-nav-logo" href="' + homeHref + '" aria-label="ADL Facility Services, home"' + (isHome ? ' aria-current="page"' : '') + '>' +
      '<img src="' + logoSrc + '" alt="ADL Facility Services">' +
    '</a>' +
    '<nav class="adl-nav-r" aria-label="Safety, careers and contact">' +
      link('safety.html', 'Safety') +
      link('careers.html', 'Careers') +
      link('contact.html', 'Contact') +
    '</nav>' +
    '<a class="adl-nav-cta" href="' + quoteHref + '">' +
      '<span class="adl-nav-cta-ico" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="m9 12 2 2 4-4"/></svg>' +
        '<span class="adl-nav-cta-dot"></span>' +
      '</span>' +
      '<span>Get a Quote →</span>' +
    '</a>' +
    '<a class="adl-nav-mq" href="' + quoteHref + '">Get a Quote</a>' +
    '<button class="adl-nav-mb" id="adlNavMb" type="button" aria-expanded="false" aria-controls="adlNavDr">Menu</button>' +
    '<nav class="adl-nav-dr" id="adlNavDr" aria-label="Mobile navigation">' +
      '<a href="' + homeHref + '"' + (isHome ? ' class="is-on"' : '') + '>Home</a>' +
      link('services.html', 'Services') +
      link('industries.html', 'Industries') +
      link('our-work.html', 'Our Work') +
      link('safety.html', 'Safety') +
      link('careers.html', 'Careers') +
      link('contact.html', 'Contact') +
      '<a href="' + quoteHref + '">Get a Quote</a>' +
    '</nav>';

  if (oldHeader && oldHeader.parentNode) {
    oldHeader.parentNode.replaceChild(header, oldHeader);
  } else {
    document.body.prepend(header);
  }

  var mb = document.getElementById('adlNavMb');
  var dr = document.getElementById('adlNavDr');
  function setOpen(open) {
    dr.classList.toggle('is-open', open);
    mb.setAttribute('aria-expanded', String(open));
    mb.textContent = open ? 'Close' : 'Menu';
  }
  mb.addEventListener('click', function () { setOpen(!dr.classList.contains('is-open')); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && dr.classList.contains('is-open')) { setOpen(false); mb.focus(); }
  });
  dr.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setOpen(false);
  });

  function onScroll() {
    document.body.classList.toggle('adl-nav-scrolled', window.scrollY > 12);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

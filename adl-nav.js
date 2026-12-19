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

    '.adl-nav-l a,.adl-nav-r a{position:relative;padding:10px clamp(11px,1.5vw,24px);text-decoration:none;white-space:nowrap;color:#142244;font-weight:500;transition:color .24s ease,transform .28s cubic-bezier(.22,1.3,.36,1)}',
    '.adl-nav-l a::before,.adl-nav-l a:last-child::after,.adl-nav-r a::before,.adl-nav-r a:last-child::after{content:"";position:absolute;top:50%;width:1px;height:30px;background:linear-gradient(transparent,rgba(50,78,144,.32),transparent);transform:translateY(-50%) rotate(var(--adl-div-angle));pointer-events:none;transition:background .28s ease,height .28s ease,transform .28s ease}',
    '.adl-nav-l a::before,.adl-nav-r a::before{left:0}',
    '.adl-nav-l a:last-child::after,.adl-nav-r a:last-child::after{right:0}',
    '.adl-nav-l a > span,.adl-nav-r a > span{position:relative;display:inline-block}',
    '.adl-nav-l a > span::after,.adl-nav-r a > span::after{content:"";position:absolute;left:0;right:0;bottom:-4px;height:2px;border-radius:99px;background:linear-gradient(90deg,#53A2C7 0%,#CFD661 100%);transform:scaleX(0);transform-origin:left center;transition:transform .34s cubic-bezier(.16,1,.3,1)}',
    '.adl-nav-l a:hover,.adl-nav-r a:hover{color:#324E90;transform:translateY(-2px)}',
    '.adl-nav-l a:hover > span::after,.adl-nav-r a:hover > span::after,.adl-nav-l a.is-on > span::after,.adl-nav-r a.is-on > span::after{transform:scaleX(1)}',
    '.adl-nav-l a:hover::before,.adl-nav-r a:hover::before{height:36px;background:linear-gradient(transparent,#53A2C7,#CFD661,transparent)}',
    '.adl-nav-l a.is-on,.adl-nav-r a.is-on{color:#324E90;font-weight:700}',

    '/* Choreographed Outward-from-Center Landing Animations */',
    '@keyframes adlNavLogoIn{0%{opacity:0;transform:translateY(-18px) scale(.84);filter:blur(4px)}100%{opacity:1;transform:translateY(0) scale(1);filter:blur(0)}}',
    '@keyframes adlNavFanLeft{0%{opacity:0;transform:translateX(18px) translateY(-6px);filter:blur(4px)}100%{opacity:1;transform:translateX(0) translateY(0);filter:blur(0)}}',
    '@keyframes adlNavFanRight{0%{opacity:0;transform:translateX(-18px) translateY(-6px);filter:blur(4px)}100%{opacity:1;transform:translateX(0) translateY(0);filter:blur(0)}}',
    '@keyframes adlNavCtaPop{0%{opacity:0;transform:translateY(calc(-50% - 12px)) scale(.9)}100%{opacity:1;transform:translateY(-50%) scale(1)}}',
    '@keyframes adlNavDrawerIn{0%{opacity:0;transform:translateX(-12px)}100%{opacity:1;transform:translateX(0)}}',
    '.adl-nav-logo{animation:adlNavLogoIn .72s cubic-bezier(.22,1.2,.36,1) backwards}',
    '.adl-nav-l a:nth-child(3){animation:adlNavFanLeft .62s cubic-bezier(.16,1,.3,1) .08s backwards}',
    '.adl-nav-l a:nth-child(2){animation:adlNavFanLeft .62s cubic-bezier(.16,1,.3,1) .15s backwards}',
    '.adl-nav-l a:nth-child(1){animation:adlNavFanLeft .62s cubic-bezier(.16,1,.3,1) .22s backwards}',
    '.adl-nav-r a:nth-child(1){animation:adlNavFanRight .62s cubic-bezier(.16,1,.3,1) .08s backwards}',
    '.adl-nav-r a:nth-child(2){animation:adlNavFanRight .62s cubic-bezier(.16,1,.3,1) .15s backwards}',
    '.adl-nav-r a:nth-child(3){animation:adlNavFanRight .62s cubic-bezier(.16,1,.3,1) .22s backwards}',
    '.adl-nav-cta{animation:adlNavCtaPop .68s cubic-bezier(.22,1.2,.36,1) .28s backwards,adlCrLiquidFlow 7s 1s ease-in-out infinite alternate}',
    '.adl-nav-cta-arr{display:inline-block;transition:transform .28s cubic-bezier(.22,1.3,.36,1)}',
    '.adl-nav-cta:hover .adl-nav-cta-arr{transform:translateX(4px)}',
    '.adl-nav-cta:hover .adl-nav-cta-ico{transform:scale(1.1) rotate(-8deg)}',
    '.adl-nav-cta-ico{transition:transform .3s cubic-bezier(.22,1.35,.36,1)}',
    '.adl-nav-dr.is-open a{animation:adlNavDrawerIn .36s cubic-bezier(.16,1,.3,1) both}',
    '.adl-nav-dr.is-open a:nth-child(1){animation-delay:.02s}.adl-nav-dr.is-open a:nth-child(2){animation-delay:.05s}.adl-nav-dr.is-open a:nth-child(3){animation-delay:.08s}.adl-nav-dr.is-open a:nth-child(4){animation-delay:.11s}.adl-nav-dr.is-open a:nth-child(5){animation-delay:.14s}.adl-nav-dr.is-open a:nth-child(6){animation-delay:.17s}.adl-nav-dr.is-open a:nth-child(7){animation-delay:.20s}.adl-nav-dr.is-open a:nth-child(8){animation-delay:.23s}',

    'body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-l a,body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-r a{color:#FFFFFF}',
    'body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-l a:hover,body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-r a:hover{color:#FBFDD8;text-decoration-color:#CFD661}',
    'body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-l a::before,body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-l a:last-child::after,body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-r a::before,body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-r a:last-child::after{background:linear-gradient(transparent,rgba(255,255,255,.50),transparent)}',

    '.adl-nav-logo{padding:0 12px;display:flex;align-items:center;justify-content:center;text-decoration:none;background:transparent;border:0}',
    '.adl-nav-logo img{display:block;height:86px;width:auto;object-fit:contain;transition:height .28s ease,transform .25s ease;filter:drop-shadow(0 2px 8px rgba(20,34,68,.12))}',
    '.adl-nav-logo:hover img{transform:scale(1.07) rotate(-3deg);filter:drop-shadow(0 6px 16px rgba(83,162,199,.34))}',
    'body.adl-nav-hero:not(.adl-nav-scrolled) .adl-nav-logo img{height:92px;background:radial-gradient(circle,rgba(255,255,255,.92) 48%,rgba(255,255,255,0) 70%);border-radius:50%;padding:3px;filter:drop-shadow(0 3px 12px rgba(20,34,68,.24))}',
    'body.adl-nav-scrolled .adl-nav-logo img{height:52px}',

    '.adl-nav-cta{display:inline-flex;align-items:center;gap:8px;position:absolute;right:3%;top:50%;transform:translateY(-50%);height:40px;padding:0 16px 0 6px;border-radius:9999px;text-decoration:none;color:#FFFFFF;font-size:12px;font-weight:600;letter-spacing:-.01em;background:linear-gradient(120deg,#142244 0%,#284688 32%,#3B7FB8 62%,#53A2C7 84%,#7CC5DF 100%);background-size:210% 210%;border:1.5px solid rgba(255,255,255,.65);box-shadow:inset 0 2px 3px rgba(255,255,255,.68),inset 0 -2px 6px rgba(20,34,68,.42),0 8px 20px -4px rgba(50,78,144,.38);animation:adlCrLiquidFlow 7s ease-in-out infinite alternate;transition:transform .24s ease,box-shadow .24s ease,height .24s ease}',
    '.adl-nav-cta:hover{transform:translateY(calc(-50% - 2px)) scale(1.02);box-shadow:inset 0 2px 4px rgba(255,255,255,.88),inset 0 -2px 6px rgba(20,34,68,.38),0 12px 26px -3px rgba(83,162,199,.52);color:#FFFFFF}',
    '.adl-nav-cta-ico{position:relative;width:26px;height:26px;border-radius:50%;background:#FFFFFF;color:#324E90;display:grid;place-items:center;flex:none;box-shadow:0 2px 6px rgba(20,34,68,.20)}',
    '.adl-nav-cta-ico svg{width:13px;height:13px}',
    '.adl-nav-cta-dot{position:absolute;top:3px;right:3px;width:5.5px;height:5.5px;border-radius:50%;background:#CFD661;border:1px solid #FFFFFF}',
    'body.adl-nav-scrolled .adl-nav-cta{height:36px;font-size:11.5px}',

    '/* Shared Liquid-Glass Quote CTA (.cr-apply-cta) across all pages */',
    '.cr-apply-cta{--bx:50%;--by:50%;--tx:0px;--ty:0px;position:relative;isolation:isolate;display:inline-flex;align-items:center;gap:12px;height:52px;padding:0 26px 0 8px;border-radius:9999px;text-decoration:none;color:#FFFFFF!important;font-family:"Poppins","Inter",sans-serif;font-size:14px;font-weight:600;letter-spacing:-.01em;background:linear-gradient(120deg,#142244 0%,#284688 32%,#3B7FB8 62%,#53A2C7 84%,#7CC5DF 100%);background-size:210% 210%;border:1.5px solid rgba(255,255,255,.6);box-shadow:inset 0 2px 3px rgba(255,255,255,.72),inset 0 -3px 7px rgba(20,34,68,.46),inset 0 0 14px rgba(124,197,223,.32),0 12px 26px -4px rgba(50,78,144,.38),0 8px 22px -2px rgba(83,162,199,.40);overflow:visible;transform:translate3d(var(--tx),var(--ty),0);transition:transform .32s cubic-bezier(.22,1.2,.36,1),box-shadow .32s ease,border-color .28s ease;animation:adlCrLiquidFlow 7s ease-in-out infinite alternate}',
    '.cr-apply-cta::before{content:"";position:absolute;left:8%;right:8%;bottom:-11px;height:24px;border-radius:999px;background:linear-gradient(90deg,rgba(50,78,144,.52) 0%,rgba(83,162,199,.72) 52%,rgba(207,214,97,.78) 100%);filter:blur(15px);z-index:-1;opacity:.82;transition:opacity .32s ease,transform .32s ease,filter .32s ease;pointer-events:none}',
    '.cr-apply-cta::after{content:"";position:absolute;inset:-4px;border-radius:9999px;border:1.5px solid rgba(83,162,199,0);background:linear-gradient(120deg,rgba(83,162,199,.22),rgba(207,214,97,.22));opacity:0;transform:scale(.94);z-index:-2;filter:blur(2px);transition:opacity .35s ease,transform .42s cubic-bezier(.22,1.2,.36,1),border-color .35s ease;pointer-events:none}',
    '.cr-apply-glass{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none;z-index:0}',
    '.cr-apply-glass::before{content:"";position:absolute;left:10px;right:10px;top:2px;height:44%;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.52) 0%,rgba(255,255,255,.08) 70%,transparent 100%)}',
    '.cr-apply-glass::after{content:"";position:absolute;inset:0;background:radial-gradient(130px circle at var(--bx) var(--by),rgba(255,255,255,.58),rgba(207,214,97,.26) 42%,transparent 72%);opacity:0;transition:opacity .28s ease}',
    '.cr-apply-badge{position:relative;z-index:1;width:36px;height:36px;border-radius:50%;background:#FFFFFF;display:grid;place-items:center;flex:none;box-shadow:0 3px 10px rgba(20,34,68,.22),inset 0 -1px 2px rgba(50,78,144,.14);transition:transform .36s cubic-bezier(.22,1.35,.36,1),box-shadow .3s ease}',
    '.cr-apply-badge svg{width:17px;height:17px;color:#324E90}',
    '.cr-apply-dot{position:absolute;top:5px;right:5px;width:7px;height:7px;border-radius:50%;background:#CFD661;border:1.5px solid #FFFFFF;box-shadow:0 0 6px rgba(207,214,97,.95)}',
    '.cr-apply-label{position:relative;z-index:1;display:inline-flex;align-items:center;gap:6px;color:#FFFFFF!important;text-shadow:0 1px 2px rgba(20,34,68,.28);white-space:nowrap}',
    '.cr-apply-arrow{display:inline-block;color:#FFFFFF!important;transition:transform .32s cubic-bezier(.22,1.3,.36,1)}',
    '.cr-apply-cta:hover{transform:translate3d(var(--tx),calc(var(--ty) - 4px),0) scale(1.03);border-color:rgba(255,255,255,.92);box-shadow:inset 0 2px 4px rgba(255,255,255,.92),inset 0 -3px 8px rgba(20,34,68,.38),inset 0 0 20px rgba(207,214,97,.36),0 18px 38px -4px rgba(50,78,144,.46),0 12px 30px -2px rgba(83,162,199,.56);color:#FFFFFF!important}',
    '.cr-apply-cta:hover::before{opacity:1;transform:scaleX(1.1) translateY(3px);filter:blur(18px)}',
    '.cr-apply-cta:hover::after{opacity:1;transform:scale(1.04);border-color:rgba(207,214,97,.65)}',
    '.cr-apply-cta:hover .cr-apply-glass::after{opacity:1}',
    '.cr-apply-cta:hover .cr-apply-badge{transform:scale(1.1) rotate(-8deg);box-shadow:0 6px 14px rgba(20,34,68,.28)}',
    '.cr-apply-cta:hover .cr-apply-arrow{transform:translateX(5px)}',
    '.cr-apply-cta:active{transform:translate3d(var(--tx),-1px,0) scale(.985)}',
    '@keyframes adlCrLiquidFlow{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:20% 50%}}',
    '.av-ft-bottom-bar{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:24px 0 8px}',
    '.av-ft-bottom-bar .av-ft-brand-lockup{justify-content:center;margin:0}',
    '.av-ft-bottom-bar .av-ft-copy{margin:0;text-align:center}',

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
    '@media(prefers-reduced-motion:reduce){.adl-nav,.adl-nav-bg,.adl-nav-logo,.adl-nav-logo img,.adl-nav-l a,.adl-nav-r a,.adl-nav-cta,.adl-nav-dr.is-open a{transition:none!important;animation:none!important}}'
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
    return '<a href="' + target + '"' + active + '><span>' + label + '</span></a>';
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
      '<span>Get a Quote <span class="adl-nav-cta-arr">→</span></span>' +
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

  /* Bind magnetic spotlight to all .cr-apply-cta buttons once DOM is ready */
  function bindLiquidCtas() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('.cr-apply-cta').forEach(function (btn) {
      if (btn.dataset.adlMagnetic) return;
      btn.dataset.adlMagnetic = '1';
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width;
        var y = (e.clientY - r.top) / r.height;
        btn.style.setProperty('--bx', (x * 100).toFixed(1) + '%');
        btn.style.setProperty('--by', (y * 100).toFixed(1) + '%');
        btn.style.setProperty('--tx', ((x - 0.5) * 8).toFixed(2) + 'px');
        btn.style.setProperty('--ty', ((y - 0.5) * 6).toFixed(2) + 'px');
      });
      btn.addEventListener('mouseleave', function () {
        btn.style.setProperty('--tx', '0px');
        btn.style.setProperty('--ty', '0px');
      });
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindLiquidCtas);
  } else {
    bindLiquidCtas();
  }
})();

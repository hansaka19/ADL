/* ADL Facility Services — Full-Bleed Architectural Grid Footer ("evolve" editorial concept + Adelaide skyline).
   Data sourced from ADL SRS v1.0 & Drive inventory (FR-001, FR-006, FR-013, FR-021, FR-029). */
(function () {
  var css = [
    'footer.site-footer{position:relative;width:100%;min-height:84vh;margin:0!important;padding:0!important;background:#050b18!important;color:#fff;text-align:left;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;border-top:1px solid rgba(140,198,63,.18);box-sizing:border-box}',
    '.site-footer *{box-sizing:border-box}',
    /* Moody monochrome Adelaide skyline emerging from pure dark top, like the evolve reference */
    '.ft-bg{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}',
    '.ft-bg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 72%;filter:grayscale(1) brightness(.55) contrast(1.32);opacity:.62;-webkit-mask-image:linear-gradient(180deg,transparent 0%,transparent 18%,rgba(0,0,0,.6) 38%,rgba(0,0,0,1) 58%,rgba(0,0,0,.35) 100%);mask-image:linear-gradient(180deg,transparent 0%,transparent 18%,rgba(0,0,0,.6) 38%,rgba(0,0,0,1) 58%,rgba(0,0,0,.35) 100%)}',
    '.ft-bg::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 60% 45% at 50% 48%,rgba(140,198,63,.16),transparent 70%),linear-gradient(180deg,#050b18 0%,rgba(5,11,24,.82) 24%,rgba(8,22,38,.42) 50%,rgba(5,11,24,.88) 82%,#050b18 100%)}',
    /* Full-height vertical architectural grid lines */
    '.ft-lines{position:absolute;inset:0;z-index:1;pointer-events:none;background-image:repeating-linear-gradient(90deg,rgba(140,198,63,.065) 0,rgba(140,198,63,.065) 1px,transparent 1px,transparent calc(100% / 16))}',
    /* Top micro editorial bar */
    '.ft-topbar{position:relative;z-index:2;display:grid;grid-template-columns:1.1fr 1.2fr 1.1fr auto;gap:24px;align-items:center;padding:28px clamp(20px,4.5vw,64px);border-bottom:1px solid rgba(255,255,255,.07)}',
    '.ft-neon-cta{display:inline-flex;align-items:center;gap:8px;padding:11px 22px;border-radius:999px;background:rgba(140,198,63,.12);border:1px solid rgba(140,198,63,.65);color:#fff!important;text-decoration:none!important;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;box-shadow:0 0 18px rgba(140,198,63,.22);transition:all .22s ease;white-space:nowrap}',
    '.ft-neon-cta:hover{background:#8CC63F;color:#050b18!important;box-shadow:0 0 26px rgba(140,198,63,.5);transform:translateY(-1px)}',
    '.ft-brand{display:inline-flex;align-items:center;gap:12px;text-decoration:none!important;color:#fff!important}',
    '.ft-brand img{width:42px;height:42px;object-fit:contain;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95) 55%,rgba(140,198,63,.2) 70%,transparent 76%);padding:3px}',
    '.ft-brand span{font-size:14px;font-weight:700;letter-spacing:.04em;line-height:1.2}',
    '.ft-brand small{display:block;font-size:10px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:#8CC63F;margin-top:2px}',
    '.ft-micro{margin:0;font-size:11.5px;line-height:1.45;color:rgba(255,255,255,.72);letter-spacing:.01em}',
    '.ft-micro strong{display:block;color:#fff;font-weight:600}',
    '.ft-micro a{color:#fff!important;text-decoration:none}',
    '.ft-micro a:hover{color:#8CC63F!important;text-decoration:underline}',
    /* Center hero statement */
    '.ft-stage{position:relative;z-index:2;padding:clamp(72px,13vh,138px) clamp(20px,4.5vw,64px);text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center}',
    '.ft-kicker{margin:0 0 12px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#8CC63F}',
    '.ft-statement{margin:0;font-size:clamp(26px,3.6vw,48px);font-weight:500;line-height:1.14;letter-spacing:-.03em;color:#fff;max-width:22ch}',
    '.ft-bigmail{margin:6px 0 0;font-size:clamp(20px,2.9vw,40px);font-weight:400;line-height:1.2;letter-spacing:-.025em;color:#8CC63F!important;text-decoration:none!important;border-bottom:1px solid rgba(140,198,63,.35);padding-bottom:3px;transition:color .25s ease,border-color .25s ease,text-shadow .25s ease;word-break:break-all}',
    '.ft-bigmail:hover{color:#8CC63F!important;border-bottom-color:#8CC63F;text-shadow:0 0 22px rgba(140,198,63,.55);text-decoration:none!important}',
    /* Bottom 4-column Swiss index grid: (a.) (b.) (c.) (d.) */
    '.ft-cols{position:relative;z-index:2;display:grid;grid-template-columns:1.1fr .95fr 1.15fr 1fr;gap:32px;padding:34px clamp(20px,4.5vw,64px) calc(38px + env(safe-area-inset-bottom,0px));border-top:1px solid rgba(255,255,255,.08);background:linear-gradient(180deg,rgba(5,11,24,.35),rgba(5,11,24,.82))}',
    '.ft-idx{margin:0 0 14px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#8CC63F}',
    '.ft-col-body{font-size:12.5px;line-height:1.65;color:rgba(255,255,255,.72)}',
    '.ft-col-body p{margin:0 0 10px}',
    '.ft-col-body a{color:rgba(255,255,255,.82)!important;text-decoration:none;transition:color .2s ease}',
    '.ft-col-body a:hover,.ft-col-body a[aria-current="page"]{color:#8CC63F!important;text-decoration:underline;text-underline-offset:4px}',
    '.ft-col-body a[aria-current="page"]{font-weight:700}',
    '.ft-nav-grid{display:grid;grid-template-columns:1fr 1fr;gap:5px 14px;list-style:none;margin:0;padding:0}',
    '.ft-srv-list{display:grid;gap:4px;list-style:none;margin:0 0 12px;padding:0}',
    '.ft-inline-links{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:10px;font-size:12px}',
    /* Minimal architectural input box like evolve (c.) NEWSLETTER */
    '.ft-miniform{margin-top:12px;display:flex;flex-direction:column;gap:10px;max-width:300px}',
    '.ft-miniform input{width:100%;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.22);color:#fff;padding:10px 12px;font:12.5px inherit;border-radius:0;outline:none;transition:border-color .2s ease,background .2s ease}',
    '.ft-miniform input::placeholder{color:rgba(255,255,255,.42)}',
    '.ft-miniform input:focus{border-color:#8CC63F;background:rgba(140,198,63,.06)}',
    '.ft-miniform button{align-self:flex-start;background:none;border:0;padding:0;color:#fff;font:700 11.5px inherit;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:color .2s ease,transform .2s ease}',
    '.ft-miniform button:hover{color:#8CC63F;transform:translateX(3px)}',
    '.ft-trust-line{margin-top:10px;font-size:11px;color:rgba(140,198,63,.78);letter-spacing:.03em}',
    '.ft-ack{position:relative;z-index:2;padding:24px clamp(20px,4.5vw,64px);border-top:1px solid rgba(255,255,255,.08);background:rgba(5,11,24,.92);display:grid;grid-template-columns:220px 1fr;gap:24px;align-items:start}',
    '.ft-ack-title{margin:0;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#8CC63F}',
    '.ft-ack-copy{margin:0;font-size:12px;line-height:1.65;color:rgba(255,255,255,.68);max-width:78ch}',
    '@media(max-width:1024px){.ft-topbar{grid-template-columns:1fr 1fr;gap:16px}.ft-cols{grid-template-columns:1fr 1fr;gap:28px 24px}}',
    '@media(max-width:640px){footer.site-footer{min-height:0}.ft-ack{grid-template-columns:1fr;gap:10px;padding:22px 6%}.ft-lines{background-image:repeating-linear-gradient(90deg,rgba(140,198,63,.06) 0,rgba(140,198,63,.06) 1px,transparent 1px,transparent calc(100% / 8))}.ft-topbar{grid-template-columns:1fr;align-items:flex-start;padding:24px 6%}.ft-stage{padding:56px 6%}.ft-cols{grid-template-columns:1fr 1fr;gap:26px 16px;padding:28px 6% calc(34px + env(safe-area-inset-bottom,0px))}.ft-nav-grid{grid-template-columns:1fr}}',
    '@media(max-width:400px){.ft-cols{grid-template-columns:1fr}}',
    '@media(prefers-reduced-motion:reduce){.site-footer *{transition:none!important}}'
  ].join('');

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var footer = document.querySelector('footer');
  if (!footer) {
    footer = document.createElement('footer');
    document.body.appendChild(footer);
  }
  footer.className = 'site-footer';

  var curFile = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  function link(href, label) {
    var active = curFile === href.toLowerCase() ? ' aria-current="page"' : '';
    return '<li><a href="' + href + '"' + active + '>' + label + '</a></li>';
  }

  footer.innerHTML =
    '<div class="ft-bg" aria-hidden="true"><img src="Adelaide_skyline_with_St_Peter_697a496f_2K.jpg" alt="" loading="lazy"></div>' +
    '<div class="ft-lines" aria-hidden="true"></div>' +
    '<div class="ft-topbar">' +
      '<a class="ft-brand" href="index.html">' +
        '<img src="adl-logo-transparent.png" alt="ADL Facility Services" width="42" height="42" loading="lazy">' +
        '<span>ADL Facility Services<small>Care for Every Corner</small></span>' +
      '</a>' +
      '<p class="ft-micro"><strong>Commercial, industrial &amp; specialist cleaning.</strong>Built on WHS precision across South Australia.</p>' +
      '<p class="ft-micro"><strong><a href="tel:0452342956">0452 342 956</a></strong>Adelaide &amp; Regional SA · ABN 94 694 260 994</p>' +
      '<div><a class="ft-neon-cta" href="quote.html">Get a Quote ↗</a></div>' +
    '</div>' +
    '<div class="ft-stage">' +
      '<p class="ft-kicker">Adelaide · South Australia</p>' +
      '<h2 class="ft-statement">Let’s keep every corner spotless, together.</h2>' +
      '<a class="ft-bigmail" href="mailto:adlfacilityservices@gmail.com">adlfacilityservices@gmail.com</a>' +
    '</div>' +
    '<div class="ft-cols">' +
      '<div class="ft-col-body">' +
        '<h3 class="ft-idx">(a.) Contact</h3>' +
        '<p><a href="mailto:adlfacilityservices@gmail.com">adlfacilityservices@gmail.com</a><br>' +
        '<a href="tel:0452342956">0452 342 956</a><br>' +
        'Adelaide &amp; Regional South Australia<br>' +
        'www.adlfacility.com.au</p>' +
        '<div class="ft-inline-links"><a href="contact.html">Contact Us</a><a href="feedback.html">Client Feedback</a></div>' +
      '</div>' +
      '<div class="ft-col-body">' +
        '<h3 class="ft-idx">(b.) Navigation</h3>' +
        '<ul class="ft-nav-grid">' +
          link('index.html', 'Home') +
          link('services.html', 'Services') +
          link('industries.html', 'Industries') +
          link('our-work.html', 'Our Work') +
          link('safety.html', 'Safety & WHS') +
          link('capability-statement.html', 'Capability') +
          link('careers.html', 'Careers') +
          link('quote.html', 'Get a Quote') +
        '</ul>' +
      '</div>' +
      '<div class="ft-col-body">' +
        '<h3 class="ft-idx">(c.) Facility Audit</h3>' +
        '<p>Book a site walk-through or tailored cleaning scope.<br>No lock-in quotes · 24h response.</p>' +
        '<form class="ft-miniform" action="quote.html" method="get">' +
          '<label for="ftEmail" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)">Email address</label>' +
          '<input id="ftEmail" name="email" type="email" placeholder="enter your work email" required>' +
          '<button type="submit">Request Scope ↗</button>' +
        '</form>' +
      '</div>' +
      '<div class="ft-col-body">' +
        '<h3 class="ft-idx">(d.) Legal &amp; Trust</h3>' +
        '<p>© 2026 ADL Facility Services Pty Ltd<br>' +
        'ABN 94 694 260 994</p>' +
        '<p class="ft-trust-line">WHS &amp; SWMS · Police-Cleared · $20M Liability</p>' +
        '<div class="ft-inline-links">' +
          '<a href="privacy-policy.html">Privacy Policy</a>' +
          '<a href="https://www.instagram.com/" target="_blank" rel="noopener">Instagram</a>' +
          '<a href="https://www.facebook.com/" target="_blank" rel="noopener">Facebook</a>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="ft-ack">' +
      '<h3 class="ft-ack-title">Acknowledgement of Country</h3>' +
      '<p class="ft-ack-copy">ADL Facility Services acknowledges the connection of people, land and communities within the areas that we work. We pay our respects to Elders past, present and emerging. We seek to maintain meaningful partnerships by undertaking appropriate engagement practices within ADL and our communities.</p>' +
    '</div>';
})();

/* ADL Facility Services — Tall Architectural Navy Footer with Monumental Wordmark */
(function () {
  var css = [
    'footer.site-footer{position:relative;width:100%;min-height:74vh;margin:0!important;padding:clamp(32px,4.5vw,52px) clamp(24px,5.5vw,76px) calc(24px + env(safe-area-inset-bottom,0px))!important;background:radial-gradient(ellipse 65% 55% at 85% 15%,rgba(140,198,63,.12),transparent 65%),#0f1433!important;color:#fff;text-align:left;font-family:inherit;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;box-sizing:border-box}',
    '.site-footer *{box-sizing:border-box}',
    /* Top status strip */
    '.ft-bar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;padding-bottom:24px;border-bottom:1px solid rgba(255,255,255,.1)}',
    '.ft-status{display:inline-flex;align-items:center;gap:10px;font-size:11.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.78)}',
    '.ft-dot{width:8px;height:8px;border-radius:50%;background:#8CC63F;box-shadow:0 0 12px rgba(140,198,63,.85)}',
    '.ft-topbtn{background:none;border:1px solid rgba(255,255,255,.2);border-radius:999px;padding:7px 16px;color:rgba(255,255,255,.8);font:600 11px inherit;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:border-color .2s ease,color .2s ease,background .2s ease}',
    '.ft-topbtn:hover{border-color:#8CC63F;color:#8CC63F;background:rgba(140,198,63,.08)}',
    /* Main middle split */
    '.ft-main{display:grid;grid-template-columns:1.15fr 1fr;gap:clamp(36px,5vw,72px);align-items:start;padding:clamp(40px,6vh,72px) 0 clamp(32px,5vh,56px)}',
    '.ft-brand-row{display:inline-flex;align-items:center;gap:12px;text-decoration:none!important;color:#fff!important;margin-bottom:18px}',
    '.ft-brand-row img{width:40px;height:40px;object-fit:contain;border-radius:50%;background:#fff;padding:3px}',
    '.ft-brand-row span{font-size:14px;font-weight:700;letter-spacing:.04em;color:#fff}',
    '.ft-headline{margin:0 0 26px;font-size:clamp(30px,3.8vw,52px);font-weight:800;line-height:1.02;letter-spacing:-.03em;color:#fff;max-width:14ch}',
    '.ft-headline em{font-style:normal;color:#8CC63F}',
    '.ft-actions{display:flex;flex-wrap:wrap;align-items:center;gap:12px}',
    '.ft-btn-primary{display:inline-flex;align-items:center;gap:8px;padding:14px 28px;border-radius:999px;background:#8CC63F;color:#0f1433!important;text-decoration:none!important;font-size:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;transition:background .2s ease,transform .2s ease}',
    '.ft-btn-primary:hover{background:#9ed454;transform:translateY(-2px)}',
    '.ft-btn-phone{display:inline-flex;align-items:center;gap:8px;padding:13px 22px;border-radius:999px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.18);color:#fff!important;text-decoration:none!important;font-size:13.5px;font-weight:600;transition:border-color .2s ease,background .2s ease}',
    '.ft-btn-phone:hover{border-color:#8CC63F;background:rgba(140,198,63,.12)}',
    /* 3 clean link columns */
    '.ft-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}',
    '.ft-ch{margin:0 0 16px;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#8CC63F}',
    '.ft-ul{list-style:none;margin:0;padding:0;display:grid;gap:11px}',
    '.ft-ul a{font-size:14px;color:rgba(255,255,255,.82)!important;text-decoration:none;transition:color .2s ease}',
    '.ft-ul a:hover,.ft-ul a[aria-current="page"]{color:#8CC63F!important}',
    '.ft-ul a[aria-current="page"]{font-weight:700}',
    /* Monumental wordmark + bottom legal strip */
    '.ft-giant{font-size:clamp(32px,11.2vw,168px);font-weight:900;line-height:.86;letter-spacing:-.045em;color:rgba(255,255,255,.06);user-select:none;pointer-events:none;white-space:nowrap;max-width:100%;overflow:hidden;margin:8px 0 14px}',
    '.ft-giant span{color:rgba(140,198,63,.18)}',
    '.ft-bot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding-top:18px;border-top:1px solid rgba(255,255,255,.1);font-size:12px;color:rgba(255,255,255,.55)}',
    '.ft-bot a{color:rgba(255,255,255,.72)!important;text-decoration:none}',
    '.ft-bot a:hover{color:#8CC63F!important}',
    '@media(max-width:900px){footer.site-footer{min-height:0;padding:28px 6% calc(24px + env(safe-area-inset-bottom,0px))!important}.ft-bar{padding-bottom:18px}.ft-status{font-size:10px;letter-spacing:.1em}.ft-main{grid-template-columns:1fr;padding:32px 0 28px;gap:32px}.ft-cols{grid-template-columns:1fr 1fr;gap:24px 18px}}',
    '@media(max-width:480px){.ft-actions{flex-direction:column;align-items:stretch}.ft-btn-primary,.ft-btn-phone{justify-content:center}.ft-cols{grid-template-columns:1fr 1fr;gap:20px 14px}.ft-bot{flex-direction:column;align-items:flex-start;gap:6px}}'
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
  function nav(href, label) {
    var cur = curFile === href.toLowerCase() ? ' aria-current="page"' : '';
    return '<li><a href="' + href + '"' + cur + '>' + label + '</a></li>';
  }

  footer.innerHTML =
    '<div class="ft-bar">' +
      '<span class="ft-status"><i class="ft-dot" aria-hidden="true"></i>Servicing Adelaide &amp; Regional SA &middot; 24h Scope Turnaround</span>' +
      '<button type="button" class="ft-topbtn" id="ftBackTop">Back to top &uarr;</button>' +
    '</div>' +

    '<div class="ft-main">' +
      '<div>' +
        '<a class="ft-brand-row" href="index.html"><img src="../adl-logo-transparent.png" alt="ADL Facility Services"><span>ADL Facility Services</span></a>' +
        '<h2 class="ft-headline">Let&rsquo;s keep every corner <em>spotless.</em></h2>' +
        '<div class="ft-actions">' +
          '<a class="ft-btn-primary" href="quote.html">Start a Quote &nearr;</a>' +
          '<a class="ft-btn-phone" href="tel:0452342956">0452 342 956</a>' +
        '</div>' +
      '</div>' +
      '<div class="ft-cols">' +
        '<div>' +
          '<p class="ft-ch">Services</p>' +
          '<ul class="ft-ul">' +
            nav('services.html', 'All Services') +
            nav('industries.html', 'Industries') +
            nav('capability-statement.html', 'Capability') +
            nav('safety.html', 'Safety & WHS') +
          '</ul>' +
        '</div>' +
        '<div>' +
          '<p class="ft-ch">Company</p>' +
          '<ul class="ft-ul">' +
            nav('index.html', 'Home') +
            nav('our-work.html', 'Our Work') +
            nav('careers.html', 'Careers') +
            nav('feedback.html', 'Client Feedback') +
            nav('contact.html', 'Contact') +
          '</ul>' +
        '</div>' +
        '<div>' +
          '<p class="ft-ch">Connect</p>' +
          '<ul class="ft-ul">' +
            '<li><a href="mailto:adlfacilityservices@gmail.com">Email Us</a></li>' +
            '<li><a href="https://www.facebook.com/profile.php?id=61585859971974" target="_blank" rel="noopener">Facebook &nearr;</a></li>' +
            '<li><a href="https://www.cleaners10.com/AU/Adelaide/878563622014760/ADL-Facility-Services" target="_blank" rel="noopener">Cleaners10 &nearr;</a></li>' +
            nav('privacy-policy.html', 'Privacy Policy') +
          '</ul>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div>' +
      '<div class="ft-giant" aria-hidden="true">ADL<span>.</span>FACILITY</div>' +
      '<div class="ft-bot">' +
        '<span>&copy; 2026 ADL Facility Services Pty Ltd &middot; ABN 94 694 260 994</span>' +
        '<span>WHS &amp; SWMS Compliant &middot; $20M Insured</span>' +
      '</div>' +
    '</div>';

  var topBtn = document.getElementById('ftBackTop');
  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();

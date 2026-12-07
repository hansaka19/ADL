(function () {
  var css = [
    '.site-footer{background:#1a1f52;color:#fff;text-align:center;padding:34px 7% calc(34px + env(safe-area-inset-bottom,0px));font-size:12px;line-height:2;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif}',
    '.site-footer a{color:#fff}',
    '.site-footer .fl{display:flex;justify-content:center;flex-wrap:wrap;margin-bottom:18px}',
    '.site-footer .fl a{padding:0 22px;text-decoration:none;letter-spacing:.08em;font-weight:400;position:relative}',
    '.site-footer .fl a+a::before{content:"";position:absolute;left:-2px;top:50%;width:1px;height:20px;background:rgba(255,255,255,.35);transform:translateY(-50%) rotate(20deg)}',
    '.site-footer a:hover{text-decoration:underline}',
    '.site-footer .flogo{display:block;height:34px;width:auto;margin:14px auto 0;opacity:.85}'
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
  footer.innerHTML =
    '<div class="fl">' +
      '<a href="services.html">Services</a>' +
      '<a href="our-work.html">Our Work</a>' +
      '<a href="safety.html">Safety</a>' +
      '<a href="capability-statement.html">Capability Statement</a>' +
      '<a href="index.html#careers">Careers</a>' +
      '<a href="contact.html">Contact</a>' +
      '<a href="privacy-policy.html">Privacy Policy</a>' +
    '</div>' +
    'ADL Facility Services Pty Ltd · ABN 94 694 260 994<br>' +
    '<a href="tel:0452342956">0452 342 956</a> · ' +
    '<a href="mailto:adlfacilityservices@gmail.com">adlfacilityservices@gmail.com</a> · ' +
    'www.adlfacility.com.au' +
    '<img class="flogo" src="adl-logo-transparent.png" alt="ADL Facility Services">';
})();

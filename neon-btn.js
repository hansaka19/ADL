/* Unified Neon "bulb" CTA buttons across ADL page (Hero, Nav, Expertise, Quote Card, Footer CTA).
   Identical colors, bulb flicker, under-glow, and hover light-up — only size differs. */
(function () {
  var SEL = '.nav .quote-cta, .nav .q#mq, .story-copy .btn.s, .story-exp-cta, section.quote-cta .btn.s, .dark .btn.s, .site-footer .ft-neon-cta';
  var css = [
    ':root{--neon:#8CC63F;--neon-glow:rgba(140,198,63,.85);--neon-fill:#8CC63F}',
    'a.neon-btn{position:relative;display:inline-flex!important;align-items:center;justify-content:center;width:auto!important;max-width:max-content!important;gap:.04em;background:transparent!important;border:2px solid var(--neon)!important;color:var(--neon)!important;border-radius:999px!important;padding:12px 26px!important;font-size:12px!important;letter-spacing:.28em!important;text-transform:uppercase!important;font-weight:600!important;text-decoration:none!important;text-shadow:none!important;opacity:1!important;animation:none!important;white-space:nowrap!important;overflow:visible!important;filter:none!important;transform:none;',
    'box-shadow:0 0 7px var(--neon-glow),0 0 20px rgba(140,198,63,.5),inset 0 0 7px rgba(140,198,63,.4)!important;transition:background .35s ease,color .35s ease,box-shadow .35s ease,border-color .35s ease,padding .25s ease!important}',
    'section.quote-cta a.neon-btn{background:transparent!important}',
    'a.neon-btn::after{content:"";position:absolute;left:50%;top:112%;right:auto;bottom:auto;width:145%;height:78%;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse at center,rgba(140,198,63,.45) 0%,rgba(140,198,63,.16) 45%,transparent 72%);pointer-events:none;filter:blur(4px);transition:opacity .35s ease,width .35s ease,height .35s ease,background .35s ease;opacity:.85}',
    'a.neon-btn .nl-ch{display:inline-block;color:inherit!important;transition:opacity .2s ease,text-shadow .3s ease;text-shadow:0 0 6px var(--neon-glow)}',
    'a.neon-btn .nl-ch.sp{width:.35em}',
    'a.neon-btn .nl-ch.f1{animation:neonFlick 5s infinite}',
    'a.neon-btn .nl-ch.f2{animation:neonFlick 6.5s infinite 1.3s}',
    'a.neon-btn .nl-ch.f3{animation:neonFlick 7.2s infinite 2.6s}',
    '@keyframes neonFlick{0%,17%,21%,24%,52%,56%,100%{opacity:1}18%,20%{opacity:.25}23%,54%{opacity:.5}53%{opacity:.15}}',
    'body.nav-scrolled:not(.nav-dark) .nav a.quote-cta.neon-btn,body.nav-scrolled:not(.nav-dark) .nav a.q#mq.neon-btn,body.nav-light .nav a.quote-cta.neon-btn,body.nav-light .nav a.q#mq.neon-btn{background:rgba(26,31,82,.88)!important}',
    'a.neon-btn:hover,a.neon-btn:focus-visible,.nav a.quote-cta.neon-btn:hover,.nav a.quote-cta.neon-btn:focus-visible,.nav a.q#mq.neon-btn:hover,.nav a.q#mq.neon-btn:focus-visible,section.quote-cta a.neon-btn:hover,.dark a.neon-btn:hover{background:var(--neon-fill)!important;color:#1a1f52!important;border-color:#b4ec64!important;text-decoration:none!important;filter:none!important;box-shadow:0 0 14px rgba(180,236,100,.95),0 0 36px var(--neon-glow),0 0 70px rgba(140,198,63,.6)!important}',
    'a.neon-btn:hover .nl-ch,a.neon-btn:focus-visible .nl-ch{animation:none!important;opacity:1!important;color:#1a1f52!important;text-shadow:none!important}',
    'a.neon-btn:hover::after,a.neon-btn:focus-visible::after{opacity:1;width:205%;height:135%;background:radial-gradient(ellipse at center,rgba(140,198,63,.62) 0%,rgba(140,198,63,.24) 45%,transparent 72%)}',
    'a.story-exp-cta.neon-btn,.site-footer a.ft-neon-cta.neon-btn{padding:10px 22px!important;font-size:10.5px!important;letter-spacing:.24em!important}',
    '@media(min-width:901px){',
    '  .nav a.quote-cta.neon-btn{position:absolute!important;right:3%!important;top:50%!important;transform:translateY(-50%)!important;margin:0!important;padding:8px 18px!important;font-size:10.5px!important;letter-spacing:.24em!important;border-width:2px!important}',
    '  .nav a.quote-cta.neon-btn:hover,.nav a.quote-cta.neon-btn:focus-visible{transform:translateY(-50%)!important}',
    '  body.nav-scrolled .nav a.quote-cta.neon-btn{padding:6px 15px!important;font-size:10px!important}',
    '  .nav a.q#mq.neon-btn{display:none!important}',
    '}',
    '@media(max-width:900px){',
    '  .nav a.quote-cta.neon-btn{display:none!important}',
    '  .nav a.q#mq.neon-btn{position:relative!important;justify-self:start!important;margin:0!important;padding:7px 14px!important;font-size:9.5px!important;letter-spacing:.2em!important;border-width:1.8px!important}',
    '}',
    '@media(prefers-reduced-motion:reduce){a.neon-btn .nl-ch{animation:none!important}a.neon-btn,a.neon-btn::after{transition:none!important}}'
  ].join('');
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  function neonize(el) {
    if (el.classList.contains('neon-btn')) return;
    var label = el.textContent.replace(/\s+/g, ' ').trim();
    el.setAttribute('aria-label', label);
    el.classList.add('neon-btn');
    el.innerHTML = '';
    var flick = 0;
    label.split('').forEach(function (ch, i) {
      var s = document.createElement('span');
      s.setAttribute('aria-hidden', 'true');
      s.className = 'nl-ch' + (ch === ' ' ? ' sp' : '');
      if (ch !== ' ' && (i % 3 === 1)) s.className += ' f' + ((flick++ % 3) + 1);
      s.textContent = ch === ' ' ? '\u00a0' : ch;
      el.appendChild(s);
    });
  }
  function run() { document.querySelectorAll(SEL).forEach(neonize); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 300);
})();

/* TampereMove cookie consent: nothing is measured before the visitor says yes. */
(function () {
  var KEY = 'tampereMoveConsent', fi = document.documentElement.lang === 'fi';
  var T = fi ? {
    label: 'Evästevalinta', title: 'Yksi pieni laatikko ennen muuttoa', 
    text: 'Haluaisimme lastata kyytiin kävijämittauksen (Google Analytics ja Microsoft Clarity) sekä Google-kartan ja -arvostelut (SociableKIT). Ne voivat asettaa evästeitä. Mitään ei lastata ilman lupaasi.',
    more: 'Tietosuojaseloste', url: '/fi/tietosuoja.html', yes: 'Hyväksy ja lastaa kyytiin', no: 'Hylkää ja jätä pihalle',
    byeYes: 'Kiitos! Keksit ovat kyydissä.', byeNo: 'Selvä! Keksit jäävät pihalle.', again: 'Evästeasetukset',
    rev: 'Näytä Google-arvostelut', revNote: 'Arvostelut ladataan SociableKIT-palvelusta, joka voi asettaa evästeitä.', map: 'Näytä kartta', mapNote: 'Kartta ladataan Googlelta, joka voi asettaa evästeitä.'
  } : {
    label: 'Cookie choice', title: 'One small box before you move in',
    text: 'We would like to load visitor analytics (Google Analytics and Microsoft Clarity), the Google map and Google reviews (SociableKIT). They may set cookies. Nothing is loaded unless you say so.',
    more: 'Privacy policy', url: '/privacy-policy.html', yes: 'Accept and load them up', no: 'Reject and leave them behind',
    byeYes: 'Thanks! The cookies are on board.', byeNo: 'No problem! The cookies stay on the kerb.', again: 'Cookie settings',
    rev: 'Show Google reviews', revNote: 'Reviews load from the SociableKIT service, which may set cookies.', map: 'Show the map', mapNote: 'The map loads from Google, which may set cookies.'
  };
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  var loaded = false;
  function loadAnalytics() {
    if (loaded) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', 'G-3GNQ6454NR');
    var g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=G-3GNQ6454NR'; document.head.appendChild(g);
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', 'yfdxbtgxol');
  }
  function clearAnalyticsCookies() {
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^(_ga|_gid|_gat|_clck|_clsk)/.test(n)) ['', '; domain=' + location.hostname, '; domain=.' + location.hostname].forEach(function (d) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
      });
    });
  }
  function showMap(f) { if (!f.src) f.src = f.getAttribute('data-consent-src'); var c = f.parentNode.querySelector('.tm-map-gate'); if (c) c.remove(); f.hidden = false; }
  function maps() {
    document.querySelectorAll('iframe[data-consent-src]').forEach(function (f) {
      if (get() === 'yes') return showMap(f);
      if (f.parentNode.querySelector('.tm-map-gate')) return;
      var g = document.createElement('div'); g.className = 'tm-map-gate';
      g.innerHTML = '<button type="button" class="tm-btn">📍 ' + T.map + '</button><span>' + T.mapNote + '</span>';
      g.querySelector('button').onclick = function () { showMap(f); };
      f.parentNode.insertBefore(g, f);
    });
  }
  function showReviews(d) {
    var c = d.parentNode.querySelector('.tm-rev-gate'); if (c) c.remove();
    if (document.getElementById('tm-rev')) return;
    var s = document.createElement('script'); s.id = 'tm-rev'; s.src = 'https://widgets.sociablekit.com/google-reviews/widget.js'; s.defer = true; document.body.appendChild(s);
  }
  function reviews() {
    document.querySelectorAll('[data-embed-id]').forEach(function (d) {
      if (get() === 'yes') return showReviews(d);
      if (d.parentNode.querySelector('.tm-rev-gate')) return;
      var g = document.createElement('div'); g.className = 'tm-map-gate tm-rev-gate';
      g.innerHTML = '<button type="button" class="tm-btn">⭐ ' + T.rev + '</button><span>' + T.revNote + '</span>';
      g.querySelector('button').onclick = function () { showReviews(d); };
      d.parentNode.insertBefore(g, d);
    });
  }
  var css = '.tm-c{position:fixed;left:16px;right:16px;bottom:16px;z-index:1000;max-width:560px;margin:0 auto;background:#131926;color:#F9FAFB;border:1px solid #1E293B;border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.45);overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;animation:tmUp .45s cubic-bezier(.2,.8,.2,1)}' +
    '[data-theme=light] .tm-c{background:#fff;color:#0F172A;border-color:#CBD5E1}' +
    '.tm-c svg{display:block;width:100%;height:auto;background:linear-gradient(#0d2718,#131926)}[data-theme=light] .tm-c svg{background:linear-gradient(#DCFCE7,#fff)}' +
    '.tm-b{padding:14px 20px 18px}.tm-b h2{font-size:19px!important;font-weight:800;margin:0 0 6px!important;color:inherit!important;border:0!important;padding:0!important}' +
    '.tm-b p{font-size:14px!important;line-height:1.5;margin:0 0 12px!important;color:#9CA3AF!important}[data-theme=light] .tm-b p{color:#475569!important}.tm-b a{color:#22C55E}[data-theme=light] .tm-b a{color:#15803D}' +
    '.tm-r{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    '.tm-btn{font:700 14px/1.3 inherit;font-family:inherit;padding:13px 12px;border-radius:8px;border:1.5px solid #16A34A;background:#16A34A;color:#fff;cursor:pointer}.tm-btn:hover{background:#15803D}.tm-btn:focus-visible{outline:3px solid #86EFAC;outline-offset:2px}' +
    '.tm-van,.tm-ck{transition:transform 1.1s cubic-bezier(.6,0,.8,.4)}.tm-ck{transition:transform .55s cubic-bezier(.3,-.4,.6,1),opacity .2s .4s}' +
    '.tm-ck{animation:tmHop 1.6s ease-in-out infinite;transform-box:fill-box}.tm-ck:nth-of-type(2){animation-delay:.25s}.tm-ck:nth-of-type(3){animation-delay:.5s}' +
    '.tm-yes .tm-ck{animation:none;transform:translate(150px,-26px) scale(.4);opacity:0}.tm-yes .tm-ck:nth-of-type(2){transition-delay:.12s}.tm-yes .tm-ck:nth-of-type(3){transition-delay:.24s}' +
    '.tm-yes .tm-van{transform:translateX(420px);transition-delay:.8s}.tm-no .tm-van{transform:translateX(420px);transition-delay:.15s}' +
    '.tm-bye{text-align:center;font-weight:800;font-size:17px;padding:14px 0 10px}' +
    '@keyframes tmUp{from{transform:translateY(120%)}}@keyframes tmHop{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}' +
    '.tm-again{background:none;border:0;color:#9CA3AF;font-size:12px;text-decoration:underline;cursor:pointer;padding:6px;font-family:inherit}' +
    '.tm-map-gate{display:flex;flex-direction:column;gap:10px;align-items:center;justify-content:center;min-height:180px;border:1px dashed #334155;border-radius:12px;color:#9CA3AF;font-size:12px;margin:16px 0;padding:16px;text-align:center}' +
    '@media(max-width:420px){.tm-r{grid-template-columns:1fr}.tm-b{padding:10px 16px 14px}.tm-c{left:10px;right:10px;bottom:10px}}' +
    '@media(prefers-reduced-motion:reduce){.tm-c,.tm-c *{animation:none!important;transition:none!important}}@media print{.tm-c{display:none}}';
  function cookie(x) {
    return '<g class="tm-ck"><circle cx="' + x + '" cy="82" r="13" fill="#D9A066"/><circle cx="' + (x - 6) + '" cy="75" r="2" fill="#6B3E1D"/><circle cx="' + (x + 6) + '" cy="90" r="2.2" fill="#6B3E1D"/><circle cx="' + (x + 7) + '" cy="75" r="1.6" fill="#6B3E1D"/>' +
      '<circle cx="' + (x - 4) + '" cy="81" r="1.7" fill="#111"/><circle cx="' + (x + 4) + '" cy="81" r="1.7" fill="#111"/><path d="M' + (x - 4) + ' 86q4 4 8 0" stroke="#111" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>';
  }
  var scene = '<svg viewBox="0 0 560 120" aria-hidden="true"><path d="M0 95h560v25H0z" fill="#1E293B"/><path d="M0 107h560" stroke="#F9FAFB" stroke-width="2" stroke-dasharray="22 18" opacity=".6"/>' +
    '<g opacity=".35" fill="#22C55E"><path d="M30 95V60h30v35zM66 95V45h26v50zM98 95V66h34v29z"/><path d="M470 95l18-46 18 46zM500 95l14-36 14 36z"/></g>' +
    cookie(170) + cookie(203) + cookie(236) +
    '<g class="tm-van"><rect x="290" y="38" width="96" height="54" rx="4" fill="#fff" stroke="#CBD5E1"/><path d="M386 54h26l18 20v18h-44z" fill="#22C55E"/><path d="M392 59h18l11 14h-29z" fill="#DCFCE7"/><text x="338" y="62" text-anchor="middle" font-size="14" font-weight="800" fill="#0F172A" font-family="Arial,sans-serif">Tampere</text><text x="338" y="79" text-anchor="middle" font-size="15" font-weight="800" fill="#16A34A" font-family="Arial,sans-serif">Move</text>' +
    '<circle cx="316" cy="93" r="10" fill="#0F172A"/><circle cx="316" cy="93" r="4" fill="#CBD5E1"/><circle cx="404" cy="93" r="10" fill="#0F172A"/><circle cx="404" cy="93" r="4" fill="#CBD5E1"/></g></svg>';
  function open() {
    if (document.querySelector('.tm-c')) return;
    var d = document.createElement('section'); d.className = 'tm-c'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', T.label);
    d.innerHTML = scene + '<div class="tm-b" aria-live="polite"><h2>' + T.title + '</h2><p>' + T.text + ' <a href="' + T.url + '">' + T.more + '</a></p><div class="tm-r"><button type="button" class="tm-btn" data-v="no">' + T.no + '</button><button type="button" class="tm-btn" data-v="yes">' + T.yes + '</button></div></div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-v]'); if (!b) return;
      var v = b.getAttribute('data-v'), before = get(); set(v);
      d.classList.add(v === 'yes' ? 'tm-yes' : 'tm-no');
      d.querySelector('.tm-b').innerHTML = '<div class="tm-bye">' + (v === 'yes' ? T.byeYes : T.byeNo) + '</div>';
      if (v === 'yes') { loadAnalytics(); maps(); reviews(); } else clearAnalyticsCookies();
      setTimeout(function () { d.remove(); if (v === 'no' && before === 'yes') location.reload(); }, 2100);
    });
  }
  function init() {
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    var f = document.querySelector('footer .copyright') || document.querySelector('footer') || document.body.querySelector('.container');
    if (f) { var a = document.createElement('button'); a.type = 'button'; a.className = 'tm-again'; a.textContent = '🍪 ' + T.again; a.onclick = open; f.appendChild(a); }
    maps(); reviews();
    if (get() === 'yes') loadAnalytics(); else if (get() !== 'no') open();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

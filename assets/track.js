// GA4 click tracking for buttons and contact links.
// Every event also carries site_language (en/ko) so it can be split by language.
(function () {
  var lang = document.documentElement.lang || 'en';
  function send(name, params) {
    if (typeof gtag !== 'function') return;
    params = params || {};
    params.site_language = lang;
    gtag('event', name, params);
  }

  // Landing page buttons: About me / View my work / Get in touch
  [['cta-about', 'about'], ['cta-projects', 'projects'], ['cta-contact', 'contact']].forEach(function (c) {
    var el = document.getElementById(c[0]);
    if (el) el.addEventListener('click', function () { send('cta_click', { cta_name: c[1] }); });
  });

  // Contact page: phone and email links
  [['contact-phone', 'phone'], ['contact-email', 'email']].forEach(function (c) {
    var el = document.getElementById(c[0]);
    if (el) el.addEventListener('click', function () { send('contact_click', { contact_method: c[1] }); });
  });

  // Top menu (About / Work / Contact)
  document.querySelectorAll('nav .links a').forEach(function (a) {
    a.addEventListener('click', function () {
      send('nav_click', { nav_item: a.getAttribute('href').replace('.html', '') });
    });
  });

  // Projects page: expandable cards
  document.querySelectorAll('details.project').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) send('project_open', { project_name: d.id });
    });
  });
  // Opening projects.html#kosac (e.g. from the About page) expands that project
  if (location.hash) {
    var target = document.querySelector('details.project' + location.hash);
    if (target) { target.open = true; target.scrollIntoView(); }
  }

  // About page: certificate link
  var cert = document.getElementById('cert-ga4');
  if (cert) cert.addEventListener('click', function () { send('certificate_view', { certificate_name: 'google_analytics' }); });

  window.siteTrack = send; // used by the slide viewer
})();

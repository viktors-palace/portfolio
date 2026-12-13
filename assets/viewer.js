// KOSAC deck slide viewer: arrows, keyboard, swipe. Sends GA4 events with gtag().
(function () {
  var v = document.getElementById('deck');
  if (!v) return;
  var total = parseInt(v.dataset.total, 10);
  var base = v.dataset.base;
  var img = v.querySelector('.deck-img');
  var frame = v.querySelector('.deck-frame');
  var counter = v.querySelector('.deck-count');
  var prev = v.querySelector('.deck-prev');
  var next = v.querySelector('.deck-next');
  var i = 1;
  var seen = {1: true};
  function track(name, params) {
    params.site_language = document.documentElement.lang || 'en';
    if (typeof gtag === 'function') gtag('event', name, params);
  }

  function src(n) { return base + 's-' + (n < 10 ? '0' + n : n) + '.jpg'; }
  function show(n) {
    if (n < 1 || n > total) return;
    i = n;
    img.src = src(i);
    img.alt = img.dataset.altPrefix + ' ' + i;
    counter.textContent = i + ' / ' + total;
    prev.disabled = i === 1;
    next.disabled = i === total;
    if (!seen[i]) {
      seen[i] = true;
      track('deck_slide_view', { slide_number: i, deck_name: 'kosac' });
      if (i === total) track('deck_complete', { deck_name: 'kosac' });
    }
    // preload the next slide
    if (i < total) { var p = new Image(); p.src = src(i + 1); }
  }
  prev.addEventListener('click', function () { show(i - 1); });
  next.addEventListener('click', function () { show(i + 1); });
  v.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  var x0 = null;
  frame.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  frame.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
    x0 = null;
  });
  // Block right-click "Save image", dragging and long-press saving on the slides
  v.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  v.addEventListener('dragstart', function (e) { e.preventDefault(); });
  show(1);
})();

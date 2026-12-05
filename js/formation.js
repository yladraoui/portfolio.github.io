/* js/formation.js — path walker + detail peek panels */

(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.formation-stop').forEach(function (stop) {
    var btn = stop.querySelector('.formation-btn');
    var panel = stop.querySelector('.formation-detail');
    if (!btn || !panel) { return; }

    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      var next = !open;
      btn.setAttribute('aria-expanded', next ? 'true' : 'false');
      panel.setAttribute('data-open', next ? 'true' : 'false');
    });
  });

  var walker = document.getElementById('formation-walker');
  var dotPath = document.getElementById('formation-dot-path');
  if (walker && dotPath && !reduced) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            walker.style.offsetDistance = '100%';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(dotPath);
  }
})();

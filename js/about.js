/* js/about.js — about details toggle */

(function () {
  'use strict';

  var btn = document.querySelector('.about-btn');
  var panel = document.getElementById('about-details');
  if (!btn || !panel) { return; }

  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') === 'true';
    var next = !open;
    btn.setAttribute('aria-expanded', next ? 'true' : 'false');
    btn.textContent = next ? 'Show less' : 'Read my story';
    panel.setAttribute('data-open', next ? 'true' : 'false');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panel.getAttribute('data-open') === 'true') {
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = 'Read my story';
      panel.setAttribute('data-open', 'false');
    }
  });
})();

/* js/plane.js — paper plane travels along scroll path (desktop only) */

(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var path = document.getElementById('trail-path');
  var plane = document.querySelector('.paper-plane');
  if (!path || !plane || reduced) {
    if (plane) { plane.style.display = 'none'; }
    return;
  }

  var length = path.getTotalLength();
  var loopTimeout = null;

  function updatePlane(scrollY) {
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    var progress = Math.max(0, Math.min(1, maxScroll > 0 ? scrollY / maxScroll : 0));
    var point = path.getPointAtLength(progress * length);
    var next = path.getPointAtLength(Math.min(progress * length + 2, length));
    var angle = Math.atan2(next.y - point.y, next.x - point.x) * 180 / Math.PI;
    plane.style.transform = 'translate(' + point.x + 'px, ' + (point.y - 12) + 'px) rotate(' + angle + 'deg)';
  }

  window.addEventListener('scroll', function () {
    if (loopTimeout) { clearTimeout(loopTimeout); }
    plane.style.animation = 'none';
    updatePlane(window.scrollY);
  });

  window.addEventListener('load', function () {
    updatePlane(window.scrollY);
  });

  /* Loop-the-loop when a bubble is clicked (listen to smooth-scroll clicks) */
  document.querySelectorAll('.bubble, .dock-bubble').forEach(function (b) {
    b.addEventListener('click', function () {
      if (loopTimeout) { clearTimeout(loopTimeout); }
      plane.style.animation = 'plane-loop 0.9s ease-in-out';
      loopTimeout = setTimeout(function () {
        plane.style.animation = '';
      }, 900);
    });
  });
})();

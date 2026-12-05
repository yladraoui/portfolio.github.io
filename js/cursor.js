/* js/cursor.js — soft cursor blob trails the mouse (desktop fine pointer, not reduced motion) */

(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch = window.matchMedia('(pointer: coarse)').matches;
  var blob = document.querySelector('.cursor-blob');
  if (!blob || reduced || touch) {
    if (blob) { blob.style.display = 'none'; }
    return;
  }

  var x = 0, y = 0, bx = 0, by = 0;

  function loop() {
    bx += (x - bx) * 0.18;
    by += (y - by) * 0.18;
    blob.style.transform = 'translate(' + bx + 'px, ' + by + 'px)';
    requestAnimationFrame(loop);
  }

  window.addEventListener('mousemove', function (e) {
    x = e.clientX;
    y = e.clientY;
  });

  requestAnimationFrame(loop);
})();

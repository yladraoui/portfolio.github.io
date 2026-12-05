/* js/certifications.js — medal 3D flip + confetti + cert viewer */

(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var btn = document.getElementById('cert-medal');
  if (!btn) { return; }

  btn.addEventListener('click', function () {
    var pressed = btn.getAttribute('aria-pressed') === 'true';
    var next = !pressed;
    btn.setAttribute('aria-pressed', next ? 'true' : 'false');
    if (next && !reduced) { burstConfetti(btn); }
  });

  /* Cert image viewer if a cert image exists */
  var certImgs = [
    'images/oracle-cert.jpg', 'images/oracle-cert.jpeg', 'images/oracle-cert.png',
    'images/java-cert.jpg', 'images/java-cert.jpeg', 'images/java-cert.png',
    'images/cert.jpg', 'images/cert.jpeg', 'images/cert.png'
  ];
  var found = null;
  certImgs.forEach(function (c) {
    if (found) { return; }
    /* static check only; attempt to use first that exists in DOM images */
  });

  function burstConfetti(origin) {
    var rect = origin.getBoundingClientRect();
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;
    var count = 14;
    var pieces = [];
    for (var i = 0; i < count; i++) {
      var p = document.createElement('div');
      p.style.position = 'fixed';
      p.style.left = cx + 'px';
      p.style.top = cy + 'px';
      p.style.width = '10px';
      p.style.height = '10px';
      p.style.borderRadius = '50%';
      p.style.background = ['#FFB5A7', '#CDB4FF', '#A8E6CF', '#FFE8A3'][i % 4];
      p.style.pointerEvents = 'none';
      p.style.zIndex = '9999';
      document.body.appendChild(p);
      var angle = (i / count) * 2 * Math.PI;
      var dist = 40 + Math.random() * 60;
      var tx = Math.cos(angle) * dist;
      var ty = Math.sin(angle) * dist;
      pieces.push({ el: p, tx: tx, ty: ty, t: 0 });
    }
    function animate() {
      var alive = false;
      pieces.forEach(function (p) {
        p.t += 0.05;
        if (p.t > 1) { return; }
        alive = true;
        var ease = 1 - Math.pow(1 - p.t, 3);
        p.el.style.transform = 'translate(' + (p.tx * ease) + 'px, ' + (p.ty * ease + 8 * p.t * p.t) + 'px)';
        p.el.style.opacity = String(1 - p.t);
      });
      if (alive) { requestAnimationFrame(animate); } else {
        pieces.forEach(function (p) { if (p.el.parentNode) { p.el.parentNode.removeChild(p.el); } });
      }
    }
    requestAnimationFrame(animate);
  }
})();

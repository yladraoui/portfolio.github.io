/* js/contact.js — details panel pop-in + clipboard copy + toast + confetti */

(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var btn = document.querySelector('.contact-details');
  var panel = document.getElementById('clay-details');
  var toast = document.querySelector('.contact-toast');
  if (!btn || !panel || !toast) { return; }

  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') === 'true';
    var next = !open;
    btn.setAttribute('aria-expanded', next ? 'true' : 'false');
    if (next) {
      panel.removeAttribute('hidden');
      requestAnimationFrame(function () {
        panel.setAttribute('data-open', 'true');
      });
    } else {
      panel.removeAttribute('data-open');
      panel.setAttribute('hidden', '');
    }
  });

  function copyText(text) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      return;
    }
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* clipboard unavailable */ }
    document.body.removeChild(ta);
  }

  function showToast() {
    toast.removeAttribute('hidden');
    toast.classList.add('show');
    setTimeout(function () {
      toast.classList.remove('show');
      toast.setAttribute('hidden', '');
    }, 2200);
    if (!reduced) { burstConfetti(); }
  }

  function burstConfetti() {
    var cx = window.innerWidth / 2;
    var cy = window.innerHeight / 2;
    var count = 12;
    var pieces = [];
    for (var i = 0; i < count; i++) {
      var p = document.createElement('div');
      p.style.position = 'fixed';
      p.style.left = cx + 'px';
      p.style.top = cy + 'px';
      p.style.width = '9px';
      p.style.height = '9px';
      p.style.borderRadius = '50%';
      p.style.background = ['#FFB5A7', '#CDB4FF', '#A8E6CF', '#FFE8A3'][i % 4];
      p.style.pointerEvents = 'none';
      p.style.zIndex = '9999';
      document.body.appendChild(p);
      var angle = (i / count) * 2 * Math.PI;
      var dist = 30 + Math.random() * 50;
      var tx = Math.cos(angle) * dist;
      var ty = Math.sin(angle) * dist;
      pieces.push({ el: p, tx: tx, ty: ty, t: 0 });
    }
    function animate() {
      var alive = false;
      pieces.forEach(function (p) {
        p.t += 0.06;
        if (p.t > 1) { return; }
        alive = true;
        var ease = 1 - Math.pow(1 - p.t, 3);
        p.el.style.transform = 'translate(' + (p.tx * ease) + 'px, ' + (p.ty * ease + 6 * p.t * p.t) + 'px)';
        p.el.style.opacity = String(1 - p.t);
      });
      if (alive) { requestAnimationFrame(animate); } else {
        pieces.forEach(function (p) { if (p.el.parentNode) { p.el.parentNode.removeChild(p.el); } });
      }
    }
    requestAnimationFrame(animate);
  }

  panel.querySelectorAll('.contact-copy').forEach(function (copyBtn) {
    copyBtn.addEventListener('click', function (e) {
      e.preventDefault();
      var row = copyBtn.closest('.contact-bubble');
      if (!row) { return; }
      var value = row.querySelector('.contact-bubble-value').textContent.trim();
      copyText(value);
      showToast();
    });
  });
})();

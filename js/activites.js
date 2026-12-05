/* js/activites.js — professional memory cards + word-by-word detail reveal */

(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.memory-card').forEach(function (card) {
    var btn = card.querySelector('.memory-btn');
    var panel = card.querySelector('.memory-detail');
    if (!btn || !panel) { return; }

    var desc = panel.querySelector('.memory-description');
    var fullText = desc ? desc.textContent : '';
    var words = fullText.split(/(\s+)/);

    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      var next = !open;
      btn.setAttribute('aria-expanded', next ? 'true' : 'false');
      if (next) {
        panel.hidden = false;
        requestAnimationFrame(function () {
          panel.setAttribute('data-open', 'true');
          if (desc && !reduced) { revealWords(desc, words); }
        });
      } else {
        panel.removeAttribute('data-open');
        panel.setAttribute('hidden', '');
      }
    });

    var photosBtn = card.querySelector('.memory-photos-btn');
    var viewer = card.querySelector('.album-viewer');

    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      var next = !open;
      btn.setAttribute('aria-expanded', next ? 'true' : 'false');
      if (next) {
        panel.hidden = false;
        requestAnimationFrame(function () {
          panel.setAttribute('data-open', 'true');
          if (desc && !reduced) { revealWords(desc, words); }
        });
        /* Show the View photos button when memory opens */
        if (photosBtn) { photosBtn.removeAttribute('hidden'); }
      } else {
        panel.removeAttribute('data-open');
        panel.setAttribute('hidden', '');
        /* Hide the View photos button when memory closes */
        if (photosBtn) { photosBtn.setAttribute('hidden', ''); photosBtn.setAttribute('aria-expanded', 'false'); }
      }
    });

    /* Photos button -> viewer */
    if (photosBtn && viewer) {
      var imgs = Array.from(viewer.querySelectorAll('.album-viewer-thumb img')).map(function (img) { return img.src; });
      photosBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = photosBtn.getAttribute('aria-expanded') === 'true';
        if (!open) {
          photosBtn.setAttribute('aria-expanded', 'true');
          SoftAlbum.openViewer(viewer, imgs, 0, photosBtn);
        } else {
          photosBtn.setAttribute('aria-expanded', 'false');
          SoftAlbum.closeViewer();
        }
      });
    }
  });

  function revealWords(el, words) {
    el.textContent = '';
    var i = 0;
    function add() {
      if (i >= words.length) { return; }
      var span = document.createElement('span');
      span.textContent = words[i];
      span.style.opacity = '0';
      span.style.transform = 'translatey(6px)';
      span.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      el.appendChild(span);
      requestAnimationFrame(function () {
        span.style.opacity = '1';
        span.style.transform = 'none';
      });
      i++;
      setTimeout(add, 50);
    }
    add();
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.memory-detail[data-open="true"]').forEach(function (p) {
        p.removeAttribute('data-open');
        p.setAttribute('hidden', '');
        var btn = p.previousElementSibling.querySelector('.memory-btn');
        if (btn) { btn.setAttribute('aria-expanded', 'false'); }
      });
      SoftAlbum.closeViewer();
    }
  });
})();

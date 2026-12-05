/* js/projets.js — professional Bootstrap modals + album stage */

(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var modals = document.querySelectorAll('.projects-modal');
  modals.forEach(function (modalEl) {
    var instance = new bootstrap.Modal(modalEl, { backdrop: true, keyboard: true });
    var content = modalEl.querySelector('.modal-content');
    var trigger = document.querySelector('.projects-btn[aria-controls="' + modalEl.id + '"]');
    var viewer = modalEl.querySelector('.album-viewer');
    var viewerImgs = viewer ? Array.from(viewer.querySelectorAll('.album-viewer-thumb img')).map(function (img) { return img.src; }) : [];

    modalEl.addEventListener('show.bs.modal', function () {
      content.style.opacity = '0';
      content.style.transform = 'scale(0.96)';
      content.style.transition = 'none';
      if (trigger) { trigger.setAttribute('aria-expanded', 'true'); }
    });

    modalEl.addEventListener('shown.bs.modal', function () {
      if (reduced) {
        content.style.opacity = '1';
        content.style.transform = 'scale(1)';
      } else {
        requestAnimationFrame(function () {
          content.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
          content.style.opacity = '1';
          content.style.transform = 'scale(1)';
        });
      }
    });

    modalEl.addEventListener('hidden.bs.modal', function () {
      content.style.transition = 'none';
      content.style.opacity = '0';
      content.style.transform = 'scale(0.96)';
      if (trigger) { trigger.setAttribute('aria-expanded', 'false'); }
      SoftAlbum.closeViewer();
    });

    /* Viewer trigger removed — viewer is inline in modal body */
  });

  /* Album stage click opens the matching modal */
  document.querySelectorAll('.album-stage[data-modal]').forEach(function (stage) {
    stage.addEventListener('click', function () {
      var modalId = stage.getAttribute('data-modal');
      if (!modalId) { return; }
      var modalEl = document.getElementById(modalId);
      if (!modalEl) { return; }
      var bsModal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
      bsModal.show();
    });
  });
})();

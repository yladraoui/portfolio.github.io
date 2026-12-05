/* js/album.js — shared photo album system: clean stage (SHORT part) + viewer (lightbox) */
window.SoftAlbum = (function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Album stage (current photo + thumbnails) ---------- */
  function initAlbum(stage) {
    var imgsEl = Array.from(stage.querySelectorAll('.album-thumb img, .photo'));
    var imgs = imgsEl.map(function (img) { return img.src; });
    var total = imgs.length;
    var index = 0;
    var mainImg = stage.querySelector('.photo');
    var thumbs = Array.from(stage.querySelectorAll('.album-thumb'));
    var caption = stage.querySelector('.album-count');
    var prevBtn = stage.querySelector('.album-prev');
    var nextBtn = stage.querySelector('.album-next');

    function show(i) {
      index = Math.max(0, Math.min(i, total - 1));
      if (mainImg) { mainImg.src = imgs[index]; }
      thumbs.forEach(function (t, j) {
        t.classList.toggle('is-active', j === index);
        t.setAttribute('aria-pressed', j === index ? 'true' : 'false');
      });
      if (caption) { caption.textContent = (index + 1) + ' / ' + total; }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        show(index - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        show(index + 1);
      });
    }
    thumbs.forEach(function (t, j) {
      t.addEventListener('click', function (e) {
        e.stopPropagation();
        show(j);
      });
    });

    /* Clicking the main photo opens the linked viewer/modal */
    stage.addEventListener('click', function () {
      var modalId = stage.getAttribute('data-modal');
      if (modalId) {
        var modalEl = document.getElementById(modalId);
        if (modalEl) {
          var instance = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
          instance.show();
        }
        return;
      }
      var viewerId = stage.getAttribute('data-viewer');
      if (viewerId) {
        var viewerEl = document.getElementById(viewerId);
        var viewerImgs = Array.from(viewerEl.querySelectorAll('.album-viewer-thumb img')).map(function (img) { return img.src; });
        if (viewerImgs.length) {
          SoftAlbum.openViewer(viewerEl, viewerImgs, index, stage);
        }
      }
    });

    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
    });

    show(0);
    stage.setAttribute('aria-label', 'Photo album: ' + total + ' photos');
  }

  function initAllAlbums() {
    document.querySelectorAll('.album-stage').forEach(function (stage) {
      initAlbum(stage);
    });
  }

  /* ---------- Viewer (lightbox) ---------- */
  var currentViewer = null;
  var currentTrigger = null;

  function updateViewer(viewerEl) {
    var img = viewerEl.querySelector('.album-viewer-img');
    var thumbs = Array.from(viewerEl.querySelectorAll('.album-viewer-thumb'));
    var cap = viewerEl.querySelector('.album-viewer-caption .album-viewer-count');
    var data = viewerEl.__softAlbum || {};
    if (img) { img.src = data.images[data.index]; img.alt = ''; }
    thumbs.forEach(function (t, j) {
      t.classList.toggle('is-active', j === data.index);
    });
    if (cap) { cap.textContent = (data.index + 1) + ' / ' + data.images.length; }
  }

  function initViewer(viewerEl) {
    var data = { images: Array.from(viewerEl.querySelectorAll('.album-viewer-thumb img')).map(function (img) { return img.src; }), index: 0 };
    viewerEl.__softAlbum = data;

    var close = viewerEl.querySelector('.album-viewer-close');
    var prev = viewerEl.querySelector('.album-viewer-prev');
    var next = viewerEl.querySelector('.album-viewer-next');
    var thumbs = Array.from(viewerEl.querySelectorAll('.album-viewer-thumb'));
    var mainImg = viewerEl.querySelector('.album-viewer-img');

    if (close) {
      close.addEventListener('click', function () { SoftAlbum.closeViewer(); });
    }
    if (prev) {
      prev.addEventListener('click', function (e) {
        e.stopPropagation();
        data.index = (data.index - 1 + data.images.length) % data.images.length;
        crossfade(mainImg);
        updateViewer(viewerEl);
      });
    }
    if (next) {
      next.addEventListener('click', function (e) {
        e.stopPropagation();
        data.index = (data.index + 1) % data.images.length;
        crossfade(mainImg);
        updateViewer(viewerEl);
      });
    }
    thumbs.forEach(function (t, j) {
      t.addEventListener('click', function (e) {
        e.stopPropagation();
        data.index = j;
        crossfade(mainImg);
        updateViewer(viewerEl);
      });
    });
    viewerEl.addEventListener('click', function (e) {
      if (e.target === viewerEl) { SoftAlbum.closeViewer(); }
    });
  }

  function crossfade(img) {
    if (!img) { return; }
    img.style.opacity = '0';
    setTimeout(function () { img.style.opacity = '1'; }, 120);
  }

  function openViewer(viewerEl, images, startIndex, triggerBtn) {
    closeViewer();
    var data = viewerEl.__softAlbum || { images: images, index: 0 };
    data.images = images;
    data.index = Math.max(0, Math.min(startIndex, images.length - 1));
    viewerEl.__softAlbum = data;
    currentViewer = viewerEl;
    currentTrigger = triggerBtn;
    if (currentTrigger) { currentTrigger.setAttribute('aria-expanded', 'true'); }
    updateViewer(viewerEl);
    viewerEl.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    viewerEl.setAttribute('aria-hidden', 'false');
    viewerEl.focus();
  }

  function closeViewer() {
    if (currentTrigger) { currentTrigger.setAttribute('aria-expanded', 'false'); currentTrigger = null; }
    if (currentViewer) {
      currentViewer.classList.remove('is-open');
      currentViewer.setAttribute('aria-hidden', 'true');
      currentViewer = null;
    }
    document.body.style.overflow = '';
  }

  document.addEventListener('keydown', function (e) {
    if (!currentViewer) { return; }
    if (e.key === 'Escape') { e.preventDefault(); SoftAlbum.closeViewer(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); var d = currentViewer.__softAlbum; if (d) { d.index = (d.index - 1 + d.images.length) % d.images.length; crossfade(currentViewer.querySelector('.album-viewer-img')); updateViewer(currentViewer); } }
    else if (e.key === 'ArrowRight') { e.preventDefault(); var d = currentViewer.__softAlbum; if (d) { d.index = (d.index + 1) % d.images.length; crossfade(currentViewer.querySelector('.album-viewer-img')); updateViewer(currentViewer); } }
  });

  return {
    initAllAlbums: initAllAlbums,
    initViewer: initViewer,
    openViewer: openViewer,
    closeViewer: closeViewer
  };
})();

document.addEventListener('DOMContentLoaded', function () {
  SoftAlbum.initAllAlbums();
  document.querySelectorAll('.album-viewer').forEach(function (v) { SoftAlbum.initViewer(v); });
});

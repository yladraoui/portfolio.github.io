/* js/navbar.js — professional nav height, active section */

(function () {
  'use strict';

  var header = document.getElementById('top-bar');
  var sections = Array.from(document.querySelectorAll('.section'));
  var dockBubbles = Array.from(document.querySelectorAll('.dock-bubble'));
  var topLinks = Array.from(document.querySelectorAll('.top-bar-links a'));
  var allBubbles = dockBubbles.concat(topLinks);

  /* -- nav height -- */
  function setNavH() {
    if (header) {
      document.documentElement.style.setProperty('--nav-h', Math.round(header.offsetHeight) + 'px');
    }
  }
  setNavH();
  window.addEventListener('load', setNavH);
  window.addEventListener('resize', setNavH);

  /* -- active section via IntersectionObserver -- */
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: '-45% 0px -55% 0px', threshold: 0 }
  );
  sections.forEach(function (section) { observer.observe(section); });

  function setActive(id) {
    allBubbles.forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-section') === id || b.getAttribute('href') === '#' + id);
    });
  }

  /* -- keyboard jump ArrowDown/ArrowUp, J/K -- */
  var sectionIds = sections.map(function (s) { return s.id; });
  document.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) { return; }
    if (document.querySelector('.album-viewer.is-open')) { return; }
    var key = e.key;
    if (key !== 'ArrowDown' && key !== 'ArrowUp' && key !== 'j' && key !== 'k' && key !== 'J' && key !== 'K') { return; }
    var activeEl = document.querySelector('.dock-bubble.is-active, .top-bar-links a.is-active');
    var curIdx = activeEl ? sectionIds.indexOf(activeEl.getAttribute('data-section') || activeEl.getAttribute('href').slice(1)) : -1;
    var nextIdx;
    if (key === 'ArrowDown' || key === 'j' || key === 'J') {
      nextIdx = curIdx < 0 ? 0 : Math.min(curIdx + 1, sectionIds.length - 1);
    } else {
      nextIdx = curIdx < 0 ? sectionIds.length - 1 : Math.max(curIdx - 1, 0);
    }
    e.preventDefault();
    document.getElementById(sectionIds[nextIdx]).scrollIntoView({ behavior: 'smooth' });
  });

  /* smooth scroll on bubble click */
  document.querySelectorAll('.dock-bubble, .top-bar-links a').forEach(function (b) {
    b.addEventListener('click', function (e) {
      var target = document.querySelector(b.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();

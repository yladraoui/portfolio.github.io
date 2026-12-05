/* js/competences.js — skills category cards with inline expanding details */

(function () {
  'use strict';

  var cards = Array.from(document.querySelectorAll('.skill-card'));

  function closeAll() {
    cards.forEach(function (card) {
      var btn = card.querySelector('.skill-toggle-btn');
      var items = card.querySelector('.skill-items');
      if (btn) { btn.setAttribute('aria-expanded', 'false'); }
      if (items) { items.hidden = true; }
    });
  }

  cards.forEach(function (card) {
    var btn = card.querySelector('.skill-toggle-btn');
    var items = card.querySelector('.skill-items');

    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeAll();
        return;
      }
      closeAll();
      btn.setAttribute('aria-expanded', 'true');
      items.hidden = false;
    });

    /* Arrow keys move focus between card toggle buttons */
    btn.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'Home' && e.key !== 'End') { return; }
      e.preventDefault();
      var idx = cards.indexOf(card);
      var nextIdx;
      if (e.key === 'ArrowRight') { nextIdx = (idx + 1) % cards.length; }
      else if (e.key === 'ArrowLeft') { nextIdx = (idx - 1 + cards.length) % cards.length; }
      else if (e.key === 'Home') { nextIdx = 0; }
      else { nextIdx = cards.length - 1; }
      cards[nextIdx].querySelector('.skill-toggle-btn').focus();
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeAll(); }
  });

  document.addEventListener('click', function (e) {
    var inside = cards.some(function (c) { return c.contains(e.target); });
    if (!inside) { closeAll(); }
  });
})();

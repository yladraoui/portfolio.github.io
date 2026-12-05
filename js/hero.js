/* js/hero.js — letter wrap + hover wobble for hero name */

(function () {
  'use strict';

  var heading = document.querySelector('.hero-name');
  if (!heading) { return; }

  var text = heading.textContent || '';
  heading.innerHTML = text.split('').map(function (ch, i) {
    if (ch === ' ') {
      return '<span class="hero-letter" style="--i:' + i + '" aria-hidden="true"> </span>';
    }
    return '<span class="hero-letter" style="--i:' + i + '" aria-hidden="true">' + ch + '</span>';
  }).join('');
})();

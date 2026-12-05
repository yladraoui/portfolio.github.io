/* js/reveal.js — scroll reveal, runs once per element */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          if (reduced) {
            el.classList.add('is-visible');
          } else {
            var delay = el.getAttribute('data-delay');
            if (delay) {
              el.style.setProperty('--d', delay + 'ms');
            }
            el.classList.add('is-visible');
          }
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });
})();

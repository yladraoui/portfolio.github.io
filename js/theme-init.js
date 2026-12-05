/* js/theme-init.js — sets theme on <html> before first paint (no flash) */
(function () {
  var stored = null;
  try {
    stored = localStorage.getItem('theme');
  } catch (e) {
    stored = null;
  }
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  var theme = stored || (prefersDark ? 'dark' : 'light');
  var html = document.documentElement;
  html.setAttribute('data-theme', theme);
  html.setAttribute('data-bs-theme', theme);
})();

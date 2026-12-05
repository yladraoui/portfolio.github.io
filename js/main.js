/* js/main.js — theme toggle button + persistence, keeps both <html> attributes in sync */
(function () {
  var html = document.documentElement;
  var toggles = document.querySelectorAll('.theme-toggle');
  if (!toggles.length) {
    return;
  }

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    html.setAttribute('data-bs-theme', theme);
    toggles.forEach(function (toggle) {
      toggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    });
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      // storage unavailable; ignore
    }
  }

  function getTheme() {
    try {
      return localStorage.getItem('theme');
    } catch (e) {
      return null;
    }
  }

  var current = getTheme() || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  setTheme(current);

  toggles.forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      var next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      setTheme(next);
    });
  });
})();

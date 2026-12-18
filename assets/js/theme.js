// Apply the saved theme before the stylesheet renders. Storage is optional.
(() => {
  const root = document.documentElement;
  let saved;
  try { saved = localStorage.getItem('nazmul-theme'); } catch (_) {}
  const preference = () => window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const setTheme = (theme) => {
    root.dataset.theme = theme;
    root.dataset.bsTheme = theme;
    const toggle = document.querySelector('[data-theme-toggle]');
    if (toggle) {
      const dark = theme === 'dark';
      toggle.setAttribute('aria-pressed', String(dark));
      toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      toggle.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
      toggle.innerHTML = '<i class="bi ' + (dark ? 'bi-sun' : 'bi-moon-stars') + '" aria-hidden="true"></i>';
    }
  };
  setTheme(['light','dark'].includes(saved) ? saved : preference());
  document.addEventListener('DOMContentLoaded', () => {
    setTheme(root.dataset.theme);
    document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      setTheme(next);
      try { localStorage.setItem('nazmul-theme', next); } catch (_) {}
    });
  });
})();

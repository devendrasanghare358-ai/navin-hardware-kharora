(() => {
  const key = 'nhk_theme_v1';
  const button = document.getElementById('theme-toggle');
  const icon = button?.querySelector('.theme-icon');
  const label = button?.querySelector('.theme-label');
  let theme = 'light';
  try { theme = localStorage.getItem(key) || 'light'; } catch { /* use light theme if storage is unavailable */ }
  const apply = () => {
    document.body.dataset.theme = theme;
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    if (label) label.textContent = theme === 'dark' ? 'Light' : 'Dark';
    if (button) button.setAttribute('aria-label', theme === 'dark' ? 'Light theme on karein' : 'Dark theme on karein');
  };
  apply();
  button?.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(key, theme); } catch { /* theme still works for this page view */ }
    apply();
  });
})();

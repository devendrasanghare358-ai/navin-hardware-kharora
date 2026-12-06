/* Demo-only password settings. This is browser storage, NOT secure authentication. */
(() => {
  const PASSWORD_KEY = 'nhk_demo_admin_password';
  const DEFAULT_PASSWORD = 'admin123';
  const currentPassword = () => {
    try { return localStorage.getItem(PASSWORD_KEY) || DEFAULT_PASSWORD; }
    catch { return DEFAULT_PASSWORD; }
  };

  // Capture login before the demo app's fixed-password handler so a changed password works.
  document.addEventListener('submit', (event) => {
    if (event.target?.id !== 'login-form') return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const form = event.target;
    const values = new FormData(form);
    if (values.get('username') !== 'admin' || values.get('password') !== currentPassword()) {
      let error = form.querySelector('[data-password-error]');
      if (!error) {
        error = document.createElement('p');
        error.dataset.passwordError = 'true';
        error.style.cssText = 'color:#a33842;font-size:12px;margin:0';
        form.append(error);
      }
      error.textContent = 'Username ya password sahi nahi hai.';
      return;
    }
    sessionStorage.setItem('nhk_admin_ok', '1');
    window.location.reload();
  }, true);

  function mountPasswordSettings() {
    const host = document.querySelector('#admin-content');
    if (!host || !host.querySelector('.admin-login-top') || host.querySelector('#demo-password-settings')) return;
    const panel = document.createElement('section');
    panel.id = 'demo-password-settings';
    panel.style.cssText = 'margin-top:22px;padding:18px;border:1px solid #eadfe0;border-radius:12px;background:var(--paper,#fbf8f6)';
    panel.innerHTML = `
      <h3 style="margin:0 0 6px;font-size:16px">Change demo password</h3>
      <p style="margin:0 0 14px;font-size:12px;color:var(--muted,#796f70)">Yeh password sirf isi browser mein badlega. Live website ke liye yeh secure nahi hai.</p>
      <form id="demo-password-form" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px">
        <label style="display:grid;gap:6px;font-size:12px">Current password<input name="currentPassword" type="password" required autocomplete="current-password" style="padding:11px;border:1px solid #eadfe0;border-radius:7px"></label>
        <label style="display:grid;gap:6px;font-size:12px">New password<input name="newPassword" type="password" required minlength="8" autocomplete="new-password" style="padding:11px;border:1px solid #eadfe0;border-radius:7px"></label>
        <label style="display:grid;gap:6px;font-size:12px">Confirm new password<input name="confirmPassword" type="password" required minlength="8" autocomplete="new-password" style="padding:11px;border:1px solid #eadfe0;border-radius:7px"></label>
        <button class="button button-dark" type="submit" style="align-self:end">Save new password</button>
      </form>
      <p data-password-feedback role="status" style="margin:10px 0 0;font-size:12px"></p>`;
    host.append(panel);
    panel.querySelector('#demo-password-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const values = new FormData(form);
      const feedback = panel.querySelector('[data-password-feedback]');
      if (values.get('currentPassword') !== currentPassword()) {
        feedback.textContent = 'Current password sahi nahi hai.';
        feedback.style.color = '#a33842';
        return;
      }
      if (values.get('newPassword') !== values.get('confirmPassword')) {
        feedback.textContent = 'New password aur confirmation match nahi karte.';
        feedback.style.color = '#a33842';
        return;
      }
      try {
        localStorage.setItem(PASSWORD_KEY, values.get('newPassword'));
        feedback.textContent = 'Password isi browser ke liye update ho gaya. Naye password ko surakshit rakhein.';
        feedback.style.color = '#386b45';
        form.reset();
      } catch {
        feedback.textContent = 'Browser storage mein save nahi ho saka. Browser settings check karein.';
        feedback.style.color = '#a33842';
      }
    });
  }

  const observer = new MutationObserver(mountPasswordSettings);
  observer.observe(document.querySelector('#admin-content') || document.body, { childList: true, subtree: true });
  mountPasswordSettings();
})();

(() => {
  'use strict';

  const loading = document.getElementById('auth-loading-dialog');
  const error = document.getElementById('auth-error-dialog');
  const retry = document.getElementById('auth-error-retry');
  const close = document.getElementById('auth-error-close');
  const settings = window.OKLOGIN_SETTINGS.feedback;
  document.getElementById('auth-error-description').textContent = settings.errorMessage;
  let pendingForm = null;

  loading.querySelector('.auth-sleigh-sprite img')?.decode?.().catch(() => {});

  window.showAuthFeedback = form => {
    if (pendingForm || loading.open || error.open) return;
    pendingForm = form;
    const submit = form.querySelector('button[type="submit"]');
    const wasDisabled = submit.disabled;
    const previousBusy = form.getAttribute('aria-busy');
    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    window.popupMotion.show(loading);

    const bat = Date.now();
    const xong = async loi => {
      await new Promise(r => window.setTimeout(r, Math.max(0, 700 - (Date.now() - bat))));
      if (!await window.popupMotion.hide(loading)) return;
      submit.disabled = wasDisabled;
      if (previousBusy === null) form.removeAttribute('aria-busy');
      else form.setAttribute('aria-busy', previousBusy);
      if (!loi) { (sessionStorage.setItem('qlk-vao','1'),sessionStorage.setItem('pmc-demo-dn','1'),location.replace('app.html')); return; }
      document.getElementById('auth-error-description').textContent = loi;
      window.popupMotion.show(error);
      retry.focus({ preventScroll: true });
    };
    const v = n => (form.elements[n] && form.elements[n].value) || '';
    const dangNhap = form.id === 'login-form';
    const body = dangNhap
      ? { email: v('email'), password: v('password'), remember: !!(form.elements.remember && form.elements.remember.checked) }
      : { name: v('name'), email: v('email'), password: v('password') };
    // Bản mẫu tĩnh: kiểm tra ngay trong trình duyệt, không có máy chủ.
    if (!dangNhap) { xong('Bản mẫu không tạo tài khoản mới.'); return; }
    const khop = (body.email || '').trim().toLowerCase() === 'pvhn@pmc.com' && body.password === 'pvhn';
    xong(khop ? null : 'Sai email hoặc mật khẩu, vui lòng thử lại');
  };

  loading.addEventListener('cancel', event => event.preventDefault());
  retry.addEventListener('click', () => { window.popupMotion.hide(error); });
  close.addEventListener('click', () => { window.popupMotion.hide(error); });
  error.addEventListener('click', event => {
    if (event.target !== error) return;
    const bounds = error.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) window.popupMotion.hide(error);
  });
  error.addEventListener('close', () => {
    const email = pendingForm?.querySelector('input[type="email"]');
    pendingForm = null;
    email?.focus({ preventScroll: true });
  });
})();

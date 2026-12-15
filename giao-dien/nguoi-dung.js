// Nút người dùng ở góc phải trang quản lý khách (do chương trình chèn vào, không nằm trong index.html).
(() => {
  'use strict';
  // Hết phiên giữa chừng: đưa về cửa đăng nhập thay vì báo lỗi lạ
  const goc = window.fetch;
  window.fetch = function () {
    return goc.apply(this, arguments).then(r => {
      if (r.status === 401) { location.replace('index.html'); }
      return r;
    });
  };
  const css = document.createElement('style');
  css.textContent = `
  #qlk-nd{position:fixed;right:14px;bottom:14px;z-index:99999;font:13px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif}
  #qlk-nd button.qlk-chip{display:flex;align-items:center;gap:8px;padding:7px 12px 7px 8px;border:1px solid rgba(120,130,140,.35);border-radius:999px;background:rgba(255,255,255,.92);color:#22303c;cursor:pointer;box-shadow:0 4px 14px rgba(20,30,40,.18)}
  #qlk-nd .qlk-av{width:24px;height:24px;border-radius:50%;background:#2a63b8;color:#fff;display:grid;place-items:center;font-weight:600;font-size:12px}
  #qlk-nd .qlk-menu{position:absolute;right:0;bottom:44px;min-width:210px;padding:6px;border:1px solid rgba(120,130,140,.35);border-radius:12px;background:#fff;color:#22303c;box-shadow:0 10px 28px rgba(20,30,40,.22);display:none}
  #qlk-nd.mo .qlk-menu{display:block}
  #qlk-nd .qlk-menu a,#qlk-nd .qlk-menu button{display:block;width:100%;text-align:left;padding:8px 10px;border:0;background:none;border-radius:8px;color:inherit;font:inherit;cursor:pointer;text-decoration:none}
  #qlk-nd .qlk-menu a:hover,#qlk-nd .qlk-menu button:hover{background:#eef2f7}
  #qlk-nd .qlk-ten{padding:6px 10px 8px;color:#5b6575;border-bottom:1px solid #e3e8ee;margin-bottom:4px}
  @media print{#qlk-nd{display:none}}`;
  document.head.appendChild(css);

  const hop = document.createElement('div'); hop.id = 'qlk-nd'; hop.hidden = true;
  (document.querySelector('.top') || document.body).appendChild(hop);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  goc('/api/toi', { credentials: 'same-origin' }).then(r => r.ok ? r.json() : null).then(j => {
    if (!j || !j.ok) return;
    const n = j.nguoi;
    hop.innerHTML = `<button class="qlk-chip" type="button" aria-haspopup="true"><span class="qlk-av">${esc((n.hoTen || '?').trim().charAt(0).toUpperCase())}</span>${esc(n.hoTen)}</button>
      <div class="qlk-menu" role="menu"><div class="qlk-ten">${esc(n.email)}<br>${n.vaiTro === 'admin' ? 'Người quản lý' : 'Nhân viên sale'}</div>
      
            <button type="button" data-qlk="thoat" role="menuitem">Đăng xuất</button></div>`;
    hop.hidden = false;
    hop.querySelector('.qlk-chip').onclick = e => { e.stopPropagation(); hop.classList.toggle('mo'); };
    document.addEventListener('click', e => { if (!hop.contains(e.target)) hop.classList.remove('mo'); });
    hop.querySelector('[data-qlk="thoat"]').onclick = () =>
      goc('/api/dang-xuat', { method: 'POST', headers: { 'X-QLK': '1' }, credentials: 'same-origin' }).then(() => location.replace('index.html'));
  }).catch(() => {});
})();

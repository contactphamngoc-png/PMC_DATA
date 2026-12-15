// Dock bên trái: nút tắt tới các trang hay dùng. Bấm là bấm đúng mục trong menu của trang, nên không đổi cách trang chạy.
(() => {
  'use strict';
  const MUC = [
    ['homnay', 'Hôm nay', 'nav-home'], ['tongquan', 'Tổng quan', 'chart'], ['khach', 'Khách hàng', 'nav-users'],
    ['cohoi', 'Cơ hội', 'nav-cart'], ['viec', 'Việc và lịch', 'clock'], ['danhmuc', 'Danh mục', 'settings']
  ];
  const dock = document.createElement('nav');
  dock.id = 'qlk-dock'; dock.setAttribute('aria-label', 'Menu nhanh');
  dock.innerHTML = MUC.map(([k, t, i]) => `<button type="button" data-k="${k}" data-tip="${t}" aria-label="${t}" style="--ic:url('icons/${i}.svg')"></button>`).join('')
    + '<div class="ngan"></div><button type="button" data-k="nen" data-tip="Đổi nền sáng/tối" aria-label="Đổi nền sáng hoặc tối"></button>';
  document.body.appendChild(dock);
  const nen = dock.querySelector('[data-k="nen"]');
  const side = document.getElementById('side');
  const demo = () => {
    // Nút "on" theo mục đang sáng trong menu bên cạnh
    const on = side && side.querySelector('a.on');
    const v = on ? (on.dataset.act === 'dm' ? 'danhmuc' : on.dataset.v) : '';
    dock.querySelectorAll('button[data-k]').forEach(b => b.classList.toggle('on', b.dataset.k === v));
    const toi = document.documentElement.dataset.theme === 'light';
    nen.style.setProperty('--ic', `url('icons/${toi ? 'moon' : 'sun'}.svg')`);
  };
  dock.addEventListener('click', e => {
    const b = e.target.closest('button[data-k]'); if (!b) return;
    const k = b.dataset.k;
    if (k === 'nen') { const t = document.getElementById('btnTheme'); if (t) t.click(); return; }
    const muc = k === 'danhmuc' ? side.querySelector('a[data-act="dm"]') : side.querySelector('a[data-v="' + k + '"]');
    if (muc) muc.click();
  });
  if (side) new MutationObserver(demo).observe(side, { childList: true });
  new MutationObserver(demo).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  demo();
  // Vừa đăng nhập: về mục mặc định Hôm nay, các thanh trượt vào (xem CSS html.vao)
  try {
    if (sessionStorage.getItem('qlk-vao')) {
      sessionStorage.removeItem('qlk-vao');
      let xong = false;
      const ve = () => {
        const h = side && side.querySelector('a[data-v="homnay"]');
        if (xong || !h) return;
        xong = true; if (!h.classList.contains('on')) h.click();
      };
      ve(); if (!xong && side) { const o = new MutationObserver(() => { ve(); if (xong) o.disconnect(); }); o.observe(side, { childList: true }); }
      setTimeout(() => document.documentElement.classList.remove('vao'), 2200);
    }
  } catch (e) {}
  // Chưa từng chọn nền thì dùng nền sáng như mẫu
  try { if (!localStorage.getItem('qlk-nen2') && document.documentElement.dataset.theme !== 'light') document.getElementById('btnTheme').click(); } catch (e) {}
})();
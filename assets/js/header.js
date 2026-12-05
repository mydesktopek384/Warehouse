document.addEventListener('DOMContentLoaded', () => {
  // 1. Cập nhật giao diện khi chọn Ngôn ngữ
  const langItems = document.querySelectorAll('#langDropdown .dropdown-item');
  langItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      langItems.forEach((i) => i.classList.remove('active'));
      item.classList.add('active');

      document.getElementById('currentLangText').textContent = item.dataset.lang;
      document.getElementById('currentLangFlag').src = item.dataset.flag;
    });
  });

  // 2. Cập nhật giao diện khi chọn Tiền tệ
  const currencyItems = document.querySelectorAll('#currencyDropdown .dropdown-item');
  currencyItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      currencyItems.forEach((i) => i.classList.remove('active'));
      item.classList.add('active');

      document.getElementById('currentCurrencyText').textContent = item.dataset.currency;
    });
  });

  // 3. Sticky Navigation khi cuộn trang
  const mainNav = document.getElementById('mainNav');
  const navOffsetTop = mainNav.offsetTop;

  window.addEventListener('scroll', () => {
    mainNav.classList.toggle('sticky', window.scrollY >= navOffsetTop);
  });

  // 4. Bật/tắt lớp phủ tối mờ phía dưới khi di chuột vào Mega Menu
  const megaItems = document.querySelectorAll('.nav-item.has-mega');
  megaItems.forEach((item) => {
    item.addEventListener('mouseenter', () => document.body.classList.add('mega-open'));
    item.addEventListener('mouseleave', () => document.body.classList.remove('mega-open'));
  });
  // 5. Chuyển đổi Tab dọc (Office / Various) trong menu TABBED khi rê chuột
  const tabTriggers = document.querySelectorAll('.tab-trigger');
  const tabPanes = document.querySelectorAll('.tab-pane-content');

  tabTriggers.forEach((trigger) => {
    trigger.addEventListener('mouseenter', () => {
      const targetId = trigger.dataset.tab;

      tabTriggers.forEach((t) => t.classList.remove('active'));
      tabPanes.forEach((p) => p.classList.remove('active'));

      trigger.classList.add('active');
      const targetPane = document.getElementById(targetId);
      if (targetPane) targetPane.classList.add('active');
    });
  });
});
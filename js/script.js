/* =========================================
   YourCompany — Interactive Scripts
   ========================================= */

document.addEventListener('DOMContentLoaded', function () {

  // ----------  Navbar scroll effect  ----------
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateNavbar() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  // ----------  Active nav link on scroll  ----------
  const sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    const scrollPos = window.scrollY + 120;
    let current = '';

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    if (!current) return; // pages without section anchors (e.g. about.html) keep their static active state

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // ----------  Mobile nav toggle  ----------
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close mobile menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  // ----------  Fade-in on scroll  ----------
  const fadeEls = document.querySelectorAll('.about-gallery, .about-card, .tx-card, .value-card, .visual-block');

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, (i % 4) * 100);
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  fadeEls.forEach(el => {
    el.classList.add('fade-in');
    fadeObserver.observe(el);
  });

  // ----------  Apply form  ----------
  const applyForm = document.getElementById('applyForm');

  if (applyForm) {
    applyForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Basic validation
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!name || !email) {
      alert('Please fill in your Name and Email.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Simulate submission
    const btn = applyForm.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = 'Application Sent!';
      applyForm.reset();

      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
      }, 2000);
    }, 1200);
    });
  }

  // ----------  Cookie banner  ----------
  const cookieBanner = document.getElementById('cookieBanner');
  const cookieAccept = document.getElementById('cookieAccept');
  const cookieDecline = document.getElementById('cookieDecline');

  const cookieKey = 'yourcompany_cookie_consent';

  if (cookieBanner && !localStorage.getItem(cookieKey)) {
    setTimeout(() => {
      cookieBanner.classList.add('show');
    }, 1500);
  }

  if (cookieAccept) {
    cookieAccept.addEventListener('click', () => {
      localStorage.setItem(cookieKey, 'accepted');
      cookieBanner.classList.remove('show');
    });
  }

  if (cookieDecline) {
    cookieDecline.addEventListener('click', () => {
      localStorage.setItem(cookieKey, 'declined');
      cookieBanner.classList.remove('show');
    });
  }

  // ----------  Smooth scroll offset fix  ----------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const offset = navbar.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    });
  });

  // ----------  About 页：左右栏同序块高度同步，让中英两栏水平对齐 ----------
  function syncAboutBlocks() {
    const enCol = document.querySelector('.about-col:not(.about-col-cn)');
    const cnCol = document.querySelector('.about-col-cn');
    if (!enCol || !cnCol) return;

    const enBlocks = Array.from(enCol.children);
    const cnBlocks = Array.from(cnCol.children);

    // 移动端单栏不需要同步
    if (window.innerWidth <= 1023) {
      enBlocks.forEach(el => { el.style.minHeight = ''; });
      cnBlocks.forEach(el => { el.style.minHeight = ''; });
      resetTableRows(enCol, cnCol);
      return;
    }

    // 先重置，再读取真实高度
    enBlocks.forEach(el => { el.style.minHeight = ''; });
    cnBlocks.forEach(el => { el.style.minHeight = ''; });

    const n = Math.min(enBlocks.length, cnBlocks.length);
    for (let i = 0; i < n; i++) {
      const h = Math.max(enBlocks[i].offsetHeight, cnBlocks[i].offsetHeight);
      enBlocks[i].style.minHeight = h + 'px';
      cnBlocks[i].style.minHeight = h + 'px';
    }

    syncTableRows(enCol, cnCol);
  }

  function resetTableRows(enCol, cnCol) {
    [enCol, cnCol].forEach(col => {
      col.querySelectorAll('.about-table tr').forEach(tr => { tr.style.height = ''; });
    });
  }

  function syncTableRows(enCol, cnCol) {
    const enRows = enCol.querySelectorAll('.about-table tr');
    const cnRows = cnCol.querySelectorAll('.about-table tr');
    resetTableRows(enCol, cnCol);
    const m = Math.min(enRows.length, cnRows.length);
    for (let i = 0; i < m; i++) {
      const h = Math.max(enRows[i].offsetHeight, cnRows[i].offsetHeight);
      enRows[i].style.height = h + 'px';
      cnRows[i].style.height = h + 'px';
    }
  }

  if (document.body.classList.contains('about-page')) {
    window.addEventListener('load', syncAboutBlocks);
    window.addEventListener('resize', syncAboutBlocks);
    syncAboutBlocks();
    // 字体加载完成后再同步一次，避免字体切换导致高度变化
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncAboutBlocks);
    }
  }

  // ----------  Hero 轮播：桌面/移动各一组，10 秒自动切换，支持点指示器 ----------
  const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
  const heroDotsBar = document.getElementById('heroDots');
  const mqMobile = window.matchMedia('(max-width: 767px)');

  if (heroSlides.length > 1) {
    function visibleGroup() {
      return heroSlides.filter(el =>
        el.classList.contains(mqMobile.matches ? 'hero-slide-mobile' : 'hero-slide-desktop')
      );
    }

    function buildDots() {
      if (!heroDotsBar) return;
      heroDotsBar.innerHTML = '';
      // 桌面/移动各一组各 2 张，但每组共享同一对指示器（点击后该组内切换）
      // 这里放 2 个点即可
      const count = Math.min(2, visibleGroup().length);
      for (let i = 0; i < count; i++) {
        const b = document.createElement('button');
        b.className = 'hero-dot';
        b.type = 'button';
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-label', `Slide ${i + 1}`);
        b.dataset.index = String(i);
        b.addEventListener('click', () => gotoSlide(parseInt(b.dataset.index, 10)));
        heroDotsBar.appendChild(b);
      }
    }

    function syncDots() {
      if (!heroDotsBar) return;
      const cur = currentIndex();
      heroDotsBar.querySelectorAll('.hero-dot').forEach((d, i) => {
        d.classList.toggle('active', i === cur);
      });
    }

    function currentIndex() {
      const group = visibleGroup();
      return group.findIndex(el => el.classList.contains('active'));
    }

    function gotoSlide(idx) {
      const group = visibleGroup();
      if (group.length < 2) return;
      const clamped = ((idx % group.length) + group.length) % group.length;
      group.forEach(el => el.classList.remove('active'));
      group[clamped].classList.add('active');
      syncDots();
      // 用户点击指示器后重置定时器
      restartTimer();
    }

    function showFirstOfGroup() {
      heroSlides.forEach(el => el.classList.remove('active'));
      const group = visibleGroup();
      if (group.length) group[0].classList.add('active');
      buildDots();
      syncDots();
    }

    let timerId = null;
    function tick() {
      const group = visibleGroup();
      if (group.length < 2) return;
      const cur = currentIndex();
      const next = group[(cur + 1) % group.length];
      group.forEach(el => el.classList.remove('active'));
      next.classList.add('active');
      syncDots();
    }
    function startTimer() { timerId = setInterval(tick, 10000); }
    function restartTimer() { clearInterval(timerId); startTimer(); }

    // 断点切换时重置到该组第一张
    if (mqMobile.addEventListener) {
      mqMobile.addEventListener('change', showFirstOfGroup);
    }

    // ---------- 手机端左右滑动手势切换 ----------
    const heroEl = document.querySelector('.home-hero');
    let touchStartX = 0, touchStartY = 0, touchHandled = false;

    if (heroEl) {
      heroEl.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchHandled = false;
      }, { passive: true });

      heroEl.addEventListener('touchend', (e) => {
        if (touchHandled) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - touchStartX;
        const dy = t.clientY - touchStartY;
        // 只有水平位移明显大于垂直位移才算横滑，阈值 40px
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          const cur = currentIndex();
          const group = visibleGroup();
          const next = dx < 0 ? cur + 1 : cur - 1;   // 左滑→下一张，右滑→上一张
          gotoSlide(next);
          touchHandled = true;
        }
      }, { passive: true });
    }

    showFirstOfGroup();
    startTimer();
  }

});

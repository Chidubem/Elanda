/* ═══════════════════════════════════════════
   ELANDA KITCHEN — SHARED JS
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  const isMobile = () => window.innerWidth <= 768;

  /* ── NAV SCROLL ── */
  const nav = document.querySelector('nav');
  function handleScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ── ACTIVE NAV LINK ── */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-center a').forEach(a => {
    if (a.getAttribute('href') === page) { a.classList.add('active'); a.setAttribute('aria-current', 'page'); }
  });

  /* ── MOBILE DRAWER ── */
  const hamburger = document.querySelector('.nav-hamburger');
  const drawer    = document.querySelector('.nav-drawer');
  const overlay   = document.querySelector('.nav-overlay');
  const closeBtn  = document.querySelector('.nav-drawer-close');

  function openDrawer() {
    drawer?.classList.add('open');
    overlay?.classList.add('show');
    document.body.style.overflow = 'hidden';
    hamburger?.setAttribute('aria-expanded', 'true');
    closeBtn?.focus();
  }
  function closeDrawer() {
    drawer?.classList.remove('open');
    overlay?.classList.remove('show');
    document.body.style.overflow = '';
    hamburger?.setAttribute('aria-expanded', 'false');
  }
  hamburger?.addEventListener('click', openDrawer);
  hamburger?.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDrawer(); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer?.classList.contains('open')) { closeDrawer(); hamburger?.focus(); }
  });
  closeBtn?.addEventListener('click', closeDrawer);
  overlay?.addEventListener('click', closeDrawer);

  // Close drawer on link tap
  drawer?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', closeDrawer);
  });

  /* ── SCROLL ANIMATIONS ── */
  // On mobile, convert left/right fades to simple fade-up to avoid horizontal overflow
  if (isMobile()) {
    document.querySelectorAll('.fade-left, .fade-right').forEach(el => {
      el.classList.remove('fade-left', 'fade-right');
      el.classList.add('fade-up');
      el.style.transform = 'translateY(20px)';
    });
  }

  const animEls = document.querySelectorAll('.fade-up, .fade-left, .fade-right');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  animEls.forEach(el => obs.observe(el));

  /* ── STAGGER GROUPS ── */
  document.querySelectorAll('[data-stagger]').forEach(parent => {
    // Use smaller delays on mobile
    const delay = isMobile() ? 0.07 : 0.1;
    parent.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach((child, i) => {
      child.style.transitionDelay = `${i * delay}s`;
    });
  });

  /* ── PREVENT BODY SCROLL WHEN DRAWER OPEN on resize ── */
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
      closeDrawer();
    }
  });

});

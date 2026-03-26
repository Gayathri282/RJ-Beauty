/* ======================================
   RJ Beauty Salon — Main JavaScript
   ====================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll effect ── */
  const navbar = document.querySelector('.navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── Hamburger menu ── */
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');
  hamburger?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Close menu on link click
  navLinks?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity   = '';
      });
    });
  });

  /* ── Scroll Reveal ── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay || 0;
        setTimeout(() => el.classList.add('visible'), delay);
        revealObserver.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach((el, i) => {
    revealObserver.observe(el);
  });

  /* ── Particles ── */
  const container = document.querySelector('.hero-particles');
  if (container) {
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        top:  ${40 + Math.random() * 50}%;
        --dur:   ${6 + Math.random() * 8}s;
        --delay: ${Math.random() * 6}s;
        width:  ${1 + Math.random() * 2}px;
        height: ${1 + Math.random() * 2}px;
        background: ${Math.random() > 0.5 ? '#d4a847' : '#e8b4c4'};
      `;
      container.appendChild(p);
    }
  }

  /* ── Smooth anchor scroll ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Stagger service cards ── */
  document.querySelectorAll('.service-card').forEach((card, i) => {
    card.dataset.delay = i * 80;
    card.classList.add('reveal');
    revealObserver.observe(card); // observe after adding class
  });

  /* ── Stagger review cards ── */
  document.querySelectorAll('.review-card').forEach((card, i) => {
    card.dataset.delay = i * 100;
    card.classList.add('reveal');
    revealObserver.observe(card); // observe after adding class
  });

  /* ── Live "open/closed" badge update ── */
  const updateOpenStatus = () => {
    const now     = new Date();
    const hour    = now.getHours();
    const minutes = now.getMinutes();
    const badge   = document.querySelector('.open-badge');
    if (!badge) return;
    const isOpen = (hour >= 9 && (hour < 19 || (hour === 19 && minutes === 0)));
    badge.innerHTML = isOpen
      ? `<span class="open-dot"></span> Open Now`
      : `<span style="width:6px;height:6px;background:#e05555;border-radius:50%;display:inline-block"></span> Closed`;
    badge.style.background = isOpen
      ? 'rgba(70, 180, 100, 0.1)' : 'rgba(220, 80, 80, 0.1)';
    badge.style.borderColor = isOpen
      ? 'rgba(70, 180, 100, 0.3)' : 'rgba(220, 80, 80, 0.3)';
    badge.style.color = isOpen ? '#6dda8c' : '#e07070';
  };
  updateOpenStatus();
  setInterval(updateOpenStatus, 60000);

  /* ── Parallax hero ornaments ── */
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const ornL = document.querySelector('.hero-ornament-left');
    const ornR = document.querySelector('.hero-ornament-right');
    if (ornL) ornL.style.transform = `translateY(calc(-50% + ${scrollY * 0.15}px))`;
    if (ornR) ornR.style.transform = `translateY(calc(-50% + ${scrollY * 0.15}px)) scaleX(-1)`;
  }, { passive: true });

});
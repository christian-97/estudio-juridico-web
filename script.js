/* ============================================================
   NOMBRE DEL NEGOCIO — ESTUDIO JURÍDICO
   Script: script.js
   ============================================================ */

'use strict';

// ── Utility: DOM selector helpers ─────────────────────────
const qs  = (sel, ctx = document) => ctx.querySelector(sel);
const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// ── 1. Navbar: scroll state ────────────────────────────────
(function initNavbarScroll() {
  const header = qs('#header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run on load in case page is already scrolled
})();


// ── 2. Hamburger Menu ──────────────────────────────────────
(function initHamburger() {
  const btn       = qs('#hamburger-btn');
  const mobileNav = qs('#mobile-nav');
  if (!btn || !mobileNav) return;

  const mobileLinks = qsa('a', mobileNav);

  const openMenu = () => {
    btn.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    mobileNav.classList.add('open');
    mobileNav.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // prevent background scroll
  };

  const closeMenu = () => {
    btn.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  btn.addEventListener('click', () => {
    const isOpen = btn.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  // Close menu when a link is clicked
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.classList.contains('open')) {
      closeMenu();
      btn.focus();
    }
  });
})();


// ── 3. Smooth scroll for anchor links ─────────────────────
(function initSmoothScroll() {
  // Already handled by CSS `scroll-behavior: smooth`, but we offset
  // for the fixed navbar height (76px).
  const NAVBAR_HEIGHT = 76;

  qsa('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href   = link.getAttribute('href');
      if (href === '#') return;

      const target = qs(href);
      if (!target) return;

      e.preventDefault();

      const top = target.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


// ── 4. Intersection Observer: Fade-up animations ───────────
(function initFadeAnimations() {
  const elements = qsa('.fade-up');
  if (!elements.length) return;

  // Use matchMedia to disable animations on users who prefer reduced motion
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Once visible, stop watching
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -32px 0px'
  });

  elements.forEach(el => observer.observe(el));
})();


// ── 5. Active nav link highlight on scroll ─────────────────
(function initActiveNav() {
  const sections  = qsa('section[id], #hero');
  const navLinks  = qsa('.nav-links .nav-link');
  const OFFSET    = 100;

  if (!sections.length || !navLinks.length) return;

  const onScroll = () => {
    let currentId = '';

    sections.forEach(section => {
      const top = section.getBoundingClientRect().top;
      if (top <= OFFSET) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === currentId);

      if (href === currentId) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


// ── 6. Footer: auto-update current year ───────────────────
(function initCurrentYear() {
  const yearEl = qs('#current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();


// ── 7. Form: basic UX feedback (visual only) ───────────────
(function initFormFeedback() {
  const form = qs('#contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = qs('#form-submit-btn');
    const originalText = submitBtn.innerHTML;

    // Visual feedback: loading state
    submitBtn.innerHTML   = 'Enviando... ⏳';
    submitBtn.disabled    = true;
    submitBtn.style.opacity = '0.8';

    // Simulate async operation
    setTimeout(() => {
      submitBtn.innerHTML   = 'Mensaje Enviado ✓';
      submitBtn.style.background = '#2d8c4e';
      submitBtn.style.borderColor = '#2d8c4e';

      // Reset after 3 seconds
      setTimeout(() => {
        submitBtn.innerHTML  = originalText;
        submitBtn.disabled   = false;
        submitBtn.style.opacity = '';
        submitBtn.style.background = '';
        submitBtn.style.borderColor = '';
        form.reset();
      }, 3000);
    }, 1800);
  });
})();

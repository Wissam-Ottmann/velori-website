/**
 * Velori — main.js
 * Shared utility scripts for all pages.
 * Pure vanilla JS, no dependencies.
 * v1.0.0
 */

(function () {
  'use strict';

  /* ============================================================
     UTILITY HELPERS
     ============================================================ */

  /** Throttle using rAF */
  function rafThrottle(fn) {
    let ticking = false;
    return function (...args) {
      if (!ticking) {
        requestAnimationFrame(() => {
          fn.apply(this, args);
          ticking = false;
        });
        ticking = true;
      }
    };
  }

  /** Linear interpolation */
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  /** Ease out cubic */
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  /** Get CSS custom property value as number (strips non-numeric) */
  function getCSSVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  /* ============================================================
     1. STICKY HEADER — Glass-effect transition on scroll
        + Auto-hide on scroll down, reveal on scroll up
     ============================================================ */

  function initStickyHeader() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastScrollY = 0;
    let isHidden = false;

    function update() {
      const scrollY = window.scrollY;

      // Apply glass effect
      if (scrollY > 20) {
        header.classList.add('header--scrolled');
      } else {
        header.classList.remove('header--scrolled');
      }

      // Header always visible — no auto-hide
      header.style.transform = 'translateY(0)';

      lastScrollY = scrollY;
    }

    window.addEventListener('scroll', rafThrottle(update), { passive: true });
  }

  /* ============================================================
     2. SCROLL-TRIGGERED ANIMATIONS — IntersectionObserver
        Classes: .animate-on-scroll, .stagger-children,
                 .animate-fade, .animate-scale
        JS adds .is-visible when element enters viewport.
     ============================================================ */

  function initScrollAnimations() {
    const targets = document.querySelectorAll(
      '.animate-on-scroll, .stagger-children, .animate-fade, .animate-scale'
    );
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // one-shot
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ============================================================
     3. NUMBER COUNTER ANIMATION
        Usage: <span data-counter="90"
                     data-counter-duration="1800"
                     data-counter-prefix=""
                     data-counter-suffix=" Tage">0</span>
        Animates when scrolled into view.
     ============================================================ */

  function animateCounter(el, target, duration, prefix, suffix) {
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.round(easeOutCubic(progress) * target);

      el.textContent = prefix + value.toLocaleString('de-DE') + suffix;

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target   = parseFloat(el.dataset.counter);
            const duration = parseInt(el.dataset.counterDuration || '1800', 10);
            const prefix   = el.dataset.counterPrefix || '';
            const suffix   = el.dataset.counterSuffix || '';

            animateCounter(el, target, duration, prefix, suffix);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  /* ============================================================
     4. MOBILE HAMBURGER MENU
     ============================================================ */

  function initMobileMenu() {
    const hamburger  = document.querySelector('.hamburger');
    const mobileNav  = document.querySelector('.mobile-nav');
    const mobileLinks = mobileNav ? mobileNav.querySelectorAll('.mobile-nav__link') : [];

    if (!hamburger || !mobileNav) return;

    let isOpen = false;

    function open() {
      isOpen = true;
      hamburger.setAttribute('aria-expanded', 'true');
      hamburger.setAttribute('aria-label', 'Menü schließen');
      mobileNav.classList.add('is-open');
      mobileNav.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      // Move focus to first link for keyboard users
      const firstLink = mobileNav.querySelector('.mobile-nav__link');
      if (firstLink) {
        // Slight delay so the visibility transition has started
        setTimeout(() => firstLink.focus({ preventScroll: true }), 50);
      }
    }

    function close() {
      isOpen = false;
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Menü öffnen');
      mobileNav.classList.remove('is-open');
      mobileNav.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      // Return focus to hamburger
      hamburger.focus({ preventScroll: true });
    }

    hamburger.addEventListener('click', () => (isOpen ? close() : open()));

    // Close on nav link click
    mobileLinks.forEach((link) => link.addEventListener('click', close));

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) close();
    });

    // Trap Tab key inside the overlay when open
    mobileNav.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab' || !isOpen) return;
      const focusable = Array.from(
        mobileNav.querySelectorAll('a[href], button:not([disabled])')
      ).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last  = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    // Close on backdrop click (clicking outside the nav list)
    mobileNav.addEventListener('click', (e) => {
      if (e.target === mobileNav) close();
    });
  }

  /* ============================================================
     5. SMOOTH SCROLL — with sticky header offset
     ============================================================ */

  function initSmoothScroll() {
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;

      const id = anchor.getAttribute('href').slice(1);
      if (!id) return;

      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();

      // Read header height from CSS variable (accounts for responsive changes)
      const headerHeightRaw = getCSSVar('--header-height');
      const headerHeight = parseInt(headerHeightRaw, 10) || 72;
      const offset = 24; // extra breathing room

      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - offset;

      window.scrollTo({ top, behavior: 'smooth' });

      // Update URL hash without triggering a jump
      history.pushState(null, '', '#' + id);

      // Move focus to target for accessibility
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  }

  /* ============================================================
     6. CURSOR GLOW EFFECT
        Applied to sections with class .has-cursor-glow
        (Desktop/mouse pointer only — skipped on touch devices)
     ============================================================ */

  function initCursorGlow() {
    // Skip on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const heroSections = document.querySelectorAll('.has-cursor-glow');
    if (!heroSections.length) return;

    const glow = document.createElement('div');
    glow.className = 'cursor-glow hidden';
    glow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(glow);

    let mouseX = 0, mouseY = 0;
    let glowX  = 0, glowY  = 0;
    let visible = false;

    function tick() {
      glowX = lerp(glowX, mouseX, 0.08);
      glowY = lerp(glowY, mouseY, 0.08);
      glow.style.transform = `translate(${glowX - 210}px, ${glowY - 210}px)`;
      requestAnimationFrame(tick);
    }

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Show only when over a hero section
      const el = document.elementFromPoint(mouseX, mouseY);
      const inHero = el && el.closest('.has-cursor-glow');

      if (inHero && !visible) {
        glow.classList.remove('hidden');
        visible = true;
      } else if (!inHero && visible) {
        glow.classList.add('hidden');
        visible = false;
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      glow.classList.add('hidden');
      visible = false;
    });

    tick();
  }

  /* ============================================================
     7. ACCORDION (FAQ)
        HTML: .accordion > .accordion__item >
                .accordion__trigger[aria-expanded] +
                .accordion__content > .accordion__body
     ============================================================ */

  function initAccordion() {
    const accordions = document.querySelectorAll('.accordion');

    accordions.forEach((accordion) => {
      const triggers = accordion.querySelectorAll('.accordion__trigger');

      triggers.forEach((trigger) => {
        trigger.addEventListener('click', () => {
          const expanded = trigger.getAttribute('aria-expanded') === 'true';
          const content  = trigger.nextElementSibling;

          // Close all siblings
          triggers.forEach((t) => {
            if (t !== trigger) {
              t.setAttribute('aria-expanded', 'false');
              const c = t.nextElementSibling;
              if (c) c.classList.remove('is-open');
            }
          });

          // Toggle this one
          trigger.setAttribute('aria-expanded', String(!expanded));
          if (content) content.classList.toggle('is-open', !expanded);
        });

        // Keyboard: Enter/Space already handled by button default
        // Arrow keys for accessibility
        trigger.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            const next = trigger.closest('.accordion__item')?.nextElementSibling
              ?.querySelector('.accordion__trigger');
            if (next) next.focus();
          }
          if (e.key === 'ArrowUp') {
            e.preventDefault();
            const prev = trigger.closest('.accordion__item')?.previousElementSibling
              ?.querySelector('.accordion__trigger');
            if (prev) prev.focus();
          }
        });
      });
    });
  }

  /* ============================================================
     8. ACTIVE NAV LINK — mark current page
     ============================================================ */

  function initActiveNav() {
    const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
    const links = document.querySelectorAll('.nav__link, .mobile-nav__link');

    links.forEach((link) => {
      const href = link.getAttribute('href');
      if (!href) return;

      try {
        const linkPath = new URL(href, window.location.origin).pathname.replace(/\/$/, '');
        if (linkPath === currentPath) {
          link.setAttribute('aria-current', 'page');
        }
      } catch (_) {
        // relative href — skip
      }
    });
  }

  /* ============================================================
     9. LANGUAGE TOGGLE — mark active language
     ============================================================ */

  function initLangToggle() {
    const lang = document.documentElement.getAttribute('lang') || 'de';
    const links = document.querySelectorAll('.lang-toggle a');

    links.forEach((link) => {
      if ((link.dataset.lang || '').toLowerCase() === lang.toLowerCase()) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'true');
      }
    });
  }

  /* ============================================================
     10. LANGUAGE DETECTION — used by root index.html redirect
         Exposed as window.VeloriLang for use inline.
     ============================================================ */

  window.VeloriLang = {
    detect() {
      const lang = (navigator.language || navigator.userLanguage || 'de')
        .split('-')[0]
        .toLowerCase();
      return lang === 'en' ? 'en' : 'de';
    },
    redirect() {
      window.location.replace('/' + this.detect() + '/');
    },
  };

  /* ============================================================
     INIT — boot all modules
     ============================================================ */

  function init() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Always run
    initStickyHeader();
    initMobileMenu();
    initSmoothScroll();
    initAccordion();
    initActiveNav();
    initLangToggle();

    if (!reducedMotion) {
      // Animate only if user hasn't opted out
      initScrollAnimations();
      initCounters();
      initCursorGlow();
    } else {
      // Make all scroll-animated elements visible immediately
      document
        .querySelectorAll('.animate-on-scroll, .stagger-children, .animate-fade, .animate-scale')
        .forEach((el) => el.classList.add('is-visible'));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

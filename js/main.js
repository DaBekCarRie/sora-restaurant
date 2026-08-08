/* ─────────────────────────────────────────────────────────
   SORA Restaurant — GSAP Animations
   ───────────────────────────────────────────────────────── */

gsap.registerPlugin(ScrollTrigger);

/* ── Helpers ────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


/* ── Custom Cursor ──────────────────────────────────────── */
function initCursor() {
  const dot  = $('.cursor-dot');
  const ring = $('.cursor-ring');
  if (!dot || !ring) return;

  let mx = -100, my = -100;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    gsap.to(dot, { x: mx, y: my, duration: 0.1, ease: 'none' });
    gsap.to(ring, { x: mx, y: my, duration: 0.45, ease: 'power2.out' });
  });

  $$('a, button, .cuisine-card').forEach(el => {
    el.addEventListener('mouseenter', () => gsap.to(ring, { scale: 1.667, opacity: 0.4, duration: 0.3, ease: 'power2.out' }));
    el.addEventListener('mouseleave', () => gsap.to(ring, { scale: 1, opacity: 1, duration: 0.3, ease: 'power2.out' }));
  });

  document.addEventListener('mouseleave', () => {
    gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
  });
  document.addEventListener('mouseenter', () => {
    gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
  });
}

/* ── Loader ─────────────────────────────────────────────── */
function initLoader() {
  const loader = $('#loader');
  const body   = document.body;

  if (prefersReducedMotion) {
    if (loader) loader.style.display = 'none';
    initAfterLoader();
    return;
  }

  const kanji = $('.loader-kanji');
  const sub   = $('.loader-sub');

  body.style.overflow = 'hidden';

  const tl = gsap.timeline({
    onComplete() {
      loader.style.display = 'none';
      body.style.overflow  = '';
      initAfterLoader();
    }
  });

  tl
    .fromTo(kanji, { scale: 0.75 }, { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' })
    .to(sub,   { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.6')
    .to([kanji, sub], { opacity: 0, y: -20, duration: 0.6, ease: 'power2.in', stagger: 0.05 }, '+=0.8')
    .to(loader, {
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.9,
      ease: 'power3.inOut'
    }, '-=0.2');
}

/* ── Post-Loader Animations ─────────────────────────────── */
function initAfterLoader() {
  if (prefersReducedMotion) {
    gsap.set('.nav', { opacity: 1, y: 0 });
    return;
  }

  /* Nav slide-down */
  gsap.from('.nav', { y: -80, opacity: 0, duration: 1, ease: 'power3.out' });

  /* Hero kanji */
  gsap.to('.hero-kanji', {
    opacity: 1,
    y: 0,
    duration: 1.2,
    ease: 'power3.out',
    delay: 0.1
  });

  /* Hero title chars */
  const chars = $$('.hero-title .char');
  gsap.to(chars, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    stagger: 0.08,
    ease: 'power3.out',
    delay: 0.35
  });

  /* Hero tagline */
  gsap.to('.hero-tagline', {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: 'power2.out',
    delay: 0.9
  });

  /* Hero scroll hint */
  gsap.to('.hero-scroll-hint', {
    opacity: 1,
    duration: 1,
    delay: 1.4,
    ease: 'power2.out'
  });
}

/* ── Nav Scroll Behaviour ───────────────────────────────── */
function trapFocus(container) {
  const focusable = [...container.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])')];
  if (!focusable.length) return () => {};
  const first = focusable[0];
  const last  = focusable[focusable.length - 1];
  function handleTab(e) {
    if (e.key !== 'Tab') return;
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last)  { e.preventDefault(); first.focus(); }
    }
  }
  container.addEventListener('keydown', handleTab);
  first.focus();
  return () => container.removeEventListener('keydown', handleTab);
}

function initNav() {
  const nav    = $('.nav');
  const toggle = $('.nav-toggle');
  const mobile = $('.nav-mobile');

  ScrollTrigger.create({
    start: '80px top',
    onEnter:     () => nav.classList.add('scrolled'),
    onLeaveBack: () => nav.classList.remove('scrolled')
  });

  if (!toggle) return;

  let releaseTrap = null;

  function openMenu() {
    mobile.classList.add('open');
    mobile.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    gsap.fromTo(mobile, { opacity: 0 }, { opacity: 1, duration: 0.4 });
    $$('.nav-toggle span').forEach((s, i) => {
      if (i === 0) gsap.to(s, { rotate: 45,  y: 6,  duration: 0.35 });
      if (i === 1) gsap.to(s, { opacity: 0,         duration: 0.2  });
      if (i === 2) gsap.to(s, { rotate: -45, y: -6, duration: 0.35 });
    });
    releaseTrap = trapFocus(mobile);
  }

  function closeMenu() {
    mobile.classList.remove('open');
    mobile.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    gsap.to(mobile, { opacity: 0, duration: 0.3 });
    $$('.nav-toggle span').forEach(s => gsap.to(s, { rotate: 0, y: 0, opacity: 1, duration: 0.35 }));
    if (releaseTrap) { releaseTrap(); releaseTrap = null; }
    toggle.focus();
  }

  toggle.addEventListener('click', () => {
    if (mobile.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobile.classList.contains('open')) closeMenu();
  });

  $$('.nav-mobile a').forEach(a => {
    a.addEventListener('click', () => closeMenu());
  });
}

/* ── Hero Parallax ──────────────────────────────────────── */
function initHeroParallax() {
  if (prefersReducedMotion) return;
  gsap.to('.hero-bg', {
    y: 120,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start:   'top top',
      end:     'bottom top',
      scrub:   true
    }
  });
}

/* ── Section Heading Reveal ─────────────────────────────── */
function initHeadingReveal() {
  if (prefersReducedMotion) return;
  $$('.section-heading').forEach(heading => {
    const words = $$('.word', heading);
    if (!words.length) return;
    gsap.to(words, {
      y: 0,
      duration: 1,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: heading,
        start:   'top 88%',
        toggleActions: 'play none none none'
      }
    });
  });
}

/* ── Section Labels & Body Fade ─────────────────────────── */
function initFadeUps() {
  if (prefersReducedMotion) return;
  $$('.section-label, .section-body, .story-stats, .chef-quote, .gold-rule, .exp-jp-char').forEach(el => {
    /* .chef-bio's children already get a dedicated staggered reveal
       in initChefParallax() — animating them here too creates two
       gsap.from() tweens fighting over the same opacity/y properties,
       which can leave the element stuck invisible depending on which
       trigger fires. */
    if (el.closest('.chef-bio')) return;
    gsap.from(el, {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start:   'top 90%',
        toggleActions: 'play none none none'
      }
    });
  });
}

/* ── Story Image Parallax ───────────────────────────────── */
function initStoryParallax() {
  if (prefersReducedMotion) return;
  gsap.to('.story-image img', {
    y: 80,
    ease: 'none',
    scrollTrigger: {
      trigger: '.story',
      start:   'top bottom',
      end:     'bottom top',
      scrub:   true
    }
  });
}

/* ── Stats Counter ──────────────────────────────────────── */
function initCounters() {
  $$('.stat-num[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    const obj = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter() {
        gsap.to(obj, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate() {
            el.textContent = Math.round(obj.val) + (el.dataset.suffix || '');
          }
        });
      }
    });
  });
}

/* ── Cuisine Horizontal Scroll ──────────────────────────── */
function initHorizontalScroll() {
  const pin    = $('.cuisine-pin');
  const track  = $('.cuisine-track-outer');
  if (!pin || !track) return;
  if (prefersReducedMotion) return;

  /* Disable on mobile */
  if (window.innerWidth <= 900) return;

  const cards      = $$('.cuisine-card', track);
  const cardWidth  = 340;
  const gap        = 32;
  const pad        = 128; /* 8rem × 2 */
  const totalW     = cards.length * cardWidth + (cards.length - 1) * gap + pad * 2;
  const travel     = Math.max(0, totalW - window.innerWidth);

  const progressCount = $('.cuisine-progress-count');
  const progressFill  = $('.cuisine-progress-fill');

  const scrollTween = gsap.to(track, {
    x: -travel,
    ease: 'none',
    scrollTrigger: {
      trigger: pin,
      start:   'top top',
      end:     () => `+=${travel}`,
      pin:     true,
      scrub:   1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate(self) {
        const idx = Math.min(cards.length, Math.round(self.progress * (cards.length - 1)) + 1);
        if (progressCount) progressCount.textContent = String(idx).padStart(2, '0');
        if (progressFill)  gsap.set(progressFill, { scaleX: Math.max(self.progress, 1 / cards.length) });
      }
    }
  });

  /* Keyboard focus: sync scroll position with the card the user Tabs to */
  cards.forEach((card, i) => {
    card.addEventListener('focus', () => {
      const st = scrollTween.scrollTrigger;
      if (!st) return;
      const targetProgress = cards.length > 1 ? i / (cards.length - 1) : 0;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });

  /* Stagger card reveal */
  gsap.from(cards, {
    opacity: 0,
    y: 40,
    scale: 0.92,
    duration: 1,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: pin,
      start:   'top 85%',
      toggleActions: 'play none none none'
    }
  });
}

/* ── Chef Background Parallax ───────────────────────────── */
function initChefParallax() {
  if (prefersReducedMotion) return;
  gsap.to('.chef-bg-img', {
    y: 100,
    ease: 'none',
    scrollTrigger: {
      trigger: '.chef-bg-wrap',
      start:   'top bottom',
      end:     'bottom top',
      scrub:   true
    }
  });

  gsap.from('.chef-portrait-card', {
    opacity: 0,
    x: -50,
    duration: 1.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.chef-portrait-card',
      start:   'top 85%',
      toggleActions: 'play none none none'
    }
  });

  gsap.from('.chef-bio > *:not(.chef-crafting-inset)', {
    opacity: 0,
    y: 30,
    duration: 0.9,
    stagger: 0.15,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.chef-bio',
      start:   'top 80%',
      toggleActions: 'play none none none'
    }
  });

  gsap.from('.chef-crafting-inset', {
    opacity: 0,
    scale: 0.95,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.chef-crafting-inset',
      start:   'top 88%',
      toggleActions: 'play none none none'
    }
  });
}

/* ── Experience Parallax ─────────────────────────────────── */
function initExperienceParallax() {
  if (prefersReducedMotion) return;
  $$('.exp-photo-inner').forEach((photo, i) => {
    gsap.to(photo, {
      y: i % 2 === 0 ? 80 : -80,
      ease: 'none',
      scrollTrigger: {
        trigger: photo.closest('.exp-photo'),
        start:   'top bottom',
        end:     'bottom top',
        scrub:   true
      }
    });
  });

  $$('.exp-text').forEach((text, i) => {
    gsap.from(text, {
      opacity: 0,
      x: i % 2 === 0 ? 50 : -50,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: text,
        start:   'top 80%',
        toggleActions: 'play none none none'
      }
    });
  });
}

/* ── Reservation Animations ─────────────────────────────── */
function initReservation() {
  if (!prefersReducedMotion) {
    gsap.to('.reservation-bg', {
      y: 80,
      ease: 'none',
      scrollTrigger: {
        trigger: '.reservation',
        start:   'top bottom',
        end:     'bottom top',
        scrub:   true
      }
    });
  }

  /* .res-line uses scaleX: CSS sets width 80px, GSAP animates scale */
  gsap.set('.res-line', { scaleX: 0 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.reservation-content',
      start:   'top 80%',
      toggleActions: 'play none none none'
    }
  });

  if (prefersReducedMotion) {
    gsap.set('.res-line', { scaleX: 1 });
    return;
  }

  tl
    .to('.res-line', { scaleX: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out', transformOrigin: 'center' })
    .to('.reservation-heading', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.4')
    .to('.reservation-sub',     { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.5')
    .to('.reservation-btn',     { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.3');
}

/* ── SVG Line Draw ──────────────────────────────────────── */
function initSvgLines() {
  if (prefersReducedMotion) return;
  $$('.deco-path').forEach(path => {
    const len = path.getTotalLength?.() || 300;
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.8,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: path.closest('section'),
        start: 'top 75%',
        toggleActions: 'play none none none'
      }
    });
  });
}

/* ── Init All ───────────────────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initLoader();
  initNav();
  initHeroParallax();
  initHeadingReveal();
  initFadeUps();
  initStoryParallax();
  initCounters();
  initHorizontalScroll();
  initChefParallax();
  initExperienceParallax();
  initReservation();
  initSvgLines();

  /* Refresh ScrollTrigger after fonts load, and again once every
     lazy-loaded image has settled — late layout shifts can otherwise
     leave a trigger's start point stranded behind the current scroll
     position, which permanently skips its reveal (content stays
     invisible forever). A second delayed refresh is a cheap safety
     net for any straggling image/webfont timing. */
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
  setTimeout(() => ScrollTrigger.refresh(), 1500);
});

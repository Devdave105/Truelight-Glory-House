/* ════════════════════════════════════════════════════════════════
   TRUELIGHT GLORY HOUSE — Main JavaScript
   Digital Ministry Experience · v2.0
   ════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ───────────────────────────────────────────────────────────────
     1. NAVBAR — SCROLL BEHAVIOUR
  ─────────────────────────────────────────────────────────────── */
  const navbar = document.getElementById('navbar');

  function handleNavScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 70);
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ───────────────────────────────────────────────────────────────
     2. HAMBURGER MENU
  ─────────────────────────────────────────────────────────────── */
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  let menuOpen = false;

  function openMenu() {
    menuOpen = true;
    hamburger.classList.add('active');
    mobileNav.style.display = 'flex';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => mobileNav.classList.add('open'));
    });
    document.body.style.overflow = 'hidden';
    hamburger.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    menuOpen = false;
    hamburger.classList.remove('active');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
    hamburger.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      if (!mobileNav.classList.contains('open')) {
        mobileNav.style.display = 'none';
      }
    }, 440);
  }

  hamburger.addEventListener('click', () => menuOpen ? closeMenu() : openMenu());

  mobileLinks.forEach(link => link.addEventListener('click', () => {
    closeMenu();
  }));

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menuOpen) closeMenu();
  });

  /* ───────────────────────────────────────────────────────────────
     3. HERO SLIDER
  ─────────────────────────────────────────────────────────────── */
  const slides      = document.querySelectorAll('.hero-slide');
  const copySlides  = document.querySelectorAll('.hero-slide-copy');
  const dots        = document.querySelectorAll('.slider-dot');
  const prevBtn     = document.querySelector('.slider-arrow.prev');
  const nextBtn     = document.querySelector('.slider-arrow.next');
  let   currentSlide = 0;
  let   sliderTimer  = null;
  const SLIDE_INTERVAL = 5500;

  function goToSlide(index) {
    // Remove active from current
    slides[currentSlide].classList.add('exit');
    slides[currentSlide].classList.remove('active');
    copySlides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    const exiting = slides[currentSlide];
    setTimeout(() => exiting.classList.remove('exit'), 1300);

    // Set new
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    copySlides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() { goToSlide(currentSlide + 1); }
  function prevSlide() { goToSlide(currentSlide - 1); }

  function startSlider() {
    sliderTimer = setInterval(nextSlide, SLIDE_INTERVAL);
  }
  function resetSlider() {
    clearInterval(sliderTimer);
    startSlider();
  }

  if (slides.length > 1) {
    // Initialize first slide
    slides[0].classList.add('active');
    copySlides[0].classList.add('active');
    dots[0].classList.add('active');

    nextBtn && nextBtn.addEventListener('click', () => { nextSlide(); resetSlider(); });
    prevBtn && prevBtn.addEventListener('click', () => { prevSlide(); resetSlider(); });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { goToSlide(i); resetSlider(); });
    });

    // Pause on hover
    const heroEl = document.getElementById('hero');
    if (heroEl) {
      heroEl.addEventListener('mouseenter', () => clearInterval(sliderTimer));
      heroEl.addEventListener('mouseleave', startSlider);
    }

    startSlider();
  }

  /* ───────────────────────────────────────────────────────────────
     4. SCROLL FADE-IN ANIMATIONS
  ─────────────────────────────────────────────────────────────── */
  const fadeEls = document.querySelectorAll('.fade-in');

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  fadeEls.forEach(el => fadeObserver.observe(el));

  /* ───────────────────────────────────────────────────────────────
     5. ACTIVE NAV HIGHLIGHT
  ─────────────────────────────────────────────────────────────── */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const isActive = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('active', isActive);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

  /* ───────────────────────────────────────────────────────────────
     6. SMOOTH SCROLL
  ─────────────────────────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ───────────────────────────────────────────────────────────────
     7. COUNTDOWN TIMERS
  ─────────────────────────────────────────────────────────────── */
  function runCountdown(targetDate, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const dEl = container.querySelector('[data-unit="d"]');
    const hEl = container.querySelector('[data-unit="h"]');
    const mEl = container.querySelector('[data-unit="m"]');
    const sEl = container.querySelector('[data-unit="s"]');
    if (!dEl) return;

    const target = new Date(targetDate).getTime();

    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) {
        dEl.textContent = '00'; hEl.textContent = '00';
        mEl.textContent = '00'; sEl.textContent = '00';
        return;
      }
      dEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
      hEl.textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
      mEl.textContent = String(Math.floor((diff % 3600000)  / 60000)).padStart(2, '0');
      sEl.textContent = String(Math.floor((diff % 60000)    / 1000)).padStart(2, '0');
    }
    tick();
    setInterval(tick, 1000);
  }

  // Update these to real event dates
  runCountdown('2026-06-15T18:00:00', 'countdown-jubilee');
  runCountdown('2026-08-20T09:00:00', 'countdown-wcc');
  runCountdown('2026-04-10T18:00:00', 'countdown-eot');
  runCountdown('2026-03-28T08:00:00', 'countdown-cbm');

  /* ───────────────────────────────────────────────────────────────
     8. UNDER CONSTRUCTION MODAL
  ─────────────────────────────────────────────────────────────── */
  const ucModal    = document.getElementById('uc-modal');
  const ucClose    = document.getElementById('uc-close');
  const ucBackdrop = document.querySelector('.uc-backdrop');

  // All CTA buttons trigger the modal (exclude nav smooth-scroll links)
  const ctaSelectors = [
    '.btn-cta-trigger',
    '.event-card-footer .btn',
    '#giving .form-submit',
    '#prayer .form-submit',
    '.media-cta .btn',
    '.nav-give-btn',
    '.mobile-nav-give',
  ];

  document.querySelectorAll(ctaSelectors.join(',')).forEach(el => {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      showUCModal();
    });
  });

  function showUCModal() {
    ucModal.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
  function hideUCModal() {
    ucModal.classList.remove('show');
    document.body.style.overflow = '';
  }

  ucClose    && ucClose.addEventListener('click', hideUCModal);
  ucBackdrop && ucBackdrop.addEventListener('click', hideUCModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') hideUCModal();
  });

  /* ───────────────────────────────────────────────────────────────
     9. PHOTO TICKER — DRAG TO SCROLL
  ─────────────────────────────────────────────────────────────── */
  const tickerOuter = document.querySelector('.ticker-track-outer');
  const tickerTrack = document.querySelector('.ticker-track');

  if (tickerOuter && tickerTrack) {
    let isDragging = false;
    let startX     = 0;
    let scrollLeft = 0;

    tickerOuter.addEventListener('mousedown', e => {
      isDragging = true;
      tickerOuter.style.cursor = 'grabbing';
      startX     = e.pageX - tickerOuter.offsetLeft;
      scrollLeft = tickerOuter.scrollLeft;
      tickerTrack.style.animationPlayState = 'paused';
    });
    tickerOuter.addEventListener('mouseup',    () => stopDrag());
    tickerOuter.addEventListener('mouseleave', () => stopDrag());
    tickerOuter.addEventListener('mousemove',  e => {
      if (!isDragging) return;
      e.preventDefault();
      const x    = e.pageX - tickerOuter.offsetLeft;
      const walk = (x - startX) * 1.5;
      tickerOuter.scrollLeft = scrollLeft - walk;
    });

    function stopDrag() {
      isDragging = false;
      tickerOuter.style.cursor = 'grab';
      tickerTrack.style.animationPlayState = 'running';
    }
  }

})();

/* ───────────────────────────────────────────────────────────────
   10. BACK TO TOP
─────────────────────────────────────────────────────────────── */
(function() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ───────────────────────────────────────────────────────────────
   11. GALLERY LIGHTBOX
─────────────────────────────────────────────────────────────── */
(function() {
  const lightbox    = document.getElementById('lightbox');
  if (!lightbox) return;
  const lbImg       = lightbox.querySelector('.lightbox-img');
  const lbCaption   = lightbox.querySelector('.lightbox-caption');
  const lbBackdrop  = lightbox.querySelector('.lightbox-backdrop');
  const lbClose     = lightbox.querySelector('.lightbox-close');
  const lbPrev      = lightbox.querySelector('.lb-prev');
  const lbNext      = lightbox.querySelector('.lb-next');

  let items = [];
  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    showSlide(currentIndex);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  function showSlide(i) {
    const item = items[i];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.label;
    lbCaption.textContent = item.label;
  }

  // Build items array from gallery
  document.querySelectorAll('.gallery-item').forEach((el, i) => {
    const img   = el.querySelector('img');
    const label = el.querySelector('.gallery-item-label');
    if (!img) return;
    items.push({ src: img.src, label: label ? label.textContent : '' });
    el.addEventListener('click', () => openLightbox(i));
  });

  lbClose   && lbClose.addEventListener('click', closeLightbox);
  lbBackdrop && lbBackdrop.addEventListener('click', closeLightbox);
  lbPrev    && lbPrev.addEventListener('click', (e) => { e.stopPropagation(); currentIndex = (currentIndex - 1 + items.length) % items.length; showSlide(currentIndex); });
  lbNext    && lbNext.addEventListener('click', (e) => { e.stopPropagation(); currentIndex = (currentIndex + 1) % items.length; showSlide(currentIndex); });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   { currentIndex = (currentIndex - 1 + items.length) % items.length; showSlide(currentIndex); }
    if (e.key === 'ArrowRight')  { currentIndex = (currentIndex + 1) % items.length; showSlide(currentIndex); }
  });
})();

/* ───────────────────────────────────────────────────────────────
   12. GALLERY FILTER
─────────────────────────────────────────────────────────────── */
(function() {
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      galleryItems.forEach(item => {
        const match = cat === 'all' || item.dataset.cat === cat;
        item.style.opacity    = match ? '1' : '0.15';
        item.style.transform  = match ? '' : 'scale(0.96)';
        item.style.pointerEvents = match ? '' : 'none';
      });
    });
  });
})();
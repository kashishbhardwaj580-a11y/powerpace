/* ============================================================
   POWERPACE — script.js
   Interactive logic: parallax, scroll reveal, carousel, cart,
   ripple effects, mobile nav
   ============================================================ */

(function () {
  'use strict';

  // ──────────────── Page Fade-In ────────────────
  window.addEventListener('load', () => {
    document.body.classList.remove('loading');
  });

  // ──────────────── Navbar Scroll Shrink ────────────────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // ──────────────── Mobile Nav ────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const mobileOverlay = document.getElementById('mobileOverlay');

  function toggleMobileNav() {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    mobileOverlay.classList.toggle('show');
  }

  hamburger.addEventListener('click', toggleMobileNav);
  mobileOverlay.addEventListener('click', toggleMobileNav);
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('open')) toggleMobileNav();
    });
  });

  // ──────────────── Smooth Scroll for Nav Links ────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ──────────────── Scroll Reveal ────────────────
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealElements.forEach(el => revealObserver.observe(el));

  // ──────────────── Mouse Parallax (Hero) ────────────────
  const heroContent = document.getElementById('heroContent');
  const heroShoe = document.getElementById('heroShoe');

  document.addEventListener('mousemove', (e) => {
    const cx = (e.clientX / window.innerWidth - 0.5) * 2;   // -1 → 1
    const cy = (e.clientY / window.innerHeight - 0.5) * 2;

    if (heroShoe) {
      heroShoe.style.transform =
        `translate(${cx * 18}px, ${cy * 14}px)`;
    }
  });

  // ──────────────── Tech Grid Parallax ────────────────
  const techGrid = document.getElementById('techGrid');
  if (techGrid) {
    document.addEventListener('mousemove', (e) => {
      const cx = (e.clientX / window.innerWidth - 0.5) * 2;
      const cy = (e.clientY / window.innerHeight - 0.5) * 2;
      techGrid.querySelectorAll('.tech-icon').forEach((icon, i) => {
        const factor = (i + 1) * 4;
        icon.style.transform =
          `translate(${cx * factor}px, ${cy * factor}px)`;
      });
    });
  }

  // ──────────────── Testimonials Carousel ────────────────
  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('carouselDots');
  let currentSlide = 0;
  let totalSlides = 0;
  let autoSlideTimer;

  function initCarousel() {
    if (!track) return;
    totalSlides = track.children.length;

    // Build dots
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('span');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }

    startAutoSlide();
  }

  function goToSlide(index) {
    currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    updateDots();
  }

  function updateDots() {
    dotsContainer.querySelectorAll('span').forEach((d, i) => {
      d.classList.toggle('active', i === currentSlide);
    });
  }

  function startAutoSlide() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(() => goToSlide(currentSlide + 1), 4500);
  }

  prevBtn && prevBtn.addEventListener('click', () => {
    goToSlide(currentSlide - 1);
    startAutoSlide();
  });
  nextBtn && nextBtn.addEventListener('click', () => {
    goToSlide(currentSlide + 1);
    startAutoSlide();
  });

  initCarousel();

  // ──────────────── Add-to-Cart Counter ────────────────
  let cartTotal = 0;
  const cartCount = document.getElementById('cartCount');

  window.addToCart = function (e) {
    e.preventDefault();
    cartTotal++;
    cartCount.textContent = cartTotal;
    // Bump animation
    cartCount.classList.remove('bump');
    void cartCount.offsetWidth;          // reflow trigger
    cartCount.classList.add('bump');

    // Also create ripple on the button
    ripple(e);
  };

  // ──────────────── Ripple Effect ────────────────
  window.ripple = function (e) {
    const btn = e.currentTarget;
    const circle = document.createElement('span');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    circle.style.width = circle.style.height = size + 'px';
    circle.style.left = (e.clientX - rect.left - size / 2) + 'px';
    circle.style.top = (e.clientY - rect.top - size / 2) + 'px';
    circle.classList.add('ripple');
    btn.appendChild(circle);
    circle.addEventListener('animationend', () => circle.remove());
  };

})();

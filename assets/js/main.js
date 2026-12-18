/* ==========================================================================
   Carter & Hayes Law Group — Main JS & GSAP ScrollTrigger Motion
   Progressive enhancement: all content remains visible if scripts fail.
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  const drawerClose = document.querySelector('[data-menu-close]');

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     2. FAQ Accordion (Accessible, keyboard friendly)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-faq-item]').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!isOpen));
      item.setAttribute('data-open', String(!isOpen));
      panel.hidden = isOpen;
    });
  });

  /* ------------------------------------------------------------------------
     3. Testimonials Stacked-Card Carousel
        Autoplay with progress line, arrows, pause, swipe, keyboard support
     ------------------------------------------------------------------------ */
  const carousel = document.querySelector('[data-carousel]');
  if (carousel) {
    const cards = Array.from(carousel.querySelectorAll('.testimonial-card'));
    const prevBtn = carousel.querySelector('[data-carousel-prev]');
    const nextBtn = carousel.querySelector('[data-carousel-next]');
    const pauseBtn = carousel.querySelector('[data-carousel-pause]');
    const progressBar = carousel.querySelector('[data-carousel-progress]');
    const stage = carousel.querySelector('.carousel-stage');

    const total = cards.length;
    const DURATION = 5500;
    let activeIndex = 0;
    let isPaused = prefersReducedMotion;
    let elapsed = 0;
    let lastTime = null;
    let rafId = null;

    function updateCards() {
      cards.forEach((card, idx) => {
        card.classList.remove('is-active', 'is-prev', 'is-next');
        card.setAttribute('aria-hidden', 'true');
        if (idx === activeIndex) {
          card.classList.add('is-active');
          card.setAttribute('aria-hidden', 'false');
        } else if (idx === (activeIndex - 1 + total) % total) {
          card.classList.add('is-prev');
        } else if (idx === (activeIndex + 1) % total) {
          card.classList.add('is-next');
        }
      });
    }

    function goTo(index) {
      activeIndex = (index + total) % total;
      elapsed = 0;
      if (progressBar) progressBar.style.width = '0%';
      updateCards();
    }

    function setPaused(paused) {
      isPaused = paused;
      if (pauseBtn) {
        pauseBtn.setAttribute('aria-pressed', String(paused));
        pauseBtn.setAttribute('aria-label', paused ? 'Play carousel' : 'Pause carousel');
        pauseBtn.textContent = paused ? '▶' : '❚❚';
      }
      if (!paused) {
        lastTime = performance.now();
      }
    }

    function tick(now) {
      if (!lastTime) lastTime = now;
      const dt = now - lastTime;
      lastTime = now;

      if (!isPaused) {
        elapsed += dt;
        const pct = Math.min(100, (elapsed / DURATION) * 100);
        if (progressBar) progressBar.style.width = pct + '%';
        if (elapsed >= DURATION) {
          goTo(activeIndex + 1);
        }
      }
      rafId = requestAnimationFrame(tick);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(activeIndex + 1));
    if (pauseBtn) pauseBtn.addEventListener('click', () => setPaused(!isPaused));

    // Keyboard navigation
    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') goTo(activeIndex - 1);
      if (e.key === 'ArrowRight') goTo(activeIndex + 1);
      if (e.key === ' ' && e.target === carousel) {
        e.preventDefault();
        setPaused(!isPaused);
      }
    });

    // Touch / Swipe support
    let touchStartX = 0;
    if (stage) {
      stage.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
          if (diff < 0) goTo(activeIndex + 1);
          else goTo(activeIndex - 1);
        }
      }, { passive: true });
    }

    updateCards();
    setPaused(isPaused);
    rafId = requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     4. Contact Form Demo Handler
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-contact-form]').forEach((form) => {
    const status = form.querySelector('.form-status');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        if (status) status.textContent = 'Please complete all required fields before submitting.';
        return;
      }
      if (status) {
        status.textContent = 'Thank you. This is a fictional demonstration form—no information was transmitted. For urgent inquiries, call (512) 555-0147.';
      }
      form.reset();
    });
  });

  /* ------------------------------------------------------------------------
     5. Dynamic Detail Page Hydration (Optional query params)
     ------------------------------------------------------------------------ */
  const params = new URLSearchParams(window.location.search);
  if (window.CH_DATA) {
    // Practice detail page
    const practiceTarget = document.querySelector('[data-practice-detail]');
    if (practiceTarget) {
      const areaKey = params.get('area') || 'dwi';
      const data = window.CH_DATA.practices[areaKey] || window.CH_DATA.practices.dwi;
      const titleEl = document.querySelector('[data-practice-title]');
      const overviewEl = document.querySelector('[data-practice-overview]');
      const imgEl = document.querySelector('[data-practice-img]');
      const pointsEl = document.querySelector('[data-practice-points]');
      if (titleEl) titleEl.textContent = data.title;
      if (overviewEl) overviewEl.textContent = data.overview;
      if (imgEl) {
        imgEl.src = data.image;
        imgEl.alt = data.title + ' — Carter & Hayes Law Group';
      }
      if (pointsEl) {
        pointsEl.innerHTML = data.keyPoints.map((pt) => `<li>${pt}</li>`).join('');
      }
      document.querySelectorAll('[data-practice-tab]').forEach((tab) => {
        tab.classList.toggle('is-active', tab.getAttribute('data-practice-tab') === data.slug);
      });
    }

    // Attorney profile page
    const attorneyTarget = document.querySelector('[data-attorney-profile]');
    if (attorneyTarget) {
      const id = params.get('id') || 'michael-carter';
      const a = window.CH_DATA.attorneys[id] || window.CH_DATA.attorneys['michael-carter'];
      const nameEl = document.querySelector('[data-attorney-name]');
      const roleEl = document.querySelector('[data-attorney-role]');
      const imgEl = document.querySelector('[data-attorney-img]');
      const expEl = document.querySelector('[data-attorney-exp]');
      const eduEl = document.querySelector('[data-attorney-edu]');
      const focusEl = document.querySelector('[data-attorney-focus]');
      const bioEl = document.querySelector('[data-attorney-bio]');
      if (nameEl) nameEl.textContent = a.name;
      if (roleEl) roleEl.textContent = a.role;
      if (imgEl) {
        imgEl.src = a.image;
        imgEl.alt = a.name + ', ' + a.role;
      }
      if (expEl) expEl.textContent = a.experience;
      if (eduEl) eduEl.textContent = a.education;
      if (focusEl) focusEl.textContent = a.focus;
      if (bioEl) bioEl.innerHTML = a.bio.map((p) => `<p>${p}</p>`).join('');
      document.querySelectorAll('[data-attorney-tab]').forEach((tab) => {
        tab.classList.toggle('is-active', tab.getAttribute('data-attorney-tab') === a.id);
      });
    }

    // Blog post page
    const blogTarget = document.querySelector('[data-blog-post]');
    if (blogTarget) {
      const slug = params.get('slug') || 'what-to-do-after-austin-dwi-arrest';
      const post = window.CH_DATA.blogPosts[slug] || window.CH_DATA.blogPosts['what-to-do-after-austin-dwi-arrest'];
      const catEl = document.querySelector('[data-post-cat]');
      const dateEl = document.querySelector('[data-post-date]');
      const titleEl = document.querySelector('[data-post-title]');
      const bodyEl = document.querySelector('[data-post-body]');
      if (catEl) catEl.textContent = post.category;
      if (dateEl) dateEl.textContent = post.date + ' • ' + post.readTime;
      if (titleEl) titleEl.textContent = post.title;
      if (bodyEl) bodyEl.innerHTML = post.body.map((p) => `<p>${p}</p>`).join('');
    }
  }

  /* ------------------------------------------------------------------------
     6. GSAP + ScrollTrigger Animations (Respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // Subtle scroll reveals (using gsap.from with clearProps so content is always visible if anything interrupts)
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      });
    });

    // Clip-path image wipe reveals
    gsap.utils.toArray('[data-wipe]').forEach((el) => {
      gsap.from(el, {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'clipPath',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true
        }
      });
    });

    // Gentle parallax on watermark / hero bg
    gsap.utils.toArray('[data-parallax]').forEach((el) => {
      const speed = parseFloat(el.getAttribute('data-parallax')) || 30;
      gsap.to(el, {
        y: speed,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    // Counters
    gsap.utils.toArray('[data-counter]').forEach((counter) => {
      const target = parseInt(counter.getAttribute('data-counter'), 10);
      const suffix = counter.getAttribute('data-suffix') || '';
      if (Number.isNaN(target)) return;
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: counter,
          start: 'top 90%',
          once: true
        },
        onUpdate: () => {
          counter.textContent = Math.floor(obj.val) + suffix;
        }
      });
    });
  }
})();

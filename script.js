/**
 * S SAI SNEHITH — Cinematic Portfolio Motion & Interaction Engine
 * Pure Vanilla JS + Optional GSAP/ScrollTrigger Progressive Enhancement
 */

(() => {
  const prefersReducedMotion = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
  const isFinePointer = typeof window.matchMedia === 'function'
    ? window.matchMedia('(pointer: fine)').matches
    : false;

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage errors in restricted browsing modes
    }
  }

  function safeInit(name, fn) {
    try {
      fn();
    } catch (err) {
      if (window.console && typeof window.console.warn === 'function') {
        window.console.warn(`[portfolio] ${name} init skipped:`, err);
      }
    }
  }

  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
      fn();
    }
  }

  onReady(() => {
    // Only opt into js-motion if IntersectionObserver is available; otherwise keep everything visible
    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
      document.documentElement.classList.add('js-motion');
    }

    safeInit('theme', initThemeEngine);
    safeInit('introCurtain', initIntroCurtain);
    safeInit('ribbonCanvases', initRibbonCanvases);
    safeInit('customCursor', initCustomCursor);
    safeInit('dynamicTyping', initDynamicTyping);
    safeInit('scrollChrome', initScrollChrome);
    safeInit('navigation', initNavigation);
    safeInit('projectFilters', initProjectFilters);
    safeInit('skillsFilter', initSkillsFilter);
    safeInit('projectTilt', initProjectTiltAndSheen);
    safeInit('magneticButtons', initMagneticButtons);
    safeInit('certificateModal', initCertificateModal);
    safeInit('copyButtons', initCopyButtons);
    safeInit('backToTop', initBackToTop);
    safeInit('motionChoreography', initMotionChoreography);
  });

  /* ------------------------------------------------------------------------
     1. Theme Engine (defaults to pure-black cinematic dark mode)
     ------------------------------------------------------------------------ */
  function initThemeEngine() {
    const toggleBtn = document.getElementById('themeToggle');
    const saved = storageGet('saisnehith_theme');
    const active = saved === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', active);
    updateThemeMeta(toggleBtn, active);

    if (!toggleBtn) return;
    toggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      storageSet('saisnehith_theme', next);
      updateThemeMeta(toggleBtn, next);
      showToast(`Switched to ${next === 'dark' ? 'Obsidian Amber' : 'Warm Alabaster'} mode`);
    });
  }

  function updateThemeMeta(btn, theme) {
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#070B12' : '#F8F6F1');
    if (btn) {
      btn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`);
    }
  }

  /* ------------------------------------------------------------------------
     2. Cinematic Showreel Intro Curtain
     ------------------------------------------------------------------------ */
  function initIntroCurtain() {
    const curtain = document.getElementById('introCurtain');
    if (!curtain) {
      revealHeroElements();
      return;
    }

    if (prefersReducedMotion) {
      curtain.classList.add('dismissed');
      curtain.style.display = 'none';
      revealHeroElements();
      return;
    }

    window.setTimeout(() => {
      curtain.classList.add('dismissed');
      revealHeroElements();
      window.setTimeout(() => {
        curtain.style.display = 'none';
      }, 900);
    }, 880);

    // Failsafe in case animation/transition timing is throttled
    window.setTimeout(() => {
      revealHeroElements();
    }, 1800);
  }

  function revealHeroElements() {
    const titleLines = document.querySelectorAll('.hero-title-inner');
    const heroMeta = document.querySelectorAll('.hero-animate');

    titleLines.forEach((el, idx) => {
      window.setTimeout(() => {
        el.classList.add('is-visible');
      }, 90 + idx * 130);
    });

    heroMeta.forEach((el, idx) => {
      window.setTimeout(() => {
        el.classList.add('is-visible');
      }, 220 + idx * 110);
    });
  }

  /* ------------------------------------------------------------------------
     3. Volumetric Solar Amber & Calm Teal Light Ribbon Canvas Engine
        (Warm energy, clarity, effortless flow & collaborative leadership)
     ------------------------------------------------------------------------ */
  function initRibbonCanvases() {
    const heroCanvas = document.getElementById('heroRibbonCanvas');
    const contactCanvas = document.getElementById('contactRibbonCanvas');

    if (heroCanvas) {
      createRibbonRenderer(heroCanvas, {
        ribbons: [
          { amp: 0.14, freq: 1.45, speed: 0.42, phase: 0.2, yOffset: 0.43, slope: -0.24, width: 132, alpha: 0.36, color: '245, 158, 11' },
          { amp: 0.12, freq: 1.85, speed: 0.52, phase: 1.7, yOffset: 0.45, slope: -0.22, width: 46, alpha: 0.46, color: '251, 191, 36' },
          { amp: 0.09, freq: 2.05, speed: 0.6, phase: 2.9, yOffset: 0.44, slope: -0.2, width: 4, alpha: 0.48, color: '254, 240, 199' },
          { amp: 0.17, freq: 1.25, speed: 0.36, phase: 3.9, yOffset: 0.52, slope: 0.18, width: 92, alpha: 0.28, color: '20, 184, 166' },
          { amp: 0.11, freq: 1.75, speed: 0.48, phase: 4.5, yOffset: 0.54, slope: 0.15, width: 6, alpha: 0.44, color: '94, 234, 212' }
        ],
        particleCount: 46
      });
    }

    if (contactCanvas) {
      createRibbonRenderer(contactCanvas, {
        ribbons: [
          { amp: 0.16, freq: 1.35, speed: 0.36, phase: 0.8, yOffset: 0.52, slope: 0.14, width: 136, alpha: 0.34, color: '245, 158, 11' },
          { amp: 0.13, freq: 1.8, speed: 0.46, phase: 2.4, yOffset: 0.48, slope: -0.14, width: 88, alpha: 0.26, color: '20, 184, 166' },
          { amp: 0.11, freq: 2.05, speed: 0.56, phase: 3.4, yOffset: 0.51, slope: -0.1, width: 5, alpha: 0.58, color: '253, 230, 138' }
        ],
        particleCount: 30
      });
    }
  }

  function createRibbonRenderer(canvas, config) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = null;
    let isVisible = true;
    let time = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const particles = Array.from({ length: config.particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00012 - Math.random() * 0.00028,
      twinkle: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.6,
      tone: Math.random() < 0.52 ? 'amber' : (Math.random() < 0.75 ? 'teal' : 'silver')
    }));

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = parent.clientWidth || window.innerWidth;
      height = parent.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawRibbon(rb, t) {
      const steps = 64;
      const points = [];
      for (let i = 0; i <= steps; i++) {
        const p = i / steps;
        const x = p * (width + 160) - 80;
        const wave1 = Math.sin(p * Math.PI * rb.freq + t * rb.speed + rb.phase) * height * rb.amp;
        const wave2 = Math.cos(p * Math.PI * (rb.freq * 0.65) - t * (rb.speed * 0.55) + rb.phase) * height * (rb.amp * 0.42);
        const slopeShift = (p - 0.5) * height * rb.slope;
        const mouseShift = Math.sin(p * Math.PI) * mouseY * 42;
        const y = height * rb.yOffset + slopeShift + wave1 + wave2 + mouseShift + mouseX * 16 * (p - 0.5);
        points.push({ x, y });
      }

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length - 1; i++) {
        const midX = (points[i].x + points[i + 1].x) * 0.5;
        const midY = (points[i].y + points[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
      }
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalCompositeOperation = 'lighter';

      // Layered soft-glow strokes replace ctx.filter blur() for consistent,
      // GPU-safe performance across Chrome (with or without hardware accel),
      // Edge, Firefox, Safari, and mobile browsers.
      const passes = rb.width > 30
        ? [
            { widthScale: 1.85, alphaScale: 0.10 },
            { widthScale: 1.32, alphaScale: 0.16 },
            { widthScale: 0.86, alphaScale: 0.28 },
            { widthScale: 0.44, alphaScale: 0.42 }
          ]
        : rb.width > 12
          ? [
              { widthScale: 1.9, alphaScale: 0.18 },
              { widthScale: 1.15, alphaScale: 0.36 },
              { widthScale: 0.55, alphaScale: 0.58 }
            ]
          : [
              { widthScale: 2.2, alphaScale: 0.26 },
              { widthScale: 1, alphaScale: 1 }
            ];

      for (const pass of passes) {
        const passAlpha = rb.alpha * pass.alphaScale;
        const passGrad = ctx.createLinearGradient(0, 0, width, height * 0.2);
        passGrad.addColorStop(0, `rgba(${rb.color}, 0)`);
        passGrad.addColorStop(0.18, `rgba(${rb.color}, ${passAlpha * 0.65})`);
        passGrad.addColorStop(0.5, `rgba(${rb.color}, ${passAlpha})`);
        passGrad.addColorStop(0.82, `rgba(${rb.color}, ${passAlpha * 0.65})`);
        passGrad.addColorStop(1, `rgba(${rb.color}, 0)`);
        ctx.strokeStyle = passGrad;
        ctx.lineWidth = rb.width * pass.widthScale;
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawParticles(t) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const pt of particles) {
        if (!prefersReducedMotion) {
          pt.x += pt.vx;
          pt.y += pt.vy;
          if (pt.y < -0.05) {
            pt.y = 1.05;
            pt.x = Math.random();
          }
          if (pt.x < -0.05) pt.x = 1.05;
          if (pt.x > 1.05) pt.x = -0.05;
        }
        const glow = 0.45 + 0.55 * Math.sin(t * 1.9 + pt.twinkle);
        const px = pt.x * width + mouseX * 14 * pt.r;
        const py = pt.y * height + mouseY * 10 * pt.r;
        ctx.fillStyle = pt.tone === 'amber'
          ? `rgba(251, 191, 36, ${pt.alpha * glow})`
          : pt.tone === 'teal'
            ? `rgba(45, 212, 191, ${pt.alpha * glow * 0.9})`
            : `rgba(235, 240, 248, ${pt.alpha * glow * 0.6})`;
        ctx.beginPath();
        ctx.arc(px, py, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function renderFrame() {
      if (width <= 0 || height <= 0) return;
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      for (const rb of config.ribbons) {
        drawRibbon(rb, time);
      }
      drawParticles(time);
    }

    function loop() {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }
      time += 0.016;
      renderFrame();
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (prefersReducedMotion) {
        time = 1.4;
        renderFrame();
        return;
      }
      if (!rafId && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    resize();
    renderFrame();

    window.addEventListener('resize', () => {
      resize();
      if (prefersReducedMotion || !rafId) renderFrame();
    }, { passive: true });

    if (isFinePointer && !prefersReducedMotion) {
      const parent = canvas.parentElement;
      if (parent) {
        parent.addEventListener('mousemove', (e) => {
          const rect = parent.getBoundingClientRect();
          targetMouseX = (e.clientX - rect.left) / rect.width - 0.5;
          targetMouseY = (e.clientY - rect.top) / rect.height - 0.5;
        }, { passive: true });
      }
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible) start();
        });
      }, { threshold: 0.01 });
      obs.observe(canvas);
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && isVisible) start();
    });

    start();
  }

  /* ------------------------------------------------------------------------
     4. Precision Custom Cursor (fine pointers only)
     ------------------------------------------------------------------------ */
  function initCustomCursor() {
    if (!isFinePointer || prefersReducedMotion) return;
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let started = false;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      if (!started) {
        started = true;
        document.body.classList.add('cursor-active');
      }
    }, { passive: true });

    const interactiveSelector = 'a, button, .production-media, .skill-card, .platform-card, .contact-card';
    document.addEventListener('mouseover', (e) => {
      if (e.target && typeof e.target.closest === 'function' && e.target.closest(interactiveSelector)) {
        document.body.classList.add('cursor-hover');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target && typeof e.target.closest === 'function' && e.target.closest(interactiveSelector)) {
        document.body.classList.remove('cursor-hover');
      }
    });

    function tick() {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      window.requestAnimationFrame(tick);
    }
    tick();
  }

  /* ------------------------------------------------------------------------
     5. Dynamic Typing Effect (preserves original roles)
     ------------------------------------------------------------------------ */
  function initDynamicTyping() {
    const target = document.getElementById('typingTarget');
    if (!target) return;

    const roles = [
      'Java Developer',
      'Full Stack Enthusiast',
      'Problem Solver',
      'Tech Innovator'
    ];

    if (prefersReducedMotion) {
      target.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    function type() {
      const current = roles[roleIndex];
      if (isDeleting) {
        charIndex -= 1;
        target.textContent = current.substring(0, charIndex);
      } else {
        charIndex += 1;
        target.textContent = current.substring(0, charIndex);
      }

      if (!isDeleting && charIndex === current.length) {
        window.setTimeout(() => {
          isDeleting = true;
          type();
        }, 1850);
        return;
      }

      if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        window.setTimeout(type, 340);
        return;
      }

      window.setTimeout(type, isDeleting ? 44 : 88);
    }

    window.setTimeout(type, 2100);
  }

  /* ------------------------------------------------------------------------
     6. Scroll Progress Hairline & Sticky Header State
     ------------------------------------------------------------------------ */
  function initScrollChrome() {
    const bar = document.getElementById('scrollProgress');
    const header = document.getElementById('siteHeader');

    function update() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - document.documentElement.clientHeight);
      if (bar) bar.style.width = `${(scrollTop / maxScroll) * 100}%`;
      if (header) header.classList.toggle('scrolled', scrollTop > 40);
    }

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------------
     7. Navigation Drawer & Active Scrollspy
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileDrawer');
    const drawerLinks = drawer ? drawer.querySelectorAll('a') : [];
    const navLinks = document.querySelectorAll('.nav-links a[data-nav]');
    const sections = Array.from(navLinks)
      .map((link) => document.getElementById(link.getAttribute('data-nav')))
      .filter(Boolean);

    function setDrawer(open) {
      if (!drawer || !mobileBtn) return;
      drawer.classList.toggle('open', open);
      mobileBtn.classList.toggle('open', open);
      mobileBtn.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('drawer-open', open);
    }

    if (mobileBtn && drawer) {
      mobileBtn.addEventListener('click', () => {
        setDrawer(!drawer.classList.contains('open'));
      });

      drawerLinks.forEach((link) => {
        link.addEventListener('click', () => setDrawer(false));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('open')) {
          setDrawer(false);
        }
      });
    }

    function updateScrollspy() {
      const probe = window.scrollY + window.innerHeight * 0.34;
      let activeId = '';
      for (const sec of sections) {
        if (probe >= sec.offsetTop) {
          activeId = sec.id;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-nav') === activeId);
      });
    }

    window.addEventListener('scroll', updateScrollspy, { passive: true });
    updateScrollspy();
  }

  /* ------------------------------------------------------------------------
     8. Project Filter Tabs
     ------------------------------------------------------------------------ */
  function initProjectFilters() {
    const buttons = document.querySelectorAll('[data-project-filter]');
    const cards = document.querySelectorAll('.production-card[data-project-type]');
    const vibeDivider = document.getElementById('vibe-projects');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-project-filter');
        cards.forEach((card) => {
          const type = card.getAttribute('data-project-type');
          const show = filter === 'all' || filter === type;
          card.classList.toggle('is-hidden', !show);
          if (show) {
            card.style.transitionDelay = '0ms';
            card.classList.add('is-visible');
          }
        });

        if (vibeDivider) {
          vibeDivider.classList.toggle('is-hidden', filter === 'key');
        }

        if (window.ScrollTrigger) {
          window.ScrollTrigger.refresh();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Technical Skills Filter Tabs (preserves existing behavior + groups)
     ------------------------------------------------------------------------ */
  function initSkillsFilter() {
    const tabBtns = document.querySelectorAll('.tab-btn[data-filter]');
    const groups = document.querySelectorAll('.skill-group');
    const cards = document.querySelectorAll('.skill-card[data-category]');
    if (!tabBtns.length) return;

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        tabBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        cards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          const show = filter === 'all' || cat === filter;
          card.classList.toggle('is-hidden', !show);
          if (show) {
            card.style.transitionDelay = '0ms';
            card.classList.add('is-visible');
          }
        });

        groups.forEach((group) => {
          const visibleInGroup = group.querySelectorAll('.skill-card:not(.is-hidden)').length;
          group.classList.toggle('is-hidden', visibleInGroup === 0);
        });

        if (window.ScrollTrigger) {
          window.ScrollTrigger.refresh();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Project Stage 3D Tilt & Specular Crimson Sheen
     ------------------------------------------------------------------------ */
  function initProjectTiltAndSheen() {
    if (!isFinePointer || prefersReducedMotion) return;
    const stages = document.querySelectorAll('.tilt-stage');

    stages.forEach((stage) => {
      stage.addEventListener('mousemove', (e) => {
        const rect = stage.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = x / rect.width;
        const py = y / rect.height;

        const rotX = (py - 0.5) * -9;
        const rotY = (px - 0.5) * 9;

        stage.style.setProperty('--mx', `${px * 100}%`);
        stage.style.setProperty('--my', `${py * 100}%`);
        stage.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.015, 1.015, 1.015)`;
      });

      stage.addEventListener('mouseleave', () => {
        stage.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. Subtle Magnetic Button Pull
     ------------------------------------------------------------------------ */
  function initMagneticButtons() {
    if (!isFinePointer || prefersReducedMotion) return;
    const btns = document.querySelectorAll('.magnetic-btn');

    btns.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     12. Certificate PDF Lightbox Modal Preview (preserves all PDF previews)
     ------------------------------------------------------------------------ */
  function initCertificateModal() {
    const modal = document.getElementById('certModal');
    const iframe = document.getElementById('modalIframe');
    const loader = document.getElementById('modalLoader');
    const titleEl = document.getElementById('modalTitle');
    const openNew = document.getElementById('modalDownload');
    const closeBtn = document.getElementById('modalCloseBtn');
    const triggers = document.querySelectorAll('.preview-cert-btn');

    if (!modal || !iframe) return;
    let lastFocused = null;

    iframe.addEventListener('load', () => {
      if (loader && iframe.getAttribute('src')) {
        loader.classList.add('hidden');
      }
    });

    function openModal(pdf, title) {
      if (!pdf) return;
      const safePdfUrl = encodeURI(pdf);
      lastFocused = document.activeElement;
      if (titleEl) titleEl.textContent = title || 'Certificate Preview';
      if (loader) loader.classList.remove('hidden');
      iframe.src = safePdfUrl;
      if (openNew) openNew.href = safePdfUrl;
      modal.classList.add('open');
      document.body.classList.add('modal-open');
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.classList.remove('open');
      iframe.src = '';
      if (loader) loader.classList.remove('hidden');
      document.body.classList.remove('modal-open');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    triggers.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(btn.getAttribute('data-pdf'), btn.getAttribute('data-title'));
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     13. Clipboard Copy + Toast Notifications
     ------------------------------------------------------------------------ */
  function initCopyButtons() {
    const buttons = document.querySelectorAll('[data-copy]');
    buttons.forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        const text = btn.getAttribute('data-copy');
        const label = btn.getAttribute('data-label') || 'value';
        let copied = false;

        if (navigator.clipboard && window.isSecureContext) {
          try {
            await navigator.clipboard.writeText(text);
            copied = true;
          } catch (_) {
            copied = fallbackCopy(text);
          }
        } else {
          copied = fallbackCopy(text);
        }

        if (copied) {
          showToast(`Copied ${label} to clipboard`);
        } else {
          showToast(`Please copy manually: ${text}`);
        }
      });
    });
  }

  function fallbackCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  let toastTimer = null;

  function showToast(message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    if (toastTimer) {
      window.clearTimeout(toastTimer);
      toastTimer = null;
    }
    container.innerHTML = '';

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.textContent = message;
    container.appendChild(toast);

    window.setTimeout(() => toast.classList.add('show'), 16);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('show');
      window.setTimeout(() => {
        if (toast.parentNode === container) container.removeChild(toast);
      }, 420);
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     14. Back to Top Buttons
     ------------------------------------------------------------------------ */
  function initBackToTop() {
    const floatBtn = document.getElementById('backToTop');
    const footerBtn = document.getElementById('footerTopBtn');
    const contactSec = document.getElementById('contact');

    if (floatBtn) {
      const updateBackToTop = () => {
        const pastTop = window.scrollY > 480;
        let inContact = false;
        if (contactSec) {
          const rect = contactSec.getBoundingClientRect();
          inContact = rect.top < window.innerHeight * 0.85;
        }
        floatBtn.classList.toggle('visible', pastTop && !inContact);
        floatBtn.classList.toggle('near-footer', inContact);
      };
      window.addEventListener('scroll', updateBackToTop, { passive: true });
      updateBackToTop();
      floatBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    if (footerBtn) {
      footerBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     15. Scroll Choreography (GSAP + ScrollTrigger with Native IO Fallback)
     ------------------------------------------------------------------------ */
  function initMotionChoreography() {
    initAnimatedCounters();

    if (prefersReducedMotion) {
      return;
    }

    const revealTargets = document.querySelectorAll(
      '.reveal-heading, .reveal-fade, .reveal-card, .reveal-stat, .reveal-skill, .reveal-timeline'
    );

    function revealElement(el) {
      if (el.classList.contains('is-visible')) return;
      const parent = el.parentElement;
      const siblings = parent
        ? Array.from(parent.children).filter((c) => c.classList.contains(el.classList[0]))
        : [];
      const idx = Math.max(0, siblings.indexOf(el));
      el.style.transitionDelay = `${Math.min(idx * 75, 420)}ms`;
      el.classList.add('is-visible');
    }

    function revealInOrAboveViewport() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      revealTargets.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 1.02) {
          revealElement(el);
        }
      });
    }

    // Always attach IntersectionObserver so reveals succeed even without CDN
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.01, rootMargin: '0px 0px -10px 0px' });

      revealTargets.forEach((el) => revealObserver.observe(el));

      // Catch elements already in/above viewport (e.g., anchor jump, zoom, short screens)
      revealInOrAboveViewport();
      window.addEventListener('scroll', revealInOrAboveViewport, { passive: true });
      window.addEventListener('load', () => {
        revealInOrAboveViewport();
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      });
    } else {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    }

    // Native timeline rail fill + subtle portrait parallax (upgraded cleanly by GSAP if loaded)
    const railFill = document.querySelector('.timeline-rail-fill');
    const portraitImg = document.querySelector('.about-portrait-img');
    const timeline = document.querySelector('.cinema-timeline');

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);

      // Smooth crimson timeline rail drawing on scroll
      if (railFill && timeline) {
        window.gsap.fromTo(railFill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timeline,
              start: 'top 72%',
              end: 'bottom 58%',
              scrub: 0.45
            }
          }
        );
      }

      // Subtle scrubbed parallax on About Me portrait photograph
      if (portraitImg) {
        window.gsap.fromTo(portraitImg,
          { yPercent: -5, scale: 1.04 },
          {
            yPercent: 5,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#aboutPortraitStage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6
            }
          }
        );
      }

      // Subtle scrubbed parallax depth on hero centerpiece while keeping text razor-crisp
      const heroCenter = document.querySelector('.hero-centerpiece');
      if (heroCenter) {
        window.gsap.to(heroCenter, {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.45
          }
        });
      }
    } else {
      // Lightweight native scroll-scrub fallback for timeline rail & portrait parallax
      let ticking = false;
      function updateScrollEffects() {
        const vh = window.innerHeight;
        if (railFill && timeline) {
          const rect = timeline.getBoundingClientRect();
          const progress = Math.min(1, Math.max(0, (vh * 0.7 - rect.top) / Math.max(1, rect.height * 0.85)));
          railFill.style.transform = `scaleY(${progress})`;
        }
        if (portraitImg) {
          const stage = document.getElementById('aboutPortraitStage');
          if (stage) {
            const rect = stage.getBoundingClientRect();
            const ratio = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
            const shift = (ratio - 0.5) * 10;
            portraitImg.style.transform = `translateY(${shift}%)`;
          }
        }
      }

      window.addEventListener('scroll', () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            updateScrollEffects();
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
      updateScrollEffects();
    }
  }

  /* ------------------------------------------------------------------------
     16. Verified Animated Number Counters
     ------------------------------------------------------------------------ */
  function initAnimatedCounters() {
    const counters = document.querySelectorAll('.stat-counter[data-target]');
    if (!counters.length || prefersReducedMotion || !('IntersectionObserver' in window)) return;

    function animateCounter(el) {
      const target = parseFloat(el.getAttribute('data-target'));
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      if (Number.isNaN(target)) return;

      const duration = 1400;
      const start = performance.now();

      function frame(now) {
        const elapsed = Math.min(1, (now - start) / duration);
        // Smooth easeOutExpo
        const eased = elapsed === 1 ? 1 : 1 - Math.pow(2, -10 * elapsed);
        const value = target * eased;
        el.textContent = value.toFixed(decimals);
        if (elapsed < 1) {
          window.requestAnimationFrame(frame);
        } else {
          el.textContent = target.toFixed(decimals);
        }
      }

      el.textContent = (0).toFixed(decimals);
      window.requestAnimationFrame(frame);
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });

    counters.forEach((c) => observer.observe(c));
  }
})();

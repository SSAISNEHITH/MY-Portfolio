/**
 * S SAI SNEHITH - Modern Portfolio Interactive Logic (2026 Web Standards)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Toggle Engine (Dark / Light)
  initThemeEngine();

  // 2. Dynamic Typing Text Effect
  initDynamicTyping();

  // 3. Scroll Progress Indicator & Header Scroll Effect
  initScrollEffects();

  // 4. Navigation & Active Scrollspy
  initNavigation();

  // 5. Technical Skills Filtering
  initSkillsFilter();

  // 6. Certificate Lightbox Modal Preview
  initCertificateModal();

  // 7. Clipboard Copy Helper with Toast Notification
  initCopyButtons();

  // 8. Interactive 3D Profile Card Tilt Effect
  initProfileTilt();

  // 9. Back to Top Button
  initBackToTop();

  // 10. Circular Scroll Experience (Right Docked Portrait + Left Circular Dial)
  initCircularScrollExperience();
});

/* --------------------------------------------------------------------------
   1. Theme Toggle Engine
   -------------------------------------------------------------------------- */
function initThemeEngine() {
  const themeToggleBtn = document.getElementById('themeToggle');
  if (!themeToggleBtn) return;

  // Retrieve saved preference or system preference
  const savedTheme = localStorage.getItem('saisnehith_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  const currentTheme = savedTheme || (prefersDark ? 'dark' : 'dark'); // Default to modern dark
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(themeToggleBtn, currentTheme);

  themeToggleBtn.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('saisnehith_theme', newTheme);
    updateThemeIcon(themeToggleBtn, newTheme);
    showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode 🌓`);
  });
}

function updateThemeIcon(button, theme) {
  button.innerHTML = theme === 'dark' ? '☀️' : '🌙';
  button.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`);
}

/* --------------------------------------------------------------------------
   2. Dynamic Typing Effect for Hero Subtitle
   -------------------------------------------------------------------------- */
function initDynamicTyping() {
  const typingTarget = document.getElementById('typingTarget');
  if (!typingTarget) return;

  const roles = [
    'Java Developer',
    'Full Stack Enthusiast',
    'Problem Solver',
    'Tech Innovator'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 90;
  const deleteSpeed = 45;
  const delayBetweenRoles = 1800;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingTarget.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingTarget.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      setTimeout(() => { isDeleting = true; type(); }, delayBetweenRoles);
      return;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(type, 300);
      return;
    }

    const currentSpeed = isDeleting ? deleteSpeed : typeSpeed;
    setTimeout(type, currentSpeed);
  }

  type();
}

/* --------------------------------------------------------------------------
   3. Scroll Progress & Header Glass Effect
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const scrollProgress = document.getElementById('scrollProgress');
  const header = document.querySelector('header');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progressPercent = (scrollTop / scrollHeight) * 100;

    if (scrollProgress) {
      scrollProgress.style.width = `${progressPercent}%`;
    }

    if (header) {
      if (scrollTop > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   4. Navigation & Active Scrollspy
   -------------------------------------------------------------------------- */
function initNavigation() {
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const navLinksList = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  // Mobile drawer toggle
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('mobile-active');
      mobileBtn.classList.toggle('open', isOpen);
      mobileBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close when clicking outside or clicking any nav link
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !mobileBtn.contains(e.target) && navLinks.classList.contains('mobile-active')) {
        navLinks.classList.remove('mobile-active');
        mobileBtn.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      }
    });

    navLinksList.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-active');
        mobileBtn.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active scrollspy
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset + 120;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinksList.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   5. Technical Skills Filtering
   -------------------------------------------------------------------------- */
function initSkillsFilter() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Certificate Lightbox Modal Preview
   -------------------------------------------------------------------------- */
function initCertificateModal() {
  const modal = document.getElementById('certModal');
  const modalIframe = document.getElementById('modalIframe');
  const modalTitle = document.getElementById('modalTitle');
  const modalDownload = document.getElementById('modalDownload');
  const closeBtn = document.getElementById('modalCloseBtn');
  const previewBtns = document.querySelectorAll('.preview-cert-btn');

  if (!modal || !modalIframe) return;

  previewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const pdfUrl = btn.getAttribute('data-pdf');
      const title = btn.getAttribute('data-title');

      modalTitle.textContent = title || 'Certificate Preview';
      modalIframe.src = pdfUrl;
      if (modalDownload) {
        modalDownload.href = pdfUrl;
      }

      modal.classList.add('open');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
  });

  const closeModal = () => {
    modal.classList.remove('open');
    modalIframe.src = '';
    document.body.style.overflow = '';
  };

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   7. Copy to Clipboard with Toast Notification
   -------------------------------------------------------------------------- */
function initCopyButtons() {
  const copyButtons = document.querySelectorAll('[data-copy]');

  copyButtons.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute('data-copy');
      const label = btn.getAttribute('data-label') || 'Copied';

      let copiedSuccessfully = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(textToCopy);
          copiedSuccessfully = true;
        } catch (err) {
          copiedSuccessfully = fallbackCopy(textToCopy);
        }
      } else {
        copiedSuccessfully = fallbackCopy(textToCopy);
      }

      showToast(`✓ Copied ${label} to clipboard!`);
    });
  });
}

function fallbackCopy(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  let success = false;
  try {
    success = document.execCommand('copy');
  } catch (err) {
    console.warn('Fallback copy error:', err);
  }
  document.body.removeChild(textarea);
  return success;
}

function showToast(message) {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${message}</span>`;
  toastContainer.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      if (toastContainer.contains(toast)) {
        toastContainer.removeChild(toast);
      }
    }, 400);
  }, 2600);
}

/* --------------------------------------------------------------------------
   8. Profile Card 3D Tilt Effect
   -------------------------------------------------------------------------- */
function initProfileTilt() {
  const frame = document.querySelector('.profile-frame');
  if (!frame) return;

  frame.addEventListener('mousemove', (e) => {
    const rect = frame.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;

    frame.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  frame.addEventListener('mouseleave', () => {
    frame.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
}

/* --------------------------------------------------------------------------
   9. Back to Top Button
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTop');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* --------------------------------------------------------------------------
   10. Circular Scroll Experience (Left Arc Dial + Right Docked Portrait)
   -------------------------------------------------------------------------- */
function initCircularScrollExperience() {
  const rail = document.getElementById('circularRail');
  const dial = document.getElementById('circularDial');
  const dock = document.getElementById('dockProfile');
  const ringFill = document.getElementById('dockRingFill');
  const dockIndex = document.getElementById('dockIndex');
  const dockLabel = document.getElementById('dockLabel');
  const heroProfile = document.getElementById('heroProfile');
  const heroSection = document.getElementById('home');

  const sectionDefs = [
    { id: 'home', label: 'Home', icon: '⌂' },
    { id: 'about', label: 'About', icon: '◉' },
    { id: 'skills', label: 'Skills', icon: '⚙' },
    { id: 'education', label: 'Education', icon: '✦' },
    { id: 'certificates', label: 'Certificates', icon: '◈' },
    { id: 'projects', label: 'Projects', icon: '⌘' },
    { id: 'vibe-projects', label: 'Vibe Coded', icon: '⚡' },
    { id: 'platforms', label: 'Platforms', icon: '◎' },
    { id: 'contact', label: 'Contact', icon: '✉' }
  ];

  const sections = sectionDefs
    .map(def => ({ ...def, el: document.getElementById(def.id) }))
    .filter(item => item.el);

  if (!sections.length || !dial || !rail || !dock) return;

  // Build circular dial nodes positioned around a true circle
  const stepAngle = 26; // degrees between each item along the circular arc
  const nodes = sections.map((sec, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dial-item';
    btn.setAttribute('data-section', sec.id);
    btn.setAttribute('aria-label', `Jump to ${sec.label}`);
    btn.innerHTML = `<span class="dial-dot" aria-hidden="true">${sec.icon}</span><span class="dial-text">${sec.label}</span>`;
    btn.addEventListener('click', () => {
      sec.el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    dial.appendChild(btn);
    return { btn, idx };
  });

  // Right docked portrait clicks back to top
  dock.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // SVG progress circle setup
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  if (ringFill) {
    ringFill.style.strokeDasharray = `${circumference}`;
    ringFill.style.strokeDashoffset = `${circumference}`;
  }

  let activeIdx = 0;

  function positionDial(targetIdx) {
    const radiusPx = 96; // matches .circular-rail-arc radius (192px / 2)
    nodes.forEach(({ btn, idx }) => {
      const delta = idx - targetIdx;
      const angleDeg = delta * stepAngle;
      const angleRad = (angleDeg * Math.PI) / 180;
      const x = Math.cos(angleRad) * radiusPx;
      const y = Math.sin(angleRad) * radiusPx;
      const absDelta = Math.abs(delta);
      const scale = Math.max(0.72, 1 - absDelta * 0.12);
      const opacity = absDelta > 2 ? 0 : Math.max(0.32, 1 - absDelta * 0.3);

      btn.style.transform = `translate3d(${x - 19}px, ${y}px, 0) scale(${scale})`;
      btn.style.opacity = `${opacity}`;
      btn.style.pointerEvents = absDelta > 2 ? 'none' : 'auto';
      btn.classList.toggle('active', idx === targetIdx);
    });
  }

  function updateScrollState() {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - document.documentElement.clientHeight);
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

    // Update circular progress ring on docked portrait
    if (ringFill) {
      ringFill.style.strokeDashoffset = `${circumference * (1 - progress)}`;
    }

    // Subtle right-ward glide on hero profile as user scrolls out of hero
    const heroHeight = heroSection ? heroSection.offsetHeight : window.innerHeight;
    const heroRatio = Math.min(1, Math.max(0, scrollY / (heroHeight * 0.8)));
    if (heroProfile && window.innerWidth >= 1180) {
      const shiftX = heroRatio * 140;
      const scale = 1 - heroRatio * 0.35;
      const opacity = Math.max(0, 1 - heroRatio * 1.15);
      heroProfile.style.transform = `translate3d(${shiftX}px, ${heroRatio * -24}px, 0) scale(${scale})`;
      heroProfile.style.opacity = `${opacity}`;
    } else if (heroProfile) {
      heroProfile.style.transform = '';
      heroProfile.style.opacity = '';
    }

    // Dock the circular rail & rightmost profile once past hero
    const isDocked = scrollY > heroHeight * 0.48;
    rail.classList.toggle('visible', isDocked);
    dock.classList.toggle('visible', isDocked);
    document.body.classList.toggle('scroll-docked', isDocked);

    // Determine active section
    const probeY = scrollY + window.innerHeight * 0.38;
    let newIdx = 0;
    sections.forEach((sec, idx) => {
      if (probeY >= sec.el.offsetTop) {
        newIdx = idx;
      }
    });

    if (newIdx !== activeIdx) {
      activeIdx = newIdx;
      positionDial(activeIdx);
      const sec = sections[activeIdx];
      if (dockIndex) {
        dockIndex.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(sections.length).padStart(2, '0')}`;
      }
      if (dockLabel) {
        dockLabel.classList.remove('swap');
        void dockLabel.offsetWidth; // trigger re-animation
        dockLabel.textContent = sec.label;
        dockLabel.classList.add('swap');
      }
    }
  }

  // Initial circular positioning + scroll reveal observer
  positionDial(0);
  updateScrollState();

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateScrollState();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    updateScrollState();
  }, { passive: true });

  // Graceful circular entrance reveal for sections below the hero
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const contentSections = document.querySelectorAll('main .section');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -20px 0px' });

    contentSections.forEach(sec => {
      sec.classList.add('arc-reveal');
      observer.observe(sec);
    });
  }
}
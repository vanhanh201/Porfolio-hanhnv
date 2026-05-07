/**
 * main.js
 * Portfolio — Interactive Behaviours
 * TouchFlow Design System · Spring animations 250–350ms
 */

/* ============================================================
   PRELOADER
   ============================================================ */
(function() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  document.body.style.overflow = 'hidden';

  const barFill = preloader.querySelector('.preloader__bar-fill');
  const percentEl = document.getElementById('preloaderPercent');
  
  let currentPercent = 0;
  let targetPercent = 0;
  let isDone = false;

  // Smoother continuous animation
  function updateProgress() {
    if (isDone && currentPercent >= 99) {
      currentPercent = 100;
      if (percentEl) percentEl.textContent = '100%';
      if (barFill) barFill.style.width = '100%';
      
      setTimeout(finishLoading, 500);
      return;
    }

    if (currentPercent < targetPercent) {
      // Easing: move faster when far, slower when close
      const diff = targetPercent - currentPercent;
      currentPercent += Math.max(0.1, diff * 0.05);
      
      if (currentPercent > 100) currentPercent = 100;
      
      const displayPercent = Math.floor(currentPercent);
      if (percentEl) percentEl.textContent = displayPercent + '%';
      if (barFill) barFill.style.width = displayPercent + '%';
    }

    if (currentPercent < 100) {
      requestAnimationFrame(updateProgress);
    }
  }

  function simulateLoading() {
    // Realistic non-linear progress
    const steps = [
      { t: 0,    p: 15 },
      { t: 400,  p: 35 },
      { t: 1000, p: 60 },
      { t: 1800, p: 85 },
      { t: 2500, p: 92 },
      { t: 4000, p: 98 },
    ];

    steps.forEach(step => {
      setTimeout(() => { if (!isDone) targetPercent = step.p; }, step.t);
    });
  }

  function finishLoading() {
    if (preloader.classList.contains('is-hidden')) return;
    
    preloader.classList.add('is-hidden');
    document.body.style.overflow = '';
    
    // Premium reveal animation using GSAP if available
    if (window.gsap) {
      gsap.from('.hero__title-massive', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        delay: 0.2
      });
    }
    
    setTimeout(() => preloader.remove(), 1000);
  }

  // Start the show
  requestAnimationFrame(updateProgress);
  simulateLoading();

  window.addEventListener('load', () => {
    isDone = true;
    targetPercent = 100;
  });

  // Fallback if load event takes too long
  setTimeout(() => {
    isDone = true;
    targetPercent = 100;
  }, 6000);
})();

/* ============================================================
   NAVBAR SCROLL STATE (Throttled)
   ============================================================ */
const navbar = document.getElementById('navbar');
let lastScrollY = window.scrollY;
let ticking = false;

function updateNavbarOnScroll() {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateNavbarOnScroll);
    ticking = true;
  }
}, { passive: true });

/* ============================================================
   ACTIVE NAV LINK — high performance IntersectionObserver
   ============================================================ */
const navLinks = document.querySelectorAll('.navbar__link[data-section]');

const activeSectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    }
  });
}, { 
  rootMargin: '-30% 0px -70% 0px', // Trigger when section is in the top third
  threshold: 0 
});

document.querySelectorAll('section[id]').forEach(section => {
  activeSectionObserver.observe(section);
});

/* ============================================================
   MOBILE HAMBURGER MENU
   ============================================================ */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger?.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

/* Close mobile menu on link click */
mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

/* ============================================================
   SCROLL REVEAL — IntersectionObserver
   ============================================================ */
const revealEls = document.querySelectorAll('.reveal, .reveal-stagger, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach(el => revealObserver.observe(el));

/* ============================================================
   SKILL BAR ANIMATION — fill on scroll into view
   ============================================================ */
const skillBars = document.querySelectorAll('.skill-bar__fill[data-pct]');

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        fill.style.width = fill.dataset.pct + '%';
        skillObserver.unobserve(fill);
      }
    });
  },
  { threshold: 0.5 }
);

skillBars.forEach(bar => skillObserver.observe(bar));

/* ============================================================
   ANIMATED STAT COUNTERS
   ============================================================ */
function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10);
  const duration = 1400;          // ms
  const step     = target / (duration / 16);
  let current    = 0;

  const tick = () => {
    current += step;
    if (current < target) {
      el.textContent = Math.floor(current) + (el.dataset.suffix || '');
      requestAnimationFrame(tick);
    } else {
      el.textContent = target + (el.dataset.suffix || '');
      el.style.animation = 'counterPulse 0.4s ease';
    }
  };

  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.7 }
);

document.querySelectorAll('.stat-card__number[data-target]').forEach(el => {
  counterObserver.observe(el);
});



/* ============================================================
   SMOOTH SCROLL — offset for fixed nav
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = navbar?.offsetHeight ?? 72;
    window.scrollTo({
      top: target.offsetTop - navH - 8,
      behavior: 'smooth',
    });
  });
});

/* ============================================================
   CONTACT FORM — simple client-side validation
   ============================================================ */
const contactForm = document.getElementById('contactForm');

contactForm?.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;

  contactForm.querySelectorAll('[required]').forEach(field => {
    const helper = field.nextElementSibling;
    if (!field.value.trim()) {
      field.classList.add('is-error');
      if (helper?.classList.contains('input-helper')) {
        helper.classList.add('is-error');
        helper.textContent = 'This field is required.';
      }
      valid = false;
    } else {
      field.classList.remove('is-error');
      if (helper?.classList.contains('input-helper')) {
        helper.classList.remove('is-error');
        helper.textContent = '';
      }
    }
  });

  if (valid) {
    const btn = contactForm.querySelector('[type="submit"]');
    btn.textContent = '✓ Sent!';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Send message';
      btn.disabled = false;
      contactForm.reset();
    }, 3000);
  }
});

/* ============================================================
   TOOLTIP — long press / hover (300ms)
   ============================================================ */
let tooltipTimer;

document.querySelectorAll('[data-tooltip]').forEach(el => {
  const tip = document.createElement('div');
  tip.className = 'tooltip';
  tip.textContent = el.dataset.tooltip;
  document.body.appendChild(tip);

  function showTip() {
    const rect = el.getBoundingClientRect();
    tip.style.left  = rect.left + rect.width / 2 + 'px';
    tip.style.top   = rect.top - 8 + window.scrollY + 'px';
    tip.classList.add('is-visible');
  }

  function hideTip() {
    clearTimeout(tooltipTimer);
    tip.classList.remove('is-visible');
  }

  el.addEventListener('mouseenter', () => {
    tooltipTimer = setTimeout(showTip, 300);
  });
  el.addEventListener('mouseleave', hideTip);
  el.addEventListener('touchstart',  () => { tooltipTimer = setTimeout(showTip, 500); }, { passive: true });
  el.addEventListener('touchend',    hideTip);
});

/* ============================================================
   STICKY NAV AVATAR — Snappy & Professional Transition
   ============================================================ */
const heroPhoto = document.getElementById('userPhoto');
const navAvatar = document.getElementById('navAvatar');
const navAvatarImg = document.getElementById('navAvatarImg');
const heroWrapper = document.querySelector('.hero__photo-wrapper');

// Sync images
if (heroPhoto && navAvatarImg) {
  const syncImage = () => {
    if (heroPhoto.src && heroPhoto.src !== window.location.href) {
      navAvatarImg.src = heroPhoto.src;
      navAvatarImg.classList.remove('hidden');
      navAvatar.querySelector('.navbar__avatar-placeholder')?.classList.add('hidden');
    }
  };
  syncImage();
  const observer = new MutationObserver(syncImage);
  observer.observe(heroPhoto, { attributes: true });
}

const navPhone = document.getElementById('navPhone');

// Optimized Scroll Logic
const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const isPastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    
    if (isPastHero) {
      navAvatar?.classList.add('visible');
      navPhone?.classList.add('is-hidden');
      gsap.fromTo(navAvatar, 
        { scale: 0.5, y: 20, opacity: 0 }, 
        { scale: 1, y: 0, opacity: 1, duration: 0.4, ease: "back.out(1.7)", overwrite: true }
      );
    } else {
      navPhone?.classList.remove('is-hidden');
      gsap.to(navAvatar, { scale: 0.8, y: 10, opacity: 0, duration: 0.3, ease: "power2.in", onComplete: () => {
        navAvatar?.classList.remove('visible');
      }, overwrite: true });
    }
  });
}, { 
  threshold: 0,
  rootMargin: '-80px 0px 0px 0px' 
});

if (heroWrapper) {
  heroObserver.observe(heroWrapper); 
}

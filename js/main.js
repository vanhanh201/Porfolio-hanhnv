/**
 * main.js
 * Portfolio — Interactive Behaviours
 * TouchFlow Design System · Spring animations 250–350ms
 */

/* ============================================================
   PRELOADER
   ============================================================ */
(function () {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);

  const preloader = document.getElementById("preloader");
  if (!preloader) return;

  document.body.style.overflow = "hidden";

  let currentPercent = 0;
  let targetPercent = 0;
  let isDone = false;

  function updateProgress() {
    if (isDone && currentPercent >= 99) {
      currentPercent = 100;
      setTimeout(finishLoading, 800); // Give time for the animation to be seen
      return;
    }

    if (currentPercent < targetPercent) {
      const diff = targetPercent - currentPercent;
      currentPercent += Math.max(0.5, diff * 0.2); // Faster leap
    }

    if (currentPercent < 100) {
      requestAnimationFrame(updateProgress);
    }
  }

  function simulateLoading() {
    // Faster simulation for better UX
    const steps = [
      { t: 0, p: 20 },
      { t: 200, p: 45 },
      { t: 600, p: 75 },
      { t: 1000, p: 90 },
      { t: 1500, p: 98 },
    ];

    steps.forEach((step) => {
      setTimeout(() => {
        if (!isDone) targetPercent = step.p;
      }, step.t);
    });
  }

  function finishLoading() {
    if (preloader.classList.contains("is-hidden")) return;

    preloader.classList.add("is-hidden");
    document.body.style.overflow = "";

    // Premium reveal animation using GSAP
    if (window.gsap) {
      const tl = gsap.timeline({ delay: 0.1 }); // Reduced delay

      // 1. Reveal Title words one by one
      tl.from("#heroTitle .word, #heroTitle .hero__amp", {
        y: 60,
        opacity: 0,
        rotationX: -45,
        stagger: 0.08,
        duration: 1,
        ease: "power4.out",
      });

      // 2. Reveal Hero Content
      tl.from(
        ".hero__right .reveal-right, .hero__right .reveal-stagger",
        {
          x: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.7",
      );

      // 4. Reveal Marquee
      tl.from(
        ".hero__marquee-wrapper",
        {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        },
        "-=0.4",
      );
    }

    setTimeout(() => preloader.remove(), 800); // Faster cleanup
  }

  // Start the show
  requestAnimationFrame(updateProgress);
  simulateLoading();

  window.addEventListener("load", () => {
    isDone = true;
    targetPercent = 100;
    currentPercent = 99; // Force jump to near end
  });

  // Fallback if load event takes too long
  setTimeout(() => {
    isDone = true;
    targetPercent = 100;
  }, 2500); // Reduced fallback
})();

/* ============================================================
   NAVBAR SCROLL STATE (Throttled)
   ============================================================ */
const navbar = document.getElementById("navbar");
let lastScrollY = window.scrollY;
let ticking = false;

function updateNavbarOnScroll() {
  if (window.scrollY > 20) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
  ticking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      requestAnimationFrame(updateNavbarOnScroll);
      ticking = true;
    }
  },
  { passive: true },
);

/* ============================================================
   ACTIVE NAV LINK — high performance IntersectionObserver
   ============================================================ */
const navLinks = document.querySelectorAll(".navbar__link[data-section]");

const activeSectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.dataset.section === id);
        });
      }
    });
  },
  {
    rootMargin: "-30% 0px -70% 0px", // Trigger when section is in the top third
    threshold: 0,
  },
);

document.querySelectorAll("section[id]").forEach((section) => {
  activeSectionObserver.observe(section);
});

/* ============================================================
   MOBILE HAMBURGER MENU
   ============================================================ */
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger?.addEventListener("click", () => {
  const isOpen = hamburger.classList.toggle("open");
  mobileMenu.classList.toggle("open", isOpen);
  hamburger.setAttribute("aria-expanded", isOpen);
});

/* Close mobile menu on link click */
mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    mobileMenu.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

/* ============================================================
   SCROLL REVEAL — IntersectionObserver
   ============================================================ */
const revealEls = document.querySelectorAll(
  ".reveal, .reveal-stagger, .reveal-left, .reveal-right",
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      } else {
        entry.target.classList.remove("is-visible");
      }
    });
  },
  { threshold: 0.12 },
);

revealEls.forEach((el) => revealObserver.observe(el));

/* ============================================================
   SKILL BAR ANIMATION — fill on scroll into view
   ============================================================ */
const skillBars = document.querySelectorAll(".skill-bar__fill[data-pct]");

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        fill.style.width = fill.dataset.pct + "%";
        skillObserver.unobserve(fill);
      }
    });
  },
  { threshold: 0.5 },
);

skillBars.forEach((bar) => skillObserver.observe(bar));

/* ============================================================
   ANIMATED STAT COUNTERS
   ============================================================ */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1400; // ms
  const step = target / (duration / 16);
  let current = 0;

  const tick = () => {
    current += step;
    if (current < target) {
      el.textContent = Math.floor(current) + (el.dataset.suffix || "");
      requestAnimationFrame(tick);
    } else {
      el.textContent = target + (el.dataset.suffix || "");
      el.style.animation = "counterPulse 0.4s ease";
    }
  };

  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.7 },
);

document.querySelectorAll(".stat-card__number[data-target]").forEach((el) => {
  counterObserver.observe(el);
});

/* ============================================================
   UI ENHANCEMENTS: Reveal Animations & Back to Top
   ============================================================ */
(function () {
  const backToTop = document.getElementById("backToTop");
  const scrollIndicator = document.querySelector(".scroll-indicator");
  const sections = document.querySelectorAll("section");

  // 1. Back to Top & Scroll Indicator Toggle
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      backToTop.classList.add("is-visible");
    } else {
      backToTop.classList.remove("is-visible");
    }

    if (window.scrollY > 100) {
      if (scrollIndicator) scrollIndicator.style.opacity = "0";
    } else {
      if (scrollIndicator) scrollIndicator.style.opacity = "0.7";
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 2. Section Reveal Animation using Intersection Observer
  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px",
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        // Optional: stop observing once revealed
        // revealObserver.unobserve(entry.target);
      }
    });
  }, revealOptions);

  // Observe sections and any elements with the reveal-section class
  document.querySelectorAll('section, .reveal-section').forEach((el) => {
    el.classList.add("reveal-section");
    revealObserver.observe(el);
  });
})();

/* ============================================================
   CONTACT FORM — simple client-side validation
   ============================================================ */
const contactForm = document.getElementById("contactForm");

contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  contactForm.querySelectorAll("[required]").forEach((field) => {
    const helper = field.nextElementSibling;
    if (!field.value.trim()) {
      field.classList.add("is-error");
      if (helper?.classList.contains("input-helper")) {
        helper.classList.add("is-error");
        helper.textContent = "This field is required.";
      }
      valid = false;
    } else {
      field.classList.remove("is-error");
      if (helper?.classList.contains("input-helper")) {
        helper.classList.remove("is-error");
        helper.textContent = "";
      }
    }
  });

  if (valid) {
    const btn = contactForm.querySelector('[type="submit"]');
    btn.textContent = "✓ Sent!";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = "Send message";
      btn.disabled = false;
      contactForm.reset();
    }, 3000);
  }
});

/* ============================================================
   TOOLTIP — long press / hover (300ms)
   ============================================================ */
let tooltipTimer;

document.querySelectorAll("[data-tooltip]").forEach((el) => {
  const tip = document.createElement("div");
  tip.className = "tooltip";
  tip.textContent = el.dataset.tooltip;
  document.body.appendChild(tip);

  function showTip() {
    const rect = el.getBoundingClientRect();
    tip.style.left = rect.left + rect.width / 2 + "px";
    tip.style.top = rect.top - 8 + window.scrollY + "px";
    tip.classList.add("is-visible");
  }

  function hideTip() {
    clearTimeout(tooltipTimer);
    tip.classList.remove("is-visible");
  }

  el.addEventListener("mouseenter", () => {
    tooltipTimer = setTimeout(showTip, 300);
  });
  el.addEventListener("mouseleave", hideTip);
  el.addEventListener(
    "touchstart",
    () => {
      tooltipTimer = setTimeout(showTip, 500);
    },
    { passive: true },
  );
  el.addEventListener("touchend", hideTip);
});

/* ============================================================
   STICKY NAV AVATAR — Snappy & Professional Transition
   ============================================================ */
const heroPhoto = document.getElementById("userPhoto");
const navAvatar = document.getElementById("navAvatar");
const navAvatarImg = document.getElementById("navAvatarImg");
const heroWrapper = document.querySelector(".hero__photo-wrapper");

// Sync images
if (heroPhoto && navAvatarImg) {
  const syncImage = () => {
    if (heroPhoto.src && heroPhoto.src !== window.location.href) {
      navAvatarImg.src = heroPhoto.src;
      navAvatarImg.classList.remove("hidden");
      navAvatar
        .querySelector(".navbar__avatar-placeholder")
        ?.classList.add("hidden");
    }
  };
  syncImage();
  const observer = new MutationObserver(syncImage);
  observer.observe(heroPhoto, { attributes: true });
}

const navPhone = document.getElementById("navPhone");

// Optimized Scroll Logic
const heroObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const isPastHero =
        !entry.isIntersecting && entry.boundingClientRect.top < 0;

      if (isPastHero) {
        navAvatar?.classList.add("visible");
        navPhone?.classList.add("is-hidden");
        gsap.fromTo(
          navAvatar,
          { scale: 0.5, y: 20, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: "back.out(1.7)",
            overwrite: true,
          },
        );
      } else {
        navPhone?.classList.remove("is-hidden");
        gsap.to(navAvatar, {
          scale: 0.8,
          y: 10,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => {
            navAvatar?.classList.remove("visible");
          },
          overwrite: true,
        });
      }
    });
  },
  {
    threshold: 0,
    rootMargin: "-80px 0px 0px 0px",
  },
);

if (heroWrapper) {
  heroObserver.observe(heroWrapper);
}

/* ============================================================
   CUSTOM CURSOR LOGIC
   ============================================================ */
(function () {
  const cursor = document.getElementById("cursor");
  const follower = document.getElementById("cursorFollower");
  const interactiveElements = document.querySelectorAll(
    "a, button, .btn, .chip, .card",
  );

  if (!cursor || !follower || window.innerWidth <= 1024) return;

  // Show custom cursor and hide default
  document.body.classList.add("custom-cursor-active");

  let mouseX = 0,
    mouseY = 0;
  let followerX = 0,
    followerY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursor.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
  });

  // Smooth follower movement
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;

    follower.style.transform = `translate3d(${followerX - 20}px, ${followerY - 20}px, 0)`;
    requestAnimationFrame(animateFollower);
  }
  requestAnimationFrame(animateFollower);

  // Hover states
  interactiveElements.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.classList.add("active");
      follower.classList.add("active");
    });
    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("active");
      follower.classList.remove("active");
    });
  });
})();

/* ============================================================
   REFINED SMOOTH SCROLL
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const href = anchor.getAttribute("href");
    if (href === "#") return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    const navH = navbar?.offsetHeight ?? 72;
    const targetPos =
      target.getBoundingClientRect().top + window.pageYOffset - navH;

    window.scrollTo({
      top: targetPos,
      behavior: "smooth",
    });
  });
});

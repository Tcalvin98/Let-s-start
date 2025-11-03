'use strict';

(function () {
  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReducedMotion = reduceMotionQuery.matches;

  // Loading screen fade-out
  window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    if (!loadingScreen) return;

    const delay = prefersReducedMotion ? 200 : 1500;
    window.setTimeout(() => {
      loadingScreen.classList.add('fade-out');

      window.setTimeout(() => {
        loadingScreen.style.display = 'none';
      }, 500);
    }, delay);
  });

  // Navigation menu handling
  const menuToggle = document.getElementById('menuToggle');
  const sideMenu = document.getElementById('sideMenu');
  const closeMenuButton = document.getElementById('closeMenu');

  const setMenuState = (isOpen) => {
    if (!sideMenu || !menuToggle) return;

    sideMenu.classList.toggle('open', isOpen);
    sideMenu.setAttribute('aria-hidden', String(!isOpen));
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';

    if (isOpen) {
      const firstLink = sideMenu.querySelector('a[href]');
      firstLink?.focus();
    } else {
      menuToggle.focus();
    }
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = sideMenu?.classList.contains('open');
    setMenuState(!isOpen);
  });

  closeMenuButton?.addEventListener('click', () => setMenuState(false));

  sideMenu?.addEventListener('click', (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.tagName === 'A') {
      setMenuState(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && sideMenu?.classList.contains('open')) {
      setMenuState(false);
    }
  });

  // Back to top button
  const backToTopBtn = document.getElementById('backToTop');

  if (backToTopBtn) {
    const toggleBackToTop = () => {
      const shouldShow = window.scrollY > 300;
      backToTopBtn.classList.toggle('show', shouldShow);
    };

    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  // Animated counters
  const statSections = document.querySelectorAll('.hero-stats, .impact-stats');
  const statNumbers = document.querySelectorAll('.stat-number');

  const animateCounter = (counter) => {
    const target = Number(counter.dataset.count || '0');
    const startTime = performance.now();
    const duration = 1500;

    const updateFrame = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const currentValue = Math.floor(progress * target);
      counter.textContent = currentValue.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(updateFrame);
      } else {
        counter.textContent = target.toLocaleString();
      }
    };

    counter.dataset.animated = 'true';
    counter.textContent = '0';
    requestAnimationFrame(updateFrame);
  };

  if (statSections.length && statNumbers.length && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll('.stat-number')
              .forEach((counter) => {
                if (!counter.dataset.animated) {
                  animateCounter(counter);
                }
              });
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    statSections.forEach((section) => observer.observe(section));
  } else {
    statNumbers.forEach((counter) => {
      const target = Number(counter.dataset.count || '0');
      counter.textContent = target.toLocaleString();
    });
  }

  // Product filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  if (filterButtons.length && productCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const filterValue = button.dataset.filter || 'all';

        filterButtons.forEach((btn) => btn.classList.toggle('active', btn === button));

        productCards.forEach((card) => {
          const matches = filterValue === 'all' || card.dataset.category === filterValue;
          card.toggleAttribute('hidden', !matches);
        });
      });
    });
  }

  // Testimonial slider
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const prevButton = document.querySelector('.control-prev');
  const nextButton = document.querySelector('.control-next');
  const dotsContainer = document.querySelector('.testimonial-dots');

  let currentSlide = 0;
  let autoAdvanceId;

  const setActiveSlide = (index) => {
    testimonialCards.forEach((card, cardIndex) => {
      const isActive = cardIndex === index;
      card.classList.toggle('active', isActive);
      card.toggleAttribute('hidden', !isActive);
    });

    const dots = dotsContainer?.querySelectorAll('.dot');
    dots?.forEach((dot, dotIndex) => {
      dot.classList.toggle('active', dotIndex === index);
      dot.setAttribute('aria-selected', String(dotIndex === index));
    });
  };

  const goToSlide = (index) => {
    if (!testimonialCards.length) return;

    currentSlide = (index + testimonialCards.length) % testimonialCards.length;
    setActiveSlide(currentSlide);
  };

  const goToNextSlide = () => goToSlide(currentSlide + 1);
  const goToPrevSlide = () => goToSlide(currentSlide - 1);

  const stopAutoAdvance = () => {
    if (autoAdvanceId) {
      window.clearInterval(autoAdvanceId);
      autoAdvanceId = undefined;
    }
  };

  const startAutoAdvance = () => {
    if (prefersReducedMotion || testimonialCards.length <= 1) return;
    stopAutoAdvance();
    autoAdvanceId = window.setInterval(goToNextSlide, 5000);
  };

  if (testimonialCards.length) {
    dotsContainer?.replaceChildren();

    testimonialCards.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = 'dot';
      dot.type = 'button';
      dot.setAttribute('aria-label', `Go to testimonial ${index + 1}`);
      dot.addEventListener('click', () => {
        goToSlide(index);
        startAutoAdvance();
      });
      dotsContainer?.append(dot);
    });

    prevButton?.addEventListener('click', () => {
      goToPrevSlide();
      startAutoAdvance();
    });

    nextButton?.addEventListener('click', () => {
      goToNextSlide();
      startAutoAdvance();
    });

    setActiveSlide(0);
    startAutoAdvance();
  }

  // Contact form handling
  const contactForm = document.getElementById('contactForm');

  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement)) return;

    if (!form.reportValidity()) {
      return;
    }

    alert('Thank you for your message! We will get back to you soon.');
    form.reset();
  });

  // Set current year in footer
  const yearEl = document.querySelector('.year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();

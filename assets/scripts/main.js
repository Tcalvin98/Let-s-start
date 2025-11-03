const onDocumentReady = (callback) => {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", callback, { once: true });
  } else {
    callback();
  }
};

window.addEventListener("load", () => {
  const loadingScreen = document.getElementById("loadingScreen");
  if (!loadingScreen) return;

  window.setTimeout(() => {
    loadingScreen.classList.add("fade-out");
    window.setTimeout(() => {
      loadingScreen.style.display = "none";
    }, 500);
  }, 600);
});

onDocumentReady(() => {
  const body = document.body;
  const menuToggle = document.getElementById("menuToggle");
  const sideMenu = document.getElementById("sideMenu");
  const closeMenuButton = document.getElementById("closeMenu");

  if (menuToggle && sideMenu) {
    const getFocusableElements = () =>
      sideMenu.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex="0"]'
      );

    const setMenuState = (isOpen) => {
      sideMenu.classList.toggle("open", isOpen);
      sideMenu.setAttribute("aria-hidden", String(!isOpen));
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.classList.toggle("active", isOpen);
      body.style.overflow = isOpen ? "hidden" : "";

      if (isOpen) {
        const focusable = getFocusableElements();
        if (focusable.length > 0) {
          focusable[0].focus();
        }
      } else {
        menuToggle.focus();
      }
    };

    menuToggle.addEventListener("click", () => {
      const willOpen = !sideMenu.classList.contains("open");
      setMenuState(willOpen);
    });
    closeMenuButton?.addEventListener("click", () => setMenuState(false));

    sideMenu.addEventListener("click", (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.closest("a")) {
        setMenuState(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && sideMenu.classList.contains("open")) {
        setMenuState(false);
      }
    });
  }

  const backToTopBtn = document.getElementById("backToTop");
  if (backToTopBtn) {
    const toggleVisibility = () => {
      const shouldShow = window.scrollY > 300;
      backToTopBtn.classList.toggle("show", shouldShow);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    backToTopBtn.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const statNumbers = document.querySelectorAll(
    ".stat-number[data-count]"
  );
  if (statNumbers.length) {
    const animateCounter = (element) => {
      const target = Number(element.getAttribute("data-count")) || 0;
      const duration = 2000;
      const startTime = performance.now();

      const update = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.floor(progress * target);
        element.textContent = value.toLocaleString();

        if (progress < 1) {
          window.requestAnimationFrame(update);
        } else {
          element.textContent = target.toLocaleString();
        }
      };

      window.requestAnimationFrame(update);
    };

    const countersObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );

    statNumbers.forEach((stat) => {
      stat.textContent = "0";
      countersObserver.observe(stat);
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  if (filterButtons.length && productCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filterValue = button.getAttribute("data-filter") ?? "all";

        filterButtons.forEach((btn) =>
          btn.classList.toggle("active", btn === button)
        );

        productCards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const matches = filterValue === "all" || category === filterValue;
          card.toggleAttribute("hidden", !matches);
        });
      });
    });
  }

  const testimonialSlider = document.querySelector(".testimonial-slider");
  const testimonialCards = testimonialSlider?.querySelectorAll(
    ".testimonial-card"
  );
  const prevButton = document.querySelector(".control-prev");
  const nextButton = document.querySelector(".control-next");
  const dotsContainer = document.querySelector(".testimonial-dots");

  if (
    testimonialSlider &&
    testimonialCards &&
    testimonialCards.length > 0 &&
    dotsContainer
  ) {
    let currentSlide = 0;
    let autoAdvanceTimer;
    const cards = Array.from(testimonialCards);
    const dots = [];

    const setActiveSlide = (index) => {
      cards.forEach((card, cardIndex) => {
        card.classList.toggle("active", cardIndex === index);
      });

      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === index);
        dot.setAttribute("aria-pressed", dotIndex === index ? "true" : "false");
      });
    };

    const goToSlide = (index) => {
      const normalizedIndex = (index + cards.length) % cards.length;
      currentSlide = normalizedIndex;
      setActiveSlide(normalizedIndex);
      restartAutoAdvance();
    };

    const nextSlide = () => goToSlide(currentSlide + 1);
    const prevSlide = () => goToSlide(currentSlide - 1);

    const createDot = (index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot";
      dot.setAttribute("aria-label", `Go to testimonial ${index + 1}`);
      dot.addEventListener("click", () => goToSlide(index));
      dotsContainer.appendChild(dot);
      dots.push(dot);
    };

    dotsContainer.innerHTML = "";
    cards.forEach((_, index) => createDot(index));

    const stopAutoAdvance = () => {
      if (autoAdvanceTimer) {
        window.clearInterval(autoAdvanceTimer);
        autoAdvanceTimer = undefined;
      }
    };

    const startAutoAdvance = () => {
      stopAutoAdvance();
      autoAdvanceTimer = window.setInterval(nextSlide, 5000);
    };

    const restartAutoAdvance = () => {
      stopAutoAdvance();
      startAutoAdvance();
    };

    prevButton?.addEventListener("click", prevSlide);
    nextButton?.addEventListener("click", nextSlide);

    testimonialSlider.addEventListener("mouseenter", stopAutoAdvance);
    testimonialSlider.addEventListener("mouseleave", startAutoAdvance);

    goToSlide(0);
    startAutoAdvance();
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm instanceof HTMLFormElement) {
    const feedbackEl = contactForm.querySelector("[data-form-feedback]");

    const setFeedback = (message, state) => {
      if (!(feedbackEl instanceof HTMLElement)) return;
      feedbackEl.textContent = message;
      feedbackEl.classList.remove("error", "success");
      if (state) {
        feedbackEl.classList.add(state);
      }
    };

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(contactForm);
      const fields = ["name", "email", "subject", "message"];

      const missingFields = fields.filter((field) => {
        const input = contactForm.querySelector(`[name="${field}"]`);
        const value = (formData.get(field) || "").toString().trim();
        const isMissing = value.length === 0;

        if (isMissing) {
          input?.setAttribute("aria-invalid", "true");
        } else {
          input?.removeAttribute("aria-invalid");
        }

        return isMissing;
      });

      if (missingFields.length) {
        setFeedback("Please fill in all required fields.", "error");
        return;
      }

      setFeedback(
        "Thank you for your message! We will get back to you soon.",
        "success"
      );
      contactForm.reset();
    });
  }

  const yearEl = document.querySelector(".year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});

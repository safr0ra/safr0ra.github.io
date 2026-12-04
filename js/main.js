/**
 * Arina Safronova — Portfolio interactions
 * Navigation, smooth scrolling, project filters, form helper, reveals
 */

(function () {
  "use strict";

  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".site-nav");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelectorAll(".site-nav a[href^='#']");
  const sections = document.querySelectorAll("main section[id]");
  const filterButtons = document.querySelectorAll("#projects .filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const footerYear = document.getElementById("footer-year");

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("nav-open");
  }

  function openNav() {
    if (!nav || !navToggle) return;
    nav.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close menu");
    document.body.classList.add("nav-open");
  }

  /* --------------------------------------------------------------------------
     Header scroll state
     -------------------------------------------------------------------------- */

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  /* --------------------------------------------------------------------------
     Mobile navigation
     -------------------------------------------------------------------------- */

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeNav();
      } else {
        openNav();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) closeNav();
    });
  }

  /* --------------------------------------------------------------------------
     Smooth scrolling + active section
     -------------------------------------------------------------------------- */

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();
      closeNav();

      target.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });

      if (history.pushState) {
        history.pushState(null, "", hash);
      } else {
        window.location.hash = hash;
      }
    });
  });

  function updateActiveNav() {
    const offset = (header ? header.offsetHeight : 0) + 48;
    let currentId = "";

    sections.forEach(function (section) {
      const top = section.offsetTop - offset;
      if (window.scrollY >= top) {
        currentId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      const href = link.getAttribute("href");
      link.classList.toggle("is-active", href === "#" + currentId);
    });
  }

  /* --------------------------------------------------------------------------
     Project category filters
     -------------------------------------------------------------------------- */

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-filter") || "all";

      filterButtons.forEach(function (btn) {
        const isActive = btn === button;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      projectCards.forEach(function (card) {
        const category = card.getAttribute("data-category");
        const show = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  filterButtons.forEach(function (button, index) {
    button.setAttribute("aria-pressed", String(index === 0));
  });

  /* --------------------------------------------------------------------------
     Contact form (mailto fallback — no backend)
     -------------------------------------------------------------------------- */

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameInput = contactForm.querySelector("#contact-name");
      const emailInput = contactForm.querySelector("#contact-email");
      const messageInput = contactForm.querySelector("#contact-message");

      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const message = messageInput ? messageInput.value.trim() : "";

      if (!name || !email || !message) {
        if (formStatus) {
          formStatus.textContent = "Please complete all fields before sending.";
          formStatus.className = "form-status is-error";
        }
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        if (formStatus) {
          formStatus.textContent = "Please enter a valid email address.";
          formStatus.className = "form-status is-error";
        }
        return;
      }

      // Recipient email is a placeholder until a real address is provided.
      const recipient = "email-placeholder@example.com";
      const subject = encodeURIComponent("Portfolio inquiry from " + name);
      const body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\n\n" + message
      );

      if (formStatus) {
        formStatus.textContent =
          "Opening your email client… Replace the recipient placeholder with your address when ready.";
        formStatus.className = "form-status is-success";
      }

      window.location.href = "mailto:" + recipient + "?subject=" + subject + "&body=" + body;
    });
  }

  /* --------------------------------------------------------------------------
     Scroll reveal
     -------------------------------------------------------------------------- */

  function setupReveals() {
    const targets = document.querySelectorAll(
      ".section-header, .about-grid, .profile-panels, .skills-primary, .skills-secondary, #projects .filter-bar, .project-featured, .projects-grid, #gallery .section-header, .gallery-empty, .gallery-grid, .timeline, .contact-grid, .cv-panel"
    );

    targets.forEach(function (el) {
      el.classList.add("reveal");
    });

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     Init
     -------------------------------------------------------------------------- */

  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  setupReveals();
  updateHeaderState();
  updateActiveNav();

  window.addEventListener(
    "scroll",
    function () {
      updateHeaderState();
      updateActiveNav();
    },
    { passive: true }
  );
})();

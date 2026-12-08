/**
 * Arina Safronova — Portfolio interactions
 * Navigation, smooth scrolling, project filters, contact email, reveals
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
  const footerYear = document.getElementById("footer-year");
  const emailBtn = document.getElementById("contact-email-btn");
  const emailCard = document.getElementById("contact-email-card");
  const emailText = document.getElementById("contact-email-text");
  const PORTRAIT_PATH = "assets/images/portrait.jpg";

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  let lastFocusedBeforeNav = null;

  function getNavFocusable() {
    if (!nav) return [];
    const items = Array.prototype.slice.call(
      nav.querySelectorAll('a[href]:not([tabindex="-1"]), button:not([disabled])')
    ).filter(function (el) {
      if (el.hasAttribute("hidden") || el.getAttribute("aria-disabled") === "true") {
        return false;
      }
      if (el.classList.contains("is-hidden")) return false;
      const style = window.getComputedStyle(el);
      return style.display !== "none" && style.visibility !== "hidden";
    });

    if (navToggle) {
      items.unshift(navToggle);
    }
    return items;
  }

  function closeNav(options) {
    if (!nav || !navToggle) return;
    const wasOpen = nav.classList.contains("is-open");
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("nav-open");
    if (wasOpen && options && options.restoreFocus && lastFocusedBeforeNav) {
      lastFocusedBeforeNav.focus();
    }
  }

  function openNav() {
    if (!nav || !navToggle) return;
    lastFocusedBeforeNav = document.activeElement;
    nav.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close menu");
    document.body.classList.add("nav-open");

    const focusable = getNavFocusable();
    const firstLink = focusable.find(function (el) {
      return el !== navToggle;
    });
    if (firstLink) {
      window.requestAnimationFrame(function () {
        firstLink.focus();
      });
    }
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
        closeNav({ restoreFocus: true });
      } else {
        openNav();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (!nav.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        closeNav({ restoreFocus: true });
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getNavFocusable();
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === navToggle)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    });

    document.addEventListener("pointerdown", function (event) {
      if (!nav.classList.contains("is-open")) return;
      const target = event.target;
      if (nav.contains(target) || navToggle.contains(target)) return;
      closeNav({ restoreFocus: true });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) closeNav();
    });
  }

  /* --------------------------------------------------------------------------
     Smooth scrolling + active section
     -------------------------------------------------------------------------- */

  function scrollToHash(hash, updateHistory) {
    if (!hash || hash === "#") return false;
    const target = document.querySelector(hash);
    if (!target) return false;

    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });

    if (updateHistory) {
      if (history.pushState) {
        history.pushState(null, "", hash);
      } else {
        window.location.hash = hash;
      }
    }

    return true;
  }

  document.addEventListener("click", function (event) {
    const link = event.target.closest("a[href^='#']");
    if (!link || link.hasAttribute("download")) return;
    if (link.getAttribute("aria-disabled") === "true") return;

    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    if (!document.querySelector(hash)) return;

    event.preventDefault();
    closeNav({ restoreFocus: false });
    scrollToHash(hash, true);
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
      const isActive = href === "#" + currentId;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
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
     CV download (hidden until PDF is available)
     -------------------------------------------------------------------------- */

  function setupCvDownloads() {
    const config = window.SITE_CONFIG || {};
    const defaultPath = "assets/documents/Arina_Safronova_CV.pdf";
    const cvPath =
      typeof config.CV_PDF_PATH === "string" && config.CV_PDF_PATH.trim()
        ? config.CV_PDF_PATH.trim()
        : defaultPath;
    const cvFileName = cvPath.split("/").pop() || "Arina_Safronova_CV.pdf";
    const links = Array.prototype.slice.call(
      document.querySelectorAll(".js-cv-download")
    );
    const unavailable = document.getElementById("cv-unavailable");

    function setAvailable(isAvailable) {
      links.forEach(function (link) {
        link.href = cvPath;
        link.setAttribute("download", cvFileName);
        link.setAttribute("type", "application/pdf");

        if (isAvailable) {
          link.hidden = false;
          link.classList.remove("is-hidden");
          link.removeAttribute("aria-disabled");
          link.removeAttribute("tabindex");
        } else {
          link.hidden = true;
          link.classList.add("is-hidden");
          link.setAttribute("aria-disabled", "true");
          link.setAttribute("tabindex", "-1");
        }

        const navItem = link.closest(".nav-list > li");
        if (navItem) {
          navItem.hidden = !isAvailable;
        }
      });

      if (unavailable) {
        unavailable.hidden = isAvailable;
      }

      document.body.classList.toggle("has-cv", isAvailable);
    }

    // Start hidden to avoid broken links before the availability probe finishes.
    setAvailable(false);

    if (!links.length) return;

    function probe(method) {
      return fetch(cvPath, { method: method, cache: "no-store" }).then(function (response) {
        if (response && response.ok) {
          return true;
        }
        // Some static hosts reject HEAD; fall back to a lightweight GET.
        if (method === "HEAD" && response && (response.status === 405 || response.status === 501)) {
          return probe("GET");
        }
        return false;
      });
    }

    probe("HEAD")
      .then(function (isAvailable) {
        setAvailable(Boolean(isAvailable));
      })
      .catch(function () {
        setAvailable(false);
      });
  }

  /* --------------------------------------------------------------------------
     Featured project screenshot (Digital China)
     -------------------------------------------------------------------------- */

  function probeAsset(path) {
    function probe(method) {
      return fetch(path, { method: method, cache: "no-store" }).then(function (response) {
        if (response && response.ok) return true;
        if (method === "HEAD" && response && response.status === 405) {
          return probe("GET");
        }
        return false;
      });
    }

    return probe("HEAD").catch(function () {
      return false;
    });
  }

  function setupDigitalChinaScreenshot() {
    const image = document.getElementById("digital-china-image");
    const placeholder = document.getElementById("digital-china-placeholder");
    if (!image) return;

    const imagePath =
      image.getAttribute("data-src") || "assets/images/projects/digital-china.jpg";

    function clearLoadingStyles() {
      image.style.opacity = "";
      image.style.position = "";
      image.style.inset = "";
    }

    function showImage() {
      if (!image.naturalWidth) return;
      clearLoadingStyles();
      image.hidden = false;
      image.classList.remove("is-hidden");
      if (placeholder) {
        placeholder.hidden = true;
        placeholder.classList.add("is-hidden");
      }
    }

    function showPlaceholder() {
      clearLoadingStyles();
      image.hidden = true;
      image.classList.add("is-hidden");
      image.removeAttribute("src");
      if (placeholder) {
        placeholder.hidden = false;
        placeholder.classList.remove("is-hidden");
      }
    }

    showPlaceholder();
    image.addEventListener("load", showImage);
    image.addEventListener("error", showPlaceholder);

    probeAsset(imagePath).then(function (isAvailable) {
      if (!isAvailable) {
        showPlaceholder();
        return;
      }
      // Keep the image in layout (not display:none) so the browser can load it,
      // but leave it invisible until the load handler reveals it.
      image.hidden = false;
      image.classList.remove("is-hidden");
      image.loading = image.id === "digital-china-image" ? "eager" : "lazy";
      image.decoding = "async";
      image.style.opacity = "0";
      image.style.position = "absolute";
      image.style.inset = "0";
      image.src = imagePath;
    });
  }

  function setupProjectCoverImage(imageId, placeholderId, fallbackPath) {
    const image = document.getElementById(imageId);
    const placeholder = document.getElementById(placeholderId);
    if (!image) return;

    const imagePath = image.getAttribute("data-src") || fallbackPath;

    function clearLoadingStyles() {
      image.style.opacity = "";
      image.style.position = "";
      image.style.inset = "";
    }

    function showImage() {
      if (!image.naturalWidth) return;
      clearLoadingStyles();
      image.hidden = false;
      image.classList.remove("is-hidden");
      if (placeholder) {
        placeholder.hidden = true;
        placeholder.classList.add("is-hidden");
      }
    }

    function showPlaceholder() {
      clearLoadingStyles();
      image.hidden = true;
      image.classList.add("is-hidden");
      image.removeAttribute("src");
      if (placeholder) {
        placeholder.hidden = false;
        placeholder.classList.remove("is-hidden");
      }
    }

    showPlaceholder();
    image.addEventListener("load", showImage);
    image.addEventListener("error", showPlaceholder);

    probeAsset(imagePath).then(function (isAvailable) {
      if (!isAvailable) {
        showPlaceholder();
        return;
      }
      // Eager load after a successful probe: lazy + opacity:0 can stall decode in Chromium.
      // Keep the element in layout (invisible) until decode succeeds; never show a broken <img>.
      image.hidden = false;
      image.classList.remove("is-hidden");
      image.loading = "eager";
      image.decoding = "async";
      image.style.opacity = "0";
      image.style.position = "absolute";
      image.style.inset = "0";
      image.addEventListener(
        "error",
        function onLateError() {
          image.removeEventListener("error", onLateError);
          showPlaceholder();
        },
        { once: true }
      );
      image.src = imagePath;
      if (image.complete && image.naturalWidth) {
        showImage();
      }
    });
  }

  function setupRelationalDatabasesScreenshot() {
    setupProjectCoverImage(
      "relational-databases-image",
      "relational-databases-placeholder",
      "assets/images/projects/relational-databases.jpg"
    );
  }

  function setupCsharpProjectsScreenshot() {
    setupProjectCoverImage(
      "csharp-projects-image",
      "csharp-projects-placeholder",
      "assets/images/projects/csharp-projects.jpg"
    );
  }

  function setupCareerTrackerScreenshot() {
    setupProjectCoverImage(
      "career-tracker-image",
      "career-tracker-placeholder",
      "assets/images/projects/career-tracker.jpg"
    );
  }

  function setupPersonalPortfolioScreenshot() {
    setupProjectCoverImage(
      "personal-portfolio-image",
      "personal-portfolio-placeholder",
      "assets/images/projects/personal-portfolio.jpg"
    );
  }

  function setupPersonalPortfolioGallery() {
    const cover = {
      src: "assets/images/projects/personal-portfolio.jpg",
      alt: "Cover image for the academic Personal Portfolio Website project",
    };
    const meta = {
      title: "Personal Portfolio Website",
      category: "Project screenshot",
      description: "Academic Personal Portfolio Website screenshots",
    };

    setupOptionalProjectGallery(
      "personal-portfolio-gallery",
      "personal-portfolio-gallery-grid",
      [
        {
          src: "assets/images/projects/personal-portfolio-01.jpg",
          alt: "Additional Personal Portfolio Website screenshot 1",
        },
        {
          src: "assets/images/projects/personal-portfolio-02.jpg",
          alt: "Additional Personal Portfolio Website screenshot 2",
        },
      ],
      meta
    ).then(function (galleryImages) {
      bindCoverLightbox("personal-portfolio-image", cover, galleryImages, meta);
    });
  }

  function setupRelationalDatabasesGallery() {
    const cover = {
      src: "assets/images/projects/relational-databases.jpg",
      alt: "Cover image for Relational Database Design & SQL",
    };
    const meta = {
      title: "Relational Database Design & SQL",
      category: "Project screenshot",
      description: "Relational database project screenshots",
    };

    setupOptionalProjectGallery(
      "relational-databases-gallery",
      "relational-databases-gallery-grid",
      [
        {
          src: "assets/images/projects/relational-databases-01.jpg",
          alt: "Additional Relational Database Design & SQL screenshot 1",
        },
        {
          src: "assets/images/projects/relational-databases-02.jpg",
          alt: "Additional Relational Database Design & SQL screenshot 2",
        },
      ],
      meta
    ).then(function (galleryImages) {
      bindCoverLightbox("relational-databases-image", cover, galleryImages, meta);
    });
  }

  function setupCsharpProjectsGallery() {
    const cover = {
      src: "assets/images/projects/csharp-projects.jpg",
      alt: "Cover image for C# & Object-Oriented Programming",
    };
    const meta = {
      title: "C# & Object-Oriented Programming",
      category: "Project screenshot",
      description: "C# and OOP project screenshots",
    };

    setupOptionalProjectGallery(
      "csharp-projects-gallery",
      "csharp-projects-gallery-grid",
      [
        {
          src: "assets/images/projects/csharp-projects-01.jpg",
          alt: "Additional C# & Object-Oriented Programming screenshot 1",
        },
        {
          src: "assets/images/projects/csharp-projects-02.jpg",
          alt: "Additional C# & Object-Oriented Programming screenshot 2",
        },
        {
          src: "assets/images/projects/csharp-projects-03.jpg",
          alt: "Additional C# & Object-Oriented Programming screenshot 3",
        },
        {
          src: "assets/images/projects/csharp-projects-04.jpg",
          alt: "Additional C# & Object-Oriented Programming screenshot 4",
        },
      ],
      meta
    ).then(function (galleryImages) {
      bindCoverLightbox("csharp-projects-image", cover, galleryImages, meta);
    });
  }

  function toLightboxItems(images, meta) {
    return images.map(function (item, index) {
      return {
        title: meta.title,
        category: meta.category || "Project screenshot",
        description: item.alt || meta.description || "",
        media: {
          type: "image",
          src: item.src,
        },
        _index: index,
      };
    });
  }

  function openProjectLightbox(images, startIndex, meta) {
    if (
      !window.PortfolioLightbox ||
      typeof window.PortfolioLightbox.open !== "function" ||
      !images.length
    ) {
      return;
    }
    window.PortfolioLightbox.open(toLightboxItems(images, meta), startIndex || 0);
  }

  function setupOptionalProjectGallery(galleryId, gridId, optionalImages, lightboxMeta) {
    const gallery = document.getElementById(galleryId);
    const grid = document.getElementById(gridId);
    if (!gallery || !grid) return Promise.resolve([]);

    return Promise.all(
      optionalImages.map(function (item) {
        return probeAsset(item.src).then(function (isAvailable) {
          return isAvailable ? item : null;
        });
      })
    ).then(function (results) {
      const available = results.filter(Boolean);
      grid.innerHTML = "";

      if (!available.length) {
        gallery.hidden = true;
        gallery.classList.add("is-hidden");
        return available;
      }

      const meta = lightboxMeta || {
        title: "Project screenshot",
        category: "Project screenshot",
      };

      available.forEach(function (item, index) {
        const li = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "project-gallery-thumb";
        button.setAttribute(
          "aria-label",
          "Open larger view: " + (item.alt || meta.title || "screenshot")
        );
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt;
        // Already probed available — eager avoids stalled lazy thumbs offscreen.
        img.loading = "eager";
        img.decoding = "async";
        button.appendChild(img);
        button.addEventListener("click", function () {
          openProjectLightbox(available, index, meta);
        });
        li.appendChild(button);
        grid.appendChild(li);
      });

      gallery.hidden = false;
      gallery.classList.remove("is-hidden");
      return available;
    });
  }

  function bindCoverLightbox(imageId, coverItem, galleryImages, meta) {
    const image = document.getElementById(imageId);
    if (!image || !coverItem) return;

    function openFromCover() {
      if (image.hidden || image.classList.contains("is-hidden") || !image.naturalWidth) {
        return;
      }
      const items = [coverItem].concat(galleryImages || []);
      openProjectLightbox(items, 0, meta);
    }

    image.style.cursor = "zoom-in";
    image.setAttribute("tabindex", "0");
    image.setAttribute(
      "role",
      "button"
    );
    image.setAttribute(
      "aria-label",
      "Open larger view: " + (coverItem.alt || meta.title || "screenshot")
    );
    image.addEventListener("click", openFromCover);
    image.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openFromCover();
      }
    });
  }

  function setupDigitalChinaGallery() {
    const cover = {
      src: "assets/images/projects/digital-china.jpg",
      alt: "Digital China website hero screenshot",
    };
    const meta = {
      title: "Digital China",
      category: "Project screenshot",
      description: "Digital China project screenshots",
    };

    setupOptionalProjectGallery(
      "digital-china-gallery",
      "digital-china-gallery-grid",
      [
        {
          src: "assets/images/projects/digital-china-01.jpg",
          alt: "Additional Digital China screenshot 1",
        },
        {
          src: "assets/images/projects/digital-china-02.jpg",
          alt: "Additional Digital China screenshot 2",
        },
        {
          src: "assets/images/projects/digital-china-03.jpg",
          alt: "Additional Digital China screenshot 3",
        },
      ],
      meta
    ).then(function (galleryImages) {
      bindCoverLightbox("digital-china-image", cover, galleryImages, meta);
    });
  }

  function setupCareerTrackerGallery() {
    const cover = {
      src: "assets/images/projects/career-tracker.jpg",
      alt: "Career Tracker application dashboard",
    };
    const meta = {
      title: "Career Tracker",
      category: "Project screenshot",
      description: "Career Tracker project screenshots",
    };

    setupOptionalProjectGallery(
      "career-tracker-gallery",
      "career-tracker-gallery-grid",
      [
        {
          src: "assets/images/projects/career-tracker-01.jpg",
          alt: "Additional Career Tracker screenshot",
        },
      ],
      meta
    ).then(function (galleryImages) {
      bindCoverLightbox("career-tracker-image", cover, galleryImages, meta);
    });
  }

  function setupEcommerceUxUiScreenshot() {
    setupProjectCoverImage(
      "ecommerce-ux-ui-image",
      "ecommerce-ux-ui-placeholder",
      "assets/images/projects/ecommerce-ux-ui.jpg"
    );
  }

  function setupEcommerceUxUiGallery() {
    const cover = {
      src: "assets/images/projects/ecommerce-ux-ui.jpg",
      alt: "E-commerce UX/UI Research & Design — RetroZone cover",
    };
    const meta = {
      title: "E-commerce UX/UI — RetroZone",
      category: "Project screenshot",
      description: "RetroZone e-commerce UX/UI design materials",
    };

    setupOptionalProjectGallery(
      "ecommerce-ux-ui-gallery",
      "ecommerce-ux-ui-gallery-grid",
      [
        {
          src: "assets/images/projects/ecommerce-ux-ui-01.jpg",
          alt: "RetroZone e-commerce UX/UI design or research material 1",
        },
        {
          src: "assets/images/projects/ecommerce-ux-ui-02.jpg",
          alt: "RetroZone e-commerce UX/UI design or research material 2",
        },
        {
          src: "assets/images/projects/ecommerce-ux-ui-03.jpg",
          alt: "RetroZone e-commerce UX/UI design or research material 3",
        },
      ],
      meta
    ).then(function (galleryImages) {
      bindCoverLightbox("ecommerce-ux-ui-image", cover, galleryImages, meta);
    });
  }

  function setupWebsiteQualityAuditScreenshot() {
    setupProjectCoverImage(
      "website-quality-audit-image",
      "website-quality-audit-placeholder",
      "assets/images/projects/website-quality-audit.jpg"
    );
  }

  function setupWebsiteQualityAuditGallery() {
    setupOptionalProjectGallery(
      "website-quality-audit-gallery",
      "website-quality-audit-gallery-grid",
      [
        {
          src: "assets/images/projects/website-quality-audit-01.jpg",
          alt: "Website quality audit screenshot or testing documentation 1",
        },
        {
          src: "assets/images/projects/website-quality-audit-02.jpg",
          alt: "Website quality audit screenshot or testing documentation 2",
        },
        {
          src: "assets/images/projects/website-quality-audit-03.jpg",
          alt: "Website quality audit screenshot or testing documentation 3",
        },
      ]
    );
  }

  function setupBridgeToChinaScreenshot() {
    setupProjectCoverImage(
      "bridge-to-china-image",
      "bridge-to-china-placeholder",
      "assets/images/projects/bridge-to-china.jpg"
    );
  }

  function setupBridgeToChinaGallery() {
    setupOptionalProjectGallery("bridge-to-china-gallery", "bridge-to-china-gallery-grid", [
      {
        src: "assets/images/projects/bridge-to-china-01.jpg",
        alt: "Bridge to China BPMN diagram or business documentation 1",
      },
      {
        src: "assets/images/projects/bridge-to-china-02.jpg",
        alt: "Bridge to China BPMN diagram or business documentation 2",
      },
      {
        src: "assets/images/projects/bridge-to-china-03.jpg",
        alt: "Bridge to China BPMN diagram or business documentation 3",
      },
    ]);
  }

  /* --------------------------------------------------------------------------
     Hero portrait (hidden until assets/images/portrait.jpg loads)
     -------------------------------------------------------------------------- */

  function setupHeroPortrait() {
    const hero = document.getElementById("home");
    const portrait = document.getElementById("hero-portrait");
    const image = document.getElementById("hero-portrait-image");
    if (!hero || !portrait || !image) return;

    const portraitPath =
      image.getAttribute("data-src") || PORTRAIT_PATH;

    function showPortrait() {
      if (!image.naturalWidth) return;
      portrait.hidden = false;
      portrait.classList.remove("is-hidden");
      hero.classList.add("has-portrait");
    }

    function hidePortrait() {
      portrait.hidden = true;
      portrait.classList.add("is-hidden");
      hero.classList.remove("has-portrait");
      image.removeAttribute("src");
      image.removeAttribute("fetchpriority");
    }

    hidePortrait();

    image.addEventListener("load", showPortrait);
    image.addEventListener("error", hidePortrait);

    function probe(method) {
      return fetch(portraitPath, { method: method, cache: "no-store" }).then(function (response) {
        if (response && response.ok) return true;
        if (method === "HEAD" && response && response.status === 405) {
          return probe("GET");
        }
        return false;
      });
    }

    probe("HEAD")
      .then(function (isAvailable) {
        if (!isAvailable) {
          hidePortrait();
          return;
        }
        image.decoding = "async";
        image.setAttribute("fetchpriority", "high");
        image.src = portraitPath;
      })
      .catch(function () {
        hidePortrait();
      });
  }

  /* --------------------------------------------------------------------------
     Configurable contact email
     -------------------------------------------------------------------------- */

  function setupContactEmail() {
    const config = window.SITE_CONFIG || {};
    const email = typeof config.CONTACT_EMAIL === "string" ? config.CONTACT_EMAIL.trim() : "";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailPattern.test(email)) {
      if (emailBtn) {
        emailBtn.hidden = true;
        emailBtn.classList.add("is-hidden");
        emailBtn.removeAttribute("href");
      }
      if (emailCard) {
        emailCard.hidden = true;
        emailCard.classList.add("is-hidden");
      }
      if (emailText) {
        emailText.removeAttribute("href");
        emailText.textContent = "";
      }
      return;
    }

    const mailto = "mailto:" + email;

    if (emailBtn) {
      emailBtn.hidden = false;
      emailBtn.classList.remove("is-hidden");
      emailBtn.href = mailto;
    }

    if (emailCard && emailText) {
      emailCard.hidden = false;
      emailCard.classList.remove("is-hidden");
      emailText.href = mailto;
      emailText.textContent = email;
    }
  }

  /* --------------------------------------------------------------------------
     Scroll reveal
     -------------------------------------------------------------------------- */

  function setupReveals() {
    const targets = Array.prototype.slice.call(
      document.querySelectorAll(
        ".section-header, .about-grid, .profile-panels, .skills-primary, .skills-secondary, #projects .filter-bar, .project-featured, .projects-grid, #gallery .section-header, .gallery-empty, .gallery-grid, .timeline, .contact-cta-panel, .contact-cards, .cv-panel"
      )
    );

    function showAll() {
      targets.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }

    targets.forEach(function (el) {
      el.classList.add("reveal");
    });

    // Keep content readable if motion is reduced or IntersectionObserver is unavailable.
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      showAll();
      return;
    }

    // threshold: 0 avoids tall elements (e.g. .projects-grid) never intersecting on
    // short mobile viewports. Pixel rootMargin is more reliable than % on iOS Safari.
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -48px 0px" }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });

    // Safety net: if an observer callback never fires (known iOS Safari edge cases),
    // force-reveal remaining nodes so project cards cannot stay at opacity: 0.
    window.setTimeout(function () {
      targets.forEach(function (el) {
        if (!el.classList.contains("is-visible")) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      });
    }, 1200);

    window.addEventListener(
      "load",
      function () {
        window.requestAnimationFrame(function () {
          targets.forEach(function (el) {
            if (el.classList.contains("is-visible")) return;
            const rect = el.getBoundingClientRect();
            const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
            if (rect.top < viewportHeight && rect.bottom > 0) {
              el.classList.add("is-visible");
              observer.unobserve(el);
            }
          });
        });
      },
      { once: true }
    );
  }

  /* --------------------------------------------------------------------------
     Init
     -------------------------------------------------------------------------- */

  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  setupHeroPortrait();
  setupDigitalChinaScreenshot();
  setupDigitalChinaGallery();
  setupCareerTrackerScreenshot();
  setupCareerTrackerGallery();
  setupRelationalDatabasesScreenshot();
  setupRelationalDatabasesGallery();
  setupCsharpProjectsScreenshot();
  setupCsharpProjectsGallery();
  setupPersonalPortfolioScreenshot();
  setupPersonalPortfolioGallery();
  setupEcommerceUxUiScreenshot();
  setupEcommerceUxUiGallery();
  setupWebsiteQualityAuditScreenshot();
  setupWebsiteQualityAuditGallery();
  setupBridgeToChinaScreenshot();
  setupBridgeToChinaGallery();
  setupContactEmail();
  setupCvDownloads();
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

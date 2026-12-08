/**
 * Design Gallery — filters, grid rendering, fullscreen lightbox
 */

(function () {
  "use strict";

  var CATEGORIES = [
    { id: "all", label: "All" },
    { id: "photoshop", label: "Photoshop" },
    { id: "illustrator", label: "Illustrator" },
    { id: "creative-projects", label: "Creative Projects" },
    { id: "ui-ux", label: "UI/UX Design" },
    { id: "animate", label: "Animation" },
  ];

  var ALLOWED_CATEGORIES = CATEGORIES.reduce(function (map, item) {
    if (item.id !== "all") map[item.id] = true;
    return map;
  }, {});

  var ALLOWED_MEDIA_TYPES = {
    image: true,
    gif: true,
    video: true,
    html: true,
  };

  var CATEGORY_LABELS = CATEGORIES.reduce(function (map, item) {
    map[item.id] = item.label;
    return map;
  }, {});

  var filtersEl = document.getElementById("gallery-filters");
  var gridEl = document.getElementById("gallery-grid");
  var carouselEl = document.getElementById("gallery-carousel");
  var trackWrapEl = document.getElementById("gallery-track-wrap");
  var galleryPrevBtn = document.getElementById("gallery-prev");
  var galleryNextBtn = document.getElementById("gallery-next");
  var emptyEl = document.getElementById("gallery-empty");
  var lightboxEl = document.getElementById("lightbox");
  var lightboxMedia = document.getElementById("lightbox-media");
  var lightboxTitle = document.getElementById("lightbox-title");
  var lightboxDescription = document.getElementById("lightbox-description");
  var lightboxSoftware = document.getElementById("lightbox-software");
  var lightboxYear = document.getElementById("lightbox-year");
  var lightboxCategory = document.getElementById("lightbox-category");
  var lightboxCount = document.getElementById("lightbox-count");
  var prevBtn = document.querySelector(".lightbox-prev");
  var nextBtn = document.querySelector(".lightbox-next");

  var artworks = [];
  var activeFilter = "all";
  var visibleItems = [];
  var lightboxItems = [];
  var currentIndex = 0;
  var lastFocused = null;
  var loopEnabled = false;
  var loopSetWidth = 0;
  var normalizingLoop = false;
  var loopReady = false;
  var loopStartTimer = null;
  var userScrolledCarousel = false;

  function isValidArtwork(item) {
    return (
      item &&
      typeof item.id === "string" &&
      item.id.trim() &&
      typeof item.title === "string" &&
      item.title.trim() &&
      typeof item.category === "string" &&
      ALLOWED_CATEGORIES[item.category] &&
      item.media &&
      typeof item.media.src === "string" &&
      item.media.src.trim() &&
      typeof item.media.type === "string" &&
      ALLOWED_MEDIA_TYPES[item.media.type]
    );
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatYear(year) {
    if (typeof year === "number" && isFinite(year)) return String(Math.trunc(year));
    if (typeof year === "string" && year.trim()) return year.trim();
    return "";
  }

  function getThumbSrc(item) {
    if (item.media.thumb) return item.media.thumb;
    if (item.media.poster) return item.media.poster;
    if (item.media.type === "video" || item.media.type === "html") return "";
    return item.media.src;
  }

  function normalizePage(page, fallbackTitle) {
    if (!page || typeof page.src !== "string" || !page.src.trim()) return null;
    var type = typeof page.type === "string" && ALLOWED_MEDIA_TYPES[page.type] ? page.type : "image";
    return {
      src: page.src.trim(),
      type: type,
      label: typeof page.label === "string" ? page.label.trim() : "",
      alt: typeof page.alt === "string" && page.alt.trim() ? page.alt.trim() : fallbackTitle || "",
      poster: typeof page.poster === "string" ? page.poster : "",
    };
  }

  function getArtworkPages(item) {
    if (!item || !item.media) return [];
    var fallbackTitle = item.title || "";
    if (Array.isArray(item.pages) && item.pages.length) {
      return item.pages
        .map(function (page) {
          return normalizePage(page, fallbackTitle);
        })
        .filter(Boolean);
    }
    return [
      normalizePage(
        {
          src: item.media.src,
          type: item.media.type,
          poster: item.media.poster || "",
          label: "",
          alt: fallbackTitle,
        },
        fallbackTitle
      ),
    ].filter(Boolean);
  }

  function toLightboxEntry(item, page, pageIndex, pageCount) {
    var label = page && page.label ? page.label : "";
    var description = item.description || "";
    if (label && pageCount > 1) {
      description = description
        ? description + " — " + label + " page"
        : label + " page";
    }
    return {
      title: item.title || "Artwork",
      category: item.category || "",
      description: description,
      software: item.software || "",
      year: item.year,
      media: {
        type: page.type || (item.media && item.media.type) || "image",
        src: page.src,
        poster: page.poster || "",
        thumb: (item.media && item.media.thumb) || "",
        width: item.media && item.media.width,
        height: item.media && item.media.height,
      },
      pageLabel: label,
      pageIndex: pageIndex,
      pageCount: pageCount,
    };
  }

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

  function countByCategory() {
    var counts = { all: artworks.length };
    CATEGORIES.forEach(function (category) {
      if (category.id === "all") return;
      counts[category.id] = artworks.filter(function (item) {
        return item.category === category.id;
      }).length;
    });
    return counts;
  }

  function getFilteredArtworks() {
    if (activeFilter === "all") return artworks.slice();
    return artworks.filter(function (item) {
      return item.category === activeFilter;
    });
  }

  function renderFilters() {
    if (!filtersEl) return;

    var counts = countByCategory();
    var html = "";

    CATEGORIES.forEach(function (category) {
      var count = counts[category.id] || 0;
      if (category.id !== "all" && count === 0) return;

      html +=
        '<button class="filter-btn' +
        (category.id === activeFilter ? " is-active" : "") +
        '" type="button" data-gallery-filter="' +
        escapeHtml(category.id) +
        '" aria-pressed="' +
        (category.id === activeFilter ? "true" : "false") +
        '">' +
        escapeHtml(category.label) +
        "</button>";
    });

    filtersEl.innerHTML = html;

    if (artworks.length === 0) {
      filtersEl.hidden = true;
      filtersEl.classList.add("is-hidden");
      return;
    }

    filtersEl.hidden = false;
    filtersEl.classList.remove("is-hidden");

    filtersEl.querySelectorAll("[data-gallery-filter]").forEach(function (button) {
      button.addEventListener("click", function () {
        activeFilter = button.getAttribute("data-gallery-filter") || "all";
        renderFilters();
        renderGrid();
      });
    });
  }

  function mediaBadge(type) {
    if (type === "video") return '<span class="gallery-media-badge">Video</span>';
    if (type === "gif") return '<span class="gallery-media-badge">GIF</span>';
    if (type === "html") return '<span class="gallery-media-badge">Animation</span>';
    return "";
  }

  function buildGalleryCardMarkup(item, index) {
    var thumb = getThumbSrc(item);
    var categoryLabel = CATEGORY_LABELS[item.category] || item.category;
    var year = formatYear(item.year);
    var pageCount = getArtworkPages(item).length;
    var metaBits = [];
    if (item.software) metaBits.push(escapeHtml(item.software));
    if (year) metaBits.push(escapeHtml(year));

    var thumbMarkup = thumb
      ? '<img src="' +
        escapeHtml(thumb) +
        '" alt="' +
        escapeHtml(item.title) +
        '" loading="eager" decoding="async">'
      : '<div class="gallery-thumb-fallback" aria-hidden="true"></div>';

    var pageBadge =
      pageCount > 1
        ? '<span class="gallery-media-badge gallery-pages-badge">' +
          pageCount +
          " screens</span>"
        : mediaBadge(item.media.type);

    return (
      '<li class="gallery-item">' +
      '<button class="gallery-card" type="button" data-gallery-index="' +
      index +
      '" aria-label="Open ' +
      escapeHtml(item.title) +
      (pageCount > 1 ? " (" + pageCount + " screens)" : "") +
      ' in fullscreen viewer">' +
      '<span class="gallery-thumb">' +
      thumbMarkup +
      pageBadge +
      "</span>" +
      '<span class="gallery-card-body">' +
      '<span class="gallery-card-category">' +
      escapeHtml(categoryLabel) +
      "</span>" +
      '<span class="gallery-card-title">' +
      escapeHtml(item.title) +
      "</span>" +
      '<span class="gallery-card-software">' +
      metaBits.join(" · ") +
      "</span>" +
      "</span>" +
      "</button>" +
      "</li>"
    );
  }

  function measureLoopSetWidth() {
    if (!gridEl || !visibleItems.length) return 0;
    var items = gridEl.querySelectorAll(".gallery-item");
    var count = visibleItems.length;
    if (items.length < count * 2) return 0;
    return items[count].offsetLeft - items[0].offsetLeft;
  }

  function syncLoopMetrics() {
    loopSetWidth = loopEnabled ? measureLoopSetWidth() : 0;
  }

  function setTrackScrollLeft(value) {
    if (!trackWrapEl) return;
    var previousSnap = trackWrapEl.style.scrollSnapType;
    trackWrapEl.style.scrollSnapType = "none";
    trackWrapEl.scrollLeft = value;
    // Force layout before restoring snap so the browser does not re-snap away.
    void trackWrapEl.offsetWidth;
    trackWrapEl.style.scrollSnapType = previousSnap;
  }

  function jumpToLoopStart() {
    if (!trackWrapEl || !gridEl) return;
    syncLoopMetrics();
    if (!loopEnabled || !loopSetWidth) {
      setTrackScrollLeft(0);
      updateCarouselNav();
      return;
    }
    setTrackScrollLeft(loopSetWidth);
    updateCarouselNav();
  }

  function normalizeLoopPosition() {
    if (!trackWrapEl || !loopEnabled || !loopSetWidth || normalizingLoop || !loopReady) return;
    var left = trackWrapEl.scrollLeft;
    if (left < loopSetWidth * 0.5) {
      normalizingLoop = true;
      setTrackScrollLeft(left + loopSetWidth);
      normalizingLoop = false;
    } else if (left >= loopSetWidth * 1.5) {
      normalizingLoop = true;
      setTrackScrollLeft(left - loopSetWidth);
      normalizingLoop = false;
    }
  }

  function updateCarouselNav() {
    if (!galleryPrevBtn || !galleryNextBtn) return;
    if (loopEnabled && visibleItems.length > 0) {
      galleryPrevBtn.disabled = false;
      galleryNextBtn.disabled = false;
      return;
    }
    if (!trackWrapEl) return;
    var maxScroll = Math.max(0, trackWrapEl.scrollWidth - trackWrapEl.clientWidth);
    var left = trackWrapEl.scrollLeft;
    galleryPrevBtn.disabled = left <= 2 || maxScroll <= 2;
    galleryNextBtn.disabled = left >= maxScroll - 2 || maxScroll <= 2;
  }

  function scrollCarousel(direction) {
    if (!trackWrapEl) return;
    userScrolledCarousel = true;
    loopReady = true;
    normalizeLoopPosition();
    var amount = Math.max(trackWrapEl.clientWidth * 0.72, 180);
    trackWrapEl.scrollBy({ left: direction * amount, behavior: "smooth" });
  }

  function bindCarouselControls() {
    if (galleryPrevBtn) {
      galleryPrevBtn.addEventListener("click", function () {
        scrollCarousel(-1);
      });
    }
    if (galleryNextBtn) {
      galleryNextBtn.addEventListener("click", function () {
        scrollCarousel(1);
      });
    }
    if (trackWrapEl) {
      trackWrapEl.addEventListener(
        "pointerdown",
        function () {
          userScrolledCarousel = true;
          loopReady = true;
        },
        { passive: true }
      );
      trackWrapEl.addEventListener(
        "scroll",
        function () {
          if (!normalizingLoop) normalizeLoopPosition();
          updateCarouselNav();
        },
        { passive: true }
      );
      trackWrapEl.addEventListener("scrollend", function () {
        normalizeLoopPosition();
        updateCarouselNav();
      });
      window.addEventListener("resize", function () {
        syncLoopMetrics();
        normalizeLoopPosition();
        updateCarouselNav();
      });
    }
  }

  function renderGrid() {
    if (!gridEl) return;

    visibleItems = getFilteredArtworks();
    loopEnabled = false;
    loopSetWidth = 0;
    loopReady = false;
    userScrolledCarousel = false;
    if (loopStartTimer) {
      window.clearTimeout(loopStartTimer);
      loopStartTimer = null;
    }

    if (artworks.length === 0) {
      gridEl.innerHTML = "";
      gridEl.classList.add("is-hidden");
      if (carouselEl) carouselEl.hidden = true;
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;
    gridEl.classList.remove("is-hidden");
    if (carouselEl) carouselEl.hidden = false;

    if (visibleItems.length === 0) {
      gridEl.innerHTML =
        '<li class="gallery-empty-filter"><p>No artworks in this category yet.</p></li>';
      updateCarouselNav();
      return;
    }

    var cardsMarkup = visibleItems
      .map(function (item, index) {
        return buildGalleryCardMarkup(item, index);
      })
      .join("");

    // Triple the track so the carousel can loop without empty trailing space.
    loopEnabled = visibleItems.length > 0;
    gridEl.innerHTML = loopEnabled ? cardsMarkup + cardsMarkup + cardsMarkup : cardsMarkup;

    gridEl.querySelectorAll("[data-gallery-index]").forEach(function (button) {
      button.addEventListener("click", function () {
        var index = Number(button.getAttribute("data-gallery-index"));
        openArtworkLightbox(index);
      });
    });

    // scrollWidth grows as images load; browsers clamp scrollLeft early, so keep
    // correcting to the middle-set start until layout is stable or the user scrolls.
    var settleTries = 0;

    function finishLoopStart() {
      if (userScrolledCarousel) {
        loopReady = true;
        return;
      }
      jumpToLoopStart();
      settleTries += 1;
      syncLoopMetrics();
      var aligned =
        !loopEnabled ||
        (loopSetWidth > 0 && Math.abs(trackWrapEl.scrollLeft - loopSetWidth) < 24);
      if (aligned || settleTries >= 40) {
        loopReady = true;
        return;
      }
      loopStartTimer = window.setTimeout(finishLoopStart, 50);
    }

    jumpToLoopStart();
    window.requestAnimationFrame(function () {
      jumpToLoopStart();
      window.requestAnimationFrame(finishLoopStart);
    });

    gridEl.querySelectorAll("img").forEach(function (img) {
      if (img.complete) return;
      img.addEventListener(
        "load",
        function () {
          if (!userScrolledCarousel) jumpToLoopStart();
        },
        { once: true }
      );
      img.addEventListener(
        "error",
        function () {
          if (!userScrolledCarousel) jumpToLoopStart();
        },
        { once: true }
      );
    });
  }

  function clearLightboxMedia() {
    if (!lightboxMedia) return;
    var playing = lightboxMedia.querySelector("video");
    if (playing) {
      playing.pause();
      playing.removeAttribute("src");
      playing.load();
    }
    var frame = lightboxMedia.querySelector("iframe");
    if (frame) {
      // Unload the Animate composition so CreateJS playback stops.
      frame.src = "about:blank";
    }
    lightboxMedia.innerHTML = "";
  }

  function renderLightboxMedia(item) {
    clearLightboxMedia();
    if (!lightboxMedia || !item) return;

    if (item.media.type === "html") {
      var frame = document.createElement("iframe");
      frame.className = "lightbox-animation-frame";
      frame.src = item.media.src;
      frame.title = item.title || "Animation";
      frame.setAttribute("loading", "eager");
      frame.setAttribute("referrerpolicy", "no-referrer");
      frame.allow = "autoplay";
      var width = Number(item.media.width) || 0;
      var height = Number(item.media.height) || 0;
      if (width > 0 && height > 0) {
        frame.style.aspectRatio = width + " / " + height;
      }
      lightboxMedia.appendChild(frame);
      return;
    }

    if (item.media.type === "video") {
      var video = document.createElement("video");
      video.src = item.media.src;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.setAttribute("controlsList", "nodownload");
      if (item.media.poster) video.poster = item.media.poster;
      lightboxMedia.appendChild(video);
      return;
    }

    var img = document.createElement("img");
    img.src = item.media.src;
    img.alt = item.title || "";
    img.decoding = "async";
    lightboxMedia.appendChild(img);
  }

  function updateLightbox() {
    var item = lightboxItems[currentIndex];
    if (!item) return;

    renderLightboxMedia(item);

    if (lightboxCategory) {
      lightboxCategory.textContent = CATEGORY_LABELS[item.category] || item.category || "";
    }
    if (lightboxTitle) lightboxTitle.textContent = item.title || "";
    if (lightboxDescription) {
      lightboxDescription.textContent = item.description || "";
      lightboxDescription.hidden = !item.description;
    }
    if (lightboxSoftware) {
      lightboxSoftware.textContent = item.software ? "Software: " + item.software : "";
      lightboxSoftware.hidden = !item.software;
    }
    if (lightboxYear) {
      var year = formatYear(item.year);
      lightboxYear.textContent = year ? "Year: " + year : "";
      lightboxYear.hidden = !year;
    }
    if (lightboxCount) {
      if (item.pageCount > 1) {
        lightboxCount.textContent = item.pageIndex + 1 + " / " + item.pageCount;
      } else if (lightboxItems.length > 1) {
        lightboxCount.textContent = currentIndex + 1 + " / " + lightboxItems.length;
      } else {
        lightboxCount.textContent = "";
      }
    }

    var showNav = lightboxItems.length > 1;
    if (prevBtn) prevBtn.hidden = !showNav;
    if (nextBtn) nextBtn.hidden = !showNav;
  }

  function openLightbox(index) {
    if (!lightboxEl || !lightboxItems.length) return;
    currentIndex = index;
    lastFocused = document.activeElement;
    updateLightbox();
    lightboxEl.hidden = false;
    document.body.classList.add("lightbox-open");
    if (lightboxEl.querySelector(".lightbox-close")) {
      lightboxEl.querySelector(".lightbox-close").focus();
    }
  }

  function openArtworkLightbox(artworkIndex) {
    var artwork = visibleItems[artworkIndex];
    if (!artwork) return;

    var pages = getArtworkPages(artwork);
    if (pages.length > 1) {
      lightboxItems = pages.map(function (page, pageIndex) {
        return toLightboxEntry(artwork, page, pageIndex, pages.length);
      });
      openLightbox(0);
      return;
    }

    // Single-screen artworks keep browsing the current filtered carousel set.
    lightboxItems = visibleItems.map(function (item) {
      var itemPages = getArtworkPages(item);
      var page = itemPages[0] || {
        src: item.media.src,
        type: item.media.type,
        label: "",
        poster: item.media.poster || "",
      };
      return toLightboxEntry(item, page, 0, 1);
    });
    openLightbox(artworkIndex);
  }

  /**
   * Shared lightbox opener for Design Gallery and project screenshot galleries.
   * items: [{ title, category?, description?, software?, year?, media: { type, src, poster? } }]
   */
  function openExternalLightbox(items, startIndex) {
    if (!Array.isArray(items) || !items.length) return;

    lightboxItems = items
      .filter(function (item) {
        return (
          item &&
          item.media &&
          typeof item.media.src === "string" &&
          item.media.src.trim() &&
          typeof item.media.type === "string" &&
          ALLOWED_MEDIA_TYPES[item.media.type]
        );
      })
      .map(function (item, index, list) {
        return {
          title: item.title || "Screenshot",
          category: item.category || "project",
          description: item.description || "",
          software: item.software || "",
          year: item.year,
          media: {
            type: item.media.type,
            src: item.media.src,
            poster: item.media.poster || "",
            thumb: item.media.thumb || "",
          },
          pageIndex: index,
          pageCount: list.length > 1 ? list.length : 1,
        };
      });

    if (!lightboxItems.length) return;

    var index = Number(startIndex) || 0;
    if (index < 0 || index >= lightboxItems.length) index = 0;
    openLightbox(index);
  }

  window.PortfolioLightbox = {
    open: openExternalLightbox,
  };

  function closeLightbox() {
    if (!lightboxEl || lightboxEl.hidden) return;
    clearLightboxMedia();
    lightboxItems = [];
    lightboxEl.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function showPrev() {
    if (!lightboxItems.length) return;
    currentIndex = (currentIndex - 1 + lightboxItems.length) % lightboxItems.length;
    updateLightbox();
  }

  function showNext() {
    if (!lightboxItems.length) return;
    currentIndex = (currentIndex + 1) % lightboxItems.length;
    updateLightbox();
  }

  function getFocusableElements() {
    if (!lightboxEl) return [];
    return Array.prototype.slice
      .call(
        lightboxEl.querySelectorAll(
          'button:not([hidden]), [href], input, select, textarea, video[controls], iframe, [tabindex]:not([tabindex="-1"])'
        )
      )
      .filter(function (el) {
        return !el.hasAttribute("disabled") && el.offsetParent !== null;
      });
  }

  function bindLightboxControls() {
    if (!lightboxEl) return;

    lightboxEl.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
      el.addEventListener("click", closeLightbox);
    });

    if (prevBtn) prevBtn.addEventListener("click", showPrev);
    if (nextBtn) nextBtn.addEventListener("click", showNext);

    document.addEventListener("keydown", function (event) {
      if (lightboxEl.hidden) return;

      if (event.key === "Escape") {
        closeLightbox();
        return;
      }
      if (event.key === "ArrowLeft") {
        showPrev();
        return;
      }
      if (event.key === "ArrowRight") {
        showNext();
        return;
      }

      if (event.key !== "Tab") return;

      var focusable = getFocusableElements();
      if (!focusable.length) {
        event.preventDefault();
        return;
      }

      var first = focusable[0];
      var last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  function loadAvailableArtworks() {
    var candidates = Array.isArray(window.GALLERY_ARTWORKS)
      ? window.GALLERY_ARTWORKS.filter(isValidArtwork)
      : [];

    if (!candidates.length) {
      artworks = [];
      return Promise.resolve();
    }

    return Promise.all(
      candidates.map(function (item) {
        return probeAsset(item.media.src).then(function (coverAvailable) {
          if (!coverAvailable) return null;

          if (item.media.type === "html") {
            var thumbPath =
              typeof item.media.thumb === "string" ? item.media.thumb.trim() : "";
            if (!thumbPath) return null;
            return probeAsset(thumbPath).then(function (thumbAvailable) {
              return thumbAvailable ? Object.assign({}, item) : null;
            });
          }

          var declaredPages = Array.isArray(item.pages) ? item.pages : [];
          if (!declaredPages.length) {
            return Object.assign({}, item, { pages: undefined });
          }

          return Promise.all(
            declaredPages.map(function (page) {
              var normalized = normalizePage(page, item.title);
              if (!normalized) return Promise.resolve(null);
              return probeAsset(normalized.src).then(function (pageAvailable) {
                return pageAvailable ? normalized : null;
              });
            })
          ).then(function (pageResults) {
            var availablePages = pageResults.filter(Boolean);
            if (!availablePages.length) {
              return Object.assign({}, item, { pages: undefined });
            }
            var coverSrc = item.media.src;
            var coverStillAvailable = availablePages.some(function (page) {
              return page.src === coverSrc;
            });
            return Object.assign({}, item, {
              media: Object.assign({}, item.media, {
                src: coverStillAvailable ? coverSrc : availablePages[0].src,
                type: coverStillAvailable
                  ? item.media.type
                  : availablePages[0].type || item.media.type,
              }),
              pages: availablePages,
            });
          });
        });
      })
    ).then(function (results) {
      artworks = results.filter(Boolean);
    });
  }

  function init() {
    bindLightboxControls();
    bindCarouselControls();

    loadAvailableArtworks().then(function () {
      if (activeFilter !== "all" && !artworks.some(function (item) {
        return item.category === activeFilter;
      })) {
        activeFilter = "all";
      }
      renderFilters();
      renderGrid();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

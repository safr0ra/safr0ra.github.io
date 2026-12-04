/**
 * Design Gallery — filters, grid rendering, fullscreen lightbox
 */

(function () {
  "use strict";

  var CATEGORIES = [
    { id: "all", label: "All" },
    { id: "photoshop", label: "Adobe Photoshop" },
    { id: "illustrator", label: "Adobe Illustrator" },
    { id: "animation", label: "Animation" },
    { id: "ui-ux", label: "UI/UX Design" },
    { id: "digital-art", label: "Digital Art" },
  ];

  var CATEGORY_LABELS = CATEGORIES.reduce(function (map, item) {
    map[item.id] = item.label;
    return map;
  }, {});

  var artworks = Array.isArray(window.GALLERY_ARTWORKS)
    ? window.GALLERY_ARTWORKS.filter(isValidArtwork)
    : [];

  var filtersEl = document.getElementById("gallery-filters");
  var gridEl = document.getElementById("gallery-grid");
  var emptyEl = document.getElementById("gallery-empty");
  var lightboxEl = document.getElementById("lightbox");
  var lightboxMedia = document.getElementById("lightbox-media");
  var lightboxTitle = document.getElementById("lightbox-title");
  var lightboxDescription = document.getElementById("lightbox-description");
  var lightboxSoftware = document.getElementById("lightbox-software");
  var lightboxCategory = document.getElementById("lightbox-category");
  var lightboxCount = document.getElementById("lightbox-count");
  var prevBtn = document.querySelector(".lightbox-prev");
  var nextBtn = document.querySelector(".lightbox-next");

  var activeFilter = "all";
  var visibleItems = [];
  var currentIndex = 0;
  var lastFocused = null;

  function isValidArtwork(item) {
    return (
      item &&
      typeof item.id === "string" &&
      typeof item.title === "string" &&
      typeof item.category === "string" &&
      item.media &&
      typeof item.media.src === "string" &&
      typeof item.media.type === "string"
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

  function getThumbSrc(item) {
    if (item.media.thumb) return item.media.thumb;
    if (item.media.poster) return item.media.poster;
    if (item.media.type === "video") return "";
    return item.media.src;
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
    return "";
  }

  function renderGrid() {
    if (!gridEl) return;

    visibleItems = getFilteredArtworks();

    if (artworks.length === 0) {
      gridEl.innerHTML = "";
      gridEl.classList.add("is-hidden");
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;
    gridEl.classList.remove("is-hidden");

    if (visibleItems.length === 0) {
      gridEl.innerHTML =
        '<li class="gallery-empty-filter"><p>No artworks in this category yet.</p></li>';
      return;
    }

    gridEl.innerHTML = visibleItems
      .map(function (item, index) {
        var thumb = getThumbSrc(item);
        var categoryLabel = CATEGORY_LABELS[item.category] || item.category;
        var thumbMarkup = thumb
          ? '<img src="' +
            escapeHtml(thumb) +
            '" alt="' +
            escapeHtml(item.title) +
            '" loading="lazy" decoding="async">'
          : '<div class="gallery-thumb-fallback" aria-hidden="true"></div>';

        return (
          '<li class="gallery-item">' +
          '<button class="gallery-card" type="button" data-gallery-index="' +
          index +
          '" aria-label="Open ' +
          escapeHtml(item.title) +
          ' in fullscreen viewer">' +
          '<span class="gallery-thumb">' +
          thumbMarkup +
          mediaBadge(item.media.type) +
          "</span>" +
          '<span class="gallery-card-body">' +
          '<span class="gallery-card-category">' +
          escapeHtml(categoryLabel) +
          "</span>" +
          '<span class="gallery-card-title">' +
          escapeHtml(item.title) +
          "</span>" +
          '<span class="gallery-card-software">' +
          escapeHtml(item.software || "") +
          "</span>" +
          "</span>" +
          "</button>" +
          "</li>"
        );
      })
      .join("");

    gridEl.querySelectorAll("[data-gallery-index]").forEach(function (button) {
      button.addEventListener("click", function () {
        var index = Number(button.getAttribute("data-gallery-index"));
        openLightbox(index);
      });
    });
  }

  function clearLightboxMedia() {
    if (!lightboxMedia) return;
    lightboxMedia.innerHTML = "";
  }

  function renderLightboxMedia(item) {
    clearLightboxMedia();
    if (!lightboxMedia || !item) return;

    if (item.media.type === "video") {
      var video = document.createElement("video");
      video.src = item.media.src;
      video.controls = true;
      video.playsInline = true;
      video.setAttribute("controlsList", "nodownload");
      if (item.media.poster) video.poster = item.media.poster;
      lightboxMedia.appendChild(video);
      return;
    }

    var img = document.createElement("img");
    img.src = item.media.src;
    img.alt = item.title || "";
    lightboxMedia.appendChild(img);
  }

  function updateLightbox() {
    var item = visibleItems[currentIndex];
    if (!item) return;

    renderLightboxMedia(item);

    if (lightboxCategory) {
      lightboxCategory.textContent = CATEGORY_LABELS[item.category] || item.category;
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
    if (lightboxCount) {
      lightboxCount.textContent =
        visibleItems.length > 1
          ? currentIndex + 1 + " / " + visibleItems.length
          : "";
    }

    var showNav = visibleItems.length > 1;
    if (prevBtn) prevBtn.hidden = !showNav;
    if (nextBtn) nextBtn.hidden = !showNav;
  }

  function openLightbox(index) {
    if (!lightboxEl || !visibleItems.length) return;
    currentIndex = index;
    lastFocused = document.activeElement;
    updateLightbox();
    lightboxEl.hidden = false;
    document.body.classList.add("lightbox-open");
    if (lightboxEl.querySelector(".lightbox-close")) {
      lightboxEl.querySelector(".lightbox-close").focus();
    }
  }

  function closeLightbox() {
    if (!lightboxEl || lightboxEl.hidden) return;
    clearLightboxMedia();
    lightboxEl.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function showPrev() {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    updateLightbox();
  }

  function showNext() {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + 1) % visibleItems.length;
    updateLightbox();
  }

  function getFocusableElements() {
    if (!lightboxEl) return [];
    return Array.prototype.slice.call(
      lightboxEl.querySelectorAll(
        'button:not([hidden]), [href], input, select, textarea, video[controls], [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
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

  function init() {
    renderFilters();
    renderGrid();
    bindLightboxControls();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

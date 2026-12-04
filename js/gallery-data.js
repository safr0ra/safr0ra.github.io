/**
 * Design Gallery data
 * ---------------------
 * Add real academic artworks below. Leave the array empty until files are ready.
 * Empty categories and missing media files stay hidden on the site.
 *
 * Supported categories (use the `id` value):
 *   photoshop            → Adobe Photoshop
 *   illustrator          → Adobe Illustrator
 *   animate              → Adobe Animate
 *   logo-brand           → Logo & Brand Design
 *   digital-illustration → Digital Illustration
 *   ui-ux                → UI/UX Design
 *
 * Supported media.type values:
 *   image → JPG / PNG / WEBP
 *   gif   → animated GIF (plays in fullscreen preview)
 *   video → MP4 (controls for optional playback; optional poster image)
 *
 * Artwork fields:
 *   id          — unique string (required)
 *   title       — project title (required)
 *   description — short English description (optional)
 *   software    — software used (optional)
 *   year        — creation year, e.g. 2026 (optional)
 *   category    — one of the category ids above (required)
 *   media.type  — image | gif | video (required)
 *   media.src   — path to the main file (required)
 *   media.thumb — optional optimized preview/thumbnail path
 *   media.poster — optional poster frame for MP4 videos
 *
 * Example image entry:
 *
 * {
 *   id: "photo-retouch-01",
 *   title: "Portrait Retouch Study",
 *   description: "Academic photo retouching and colour refinement.",
 *   software: "Adobe Photoshop",
 *   year: 2026,
 *   category: "photoshop",
 *   media: {
 *     type: "image",
 *     src: "assets/images/gallery/photo-retouch-01.jpg",
 *     thumb: "assets/images/gallery/photo-retouch-01-thumb.webp"
 *   }
 * }
 *
 * Example animation entry:
 *
 * {
 *   id: "animate-loop-01",
 *   title: "Motion Study",
 *   description: "Short academic 2D animation loop.",
 *   software: "Adobe Animate",
 *   year: 2026,
 *   category: "animate",
 *   media: {
 *     type: "video",
 *     src: "assets/images/gallery/animate-loop-01.mp4",
 *     poster: "assets/images/gallery/animate-loop-01-poster.jpg",
 *     thumb: "assets/images/gallery/animate-loop-01-poster.jpg"
 *   }
 * }
 */

window.GALLERY_ARTWORKS = [
  // Add published academic artworks here.
];

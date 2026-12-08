# Design Gallery media

Place published academic gallery files in this folder. Do not commit unfinished drafts, stock images, or fictional stand-ins.

## How to add artwork

1. Export your file into this folder using a descriptive lowercase name, for example:
   - `photo-retouch-portrait-01.jpg`
   - `logo-mark-01.png`
   - `ui-figma-checkout-01.webp`
   - `animate-loop-01.gif`
   - `animate-loop-01.mp4`
2. Optional: add a smaller optimized thumbnail (`*-thumb.webp` / `*-thumb.jpg`) or video poster (`*-poster.jpg`).
3. Open `js/gallery-data.js` and append an object to `window.GALLERY_ARTWORKS`.
4. Refresh the site. Filters and the lightbox update automatically.

Supported file types: JPG, PNG, WebP, GIF, MP4.

Missing media files stay hidden even if listed in `gallery-data.js`. Empty categories stay hidden until at least one available artwork uses them.

## Artwork fields

| Field | Required | Notes |
| --- | --- | --- |
| `id` | Yes | Unique string |
| `title` | Yes | Project title |
| `description` | No | Short English description shown in the lightbox |
| `software` | No | Software used, e.g. `Adobe Photoshop`, `Figma` |
| `year` | No | Creation year, e.g. `2026` |
| `category` | Yes | One of the category ids below |
| `media.type` | Yes | `image`, `gif`, or `video` |
| `media.src` | Yes | Path to the main cover file |
| `media.thumb` | No | Optimized grid preview path |
| `media.poster` | No | Poster frame for MP4 videos |
| `pages` | No | Extra screens for the same project. Each entry: `{ src, label? }`. The carousel shows one card; the lightbox browses available pages. |

## Categories

| Label | `category` id |
| --- | --- |
| Photoshop | `photoshop` |
| Illustrator | `illustrator` |
| Creative Projects | `creative-projects` |
| UI/UX Design | `ui-ux` |
| Animation | `animate` |

Fullscreen preview preserves original artwork proportions. GIF and MP4 entries support animation playback in the lightbox.

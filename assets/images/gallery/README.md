# Design Gallery media

Place published gallery files in this folder. Do not commit unfinished drafts or placeholder images meant to stand in for real work.

## How to add artwork

1. Export your file into this folder using a descriptive lowercase name, for example:
   - `photo-retouch-portrait-01.jpg`
   - `vector-logo-mark-01.svg`
   - `ui-figma-checkout-01.png`
   - `animation-loop-01.mp4`
2. Optional: add a smaller thumbnail (`*-thumb.jpg`) or video poster (`*-poster.jpg`).
3. Open `js/gallery-data.js` and append an object to `window.GALLERY_ARTWORKS`.
4. Refresh the site. Filters and the lightbox update automatically.

## Artwork fields

| Field | Required | Notes |
| --- | --- | --- |
| `id` | Yes | Unique string |
| `title` | Yes | Artwork title |
| `description` | No | Short caption shown in the lightbox |
| `software` | No | Tools used, e.g. `Adobe Photoshop`, `Figma` |
| `category` | Yes | One of: `photoshop`, `illustrator`, `animation`, `ui-ux`, `digital-art` |
| `media.type` | Yes | `image`, `gif`, or `video` |
| `media.src` | Yes | Path to the main file |
| `media.thumb` | No | Grid thumbnail path |
| `media.poster` | No | Poster frame for MP4 videos |

## Categories prepared for

- Photo retouching and manipulation → `photoshop`
- Vector illustrations / logo designs → `illustrator` or `digital-art`
- 2D animations → `animation` (`gif` or `video`)
- Figma interface designs and prototypes → `ui-ux`
- Broader digital artwork → `digital-art`

Empty categories stay hidden until at least one published artwork uses them.

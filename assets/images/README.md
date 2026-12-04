# Image assets

Use this folder for:

- Professional portrait: `portrait.jpg`
- Project screenshots and covers
- Design gallery media in `gallery/`

Keep filenames descriptive and lowercase with hyphens, for example:

- `portrait.jpg`
- `project-digital-china-cover.webp`
- `gallery/photo-retouch-01.jpg`

## Hero portrait

1. Export your professional photograph as JPEG.
2. Save it exactly as:

```text
assets/images/portrait.jpg
```

3. Prefer a clear portrait crop. The site preserves the original proportions with `object-fit: contain` inside an elegant frame — the image is never stretched.
4. Refresh the website. When the file is present, the hero portrait frame appears automatically. If the file is missing, the portrait container stays hidden and the hero remains text-focused.

Do not commit stock photos or AI-generated stand-ins.

## Design Gallery

See [`gallery/README.md`](gallery/README.md) for the full workflow.

Artwork metadata lives in `js/gallery-data.js`. The published site only shows entries listed there with real media files — empty categories and unfinished placeholders remain hidden.


## Brand / SEO images

Already included:

- `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`
- `og-share.jpg` — Open Graph / social sharing card (replace with a custom 1200×630 image if desired)

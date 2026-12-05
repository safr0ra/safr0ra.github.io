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

- `favicon.svg` — primary favicon
- `favicon-32.png` — 32×32 PNG fallback
- `apple-touch-icon.png` — 180×180 Apple touch icon
- `og-share.jpg` — Open Graph / Twitter share card (**1200 × 630** JPEG)

### Social sharing image (`og-share.jpg`)

1. Export a 1200 × 630 JPEG (Dark Luxury branding works best).
2. Save it exactly as `assets/images/og-share.jpg`.
3. The HTML Open Graph and Twitter Card tags reference this path only while the file is present and valid.
4. To refresh the share preview later, overwrite the same file and redeploy — no markup changes required.

Do not commit fictional portraits or unrelated stock photos as the share card.

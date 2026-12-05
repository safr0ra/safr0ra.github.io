# Arina Safronova — Personal IT Portfolio

[![Live Site](https://img.shields.io/badge/Live%20Site-safr0ra.github.io-750F28?style=flat-square)](https://safr0ra.github.io/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-222?style=flat-square&logo=github)](https://pages.github.com/)

Personal IT portfolio for **Arina Safronova**, a Web Technologies student based in Tallinn, Estonia. The site presents academic projects, technical skills, design work, education and professional experience for internship and collaboration inquiries.

**Live website:** [https://safr0ra.github.io/](https://safr0ra.github.io/)

> Detailed content workflows (projects, screenshots, gallery entries, CV, contact email and skills) live in [`CONTENT_GUIDE.md`](CONTENT_GUIDE.md). This README is the repository overview; use the content guide when editing day-to-day materials.

---

## Table of contents

1. [Project overview](#project-overview)
2. [Technology stack](#technology-stack)
3. [Key website features](#key-website-features)
4. [Repository structure](#repository-structure)
5. [Local development](#local-development)
6. [GitHub Pages deployment](#github-pages-deployment)
7. [Updating project content](#updating-project-content)
8. [Adding gallery artwork](#adding-gallery-artwork)
9. [Replacing the CV and profile image](#replacing-the-cv-and-profile-image)
10. [Contact](#contact)
11. [Current project status](#current-project-status)

---

## Project overview

This repository powers a single-page portfolio published with **GitHub Pages**. It is a static site (HTML, CSS and vanilla JavaScript) with no build step, backend or paid third-party services.

The published experience includes:

- A Dark Luxury visual system (deep neutrals, burgundy accents, editorial typography)
- Sections for about, skills, projects, design gallery, education, work experience, contact and CV download
- Responsive layouts tested for common mobile and desktop widths
- SEO essentials (title, meta description, Open Graph / Twitter cards, canonical URL, `robots.txt`, `sitemap.xml`, Person JSON-LD)
- Graceful handling of missing optional assets (screenshots, gallery media, CV PDF)

---

## Technology stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5 (semantic sections, accessible landmarks) |
| Styling | CSS3 custom properties, responsive media queries |
| Behaviour | Vanilla JavaScript (ES5-compatible patterns, no framework) |
| Fonts | [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond), [Outfit](https://fonts.google.com/specimen/Outfit) via Google Fonts |
| Hosting | GitHub Pages (user site from the `main` branch; `.nojekyll` enabled) |
| Configuration | `js/site-config.js` for contact email and CV path |

There is **no** Node/npm build pipeline, bundler or CMS in this repository.

---

## Key website features

### Implemented

- **Home / hero** — name, professional introduction, call-to-action buttons; optional portrait frame when `assets/images/portrait.jpg` is present
- **About** — biography, languages, strengths and internship preferences
- **Technical skills** — frontend, backend, databases, tools, UX/UI & design, plus expandable additional competencies
- **Projects** — seven academic project cards with category filters (`Frontend`, `Backend`, `Full-Stack`, `Databases`, `Design`, `Testing`, `Business`); featured **Digital China** project with Live Demo link and cover image support; expandable project details
- **Design Gallery** — data-driven gallery (`js/gallery-data.js`) with category filters, lazy-loaded previews, fullscreen lightbox and optional GIF/MP4 playback; empty categories and missing files stay hidden
- **Education & work experience** — timeline layouts for studies and professional roles
- **Contact** — LinkedIn, GitHub, location/availability cards; email controls appear when `CONTACT_EMAIL` is set in `js/site-config.js`
- **CV download** — buttons in the hero, contact panel, navigation and CV section; shown only when the PDF file exists at the configured path
- **Accessibility & UX** — skip link, keyboard-friendly controls, visible focus styles, mobile navigation with focus management, `prefers-reduced-motion` support
- **SEO & sharing** — document title, meta description, Open Graph / Twitter metadata, favicons, social share image at `assets/images/og-share.jpg` (1200×630)

### Planned / content still to add

These capabilities are already built into the site, but **content or media is not fully populated yet**:

| Item | Current state |
| --- | --- |
| Curriculum vitae PDF | Path supported (`assets/documents/Arina_Safronova_CV.pdf`); file not committed yet — download buttons remain hidden |
| Design Gallery artworks | Pipeline ready; `GALLERY_ARTWORKS` is empty until real academic media is registered |
| Additional project screenshots | Digital China cover is present; other project covers still use the “Screenshot coming soon” placeholder until files are added under `assets/images/projects/` |
| Optional extra project gallery frames | JS hooks exist for selected projects; media appears only when matching files are uploaded |

No fictional screenshots, placeholder CVs or stock artworks are included.

---

## Repository structure

```text
safr0ra.github.io/
├── index.html                 # Single-page portfolio markup
├── CONTENT_GUIDE.md           # Detailed content management guide
├── README.md                  # Repository overview (this file)
├── robots.txt                 # Crawler rules
├── sitemap.xml                # Sitemap for the live homepage
├── .nojekyll                  # Disable Jekyll processing on GitHub Pages
├── css/
│   └── styles.css             # Dark Luxury styles and responsive rules
├── js/
│   ├── site-config.js         # CONTACT_EMAIL, CV_PDF_PATH
│   ├── main.js                # Navigation, filters, CV/portrait probes, reveals
│   ├── gallery-data.js        # Artwork entries for the Design Gallery
│   └── gallery.js             # Gallery rendering and lightbox
└── assets/
    ├── documents/
    │   ├── README.md
    │   └── Arina_Safronova_CV.pdf    # add when ready
    └── images/
        ├── portrait.jpg             # hero portrait (present when uploaded)
        ├── og-share.jpg             # Open Graph / Twitter share card (1200×630)
        ├── favicon.svg
        ├── favicon-32.png
        ├── apple-touch-icon.png
        ├── projects/                # project cover images & optional extras
        │   ├── digital-china.jpg
        │   └── README.md
        └── gallery/                 # design gallery media files
            └── README.md
```

---

## Local development

A local HTTP server is recommended so CV, portrait and screenshot availability checks work as they do in production (`fetch` probes do not behave the same under `file://`).

```bash
git clone https://github.com/safr0ra/safr0ra.github.io.git
cd safr0ra.github.io
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser.

Any static server is fine (for example `npx serve`). There is nothing to install or compile.

---

## GitHub Pages deployment

This repository is configured as a **user/organization site** (`safr0ra.github.io`).

1. Commit changes on the `main` branch.
2. Push to GitHub:

   ```bash
   git add .
   git commit -m "Describe your change"
   git push origin main
   ```

3. GitHub Pages publishes from `main` (root). After a short build, updates appear at [https://safr0ra.github.io/](https://safr0ra.github.io/).

`.nojekyll` ensures GitHub Pages serves the static files without Jekyll processing.

---

## Updating project content

For full step-by-step instructions, see [`CONTENT_GUIDE.md`](CONTENT_GUIDE.md).

**Quick reference:**

| Change | Where |
| --- | --- |
| Project text, links, filters | `index.html` → section `#projects` |
| Project screenshots | `assets/images/projects/` (+ matching `data-src` / image `id` in `index.html`) |
| About, skills, education, experience | Matching sections in `index.html` |
| Contact email | `js/site-config.js` → `CONTACT_EMAIL` |
| LinkedIn / GitHub URLs | `index.html` (About, Contact, footer) |

After editing, preview locally, then commit and push to `main`.

---

## Adding gallery artwork

1. Add media under `assets/images/gallery/` (JPG, PNG, WebP, GIF or MP4).
2. Register each artwork in `js/gallery-data.js` inside `window.GALLERY_ARTWORKS`.
3. Use a supported category id: `photoshop`, `illustrator`, `animate`, `logo-brand`, `digital-illustration`, `ui-ux`.
4. Commit and deploy. Empty categories and missing files stay hidden automatically.

See [`CONTENT_GUIDE.md`](CONTENT_GUIDE.md) and [`assets/images/gallery/README.md`](assets/images/gallery/README.md) for field definitions and examples.

---

## Replacing the CV and profile image

### Profile image (hero portrait)

1. Export a professional portrait as JPEG.
2. Save it as **`assets/images/portrait.jpg`** (exact filename).
3. Commit and push (or refresh a local server).

When the file is present, the hero portrait frame appears automatically and keeps original proportions (`object-fit: contain`). If the file is missing, the portrait stays hidden.

Details: [`assets/images/README.md`](assets/images/README.md).

### Curriculum vitae (PDF)

1. Export the CV as PDF.
2. Name it exactly **`Arina_Safronova_CV.pdf`**.
3. Place it at **`assets/documents/Arina_Safronova_CV.pdf`**.
4. Commit and push.

Download controls in the hero, contact panel, navigation and CV section appear only when that file is available. Overwrite the same path to replace an older CV — no HTML edits required.

Details: [`assets/documents/README.md`](assets/documents/README.md).

---

## Contact

- **Email:** `safronovaa.arinaa@gmail.com` (also configured in `js/site-config.js` for the site’s Email Me controls)
- **LinkedIn:** [linkedin.com/in/arina-safronova-70097b381](https://www.linkedin.com/in/arina-safronova-70097b381/)
- **GitHub:** [github.com/safr0ra](https://github.com/safr0ra)
- **Location:** Tallinn, Estonia
- **Availability:** Open to international IT internship opportunities (including Summer 2027)

---

## Current project status

| Area | Status |
| --- | --- |
| Portfolio foundation & Dark Luxury UI | Implemented and published |
| Responsive / mobile UX | Implemented |
| SEO & social sharing metadata | Implemented |
| Academic project cards & filters | Implemented (Digital China cover + Live Demo live; other covers optional) |
| Design Gallery system | Implemented; awaiting real artwork files and `gallery-data.js` entries |
| Hero portrait | Implemented; `portrait.jpg` present |
| Contact email controls | Implemented; email configured |
| CV download plumbing | Implemented; PDF file not yet added |
| Build tooling / backend | Not in scope for this static site |

The site is suitable for continuous content updates via Git. Prefer accurate academic and professional materials only—do not commit fictional media, placeholder CVs or invented achievements.

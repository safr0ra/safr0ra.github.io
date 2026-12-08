# Content Management Guide

This guide explains how to update your portfolio content without redesigning the site.

You do **not** need a build tool. Most updates are:

1. Edit a file (HTML or JavaScript), **or**
2. Upload / replace a file in `assets/`
3. Save, commit, and push to GitHub (GitHub Pages will publish the change)

Preview locally with:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## Quick map: what lives where

| What you want to change | File(s) to edit |
| --- | --- |
| Projects (add / edit / remove) | `index.html` (Projects section, `id="projects"`) |
| Project screenshots | `assets/images/projects/` + the matching block in `index.html` |
| Design Gallery artworks | `assets/images/gallery/` + `js/gallery-data.js` |
| Hero portrait | `assets/images/portrait.jpg` |
| CV download | `assets/documents/Arina_Safronova_CV.pdf` |
| Contact email | `js/site-config.js` |
| LinkedIn / GitHub links, location text | `index.html` (About + Contact + Footer) |
| Technical skills | `index.html` (Skills section, `id="skills"`) |
| About text, languages, strengths | `index.html` (About section, `id="about"`) |
| Education / work experience | `index.html` (`id="education"`, `id="experience"`) |

---

## 1. Projects — add, edit, remove

Projects are written directly in `index.html` inside the section with `id="projects"`.

There are two layouts:

1. **Featured project** — the large card (currently Digital China)
2. **Grid projects** — the smaller cards inside `<ul class="projects-grid">`

### Project categories (filters)

Each project must include a `data-category` value that matches a filter button:

| Filter button label | `data-category` value |
| --- | --- |
| All | *(shows everything)* |
| Frontend | `frontend` |
| Backend | `backend` |
| Full-Stack | `fullstack` |
| Databases | `databases` |
| Design | `design` |
| Testing | `testing` |
| Business | `business` |

Filter buttons live here in `index.html`:

```html
<div class="filter-bar" role="group" aria-label="Filter projects by category">
  <button class="filter-btn is-active" type="button" data-filter="all">All</button>
  <button class="filter-btn" type="button" data-filter="frontend">Frontend</button>
  <!-- …other filters… -->
</div>
```

### Add a normal (grid) project

1. Open `index.html`.
2. Find `<ul class="projects-grid">`.
3. Copy an existing `<li class="project-card" …>` block.
4. Paste it **before** the closing `</ul>`.
5. Change the text, tags, and `data-category`.

Example of a grid project card (structure to copy):

```html
<li class="project-card" data-category="frontend">
  <article>
    <div class="project-media">
      <div class="placeholder-media project-image-slot">
        <span class="placeholder-label">My New Project</span>
        <span class="placeholder-hint">Screenshot coming soon</span>
      </div>
    </div>
    <div class="project-body">
      <p class="project-category">Frontend</p>
      <h3 class="project-title">My New Project</h3>
      <p class="project-summary">
        Short description of what the project is.
      </p>
      <ul class="tech-tags" aria-label="Technologies">
        <li>HTML5</li>
        <li>CSS3</li>
        <li>JavaScript</li>
      </ul>
      <details class="project-expand">
        <summary>Project details</summary>
        <ul class="feature-list">
          <li>First detail</li>
          <li>Second detail</li>
        </ul>
      </details>
    </div>
  </article>
</li>
```

### Add or change the featured project

The featured project is the `<article class="project-card project-featured" …>` block **above** the grid.

Important attributes / pieces:

- `data-category="fullstack"` — used by the filters
- Title: `<h3 class="project-title">…</h3>`
- Summary: `<p class="project-summary">…</p>`
- Tech tags: `<ul class="tech-tags">…</ul>`
- Optional live link:

```html
<div class="project-links">
  <a class="btn btn-primary" href="https://arina.vt25.ee/" target="_blank" rel="noopener noreferrer">Live Website</a>
</div>
```

When you change an external link, keep `target="_blank"` and `rel="noopener noreferrer"`.

### Edit a project

1. Open `index.html`.
2. Search for the project title (for example `Digital China`).
3. Edit only the text you want to change (title, summary, tags, details, link).
4. If the category changes, update **both**:
   - `data-category="…"` on the card
   - the visible label (for example `<p class="project-category">Frontend</p>` or the featured eyebrow text)

### Remove a project

1. Open `index.html`.
2. Delete the whole project block:
   - Featured: the entire `<article class="project-card project-featured" …>…</article>`
   - Grid item: the entire `<li class="project-card" …>…</li>`
3. Save and refresh.

If you also uploaded a screenshot for that project, delete the unused image from `assets/images/projects/` so old files do not stay in the repo.

---

## 2. Upload project screenshots

Suggested folder:

```text
assets/images/projects/
```

Suggested filenames:

| Project | Suggested path |
| --- | --- |
| Digital China | `assets/images/projects/digital-china.jpg` |
| Personal Portfolio Website | `assets/images/projects/personal-portfolio.jpg` |
| Relational Database Projects | `assets/images/projects/relational-databases.jpg` |
| C# Programming Projects | `assets/images/projects/csharp-projects.jpg` |
| E-commerce UX/UI Design | `assets/images/projects/ecommerce-ux-ui.jpg` |
| Website Quality Audit | `assets/images/projects/website-quality-audit.jpg` |
| Bridge to China | `assets/images/projects/bridge-to-china.jpg` |

### Steps

1. Export a real screenshot (JPG or WebP is fine).
2. Put it in `assets/images/projects/` with a clear filename.
3. Open `index.html` and find that project’s placeholder block, for example:

```html
<div class="placeholder-media project-image-slot">
  <span class="placeholder-label">Digital China</span>
  <span class="placeholder-hint">Screenshot coming soon</span>
</div>
```

4. Replace the placeholder with an image.  
   **Featured project** example:

```html
<div class="project-featured-media">
  <img
    src="assets/images/projects/digital-china.jpg"
    alt="Screenshot of the Digital China website"
    width="1200"
    height="800"
    loading="lazy"
    decoding="async"
  >
</div>
```

   **Grid project** example:

```html
<div class="project-media">
  <img
    src="assets/images/projects/personal-portfolio.jpg"
    alt="Screenshot of the Personal Portfolio Website project"
    width="800"
    height="600"
    loading="lazy"
    decoding="async"
  >
</div>
```

5. Refresh the local site and check desktop + mobile.

Tips:

- Use your own screenshots only (no fictional stand-ins).
- Keep filenames lowercase with hyphens.
- Write a short, accurate `alt` description.

---

## 3. Design Gallery — add, edit, remove artwork

Gallery media files go here:

```text
assets/images/gallery/
```

Gallery metadata (titles, categories, paths) lives here:

```text
js/gallery-data.js
```

The page reads `window.GALLERY_ARTWORKS`. If the array is empty, the gallery shows the empty message and hides filters automatically.

### Allowed categories

Use the **id** value in code:

| What visitors see | `category` id |
| --- | --- |
| Adobe Photoshop | `photoshop` |
| Adobe Illustrator | `illustrator` |
| Adobe Animate | `animate` |
| Logo & Brand Design | `logo-brand` |
| Digital Illustration | `digital-illustration` |
| UI/UX Design | `ui-ux` |

### Allowed media types

| `media.type` | Use for |
| --- | --- |
| `image` | JPG / PNG / WEBP |
| `gif` | Animated GIF |
| `video` | MP4 (optional poster image) |

### Add artwork

1. Export your file into `assets/images/gallery/`, for example:
   - `assets/images/gallery/photo-retouch-01.jpg`
   - `assets/images/gallery/animate-loop-01.mp4`
2. Optional: add a smaller thumbnail (`*-thumb.jpg`) or video poster (`*-poster.jpg`).
3. Open `js/gallery-data.js`.
4. Add an object inside the array:

```js
window.GALLERY_ARTWORKS = [
  {
    id: "photo-retouch-01",
    title: "Portrait Retouch Study",
    description: "Academic photo retouching and colour refinement.",
    software: "Adobe Photoshop",
    year: 2026,
    category: "photoshop",
    media: {
      type: "image",
      src: "assets/images/gallery/photo-retouch-01.jpg",
      thumb: "assets/images/gallery/photo-retouch-01-thumb.webp"
    }
  }
];
```

Video example:

```js
{
  id: "animate-loop-01",
  title: "Motion Study",
  description: "Short academic 2D animation loop.",
  software: "Adobe Animate",
  year: 2026,
  category: "animate",
  media: {
    type: "video",
    src: "assets/images/gallery/animate-loop-01.mp4",
    poster: "assets/images/gallery/animate-loop-01-poster.jpg",
    thumb: "assets/images/gallery/animate-loop-01-poster.jpg"
  }
}
```

5. Save and refresh. The grid, filters, and lightbox update automatically.

### Edit artwork

1. Open `js/gallery-data.js`.
2. Find the artwork by `id` or `title`.
3. Change the fields you need (`title`, `description`, `software`, `category`, media paths).
4. If you rename the image file, update `media.src` / `media.thumb` to match.

### Remove artwork

1. Delete the object from `window.GALLERY_ARTWORKS` in `js/gallery-data.js`.
2. Delete the media file(s) from `assets/images/gallery/`.
3. Refresh. Empty categories hide themselves.

More detail: [`assets/images/gallery/README.md`](assets/images/gallery/README.md).

---

## 4. Portrait asset (optional / unused by hero)

Exact path expected by the site:

```text
assets/images/portrait.jpg
```

### Steps

1. Export a professional portrait as JPEG.
2. Name it exactly `portrait.jpg`.
3. Place it at `assets/images/portrait.jpg` (overwrite the old file to replace it).
4. Refresh the site (preferably via a local server).

What happens automatically:

- If the file exists → the framed portrait appears in the hero.
- If the file is missing → the portrait stays hidden. No placeholder photo is shown.

No HTML edit is required unless you want to change the `alt` text in `index.html`:

```html
<img
  id="hero-portrait-image"
  class="hero-portrait-image"
  data-src="assets/images/portrait.jpg"
  alt="Portrait of Arina Safronova"
  width="720"
  height="900"
  decoding="async"
>
```

The layout uses `object-fit: contain`, so the photo is not stretched.

More detail: [`assets/images/README.md`](assets/images/README.md).

---

## 5. Update your CV

Exact path expected by the site:

```text
assets/documents/Arina_Safronova_CV.pdf
```

### Upload or replace

1. Export your CV as a PDF.
2. Name it exactly `Arina_Safronova_CV.pdf`.
3. Place it in `assets/documents/`.
4. To replace an older CV, overwrite the same filename.
5. Commit / deploy (or refresh a local server).

What happens automatically:

- **Download CV** appears in the hero, contact panel, navigation, and Download CV section when the PDF exists.
- If the PDF is missing, those buttons stay hidden and the section shows a short unavailable notice.

Usually you do **not** need to edit code. The path is configured in `js/site-config.js`:

```js
window.SITE_CONFIG = {
  CONTACT_EMAIL: "",
  CV_PDF_PATH: "assets/documents/Arina_Safronova_CV.pdf",
};
```

Only change `CV_PDF_PATH` if you intentionally rename or move the file.

More detail: [`assets/documents/README.md`](assets/documents/README.md).

---

## 6. Change contact information

### A) Contact email (recommended)

Edit `js/site-config.js`:

```js
window.SITE_CONFIG = {
  CONTACT_EMAIL: "your.name@example.com",
  CV_PDF_PATH: "assets/documents/Arina_Safronova_CV.pdf",
};
```

Rules:

- Put your real professional email between the quotes.
- Leave it as `""` to keep the **Email Me** button and email card hidden.
- After saving, refresh — the button and card appear automatically with a `mailto:` link.

### B) LinkedIn / GitHub links

These appear in more than one place in `index.html`. Search for the URL and update every copy:

- About profile links
- Contact CTA “Connect on LinkedIn”
- Contact cards
- Footer links

Current examples:

```html
<a href="https://github.com/safr0ra" target="_blank" rel="noopener noreferrer">GitHub</a>
<a href="https://www.linkedin.com/in/arina-safronova-70097b381/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
```

### C) Location / availability wording

Edit the visible text in:

- Hero (`<p class="hero-eyebrow">`, `<p class="hero-lede">`)
- About meta (`Location`, `Availability`)
- Contact intro / CTA text / contact cards

Example contact card value:

```html
<p class="contact-card-label">Location</p>
<p class="contact-card-value">Tallinn, Estonia</p>
```

---

## 7. Update technical skills

Skills live in `index.html` inside `<section id="skills">`.

There are two areas:

1. **Primary skills** — always visible cards inside `<div class="skills-primary">`
2. **Additional competencies** — expandable panels inside `<div class="skills-secondary">`

### Skill row format

Most skills use this pattern:

```html
<div class="skill-row"><dt>HTML5</dt><dd>Beginner</dd></div>
```

- `<dt>` = skill name  
- `<dd>` = proficiency label (for example `Beginner`, `Intermediate`, `Theoretical Knowledge`)

For the accent styling used on selected Intermediate tool/design rows:

```html
<div class="skill-row"><dt>Git</dt><dd><span class="level-intermediate">Intermediate</span></dd></div>
```

### Add a skill

1. Find the right category (for example **Frontend Development**).
2. Add a new `<div class="skill-row">…</div>` inside that category’s `<dl class="skill-list">`.

### Edit a skill

Change the name in `<dt>` and/or the level in `<dd>`.

### Remove a skill

Delete the whole `<div class="skill-row">…</div>` line.

### Add a new primary category

Copy an existing `<article class="skill-category">…</article>` block inside `.skills-primary`, then change the title and skill rows.

Wide categories (full-width) use:

```html
<article class="skill-category skill-category-wide">
```

### Update an accordion count label

Secondary accordion summaries include a count, for example:

```html
<span class="skill-accordion-meta">19 skills</span>
```

If you add or remove rows in that panel, update the number so it stays accurate.

---

## 8. SEO & social sharing (usually leave alone)

The homepage already includes:

- Title and meta description
- Canonical URL `https://safr0ra.github.io/`
- Open Graph + Twitter Card tags
- Person JSON-LD (name, student role, Tallinn, education affiliation, public profiles)
- `robots.txt` and `sitemap.xml`

To refresh the social preview image only:

1. Export a **1200 × 630** JPEG.
2. Overwrite `assets/images/og-share.jpg`.
3. Commit and deploy.

Do not invent certifications, awards, or job titles in metadata. Keep claims aligned with the visible site content.

---

## 9. After every content change

1. Save the file(s).
2. Preview with `python3 -m http.server 8000` (needed for CV/portrait availability checks).
3. Check the section on desktop and mobile widths.
4. Commit and push to GitHub so GitHub Pages can publish.

Suggested commit message examples:

- `Add Digital China project screenshot`
- `Publish CV PDF`
- `Add gallery retouch artwork`
- `Update contact email`

---

## 10. Common mistakes to avoid

- Changing a project category label but forgetting `data-category`
- Uploading a CV or portrait with a different filename than expected
- Adding gallery media files without also adding an entry in `js/gallery-data.js`
- Leaving `CONTACT_EMAIL` empty and wondering why **Email Me** is hidden
- Editing only one LinkedIn/GitHub link and leaving an old URL elsewhere
- Committing fictional screenshots, placeholder PDFs, or stock portraits

---

## 11. Related docs

- [`README.md`](README.md) — overview + upload checklist
- [`assets/images/README.md`](assets/images/README.md) — portrait and image notes
- [`assets/images/gallery/README.md`](assets/images/gallery/README.md) — gallery media workflow
- [`assets/images/projects/README.md`](assets/images/projects/README.md) — project screenshot filenames
- [`assets/documents/README.md`](assets/documents/README.md) — CV upload/replace

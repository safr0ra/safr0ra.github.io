# Arina Safronova — Portfolio

Personal IT portfolio for **Arina Safronova**, Web Technologies student and aspiring full-stack developer based in Tallinn, Estonia.

Live site (GitHub Pages): [safr0ra.github.io](https://safr0ra.github.io).

## Stack

- HTML5
- CSS3
- Vanilla JavaScript

No build step, backend, or paid services. Compatible with GitHub Pages (includes `.nojekyll`).

For step-by-step content updates (projects, screenshots, gallery, portrait, CV, contact, skills), see [`CONTENT_GUIDE.md`](CONTENT_GUIDE.md).

## Structure

```text
├── index.html
├── robots.txt
├── sitemap.xml
├── .nojekyll
├── css/styles.css
├── js/main.js
├── js/site-config.js
├── js/gallery-data.js
├── js/gallery.js
└── assets/
    ├── documents/
    │   └── Arina_Safronova_CV.pdf   # add when ready
    └── images/
        ├── portrait.jpg            # add when ready
        ├── og-share.jpg
        ├── favicon.svg
        ├── favicon-32.png
        ├── apple-touch-icon.png
        ├── projects/               # optional project screenshots
        └── gallery/                # gallery media files
```

## Upload checklist (still needed before a complete publication)

Use these exact paths. Do not invent content — only upload real assets.

### Required for full feature visibility

| Item | Exact path / action |
| --- | --- |
| Professional portrait | `assets/images/portrait.jpg` |
| Curriculum vitae (PDF) | `assets/documents/Arina_Safronova_CV.pdf` |
| Contact email | Set `CONTACT_EMAIL` in `js/site-config.js` (example: `"name@example.com"`) |

### Recommended project screenshots

Replace each project’s “Screenshot coming soon” placeholder in `index.html` with a real image, using these suggested paths:

| Project | Suggested path |
| --- | --- |
| Digital China (featured) | `assets/images/projects/digital-china.jpg` |
| Personal Portfolio Website | `assets/images/projects/personal-portfolio.jpg` |
| Relational Database Projects | `assets/images/projects/relational-databases.jpg` |
| C# Programming Projects | `assets/images/projects/csharp-projects.jpg` |
| E-commerce UX/UI Design | `assets/images/projects/ecommerce-ux-ui.jpg` |
| Website Quality Audit | `assets/images/projects/website-quality-audit.jpg` |
| Bridge to China | `assets/images/projects/bridge-to-china.jpg` |

### Design Gallery artworks

1. Add media files under `assets/images/gallery/` (see [`assets/images/gallery/README.md`](assets/images/gallery/README.md)).
2. Register each artwork in `js/gallery-data.js`.
3. Empty categories stay hidden until real entries exist.

### Optional social image refresh

| Item | Path |
| --- | --- |
| Open Graph / social share image | `assets/images/og-share.jpg` (1200×630 JPEG; overwrite to refresh social previews) |
| Canonical URL | `https://safr0ra.github.io/` |
| robots.txt / sitemap.xml | Site root (`Allow: /`, sitemap lists the homepage) |

## Hero portrait

1. Add your professional photograph at `assets/images/portrait.jpg`.
2. Refresh the site — the framed portrait appears automatically in the hero.
3. If the file is absent, the portrait container stays hidden (no broken-image request is left visible).
4. The layout keeps original proportions (`object-fit: contain`) and never stretches the photo.

Details: [`assets/images/README.md`](assets/images/README.md).

## Curriculum vitae (Download CV)

1. Export your CV as a PDF named exactly `Arina_Safronova_CV.pdf`.
2. Place it at `assets/documents/Arina_Safronova_CV.pdf`.
3. Commit and deploy (or refresh a local server).
4. Once the file is available, **Download CV** appears in the hero, contact panel, navigation, and Download CV section — on desktop and mobile.
5. To replace the CV later, overwrite the same file path — no markup changes are required.

If the PDF is missing, all download buttons stay hidden and the Download CV section shows a short unavailable notice. Do not commit a fictional or placeholder PDF.

Details: [`assets/documents/README.md`](assets/documents/README.md).

## Sections

1. Home
2. About Me
3. Technical Skills
4. Projects (category filters)
5. Design Gallery
6. Education
7. Work Experience
8. Contact
9. Download CV

## Local preview

Serve the folder (required for CV/portrait availability checks):

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Placeholders

Missing optional content stays graceful:

- Project screenshots show a “Screenshot coming soon” slot
- Portrait and CV controls stay hidden until files exist
- Contact email controls stay hidden until `CONTACT_EMAIL` is set
- Design Gallery stays empty until real artworks are added

## Profiles

- GitHub: [github.com/safr0ra](https://github.com/safr0ra)
- LinkedIn: [arina-safronova](https://www.linkedin.com/in/arina-safronova-70097b381/)

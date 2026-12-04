# Arina Safronova — Portfolio

Personal IT portfolio for **Arina Safronova**, Web Technologies student and aspiring full-stack developer based in Tallinn, Estonia.

Live site (GitHub Pages): intended for [safr0ra.github.io](https://safr0ra.github.io).

## Stack

- HTML5
- CSS3
- Vanilla JavaScript

No build step, backend, or paid services. Compatible with GitHub Pages.

## Structure

```text
├── index.html              # Single-page portfolio
├── css/styles.css          # Dark Luxury visual system
├── js/main.js              # Navigation, project filters, contact email, CV, reveals
├── js/site-config.js       # Contact email + CV path
├── js/gallery-data.js      # Design Gallery artwork entries
├── js/gallery.js           # Gallery filters + lightbox
└── assets/
    ├── documents/          # CV PDF (see README there)
    └── images/
        ├── portrait.jpg    # Optional hero portrait (hidden until present)
        └── gallery/        # Published gallery media (see README there)
```

## Hero portrait

1. Add your professional photograph at `assets/images/portrait.jpg`.
2. Refresh the site — the framed portrait appears automatically in the hero.
3. If the file is absent, the portrait container stays hidden (no placeholder image is shown).
4. The layout keeps original proportions (`object-fit: contain`) and never stretches the photo.

Details: [`assets/images/README.md`](assets/images/README.md).

## Curriculum vitae (Download CV)

1. Export your CV as a PDF named exactly `Arina_Safronova_CV.pdf`.
2. Place it at `assets/documents/Arina_Safronova_CV.pdf`.
3. Commit and deploy (or refresh a local server).
4. The nav **Download CV** control and the section button appear automatically on desktop and mobile once the file is available.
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

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Placeholders

Content that is not yet available is clearly marked as placeholders (project screenshots). Set `CONTACT_EMAIL` in `js/site-config.js` to reveal the email button. Add `assets/images/portrait.jpg` to reveal the hero portrait. Add `assets/documents/Arina_Safronova_CV.pdf` to reveal the Download CV buttons. The Design Gallery stays empty until real artworks are added in `js/gallery-data.js` — empty categories and unfinished placeholders remain hidden.

## Profiles

- GitHub: [github.com/safr0ra](https://github.com/safr0ra)
- LinkedIn: [arina-safronova](https://www.linkedin.com/in/arina-safronova-70097b381/)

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
├── js/main.js              # Navigation, project filters, contact email, reveals
├── js/site-config.js       # Configurable contact email
├── js/gallery-data.js      # Design Gallery artwork entries
├── js/gallery.js           # Gallery filters + lightbox
└── assets/
    ├── cv/                 # Place CV PDF here
    └── images/
        └── gallery/        # Published gallery media (see README there)
```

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

Content that is not yet available is clearly marked as placeholders (project screenshots, portrait, CV file). Set `CONTACT_EMAIL` in `js/site-config.js` to reveal the email button. The Design Gallery stays empty until real artworks are added in `js/gallery-data.js` — empty categories and unfinished placeholders remain hidden.

## Profiles

- GitHub: [github.com/safr0ra](https://github.com/safr0ra)
- LinkedIn: [arina-safronova](https://www.linkedin.com/in/arina-safronova-70097b381/)

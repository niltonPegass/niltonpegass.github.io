# niltonpegass.github.io

Static personal portfolio site for Nilton Pegas (Data Scientist / Senior Data Analyst).

## Stack

- Plain HTML, CSS, and JavaScript (no build step)
- Bilingual content (PT/EN) with language toggle persisted in `localStorage`
- Responsive layout with scroll reveal animations

## Structure

```text
.
├── index.html   # Page markup
├── style.css    # Styles
├── script.js    # i18n and UI behavior
└── img/         # Profile and badge images
```

## Local preview

Open `index.html` directly in a browser, or serve the folder with a simple static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment

This repository is structured as a GitHub Pages user site (`<username>.github.io`). Push the contents to the repository default branch configured for GitHub Pages.

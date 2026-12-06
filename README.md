# niltonpegass.github.io

Static personal portfolio site for Nilton Pegas (Data Scientist / Senior Data Analyst).

## Stack

- Plain HTML, CSS, and JavaScript (no build step)
- Dashboard-inspired light theme: slate/cobalt palette, subtle dot grid, thin-bordered cards
- Space Grotesk headings, Inter body text, JetBrains Mono for KPIs and tags
- Bilingual content (PT/EN) with language toggle persisted in `localStorage`
- Responsive layout with scroll reveal animations
- Glassmorphism on the sticky top navigation

## Structure

```text
.
├── index.html   # Page markup
├── style.css    # Styles
├── script.js    # i18n and UI behavior
├── favicon.svg  # Site icon
└── img/         # Profile and badge images (WebP + PNG fallback)
```

## Accessibility & performance

- Skip link, visible focus styles, and `prefers-reduced-motion` support
- Responsive navigation with an accessible mobile menu (`aria-expanded`, Escape to close)
- Bilingual content driven by `localStorage` and browser language detection
- Lazy-loaded WebP images with PNG fallbacks and explicit dimensions

## Local preview

Open `index.html` directly in a browser, or serve the folder with a simple static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment

This repository is structured as a GitHub Pages user site (`<username>.github.io`). Push the contents to the repository default branch configured for GitHub Pages.

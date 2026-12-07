# Kacper Walczak — Minimalist Bilingual CV

A fast, compact single-column CV website (EN / PL) hosted on GitHub Pages at **`https://walcrax.github.io/`**, styled in a **GitHub Dark × Cyber-Phosphor** theme with zero build tools and a native `<dialog>` certificate viewer.

## Project Structure

- `index.html` — Compact single-column CV layout + native `<dialog>` certificate viewer
- `data/cv-data.js` — **Single source of truth** for all EN/PL CV entries
- `css/styles.css` — Compact dark researcher/CV stylesheet
- `css/print.css` — 1-page white-paper `@media print` / Save-as-PDF resume layout
- `js/app.js` — Renders `CV_DATA`, EN/PL toggle, clipboard copy, scrollspy & certificate modal
- `assets/certs/` — Certificate PDFs & images

---

## How to Update Your CV (30 Seconds)

Edit `data/cv-data.js` directly on GitHub (pencil icon → **Commit changes**) and GitHub Pages updates `https://walcrax.github.io/` automatically:

- **Add a project:** Paste an object at the top of `projects`.
- **Add a certificate:** Drop the `.pdf`/`.jpg` into `assets/certs/` and append an object to `certifications` (or provide `verifyUrl` for an online credential link).
- **Update research, experience, or skills:** Edit `researchInterests`, `experience`, or `skills`.

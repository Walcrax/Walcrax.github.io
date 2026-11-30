# Kacper Walczak — Interactive Bilingual CV

A fast, zero-build static CV website (EN / PL) styled in a cohesive **GitHub Dark × Cyber-Phosphor** theme (`#0d1117` / `#070b0f` surfaces with phosphor emerald `#2ee59d` accents), featuring organic SVG wave dividers, a 7-track skill equalizer, a GitHub-style cumulative skill matrix, clickable certificate previews, and a clean print-to-PDF resume stylesheet.

## Project Structure

- `index.html` — Semantic page shell + native `<dialog>` certificate viewer
- `data/cv-data.js` — **Single source of truth** for all EN/PL CV entries (edit this file to add items!)
- `css/styles.css` — Unified dark cyber-GitHub styling, equalizer, matrix, modal & scroll animations
- `css/print.css` — Clean ink-friendly `@media print` / Save-as-PDF resume layout
- `js/app.js` — Renders `CV_DATA`, handles EN/PL toggle, domain filtering, scrollspy & certificate modal
- `assets/portrait.jpg` & `assets/favicon.svg` — Portrait and browser icon
- `assets/certs/` — Certificate PDFs and images displayed in the interactive modal viewer

---

## How to Add New CV Items (30 Seconds)

Open `data/cv-data.js` (locally or directly in GitHub's web editor via the pencil icon) and add an object to the matching array:

### Add a Project
Paste a new object at the top of `projects`:
```js
{
  id: "my-new-project",
  period: "2027",
  yearLabel: "2027",
  domains: ["ai-safety"], // "ai-safety", "cybersec", "engineering"
  tracks: [
    { id: "ai-safety", level: 3 },
    { id: "code", level: 2 }
  ],
  title: { en: "Project Title", pl: "Tytuł projektu" },
  subtitle: { en: "Short Subtitle", pl: "Krótki podtytuł" },
  description: { en: "What it does...", pl: "Co robi projekt..." },
  highlights: {
    en: ["Key achievement 1", "Key achievement 2"],
    pl: ["Kluczowe osiągnięcie 1", "Kluczowe osiągnięcie 2"]
  },
  tags: ["Python", "Evals"],
  links: [{ label: { en: "Repository", pl: "Repozytorium" }, url: "https://github.com/Walcrax/..." }]
}
```

### Add a Certificate
Drop the `.pdf` or `.jpg` into `assets/certs/` and append an object to `certifications`:
```js
{
  id: "new-cert",
  title: "Course or Credential Name",
  issuer: "Issuer",
  date: "12/2026",
  domains: ["cybersec"],
  tracks: ["security"],
  note: { en: "Short description...", pl: "Krótki opis..." },
  files: [
    { type: "pdf", label: { en: "Certificate PDF", pl: "Certyfikat PDF" }, src: "assets/certs/new-cert.pdf" }
  ]
}
```

Hero counters (`years`, `projects`, `certifications`), project numbering (`1/N`), equalizer bars, and the cumulative skill matrix update automatically.

---

## Free Hosting via GitHub Pages (Recommended)

Because there is no build step (`npm` / `webpack` / `vite`), GitHub Pages serves this folder directly for **$0/month** with automatic HTTPS:

1. **Create a public repository on GitHub** named **`Walcrax.github.io`** (must match your GitHub username `Walcrax` for the root URL `https://walcrax.github.io/`).
   *(Alternatively, name it `cv` for `https://walcrax.github.io/cv/`.)*
2. **Push this folder to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial interactive CV site"
   git branch -M main
   git remote add origin https://github.com/Walcrax/Walcrax.github.io.git
   git push -u origin main
   ```
3. **Enable GitHub Pages:**
   - Open the repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait ~30–60 seconds and visit **`https://walcrax.github.io/`**.

### Optional: Custom Domain or Free Alternatives
- **Custom Domain:** Add a file named `CNAME` containing your domain (e.g. `kacperwalczak.com`) and point your DNS `A`/`CNAME` records to GitHub Pages. Hosting remains free.
- **Cloudflare Pages / Netlify:** Connect the same GitHub repo with build command left blank and publish directory set to `.` (root) for free global CDN hosting.

---

## Preview Locally

You can double-click `index.html` directly or start a quick local server:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

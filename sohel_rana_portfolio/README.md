# Rana Sohel — Personal Growth Marketing Portfolio

A responsive, single-page personal portfolio website for **Rana Sohel**, Growth Marketing Strategist and Deputy Manager at YoSuite.

Designed with a **Vaporwave × Bento Box** visual system — built entirely with **HTML5, CSS3, and Vanilla JavaScript**. Zero frameworks, zero build tools, zero backend dependencies.

## Features

- **Asymmetric Bento Box Grid** — Responsive 12-column desktop layout scaling gracefully to tablet and mobile with zero horizontal overflow.
- **Vaporwave Visual Identity** — Restrained deep violet surfaces, atmospheric radial aurora glows, masked retro grid, and clean frosted Glassmorphism cards (zero static/noise overlays).
- **Automatic GMT+6 Celestial Sky (Sun, Moon & Stars)** — Preserves the signature dark Vaporwave palette across every hour while syncing a retro-striped **Sun**, luminous crescent **Moon**, subtle horizon glow, and a pure-Canvas **particles.js-style starfield** (twinkling stars, constellation links, cursor glow connections, and occasional shooting stars) to live Dhaka time (`Asia/Dhaka`, UTC+6). Includes a **Time Preview** popover with a 24-hour slider and quick presets (`Morning`, `Evening`, `Night`, `Sync to Live`).
- **Subtle Scroll Animations** — Progressive one-shot fade-in reveals (`IntersectionObserver`) with staggered card timing, fully respecting `prefers-reduced-motion`.
- **Smooth Count-Up Metrics** — Tabular-numeral `requestAnimationFrame` count-up animations synced with SVG ring gauge, area line, bar, and node-matrix draw-ins.
- **Interactive Experience Timeline** — All 10 roles in reverse chronological order with accessible expandable accordions, `Expand All / Collapse All`, and category filters (`All`, `Leadership`, `Growth & Agency`).
- **Direct Contact Actions** — One-click `mailto:`, `tel:`, LinkedIn, and clipboard copy buttons with toast feedback (no fake contact form).
- **SEO & Accessibility Ready** — Semantic landmarks, Open Graph metadata, keyboard navigation, ARIA states, focus-visible styling, and `prefers-reduced-motion` support.

## Project Structure

```text
sohel_rana_portfolio/
├── index.html                  # Main single-page markup
├── css/
│   └── style.css               # Design tokens, Bento grid, animations, responsive rules
├── js/
│   └── script.js               # Data rendering, scroll reveals, counters, interactions
├── assets/
│   ├── images/
│   │   └── profile.jpg         # Portrait photo
│   └── cv.pdf                  # Downloadable CV
└── README.md
```

## Local Preview

Open `index.html` directly in your browser, or serve the folder with any static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

All asset paths are relative (`css/style.css`, `js/script.js`, `assets/...`), so the site works on both root domains and repository subpaths (`https://<username>.github.io/<repo>/`).

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose `main` and `/ (root)`, then click **Save**.
5. Your live portfolio URL will appear after GitHub finishes publishing.

## Updating Content

- **Experience, Skills, Certifications:** Edit the `EXPERTISE_CATEGORIES`, `EXPERIENCE_DATA`, and `CERTIFICATIONS_DATA` arrays in `js/script.js`.
- **Profile Photo / CV:** Replace `assets/images/profile.jpg` or `assets/cv.pdf` keeping the same filenames.
- **Hero, Metrics, Impact, Contact:** Edit the corresponding sections directly in `index.html`.

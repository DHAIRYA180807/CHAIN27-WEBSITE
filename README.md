# KGP CHAIN'27 — Annual Web3, Cryptography & Systems Symposium

A responsive, zero-dependency event website built for the **Kharagpur Blockchain Society (KBS) Web Team Selection 2027**.

**KGP CHAIN'27** showcases a fictional flagship 3-day campus symposium hosted at **Kalidas Auditorium & Nalanda Complex, IIT Kharagpur** (March 20–22, 2027), featuring keynotes, hands-on workshops, a Smart Contract CTF, and a 36-hour Buildathon.

> **Live Demo:** _Add your deployed Vercel link here after deploying_  
> **Repository:** _Add your public GitHub repository URL here_

---

## Key Features

### Required Sections
- **Sticky Navigation Bar** — Custom inline SVG brand mark, clear section links with scrollspy active state, responsive mobile drawer, and scroll progress bar.
- **Hero Section** — Interactive cryptographic node-lattice `<canvas>`, event name, tagline, dates, venue, primary/secondary CTAs, `.ics` calendar download, and event metrics strip.
- **About the Event** — Narrative overview of the symposium, three core engineering pillars, custom editorial 3D visual, and a focus-track ticker.
- **Interactive Event Schedule** — Day-by-day tabbed agenda (Day 01–03), session category filter pills (`All`, `Keynote`, `Workshop`, `Competition`, `Panel`), persistent session bookmarking (`localStorage`), and one-click track pre-selection.
- **Speakers & Activities** — Editorial speaker portrait cards with accessible Bio Modals, plus a filterable grid of workshops, competitions, and community activities.
- **Validated Registration Form** — Real-time inline validation for name, email, phone, college/organization, track selection, conditional team name, and Code of Conduct consent. Displays a digital entry pass confirmation card with a unique Ticket ID, copy-to-clipboard button, simulated confirmation hash, and calendar invite download.
- **Footer** — Contact links, venue address, social media links, navigation quick links, and Back-to-Top button.

### Interactive & Bonus Features
- **Working Dark / Light Mode Toggle** — Carefully calibrated color tokens for both Obsidian Dark (lime accent) and Warm Archival Light (emerald accent), persisted in `localStorage` with `prefers-color-scheme` support and anti-FOUC initialization.
- **Live Countdown Timer** — Real-time countdown (`DD : HH : MM : SS`) to the opening keynote (March 20, 2027, 09:00 IST).
- **Interactive Node Canvas** — Subtle cursor-reactive blockchain graph that automatically adapts to the active theme and pauses when off-screen.
- **Expandable FAQ Accordion** — Keyboard-accessible FAQ section answering common participant questions.
- **Minimal Boot Preloader & Scroll Reveals** — Fast transition animations with full `prefers-reduced-motion` accessibility support.
- **Toast Notifications & `.ics` Export** — Non-intrusive feedback toasts and instant calendar invite generation.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Markup | Semantic HTML5 (`aria-*` landmarks, modal dialog, accessible form errors) |
| Styling | Modern CSS3 (Custom Properties, Grid, Flexbox, dual-theme tokens, responsive media queries) |
| Logic | Vanilla JavaScript ES6+ (`IntersectionObserver`, Canvas 2D API, `localStorage`, Blob API) |
| Typography | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [Inter](https://fonts.google.com/specimen/Inter), and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) |
| Deployment | Zero-build static site configured for Vercel (`vercel.json`) |

---

## Project Structure

```text
.
├── index.html          # Main HTML5 structure, SEO/OG metadata & sections
├── css/
│   └── styles.css      # Design tokens, dark/light themes, layout & responsive styles
├── js/
│   ├── data.js         # Structured data for schedule, speakers, activities & FAQs
│   └── app.js          # Theme toggle, countdown, canvas, filters, modal & validation
├── assets/
│   └── images/         # Local artwork & editorial speaker portraits
├── vercel.json         # Clean URLs configuration for Vercel
├── .gitignore
└── README.md
```

---

## Running Locally

No build tools or package installations are required.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```
2. **Open the site:**
   - **Option A:** Double-click `index.html` to open it directly in your browser.
   - **Option B (Recommended local server):**
     ```bash
     python3 -m http.server 8000
     ```
     Then visit `http://localhost:8000`.
   - **Option C (VS Code):** Install the **Live Server** extension and click **Go Live**.

---

## Deploying to Vercel

1. Push this project to a **public GitHub repository**.
2. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
3. Import your repository.
4. Leave the framework preset as **Other** (no build command or output directory needed) and click **Deploy**.
5. Copy the generated live URL and update the **Live Demo** link at the top of this README.

---

## Accessibility & Performance Notes

- WCAG-conscious contrast ratios across both Dark and Light modes.
- Full keyboard navigation, skip-to-content link, visible focus rings, and `Escape` key support for the mobile menu and speaker modal.
- Respects `prefers-reduced-motion` (disables preloader, canvas loop, marquee scroll, and reveal transitions).
- Self-contained local images under `assets/images/` with lazy loading and explicit aspect ratios to prevent layout shift.

---

## License

Built for the **Kharagpur Blockchain Society Web Team Selection 2027**. Event details, speakers, and registration submissions are simulated for demonstration purposes.

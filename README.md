# Independent Engineering Consulting Website (V2.0)

B2B engineering consulting website positioned around **Independent Senior-Level Engineering Consulting**—specializing in Independent Structural CAE Review, Mechanical Design Validation, Targeted FEA Verification, and Senior Engineering Advisory.

---

## 1. Architecture & Technology Stack

- **Stack**: Zero-dependency static HTML5, Modern CSS (`css/style.css`), and Vanilla JavaScript (`js/site-config.js`, `js/main.js`).
- **GitHub Pages Subdirectory Ready**: All asset, CSS, JS, and legal page links use relative paths compatible with `/my-LLC/`.
- **Visual System**: Deep navy, white, graphite gray, and restrained technical blue accents; expandable `<details>` sections to reduce cognitive load; original vector engineering schematics (`assets/hero-mesh.svg` + 6 `assets/scenario-*.svg` diagrams).

---

## 2. Operational Modes (`js/site-config.js`)

Website identity, legal notices, and contact form capabilities are centralized in `js/site-config.js`:

- **`mode: 'pre-launch'`** *(Default)*:
  - Displays the Pre-Launch status bar (`BUSINESS LAUNCH IN PREPARATION`).
  - Disables formal contact intake rather than showing fake submission success.
  - Prevents unconfirmed entity registration claims or raw `[COMPANY NAME]` / `[DOMAIN]` placeholders from appearing on public pages.
- **`mode: 'active'`**:
  - Activates confirmed corporate identity, U.S. registration + Taiwan engineering delivery copy, and business inquiry channels.
  - Supports either a real backend `formEndpoint` (POST via `fetch`) or an explicit `mailto:` fallback when `contactEmail` is set.

---

## 3. Directory Structure

```
engineering-consulting-website/
├── assets/
│   ├── favicon.svg
│   ├── hero-mesh.svg
│   ├── scenario-rack.svg
│   ├── scenario-ai-chassis.svg
│   ├── scenario-bolted-joint.svg
│   ├── scenario-welded-structure.svg
│   ├── scenario-nonlinear.svg
│   └── scenario-correlation.svg
├── css/
│   └── style.css
├── js/
│   ├── site-config.js     # Centralized mode & corporate identity configuration
│   └── main.js            # Hydration, mode switching, nav & contact workflow
├── index.html
├── privacy.html
├── terms.html
├── robots.txt
├── sitemap.xml
├── .gitignore
└── README.md
```

---

## 4. Local Preview

```bash
cd /Users/eric/.gemini/antigravity/scratch/engineering-consulting-website
python3 -m http.server 8080
```
Open `http://localhost:8080/` in your browser.

---

## 5. Switching from Pre-Launch to Active Business Mode

Edit **`js/site-config.js`**:
1. Set `mode: 'active'`
2. Fill in confirmed `companyName`, `founderName`, `registrationState`, `domain`, and `contactEmail`
3. Optionally configure `formEndpoint` (e.g. Formspree or Cloudflare Worker URL) for direct web-form submission
4. Update canonical URLs in `index.html`, `privacy.html`, `terms.html`, `robots.txt`, and `sitemap.xml` once your custom domain is active.


## Multi-page navigation (V2.2)

Home links to six dedicated static HTML pages: services, industries, scenarios, partnerships, about and contact. Engagement models remain on Partnerships; confidentiality principles remain on About. The same CSS, site configuration and main script are shared. The site remains compatible with GitHub Pages project paths.

# USELESS COMPANY

> *"Needless since 2026. Buy it. Regret it. Frame it."*

A single-page, front-end-only luxury-parody storefront for **USELESS COMPANY**, built with pure **HTML, CSS, and JavaScript** plus CDN libraries (**GSAP + ScrollTrigger, html2canvas, jsPDF**, and **Google Fonts**). Product cards, Hero polaroid collage, Quick Look modal, Cart Drawer, and flying Add-to-Cart clones use product photos from `/images` (with an automatic placeholder fallback when a photo is missing), while the background `<canvas>` renders floating animated doodles.

**Team:** DESIGN CREW | **Team ID:** TEAM-26-0046

---

## Project Structure

```text
useless/
├── index.html         # Semantic landing page, Hero polaroid collage, drawer & modals
├── style.css          # Neo-brutalist sticker design system, photo frames, responsive grid
├── script.js          # Canvas doodles, custom cursor, GSAP ScrollTrigger, cart & jokes
├── images/            # Product photos (see filename mapping below)
├── README.md          # Local run & deployment instructions
└── DESIGN_NOTES.md    # Concept, palette, typography, flow & animation deck notes
```

### Product Photo Mapping (`/images`)

Place the product photos in `images/` with these filenames (missing files cleanly show *"Photo coming soon (it's useless anyway)"*):

- `silence.png` — Bottled Silence
- `umbrella.png` — Invisible Umbrella *(rendered at 25% opacity with dashed outline)*
- `air.png` — Premium Air (Small Batch)
- `empty-pen.jpg` — The Dry Pen (Signature Edition)
- `torn-book.jpg` — The Pre-Torn Classic
- `full-notebook.jpg` — The Already-Finished Notebook
- `shoe.jpg` — The Pre-Loved Damaged Shoe
- `sock.jpg` — The Lonely Sock
- `screen-protector.jpg` — Cracked Screen Protector
- `earphones.jpg` — Tangled Earphones
- `charger.jpg` — Charger That Charges Nothing
- `alarm-clock.jpg` — Alarm Clock Glass Broken
- `mystery-box.jpg` — The Mystery Box of Regret
- `golden-void.jpg` — Golden ∅ (optional prize photo; styled fallback available)

## Mystery Box & Certificate

The first Collection card is **The Mystery Box of Regret** (₹189), also available through the 🎁 Mystery filter. Its contents are not selected until checkout. Each box is then revealed separately: Common 60%, Uncommon 25%, Rare 12%, and Legendary 3%. The listed rarity pools include all twelve existing products; the Legendary pool also contains the special Golden ∅ (₹9,999). Values are fictional market values used for the reveal verdict and certificate score.

After checkout and any unboxing reveals, the receipt/prize flow offers a responsive Certificate of Official Uselessness. Enter a 1–30 character name, then download a landscape A4 PNG or PDF directly in the browser. No order or certificate data is sent to a backend; reveal results are kept in page memory and best-effort `sessionStorage`.

---

## Run Locally

Because the site uses static HTML, CSS, and JS with zero build step, you can run it locally in seconds:

### Option 1: `npm run dev`

```bash
npm run dev
```

Then open `http://localhost:5500` (opens automatically).

### Option 2: Python Built-in Server (Recommended)

```bash
# Inside the project folder
python -m http.server 5500 --bind 127.0.0.1
```

Then open `http://localhost:5500` in your browser.

### Option 3: Node.js (`npx serve`)

```bash
npx serve . -p 5500
```

Then open `http://localhost:5500`.

### Option 4: VS Code Live Server

Right-click `index.html` → **Open with Live Server**.

---

## Deploy

### Vercel

1. Install Vercel CLI (`npm i -g vercel`) or connect the repo at [vercel.com](https://vercel.com).
2. Run `vercel` inside the project root (Framework Preset: **Other**, Build Command: *none*, Output Directory: `.`).

### Netlify

1. Drag and drop the project folder onto [app.netlify.com/drop](https://app.netlify.com/drop), **or**
2. Connect the repository with Build Command: *empty* and Publish Directory: `.`.

### GitHub Pages

1. Push `index.html`, `style.css`, `script.js`, and docs to a GitHub repository.
2. Go to **Settings → Pages → Build and deployment**.
3. Select **Deploy from a branch**, pick `main` and `/ (root)`, then save.

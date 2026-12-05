# Xtra — Fashion Digital Illustration Portfolio

A multi-page editorial portfolio for fashion digital illustrator **Xtra**, built with **React, Vite, React Router (`createBrowserRouter`), Tailwind CSS v4, Framer Motion, and Lenis**.

## Folder Structure

```text
src/
├── assets/images/        # Curated editorial placeholder illustrations
├── components/           # Navbar, Footer, ArtworkCard, Marquee, BrandedLoader, ResilientImage
├── data/                 # defaultContent.ts (all editable copy) + seed artworks
├── hooks/                # useSiteContent, useArtworks, usePageMeta
├── layouts/              # PublicLayout (Navbar, AnimatePresence + Outlet, Lenis, Footer)
├── lib/                  # store.ts (content store), backend.ts (local/Firebase), firebase.ts, content.ts, cloudinary.ts
├── pages/admin/          # dashboard tabs + form fields
└── pages/                # HomePage, WorkPage, ArtworkDetailPage, AboutPage, ServicesPage, ContactPage, AdminLoginPage, AdminDashboardPage, NotFoundPage
```

## Routes

- `/` — Home (wordmark reveal, hero plate, marquee, featured work, about teaser, contact CTA)
- `/work` — Full portfolio gallery with category filters
- `/work/:slug` — Artwork detail view with shared-element transition & next/previous navigation
- `/about` — Portrait, biography, tools & software, exhibitions & features
- `/services` — Commission offerings, starting rates, 4-step workflow, quote CTA
- `/contact` — Commission inquiry form + Instagram, Email, and WhatsApp links
- `/admin/login` & `/admin` — Admin dashboard: edit all site text, images, artworks, services, contact/social, SEO; read inquiries; backup/restore
- `*` — Branded 404 page

## Local Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Environment variables**
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   - **Cloudinary**: Create an unsigned upload preset in **Cloudinary Console → Settings → Upload** and set `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET`. *(Without keys, `/admin` falls back to local browser compression so uploads continue working.)*
   - **Admin Passcode** (preview mode only): `VITE_ADMIN_PASSCODE` (defaults to `xtra-atelier-2026`).
   - **Firebase**: fill `VITE_FIREBASE_*` to switch on live mode — see *Going live* below.

3. **Run locally**
   ```bash
   npm run dev
   ```

4. **Production build & SPA routing**
   ```bash
   npm run build
   ```
   Includes `vercel.json` and `public/_redirects` for clean SPA routing on Vercel, Netlify, and Cloudflare Pages.

---

## Admin dashboard — editing the whole site

Sign in at `/admin`. Everything visitors read or see can be changed there:

| Tab | What it edits |
|---|---|
| **Artworks** | Add / edit / delete / drag-reorder plates, image upload, Featured flag, category, year, medium, description. Publishes instantly. |
| **Home** | Hero label, tagline, button, number of 3D plates; scrolling words; manifesto sentence (with `{1}` `{2}` artwork thumbnails); gallery strip, services overview, portrait section + image, closing call-to-action. |
| **About** | Heading, biography paragraphs, portrait + captions, tools, clients, exhibitions, bottom call-to-action. |
| **Services** | Page header, every service (add / remove / reorder, rate, deliverables), process steps, pricing banner. |
| **Work page** | Page heading, empty-state text, **category list** (filter buttons + artwork form). |
| **Contact** | Page text, form project types, email, Instagram, WhatsApp, any number of extra social links, thank-you message. |
| **Site & SEO** | Brand name (menu, 3D hero word, footer, page titles), footer text, show/hide the Admin link, Google title + description for every page. |
| **Inquiries** | Messages sent from the contact form. |
| **Backup** | Download everything as one JSON file, restore it, or reset the whole site to the original content. |

Tips for text fields: wrap words in `*stars*` where the hint says so to make them italic; leave an email / handle / WhatsApp field empty to hide it everywhere.
Content tabs use a **Save** bar at the bottom (with *Discard*); artwork changes publish immediately.
Anything left empty or missing falls back to the original copy in `src/data/defaultContent.ts`, so the site never breaks.

### Two modes

| | Preview mode (default) | Live mode |
|---|---|---|
| Turned on by | no `VITE_FIREBASE_*` values | all `VITE_FIREBASE_*` values set |
| Where edits are stored | the editor's own browser | Firestore — every visitor sees them |
| Admin sign-in | passcode (`VITE_ADMIN_PASSCODE`) | Firebase email + password |
| Contact form | stored in that browser only | delivered to the Inquiries tab |

**Preview mode is for trying things out. For the real site, set up live mode** — otherwise her edits are only visible on her own device.

### Going live (Firebase) — one-time setup, ~10 minutes

1. **Firebase console** → create a project → **Build → Firestore Database → Create database** (production mode).
2. **Build → Authentication → Get started → Email/Password → Enable.** Then **Users → Add user** with her email and a strong password. Copy that user's **User UID**.
3. Open `firestore.rules` in this project, replace `PASTE_ADMIN_UID` with that UID, and paste the file into **Firestore → Rules → Publish**. (Only that UID can change content or read inquiries; anyone can read content and send an inquiry. Do **not** leave other sign-up methods enabled.)
4. **Project settings → Your apps → Web app** → copy the config into `.env` (`VITE_FIREBASE_*`). Add the same variables in your host (Vercel/Netlify) environment settings.
5. **Cloudinary**: create an *unsigned* upload preset and set `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET`. In live mode uploads require this, because published content is stored in a size-limited document and cannot hold embedded images.
6. `npm run build`, deploy, then sign in at `/admin` with her email + password. Her first save creates the `site/content` and `site/artworks` documents.

Data layout: `site/content` (all copy/settings), `site/artworks` (the plate list), `inquiries/*` (contact messages). The Firebase SDK is loaded only when live mode is on.

**Image notes:** the starter illustrations ship inside the build. Anything she uploads is hosted on Cloudinary. If an image is ever replaced in the code, re-pick it in the dashboard.

---

## Immersive home page (3D hero + scroll choreography)

The home page opens with a WebGL hero built with `three` + `@react-three/fiber`:

- **`src/components/hero/`** — the scene. Her artworks float as paper "plates" in a corridor; scrolling flies the camera through them. Includes a layered 3D wordmark of the brand name that lifts away, a twisting silk ribbon, drifting ink dust, and custom GLSL (`shaders.ts`) for paper flutter, scroll-velocity whip, hover ripple and depth fog.
- The plates are your artworks from the admin dashboard (featured first, max 7), so new uploads appear in the hero automatically.
- **Fallbacks:** visitors with `prefers-reduced-motion`, no WebGL, or a failed scene get the original static editorial hero. The 3D bundle is lazy-loaded, so other pages never download three.js. Rendering pauses when the hero is off-screen; touch / low-core devices get a lower pixel ratio and fewer particles.
- **`src/components/scroll/`** — pinned word-by-word manifesto, horizontal gallery, bento services, clip-path portrait reveal, ink-inversion CTA.
- **`src/components/ui/`** — custom cursor (`data-cursor="Label"` on any element), scroll progress bar, magnetic + text-roll buttons.
- `Marquee` now speeds up / reverses with scroll velocity.

Tuning knobs live at the top of `src/components/hero/types.ts` (plate spacing, camera start, wordmark depth) and `HeroCanvas.tsx` (`INTRO_SECONDS`, camera path).

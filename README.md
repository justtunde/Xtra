# Xtra — Fashion Digital Illustration Portfolio

A multi-page editorial portfolio for fashion digital illustrator **Xtra**, built with **React, Vite, React Router (`createBrowserRouter`), Tailwind CSS v4, Framer Motion, and Lenis**.

## Folder Structure

```text
src/
├── assets/images/        # Curated editorial placeholder illustrations
├── components/           # Navbar, Footer, ArtworkCard, Marquee, BrandedLoader, ResilientImage
├── data/                 # Seed artworks, exhibitions, services, and process steps
├── hooks/                # useArtworks, usePageMeta
├── layouts/              # PublicLayout (Navbar, AnimatePresence + Outlet, Lenis, Footer)
├── lib/                  # storage.ts, cloudinary.ts, motion.ts
└── pages/                # HomePage, WorkPage, ArtworkDetailPage, AboutPage, ServicesPage, ContactPage, AdminLoginPage, AdminDashboardPage, NotFoundPage
```

## Routes

- `/` — Home (wordmark reveal, hero plate, marquee, featured work, about teaser, contact CTA)
- `/work` — Full portfolio gallery with category filters
- `/work/:slug` — Artwork detail view with shared-element transition & next/previous navigation
- `/about` — Portrait, biography, tools & software, exhibitions & features
- `/services` — Commission offerings, starting rates, 4-step workflow, quote CTA
- `/contact` — Commission inquiry form + Instagram, Email, and WhatsApp links
- `/admin/login` & `/admin` — Admin dashboard (add, edit, delete, reorder, Cloudinary upload, inquiries)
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
   - **Admin Passcode**: Set `VITE_ADMIN_PASSCODE` (defaults to `xtra-atelier-2026`).
   - **Firebase (optional)**: Populate `VITE_FIREBASE_*` keys if connecting an external Firestore & Firebase Auth project.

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

## Firestore Data Structure & Security Rules Reference

If connecting your own Firebase project, create the following collections and rules:

### Collections

1. **`artworks/{artworkId}`**
   - `slug` (`string`): URL slug (e.g., `"sienna-drape-no-04"`)
   - `title` (`string`): Artwork title
   - `category` (`"Editorial" | "Fashion Design" | "Character" | "Personal"`)
   - `year` (`string`)
   - `medium` (`string`)
   - `client` (`string`)
   - `description` (`string`)
   - `imageUrl` (`string`): Cloudinary HTTPS URL
   - `aspect` (`"portrait" | "landscape"`)
   - `featured` (`boolean`)
   - `order` (`number`)
   - `createdAt` (`timestamp`)

2. **`inquiries/{inquiryId}`**
   - `name` (`string`)
   - `email` (`string`)
   - `projectType` (`string`)
   - `message` (`string`)
   - `createdAt` (`timestamp`)

### Recommended `firestore.rules` (Public Read, Admin-Only Write)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && exists(/databases/$(database)/documents/admins/$(request.auth.uid));
    }

    match /artworks/{artworkId} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /inquiries/{inquiryId} {
      allow create: if request.resource.data.keys().hasAll(['name', 'email', 'projectType', 'message', 'createdAt'])
        && request.resource.data.name is string && request.resource.data.name.size() <= 120
        && request.resource.data.email is string && request.resource.data.email.size() <= 160
        && request.resource.data.message is string && request.resource.data.message.size() <= 3000;
      allow read, update, delete: if isAdmin();
    }

    match /admins/{uid} {
      allow read: if request.auth != null && request.auth.uid == uid;
      allow write: if false;
    }
  }
}
```

---

## Immersive home page (3D hero + scroll choreography)

The home page opens with a WebGL hero built with `three` + `@react-three/fiber`:

- **`src/components/hero/`** — the scene. Her artworks float as paper "plates" in a corridor; scrolling flies the camera through them. Includes a layered 3D "Xtra" wordmark that lifts away, a twisting silk ribbon, drifting ink dust, and custom GLSL (`shaders.ts`) for paper flutter, scroll-velocity whip, hover ripple and depth fog.
- The plates are your artworks from the admin dashboard (featured first, max 7), so new uploads appear in the hero automatically.
- **Fallbacks:** visitors with `prefers-reduced-motion`, no WebGL, or a failed scene get the original static editorial hero. The 3D bundle is lazy-loaded, so other pages never download three.js. Rendering pauses when the hero is off-screen; touch / low-core devices get a lower pixel ratio and fewer particles.
- **`src/components/scroll/`** — pinned word-by-word manifesto, horizontal gallery, bento services, clip-path portrait reveal, ink-inversion CTA.
- **`src/components/ui/`** — custom cursor (`data-cursor="Label"` on any element), scroll progress bar, magnetic + text-roll buttons.
- `Marquee` now speeds up / reverses with scroll velocity.

Tuning knobs live at the top of `src/components/hero/types.ts` (plate spacing, camera start, wordmark depth) and `HeroCanvas.tsx` (`INTRO_SECONDS`, camera path).

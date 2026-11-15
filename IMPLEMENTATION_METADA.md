# Implementation Plan: Website Snapshot & Robust Social Metadata for IRONLINE Training

**Document Name:** `IMPLEMENTATION_METADA.md`  
**Status:** Pending User Approval (No code modified yet)  
**Target Project:** IRONLINE Training (TanStack Start + Vite + React 19)

---

## 1. Executive Summary & Root Cause Analysis

### Current State
When sharing the website URL on social platforms (iMessage, WhatsApp, Slack, Discord, X/Twitter, Facebook, LinkedIn), the link unfurler displays a **blank or broken preview card**.

### Root Cause
1. **Missing Image Tags:** Neither `src/routes/__root.tsx` nor `src/routes/index.tsx` specifies `og:image`, `og:image:width`, `og:image:height`, or `twitter:image`.
2. **Missing Asset in `public/`:** The `public/` folder only contains `favicon.ico` and `robots.txt`. There is no Open Graph image asset (`og-image.jpg` or `og-image.png`).
3. **Incomplete Social Metadata:**
   - Missing `og:url`, `og:site_name`, `og:locale`, and `og:image:alt`.
   - Missing `twitter:title`, `twitter:description`, `twitter:image`, and `twitter:creator`.
   - Missing canonical URL (`<link rel="canonical" ...>`).
   - Missing theme color (`<meta name="theme-color" content="#0A0A0A">`), apple-touch-icon, and web manifest.
   - Missing structured JSON-LD schema (e.g. Organization, SportsActivityLocation, and Product pricing for Foundation, Forge, and Apex).

---

## 2. Proposed Architecture & Metadata Specification

```
┌────────────────────────────────────────────────────────────────────────┐
│                        Search Engines & Crawlers                       │
│           (Googlebot, Twitterbot, facebookexternalhit, Slack, etc.)    │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Crawls URL
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                     TanStack Start SSR Engine                          │
├────────────────────────────────────────────────────────────────────────┤
│  __root.tsx (Global HTML shell)                                        │
│  ├── Base charSet, viewport, colorScheme ("dark"), theme-color (#0A0A0A)│
│  ├── Favicons & Touch Icons (favicon.ico, apple-touch-icon.png)         │
│  └── Web App Manifest (manifest.webmanifest)                           │
├────────────────────────────────────────────────────────────────────────┤
│  routes/index.tsx (Page-level Metadata)                                │
│  ├── Standard SEO (title, description, canonical, robots, keywords)    │
│  ├── Open Graph 1200x630 (og:title, og:description, og:image, og:url)  │
│  ├── Twitter / X Card (twitter:card=summary_large_image, twitter:image)│
│  └── JSON-LD Structured Data (Organization + Programs / Pricing schema)│
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ References static assets
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                          public/ Directory                             │
│  ├── og-image.jpg          (1200x630 high-contrast website snapshot)   │
│  ├── apple-touch-icon.png  (180x180 iOS home screen & bookmark icon)   │
│  ├── manifest.webmanifest  (PWA metadata for branded mobile previews)  │
│  ├── robots.txt            (Optimized crawler instructions)            │
│  └── sitemap.xml           (Search indexing manifest)                  │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Detailed Metadata Standards to Implement

### A. Open Graph Protocol (Facebook, WhatsApp, Slack, LinkedIn, Discord, iMessage)
| Tag | Value |
|---|---|
| `og:site_name` | `IRONLINE Training` |
| `og:title` | `IRONLINE Training — Coach-Built Strength Programs` |
| `og:description` | `Stop guessing, start training. Structured strength programs by Coach Mo Reyes, CSCS. Follow anywhere.` |
| `og:type` | `website` |
| `og:url` | `${SITE_URL}/` |
| `og:locale` | `en_US` |
| `og:image` | `${SITE_URL}/og-image.jpg` |
| `og:image:secure_url` | `${SITE_URL}/og-image.jpg` |
| `og:image:type` | `image/jpeg` |
| `og:image:width` | `1200` |
| `og:image:height` | `630` |
| `og:image:alt` | `IRONLINE Training — Stop Guessing. Start Training. Coach-built strength programs.` |

### B. Twitter / X Cards
| Tag | Value |
|---|---|
| `twitter:card` | `summary_large_image` |
| `twitter:site` | `@ironlinetraining` (or coach handle) |
| `twitter:creator` | `@ironlinetraining` |
| `twitter:title` | `IRONLINE Training — Coach-Built Strength Programs` |
| `twitter:description` | `Stop guessing, start training. Structured strength programs by Coach Mo Reyes, CSCS. Follow anywhere.` |
| `twitter:image` | `${SITE_URL}/og-image.jpg` |
| `twitter:image:alt` | `IRONLINE Training — Stop Guessing. Start Training.` |

### C. Search Engine & Browser Meta
| Tag | Value |
|---|---|
| `title` | `IRONLINE Training — Coach-Built Strength Programs` |
| `description` | `Stop guessing, start training. Structured strength programs by Coach Mo Reyes, CSCS. Follow anywhere.` |
| `keywords` | `strength training, coach mo reyes, workout programs, powerlifting, athletic conditioning, progressive overload, gym routine` |
| `author` | `Marcus "Coach Mo" Reyes` |
| `robots` | `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` |
| `theme-color` | `#0A0A0A` |
| `color-scheme` | `dark` |
| `<link rel="canonical">` | `${SITE_URL}/` |
| `<link rel="apple-touch-icon">` | `/apple-touch-icon.png` |
| `<link rel="manifest">` | `/manifest.webmanifest` |

### D. JSON-LD Structured Data (Schema.org)
Include a structured script in `src/routes/index.tsx`:
- **Type:** `SportsActivityLocation` and `Organization`
- **Fields:**
  - `name`: "IRONLINE Training"
  - `founder`: "Marcus 'Coach Mo' Reyes"
  - `aggregateRating`: rating `4.9` with `500+` reviews
  - `offers`: Catalog of programs (**Foundation** at \$79, **Forge** at \$149, **Apex** at \$249)

---

## 4. Website Snapshot Generation Strategy

To ensure preview cards feature the actual high-impact visual aesthetic of the website:

1. **Automated Viewport Capture:**
   - With the local Vite dev server running on `http://localhost:8080/`, execute a headless Chromium script (`/Applications/Google Chrome.app/Contents/MacOS/Google Chrome --headless=new`) configured at standard Open Graph dimensions (`1200x630`) with high DPI.
   - Wait for web fonts (Oswald, Inter) and hero photography (`hero.jpg`) to fully mount.
2. **Post-Processing & Optimization:**
   - Crop / scale to exactly `1200 x 630` pixels (the exact 1.91:1 aspect ratio required by Open Graph).
   - Compress to high-quality JPEG under 300 KB to guarantee instant loading on cellular chat apps (WhatsApp/iMessage).
   - Output to `public/og-image.jpg` and `public/og-image.png`.
3. **App Icon & Touch Icon Generation:**
   - Generate `public/apple-touch-icon.png` (180x180) and icon assets derived from the brand wordmark/favicon for mobile bookmarking and PWA support.

---

## 5. Step-by-Step Implementation Sequence

```mermaid
flowchart TD
    A["1. Generate Snapshot Assets"] -->|Headless Chrome capture| B["public/og-image.jpg (1200x630)"]
    A -->|Touch icon generator| C["public/apple-touch-icon.png (180x180)"]
    A -->|PWA Manifest| D["public/manifest.webmanifest"]
    
    B & C & D --> E["2. Domain & SEO Helper Config"]
    E -->|src/lib/seo.ts| F["Centralized Site URL & Fallback Resolver"]
    
    F --> G["3. Update src/routes/__root.tsx"]
    G -->|Global shell tags| H["Theme color, viewport, apple-touch-icon, manifest"]
    
    F --> I["4. Update src/routes/index.tsx"]
    I -->|Page head tags| J["Complete OG, Twitter Large Image, Canonical & JSON-LD"]
    
    H & J --> K["5. Verification & Testing"]
    K -->|npm run build & vitest| L["Production build & test validation"]
    K -->|HTML Inspection| M["Verify crawlable SSR head tags"]
```

### Detailed Steps:
- **Phase 1: Asset Creation**
  - Run the headless capture against `http://localhost:8080/` to create `public/og-image.jpg`.
  - Create `public/apple-touch-icon.png` and `public/manifest.webmanifest`.
  - Update `public/robots.txt` and generate `public/sitemap.xml`.
- **Phase 2: Configuration Helper**
  - Create `src/lib/seo.ts` with constant defaults and support for `import.meta.env.VITE_SITE_URL` (with fallback to the custom production domain).
- **Phase 3: Route Updates**
  - Enhance `src/routes/__root.tsx` with base theme colors, manifest link, and apple-touch icon.
  - Enhance `src/routes/index.tsx` with all Open Graph, Twitter card, canonical, and JSON-LD structured data.
- **Phase 4: Validation**
  - Run `npm run build` to confirm zero compilation or SSR errors.
  - Run `npm test` to confirm test suite integrity.
  - Verify generated HTML contains all required meta tags with absolute URLs.

---

## 6. Open Decisions for User Confirmation

Before proceeding to execution, please confirm:
1. **Production Domain:** What is your live domain or preferred default URL? (e.g. `https://ironlinetraining.com`, or your current Lovable / Vercel deployment URL)?
2. **Social Handles:** What handle should be used for `twitter:site` and `twitter:creator`? (Default: `@ironlinetraining` or `@coachmoreyes`).
3. **Snapshot Style:**
   - **Option A (Recommended):** Real full-fidelity snapshot of the live Hero section (dark aesthetic, electric orange headline, coach background, trust stats).
   - **Option B:** Branded card combining the snapshot backdrop with an overlay badge for even higher contrast on small mobile chat bubbles.

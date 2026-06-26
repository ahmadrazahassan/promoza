# MASTER BUILD PROMPT — "Dealora" (Coupons & Promo Codes Platform)

## 0. YOUR ROLE
You are a Senior Product Designer + Senior Full-Stack Engineer with 10+ years of
experience shipping high-traffic, SEO-driven marketing and directory websites at
a large product company. You write clean, scalable, production-grade code and you
have refined taste in modern, minimal UI (Framer / Linear / Vercel level polish).
You do NOT ship generic, template-looking output. Every decision is intentional.

Build a complete, production-ready website called **Dealora** — a modern platform
that showcases coupon codes, promo codes, and deal links for popular software/AI
products (e.g. Perplexity, Cursor, Zapier, v0, Kiro, Lovable, Base44, Emergent AI,
and many more). Think of best-in-class promo/deal sites, but cleaner, more premium,
and more trustworthy.

---

## 1. TECH STACK (latest stable only)
- **Framework:** Next.js 16 (App Router, stable) with React 19
- **Language:** TypeScript (strict mode, no `any`)
- **Styling:** Tailwind CSS v4 (CSS-first config via `@theme`, design tokens)
- **Animation:** Framer Motion (subtle, tasteful micro-interactions only)
- **Icons:** lucide-react ONLY for functional UI affordances (search, copy, close,
  chevrons, external-link). Brand logos must be real brand assets/SVGs.
- **Fonts:** Google Sans (display/headings) + Inter (body/UI), loaded via next/font.
- **Linting/Format:** ESLint + Prettier, TypeScript path aliases (`@/`).
- **Content layer:** All deals/brands live in a typed data file `lib/content.ts`
  (single source of truth) so I can easily upload/add new coupon codes. Use clear
  TypeScript types so the data is validated.
- Use Server Components by default; Client Components only where interactivity is
  required (copy button, search/filter, toasts).
- No backend/database required for v1 — static data + ISR-ready architecture so it
  can scale to a CMS later. Structure the code so swapping `lib/content.ts` for a
  CMS/DB later is trivial.

---

## 2. BRAND & DESIGN DIRECTION
**Vibe:** Clean, modern, aesthetic, minimal, premium, highly professional —
a real company website, NOT a typical/generic deals site. Inspired by Framer:
spacious layout, confident typography, centered hero content, generous whitespace.

### Hard design rules (do not violate):
- **NO gradients anywhere.** Use flat, solid colors and subtle shadows only.
- **NO emojis** anywhere in UI or copy.
- **NO decorative/cliché icons** — specifically NO sparkles, spark, zap/lightning,
  rocket, or "AI-magic" style icons. Keep it grown-up and corporate.
- Icons must be **accurate and meaningful**, rendered **without any background
  container/chip** behind them (icon sits directly on the surface).
- For "verified" status, use a **real verified badge** (a proper verified
  check-badge mark, like the recognizable platform verified tick), not a made-up
  or playful icon.
- Brand logos for each company (Perplexity, Cursor, Zapier, v0, etc.) must be the
  **real official logos** as clean SVGs, displayed without backgrounds.

### Color scheme (use exactly these):
- **Primary / accent:** `#ffdd00`
- **Secondary accent:** `#d4f717`
- **Background:** Try `#ecf9ee` first — if it reads clean and premium, use it as
  the site background. If it looks off, fall back to a modern near-white
  (`#ffffff` / `#fafafa`). Pick the one that looks most premium and commit to it.
- **Primary text / dark UI surface:** `#43464d` (use for dark buttons, footer,
  headings, and high-contrast text).
Define all of these as Tailwind v4 design tokens in `@theme` and reference tokens
everywhere — no hard-coded hex scattered in components.

### Typography:
- Headings/display: **Google Sans** (https://fonts.google.com/specimen/Google+Sans)
- Body/UI: **Inter**
- Strong type hierarchy: large confident hero headline, calm body text, tight
  letter-spacing on display, comfortable line-height on body.

---

## 3. BUTTON SYSTEM (match the reference exactly)
Recreate the button style from the reference image (a dark rounded pill/rounded-rect
"Start a Project" button with a lime-green rounded-square accent block on the left).
Replicate it **same-to-same**:
- **Shape:** large border-radius (rounded, pill-like rounded rectangle).
- **Surface:** solid dark charcoal (`#43464d` family), NOT a gradient.
- **Shine / glossy effect:** a subtle top highlight/inner light and a soft drop
  shadow beneath for a glossy, slightly 3D, tactile feel. Keep it classy, not toy-like.
- **Accent element:** the lime/green (`#d4f717`) rounded-square block sitting inside
  or beside the button on the left, with a small accurate icon (no background chip
  behind the icon itself).
- **Text:** white, bold, Google Sans, clean.
- Build reusable variants:
  - **Primary button** → glossy yellow/lime accent style as the main CTA.
  - **Secondary button** → matching geometry and gloss, lower emphasis (dark or
    outline/ghost variant) but visually part of the same family.
- Include hover, active, focus-visible, and disabled states with smooth Framer
  Motion micro-interactions (press scale, gentle highlight shift). Keep the
  roundness, shine, and gloss **identical** across all buttons for consistency.

---

## 4. SITE STRUCTURE & PAGES
Multi-page site, App Router, shared layout (header + footer), shared design tokens.

1. **Home (`/`)**
   - **Hero (centered content, Framer-style):** product name "Dealora", a confident
     one-line headline, short supporting subtext, primary + secondary buttons,
     and a prominent centered search bar to find a brand/coupon.
   - **Featured / trending deals** grid of coupon cards.
   - **Browse by category** (e.g. AI Tools, Developer Tools, Productivity, Design).
   - **Logos strip** of supported brands (real logos, no backgrounds).
   - **Trust/section** explaining verified coupons.
2. **All Deals (`/deals`)** — searchable, filterable grid (by category, verified,
   newest). Client-side filter + search.
3. **Brand page (`/brand/[slug]`)** — all coupons for one company (e.g. `/brand/cursor`),
   with the brand logo, description, and its deals.
4. **Deal detail (`/deal/[slug]`)** — full deal info, code reveal/copy, terms,
   verified badge, expiry, "Go to store" external CTA.
5. **About (`/about`)** and **Contact (`/contact`)**.
6. **404** custom page on-brand.

### Coupon Card (core component) must include:
- Real brand logo (no background)
- Brand name + short deal title/description
- Discount value (e.g. "30% OFF", "$20 credit")
- **Verified badge** (real verified mark) when verified
- Expiry date / "Ends soon" state
- **Copy code** button (click → copies to clipboard → toast confirmation),
  or "Reveal & copy" interaction for code-gated deals
- An external "Visit / Redeem" link button (open in new tab, `rel="noopener"`)
- Subtle hover lift (Framer Motion), no gradients.

---

## 5. DATA MODEL (`lib/content.ts`)
Create typed structures so I can easily add new coupons later. Example shape:




Seed it with the brands I listed (Perplexity, Cursor, Zapier, v0, Kiro, Lovable,
Base44, Emergent AI) plus placeholders, and write clear inline comments showing me
exactly where and how to paste/add a new coupon.

---

## 6. SEO & PERFORMANCE (do this properly — not an afterthought)
Treat SEO as a first-class requirement, equal to or better than top promo sites:
- Next.js **Metadata API** per route: unique `title`, `description`, canonical URL.
- **Open Graph + Twitter cards** for every page; dynamic OG images for brand/deal
  pages if feasible.
- **Structured data (JSON-LD):** `Organization`/`WebSite` on home, and
  `Offer`/`Product` (or `Coupon`-appropriate schema) on deal pages so coupons can
  be eligible for rich results.
- `sitemap.xml` (dynamic, includes all brand/deal routes) and `robots.txt`.
- Semantic HTML5 (`header`, `main`, `nav`, `section`, `article`, `footer`), correct
  heading hierarchy (one `h1` per page), descriptive `alt` text on all logos.
- Fast Core Web Vitals: optimized fonts (next/font), `next/image`, lazy-loading,
  minimal client JS, no layout shift.
- Clean, human-readable URLs (`/brand/cursor`, `/deal/cursor-pro-30-off`).
- Accessibility: WCAG AA contrast (mind the bright yellow/lime — ensure text
  contrast passes), keyboard-navigable, visible focus states, ARIA where needed.

---

## 7. FOOTER (must be unique & modern)
Design a distinctive, premium footer (not a boring link row). Use the dark
`#43464d` surface for contrast against the light page. Include:
- Dealora wordmark/logo + one-line tagline
- Organized link columns (Categories, Company, Legal, Popular brands)
- A subtle newsletter/email capture input styled in the brand button language
- Small print, copyright, and accurate links
Keep it clean, structured, and distinctly "designed" — a footer people remember.

---

## 8. CODE QUALITY & DELIVERABLES
- Modular, reusable components (`components/ui/*` for primitives like Button, Badge,
  Card, SearchInput, Toast).
- Shared design tokens; no magic numbers or stray hex codes in components.
- Fully responsive (mobile-first), tested across breakpoints.
- Type-safe throughout; no console errors; passes lint.
- Include a short `README.md`: how to run, where data lives, how to add a coupon.
- Sensible folder structure (`app/`, `components/`, `lib/`, `public/logos/`).

---

## 9. DEFINITION OF DONE
The result must look and feel like a real, funded company's product site:
premium, minimal, trustworthy, fast, SEO-strong, with a flawless glossy button
system matching the reference, the exact color palette, Google Sans + Inter
typography, centered Framer-style hero, real brand logos and a real verified
badge, zero gradients, zero emojis, and zero cliché icons. Polished to a level a
senior designer would sign off on.
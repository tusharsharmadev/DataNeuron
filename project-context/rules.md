# DataNeuron Website — rules.md

**Load this file and `memory.md` in full before any implementation. Do not paraphrase or skim them — read every section.**
**Ponytail (github.com/DietrichGebert/ponytail) is injected on every session via the Antigravity/Gemini-CLI plugin path. Its core law overrides your instincts when they conflict: build the simplest thing that satisfies the requirement, nothing ahead of need, no speculative abstraction.**

---

## 0. Project identity

- Product: DataNeuron — no-code AI Studio (data curation, fine-tuning, RAG, agentic orchestration) for ML engineers and Heads of AI at finance, legal, and healthcare companies.
- This repo builds the **marketing/GTM website only**. It is not the product app. No auth, no user accounts, no persisted app state — this is a content site.
- Deployment/hosting is **explicitly out of scope** for this repo and this agent. Do not add hosting config, CI/CD, Vercel/Netlify config files, or Docker anything, even if it seems convenient. That decision happens elsewhere.

---

## 1. Stack (locked — do not substitute)

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 15, App Router, TypeScript | SSR/SSG required for SEO/AEO/GEO — never ship a client-only SPA for this site |
| Styling | Tailwind CSS + shadcn/ui | matches every referenced component library's base |
| Micro-interactions | Motion Primitives, Animate UI, KokonutUI, React Bits, Skiper UI (`react-three-fiber` + `drei`, no more) — use as-is, don't reinvent | already vetted, React-native |
| Scroll | GSAP + ScrollTrigger, Lenis (smooth scroll) | industry-standard pairing, best-documented for agentic codegen |
| Animation primitives | Motion (Framer Motion), Anime.js where GSAP is overkill | |
| Charts / data-viz | Bklit (shadcn-registry, D3-based) — evals/dashboard sections only | |
| Fonts | Inter or Space Grotesk as placeholder for the wordmark's geometric sans — **swap the moment a real font file is provided, treat as unconfirmed until then** | |

Do not add a CMS, headless or otherwise. Content is fixed and small (20 pages). See §3.

---

## 2. File structure

```
dataneuron-website/
├── AGENTS.md                     # pointer file: "read rules.md + memory.md before any task"
├── rules.md                      # this file
├── memory.md                     # living knowledge graph — update after every session
├── website-sitemap.md            # source of truth for routes — do not invent new routes
├── website-content.md            # source of truth for copy — verbatim, see §3
├── app/
│   ├── layout.tsx                # header, footer, Lenis provider, font, metadata defaults
│   ├── page.tsx                  # Home
│   ├── globals.css               # Tailwind base + design tokens as CSS vars
│   ├── platform/
│   │   ├── llm-studio/page.tsx
│   │   ├── data-curation/page.tsx
│   │   ├── fine-tuning/page.tsx
│   │   ├── model-management/page.tsx
│   │   ├── toolbook/page.tsx
│   │   └── multi-agent-systems/page.tsx
│   ├── partners/netapp/page.tsx  # PRIORITY — currently 404s live, fix routing here
│   ├── solutions/
│   │   ├── customer-support-cx/page.tsx
│   │   ├── public-sector/page.tsx
│   │   ├── legal-compliance/page.tsx
│   │   └── financial-services-insurance/page.tsx
│   ├── resources/
│   │   ├── blog/
│   │   │   └── [8 slugs from sitemap]/page.tsx
│   │   ├── case-studies/
│   │   │   ├── d2c-retailer-support-automation/page.tsx
│   │   │   └── public-sector-policy-rag/page.tsx
│   │   └── guides/                # BACKLOG — sitemap placeholder only, do not build content, do not stub a fake page
│   ├── company/
│   │   ├── about/page.tsx
│   │   └── contact/page.tsx
│   ├── sandbox/page.tsx          # confirm real destination before wiring — see memory.md open questions
│   └── demo/page.tsx             # confirm real destination before wiring — see memory.md open questions
├── components/
│   ├── ui/                       # shadcn/ui primitives, unmodified
│   ├── motion/                   # thin wrappers around Motion Primitives / Animate UI / KokonutUI / Skiper UI
│   ├── charts/                   # Bklit-based, evals sections only
│   └── layout/                   # Header, Footer, Nav, MobileMenu
├── content/
│   └── [route-name].ts           # ONE typed content file per route, transcribed verbatim from website-content.md — see §3
├── lib/
│   └── seo.ts                    # generateMetadata + JSON-LD helpers (Article, FAQPage)
└── public/
    ├── dataneuron-logo.png       # copy from uploads, do not regenerate or trace it
    └── favicon, og-images
```

**Existing files** (already in project, read-only inputs): `website-sitemap.md`, `website-content.md`, the logo PNG.
**New files**: everything else in the tree above, plus `rules.md` / `memory.md` / `AGENTS.md` themselves.

---

## 3. Content rule (hard rule, not a preference)

Antigravity does not write or rewrite marketing copy on this project. All copy lives in `website-content.md`, already SEO-reviewed and humanized.

1. Before building any page's UI, first transcribe its section of `website-content.md` into `content/[route].ts` as a typed object — mechanically, verbatim, no paraphrasing, no "improving" a sentence while typing it out. This is a copy step, not a writing step.
2. Page components (`page.tsx`) import from `content/[route].ts` and render it. They do not contain freehand marketing prose.
3. Any `[TK: ...]` marker in the source stays as a visible TODO in code (`// TODO(TK): <what's missing>`) and renders nothing fake in its place — no placeholder logo, no invented quote, no invented number, no fabricated customer name. If a section can't render without the missing asset (e.g. the NetApp diagram), leave the section out and log it in `memory.md`, don't stub in a generic icon and call it done.
4. SEO title/meta description/keyword theme per page comes directly from the SEO block at the top of that page's section in `website-content.md`. Do not write new metadata.
5. The three GEO/FAQ candidates listed at the bottom of `website-content.md` get built as actual `FAQPage` JSON-LD blocks (via `lib/seo.ts`), not just prose.

---

## 4. Design tokens

```css
--color-ink: #101317;      /* near-black, primary text, dark surfaces */
--color-primary: #048BA8;  /* teal — primary CTA, links, active states */
--color-primary-dark: #036073; /* hover/pressed */
--color-accent: #6FC3D4;   /* light cyan — highlights, chart accents, gradients */
--color-grey: #666666;     /* secondary text */
--color-white: #FFFFFF;
```

- Logo is monochrome (black on white) — never recolor the mark itself. It sits on white or `--color-ink` backgrounds only; if a colored background is unavoidable, use a white/reversed lockup, don't tint the icon.
- Corner radius: match the logo's geometric precision — small radius (4–6px) on cards/buttons, not the soft 16px+ rounded look. This is an inference from the mark, not confirmed brand doctrine — flag if a real brand doc later contradicts it.
- Contrast check before shipping any text-on-color combo: `#048BA8` on white passes AA for large text/UI only, not small body text — use `--color-ink` for body copy, reserve the teal for headings, links, and CTAs.

---

## 5. Motion & scroll rules

Direction confirmed: **restrained, premium, not spectacle.** Concretely:

- Default animation vocabulary: opacity + transform (translate/scale) only. No animating `width`, `height`, `top`, `left`, or layout-triggering properties — kills scroll performance.
- One scroll-driven "moment" per section max. Don't stack three separate reveal effects on one viewport.
- 3D/WebGL (React Three Fiber) is reserved for the Home hero only, unless a later page explicitly earns it. Lazy-load it (`next/dynamic`, `ssr: false`) so it never blocks first paint or affects blog/solution pages that don't need it.
- Every animation respects `prefers-reduced-motion: reduce` — provide a static fallback, not just a shorter duration.
- Lenis smooth scroll wraps the whole app once, in `layout.tsx` — don't re-initialize per page.
- Cap: no more than 2 GSAP ScrollTrigger instances active in viewport simultaneously on any breakpoint below 768px width — mobile scroll jank is the most common way "premium" sites fail on the actual devices most visitors use.

---

## 6. Accessibility guardrails

- WCAG AA minimum. Keyboard nav must reach every interactive element, visible focus states required (don't strip default outlines without replacing them).
- All images/icons need alt text; decorative motion elements get `aria-hidden`.
- Heading hierarchy per page must match the H1/H2 structure already defined in `website-content.md` — don't reorder for visual reasons.

## 7. Security guardrails

- No API keys, tokens, or secrets in client-side code or `NEXT_PUBLIC_*` env vars unless genuinely meant to be public.
- Contact/demo forms: server-side validation and sanitization on every field, honeypot field for spam, no PII stored beyond what the form explicitly asks for.
- Set a Content-Security-Policy header; no inline `<script>` from untrusted sources — all the animation libraries above are npm packages, not CDN `<script src>` tags.
- Generate `robots.txt` and `sitemap.xml` programmatically from `website-sitemap.md`'s route list — don't hand-write and let them drift out of sync.

## 8. Performance budgets

- Core Web Vitals targets: LCP < 2.0s, INP < 200ms, CLS < 0.05 — non-negotiable given SEO is a stated goal, not aspirational.
- Images via `next/image` only, no raw `<img>`.
- Code-split by route (Next.js does this by default — don't fight it with unnecessary `'use client'` at the layout root).
- 3D/WebGL bundle must be dynamically imported, never in the main bundle.

---

## 9. Explicit don'ts

- Don't add pages, routes, or nav items not in `website-sitemap.md`.
- Don't fill a `[TK: ...]` marker with a plausible-sounding number, name, or quote.
- Don't add a CMS, database, or backend beyond a form-submission endpoint.
- Don't touch deployment/hosting — not in scope for this repo.
- Don't change the five hex values or invent new brand colors without flagging it first.
- Don't build `/resources/guides` — it's backlog, sitemap placeholder only.
- Don't reach for Vue, TresJS, or Inspira UI — stack is locked to §1.

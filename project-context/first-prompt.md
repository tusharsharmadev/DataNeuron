Read rules.md and memory.md in full before touching anything. Ponytail principles apply: simplest solution that satisfies the requirement, no speculative abstraction.

TASK — Phase 0: scaffold + Home page only.

1. Init Next.js 15, App Router, TypeScript, Tailwind, ESLint.
2. Install shadcn/ui, GSAP + ScrollTrigger, Lenis, Motion (Framer Motion), @react-three/fiber + drei. Use each library's own current docs for exact package names/versions, don't guess.
3. Set design tokens from rules.md §4 as CSS vars in globals.css and in the Tailwind theme.
4. Build shared layout: Header (logo + nav, structure from website-sitemap.md), Footer, Lenis provider wrapping the whole app in layout.tsx, default page metadata.
5. Transcribe the HOME section of website-content.md into content/home.ts, verbatim, per rules.md §3. Do not paraphrase while typing it.
6. Build the Home page only, from content/home.ts: hero (dual CTA, equal weight), three-pillar "Why DataNeuron" section, six-card platform strip, proof section, closing statement. Leave the closing quote as a visible TK, no placeholder quote.
7. Motion: opacity/transform-only scroll reveals per rules.md §5, one reveal moment per section, respect prefers-reduced-motion. 3D hero element is the only place @react-three/fiber is used on this page, lazy-loaded (ssr: false).
8. Before ending the session: update memory.md — flip Home to "Built" in the status table, log any new decisions in the Decision Log.

Do not start any other route. Do not add hosting/deployment config. Do not write new marketing copy — flag anything missing instead of inventing it.

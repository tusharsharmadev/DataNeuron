# DataNeuron Website — memory.md

**This is the project's knowledge graph. Read it fully before starting any task. Update it fully after finishing any task — new decisions, new open questions, and the status table below. Don't skip this because a change felt small.**

**Update discipline:** append to the Decision Log, never edit past entries (correct forward with a new dated entry instead). Keep the Status Table as the single source of truth for "what's built" — if you build a page, flip its row before ending the session.

---

## Project snapshot

- Building: DataNeuron marketing/GTM website (Next.js 15, App Router, TypeScript, Tailwind, shadcn/ui).
- Not building: the product app, deployment/hosting, a CMS.
- Content source of truth: `website-content.md` (verbatim, see `rules.md` §3). Route source of truth: `website-sitemap.md`.
- Brand tokens: `#101317` ink, `#048BA8` primary teal, `#036073` primary-dark, `#6FC3D4` accent cyan, `#666666` grey. Logo is monochrome, don't recolor it.
- Design direction: restrained, premium micro-interactions, scroll-driven reveals. Not heavy 3D spectacle — 3D reserved for the Home hero only.

---

## Status table

| Route | Status | Notes |
|---|---|---|
| `/` (Home) | Not started | Dual-path CTA: sandbox + demo, equal weight |
| `/platform/llm-studio` | Not started | Hub page |
| `/platform/data-curation` | Not started | |
| `/platform/fine-tuning` | Not started | |
| `/platform/model-management` | Not started | |
| `/platform/toolbook` | Not started | |
| `/platform/multi-agent-systems` | Not started | |
| `/partners/netapp` | Not started | **PRIORITY** — 404s on live site, fix routing |
| `/solutions/customer-support-cx` | Not started | Grounded case, real anonymized deployment |
| `/solutions/public-sector` | Not started | Grounded case, real anonymized deployment |
| `/solutions/legal-compliance` | Not started | Capability-led, no customer named |
| `/solutions/financial-services-insurance` | Not started | Capability-led, no customer named |
| `/resources/blog/*` (8 posts) | Not started | See website-content.md §6 for all 8 |
| `/resources/case-studies/d2c-retailer-support-automation` | Not started | Company name/logo pending permission — TK |
| `/resources/case-studies/public-sector-policy-rag` | Not started | Agency name pending permission — TK |
| `/resources/guides` | Backlog | Not building — sitemap placeholder only |
| `/company/about` | Not started | |
| `/company/contact` | Not started | |
| `/sandbox` | Not started | Destination unconfirmed — see open questions |
| `/demo` | Not started | Destination unconfirmed — see open questions |

---

## Open questions (blocking or semi-blocking)

1. `/sandbox` and `/demo` — do these link out to the existing live product/booking flow, or does this repo need to build the landing page shell for them? Not specified in sitemap or content file.
2. "Start free with company account" CTA — confirmed instant (no manual approval queue) for company-domain signups, or does it still route through review? Affects whether the CTA copy over-promises.
3. Real font file for the wordmark — currently placeholder (Inter/Space Grotesk). Confirm before final polish pass.
4. `/partners/netapp` diagram asset — flagged TK in content file, no visual exists yet. Section ships without it until provided.

## Known gaps in content (intentional, not to be filled by the agent)

- Home closing section: real founder/customer quote — TK.
- Both case studies: company/agency name, logo — TK.
- Legal & Financial Services solution pages: explicitly capability-led, no case study exists yet — do not imply one.

---

## Decision log

**[Session 1]** Stack: Next.js 15 App Router + TypeScript + Tailwind + shadcn/ui, over Vue/Nuxt. Reasoning: every scoped component library (Motion Primitives, Animate UI, KokonutUI, React Bits, Skiper UI, Bklit) is React-native; React Three Fiber ecosystem deeper than TresJS for scroll-linked 3D; better-documented stack means fewer hallucinated APIs from the coding agent.

**[Session 1]** Deployment/hosting removed from scope entirely — not this repo's concern.

**[Session 1]** Content generation removed from Antigravity's responsibility — all copy comes verbatim from `website-content.md`, transcribed into typed `content/*.ts` files before any UI work, never hand-authored in JSX.

**[Session 1]** Architecture/TRD/Security-as-separate-docs collapsed into `rules.md` per founder's instruction — single ruleset file plus this memory file, no sprawl.

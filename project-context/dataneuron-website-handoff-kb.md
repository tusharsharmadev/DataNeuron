# DataNeuron Website Project — Handoff Knowledge Base

Paste this as the first message (or Project instructions) in a new Kimi AI / ChatGPT Project. It carries the full decision history so the new assistant doesn't re-litigate settled calls. Attach the files listed in §8 alongside it.

---

## 1. Project goal

Build a premium, scroll-animated, AI/ML-themed marketing website for **DataNeuron** — a no-code AI Studio (data curation, LLM fine-tuning, RAG, agentic orchestration) targeting ML engineers and Heads of AI at 200–2,000 person finance, legal, and healthcare companies. Goal: outperform competitors on design, SEO, AEO (answer-engine optimization), and GEO (generative-engine/AI-citation optimization). Implementation is done via **Antigravity** (Google's agentic IDE).

---

## 2. Operating framework — recommend the new assistant adopt this

The founder set these ground rules for how the assistant should work on this project. Worth keeping if continuing in Kimi/ChatGPT:

- **Identify domain first** (Product / Marketing / Engineering / etc.) before answering — flag if a question spans more than one.
- **Reason, don't agree.** Treat every input as a claim to pressure-test, not a fact to accept. State gaps before answering. If you agree, say why in one line and move on — don't pad it.
- **Anti-hallucination:** never state a number, date, name, or tool capability that isn't verified. Label Fact / Inference / Opinion when precision matters. Search for anything that could be current-state-dependent (tool features, competitor moves) rather than answering from training data.
- **Complex-task protocol:** for multi-part tasks, list phases up front, mark each sequential or parallel, work phase by phase, stop and ask when a phase needs founder input rather than assuming.
- **Response style:** short, direct, bullets over paragraphs, no restating the question, no padded openers.
- **Escalate** anything with legal/financial/irreversible risk instead of deciding on the founder's behalf.

---

## 3. Company context (brief — full detail lives in the founder's separate DataNeuron knowledge base docs, not reproduced here)

- **Positioning (locked):** "The fastest way for ML engineers to go from raw private data to a deployed AI — no infrastructure code required."
- **Secondary hook:** "Evals aren't optional. Neither is knowing where your data lives."
- **ICP:** ML Engineer / Head of AI at a 200–2,000 person company in finance, legal, or healthcare. Enterprise buyer (CTO/VP Eng) is a separate, existing sales-assisted motion — not this website's primary target.
- Product is live (not pre-launch) — never use "coming soon" framing.
- A known, separate blocker exists in the product itself: the free-signup approval gate historically took 1–2 business days. The website now points to "Start free with company account," which is meant to bypass that — **not independently confirmed as instant; flagged as an open question below.**

---

## 4. Decision history (condensed, in order — so the reasoning isn't re-litigated)

1. **Initial ask:** 8 planning docs (architecture, UI/UX, brand, TRD, sitemap, security, implementation plan, rules), competitor 3D-scroll research, Antigravity + ponytail (github.com/DietrichGebert/ponytail) injection, zrok/ngrok for deployment.
2. **Pushback given:** zrok/ngrok are dev tunnels, not production hosts — wrong tool for an SEO-dependent site. The reference library "Inspira UI" is Vue-only while every other referenced library (Motion Primitives, Animate UI, KokonutUI, React Bits, Skiper UI, Bklit) is React-only — a framework conflict. No real DataNeuron brand guideline existed, only a scrape of the live site's colors. Heavy 3D/WebGL scroll spectacle is a pattern more associated with creative agencies than enterprise B2B AI infra sites (the actual scraped competitors — Scale AI, Snorkel AI — skew minimal, not spectacle-heavy).
3. **Founder resolved:** removed deployment/hosting from scope entirely. Chose Vue over React (initial reasoning given: "better and more flexible" for 3D scroll — **this specific technical claim was corrected**, see next point). Supplied real brand colors and logo file. Confirmed restrained, premium micro-interactions over spectacle. Changed CTA to "Start free with company account."
4. **Correction given:** Vue has no inherent 3D-scroll performance advantage over React — smoothness comes from Three.js/GSAP/Lenis, which work equally well in both. The real cost of switching to Vue was losing all 5 React-only reference libraries. Proceeded with Vue anyway at that point (founder's call), substituting verified Vue-native equivalents: Nuxt 3, TresJS (Vue's R3F equivalent), Inspira UI, Vue-Chrts/Unovis.
5. **Scope changed again:** founder dropped the 8-doc structure — decided TRD/security/architecture/guardrails don't need separate files, fold into one `rules.md`. Founder also revealed that **content (all page/blog copy) was written externally, not by Antigravity** — because "Antigravity cannot be trusted with generating SEO-rich, humanized content." Two files were uploaded: `website-sitemap.md` (full route tree + content map) and `website-content.md` (full page/blog/case-study copy, SEO metadata, and explicit `[TK: ...]` markers for anything not yet real — founder was explicit these should never be filled with invented data).
6. **Stack re-opened, then finally locked:** founder asked for a final call between Vue and Next.js based purely on which is better for "restrained, premium micro-interactions and scroll-driven reveals." **Final decision: Next.js (React).** Reasoning: (a) every scoped component library is React-native, zero porting; (b) React Three Fiber's ecosystem for scroll-linked 3D is deeper than TresJS; (c) the practical reason — an agentic coding tool produces more reliable code on a better-documented stack, meaning fewer hallucinated APIs from Antigravity specifically.

**This is the point of truth: stack is Next.js, not Vue. If any earlier context implies Vue, it's superseded.**

---

## 5. Current locked decisions (state, not history)

- **Stack:** Next.js 15, App Router, TypeScript, Tailwind CSS, shadcn/ui.
- **Scroll/motion:** GSAP + ScrollTrigger, Lenis (smooth scroll), Motion (Framer Motion), Anime.js where needed.
- **Micro-interaction components:** Motion Primitives, Animate UI, KokonutUI, React Bits, Skiper UI — use as-is.
- **3D:** React Three Fiber + Drei, Home hero only, lazy-loaded, not used elsewhere unless a page explicitly earns it.
- **Charts/data-viz:** Bklit (shadcn-registry, D3-based), evals/dashboard sections only.
- **Brand colors:** `#101317` (ink), `#048BA8` (primary teal), `#036073` (primary-dark/hover), `#6FC3D4` (accent cyan), `#666666` (grey), plus white. Logo is monochrome black-on-white — never recolor the mark itself.
- **Typeface:** placeholder Inter or Space Grotesk for the wordmark's geometric sans — unconfirmed, swap when a real font file arrives.
- **Content rule:** all copy comes verbatim from `website-content.md`. It gets transcribed into typed `content/[route].ts` files before any UI is built — never hand-authored in JSX, never paraphrased "while typing it out." `[TK: ...]` markers stay as visible TODOs in code; nothing fake fills the gap.
- **Routes:** from `website-sitemap.md` only. Don't add pages not in that tree. `/resources/guides` is backlog — sitemap placeholder, not to be built yet.
- **Deployment/hosting:** completely out of scope for this workstream.
- **Design direction:** restrained, premium, not spectacle. Opacity/transform-only animations, one scroll "moment" per section max, `prefers-reduced-motion` respected everywhere, mobile scroll performance treated as a hard constraint (max 2 concurrent ScrollTrigger instances below 768px).
- **Priority page after Home:** `/partners/netapp` — currently 404s on the live site, content file marks it a priority rebuild.

---

## 6. Open questions (unresolved — ask the founder, don't guess)

1. Do `/sandbox` and `/demo` link to the existing live product/booking flow, or does this repo need to build landing-page shells for them?
2. Is "Start free with company account" genuinely instant for verified company domains, or does it still route through the same manual review queue, just gated by email domain? Affects whether the CTA copy over-promises.
3. Real wordmark font file — still a placeholder guess.
4. `/partners/netapp` technical diagram — flagged `[TK]` in content, no asset exists; page ships without that section until provided.
5. No pricing page and no competitor-comparison pages (vs Snorkel AI / Scale AI / Weights & Biases) exist in the current sitemap, even though the founder's own June 2026 PLG brief calls for both. Not blocking, but worth a conscious decision on whether/when to add them.

---

## 7. Verified facts worth keeping (so the next assistant doesn't re-verify or get these wrong)

- **Antigravity** — Google's agent-first coding IDE (launched Nov 2025), Editor + Agent Manager views, runs multiple agents in parallel, produces "Artifacts" (task lists, implementation plans, screenshots) as its native output format — write prompts as task lists, not prose walls.
- **ponytail** (github.com/DietrichGebert/ponytail) — real, MIT-licensed, large community following. A ruleset that forces AI coding agents toward the simplest solution that satisfies the requirement (YAGNI discipline). Auto-loads via `AGENTS.md` convention on supported tools; inject every session.
- **TresJS** — real, mature, is Vue's equivalent of React Three Fiber (declarative Three.js via Vue components, has a Nuxt module). Was the correct Vue-path choice if Vue had been kept — not used in the final Next.js decision, kept here for the record.
- **Kimi AI** has "Kimi Projects" — persistent workspaces with reference files, chats, and project-specific instructions, functionally similar to ChatGPT Projects.
- **ChatGPT Projects** file caps (as of mid-2026): 5 files on Free, ~20–25 on Plus, 40 on Pro/Business/Enterprise. This handoff needs roughly 8 files (see §8) — fits any paid tier, tight on Free.

---

## 8. Files to attach alongside this document

| File | Purpose |
|---|---|
| `website-sitemap.md` | Full route tree + per-page content map. Source of truth for what pages exist. |
| `website-content.md` | Full page/blog/case-study copy, SEO metadata, `[TK]` markers. Source of truth for all text — never rewritten. |
| `rules.md` | The single locked ruleset: stack, file structure, content rule, design tokens, motion rules, accessibility, security, performance budgets, explicit don'ts. |
| `memory.md` | Living status table (which pages are built) + decision log + open questions. Must be read before, and updated after, every implementation session. |
| `AGENTS.md` | Short pointer file: read `rules.md` + `memory.md` + apply ponytail before any task. |
| `first-prompt.md` | The exact first prompt already handed to Antigravity (scaffold + Home page). Useful for the new assistant to see the established prompting style. |
| `dataneuron-logo.png` | The actual logo file — monochrome mark + wordmark. |
| This document | Full reasoning trail and current locked state. |

---

## 9. How to set this up in Kimi AI or ChatGPT

1. Create a **Project** (Kimi: "Kimi Projects" — new Project from the home page. ChatGPT: "Projects" from the sidebar). Don't just start a regular chat — a Project keeps the files and instructions attached across every future conversation on this build.
2. Upload all 8 files from §8 into the Project's file store.
3. Paste this document's content into the Project's **instructions/system prompt field** if there's room, or as the very first message in the Project's first chat if the instructions field is short. Either works — the goal is that every new chat inside the Project starts with this context already loaded.
4. Open a new chat inside that Project and start with something like:

   > "Confirmed context above. Current status: [check memory.md's status table for what's actually built by now]. Next task: [say what you want done]."

5. If the assistant ever proposes reopening the Vue-vs-Next.js decision, points at zrok/ngrok for hosting, or suggests Antigravity write new marketing copy — that's a sign it didn't fully absorb this document; re-paste §4 and §5.

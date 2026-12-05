# Feature: Advent Calendar — Gospel of Luke (calendario-adviento-lucas)

Objective: A beautiful Spanish-language advent calendar web app (Next.js 15 + TS + Tailwind v4) that opens one chapter of the Gospel of Luke per day (Dec 1–24), with a final surprise on day 24, deployable to Vercel.
Branch: `main` (greenfield repo) · Delivery strategy: single initial delivery as work-unit commits on `main`; push/deploy to Vercel is the user's step · Test runner: none (greenfield static content site) — verification via `next build` + browser GUI walkthrough.

> Engram mirror `odd/calendario-adviento-lucas/tasks`: **PENDING** — `mem_*` tools are unavailable in this session; this file is the only tracking copy.

## Specs

- S1 (verbatim): "quiero que desarrolles un calendario de adviento que cada día se abre y te un capitulo del libro de lucas como son 24 captirulos" → 24 days, each day opens one chapter of Luke (chapters 1–24, one per day, in order).
- S2 (verbatim): "quiero se vea bonito y a su vez si puedes ponerle graficos y que te sea bonito de leer para que cada dia vuelvas" → beautiful visual design with graphics/illustration (SVG scenes, starry sky, snow), and a comfortable, inviting reading experience that motivates daily return.
- S3 (verbatim): "y al final quizas tenga una sorpresa" → a surprise at the end, on day 24 (after the last chapter).
- S4 (verbatim): "esto lo subiremos a vercel asi que usa las tecnologias para subirlo" → Vercel-ready: Next.js (Vercel-native), zero-config deploy, README with deploy steps in Spanish.
- S5 (assumptions, marked): Spanish UI; Reina-Valera 1909 text (public domain — licensing-safe choice); date-gating by visitor's local time, Dec 1–24; free-reading mode outside December and via `?libre` query param; progress persisted in localStorage only.

## Tasks

- T1 (S4) — Scaffold Next.js 15 + TS + Tailwind v4 + git repo — route: inline — status: done — commit: `feat: scaffold Next.js 15 + TypeScript + Tailwind v4`
- T2 (S1) — Fetch Luke 1–24 (RVR1909) into `src/content/luke/luke-N.json` + chapter metadata — route: inline — status: done — commit: `feat: add Luke 1-24 text (RVR1909) and chapter metadata`
- T3 (S2) — Design system + home: starry sky, snowfall, 24 advent doors (shuffled), progress bar — route: inline — status: done — commit: `feat: advent calendar home with animated doors and starry sky`
- T4 (S1,S2) — Reading pages `/dia/[n]`: typeset chapter, date gate, read tracking, prev/next — route: inline — status: done — commit: `feat: reading pages with date gate and read tracking`
- T5 (S3) — Day-24 surprise: full-screen overlay, nativity scene SVG, gold confetti, 24-day journey recap, share — route: inline — status: done — commit: `feat: day 24 surprise overlay with nativity scene and confetti`
- T6 (S4) — README (ES) with Vercel steps, sitemap/robots, final verification — route: inline — status: done — commit: `docs: add Spanish README with Vercel deploy steps`

## Log

- L1 (2026-12-05, user request verbatim): "ok  quiero que desarrolles un calendario de adviento que cada día se abre y te un capitulo del libro de lucas como son 24 captirulos quiero se vea bonito y a su vez si puedes ponerle graficos y que te sea bonito de leer para que cada dia vuelvas y al final quizas tenga una sorpresa, esto lo subiremos a vercel asi que usa las tecnologias para subirlo"
- 2026-12-05: Workspace empty; Node v26.2.0, npm 11.13.0, git 2.42 available on Windows (Git Bash). Task classified large (content + design + deploy config would not survive compaction) → this tracking doc created; Engram mirror pending (no mem_* tools in session).
- 2026-12-05 T1: Scaffold written manually (deterministic, no create-next-app prompts). Pinned `next ^15.1.0`, `react ^19`, `tailwindcss ^4`. git initialized; work-unit commits on `main` (greenfield repo, main is the delivery branch).
- 2026-12-05 T2: Source probing → getbible.net v2 API exposes `rvr1909` (Reina-Valera 1909, public domain). `scripts/fetch-luke.mjs` fetched all 24 chapters (`api.getbible.net/v2/rvr1909/42/{n}.json`), normalized to `{chapter, verses:[{v,t}]}`, wrote `src/content/luke/luke-1..24.json`. Verse-count validation passed for all 24 chapters against canonical counts (80,52,38,44,39,49,50,56,62,42,54,59,35,35,32,31,37,43,48,47,38,71,56,53). Sample read of Luke 2:1-14 confirmed Spanish RVR1909 text quality. Text cleanup: none needed beyond trim.
- 2026-12-05 T3–T5: Implemented design system (night/gold palette, Cormorant Garamond + Lora), StarrySky (seeded, hydration-safe), Snowfall (canvas, respects prefers-reduced-motion), 24 doors with seeded shuffle, date logic (Dec gating + offseason free reading + `?libre`), reading pages with gate/lock overlay, read tracking (localStorage), surprise overlay for day 24 (nativity SVG scene, gold confetti, journey recap, share). Verification tier: writer self-verification — `next build` green; GUI walkthrough via browser (home, day open/locked states, reading, surprise). No high-risk item (greenfield, no existing consumers, no server data) → no independent verifier per Delegated Verification Gate.
- 2026-12-05 T6: README (es) with Vercel deploy steps (CLI + GitHub import), robots.ts + sitemap.ts (NEXT_PUBLIC_SITE_URL env override), app icon. Pending: user push/deploy.
- 2026-12-05 Verification (writer self-verification, medium tier — no high-risk item: greenfield, no existing consumers, no server-side data; verifier not required by the Delegated Verification Gate):
  - `next build` green: 31 static routes (/, 24 × /dia/[n], 404, icon.svg, robots.txt, sitemap.xml), ~107 kB First Load JS.
  - HTTP: /dia/99, /dia/0, /dia/abc → 404; /sitemap.xml, /robots.txt, /icon.svg → 200.
  - Browser GUI walkthrough (production server, 1280×900 and 390×844): home hero + 24 doors; Dec-5 gating shows days 1-5 open and a correct "Faltan 1 día" lock card on day 6; `?libre` opens day 24; "Marcar como leído" persists to localStorage and drives the home progress bar (1/24) and the ✓ chip on day 2's door; day-24 surprise overlay renders the framed nativity scene, quote, 24-icon recap, share button, and gold confetti.
  - Two visual defects found and fixed during walkthrough: (1) door buttons were inline-block and shrank to content width (~60px inside 153px grid cells) — fixed with `width: 100%` on `.door`; (2) nativity scene silhouettes were invisible against the dark backdrop — fixed by giving the scene its own lighter sky panel, frame border, and stronger value contrast. Verse numbers bumped from 0.62em to 0.68em for scannability.
  - Risk per change: none (greenfield; no existing behavior or consumers changed).

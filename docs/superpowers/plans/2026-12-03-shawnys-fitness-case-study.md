# Shawny's Fitness Case Study Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Shawny's Fitness to the portfolio as an eleventh `work: 'uiux'` case study — four images at the house sizes, a `myWorks2` entry, and the two external listings updated.

**Architecture:** Capture the live Vercel site with Playwright into a scratch folder, hand-build four standalone HTML boards against THE GRIND's tokens, render them with Playwright, export with sharp, then wire the entry. Part 1 covers brand and public site; part 2 covers the member app.

**Tech Stack:** Playwright (via `npx`, `channel: 'chrome'`), sharp (existing devDependency), hand-written HTML/CSS for the boards, Vue 3 + Vite for the portfolio itself.

**Spec:** [docs/superpowers/specs/2026-12-03-shawnys-fitness-case-study-design.md](../specs/2026-12-03-shawnys-fitness-case-study-design.md)

**House recipe:** [CASE-STUDY-IMAGES.md](../../../CASE-STUDY-IMAGES.md) — read before Task 2.

## Global Constraints

- Scratch work goes in `C:\Users\angul\AppData\Local\Temp\claude\2452ac9111252b07\ad411c60-1f11-46e2-a33a-408e3c167d0b\scratchpad\shawnys`. Only the four finished WebPs enter `src/`.
- Capture source: `https://shawnys-fitness-website.vercel.app/` (live, 200).
- Image sizes are fixed: square 710x512, side 960x682, boards 1600 wide. WebP caps at 16383px tall; split to a third board rather than compress.
- Export settings: square w710 q86, side w960 q84, boards w1600 q82, all `effort: 6`.
- Brand values, copied from `app/assets/css/main.css` — accent `#90FF02`, base `#1E1E1E`, ink `#141414`, surface `#242424`, surface-2 `#2C2C2C`, muted `#8C8C8C`, faint `#5A5A5A`, lime-dim `#5B9E02`, line `rgba(255,255,255,0.10)`, line-strong `rgba(255,255,255,0.18)`.
- Fonts: Orbitron (logo/labels), Anton (headings), General Sans (body). Boards load them from the same CDNs `nuxt.config.ts` uses, and wait on `document.fonts.ready`.
- Counted values, not estimated: 18 exercises, **6 muscle groups** (`MUSCLES` is 7 chips: All, Chest, Back, Legs, Shoulders, Arms, Core), **5 equipment types** (`EQUIPMENT` is 6 chips: All, Barbell, Dumbbell, Machine, Bodyweight, Kettlebell), 9 routes, 4 dashboard sections, 6 components, 2 layouts.
- **Honesty copy — six disclosures.** Must appear as a panel early in part 1 and be echoed in the closing band: (1) Shawny's Fitness is a real gym in San Pedro, Hagonoy, Bulacan; (2) the site was **not commissioned** and the gym has not endorsed it; (3) the logotype is the gym's existing mark, not John's work; (4) the membership prices, the four coach certifications, the origin story and all six member testimonials are **invented placeholder copy**, not the gym's real ones; (5) all media is licensed stock (Pexels, Mixkit), none shot on site; (6) there is **no backend** — no auth, no persistence, no form delivery, no article pages, no progress charts.
- **Per-frame disclosure.** `split-works` cuts part 1 into five JPG chunks, so a panel in chunk 1 does not travel with a pricing frame in chunk 3. Every frame showing invented content repeats it in its own caption: the pricing frames, the certifications frame, each testimonial frame, the contact frame. The contact caption additionally states the details are the gym's real published ones and that there is no affiliation.
- Never claim affiliation, a client relationship, that photos show the gym or its members, that the logotype is John's, or that any invented figure is the gym's real one.
- What John's work *is*, and what the brand sheet may claim: the lime/ink colour scale, the Orbitron / Anton / General Sans pairing, `.swipe`, `.stroke`, `.eyebrow`, `.photo`, the component set, every screen.
- No AI attribution in any commit message or PR body.

## Review Focus

Failure modes the spec implies but no single build step naturally exercises:

1. **Part 2 exceeds 16383px.** It carries six section blocks plus build notes. Task 6 measures before export and splits to a third board if over; the entry would then need `imgContent3`, which `WorkDetails.vue` does not support — so splitting means re-balancing content across two boards instead.
2. **`AppLoader` not waited out.** Every capture would be a blank lime screen. Task 2's settle function waits for the loader to leave the DOM, and the task verifies by checking a known hero string is present.
3. **`.reveal` elements captured at `opacity: 0`.** The scroll pass must complete before any element screenshot or half the site photographs as empty boxes. Task 2 asserts `.reveal:not(.is-visible)` count is zero before shooting.
4. **The apostrophe in "Shawny's".** It appears in a JS template literal, a `<title>`, filenames and the JSON-LD `ItemList`. Filenames use `shawnys-fitness`, no apostrophe; display strings use a straight `'`. Task 7 greps for curly quotes before committing.
5. **The square reading as a dark rectangle in the grid.** The guide's core warning. Task 3 ends with a contact sheet of all eleven squares, judged together, not alone.
6. **A disclosure that gets separated from what it disclaims.** Covered by the per-frame caption rule in Global Constraints. Tasks 5 and 6 each end with a check that no frame showing invented content ships without its own caption — run against the rendered PNG, not the HTML source.

---

### Task 1: Scratch workspace and capture harness

**Files:**
- Create: `<scratch>/shawnys/capture.mjs`
- Create: `<scratch>/shawnys/shots/` (output dir)

**Interfaces:**
- Produces: `<scratch>/shawnys/shots/*.png` — a named PNG per frame, at `deviceScaleFactor: 2`. Later tasks reference these by filename.

- [ ] **Step 1: Create the scratch folders**

```bash
mkdir -p "<scratch>/shawnys/shots"
```

- [ ] **Step 2: Write `capture.mjs`**

A Playwright script launching `chromium.launch({ channel: 'chrome' })` against `https://shawnys-fitness-website.vercel.app/`.

It must export a `settle(page)` that, in order: waits for `AppLoader` to leave (poll until the `.site-loading` class is off `<html>`, max 10s), runs the guide's incremental scroll pass at 75% of viewport height with 180ms dwell, returns to top, waits 700ms.

Section selection uses `main section:nth-of-type(n)` and the class names `.hero`, `.section`, `.section--ink`, `.cta-band` — **not `#id`**, which this project does not use.

The header is hidden with `page.addStyleTag({ content: 'header { visibility: hidden !important; }' })` for every shot except each page's hero.

- [ ] **Step 3: Verify the loader wait works**

Run: `node capture.mjs --probe`
Expected: prints the home hero's heading text, not an empty string. A blank result means the loader was still up.

- [ ] **Step 4: Verify the reveal pass works**

The probe also prints `document.querySelectorAll('.reveal:not(.is-visible)').length` after `settle`.
Expected: `0`.

- [ ] **Step 5: Commit**

Nothing to commit — scratch only. Note the probe output in the task log.

---

### Task 2: Capture the site

**Files:**
- Modify: `<scratch>/shawnys/capture.mjs`

**Interfaces:**
- Consumes: `settle(page)` from Task 1.
- Produces: the full shot set. Desktop 1440x900 and phone 390x844.

Frames required:

| Group | Frames |
|---|---|
| Home | hero (header visible), tempo marquee, benefits, programs, how-it-works, membership teaser, blog teaser, fuel bar, closing CTA |
| Pages | about x3, membership x3 (plan, pricing, FAQ), testimonials x4 (featured quote, story grid, footage), blog x3 (lead, filter chips, grid), contact x2 (form, business details) |
| Auth | `/login`, `/signup` — full viewport, `AuthShell` chrome |
| Dashboard | `/dashboard?tab=overview`, `?tab=library`, `?tab=builder`, `?tab=progress` |
| Dashboard states | library with a muscle filter active, library with an exercise modal open, builder with 3+ exercises added, builder with the unit toggle on lb, progress with logged entries |
| Error | a 404 URL |
| Phone | home hero, one marketing section, dashboard library, dashboard builder, login |

- [ ] **Step 1: Add the desktop pass**

Loop the nine routes. Hero shot keeps the header; every later shot hides it. Each section captured as an **element** screenshot, never `fullPage` — `fullPage` resizes the viewport and breaks every `vh`-based block.

- [ ] **Step 2: Add the dashboard pass**

Navigate to each `?tab=` value directly. All four sections are `v-show`, so target the visible one: `page.$('section.stack:visible')` or filter by computed `display`.

- [ ] **Step 3: Add the interactive states**

Click a muscle filter chip; click an exercise card to open its modal; add three exercises in the builder and toggle kg→lb; add two progress entries. Screenshot after each.

- [ ] **Step 4: Add the phone pass**

390x844 context, scroll to each target, take **viewport** shots — one screenful per tile, not whole sections.

- [ ] **Step 5: Run the full capture**

Run: `node capture.mjs`
Expected: every frame in the table above exists in `shots/`, none zero-byte, none visibly blank. Open the folder and look.

- [ ] **Step 6: Capture individual cards for the collage**

Using the guide's ancestor-climb technique, tag and shoot: a benefit card, a program card, a pricing card, an FAQ row, a testimonial card, a blog post card, an exercise card, an exercise modal, a routine row, a progress row. Match lowercase when searching text.

---

### Task 3: The square — 710x512

**Files:**
- Create: `<scratch>/shawnys/square.html`
- Create: `<scratch>/shawnys/render.mjs`
- Create: `src/assets/img/works/squares/square-shawnys-fitness.webp`

**Interfaces:**
- Consumes: home hero, library grid and exercise modal frames from Task 2.
- Produces: `render.mjs` with `render(file, out, clip, scale)`, reused by Tasks 4–6.

- [ ] **Step 1: Build `square.html` at 1420x1024 (2x)**

Ground is lime `#90FF02` washed back toward white, so black device hardware reads against it — the guide's rule for a dark project. Two `#1E1E1E` blobs with asymmetric border radii bleed off opposite corners, roughly half off-canvas.

MacBook at left per the guide's geometry (`left: 14px; top: 110px; width: 396px`), hinge `width: 492px; margin-left: -48px`, `::after` notch. Screen carries the home hero.

Two iPhones at right, `rotate(7deg)`, overlapping: `.pA` the Exercise Library grid, `.pB` an exercise modal.

Shadows use `rgba(11, 18, 34, 0.32)`, not black.

- [ ] **Step 2: Write `render.mjs`**

Playwright, `deviceScaleFactor: 2`, `pathToFileURL`, `waitUntil: 'networkidle'`, `await page.evaluate(() => document.fonts.ready)`, 1200ms wait, then `page.screenshot({ path, clip })`.

- [ ] **Step 3: Render and export**

```bash
node render.mjs square.html shots/square.png 710 512 2
npx sharp ... # or a small sharp script
```
Export: `sharp(src).resize({ width: 710 }).webp({ quality: 86, effort: 6 })`
Expected: 20–30 KB.

- [ ] **Step 4: Build the contact sheet**

Compose all eleven squares (the ten existing in `src/assets/img/works/squares/` plus the new one) into one image and look at it.
Expected: the new tile reads as clearly as its neighbours, and does not go flat or dark. If it does, lighten the ground and re-render — do not proceed.

- [ ] **Step 5: Commit**

```bash
git add src/assets/img/works/squares/square-shawnys-fitness.webp
git commit -m "feat(works): add Shawny's Fitness square thumbnail"
```

---

### Task 4: The side image — 960x682

**Files:**
- Create: `<scratch>/shawnys/side.html`
- Create: `src/assets/img/works/content/shawnys-fitness-side-img.webp`

**Interfaces:**
- Consumes: the card set from Task 2 Step 6, plus phone frames.
- Consumes: `render(file, out, clip, scale)` from Task 3.

- [ ] **Step 1: Build `side.html` at 1920x1364 (2x)**

Plate at `width: 3240px`, `translate(-50%, -50%) rotate(-16deg) scale(0.405)`, six columns, `gap: 40px`, four tiles each, `margin-top` offsets between -210px and +180px so rows do not align.

Tone variety comes from the surface scale, not from two themes — this site has only one. Alternate `.section--ink` (`#141414`) blocks, `.card` (`#242424`) blocks, and full-bleed `.photo` images so the collage does not turn to mush.

Three phone tiles at ~64% of column width, in device frames.

Finish with a vignette and one soft `#90FF02` glow at centre.

- [ ] **Step 2: Check the rotated bounding box**

The plate's rotated box must exceed 960x682 on every side.
Expected: no background visible at any corner. If a corner shows, lower `scale` — do not move tiles.

- [ ] **Step 3: Render and export**

Export: `resize({ width: 960 }).webp({ quality: 84, effort: 6 })`
Expected: 45–80 KB.

- [ ] **Step 4: Commit**

```bash
git add src/assets/img/works/content/shawnys-fitness-side-img.webp
git commit -m "feat(works): add Shawny's Fitness side image"
```

---

### Task 5: Part 1 board — brand and public site

**Files:**
- Create: `<scratch>/shawnys/board.css` (shared by both boards)
- Create: `<scratch>/shawnys/part1.html`
- Create: `src/assets/img/works/content/shawnys-fitness-part1.webp`

**Interfaces:**
- Produces: `board.css` and a section-block template, both reused by Task 6.

- [ ] **Step 1: Write `board.css`**

Container 1440px centred in a 1600px body. Anton display at `line-height: 0.92`, uppercase. Orbitron labels, uppercase, `letter-spacing: 0.26em`, 11–13px. General Sans body 16–18px at `line-height: 1.65`. A divider strip built from the lime `.swipe` bar — the brand's own motif.

Browser frames: 36px bar, three dots, monospace URL. Phone frames: rounded body, 8–9px padding. Every frame captioned.

- [ ] **Step 2: Build `part1.html` blocks 1–6**

1. Cover — "SHAWNY'S FITNESS" in Anton at ~168px, subtitle, lime badge card right.
2. Meta strip — Role, Tools, Year, Type, Project in five columns between hairlines, matching the entry in Task 7 exactly.
3. Two columns — *Description* left (what it is, why it was built, what with), *The Project* right (five or six checklist items with bold lead-ins).
4. **Honesty panel** — all six disclosures from Global Constraints, verbatim in substance. Placed here, early, so everything after reads correctly.
5. Brand & style sheet — the nine-value colour scale with hex, RGB and role; Orbitron / Anton / General Sans shown at size; motif cards for `.swipe`, `.stroke`, `.eyebrow` and the `.photo` treatment (grayscale 0.5, raised contrast, dark floor gradient, lime radial cast, colour on hover/focus). The logotype appears in its own card, captioned as the gym's existing mark, visually set apart from the system John built — the sheet must not read as if the mark were part of it.
6. Tagline band — "One Membership. Total Transformation." in a tinted panel.

- [ ] **Step 3: Build blocks 7–9, the public site**

Each follows the house section template: eyebrow, display heading, route chip right-aligned, *Structure & Highlights* checklist left, *Purpose of the Section* tinted panel right, then captioned browser and phone frames.

- Section 01 — Home (`shawnysfitness / home`)
- Section 02 — About, Membership, Testimonials. The certifications frame, both pricing frames and every testimonial frame carry the invented-copy line in their own captions.
- Section 03 — Blog, Contact. The contact frame's caption states these are the gym's real published details and that there is no affiliation.

- [ ] **Step 4: Verify every claim against the source**

For each number and tool named on the board, confirm it in the repo. A dependency in `package.json` proves nothing — check the mounted components. Compute every contrast ratio quoted; do not estimate.
Expected: a written list of each claim and where it was verified.

- [ ] **Step 5: Render and export**

`fullPage: true` at `deviceScaleFactor: 1`, viewport 1600x1200.
Export: `resize({ width: 1600 }).webp({ quality: 82, effort: 6 })`
Expected: height 5000–5400px, 300–600 KB. Under 16383px.

- [ ] **Step 6: Commit**

```bash
git add src/assets/img/works/content/shawnys-fitness-part1.webp
git commit -m "feat(works): add Shawny's Fitness case study board, part 1"
```

---

### Task 6: Part 2 board — the member app

**Files:**
- Create: `<scratch>/shawnys/part2.html`
- Create: `src/assets/img/works/content/shawnys-fitness-part2.webp`

**Interfaces:**
- Consumes: `board.css` and the section-block template from Task 5.

- [ ] **Step 1: Build the six section blocks**

- Section 04 — Auth: the `AuthShell` layout (`layout: false`), login and signup. Caption says any filled form pushes to `/dashboard`; there is no session.
- Section 05 — Dashboard shell and Overview: the `dashboard` layout, `robots: noindex`, membership dates, payment status, editable profile.
- Section 06 — Exercise Library: 18 exercises from `app/utils/exercises.ts`, 6 muscle groups, 5 equipment types, the detail modal. Include the filtered state and the open modal — a static shot of a closed list says nothing.

  **Correction:** the filters are two `<select>` dropdowns plus a text search, not chips. There is a live `.lib-count` ("18 exercises") that updates with the filter — worth a frame, since it shows the filtering is real. The modal is `Teleport`ed to `body`, so it is not inside the section element and must be screenshotted separately.
- Section 07 — Routine Builder: add from library, sets/reps/weight, kg↔lb toggle. Show the toggle in both units.
- Section 08 — Progress: the weekly volume chart, the log form, the personal-bests table.

  **Correction to the README, verified in `app/pages/dashboard.vue`:** a chart *does* render — six CSS bars, W1–W6, 4200→6050 — but `weeks` is a static `const` at line 72 and `addLog()` only `unshift`s a row onto the table. So logging a set moves the table and never the chart, and "+44% in 6 weeks" is hardcoded. The README's flat "Progress charts — not built" is wrong; the board says the accurate thing instead: *the chart renders from seeded constants and does not respond to logged sets.* This is the section's "known flaw written up as a next pass".
- Section 09 — Error page, the phone set, and accessibility: `lang="en"`, labelled inputs with `autocomplete`, `aria-label` on icon-only buttons, 2px lime `:focus-visible` ring at 3px offset, `NuxtRouteAnnouncer`, `prefers-reduced-motion` honoured by loader, marquee, reveal and transitions. Then one named flaw as a next pass, per the house guide: `--color-faint: #5A5A5A` on `#1E1E1E` is 2.42:1, under AA for text; `--color-muted: #8C8C8C` clears it at 4.96:1. Recompute both before writing them.

- [ ] **Step 2: Build the build-notes grid**

Five notes, each a short technical account:
- The loader flag lives in `useState` because unhead re-applies `htmlAttrs` on every route change, so a class stripped off `documentElement` returns on the next navigation and hides the page.
- `router.options.ts` jumps to top instantly; `scroll-behavior: smooth` plus an `out-in` transition reads as the old page sliding away.
- Dropping `@nuxt/image` and TipTap cut production output from 27 MB to 3.7 MB, mostly `sharp`'s native binaries.
- The `.photo` treatment: one filter so stock from a dozen shoots reads as one gym.
- The two media decisions: no before/after block, because stock photos would pair invented results with a named member; clips only for `curl`, `kb-swing` and `lunge`, where footage matches the movement.

- [ ] **Step 3: Build the closing band**

What is not built, verbatim in substance from the README's Status section: real auth, persistence, form delivery, article pages, progress charts. Then the honesty line again, and credits (Pexels, Mixkit, Lucide, Orbitron, Anton, General Sans).

- [ ] **Step 4: Verify every claim against the source**

Same rule as Task 5 Step 4.

- [ ] **Step 5: Measure before exporting**

Render to PNG and read its height.
Expected: under 16383px. If over, move Section 09 to part 1 and re-render both — a third board is not supported by `WorkDetails.vue`.

- [ ] **Step 6: Export**

`resize({ width: 1600 }).webp({ quality: 82, effort: 6 })`
Expected: 600–850 KB.

- [ ] **Step 7: Commit**

```bash
git add src/assets/img/works/content/shawnys-fitness-part2.webp
git commit -m "feat(works): add Shawny's Fitness case study board, part 2"
```

---

### Task 7: Wire the entry

**Files:**
- Modify: `src/components/PortfolioData.js` — imports near the BOO block, entry after `Boo-Cyber-Security`
- Modify: `public/llms.txt`
- Modify: `index.html` — the `ItemList` JSON-LD
- Modify: `scripts/split-work-images.mjs` — the `PROJECTS` array

**Interfaces:**
- Consumes: all four WebPs from Tasks 3–6.

- [ ] **Step 1: Add the imports**

```js
// Shawny's Fitness
import squareShawnys from '@/assets/img/works/squares/square-shawnys-fitness.webp'
import sideShawnys from '@/assets/img/works/content/shawnys-fitness-side-img.webp'
import shawnys1 from '@/assets/img/works/content/shawnys-fitness-part1.webp'
import shawnys2 from '@/assets/img/works/content/shawnys-fitness-part2.webp'
```

- [ ] **Step 2: Add the entry after `Boo-Cyber-Security`**

Exactly as the spec fixes it: `id: 'Shawnys-Fitness'`, `color: 'bg-[#1E1E1E]'`, `border: 'border-[#90FF02]'`, `title: \`Shawny's Fitness\``, `role: 'Design & Develop'`, `tools: 'Nuxt 4 & CSS'`, `year: '2026'`, `type: 'Website & Dashboard'`, `projectType: 'Spec Build'`, `status: 'Live Demo'`, `imgBackground: ''`, `btnText: 'Open the Member Dashboard'`, `link: 'https://shawnys-fitness-website.vercel.app/login'`.

The link goes to `/login`, not the root — the public header has no `/dashboard` route, so the root link strands a visitor on the marketing page with no way to the dashboard. Any email and password opens it.

- [ ] **Step 3: Add the project to the split script**

```js
['shawnys-fitness', 'shawnys-fitness'],
```
in `PROJECTS`, keeping the longest-prefix-first sort intact.

- [ ] **Step 4: Update `public/llms.txt` and `index.html`**

Add under *UI/UX work* in `llms.txt`. Add to the `ItemList` JSON-LD in `index.html` with the name matching the card title.

- [ ] **Step 5: Check for curly quotes**

Run: `grep -rn "Shawny" src/components/PortfolioData.js public/llms.txt index.html`
Expected: every occurrence uses a straight apostrophe; filenames carry none.

- [ ] **Step 6: Build**

Run: `npm run build`
Expected: passes.

- [ ] **Step 7: Commit**

```bash
git add src/components/PortfolioData.js public/llms.txt index.html scripts/split-work-images.mjs
git commit -m "feat(works): add Shawny's Fitness case study"
```

---

### Task 8: Mirror, split and verify

**Files:**
- Create: `assets-local/works-shawnys/` (gitignored)
- Create: `assets-local/upwork-portfolio/square/`, `.../side/` entries (gitignored)

- [ ] **Step 1: Mirror the upload copies**

Content WebPs to `assets-local/works-shawnys/`; the square as PNG to `assets-local/upwork-portfolio/square/`; the side image as PNG to `assets-local/upwork-portfolio/side/`.

- [ ] **Step 2: Run the splitter**

Run: `npm run split-works`
Expected: a `shawnys-fitness/` folder appears under `assets-local/works-split/`. Nothing lands in `other/` — that would mean Task 7 Step 3 was missed. Nothing flagged over 10MB.

- [ ] **Step 3: Check the site in a browser**

Run: `npm run dev`
Expected: the card appears in the grid in the right position; the filter counts add up; the modal opens; the side image fills its panel; both boards load.

- [ ] **Step 4: Report**

A short written check against the spec's Goals and Anti-goals, naming anything not met.

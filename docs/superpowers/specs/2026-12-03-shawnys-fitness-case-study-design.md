# Shawny's Fitness — case study design

Date: 2026-12-03
Target: an eleventh `work: 'uiux'` entry in `myWorks2`, with its four images.

---

## Intent

Shawny's Fitness is a real boutique strength gym in San Pedro, Hagonoy,
Bulacan. John built it a Nuxt 4 site unasked, as appreciation. Nobody
commissioned it and the gym has not endorsed it.

The site is the only thing in the portfolio that is an *application* and not
a brochure: behind the nine marketing routes sits a member dashboard with an
18-exercise library, a routine builder and a progress log. Every other card
in the uiux grid is a marketing site. This case study exists to show that
John ships application UI — filtered lists, modals, stateful forms, unit
conversion — not only landing pages.

Source: `D:\Users\Documents\.Website Portfolio\shawnys-fitness`
Live: https://shawnys-fitness-website.vercel.app/ (200 as of 2026-12-03)
Repo: https://github.com/JanoAngulo/shawnys-fitness-website
Built: 2026-06-30 → 2026-12-03

## Goals

- One `work: 'uiux'` card that sits in the grid as if it had always been there.
- Part 2 of the board reads as product work, not as more marketing pages.
- Every claim on the boards is checked against the repo.
- The unsolicited nature, the invented copy, the stock media and the missing
  backend are stated plainly — on a panel early in part 1, and again in the
  caption of every frame that shows invented content, because
  `split-works` cuts part 1 into five JPG chunks and a panel in chunk 1
  does not travel with a pricing frame in chunk 3.

## Non-goals

- No second card. One project, one entry, one square. (Lydia's is two cards;
  this is not that.)
- Not documenting the backend design in `shawnys-website-flow.md`. That half
  does not exist.
- No changes to the Shawny's repo itself.

## Anti-goals

- Anything that reads as if the gym hired John or approved the site.
- Claiming the photos are of the gym or its members. They are licensed stock.
- Presenting the invented prices, certifications, origin story or member
  testimonials as the gym's real ones. Every frame showing them says so.
- Claiming the logotype as John's work. It is the gym's existing mark.
- Claiming auth, persistence or charts work. None of them do.
- A square that disappears into the grid because its ground is dark.

## What is real, and what is invented

Decided with John on 2026-12-03, after a review found the two mixed on the
live site. He chose to capture the site as it stands and disclose, rather
than change the site first.

**Real** — from the brief in `shawnys-website-flow.md`:
the gym, its name, its location (San Pedro, Hagonoy, Bulacan), its mobile
number, its email, its Instagram handle, and its logotype
(`app/assets/SVG/Shawnys-Fitness-Logo.svg`, an Illustrator export of the
gym's existing mark — not John's work).

**Invented** — placeholder copy John wrote to fill the build:
membership prices (₱1,200 / ₱2,500 / ₱4,500 / ₱7,000, ₱80 walk-in, ₱60
concession), the four coach certifications (NASM CPT, Precision Nutrition
L1, Starting Strength, First Aid & CPR), the origin story (converted garage,
seven years), and all six member testimonials with their stated outcomes
(−14 kg, +22 kg squat, Off BP meds, Both PR'd, −9% body fat, First pull-up,
−18 kg). All media is licensed stock from Pexels and Mixkit.

**John's own work**, and what the brand sheet may claim: the lime/ink colour
scale, the Orbitron / Anton / General Sans pairing, the `.swipe`, `.stroke`,
`.eyebrow` and `.photo` treatments, the component set, and every screen.

## Constraints

**From the project**

- Site is **dark-only**. `#1E1E1E` base, lime `#90FF02` accent. There is no
  light theme, so the usual "show both themes" trick for the side collage and
  the square is unavailable. Variety has to come from the surface scale
  (`#141414` / `#242424` / `#2C2C2C`) and from dense-vs-sparse tiles.
- **Sections carry no `id` attributes.** They are `<section class="section">`,
  `.section--ink`, `.hero`, `.cta-band`. The capture script in
  `CASE-STUDY-IMAGES.md` selects `#id`; it must be adapted to
  `main section:nth-of-type(n)` or to the class names.
- **Dashboard sections are not routes, but they are addressable.** All four
  live on `/dashboard`, switched by a key provided from
  `layouts/dashboard.vue` — and that key is mirrored to a `tab` query param
  (`router.replace`), read back on load. So capture can go straight to
  `/dashboard?tab=library`, `?tab=builder`, `?tab=progress` instead of
  clicking the nav. They use `v-show`, so all four are in the DOM at once;
  element screenshots must target the visible one.
- `/login` and `/signup` use `layout: false` with `AuthShell` — different
  chrome from every other page, worth one frame.
- An `AppLoader` covers first paint. Capture has to wait it out.
- `useScrollReveal()` gates `.reveal` elements on an IntersectionObserver, so
  the guide's full-page scroll pass is required before any shot.
- Page transitions are `out-in`; `router.options.ts` jumps to top instantly.

**From the portfolio repo**

- Four images at fixed sizes: square 710x512, side 960x682, part1 and part2
  at 1600 wide. WebP caps at 16383px tall.
- `imgBackground` optional. Not used here — THE GRIND has no texture motif,
  only hairlines and the lime swipe bar.

## Approaches

**A. Page tour.** Sections 01 through 09, one block per route, dashboard as
the final block. Matches byahe, boo and masters exactly. Rejected: the
dashboard, the only differentiating thing in the project, would land near the
bottom of part 2 as a footnote, and a tenth page tour adds nothing new to a
grid that already holds nine.

**B. Two acts. — CHOSEN**
Part 1 is the brand and the public site. Part 2 is the member app. The seam
between the two board files falls where the site itself changes character,
instead of wherever the pixel budget runs out.

**C. System-first.** Open on THE GRIND — tokens, the `.photo` treatment, a
component inventory — then show it applied. Rejected: it puts a swatch sheet
in front of nine built pages and a working dashboard. Wrong order for a
reader skimming.

John picked B on 2026-12-03.

## The design

### Entry in `myWorks2`

Placed after the `Boo-Cyber-Security` entry, before `Lydias-Lechon`, keeping
the newest-first order of the recent additions.

```js
{
  work: 'uiux',
  id: 'Shawnys-Fitness',
  category: 'design',
  color: 'bg-[#1E1E1E]',       // meta-block text #e8ebf0 on #1E1E1E = 13.95:1
  border: 'border-[#90FF02]',  // kept for consistency; no component reads it
  thumbnail: squareShawnys,
  title: `Shawny's Fitness`,
  role: 'Design & Develop',
  tools: 'Nuxt 4 & CSS',       // builder's call: no Tailwind utilities in templates
  year: '2026',
  type: 'Website & Dashboard',
  projectType: 'Spec Build',
  status: 'Live Demo',
  imgSide: sideShawnys,
  imgContent1: shawnys1,
  imgContent2: shawnys2,
  imgBackground: '',
  btnText: 'Open the Member Dashboard',
  link: 'https://shawnys-fitness-website.vercel.app/login'
}
```

The link points at `/login`, not the root. The public header carries no
`/dashboard` link, so a visitor landing on the home page has no route to the
one thing this case study is arguing for. Any email and password opens the
dashboard; part 2's Section 04 caption says so.

`type: 'Website & Dashboard'` is new — every existing entry says `Website`.
It is the one-word version of the whole argument for this case study.

### Square — 710x512

Ground: lime `#90FF02` washed back, with `#1E1E1E` blobs bleeding off two
corners. Dark screens sit inside the devices, which is what the guide
prescribes for a dark project. A MacBook at left carrying the home hero,
two tilted iPhones at right carrying the Exercise Library grid and an
exercise modal — so the thumbnail itself says "there is an app in here."

### Side image — 960x682

Six columns, four tiles each, rotated -16deg. Tone variety from the surface
scale rather than from two themes: `.section--ink` blocks against `.card`
blocks against full-bleed `.photo` images. Three phone tiles. Lime glow at
centre, vignette at the edges.

### Part 1 — brand and public site

1. Cover — "SHAWNY'S FITNESS" in Anton at ~168px, subtitle, lime badge card.
2. Meta strip — Role, Tools, Year, Type, Project, matching the entry.
3. Two columns — Description / The Project.
4. **Honesty panel** — six disclosures: real gym; not commissioned and not
   endorsed; the logotype is theirs, not John's; prices, certifications, the
   origin story and all member testimonials are invented placeholder copy;
   media is licensed stock, nothing shot on site; front-end only. Early, so
   everything after it is read correctly.
5. Brand & style sheet — the colour scale with hex and role, Orbitron /
   Anton / General Sans at size, and motif cards for `.swipe`, `.stroke`,
   `.eyebrow` and the `.photo` treatment. The logotype appears credited as
   the gym's existing mark, set apart from the system John built.
6. Tagline band — "One Membership. Total Transformation."
7. Section 01 — Home.
8. Section 02 — About, Membership, Testimonials.
9. Section 03 — Blog, Contact.

### Part 2 — the member app

1. Section 04 — Auth: the `AuthShell` layout, login and signup.
2. Section 05 — Dashboard shell and Overview.
3. Section 06 — Exercise Library: 18 exercises, 6 muscle filters, 6
   equipment filters, the detail modal.
4. Section 07 — Routine Builder: add from library, sets/reps/weight, kg↔lb.
5. Section 08 — Progress: log a lift, read the history.
6. Section 09 — Error page, responsive set, accessibility.
7. Build notes — the loader-flag bug and why the flag lives in `useState`,
   the instant-scroll decision, the dependency cut from 27MB to 3.7MB, the
   `.photo` treatment, and the two media decisions (no before/after block,
   clips only where footage matches the movement).
8. Closing band — what is not built, and credits.

The `.photo` treatment and the loader bug are the two things on these boards
that no other case study in the grid has. Both get room.

### Copy rules

Every number is counted from the repo, not estimated: 18 exercises, **6
muscle groups** (7 chips, one of them "All"), **5 equipment types** (6 chips,
one of them "All"), 9 routes, 4 dashboard sections, 6 components, 2 layouts.
Contrast ratios are computed. The "not built" list comes verbatim from the
README's Status section.

Every frame showing invented content carries it in its own caption, not only
on the panel: the pricing frames, the certifications frame, every
testimonial frame, and the contact frame. The contact caption also states
that the details shown are the gym's real published ones and that there is
no affiliation.

Section 09 names one real flaw as a next pass, per the house guide:
`--color-faint: #5A5A5A` on `#1E1E1E` is 2.42:1, under AA for text;
`--color-muted: #8C8C8C` clears it at 4.96:1.

## What's left to the builder

- Exact tile selection for the side collage and square, chosen from the
  capture set once it exists.
- Where part 1 ends if it overruns — move Section 03 to part 2 rather than
  compressing.
- Board copy, written against the repo and the README.
- Whether the error page earns its own frame or folds into Section 09.

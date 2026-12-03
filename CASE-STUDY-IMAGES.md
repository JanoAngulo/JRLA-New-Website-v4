# Case study images

How to produce the four images a UI/UX case study needs, so a new one sits in the
grid as if it had always been there.

Written for whoever adds the next case study to this repo. It assumes the project
being documented can be run locally (or is live), and that you can run Node here.

---

## 1. What a case study needs

A `work: 'uiux'` entry in `myWorks2` ([src/components/PortfolioData.js](src/components/PortfolioData.js))
renders through [WorkDetails.vue](src/components/WorkDetails.vue), which expects four
images at fixed sizes:

| File | Size | What it is |
|---|---|---|
| `src/assets/img/works/squares/square-<slug>.webp` | 710 x 512 | Grid thumbnail. Device mockups on a light brand ground. |
| `src/assets/img/works/content/<slug>-side-img.webp` | 960 x 682 | Hero panel beside the meta block. Rotated collage of UI tiles. |
| `src/assets/img/works/content/<slug>-part1.webp` | 1600 x ~5000–5400 | Case study board: cover, brand sheet, first section. |
| `src/assets/img/works/content/<slug>-part2.webp` | 1600 x up to ~11000 | Case study board: remaining sections, notes, closing. |

The two tall ones are **designed boards, not screenshots of the site**. They are built
as standalone HTML and rendered. Screenshots of the project go *inside* them, in frames.

`imgBackground` is optional — it sits behind the meta block at `opacity-50` and
`mix-blend-soft-light`, so only use one if the brand has a texture worth showing.

**WebP tops out at 16383px.** If part 2 would exceed that, split the content across
three boards rather than compressing it.

---

## 2. Setup

`sharp` is already a devDependency. Playwright is not — run it with `npx`, and use
the installed Chrome instead of downloading a browser:

```js
const browser = await chromium.launch({ channel: 'chrome' })
```

Work in a scratch folder outside the repo. Only the four finished WebPs belong in
`src/`; everything else is an intermediate.

---

## 3. Capture the project

Run the project locally and screenshot it in dark, light and 390px. Two things will
bite you:

**`fullPage` resizes the viewport.** Chrome grows the window to the document height
before capturing, which blows up every `vh`-based section and moves everything below
it. Offsets you measured beforehand will not match the image. Capture each section as
an **element** screenshot instead.

**The sticky header prints itself over whichever section you capture.** Hide it first,
except for the hero, where the header belongs in the shot:

```js
await page.addStyleTag({ content: 'header { visibility: hidden !important; }' })
```

A capture pass that handles both:

```js
import { chromium } from 'playwright'

const OUT = process.argv[2]
const URL = 'http://localhost:5173/'
const browser = await chromium.launch({ channel: 'chrome' })

async function settle(page) {
  await page.waitForTimeout(1500)
  // Scroll the whole page once so every scroll-triggered reveal has fired.
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.75
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 180))
    }
    window.scrollTo(0, 0)
    await new Promise((r) => setTimeout(r, 700))
  })
}

async function run(theme, viewport, tag, ids) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2 })
  await ctx.addInitScript((t) => window.localStorage.setItem('theme', t), theme)
  const page = await ctx.newPage()
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 })
  await settle(page)

  await page.screenshot({ path: `${OUT}/${tag}-hero.png` })   // header included

  await page.addStyleTag({ content: 'header { visibility: hidden !important; }' })
  await page.waitForTimeout(400)
  for (const id of ids) {
    const el = id === 'footer' ? await page.$('footer') : await page.$(`#${id}`)
    if (!el) continue
    await el.scrollIntoViewIfNeeded()
    await page.waitForTimeout(600)
    await el.screenshot({ path: `${OUT}/${tag}-${id}.png` })
  }
  await ctx.close()
}

const SECTIONS = ['features', 'services', 'about', 'pricing', 'contact', 'footer']
await run('dark', { width: 1440, height: 900 }, 'd', SECTIONS)
await run('light', { width: 1440, height: 900 }, 'l', SECTIONS)
await browser.close()
```

For phone screens, use a 390 x 844 context and scroll to each section, then take a
**viewport** shot — one screenful per tile, not the whole section:

```js
await page.evaluate((y) => window.scrollTo(0, y), top)
await page.waitForTimeout(600)
await page.screenshot({ path: `${OUT}/p-${id}.png` })
```

Capture interactive states too — an opened drawer, a revealed panel, a second tab.
They are the most interesting frames on the boards, and a static screenshot of a
closed accordion says nothing.

### Individual cards

The side collage needs cards, not whole sections. Find each by a string only it
contains, then climb to the first ancestor that is actually a painted, rounded box:

```js
const found = await page.evaluate((list) => {
  const ok = []
  const all = [...document.querySelectorAll('body *')]
  for (const [name, text, minW] of list) {
    const leaves = all.filter((el) => el.children.length === 0 && (el.textContent || '').toLowerCase().includes(text))
    let el = leaves[0] || all.find((e) => (e.textContent || '').toLowerCase().includes(text))
    if (!el) continue
    for (let i = 0; i < 14 && el; i++) {
      const cs = getComputedStyle(el)
      const radius = parseFloat(cs.borderTopLeftRadius) || 0
      const bg = cs.backgroundColor
      const painted = bg && bg !== 'transparent' && !bg.endsWith(', 0)')
      if (el.offsetWidth >= minW && radius >= 10 && painted) break
      el = el.parentElement
    }
    if (!el || !el.offsetWidth) continue
    el.setAttribute('data-shot', name)
    ok.push(name)
  }
  return ok
}, wanted)
```

Match lowercase — the site may uppercase its labels in CSS, so the DOM text is
`Send a Transmission` even though the page reads `SEND A TRANSMISSION`.

---

## 4. The square — 710 x 512

Look at the existing squares before you start. They are **device mockups on a light
or brand-coloured ground**, not flat browser frames:

- A MacBook with a visible bezel, camera dot, hinge wedge and base shadow.
- One or two iPhones with a dynamic island and side buttons, tilted 6–10°, overlapping.
- Large brand-coloured shapes bleeding off the corners.
- Devices bleeding off an edge or two, never floating dead centre.

**Keep the ground light.** Black hardware on a dark background disappears and the
whole tile reads as a flat rectangle. If the project is dark, put the dark screens
*inside* the devices and let the ground carry the brand in shapes.

Geometry that works at this size:

```css
.mac           { left: 14px; top: 110px; width: 396px; z-index: 2; }
.mac .body     { background: #16181f; border-radius: 11px; padding: 11px 11px 15px; }
.mac .screen   { aspect-ratio: 16 / 10; border-radius: 4px; overflow: hidden; }
.mac .hinge    { width: 492px; margin-left: -48px; height: 14px;
                 border-radius: 0 0 9px 9px;
                 background: linear-gradient(180deg, #3b4256, #272c38 46%, #12151c); }

.phone         { background: #0c0d10; border-radius: 42px; padding: 9px; }
.phone .glass  { border-radius: 34px; overflow: hidden; }
.phone .island { width: 58px; height: 17px; border-radius: 10px; background: #000;
                 position: absolute; top: 9px; left: 50%; transform: translateX(-50%); }
.pA            { width: 182px; right: 158px; top: 24px; transform: rotate(7deg); }
.pB            { width: 198px; right: 2px;   top: 126px; transform: rotate(7deg); }
```

The hinge needs `margin-left` negative and a width wider than the screen, so the base
reads as a wedge sticking out beyond the lid. The `::after` notch in the middle of the
hinge is what makes it look like a MacBook rather than a bar.

Shapes: two or three blobs made with asymmetric border radii, one brand colour and one
dark, each positioned so roughly half of it is off-canvas.

```css
.s1 { width: 470px; height: 470px; top: -250px; right: -165px;
      background: <brand>; border-radius: 54% 46% 62% 38% / 48% 58% 42% 52%;
      transform: rotate(-12deg); }
```

Shadows on a light ground should be the brand's dark colour at low alpha, not black:
`0 38px 60px rgba(11, 18, 34, 0.32)`.

Show more than one screen. Three surfaces — desktop hero, a second page, and the other
theme — tell a visitor more in a 430px-wide card than three views of the same page.

---

## 5. The side image — 960 x 682

A dense collage of UI tiles on one rotated plate. It fills the whole frame; no gaps,
no visible plate edges.

```css
.plate {
  position: absolute; top: 50%; left: 50%;
  width: 3240px;
  transform: translate(-50%, -50%) rotate(-16deg) scale(0.405);
  display: grid; grid-template-columns: repeat(6, 1fr); gap: 40px;
  align-items: start;
}
.col { display: flex; flex-direction: column; align-items: center; gap: 40px; }
```

Rules that make it work:

- **Four tiles per column, six columns.** Fewer and the rotation exposes empty corners.
- **Offset each column** by `margin-top` between about -210px and +180px, so the rows
  do not line up into a visible grid.
- **Mix dark and light tiles.** A collage of one tone turns to mush. If the project has
  two themes, use both; if not, mix dense cards with sparse ones.
- **Include two or three phone tiles** at about 64% of the column width, in a device
  frame, so the eye has something other than rectangles.
- Check the scale: the plate's rotated bounding box must exceed 960 x 682 on every
  side. If a corner shows background, lower `scale` rather than moving tiles.
- Finish with a vignette and one soft brand-coloured glow so the centre stays the
  brightest part.

---

## 6. The boards — 1600 wide

Both parts share one stylesheet and one section template. Look at
`byahe-part1.webp` and `masters-flying-school-part1.webp` before writing copy.

### Page furniture

- Container 1440px centred in a 1600px body, so there is an 80px margin each side.
- Display face: the brand's own display font, uppercase, `line-height: 0.92`.
- Labels: monospace, uppercase, `letter-spacing: 0.26em`, 11–13px.
- Body: 16–18px, `line-height: 1.65`, at a lower weight than the labels.
- A divider strip between major blocks, built from the brand's motif — a stripe, a
  dash pattern, a rule. It is what makes the board look designed rather than exported.

### Part 1

1. **Cover** — project name at ~168px with the subtitle under it, and a small brand
   badge card on the right.
2. **Meta strip** — Role, Tools, Year, Type, Project, in five columns between hairlines.
   Same values as the `myWorks2` entry.
3. **Two columns** — *Description* on the left (two or three short paragraphs: what it
   is, the idea behind it, what it was built with), *The Project* on the right (five or
   six checklist items, each with a bold lead-in).
4. **Brand & style sheet** — palette swatches with hex, RGB and the role each colour
   plays; typography cards showing the display, body and label faces at size; two or
   three motif cards naming the recurring devices.
5. **Tagline band** — one line of brand voice in a tinted panel.
6. **Section 01** — the first page block.

### Part 2

The remaining section blocks, then a **build notes** grid and a **closing** band with
credits.

### Section block template

Repeat this for every section, in both parts:

```
eyebrow ("Sections 02 & 03")
display heading            route chip, right-aligned ("boo / features · services")

Structure & Highlights     Purpose of the Section
- checklist, bold lead-ins   tinted panel, two or three short paragraphs

[browser frames and phone frames, each with a monospace caption underneath]
```

Browser frames are a 36px bar with three dots and a monospace URL. Phone frames are a
rounded body with 8–9px padding. Caption every frame — an uncaptioned screenshot makes
the reader guess.

### Writing the copy

The boards are read by people deciding whether to hire you, so every claim has to hold:

- **Check facts against the source.** If you write "built with Radix primitives",
  confirm the mounted components actually import them. A dependency in `package.json`
  proves nothing.
- **Run the numbers you quote.** Contrast ratios, counts, breakpoints. Compute them,
  do not estimate.
- **Say what is invented.** For a concept brand, state plainly that the company,
  clients, figures and prices are fictional. One honest line protects every other claim
  on the board.
- **A known flaw, written up as a next pass, reads as rigour.** A board that notices its
  own 2:1 button contrast and names the fix is more convincing than one that claims AA
  everywhere.

### Rendering

```js
const page = await browser.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: 1 })
await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(1200)
await page.screenshot({ path: out, fullPage: true })
```

`document.fonts.ready` matters — without it the board renders in fallback faces and
every heading is the wrong width.

The square and side render at `deviceScaleFactor: 2` with an explicit `clip`, then get
downscaled on export. That downsample is what keeps the device edges crisp.

---

## 7. Export

```js
await sharp(src).resize({ width }).webp({ quality, effort: 6 }).toFile(out)
```

| Image | Width | Quality | Expected size |
|---|---|---|---|
| square | 710 | 86 | ~20–30 KB |
| side | 960 | 84 | ~45–80 KB |
| part 1 | 1600 | 82 | ~300–600 KB |
| part 2 | 1600 | 82 | ~600–850 KB |

Then mirror the finished files into the gitignored `assets-local/`, which holds the
upload copies:

- `assets-local/works-masters/` — the content WebPs
- `assets-local/upwork-portfolio/square/` — the square as PNG
- `assets-local/upwork-portfolio/side/` — the side image as PNG

---

## 8. Split the boards for uploads

The boards are far too tall to upload anywhere. Upwork and most portfolio sites reject
WebP outright and squash very tall images, so
[scripts/split-work-images.mjs](scripts/split-work-images.mjs) re-exports every content
image as JPGs cut into readable chunks, one folder per project.

### Before you run it

Add the project's filename prefix to `PROJECTS` in the script:

```js
const PROJECTS = [
  ['masters-flying-school', 'masters-flying-school'],
  ['boo-cybersecurity', 'boo-cybersecurity'],
  ['lydias-ds', 'lydias-style-guide'],
  ['lydias', 'lydias-lechon'],
  // …
].sort((a, b) => b[0].length - a[0].length)
```

The pair is `[filename prefix, output folder]`. The list is sorted longest-prefix-first
and matched with `startsWith`, so `lydias-ds` wins over `lydias` — otherwise the style
guide's images would land in the Lydia's Lechon folder. Anything unmatched goes to
`other/`, which is the signal you forgot this step.

### Run it

```bash
npm run split-works
```

That reads `src/assets/img/works/content` and writes `assets-local/works-split`. For
other paths:

```bash
node scripts/split-work-images.mjs <srcDir> <outDir>
```

### What it does

- Reads every `.webp` in the source folder. **Squares are not included** — the script
  only looks at `content/`. The square's upload copy is the PNG you mirrored by hand
  into `assets-local/upwork-portfolio/square/`.
- Anything taller than `MAX_H` (4500px) is cut into `ceil(height / 4000)` equal chunks,
  so a board becomes `-01`, `-02`, `-03`. Shorter images pass through whole, keeping
  their plain name.
- Normalises spaces in filenames to hyphens, because plenty of upload forms break on them.
- Flattens onto white before encoding — JPEG has no alpha, and a transparent edge would
  otherwise go black.
- Writes JPEG at quality 92 with mozjpeg. That is presentation quality, not web
  delivery: these files never ship from this repo.
- Prints a per-folder table and flags anything over the 10MB upload limit.
- Writes `_manifest.json` beside the folders, listing every chunk with its source,
  dimensions and byte size.

### What you get

```
boo-cybersecurity/  (6 files, 2.13 MB)
  boo-cybersecurity-part1-01.jpg             1600 x 2693    0.39 MB
  boo-cybersecurity-part1-02.jpg             1600 x 2693    0.29 MB
  boo-cybersecurity-part2-01.jpg             1600 x 3714    0.50 MB
  boo-cybersecurity-part2-02.jpg             1600 x 3714    0.41 MB
  boo-cybersecurity-part2-03.jpg             1600 x 3713    0.43 MB
  boo-cybersecurity-side-img.jpg               960 x 682    0.12 MB
```

Upload that folder plus the square PNG, in filename order, and the case study reads top
to bottom on the destination site.

The run is idempotent — it rewrites every project each time, not just the new one, so
re-running after any change to a board is safe and cheap.

`assets-local/` is gitignored on purpose. These are upload artifacts, not site assets;
nothing in `dist/` ever references them.

---

## 9. Wire it up

Add the imports and the entry to [PortfolioData.js](src/components/PortfolioData.js):

```js
{
  work: 'uiux',
  id: 'Project-Name',          // used as the modal's id; keep it hyphenated
  category: 'design',
  color: 'bg-[#060B18]',       // meta block background
  border: 'border-[#e2b331]',  // card border on the grid
  thumbnail: squareProject,
  title: `Project Name`,
  role: 'Design & Develop',
  tools: 'Figma, React & Tailwind',
  year: '2026',
  type: 'Website',
  projectType: 'Concept Brand',
  status: 'Live Demo',
  imgSide: sideProject,
  imgContent1: project1,
  imgContent2: project2,
  imgBackground: '',
  btnText: 'View Website',
  link: 'https://…'
}
```

`color` and `border` come from the project's own palette. Check the pairing: the meta
block sets light text on `color`, so it needs about 4.5:1. Where a brand colour falls
short, go one step deeper and leave a comment saying why — see the Lydia's Lechon entry.

If the project already exists as a `work: 'website'` gallery card, **remove it**.
One project should not appear as two tiles. Remove its now-unused import too.

Then update the two places that list work outside the component:

- [public/llms.txt](public/llms.txt) — add it under *UI/UX work*, and remove it from
  *Website work* if it was there.
- [index.html](index.html) — the `ItemList` JSON-LD, so the name matches the card title.

---

## 10. Before you call it done

- `npm run build` passes.
- The card appears in the grid at the right position, and the filter counts add up.
- The modal opens, the side image fills its panel, and both boards load.
- Every number, tool and claim on the boards was checked against the source.
- The square holds its own next to the other thumbnails — build a contact sheet of all
  of them and look at it, rather than judging the new one alone.
- `npm run split-works` ran after the final board export, the project has its own
  folder under `assets-local/works-split/` rather than landing in `other/`, and nothing
  is flagged over 10MB.

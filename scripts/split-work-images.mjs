// Exports work case-study images as upload-ready JPGs, grouped per project.
//
// The source strips are WebP and extremely tall (one hits WebP's 16383px
// ceiling). Portfolio sites like Upwork often reject WebP outright and squash
// very tall images, so this writes JPGs cut into readable chunks.
//
//   npm run split-works                                    (default paths)
//   node scripts/split-work-images.mjs <srcDir> <outDir>   (custom paths)
//
// Output lands in assets-local/, which is gitignored: these are upload
// artifacts, not site assets. Re-run after adding a case study, and add the
// project to PROJECTS below so it gets its own folder.
import sharp from 'sharp'
import { readdir, mkdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'

const SRC = process.argv[2]
const OUT = process.argv[3]
const MAX_H = 4500      // taller than this gets split
const TARGET_H = 4000   // aim for chunks around this height
const QUALITY = 92      // portfolio presentation, not web delivery
const MAX_BYTES = 10 * 1024 * 1024

// One folder per case study, so a set can be uploaded without picking it out of
// a flat list. Longest prefix wins, so 'lydias-ds' beats 'lydias'.
const PROJECTS = [
  ['masters-flying-school', 'masters-flying-school'],
  ['discord-theme-maker', 'discord-theme-maker'],
  ['coreproc-website', 'coreproc-website'],
  ['boo-cybersecurity', 'boo-cybersecurity'],
  ['shawnys-fitness', 'shawnys-fitness'],
  ['lydias-ds', 'lydias-style-guide'],
  ['kappartner', 'kappartner'],
  ['vibeteams-whos-talking', 'vibeteams-whos-talking'],
  ['vibeteams', 'vibeteams'],
  ['marlboro', 'marlboro'],
  ['lydias', 'lydias-lechon'],
  ['byahe', 'byahe']
].sort((a, b) => b[0].length - a[0].length)

function projectFor(base) {
  const hit = PROJECTS.find(([prefix]) => base.toLowerCase().startsWith(prefix))
  return hit ? hit[1] : 'other'
}

await mkdir(OUT, { recursive: true })

const files = (await readdir(SRC)).filter((f) => f.toLowerCase().endsWith('.webp')).sort()
const rows = []

for (const file of files) {
  const srcPath = path.join(SRC, file)
  // Spaces break plenty of upload forms; normalise to hyphens.
  const base = file.replace(/\.webp$/i, '').replace(/\s+/g, '-')
  const { width, height } = await sharp(srcPath).metadata()

  const n = height > MAX_H ? Math.ceil(height / TARGET_H) : 1
  const chunkH = Math.ceil(height / n)
  const folder = projectFor(base)
  await mkdir(path.join(OUT, folder), { recursive: true })

  for (let i = 0; i < n; i++) {
    const top = i * chunkH
    const h = n === 1 ? height : Math.min(chunkH, height - top)
    const name = n === 1 ? `${base}.jpg` : `${base}-${String(i + 1).padStart(2, '0')}.jpg`
    const outPath = path.join(OUT, folder, name)
    const pipe = sharp(srcPath)
    if (n > 1) pipe.extract({ left: 0, top, width, height: h })
    // JPEG has no alpha; flatten onto white so transparent edges don't go black.
    await pipe.flatten({ background: '#ffffff' }).jpeg({ quality: QUALITY, mozjpeg: true }).toFile(outPath)
    rows.push({ folder, name, width, height: h, bytes: (await stat(outPath)).size, from: file })
  }
}

const mb = (b) => (b / 1048576).toFixed(2)
let total = 0
let over = 0

for (const folder of [...new Set(rows.map((r) => r.folder))].sort()) {
  const group = rows.filter((r) => r.folder === folder)
  const bytes = group.reduce((sum, r) => sum + r.bytes, 0)
  console.log(`\n${folder}/  (${group.length} files, ${mb(bytes)} MB)`)
  for (const r of group) {
    total += r.bytes
    if (r.bytes > MAX_BYTES) over++
    const flag = r.bytes > MAX_BYTES ? '  <-- OVER 10MB' : ''
    const dims = `${r.width} x ${r.height}`
    console.log(`  ${r.name.padEnd(40).slice(0, 40)} ${dims.padStart(13)} ${mb(r.bytes).padStart(7)} MB${flag}`)
  }
}

console.log(`\n${rows.length} files from ${files.length} sources, ${mb(total)} MB total`)
console.log(over ? `${over} file(s) exceed 10MB` : 'every file is under the 10MB upload limit')

await writeFile(path.join(OUT, '_manifest.json'), JSON.stringify(rows, null, 2))

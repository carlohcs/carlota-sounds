// Generates the default link-preview image (public/og/default.jpg, 1200x630) in the v2 style:
// blurred cover backdrop, the logo on the left, the cover on the right.
//
//   node scripts/og-image.mjs [path/to/cover.jpg]
//
// Defaults to the Ethereal cover. Release pages build their own preview from their cover.
import { mkdir, readFile, stat } from 'node:fs/promises'
import sharp from 'sharp'

const W = 1200
const H = 630
const coverPath = process.argv[2] ?? 'src/assets/covers/ethereal.jpg'
const out = 'public/og/default.jpg'

const backdrop = await sharp(coverPath)
  .resize(W, H, { fit: 'cover' })
  .blur(40)
  .modulate({ brightness: 0.42, saturation: 1.25 })
  .toBuffer()

// Fade the backdrop into the site background (#1d1820) towards the bottom-left, like the hero
const shade = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><linearGradient id="g" x1="0" y1="1" x2="0.6" y2="0">
      <stop offset="0" stop-color="#1d1820" stop-opacity=".95"/>
      <stop offset=".6" stop-color="#1d1820" stop-opacity=".2"/>
      <stop offset="1" stop-color="#1d1820" stop-opacity="0"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
  </svg>`,
)

const logoSvg = (await readFile('src/assets/brand/logo.svg', 'utf8')).replace(
  '<svg ',
  '<svg fill="#f3dcd2" width="560" height="85" ',
)
const coverSize = 430
const cover = await sharp(coverPath).resize(coverSize, coverSize).toBuffer()

await mkdir('public/og', { recursive: true })
await sharp(backdrop)
  .composite([
    { input: shade },
    { input: Buffer.from(logoSvg), left: 80, top: Math.round(H / 2 - 42) },
    { input: cover, left: W - coverSize - 100, top: Math.round((H - coverSize) / 2) },
  ])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(out)

const { size } = await stat(out)
console.log(`${out}: ${W}x${H}, ${Math.round(size / 1024)} KB`)

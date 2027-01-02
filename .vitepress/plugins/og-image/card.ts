import type { CardVariant } from './page'

import { Buffer } from 'node:buffer'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

import { render } from 'takumi-js'

export const cardWidth = 1200
export const cardHeight = 630

/** Data rendered onto a single per-page OpenGraph card. */
export interface Card {
  /** Breadcrumb segments above the title (e.g. `['Manual', 'Chat Providers']`). */
  trail: string[]
  title: string
  description: string
  variant: CardVariant
}

// Dark AIRI palette matching `@proj-airi/vitepress-theme` dark background (`hsl(207 15% 5%)`)
// and signature sky-blue primary accent (`hsl(207 62% 59%)`).
const palette = {
  accent: '#579ed8',
  accentSoft: 'rgba(87, 158, 216, 0.22)',
  background: '#0b0f14',
  foreground: '#f2f5f8',
  muted: '#98a6b3',
}

const require = createRequire(import.meta.url)

function escapeHTML(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/**
 * Builds Takumi flexbox markup for a 1200x630 AIRI OpenGraph card:
 * character illustration on the right washed smoothly into AIRI's dark backdrop,
 * with the brand mark, section breadcrumb, title, and summary on the left.
 */
export function cardMarkup(card: Card): string {
  const { background: bg } = palette
  const cjk = /[\u3400-\u9FFF]/.test(card.title)
  const long = cjk ? card.title.length > 20 : card.title.length > 36

  // `iru` is a tall standing portrait (crop to upper body); `summer` is a wider key visual.
  const artStyle = card.variant === 'iru'
    ? 'position:absolute;right:-68px;top:-24px;width:660px;height:1080px;object-fit:cover;object-position:top center'
    : 'position:absolute;right:-92px;top:-12px;width:720px;height:640px;object-fit:cover;object-position:center'

  const breadcrumb = card.trail.length
    ? `<div style="display:flex;align-items:center;gap:12px;font-size:21px;font-weight:500;color:${palette.muted}"><span style="color:${palette.accent}">·</span><span>${escapeHTML(card.trail.join(' · '))}</span></div>`
    : ''

  return `<div style="display:flex;position:relative;width:${cardWidth}px;height:${cardHeight}px;background:${bg};font-family:Allo, 'LXGW 975 Yuan SC';overflow:hidden">
  <div style="position:absolute;right:-80px;top:-120px;width:760px;height:760px;border-radius:9999px;background-image:radial-gradient(circle,${palette.accentSoft} 0%,transparent 70%)"></div>
  <img src="art" style="${artStyle}" />
  <div style="position:absolute;left:0;top:0;width:860px;height:${cardHeight}px;background-image:linear-gradient(90deg,${bg} 0%,${bg} 62%,transparent 100%)"></div>
  <div style="position:absolute;left:0;top:0;width:${cardWidth}px;height:120px;background-image:linear-gradient(180deg,${bg} 0%,transparent 100%)"></div>
  <div style="position:absolute;left:0;bottom:0;width:${cardWidth}px;height:96px;background-image:linear-gradient(0deg,${bg} 0%,transparent 100%)"></div>
  <div style="position:absolute;left:72px;top:64px;bottom:64px;width:580px;display:flex;flex-direction:column">
    <div style="display:flex;align-items:center;gap:14px">
      <img src="logo" style="width:42px;height:42px;border-radius:10px" />
      <div style="display:flex;font-size:24px;font-weight:700;color:${palette.foreground};letter-spacing:-0.01em">Project AIRI</div>
      ${breadcrumb}
    </div>
    <div style="display:flex;flex-grow:1"></div>
    <div style="display:block;font-size:${long ? 46 : 56}px;font-weight:700;line-height:1.18;color:${palette.foreground};letter-spacing:-0.02em;line-clamp:3;text-overflow:ellipsis;overflow:hidden">${escapeHTML(card.title)}</div>
    ${card.description
      ? `<div style="display:block;margin-top:22px;font-size:25px;line-height:1.5;color:${palette.muted};line-clamp:3;text-overflow:ellipsis;overflow:hidden">${escapeHTML(card.description)}</div>`
      : ''}
  </div>
</div>`
}

async function loadFonts() {
  const lxgw = (weight: number) => readFile(require.resolve(`@proj-airi/font-lxgw-975yuan/files/LXGW975YuanSC-${weight}W.ttf`))

  return [
    { name: 'Allo', data: await readFile(require.resolve('allo-font/fonts/webfonts/AlloVariable.woff2')) },
    { name: 'LXGW 975 Yuan SC', data: await lxgw(400), weight: 400 },
    { name: 'LXGW 975 Yuan SC', data: await lxgw(700), weight: 700 },
  ]
}

const publicBrandDir = fileURLToPath(new URL('../../../content/public/brand/', import.meta.url))

/** Creates a reusable JPEG card renderer that loads fonts and brand artwork once. */
export async function createCardRenderer() {
  const [fonts, logoData, iruData, summerData] = await Promise.all([
    loadFonts(),
    readFile(`${publicBrandDir}airi-logo-dark.png`),
    readFile(`${publicBrandDir}airi-iru.png`),
    readFile(`${publicBrandDir}airi-cover-summer.png`),
  ])

  const artByVariant: Record<CardVariant, Buffer> = {
    iru: iruData,
    summer: summerData,
  }

  return async (card: Card) => {
    const out = await render(cardMarkup(card), {
      width: cardWidth,
      height: cardHeight,
      fonts,
      images: [
        { src: 'logo', data: logoData },
        { src: 'art', data: artByVariant[card.variant] },
      ],
      format: 'jpeg',
      quality: 86,
    })

    return Buffer.from(out)
  }
}

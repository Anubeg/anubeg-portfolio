import React, { useMemo } from 'react'

/* ─────────────────────────────────────────────────────────────
   Pixel sprites

   Each sprite is a plain array of equal-length strings — one
   character per pixel — plus a colour key. Authoring art this way
   keeps it editable by hand and guarantees everything lands on the
   integer grid, which is the whole point of pixel art.

   Key:  . transparent   o outline   b body   B highlight
         c cyan   w white   y yellow   p pink   v violet   g green
───────────────────────────────────────────────────────────── */

export const PALETTE = {
  o: '#08060f',
  b: '#2a2358',
  B: '#463c9e',
  c: '#3de1ff',
  w: '#f2eeff',
  y: '#ffd53d',
  p: '#ff4d9d',
  v: '#b06bff',
  g: '#4dff9e',
}

/* 28 x 30 — the hero robot */
export const ROBOT = [
  '............oyyo............',
  '............oyyo............',
  '.............oo.............',
  '.............oo.............',
  '.....oooooooooooooooooo.....',
  '.....obbbbbbbbbbbbbbbbo.....',
  '.....obcwccbbbbbbcwccbo.....',
  '.....obccccbbbbbbccccbo.....',
  '.....obbbbbbbbbbbbbbbbo.....',
  '.....obbboooooooooobbbo.....',
  '.....obbboccccccccobbbo.....',
  '.....obbboooooooooobbbo.....',
  '.....obbbbbbbbbbbbbbbbo.....',
  '.....oooooooooooooooooo.....',
  '...........oBBBBo...........',
  '...........oBBBBo...........',
  '....oooooooooooooooooooo....',
  '....obbbbbbbbbbbbbbbbbbo....',
  'ovvoobbbbbbbbbbbbbbbbbboovvo',
  'ovvoobbboooooooooooobbboovvo',
  'ovvoobbboBBBBccBBBBobbboovvo',
  'ovvoobbboBBBcwwcBBBobbboovvo',
  'ovvoobbboBBBBccBBBBobbboovvo',
  '....obbboooooooooooobbbo....',
  '....obbbbbbbbbbbbbbbbbbo....',
  '....oooooooooooooooooooo....',
  '.......oBBBo....oBBBo.......',
  '.......oBBBo....oBBBo.......',
  '.....oppBBppo..oppBBppo.....',
  '.....oooooooo..oooooooo.....',
]

/* 7 x 6 */
export const HEART = [
  '.pp.pp.',
  'pwppppp',
  'ppppppp',
  '.ppppp.',
  '..ppp..',
  '...p...',
]

/* 7 x 7 */
export const STAR = [
  '...y...',
  '...y...',
  '..yyy..',
  'yyywyyy',
  '..yyy..',
  '...y...',
  '...y...',
]

/* 8 x 8 */
export const COIN = [
  '..oooo..',
  '.oyyyyo.',
  'oywwyyyo',
  'oywyyyyo',
  'oyyyyyyo',
  'oyyyyyyo',
  '.oyyyyo.',
  '..oooo..',
]

/* 11 x 8 — arcade invader. Wide and flat, so it stays legible at 2x. */
export const INVADER = [
  '..g.....g..',
  '...g...g...',
  '..ggggggg..',
  '.ggwgggwgg.',
  'ggggggggggg',
  'g.ggggggg.g',
  'g.g.....g.g',
  '...gg.gg...',
]

/* 8 x 10 — the player character */
export const HERO = [
  '..pppp..',
  '.pppppp.',
  '.wwwwww.',
  '.wowwow.',
  '.wwwwww.',
  '..cccc..',
  '.cccccc.',
  '.c.cc.c.',
  '.bb..bb.',
  '.oo..oo.',
]

/**
 * Renders a pixel map as an SVG of run-length-merged rects.
 * Merging horizontal runs keeps the node count low — the robot
 * drops from ~500 rects to well under 200.
 */
export default function PixelSprite({
  map,
  palette = PALETTE,
  scale = 4,
  className = '',
  style,
  title,
}) {
  const width = map[0].length
  const height = map.length

  const rects = useMemo(() => {
    const out = []
    map.forEach((row, y) => {
      let x = 0
      while (x < row.length) {
        const ch = row[x]
        if (ch === '.' || ch === ' ') {
          x += 1
          continue
        }
        let run = 1
        while (x + run < row.length && row[x + run] === ch) run += 1
        out.push(
          <rect key={`${x}:${y}`} x={x} y={y} width={run} height={1} fill={palette[ch] || ch} />
        )
        x += run
      }
    })
    return out
  }, [map, palette])

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width * scale}
      height={height * scale}
      className={className}
      style={{ shapeRendering: 'crispEdges', display: 'block', ...style }}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {rects}
    </svg>
  )
}

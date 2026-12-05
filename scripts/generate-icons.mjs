import { deflateSync } from "node:zlib"
import { mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const outDir = join(root, "public", "icons")
mkdirSync(outDir, { recursive: true })

const crcTable = (() => {
  const table = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    table[n] = c >>> 0
  }
  return table
})()

function crc32(buffer) {
  let c = 0xffffffff
  for (let i = 0; i < buffer.length; i++) c = crcTable[(c ^ buffer[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length, 0)
  const typeBuffer = Buffer.from(type, "ascii")
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0)
  return Buffer.concat([length, typeBuffer, data, crc])
}

function encodePNG(width, height, pixelFn) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])

  const header = Buffer.alloc(13)
  header.writeUInt32BE(width, 0)
  header.writeUInt32BE(height, 4)
  header[8] = 8
  header[9] = 6
  header[10] = 0
  header[11] = 0
  header[12] = 0

  const raw = Buffer.alloc((width * 4 + 1) * height)

  for (let y = 0; y < height; y++) {
    const rowStart = y * (width * 4 + 1)
    raw[rowStart] = 0
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = pixelFn(x, y)
      const offset = rowStart + 1 + x * 4
      raw[offset] = r
      raw[offset + 1] = g
      raw[offset + 2] = b
      raw[offset + 3] = a
    }
  }

  const idat = deflateSync(raw)

  return Buffer.concat([
    signature,
    chunk("IHDR", header),
    chunk("IDAT", idat),
    chunk("IEND", Buffer.alloc(0)),
  ])
}

const hex = (value) => [
  parseInt(value.slice(1, 3), 16),
  parseInt(value.slice(3, 5), 16),
  parseInt(value.slice(5, 7), 16),
]

const background = hex("#14151c")
const swatches = ["#8b7cf6", "#22c55e", "#f59e0b", "#ef4444"].map(hex)

function pixelFn(size) {
  const cell = size * 0.28
  const gap = size * 0.06
  const block = cell * 2 + gap
  const start = (size - block) / 2

  return (x, y) => {
    const insideX = x >= start && x < start + block
    const insideY = y >= start && y < start + block
    if (!insideX || !insideY) return [...background, 255]

    const localX = x - start
    const localY = y - start
    const col = Math.floor(localX / (cell + gap))
    const row = Math.floor(localY / (cell + gap))
    const inGapX = localX % (cell + gap) >= cell
    const inGapY = localY % (cell + gap) >= cell
    if (inGapX || inGapY) return [...background, 255]

    return [...swatches[(row * 2 + col) % swatches.length], 255]
  }
}

for (const size of [32, 180, 192, 512]) {
  const png = encodePNG(size, size, pixelFn(size))
  writeFileSync(join(outDir, `icon-${size}.png`), png)
  console.log(`Generated icon-${size}.png`)
}

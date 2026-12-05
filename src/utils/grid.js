import { rgbString, getContrastText } from "./colorQuantization.js"
import { buildTiles, pointInPolygon } from "./tiles.js"

const CELL_SIZE = 56
const SAMPLE_MAX_DIMENSION = 640
const LEGEND_PADDING = 24
const LEGEND_SWATCH = 40
const LEGEND_GAP = 16
const LEGEND_LABEL_SIZE = 14
const LEGEND_TITLE_SIZE = 18
const LEGEND_TITLE_HEIGHT = 30

function sampleImage(image) {
  const width = image.naturalWidth
  const height = image.naturalHeight
  const ratio = Math.min(1, SAMPLE_MAX_DIMENSION / Math.max(width, height))
  const sampleWidth = Math.max(1, Math.round(width * ratio))
  const sampleHeight = Math.max(1, Math.round(height * ratio))

  const canvas = document.createElement("canvas")
  canvas.width = sampleWidth
  canvas.height = sampleHeight

  const context = canvas.getContext("2d", { willReadFrequently: true })
  context.imageSmoothingEnabled = true
  context.imageSmoothingQuality = "high"
  context.drawImage(image, 0, 0, sampleWidth, sampleHeight)

  return { data: context.getImageData(0, 0, sampleWidth, sampleHeight).data, width: sampleWidth, height: sampleHeight }
}

function averagePolygonColor(data, sampleWidth, sampleHeight, vertices, cx, cy) {
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity

  for (const [x, y] of vertices) {
    if (x < minX) minX = x
    if (x > maxX) maxX = x
    if (y < minY) minY = y
    if (y > maxY) maxY = y
  }

  const x0 = Math.max(0, Math.floor(minX))
  const x1 = Math.min(sampleWidth - 1, Math.ceil(maxX))
  const y0 = Math.max(0, Math.floor(minY))
  const y1 = Math.min(sampleHeight - 1, Math.ceil(maxY))

  let r = 0
  let g = 0
  let b = 0
  let count = 0

  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      if (pointInPolygon(x + 0.5, y + 0.5, vertices)) {
        const index = (y * sampleWidth + x) * 4
        r += data[index]
        g += data[index + 1]
        b += data[index + 2]
        count += 1
      }
    }
  }

  if (count > 0) return [r / count, g / count, b / count]

  const fx = Math.max(0, Math.min(sampleWidth - 1, Math.round(cx)))
  const fy = Math.max(0, Math.min(sampleHeight - 1, Math.round(cy)))
  const index = (fy * sampleWidth + fx) * 4
  return [data[index], data[index + 1], data[index + 2]]
}

export function averageTileColors(tiles, image, imageWidth) {
  const { data, width, height } = sampleImage(image)
  const factor = width / imageWidth

  return tiles.map((tile) =>
    averagePolygonColor(
      data,
      width,
      height,
      tile.vertices.map(([x, y]) => [x * factor, y * factor]),
      tile.cx * factor,
      tile.cy * factor
    )
  )
}

function getFontFactor(shape) {
  switch (shape) {
    case "hexagon":
      return 0.32
    case "diamond":
      return 0.34
    default:
      return 0.42
  }
}

function getLegendColumns(width) {
  const available = width - LEGEND_PADDING * 2
  return Math.max(1, Math.floor((available + LEGEND_GAP) / (LEGEND_SWATCH + LEGEND_GAP)))
}

function getLegendHeight(count, width) {
  const columns = getLegendColumns(width / 2)
  const rows = Math.ceil(count / columns)
  const itemHeight = LEGEND_SWATCH + 6 + LEGEND_LABEL_SIZE
  return LEGEND_PADDING + LEGEND_TITLE_HEIGHT + rows * itemHeight + (rows - 1) * LEGEND_GAP + LEGEND_PADDING
}

function drawLegend(context, palette, width, startY) {
  const legendWidth = width / 2
  const offsetX = (width - legendWidth) / 2
  const columns = getLegendColumns(legendWidth)
  const itemHeight = LEGEND_SWATCH + 6 + LEGEND_LABEL_SIZE
  const itemWidth = LEGEND_SWATCH + LEGEND_GAP

  let x = offsetX + LEGEND_PADDING
  let y = startY + LEGEND_PADDING

  context.fillStyle = "#000000"
  context.font = `700 ${LEGEND_TITLE_SIZE}px system-ui, -apple-system, "Segoe UI", sans-serif`
  context.textAlign = "left"
  context.textBaseline = "top"
  context.fillText("Leyenda", x, y)
  y += LEGEND_TITLE_HEIGHT

  context.textAlign = "center"

  palette.forEach((color, index) => {
    const column = index % columns
    const row = Math.floor(index / columns)
    const itemX = x + column * itemWidth
    const itemY = y + row * (itemHeight + LEGEND_GAP)

    context.fillStyle = rgbString(color)
    context.fillRect(itemX, itemY, LEGEND_SWATCH, LEGEND_SWATCH)
    context.strokeStyle = "rgba(0, 0, 0, 0.25)"
    context.lineWidth = 1
    context.strokeRect(itemX, itemY, LEGEND_SWATCH, LEGEND_SWATCH)

    context.fillStyle = "#000000"
    context.font = `600 ${LEGEND_LABEL_SIZE}px system-ui, -apple-system, "Segoe UI", sans-serif`
    context.textBaseline = "top"
    context.fillText(String(index + 1), itemX + LEGEND_SWATCH / 2, itemY + LEGEND_SWATCH + 6)
  })
}

export function renderSheet(canvas, result, { blank = false, legend = false, margin = 0 } = {}) {
  const { shape, tiles, palette, assignments, scale, imageWidth, imageHeight } = result
  const outScale = CELL_SIZE / scale
  const marginPx = margin * outScale

  const width = Math.round((imageWidth + margin * 2) * outScale)
  const height = Math.round((imageHeight + margin * 2) * outScale)
  const legendHeight = legend ? getLegendHeight(palette.length, width) : 0

  canvas.width = width
  canvas.height = height + legendHeight

  const context = canvas.getContext("2d")
  context.fillStyle = "#ffffff"
  context.fillRect(0, 0, canvas.width, canvas.height)

  context.lineWidth = 1
  context.strokeStyle = blank ? "#000000" : "rgba(20, 21, 28, 0.4)"

  for (let i = 0; i < tiles.length; i++) {
    const tile = tiles[i]
    const color = palette[assignments[i]]

    context.beginPath()
    tile.vertices.forEach(([x, y], index) => {
      const px = x * outScale + marginPx
      const py = y * outScale + marginPx
      if (index === 0) context.moveTo(px, py)
      else context.lineTo(px, py)
    })
    context.closePath()

    if (!blank) {
      context.fillStyle = rgbString(color)
      context.fill()
    }
    context.stroke()
  }

  const fontSize = Math.max(9, Math.floor(CELL_SIZE * getFontFactor(shape)))
  context.font = `600 ${fontSize}px system-ui, -apple-system, "Segoe UI", sans-serif`
  context.textAlign = "center"
  context.textBaseline = "middle"

  for (let i = 0; i < tiles.length; i++) {
    const tile = tiles[i]
    const color = palette[assignments[i]]
    context.fillStyle = blank ? "#000000" : getContrastText(color)
    context.fillText(String(assignments[i] + 1), tile.cx * outScale + marginPx, tile.cy * outScale + marginPx)
  }

  if (legend) {
    drawLegend(context, palette, width, height)
  }
}

export function createResultCanvas(result, options) {
  const canvas = document.createElement("canvas")
  renderSheet(canvas, result, options)
  return canvas
}

export function downloadPNG(result) {
  const canvas = createResultCanvas(result, { blank: true, legend: true, margin: result.scale * 1.5 })
  canvas.toBlob((blob) => {
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "painting-colors.png"
    link.click()
    URL.revokeObjectURL(url)
  })
}

import { rgbString, getContrastText } from "./colorQuantization.js"

const CELL_SIZE = 56
const MAX_DIMENSION = 2800
const LEGEND_PADDING = 24
const LEGEND_SWATCH = 40
const LEGEND_GAP = 16
const LEGEND_LABEL_SIZE = 14
const LEGEND_TITLE_SIZE = 18
const LEGEND_TITLE_HEIGHT = 30

export function computeRows(width, height, columns) {
  const cols = Math.max(1, Math.round(columns))
  return Math.max(1, Math.round((cols * height) / width))
}

export function computeCellColors(image, columns, rows) {
  const canvas = document.createElement("canvas")
  canvas.width = columns
  canvas.height = rows

  const context = canvas.getContext("2d", { willReadFrequently: true })
  context.imageSmoothingEnabled = true
  context.imageSmoothingQuality = "high"
  context.drawImage(image, 0, 0, columns, rows)

  const { data } = context.getImageData(0, 0, columns, rows)
  const cells = []

  for (let i = 0; i < columns * rows; i++) {
    const offset = i * 4
    cells.push([data[offset], data[offset + 1], data[offset + 2]])
  }

  return cells
}

export function getCellSize(columns, rows) {
  return Math.max(8, Math.min(CELL_SIZE, Math.floor(MAX_DIMENSION / Math.max(columns, rows))))
}

function getLegendColumns(width) {
  const available = width - LEGEND_PADDING * 2
  return Math.max(1, Math.floor((available + LEGEND_GAP) / (LEGEND_SWATCH + LEGEND_GAP)))
}

function getLegendHeight(count, width) {
  const columns = getLegendColumns(width)
  const rows = Math.ceil(count / columns)
  const itemHeight = LEGEND_SWATCH + 6 + LEGEND_LABEL_SIZE
  return LEGEND_PADDING + LEGEND_TITLE_HEIGHT + rows * itemHeight + (rows - 1) * LEGEND_GAP + LEGEND_PADDING
}

function drawLegend(context, palette, width, startY) {
  const columns = getLegendColumns(width)
  const itemHeight = LEGEND_SWATCH + 6 + LEGEND_LABEL_SIZE
  const itemWidth = LEGEND_SWATCH + LEGEND_GAP

  let x = LEGEND_PADDING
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

export function renderGrid(canvas, result, { blank = false, legend = false } = {}) {
  const { cols, rows, palette, assignments } = result
  const cellSize = getCellSize(cols, rows)

  const gridWidth = cols * cellSize
  const gridHeight = rows * cellSize
  const legendHeight = legend ? getLegendHeight(palette.length, gridWidth) : 0

  canvas.width = gridWidth
  canvas.height = gridHeight + legendHeight

  const context = canvas.getContext("2d")
  context.fillStyle = "#ffffff"
  context.fillRect(0, 0, canvas.width, canvas.height)

  if (!blank) {
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const color = palette[assignments[y * cols + x]]
        context.fillStyle = rgbString(color)
        context.fillRect(x * cellSize, y * cellSize, cellSize, cellSize)
      }
    }
  }

  context.strokeStyle = blank ? "#000000" : "rgba(20, 21, 28, 0.4)"
  context.lineWidth = 1

  for (let x = 0; x <= cols; x++) {
    context.beginPath()
    context.moveTo(x * cellSize, 0)
    context.lineTo(x * cellSize, rows * cellSize)
    context.stroke()
  }

  for (let y = 0; y <= rows; y++) {
    context.beginPath()
    context.moveTo(0, y * cellSize)
    context.lineTo(cols * cellSize, y * cellSize)
    context.stroke()
  }

  const fontSize = Math.max(10, Math.floor(cellSize * 0.42))
  context.font = `600 ${fontSize}px system-ui, -apple-system, "Segoe UI", sans-serif`
  context.textAlign = "center"
  context.textBaseline = "middle"

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const index = y * cols + x
      const color = palette[assignments[index]]
      context.fillStyle = blank ? "#000000" : getContrastText(color)
      context.fillText(String(assignments[index] + 1), x * cellSize + cellSize / 2, y * cellSize + cellSize / 2)
    }
  }

  if (legend) {
    drawLegend(context, palette, gridWidth, gridHeight)
  }
}

export function createResultCanvas(result, options) {
  const canvas = document.createElement("canvas")
  renderGrid(canvas, result, options)
  return canvas
}

export function downloadPNG(result) {
  const canvas = createResultCanvas(result, { blank: true, legend: true })
  canvas.toBlob((blob) => {
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "painting-colors.png"
    link.click()
    URL.revokeObjectURL(url)
  })
}

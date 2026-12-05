export function pointInPolygon(px, py, vertices) {
  let inside = false

  for (let i = 0, j = vertices.length - 1; i < vertices.length; j = i++) {
    const xi = vertices[i][0]
    const yi = vertices[i][1]
    const xj = vertices[j][0]
    const yj = vertices[j][1]

    if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) {
      inside = !inside
    }
  }

  return inside
}

function bboxIntersects(vertices, width, height) {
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

  return maxX > 0 && minX < width && maxY > 0 && minY < height
}

function buildSquares(s, width, height) {
  const cols = Math.ceil(width / s)
  const rows = Math.ceil(height / s)
  const tiles = []

  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const cx = (i + 0.5) * s
      const cy = (j + 0.5) * s
      tiles.push({
        cx,
        cy,
        vertices: [
          [cx - s / 2, cy - s / 2],
          [cx + s / 2, cy - s / 2],
          [cx + s / 2, cy + s / 2],
          [cx - s / 2, cy + s / 2],
        ],
      })
    }
  }

  return tiles
}

function buildHexagons(scale, width, height) {
  const a = scale / 2
  const h = a * Math.sqrt(3)
  const horizontalPitch = 1.5 * a
  const verticalPitch = h / 2
  const tiles = []

  const pMin = -1
  const pMax = Math.ceil(width / horizontalPitch) + 1
  const qMin = -1
  const qMax = Math.ceil(height / verticalPitch) + 1

  for (let p = pMin; p <= pMax; p++) {
    for (let q = qMin; q <= qMax; q++) {
      if ((p - q) % 2 !== 0) continue

      const cx = horizontalPitch * p
      const cy = verticalPitch * q
      const vertices = [
        [cx + a, cy],
        [cx + a / 2, cy + h / 2],
        [cx - a / 2, cy + h / 2],
        [cx - a, cy],
        [cx - a / 2, cy - h / 2],
        [cx + a / 2, cy - h / 2],
      ]

      if (bboxIntersects(vertices, width, height)) tiles.push({ cx, cy, vertices })
    }
  }

  return tiles
}

function buildDiamonds(scale, width, height) {
  const r = scale / 2
  const tiles = []

  const pMin = -1
  const pMax = Math.ceil(width / r) + 1
  const qMin = -1
  const qMax = Math.ceil(height / r) + 1

  for (let p = pMin; p <= pMax; p++) {
    for (let q = qMin; q <= qMax; q++) {
      if ((p - q) % 2 !== 0) continue

      const cx = r * p
      const cy = r * q
      const vertices = [
        [cx, cy - r],
        [cx + r, cy],
        [cx, cy + r],
        [cx - r, cy],
      ]

      if (bboxIntersects(vertices, width, height)) tiles.push({ cx, cy, vertices })
    }
  }

  return tiles
}

export function buildTiles(shape, scale, width, height) {
  switch (shape) {
    case "hexagon":
      return buildHexagons(scale, width, height)
    case "diamond":
      return buildDiamonds(scale, width, height)
    case "square":
    default:
      return buildSquares(scale, width, height)
  }
}

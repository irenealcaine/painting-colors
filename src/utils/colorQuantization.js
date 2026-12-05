function squaredDistance(a, b) {
  const dr = a[0] - b[0]
  const dg = a[1] - b[1]
  const db = a[2] - b[2]
  return dr * dr + dg * dg + db * db
}

function initCentroids(points, k) {
  const centroids = [points[Math.floor(Math.random() * points.length)]]

  while (centroids.length < k) {
    const distances = points.map((point) => {
      let min = Infinity
      for (const centroid of centroids) {
        const distance = squaredDistance(point, centroid)
        if (distance < min) min = distance
      }
      return min
    })

    const total = distances.reduce((sum, distance) => sum + distance, 0)
    let remaining = Math.random() * total
    let index = 0

    for (let i = 0; i < distances.length; i++) {
      remaining -= distances[i]
      if (remaining <= 0) {
        index = i
        break
      }
    }

    centroids.push(points[index])
  }

  return centroids
}

function nearestCentroid(point, centroids) {
  let best = 0
  let bestDistance = Infinity

  for (let i = 0; i < centroids.length; i++) {
    const distance = squaredDistance(point, centroids[i])
    if (distance < bestDistance) {
      bestDistance = distance
      best = i
    }
  }

  return best
}

export function kMeans(points, k, maxIterations = 24) {
  k = Math.max(1, Math.min(k, points.length))
  const centroids = initCentroids(points, k)
  const assignments = new Array(points.length).fill(0)

  for (let iteration = 0; iteration < maxIterations; iteration++) {
    let changed = false

    for (let i = 0; i < points.length; i++) {
      const nearest = nearestCentroid(points[i], centroids)
      if (nearest !== assignments[i]) {
        assignments[i] = nearest
        changed = true
      }
    }

    const sums = Array.from({ length: k }, () => [0, 0, 0, 0])

    for (let i = 0; i < points.length; i++) {
      const cluster = assignments[i]
      sums[cluster][0] += points[i][0]
      sums[cluster][1] += points[i][1]
      sums[cluster][2] += points[i][2]
      sums[cluster][3] += 1
    }

    for (let c = 0; c < k; c++) {
      if (sums[c][3] > 0) {
        centroids[c] = [
          sums[c][0] / sums[c][3],
          sums[c][1] / sums[c][3],
          sums[c][2] / sums[c][3],
        ]
      } else {
        centroids[c] = points[Math.floor(Math.random() * points.length)]
      }
    }

    if (!changed) break
  }

  return { centroids, assignments }
}

function toLinear(channel) {
  const c = channel / 255
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}

export function relativeLuminance([r, g, b]) {
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)
}

export function getContrastText(color) {
  return relativeLuminance(color) > 0.5 ? "#000000" : "#ffffff"
}

export function rgbString([r, g, b]) {
  return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`
}

export function sortPaletteByLuminance(centroids, assignments) {
  const order = centroids
    .map((color, index) => ({ index, luminance: relativeLuminance(color) }))
    .sort((a, b) => b.luminance - a.luminance)

  const remap = new Map()
  order.forEach((entry, newIndex) => remap.set(entry.index, newIndex))

  return {
    palette: order.map((entry) => centroids[entry.index]),
    assignments: assignments.map((assignment) => remap.get(assignment)),
  }
}

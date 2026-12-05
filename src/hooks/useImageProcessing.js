import { useCallback, useEffect, useState } from "react"
import { computeRows, computeCellColors } from "../utils/grid.js"
import { kMeans, sortPaletteByLuminance } from "../utils/colorQuantization.js"

const DEFAULT_COLUMNS = 24
const DEFAULT_COLORS = 8

export function useImageProcessing() {
  const [image, setImage] = useState(null)
  const [columns, setColumns] = useState(DEFAULT_COLUMNS)
  const [colors, setColors] = useState(DEFAULT_COLORS)
  const [result, setResult] = useState(null)

  const loadImage = useCallback((file) => {
    const url = URL.createObjectURL(file)
    const element = new Image()

    element.onload = () => {
      setImage((previous) => {
        if (previous) URL.revokeObjectURL(previous.url)
        return { element, url, width: element.naturalWidth, height: element.naturalHeight }
      })
    }

    element.src = url
  }, [])

  const reset = useCallback(() => {
    setImage((previous) => {
      if (previous) URL.revokeObjectURL(previous.url)
      return null
    })
    setResult(null)
  }, [])

  useEffect(() => {
    if (!image) return

    const rows = computeRows(image.width, image.height, columns)
    const cellColors = computeCellColors(image.element, columns, rows)
    const { centroids, assignments } = kMeans(cellColors, colors)
    const sorted = sortPaletteByLuminance(centroids, assignments)

    setResult({
      cols: columns,
      rows,
      palette: sorted.palette,
      assignments: sorted.assignments,
    })
  }, [image, columns, colors])

  return { image, columns, colors, result, loadImage, reset, setColumns, setColors }
}

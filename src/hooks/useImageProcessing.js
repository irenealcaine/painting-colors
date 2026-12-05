import { useCallback, useEffect, useState } from "react"
import { buildTiles } from "../utils/tiles.js"
import { averageTileColors } from "../utils/grid.js"
import { kMeans, sortPaletteByLuminance } from "../utils/colorQuantization.js"

const DEFAULT_COLUMNS = 24
const DEFAULT_COLORS = 8
const PROCESS_DEBOUNCE = 120

export function useImageProcessing() {
  const [image, setImage] = useState(null)
  const [shape, setShape] = useState("square")
  const [columns, setColumns] = useState(DEFAULT_COLUMNS)
  const [colors, setColors] = useState(DEFAULT_COLORS)
  const [base, setBase] = useState(null)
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
    setBase(null)
    setResult(null)
  }, [])

  useEffect(() => {
    if (!image) {
      setBase(null)
      return
    }

    const timer = setTimeout(() => {
      const scale = image.width / columns
      const tiles = buildTiles(shape, scale, image.width, image.height)
      const cellColors = averageTileColors(tiles, image.element, image.width)

      setBase({
        shape,
        tiles,
        cellColors,
        scale,
        imageWidth: image.width,
        imageHeight: image.height,
      })
    }, PROCESS_DEBOUNCE)

    return () => clearTimeout(timer)
  }, [image, shape, columns])

  useEffect(() => {
    if (!base) {
      setResult(null)
      return
    }

    const { centroids, assignments } = kMeans(base.cellColors, colors)
    const sorted = sortPaletteByLuminance(centroids, assignments)

    setResult({
      shape: base.shape,
      tiles: base.tiles,
      scale: base.scale,
      imageWidth: base.imageWidth,
      imageHeight: base.imageHeight,
      palette: sorted.palette,
      assignments: sorted.assignments,
    })
  }, [base, colors])

  return { image, shape, columns, colors, result, loadImage, reset, setShape, setColumns, setColors }
}

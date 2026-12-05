import { useEffect, useRef } from "react"
import { renderSheet } from "../utils/grid.js"
import "./ImageCanvas.css"

function ImageCanvas({ result }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (result && canvasRef.current) {
      renderSheet(canvasRef.current, result)
    }
  }, [result])

  if (!result) return null

  return (
    <div className="image-canvas">
      <canvas ref={canvasRef} className="image-canvas__element" role="img" aria-label="Vista previa de la lámina de pintar por números generada" />
    </div>
  )
}

export default ImageCanvas

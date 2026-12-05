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
      <canvas ref={canvasRef} className="image-canvas__element" />
    </div>
  )
}

export default ImageCanvas

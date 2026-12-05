import "./ShapePreview.css"

function hexPoints(cx, cy, r) {
  const h = r * 0.866
  return `${cx + r},${cy} ${cx + r / 2},${cy + h} ${cx - r / 2},${cy + h} ${cx - r},${cy} ${cx - r / 2},${cy - h} ${cx + r / 2},${cy - h}`
}

function ShapePreview({ shape }) {
  if (shape === "hexagon") {
    const r = 6.5
    const dx = r * 1.5
    const dy = r * 0.866
    return (
      <svg viewBox="0 0 48 48" className="shape-preview" aria-hidden="true">
        <polygon points={hexPoints(24, 16, r)} />
        <polygon points={hexPoints(24 - dx, 16 + dy, r)} />
        <polygon points={hexPoints(24 + dx, 16 + dy, r)} />
      </svg>
    )
  }

  if (shape === "diamond") {
    return (
      <svg viewBox="0 0 48 48" className="shape-preview" aria-hidden="true">
        <polygon points="24,4 34,14 24,24 14,14" />
        <polygon points="24,24 34,34 24,44 14,34" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 48 48" className="shape-preview" aria-hidden="true">
      <rect x="6" y="6" width="16" height="16" rx="4" />
      <rect x="26" y="6" width="16" height="16" rx="4" />
      <rect x="6" y="26" width="16" height="16" rx="4" />
      <rect x="26" y="26" width="16" height="16" rx="4" />
    </svg>
  )
}

export default ShapePreview

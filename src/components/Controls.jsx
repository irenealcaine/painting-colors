import { Box, Button, Slider, Typography } from "@mui/material"
import ShapePreview from "./ShapePreview.jsx"
import "./Controls.css"

const SHAPES = [
  { value: "square", label: "Cuadrícula" },
  { value: "hexagon", label: "Hexágonos" },
  { value: "diamond", label: "Rombos" },
]

function Controls({ shape, columns, colors, onShapeChange, onColumnsChange, onColorsChange, onChangeImage }) {
  return (
    <Box component="section" className="controls">
      <Box className="controls-header">
        <Typography variant="h6" component="h2">
          Ajustes
        </Typography>
        <Button variant="text" size="small" onClick={onChangeImage}>
          Cambiar imagen
        </Button>
      </Box>

      <Box className="control control--shape">
        <Typography variant="body2" className="control-label">
          Forma de las celdas
        </Typography>
        <Box className="shape-cards">
          {SHAPES.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              className={`shape-card${shape === value ? " shape-card--active" : ""}`}
              onClick={() => onShapeChange(value)}
              aria-pressed={shape === value}
            >
              <ShapePreview shape={value} />
              <span className="shape-card__label">{label}</span>
            </button>
          ))}
        </Box>
      </Box>

      <Box className="controls-grid">
        <Box className="control">
          <Typography variant="body2" className="control-label">
            Densidad · {columns}
          </Typography>
          <Slider
            value={columns}
            min={8}
            max={64}
            step={1}
            valueLabelDisplay="auto"
            onChange={(_, value) => onColumnsChange(value)}
            aria-label="Densidad de cuadrícula"
          />
        </Box>

        <Box className="control">
          <Typography variant="body2" className="control-label">
            Número de colores · {colors}
          </Typography>
          <Slider
            value={colors}
            min={2}
            max={24}
            step={1}
            valueLabelDisplay="auto"
            onChange={(_, value) => onColorsChange(value)}
            aria-label="Número de colores"
          />
        </Box>
      </Box>
    </Box>
  )
}

export default Controls

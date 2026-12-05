import { Box, Button, Slider, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material"
import "./Controls.css"

function Controls({ shape, columns, colors, onShapeChange, onColumnsChange, onColorsChange, onChangeImage }) {
  const handleShape = (_, value) => {
    if (value) onShapeChange(value)
  }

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
        <ToggleButtonGroup value={shape} exclusive size="small" fullWidth onChange={handleShape} aria-label="Forma de las celdas">
          <ToggleButton value="square">Cuadrícula</ToggleButton>
          <ToggleButton value="hexagon">Hexágonos</ToggleButton>
          <ToggleButton value="diamond">Rombos</ToggleButton>
        </ToggleButtonGroup>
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

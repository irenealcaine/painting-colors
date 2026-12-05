import { Box, Button, Slider, Typography } from "@mui/material"
import "./Controls.css"

function Controls({ columns, colors, onColumnsChange, onColorsChange, onChangeImage }) {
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

      <Box className="controls-grid">
        <Box className="control">
          <Typography variant="body2" className="control-label">
            Densidad de cuadrícula · {columns} columnas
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

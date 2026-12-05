import { Box, Typography } from "@mui/material"
import { rgbString } from "../utils/colorQuantization.js"
import "./Legend.css"

function Legend({ palette }) {
  if (!palette) return null

  return (
    <Box component="aside" className="legend">
      <Typography variant="h6" component="h2" className="legend-title">
        Leyenda de colores
      </Typography>
      <Box className="legend-grid">
        {palette.map((color, index) => (
          <Box key={index} className="legend-item">
            <Box className="legend-swatch" style={{ backgroundColor: rgbString(color) }} />
            <Typography variant="body2" className="legend-number">
              {index + 1}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export default Legend

import { Box, Container, Button, Stack } from "@mui/material"
import Navbar from "./components/Navbar.jsx"
import UploadZone from "./components/UploadZone.jsx"
import Controls from "./components/Controls.jsx"
import ImageCanvas from "./components/ImageCanvas.jsx"
import Legend from "./components/Legend.jsx"
import Footer from "./components/Footer.jsx"
import { useImageProcessing } from "./hooks/useImageProcessing.js"
import { downloadPNG } from "./utils/grid.js"
import "./App.css"

function App({ mode, onToggleTheme }) {
  const { image, shape, columns, colors, result, loadImage, reset, setShape, setColumns, setColors } = useImageProcessing()

  return (
    <Box className="app">
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <Navbar mode={mode} onToggleTheme={onToggleTheme} />
      <Container component="main" id="contenido" tabIndex={-1} maxWidth="lg" className="app-main">
        {!image ? (
          <UploadZone onImage={loadImage} />
        ) : (
          <>
            <Controls
              shape={shape}
              columns={columns}
              colors={colors}
              onShapeChange={setShape}
              onColumnsChange={setColumns}
              onColorsChange={setColors}
              onChangeImage={reset}
            />

            <Box className="workspace">
              <Box className="workspace-canvas">
                <ImageCanvas result={result} />
                <Stack direction="row" spacing={1} className="workspace-actions">
                  <Button variant="contained" disabled={!result} onClick={() => downloadPNG(result)}>
                    Descargar plantilla
                  </Button>
                </Stack>
              </Box>
              <Legend palette={result?.palette} />
            </Box>
          </>
        )}
      </Container>
      <Footer />
    </Box>
  )
}

export default App

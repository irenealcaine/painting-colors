import { useRef, useState } from "react"
import { Box, Button, Typography } from "@mui/material"
import "./UploadZone.css"

function UploadZone({ onImage }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  const openPicker = () => inputRef.current?.click()

  const handleFiles = (files) => {
    const file = files && files[0]
    if (file && file.type.startsWith("image/")) {
      onImage(file)
    }
  }

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      openPicker()
    }
  }

  return (
    <Box className="empty-state">
      <Typography variant="h5" component="h1" className="upload-title">
        Convierte tu imagen en una lámina de pintar por números
      </Typography>

      <Box
        role="button"
        tabIndex={0}
        aria-label="Subir imagen: arrastra un archivo o pulsa para seleccionarlo"
        className={`upload-zone${dragging ? " upload-zone--dragging" : ""}`}
        onClick={openPicker}
        onKeyDown={handleKeyDown}
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          handleFiles(event.dataTransfer.files)
        }}
      >
        <Typography variant="body1" className="upload-subtitle">
          Arrastra una imagen aquí o elige un archivo de tu dispositivo.
        </Typography>
        <Button variant="contained" size="large" component="span" tabIndex={-1}>
          Seleccionar imagen
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(event) => {
            handleFiles(event.target.files)
            event.target.value = ""
          }}
        />
      </Box>
    </Box>
  )
}

export default UploadZone

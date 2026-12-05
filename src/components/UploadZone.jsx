import { useRef, useState } from "react"
import { Box, Button, Typography } from "@mui/material"
import "./UploadZone.css"

function UploadZone({ onImage }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  const handleFiles = (files) => {
    const file = files && files[0]
    if (file && file.type.startsWith("image/")) {
      onImage(file)
    }
  }

  return (
    <Box
      className={`upload-zone${dragging ? " upload-zone--dragging" : ""}`}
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
      onClick={() => inputRef.current?.click()}
    >
      <Typography variant="h5" component="h1" className="upload-title">
        Convierte tu imagen en una lámina de pintar por números
      </Typography>
      <Typography variant="body1" className="upload-subtitle">
        Arrastra una imagen aquí o elige un archivo de tu dispositivo.
      </Typography>
      <Button variant="contained" size="large" component="span">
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
  )
}

export default UploadZone

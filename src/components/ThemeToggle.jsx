import { IconButton } from "@mui/material"
import { MdDarkMode, MdLightMode } from "react-icons/md"
import "./ThemeToggle.css"

function ThemeToggle({ mode, onToggle }) {
  const label = mode === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"

  return (
    <IconButton onClick={onToggle} color="inherit" aria-label={label} title={label} size="large" className="theme-toggle">
      {mode === "dark" ? <MdLightMode /> : <MdDarkMode />}
    </IconButton>
  )
}

export default ThemeToggle

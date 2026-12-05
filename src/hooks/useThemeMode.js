import { useCallback, useEffect, useState } from "react"

const STORAGE_KEY = "painting-colors-theme"

function getInitialMode() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === "light" || stored === "dark") return stored
  return "dark"
}

export function useThemeMode() {
  const [mode, setMode] = useState(getInitialMode)

  useEffect(() => {
    document.documentElement.dataset.theme = mode
    localStorage.setItem(STORAGE_KEY, mode)

    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) {
      themeColor.setAttribute("content", mode === "dark" ? "#1a1426" : "#fbf8ff")
    }
  }, [mode])

  const toggleMode = useCallback(() => {
    setMode((previous) => (previous === "dark" ? "light" : "dark"))
  }, [])

  return { mode, toggleMode }
}

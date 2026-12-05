import { createTheme } from "@mui/material/styles"

const FONT_FAMILY = '"Nunito", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
const GRADIENT = "linear-gradient(135deg, #7c5cff 0%, #ff5c8a 55%, #ff9a3c 100%)"
const GRADIENT_HOVER = "linear-gradient(135deg, #6a48f0 0%, #f04a76 55%, #f58a1f 100%)"

export function createAppTheme(mode) {
  const isLight = mode === "light"

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isLight ? "#7c5cff" : "#a78bfa",
      },
      secondary: {
        main: "#ff5c8a",
      },
      background: {
        default: isLight ? "#fbf8ff" : "#1a1426",
        paper: isLight ? "#ffffff" : "#241c33",
      },
      text: {
        primary: isLight ? "#2a2138" : "#f1eef7",
        secondary: isLight ? "#7a6f8f" : "#b3a8c7",
      },
    },
    shape: {
      borderRadius: 16,
    },
    typography: {
      fontFamily: FONT_FAMILY,
      h4: { fontWeight: 800 },
      h5: { fontWeight: 800 },
      h6: { fontWeight: 800 },
      button: { fontWeight: 700, textTransform: "none" },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            paddingLeft: 20,
            paddingRight: 20,
          },
          containedPrimary: {
            background: GRADIENT,
            color: "#ffffff",
            boxShadow: "none",
            "&:hover": {
              background: GRADIENT_HOVER,
              boxShadow: "none",
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
    },
  })
}

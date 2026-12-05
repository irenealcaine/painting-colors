import { AppBar, Container, Toolbar, Typography } from "@mui/material"
import ThemeToggle from "./ThemeToggle.jsx"
import "./Navbar.css"

function Navbar({ mode, onToggleTheme }) {
  return (
    <AppBar position="sticky" color="default" elevation={0} className="navbar">
      <Container maxWidth="lg">
        <Toolbar disableGutters className="navbar-toolbar">
          <Typography variant="h6" component="span" className="navbar-title">
            Painting Colors
          </Typography>
          <ThemeToggle mode={mode} onToggle={onToggleTheme} />
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Navbar

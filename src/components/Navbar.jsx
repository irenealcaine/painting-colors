import { AppBar, Container, Toolbar, Typography } from "@mui/material"
import "./Navbar.css"

function Navbar() {
  return (
    <AppBar position="sticky" color="default" elevation={0} className="navbar">
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <Typography variant="h6" component="span" className="navbar-title">
            Painting Colors
          </Typography>
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Navbar

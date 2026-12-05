import { Box, Container, Link, Typography } from "@mui/material"
import "./Footer.css"

function Footer() {
  return (
    <Box component="footer" className="footer">
      <Container maxWidth="lg" className="footer-inner">
        <Typography variant="body2" className="footer-note">
          Painting Colors
        </Typography>
        <Box className="footer-links">
          <Link href="mailto:irenealcainealvarez@gmail.com" underline="hover">
            Email
          </Link>
          <Link href="https://www.linkedin.com/in/irenealcaine/" target="_blank" rel="noreferrer" underline="hover" aria-label="LinkedIn (se abre en una pestaña nueva)">
            LinkedIn
          </Link>
          <Link href="https://github.com/irenealcaine" target="_blank" rel="noreferrer" underline="hover" aria-label="GitHub (se abre en una pestaña nueva)">
            GitHub
          </Link>
        </Box>
      </Container>
    </Box>
  )
}

export default Footer

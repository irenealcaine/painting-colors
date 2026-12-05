# Painting Colors

Upload an image and turn it into a printable paint-by-numbers sheet. The app splits the image into a grid of cells, reduces it to a limited palette of colors, and labels each cell with a number. A legend maps each number to its color so you can paint it by hand.

## Features

- Drag & drop or file-picker image upload.
- Adjustable grid density (number of columns).
- Adjustable number of colors in the palette.
- Automatic color quantization with k-means.
- Live preview of the generated sheet.
- Color legend (number + swatch).
- Download a blank template (grid + numbers) with its color legend as a PNG.
- Dark mode, responsive layout, and installable as a PWA.

## Tech stack

- React 19
- Vite 8
- JavaScript (ES6+)
- Material UI (MUI)
- Canvas API for image processing
- pnpm

## Getting started

```bash
pnpm install
pnpm dev
```

Other scripts:

```bash
pnpm build      # production build
pnpm preview    # preview the production build
pnpm icons      # regenerate the placeholder PWA icons
```

## How it works

1. The uploaded image is drawn onto an offscreen canvas and downscaled to a working resolution.
2. The image is divided into a grid: one cell per column, with rows derived from the aspect ratio to keep cells square.
3. The average color of each cell is computed.
4. k-means clustering reduces all cell colors to the selected number of colors (the palette).
5. The palette is sorted by luminance and each cell is assigned a number.
6. The result is rendered to a canvas with cells, grid lines, and numbers (using a contrasting text color for readability).
7. The same result is used to render the blank template (white cells, grid lines, and numbers only) together with a color legend below, which is what gets downloaded for painting by hand.

## Project structure

```text
src/
├── components/         # UI components (one per file, with a matching CSS file)
├── hooks/              # useImageProcessing
├── utils/              # colorQuantization (k-means) and grid (rendering)
├── styles/             # variables.css (design tokens)
├── App.jsx
├── main.jsx
└── theme.js
```

## Contact

- Email: irenealcainealvarez@gmail.com
- LinkedIn: https://www.linkedin.com/in/irenealcaine/
- GitHub: https://github.com/irenealcaine

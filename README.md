# Dokhin Hawa (দখিন হাওয়া) Plants

An [interactive plantation map](https://mom-jochhona.github.io/dokhin-hawa-plants/) for **দখিন হাওয়া**.

## Purpose

A small project to document and explore a plantation through an interactive map. It brings together planting locations and photographs in one place, making it easier to observe, explore and document the plantation over time.

## Features

- Interactive SVG-based plantation map.
- Zoom and pan using mouse, touchpad and touchscreen gestures.
- Pinch-to-zoom support on mobile devices.
- Individually identifiable plantation pits.
- Pit details and associated photographs in a modal viewer.
- Photograph navigation within a pit.
- Navigation between pits.
- Filter pits by plant status and species.
- Shareable URLs that preserve selected filters and the currently open pit.
- Image loading indicator for externally hosted photographs.

## Project structure

```text
demo/
  components/
    header/
    footer/
  css/
    tokens.css
    base.css
    responsive.css
    styles.css
  images/
  js/
    app.js
    data.js
    config.js
  index.template.html

lib/
  components/
    filters/
    map/
    modal/
    zoom-control/
  state/
  utils/

scripts/
  assemble-html.mjs
  assemble-html.test.js
  build-demo.mjs
  optimize_images.py
  update-schema.js
  validate-data.mjs

.github/
  workflows/
    build-deploy.yml

dist/                 # Generated demo build output
```

## Architecture

The repository contains two distinct parts: a reusable library and a demo application.

### Library

The `lib/` directory contains reusable application components and utilities.

- `lib/components/`: Reusable UI components. Each component keeps its markup, styles, implementation and tests together.
- `lib/state/`: URL and browser history state management.
- `lib/utils/`: Shared utility functions.

The library uses native JavaScript modules, CSS and HTML. It does not have a separate build process.

Tests are co-located with the implementation they cover.

### Demo application

The `demo/` directory contains the application used to demonstrate and validate the library.

- `demo/index.template.html`: Page template. HTML fragments from `demo/components/` and `lib/components/` are included during the build.
- `demo/js/app.js`: Application entry point and coordination between modules.
- `demo/js/data.js`: Source of truth for plantation pit data and plant status definitions.
- `demo/js/config.js`: Application configuration, including the photograph base URL.
- `demo/css/`: Application styles and design tokens.
- `demo/components/`: Application-specific header and footer.
- `demo/images/`: Images and favicon assets used by the demo.

The demo imports reusable functionality directly from `lib/`.

### Build output

The demo build generates the `dist/` directory:

```text
dist/
  index.html
  style.css
  app.js
  data.js
  images/
```

The build:

- Assembles the HTML template and its fragments.
- Bundles the demo and required library JavaScript into `app.js`.
- Bundles the CSS into `style.css`.
- Copies `demo/js/data.js` unchanged.
- Copies the demo images.

The generated `dist/` directory is not committed to the repository. It is the deployment artifact used by GitHub Pages.

## Development

The project requires Node.js 26 or newer.

Install dependencies:

```bash
npm ci
```

### Run tests

```bash
npm test
```

This runs:

- ESLint.
- Prettier formatting checks.
- Node.js built-in tests.

To run linting separately:

```bash
npm run lint
```

To check formatting without modifying files:

```bash
npm run format:check
```

To format files:

```bash
npm run format
```

### Test coverage

```bash
npm run test:coverage
```

Coverage reports are generated in the `coverage/` directory.

### Validate plantation data

```bash
npm run validate:data
```

### Update the data schema

Make the required schema changes in `scripts/update-schema.js`, then run:

```bash
node scripts/update-schema.js
```

Review the resulting changes to `demo/js/data.js` before committing.

### Build the demo

```bash
npm run build:demo
```

This generates the deployable application in `dist/`.

To run the built demo locally:

```bash
cd dist
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

## Photograph optimisation

Photographs are hosted externally using ImageKit and are not stored in this repository.

The project includes a Python script to optimize JPEG photographs from `photos-original/`.

The script:

- Processes JPEG photographs recursively.
- Preserves the original folder structure.
- Applies EXIF orientation before resizing.
- Resizes images to a maximum dimension of 1600 pixels.
- Converts photographs to WebP format.
- Leaves the original photographs untouched.
- Writes optimized images to `photos/`.

The script requires Python and Pillow.

Install Pillow:

```bash
python3 -m pip install Pillow
```

Run the script from the `scripts/` directory:

```bash
cd scripts
python3 optimize_images.py
```

## Continuous integration and deployment

GitHub Actions handles validation, demo integration checks, and deployment.

### Pull requests to `main`

The workflow:

1. Sets up Node.js 26.
2. Installs dependencies using `npm ci`.
3. Runs `npm test`.
4. Validates plantation data.
5. Builds the demo application.

Pull requests are validated but do not trigger deployment.

### Pushes to `main`

When changes are merged into `main`, the workflow runs the same validation and build steps, then deploys the generated `dist/` directory to GitHub Pages.

The demo's source data is not modified by the deployment pipeline.

The workflow can also be triggered manually.

## Hosted application

The demo application is hosted using GitHub Pages.

**Live application:**  
[https://mom-jochhona.github.io/dokhin-hawa-plants/](https://mom-jochhona.github.io/dokhin-hawa-plants/)

Photographs are delivered through ImageKit.

## Technology

- HTML
- CSS
- JavaScript (ES modules)
- SVG
- Node.js
- Python (photograph optimization)
- GitHub Actions
- GitHub Pages
- ImageKit

---

*দখিন হাওয়া | தென்றல் | Southern Breeze.*

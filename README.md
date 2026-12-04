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
index.html

components/
  filters/
    filters.html
    filters.css
    filters.js
  zoom-control/
    zoom-control.html
    zoom-control.css
    zoom-control.js
  modal/
    modal.html
    modal.css
    modal.js
    navigation.js
    photo-viewer.js
  map/
    map.html
    map.css
    map.js
    rendering.js

css/
  tokens.css
  base.css
  layout.css
  responsive.css
  styles.css

js/
  app.js
  data.js
  plant-status.js
  config.js

lib/
  state/
    url-state.js
  utils/
    utils.js

partials/
  header.html
  north-indicator.html
  footer.html

scripts/
  assemble-html.mjs
  optimize_images.py
  update-schema.js
  validate-data.mjs

tests/
  filter-controls.test.js
  map-rendering.test.js
  map.test.js
  pit-filters.test.js
  url-state.test.js
  utils.test.js
  modal/
    modal.test.js
    navigation.test.js
    photo-viewer.test.js
```

### Application code

- `index.html`: Generated application page and entry point.
- `index.template.html`: Page template assembled from HTML fragments.
- `partials/`: Shared page fragments used by the HTML assembly script.
- `css/styles.css`: Main stylesheet entry point. It imports the individual CSS files in the required order.
- `css/tokens.css`: Shared design tokens.
- `css/base.css`: Base styles.
- `css/layout.css`: Application layout styles.
- `css/responsive.css`: Responsive styles.
- `js/app.js`: Application entry point and coordination between modules.
- `js/data.js`: Source of truth for plantation pit data.
- `js/plant-status.js`: Plant status definitions and corresponding SVG marker styles.
- `js/config.js`: Application configuration, including the photograph base URL.
- `components/filters/`: Filter markup, styles, filter controls and pit filtering logic.
- `components/zoom-control/`: Map zoom control markup, styles and event bindings.
- `components/modal/`: Modal markup, styles, lifecycle, photograph viewer and pit navigation.
- `components/map/`: SVG map markup, styles, interactions and pit rendering.
- `lib/state/`: URL and browser history state management.
- `lib/utils/`: Shared utility functions.

Feature modules are responsible for the DOM they own. `app.js` coordinates the application and connects the modules.

### Scripts

- `scripts/assemble-html.mjs`: Assembles the page template and HTML fragments into `index.html`.
- `scripts/update-schema.js`: Updates the plant data schema. The script loads the existing data, applies the required changes and writes the updated data back to `js/data.js`.
- `scripts/validate-data.mjs`: Validates plant data structure, field values and expected dataset counts.
- `scripts/optimize_images.py`: Optimizes original JPEG photographs into WebP images.

### Tests

Automated tests use Node.js's built-in test runner. The test directory is organized around the application modules, including the HTML assembly script.

## Run locally

The application uses native browser ES modules and can be served using a local HTTP server.

From the project directory, run:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

## Development

The project requires Node.js 26 or newer.

Install development dependencies:

```bash
npm ci
```

### Assemble the HTML

After changing the page template or HTML fragments, run:

```bash
npm run assemble:html
```

### Run tests

```bash
npm test
```

This runs ESLint, formats the source files with Prettier, and then runs the automated tests.

To check formatting without modifying files:

```bash
npm run format:check
```

To run linting separately:

```bash
npm run lint
```

### Test coverage

```bash
npm run test:coverage
```

Coverage reports are generated in the `coverage/` directory.

### Validate plant data

```bash
node scripts/validate-data.mjs
```

### Update the data schema

Make the required schema changes in `scripts/update-schema.js`, then run:

```bash
node scripts/update-schema.js
```

Review the resulting changes to `js/data.js` before committing.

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

## Continuous integration

GitHub Actions runs the automated test workflow for pull requests targeting `main`.

The workflow:

- Sets up Node.js 26.
- Installs dependencies using `npm ci`.
- Runs `npm test`.

## Hosted application

The application is hosted using GitHub Pages.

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

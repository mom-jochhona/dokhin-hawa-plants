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
- Filter pits by plant status, name, type, and purpose.
- Shareable URLs that preserve selected filters and the currently open pit.
- Image loading indicator for externally hosted photographs.

## Project structure

```text
demo/
  data/
    pits.csv              # Plantation data source of truth
    data-schema.js        # Data structure and validation rules
    enums.js              # Allowed statuses, plant types, and purposes
  components/
    footer/
    header/
    map/
  css/
    base.css
    filters.css
    filter-results.css
    styles.css
    tokens.css              # Demo-only tokens
  images/
  js/
    app.js
    config.js
    data.js                 # Generated runtime data module
  index.template.html

lib/
  tokens.css               # Shared design tokens
  style.css                # Public stylesheet entry point
  utilities.css
  components/
    filter-data/
    map/
    pit-modal/
    zoom-control/
  filters/
  state/
  utils/

scripts/
  assemble-html.mjs
  assemble-html.test.js
  build-demo.mjs
  dev-build.mjs
  optimize_images.py
  data/
    generate-data.mjs
    read-pits-csv.mjs
    validate-data.mjs

.github/
  workflows/
    build-deploy.yml

dist/                 # Generated demo build output
```

## Architecture

The repository contains two distinct parts: a reusable library and a demo application.

### Library

The `lib/` directory contains reusable UI components and application-independent utilities.

- `lib/components/`: Native Custom Elements and their component-specific implementation, styles, and tests. Components use the light DOM (no Shadow DOM) so their markup can be styled through the shared CSS system.
- `lib/filters/`: Reusable data-filtering logic.
- `lib/state/`: URL and browser history state management.
- `lib/utils/`: Shared utility functions.

Components own their internal markup and behavior. Consumers provide content or configuration where appropriate. Repeated UI structures should be extracted into a reusable component, template, or partial rather than recreated in multiple places.

The library uses native JavaScript modules, CSS, and HTML. It does not have a separate build process. Tests are co-located with the implementation they cover.

### Demo application

The `demo/` directory contains the application used to demonstrate and validate the library.

- `demo/index.template.html`: Page template. HTML fragments from `demo/components/` are included during the build. The map's SVG artwork is supplied by the demo to `<map-component>`.
- `demo/js/app.js`: Application entry point and coordination between modules.
- `demo/data/pits.csv`: Authoring source of truth for plantation pit records.
- `demo/data/data-schema.js`: Data structure, field requirements, and validation rules.
- `demo/data/enums.js`: Allowed pit statuses, plant types, and plant purposes.
- `demo/js/data.js`: Generated runtime data module imported by the demo. Do not edit it directly.
- `demo/js/config.js`: Application configuration, including the photograph base URL.
- `demo/css/`: Demo styles, responsive page-level rules, and demo-only design tokens.
- `demo/components/`: Application-specific header, footer, and map artwork/styles.
- `demo/images/`: Images and favicon assets used by the demo.

The demo imports reusable functionality directly from `lib/`. The dependency direction is demo/consumer → library; library components should not depend on demo markup, application logic, or page layout.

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
- Copies the generated `demo/js/data.js` unchanged.
- Copies the demo images.

The generated `dist/` directory is not committed to the repository. It is the deployment artifact used by GitHub Pages.

## Styling architecture

The styling model separates design values, default styling, and overrides.

### Design tokens

Shared design tokens are defined in `lib/tokens.css` and exposed through the public `lib/style.css` entry point. They cover colors, typography, spacing, dimensions, radii, and shadows used by library components and consumers. Demo-only values remain in `demo/css/tokens.css`. Utilities should use shared tokens where applicable rather than introducing unrelated values.

### Utility CSS

Utility classes are the primary way to express default styling in component markup. A utility is a concise, reusable wrapper over an inline style: it expresses a predictable styling behavior and can be composed with other utilities.

For example:

```html
<div class="flex flex-col gap-2 w-full filters-container">
  ...
</div>
```

The utility classes define the default layout. Utilities should have consistent names and behavior, and shared utility changes are intentionally reflected across every element that uses them.

### Descriptive classes

Descriptive classes identify meaningful elements and provide stable hooks for consumer customization, responsive overrides, integration, and scripting.

In the example above, `filters-container` is a descriptive class. It is not intended to define the element's default styling; that responsibility belongs to the utility classes.

### Traditional CSS overrides

Traditional CSS is reserved for overrides that depend on context, particularly:

- Responsive changes at different viewport sizes.
- Consumer-specific customization of a component.

Responsive overrides should generally target the layout-owning container rather than individual descendants. This keeps responsive decisions centralized and allows the children to adapt through normal layout behavior.

For example:

```css
@media (min-width: 768px) {
  .filters-container {
    flex-direction: row;
  }
}
```

### Parent-owned layout

Components and their internal elements should respect the dimensions and layout constraints provided by their parent.

- The parent determines the available space and page-level placement.
- A child fills or adapts to the space allocated to it; it should not independently impose page-level width, height, or positioning.
- Responsive layout changes generally belong to the container. Descendants should follow the resulting layout naturally.
- A component remains responsible for its own internal arrangement.

### Component-specific styling

Specialized visual behavior that does not fit clearly into the shared utility vocabulary may remain in component-specific CSS. Examples include the appearance and interaction states of zoom-control buttons or specialized SVG marker styling.

When markup is repeated, prefer extracting it into a component, template, or partial rather than repeating long combinations of utility classes.

### Styling boundaries

Utility classes are the default for reusable, property-oriented layout and presentation in component markup. Shared values belong in design tokens. Component stylesheets remain responsible for component-specific visuals, interaction states, SVG presentation, and rules that depend on the component's internal structure. The demo owns page layout and responsive behavior; the library does not impose page-level layout on its consumers.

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

### Update and validate plantation data

Edit `demo/data/pits.csv` to add or update pit records. Keep the allowed values in `demo/data/enums.js` and the data structure and validation rules in `demo/data/data-schema.js` up to date when the data model changes.

Generate the runtime module and validate the source data:

```bash
npm run data
```

This runs the generator, validates the CSV against the schema and enums, and formats `demo/js/data.js`. The generated file is committed because it is consumed directly by the browser build; do not edit it by hand.

To validate the CSV without regenerating the runtime module:

```bash
npm run data:validate
```

`npm test` runs the data generation and validation workflow before linting, formatting checks, and tests.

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

### Live development

Run the watcher/build process and local server in separate terminals:

```bash
npm run dev:build
```

```bash
npm run dev:serve
```

The watcher rebuilds the demo when files in `demo/`, `lib/`, or the build scripts change. BrowserSync serves `dist/` and reloads the browser after a successful build.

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
3. Runs `npm test`, which generates and validates the plantation data, runs linting and formatting checks, and executes the test suite.
4. Builds the demo application.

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

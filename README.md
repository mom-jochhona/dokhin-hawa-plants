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
- Image loading indicator for externally hosted photographs.

## Project structure

```text
index.html
css/
  styles.css
js/
  app.js
  data.js
lib/
  domain/
    status.js
  filters/
    pit-filters.js
  map/
    map.js
    rendering.js
  modal/
    modal.js
    photo-viewer.js
    navigation.js
  state/
    url-state.js
  utils/
    utils.js
tests/
  utils.test.js
  modal/
    navigation.test.js
```

- `js/data.js`: source of truth for pit and plantation data
- `js/app.js`: application entry point and coordination
- `lib/domain/status.js`: plant status values and SVG marker styles
- `lib/filters/pit-filters.js`: status and species filtering
- `lib/map/map.js`: map interaction, zoom, pan and pinch gestures
- `lib/map/rendering.js`: SVG pit marker rendering
- `lib/modal/modal.js`: modal lifecycle, pit details and focus management
- `lib/modal/photo-viewer.js`: photograph loading, display and navigation
- `lib/modal/navigation.js`: previous/next pit navigation
- `lib/state/url-state.js`: URL and browser history state
- `lib/utils/utils.js`: shared location and date-formatting helpers
- `tests/`: automated tests, organised to mirror the source modules

Photographs are hosted externally using ImageKit and are not stored in this repository.

## Run locally

From this project directory, run:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

## Run automated tests

The tests use Node.js's built-in test runner and require Node.js 18 or newer. No test dependencies need to be installed.

Run all tests from the project directory:

```bash
npm test
```

## Hosted application

The application is hosted using GitHub Pages.

**Live application:**  
[https://mom-jochhona.github.io/dokhin-hawa-plants/](https://mom-jochhona.github.io/dokhin-hawa-plants/)

Photographs are delivered through ImageKit.

## Photograph optimisation

The project includes a Python script to optimise photographs of `photos-original` dirrectory

The script:

- Processes JPEG photographs recursively.
- Preserves the original folder structure.
- Resizes images to a maximum dimension of 1600 pixels.
- Converts photographs to WebP format.
- Leaves the original photographs untouched.

The script requires Python and Pillow.

```bash
python3 -m pip install Pillow
python3 optimize_images.py
```

Optimised photographs are written to `photos/`.

## Technology

- HTML
- CSS
- JavaScript
- SVG
- Python (photograph optimisation)
- GitHub Pages
- ImageKit

---

*Dokhin Hawa (দখিন হাওয়া) | தென்றல் | Southern Breeze.*

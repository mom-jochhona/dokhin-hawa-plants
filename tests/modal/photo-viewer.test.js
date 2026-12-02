import test from "node:test";
import assert from "node:assert/strict";

import { IMAGE_BASE_URL } from "../../js/config.js";
import { createPhotoViewer } from "../../lib/modal/photo-viewer.js";

function createElement() {
  const listeners = new Map();

  return {
    hidden: false,
    disabled: false,
    textContent: "",
    alt: "",
    _src: "",
    addEventListener(type, callback) {
      const callbacks = listeners.get(type) || [];
      callbacks.push(callback);
      listeners.set(type, callbacks);
    },
    dispatch(type) {
      for (const callback of listeners.get(type) || []) {
        callback();
      }
    },
    removeAttribute(attribute) {
      if (attribute === "src") this._src = "";
    },
    set src(value) {
      this._src = new URL(value, globalThis.document.baseURI).href;
    },
    get src() {
      return this._src;
    },
  };
}

function createViewer(
  photos = ["R1-1_20261101.webp", "R1-1_20261123.webp"],
  imageBaseUrl = IMAGE_BASE_URL,
) {
  const elements = {
    image: createElement(),
    loader: createElement(),
    photoControls: createElement(),
    photoDate: createElement(),
    photoCount: createElement(),
    noPhotoMessage: createElement(),
    previousPhotoButton: createElement(),
    nextPhotoButton: createElement(),
  };

  const pit = {
    id: "R1-1",
    name: { common: "Cluster Fig" },
    photos,
  };

  const previousDocument = globalThis.document;
  globalThis.document = { baseURI: "https://example.test/" };

  const viewer = createPhotoViewer({
    elements,
    getCurrentPit: () => pit,
    navigatePit() {},
    imageBaseUrl,
  });

  viewer.initialize();

  return {
    viewer,
    elements,
    pit,
    restoreDocument() {
      if (previousDocument === undefined) {
        delete globalThis.document;
      } else {
        globalThis.document = previousDocument;
      }
    },
  };
}

test("shows the requested photo and updates its metadata", (t) => {
  const context = createViewer();
  t.after(context.restoreDocument);

  context.viewer.showPhoto(1);

  assert.equal(context.viewer.getCurrentPhotoIndex(), 1);
  assert.equal(
    context.elements.image.src,
    `${IMAGE_BASE_URL}/R1-1_20261123.webp`,
  );
  assert.equal(
    context.elements.image.alt,
    "Photograph of Cluster Fig, pit R1-1, image 2 of 2.",
  );
  assert.equal(context.elements.photoDate.textContent, "Nov 23, 2026");
  assert.equal(context.elements.photoCount.textContent, "Photo 2 of 2");
  assert.equal(context.elements.loader.hidden, false);
  assert.equal(context.elements.image.hidden, true);
  assert.equal(context.elements.photoControls.hidden, false);
});

test("uses the injected image base URL", (t) => {
  const imageBaseUrl = "https://cdn.example.test/plantation";
  const context = createViewer(undefined, imageBaseUrl);
  t.after(context.restoreDocument);

  context.viewer.showPhoto(0);

  assert.equal(
    context.elements.image.src,
    `${imageBaseUrl}/R1-1_20261101.webp`,
  );
});

test("wraps to the first photo when navigating forward from the last photo", (t) => {
  const context = createViewer();
  t.after(context.restoreDocument);

  context.viewer.showPhoto(1);
  context.viewer.navigate(1);

  assert.equal(context.viewer.getCurrentPhotoIndex(), 0);
  assert.equal(context.elements.photoCount.textContent, "Photo 1 of 2");
});

test("wraps to the last photo when navigating backward from the first photo", (t) => {
  const context = createViewer();
  t.after(context.restoreDocument);

  context.viewer.showPhoto(0);
  context.viewer.navigate(-1);

  assert.equal(context.viewer.getCurrentPhotoIndex(), 1);
  assert.equal(context.elements.photoCount.textContent, "Photo 2 of 2");
});

test("does not navigate when the pit has only one photo", (t) => {
  const context = createViewer(["R1-1_20261123.webp"]);
  t.after(context.restoreDocument);

  context.viewer.showPhoto(0);
  context.viewer.navigate(1);

  assert.equal(context.viewer.getCurrentPhotoIndex(), 0);
  assert.equal(context.elements.photoControls.hidden, true);
  assert.equal(context.elements.previousPhotoButton.disabled, true);
  assert.equal(context.elements.nextPhotoButton.disabled, true);
});

test("shows an informative message when the pit has no photos", (t) => {
  const context = createViewer([]);
  t.after(context.restoreDocument);

  context.viewer.showPhoto(0);

  assert.equal(context.viewer.getCurrentPhotoIndex(), 0);
  assert.equal(context.elements.noPhotoMessage.hidden, false);
  assert.equal(
    context.elements.noPhotoMessage.textContent,
    "No photographs are linked to this pit yet.",
  );
  assert.equal(context.elements.image.src, "");
  assert.equal(context.elements.image.alt, "");
  assert.equal(context.elements.loader.hidden, true);
  assert.equal(context.elements.photoControls.hidden, true);
  assert.equal(context.elements.photoDate.hidden, true);
  assert.equal(context.elements.photoCount.hidden, true);
});

test("reveals the image after it loads", (t) => {
  const context = createViewer();
  t.after(context.restoreDocument);

  context.viewer.showPhoto(0);
  context.elements.image.dispatch("load");

  assert.equal(context.elements.loader.hidden, true);
  assert.equal(context.elements.image.hidden, false);
  assert.equal(context.elements.noPhotoMessage.hidden, true);
});

test("shows an error message when the image fails to load", (t) => {
  const context = createViewer();
  t.after(context.restoreDocument);

  context.viewer.showPhoto(0);
  context.elements.image.dispatch("error");

  assert.equal(context.elements.loader.hidden, true);
  assert.equal(context.elements.image.hidden, true);
  assert.equal(context.elements.photoControls.hidden, true);
  assert.equal(context.elements.photoDate.hidden, true);
  assert.equal(context.elements.photoCount.hidden, true);
  assert.equal(context.elements.noPhotoMessage.hidden, false);
  assert.equal(
    context.elements.noPhotoMessage.textContent,
    "This photograph could not be loaded. Check your connection and try again.",
  );
});

test("ignores a load event for a photo that is no longer active", (t) => {
  const context = createViewer();
  t.after(context.restoreDocument);

  context.viewer.showPhoto(0);
  context.viewer.showPhoto(1);

  // Simulate a load event associated with the previous photo.
  context.elements.image.src =
    "https://ik.imagekit.io/4zcvbyytp/dokhin-hawa-plants/photos/R1-1_20261101.webp";

  context.elements.image.dispatch("load");

  assert.equal(context.elements.loader.hidden, false);
  assert.equal(context.elements.image.hidden, true);
});

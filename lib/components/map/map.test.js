import test from "node:test";
import assert from "node:assert/strict";

const STATUS = { HEALTHY: "healthy" };
import { initMap, MapComponent, registerMapComponent } from "./map.js";

class MockElement {
  constructor() {
    this.attributes = {};
    this.children = [];
    this.listeners = new Map();
    this.textContent = "";
    this.classList = {
      values: [],
      add: (...classNames) => this.classList.values.push(...classNames),
    };
  }

  addEventListener(type, callback, options) {
    const listeners = this.listeners.get(type) || [];
    listeners.push({ callback, options });
    this.listeners.set(type, listeners);
  }

  dispatch(type, properties = {}) {
    const event = {
      type,
      target: this,
      defaultPrevented: false,
      preventDefault() {
        this.defaultPrevented = true;
      },
      ...properties,
    };

    for (const { callback } of this.listeners.get(type) || []) {
      callback(event);
    }

    return event;
  }

  querySelector(selector) {
    return this.selectors?.[selector] || null;
  }

  setAttribute(name, value) {
    this.attributes[name] = String(value);
  }

  getAttribute(name) {
    return this.attributes[name] ?? null;
  }

  replaceChildren(...children) {
    this.children = children;
  }

  append(...elements) {
    this.children.push(...elements);
  }

  appendChild(element) {
    this.children.push(element);
    return element;
  }

  closest(selector) {
    return selector === ".pit-marker" && this.marker ? this : null;
  }

  setPointerCapture(pointerId) {
    this.capturedPointerId = pointerId;
  }

  createSVGPoint() {
    return {
      x: 0,
      y: 0,
      matrixTransform() {
        return { x: this.x, y: this.y };
      },
    };
  }

  getScreenCTM() {
    return {
      inverse() {
        return {};
      },
    };
  }

  getBoundingClientRect() {
    return { width: 1886, height: 1064 };
  }
}

function createMarker(index) {
  const marker = new MockElement();
  marker.marker = true;
  marker.setAttribute("class", "pit-marker");
  marker.setAttribute("data-index", index);
  return marker;
}

function createMap(
  pits = [
    {
      id: "R1-1",
      status: STATUS.HEALTHY,
      coordinates: { x: 100, y: 200 },
    },
  ],
) {
  const statusStyles = {
    [STATUS.HEALTHY]: { fill: "#123456", stroke: "#654321" },
  };
  const map = new MockElement();
  const artworkLayer = new MockElement();
  const pitsLayer = new MockElement();
  const zoomIn = new MockElement();
  const zoomOut = new MockElement();
  const reset = new MockElement();
  const zoomControl = new MockElement();
  zoomControl.initialize = ({ onZoomIn, onZoomOut, onReset }) => {
    zoomIn.addEventListener("click", onZoomIn);
    zoomOut.addEventListener("click", onZoomOut);
    reset.addEventListener("click", onReset);
  };

  map.setAttribute("viewBox", "0 0 1886 1064");
  map.selectors = { "#map-artwork": artworkLayer, "#pits": pitsLayer };

  const elements = {
    "#map": map,
    "#zoom-control": zoomControl,
    "zoom-control": zoomControl,
  };

  const originalDocument = globalThis.document;
  globalThis.document = {
    querySelector(selector) {
      return elements[selector] || null;
    },
    createElementNS(namespace, tagName) {
      return new MockElement(tagName);
    },
  };

  const selected = [];
  const controller = initMap({
    root: globalThis.document,
    pits,
    statusStyles,
    onPitSelect(index) {
      selected.push(index);
    },
  });

  return {
    map,
    artworkLayer,
    pitsLayer,
    zoomIn,
    zoomOut,
    reset,
    selected,
    controller,
    restoreDocument() {
      if (originalDocument === undefined) {
        delete globalThis.document;
      } else {
        globalThis.document = originalDocument;
      }
    },
  };
}

function viewBox(map) {
  return map.getAttribute("viewBox").split(" ").map(Number);
}

test("renders the map markers using injected status styles", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  const marker = context.pitsLayer.children.find(
    (element) => element.getAttribute("class") === "pit-marker",
  );
  assert.ok(marker);
  assert.equal(marker.getAttribute("fill"), "#123456");
  assert.equal(marker.getAttribute("stroke"), "#654321");

  context.controller.render();
  assert.equal(
    context.pitsLayer.children.filter(
      (element) => element.getAttribute("class") === "pit-marker",
    ).length,
    1,
  );
});

test("selects a marker with Enter or Space from the keyboard", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);
  const marker = createMarker(3);

  const enter = context.pitsLayer.dispatch("keydown", {
    target: marker,
    key: "Enter",
  });
  const space = context.pitsLayer.dispatch("keydown", {
    target: marker,
    key: " ",
  });

  assert.deepEqual(context.selected, [3, 3]);
  assert.equal(enter.defaultPrevented, true);
  assert.equal(space.defaultPrevented, true);
});

test("ignores unsupported keys and keyboard events outside a pit marker", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  context.pitsLayer.dispatch("keydown", {
    target: createMarker(1),
    key: "Escape",
  });
  context.pitsLayer.dispatch("keydown", {
    target: new MockElement(),
    key: "Enter",
  });

  assert.deepEqual(context.selected, []);
});

test("selects a marker on click when the pointer has not dragged", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  context.pitsLayer.dispatch("click", { target: createMarker(2) });
  context.pitsLayer.dispatch("click", { target: new MockElement() });

  assert.deepEqual(context.selected, [2]);
});

test("does not select a marker after a drag gesture", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  context.map.dispatch("pointerdown", {
    pointerId: 1,
    clientX: 10,
    clientY: 10,
  });
  context.map.dispatch("pointermove", {
    pointerId: 1,
    clientX: 30,
    clientY: 10,
  });
  context.map.dispatch("pointerup", {
    pointerId: 1,
    clientX: 30,
    clientY: 10,
  });
  context.pitsLayer.dispatch("click", { target: createMarker(0) });

  assert.deepEqual(context.selected, []);
  assert.notDeepEqual(viewBox(context.map), [0, 0, 1886, 1064]);
});

test("zoom controls change the view and reset restores the initial view", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  context.zoomIn.dispatch("click");
  assert.ok(viewBox(context.map)[2] < 1886);

  for (let index = 0; index < 20; index += 1) {
    context.zoomIn.dispatch("click");
  }
  assert.equal(viewBox(context.map)[2], 1886 / 5);

  for (let index = 0; index < 30; index += 1) {
    context.zoomOut.dispatch("click");
  }
  assert.equal(viewBox(context.map)[2], 1886 / 0.5);

  context.reset.dispatch("click");
  assert.deepEqual(viewBox(context.map), [0, 0, 1886, 1064]);
});

test("only intercepts ctrl-wheel events and zooms around the pointer", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  const ordinaryWheel = context.map.dispatch("wheel", {
    ctrlKey: false,
    deltaY: -100,
    clientX: 500,
    clientY: 300,
  });
  assert.equal(ordinaryWheel.defaultPrevented, false);
  assert.deepEqual(viewBox(context.map), [0, 0, 1886, 1064]);

  const pinchWheel = context.map.dispatch("wheel", {
    ctrlKey: true,
    deltaY: -100,
    clientX: 500,
    clientY: 300,
  });
  assert.equal(pinchWheel.defaultPrevented, true);
  assert.ok(viewBox(context.map)[2] < 1886);
});

test("supports pointer capture and two-pointer pinch zoom with midpoint panning", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  context.map.dispatch("pointerdown", {
    pointerId: 1,
    clientX: 100,
    clientY: 100,
  });
  context.map.dispatch("pointerdown", {
    pointerId: 2,
    clientX: 200,
    clientY: 100,
  });

  assert.equal(context.map.capturedPointerId, 2);

  context.map.dispatch("pointermove", {
    pointerId: 2,
    clientX: 300,
    clientY: 100,
  });

  assert.ok(viewBox(context.map)[2] < 1886);
});

test("resumes dragging with one pointer after the other pointer is released", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  context.map.dispatch("pointerdown", {
    pointerId: 1,
    clientX: 100,
    clientY: 100,
  });
  context.map.dispatch("pointerdown", {
    pointerId: 2,
    clientX: 200,
    clientY: 100,
  });
  context.map.dispatch("pointerup", {
    pointerId: 2,
    clientX: 200,
    clientY: 100,
  });

  const beforeMove = viewBox(context.map);
  context.map.dispatch("pointermove", {
    pointerId: 1,
    clientX: 120,
    clientY: 100,
  });

  assert.notDeepEqual(viewBox(context.map), beforeMove);
});

test("ignores pointer moves for pointers that are not active", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  context.map.dispatch("pointermove", {
    pointerId: 99,
    clientX: 200,
    clientY: 200,
  });

  assert.deepEqual(viewBox(context.map), [0, 0, 1886, 1064]);
});

test("pointer cancellation ends the active gesture without selecting a pit", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  context.map.dispatch("pointerdown", {
    pointerId: 1,
    clientX: 10,
    clientY: 10,
  });
  context.map.dispatch("pointercancel", {
    pointerId: 1,
    clientX: 10,
    clientY: 10,
  });
  context.pitsLayer.dispatch("click", { target: createMarker(0) });

  assert.deepEqual(context.selected, []);
});


function createComponent({ mounted = false, includeArtwork = true, viewBox = "0 0 1886 1064" } = {}) {
  const attributes = new Map(mounted ? [["data-mounted", ""]] : []);
  const artwork = includeArtwork ? new MockElement() : null;
  const viewport = { appended: [], append(element) { this.appended.push(element); } };
  const zoomControl = { initialize() {} };
  const originalDocument = globalThis.document;
  const documentRef = {
    createElementNS(namespace, tagName) {
      const element = new MockElement();
      element.tagName = tagName;
      element.id = "";
      return element;
    },
  };
  globalThis.document = documentRef;

  if (artwork) {
    if (viewBox !== null) artwork.setAttribute("viewBox", viewBox);
    artwork.id = "";
    artwork.childNodes = ["original artwork"];
    artwork.classList = {
      values: [],
      add(value) { this.values.push(value); },
    };
    artwork.append = (...children) => {
      artwork.children.push(...children);
    };
    artwork.selectors = {
      "#map-artwork": new MockElement(),
      "#pits": new MockElement(),
    };
  }

  const component = new MapComponent();
  component.ownerDocument = documentRef;
  component.innerHTML = "";
  component.hasAttribute = (name) => attributes.has(name);
  component.setAttribute = (name, value) => attributes.set(name, value);
  component.querySelector = (selector) => ({
    ":scope > svg": artwork,
    ".map-viewport": viewport,
    "#map": artwork,
    "zoom-control": zoomControl,
  })[selector] ?? null;

  return {
    component,
    artwork,
    viewport,
    attributes,
    documentRef,
    restoreDocument() {
      if (originalDocument === undefined) {
        delete globalThis.document;
      } else {
        globalThis.document = originalDocument;
      }
    },
  };
}

test("does not remount a map component that is already mounted", () => {
  const { component } = createComponent({ mounted: true });
  component.querySelector = () => {
    throw new Error("An already-mounted component should not be queried.");
  };

  component.connectedCallback();

  assert.equal(component.innerHTML, "");
});

test("requires an SVG child with a viewBox", () => {
  const withoutArtwork = createComponent({ includeArtwork: false });
  assert.throws(
    () => withoutArtwork.component.connectedCallback(),
    /requires an SVG child with a viewBox/,
  );

  const withoutViewBox = createComponent({ viewBox: null });
  assert.throws(
    () => withoutViewBox.component.connectedCallback(),
    /requires an SVG child with a viewBox/,
  );
});

test("mounts the SVG artwork into accessible map layers", (t) => {
  const { component, artwork, viewport, attributes, restoreDocument } =
    createComponent();
  t.after(restoreDocument);

  component.connectedCallback();

  assert.match(component.innerHTML, /map-viewport/);
  assert.equal(artwork.id, "map");
  assert.deepEqual(artwork.classList.values, ["map-canvas"]);
  assert.equal(artwork.getAttribute("preserveAspectRatio"), "xMidYMid meet");
  assert.equal(artwork.getAttribute("role"), "group");
  assert.equal(
    artwork.getAttribute("aria-labelledby"),
    "map-title map-description",
  );
  assert.equal(artwork.children[0].id, "map-title");
  assert.equal(artwork.children[0].textContent, "Interactive map");
  assert.equal(artwork.children[1].id, "map-description");
  assert.equal(artwork.children[2].id, "map-artwork");
  assert.equal(artwork.children[2].children[0], "original artwork");
  assert.equal(artwork.children[3].id, "pits");
  assert.deepEqual(artwork.children[3].classList.values, ["pit-layer"]);
  assert.deepEqual(viewport.appended, [artwork]);
  assert.equal(attributes.has("data-mounted"), true);
});

test("requires the component to be mounted before initialization", () => {
  const { component } = createComponent();

  assert.throws(
    () => component.initialize({}),
    /Map component has not been mounted/,
  );
});

test("initializes a mounted component and returns its map renderer", (t) => {
  const { component, restoreDocument } = createComponent();
  t.after(restoreDocument);
  component.connectedCallback();

  const controller = component.initialize({
    pits: [],
    onPitSelect() {},
    statusStyles: {},
  });

  assert.equal(typeof controller.render, "function");
  assert.doesNotThrow(() => controller.render());
});

test("registers the map custom element only when it is not registered", () => {
  const calls = [];
  const registry = {
    get(name) {
      calls.push(["get", name]);
      return undefined;
    },
    define(name, component) {
      calls.push(["define", name, component]);
    },
  };

  registerMapComponent(registry);

  assert.deepEqual(calls, [
    ["get", "map-component"],
    ["define", "map-component", MapComponent],
  ]);
});

test("does not redefine an already registered map custom element", () => {
  const calls = [];
  const registered = class {};
  const registry = {
    get(name) {
      calls.push(["get", name]);
      return registered;
    },
    define() {
      calls.push(["define"]);
    },
  };

  registerMapComponent(registry);

  assert.deepEqual(calls, [["get", "map-component"]]);
});

test("does nothing when the custom element registry is unavailable", () => {
  assert.doesNotThrow(() => registerMapComponent(null));
});

test("rejects an SVG without a viewBox or either required map layer", () => {
  function initializeWith(map) {
    return () =>
      initMap({
        root: {
          querySelector(selector) {
            return selector === "#map" ? map : { initialize() {} };
          },
        },
        pits: [],
        onPitSelect() {},
        statusStyles: {},
      });
  }

  const missingViewBox = new MockElement();
  missingViewBox.selectors = {
    "#map-artwork": new MockElement(),
    "#pits": new MockElement(),
  };
  assert.throws(initializeWith(missingViewBox), /viewBox and map layers/);

  const missingArtworkLayer = new MockElement();
  missingArtworkLayer.setAttribute("viewBox", "0 0 100 100");
  missingArtworkLayer.selectors = { "#pits": new MockElement() };
  assert.throws(initializeWith(missingArtworkLayer), /viewBox and map layers/);

  const missingPitsLayer = new MockElement();
  missingPitsLayer.setAttribute("viewBox", "0 0 100 100");
  missingPitsLayer.selectors = { "#map-artwork": new MockElement() };
  assert.throws(initializeWith(missingPitsLayer), /viewBox and map layers/);
});

test("does not start a drag until movement exceeds the threshold", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  context.map.dispatch("pointerdown", {
    pointerId: 1,
    clientX: 10,
    clientY: 10,
  });
  context.map.dispatch("pointermove", {
    pointerId: 1,
    clientX: 13,
    clientY: 14,
  });

  assert.deepEqual(viewBox(context.map), [0, 0, 1886, 1064]);

  context.map.dispatch("pointerup", { pointerId: 1 });
  context.pitsLayer.dispatch("click", { target: createMarker(0) });

  assert.deepEqual(context.selected, [0]);
});

test("handles pointer events without pointer capture and ignores unknown releases", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  context.map.dispatch("pointerdown", {
    target: {},
    pointerId: 1,
    clientX: 10,
    clientY: 10,
  });
  context.map.dispatch("pointerup", { pointerId: 99 });
  context.map.dispatch("pointerup", { pointerId: 1 });

  assert.deepEqual(viewBox(context.map), [0, 0, 1886, 1064]);
});

test("re-establishes the pinch baseline when more than two pointers are active", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  context.map.dispatch("pointerdown", {
    pointerId: 1,
    clientX: 100,
    clientY: 100,
  });
  context.map.dispatch("pointerdown", {
    pointerId: 2,
    clientX: 200,
    clientY: 100,
  });
  context.map.dispatch("pointerdown", {
    pointerId: 3,
    clientX: 300,
    clientY: 100,
  });
  context.map.dispatch("pointerup", { pointerId: 3 });

  const beforeMove = viewBox(context.map);
  context.map.dispatch("pointermove", {
    pointerId: 2,
    clientX: 250,
    clientY: 100,
  });

  assert.notDeepEqual(viewBox(context.map), beforeMove);
});

test("ignores pinch movement when the initial pointer distance is zero", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  context.map.dispatch("pointerdown", {
    pointerId: 1,
    clientX: 100,
    clientY: 100,
  });
  context.map.dispatch("pointerdown", {
    pointerId: 2,
    clientX: 100,
    clientY: 100,
  });
  context.map.dispatch("pointermove", {
    pointerId: 2,
    clientX: 120,
    clientY: 100,
  });

  assert.deepEqual(viewBox(context.map), [0, 0, 1886, 1064]);
});

test("does not change the view when a ctrl-wheel gesture has no zoom delta", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  const event = context.map.dispatch("wheel", {
    ctrlKey: true,
    deltaY: 0,
    clientX: 500,
    clientY: 300,
  });

  assert.equal(event.defaultPrevented, true);
  assert.deepEqual(viewBox(context.map), [0, 0, 1886, 1064]);
});

test("does not select a marker after a multi-pointer gesture", (t) => {
  const context = createMap();
  t.after(context.restoreDocument);

  context.map.dispatch("pointerdown", {
    pointerId: 1,
    clientX: 100,
    clientY: 100,
  });
  context.map.dispatch("pointerdown", {
    pointerId: 2,
    clientX: 200,
    clientY: 100,
  });
  context.map.dispatch("pointermove", {
    pointerId: 2,
    clientX: 240,
    clientY: 100,
  });
  context.pitsLayer.dispatch("click", { target: createMarker(0) });

  assert.deepEqual(context.selected, []);
});

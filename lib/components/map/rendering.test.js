import test from "node:test";
import assert from "node:assert/strict";

const STATUS = { HEALTHY: "healthy", WEAK: "weak", EMPTY: "empty" };
const STATUS_STYLES = {
  [STATUS.HEALTHY]: { fill: "#32b900", stroke: "#17212b" },
  [STATUS.WEAK]: { fill: "#ff0000", stroke: "#17212b" },
  [STATUS.EMPTY]: { fill: "#ffffff", stroke: "#17212b" },
};
import { isPitVisible } from "../../utils/pit-visibility.js";
import { renderPitsInSVG } from "./rendering.js";

const mapSettings = {
  pitRadius: 16,
};

function createElement(tagName) {
  const attributes = {};

  return {
    tagName,
    attributes,
    textContent: "",
    setAttribute(name, value) {
      attributes[name] = String(value);
    },
    getAttribute(name) {
      return attributes[name];
    },
  };
}

function createPitsLayer() {
  return {
    children: [],
    replaceChildren() {
      this.children = [];
    },
    appendChild(element) {
      this.children.push(element);
      return element;
    },
  };
}

function render(pitsToRender) {
  const originalDocument = globalThis.document;

  globalThis.document = {
    createElementNS(namespace, tagName) {
      return createElement(tagName);
    },
  };

  try {
    const pitsLayer = createPitsLayer();
    renderPitsInSVG(
      mapSettings,
      pitsToRender,
      pitsLayer,
      STATUS_STYLES,
      globalThis.document,
    );
    return pitsLayer.children;
  } finally {
    if (originalDocument === undefined) {
      delete globalThis.document;
    } else {
      globalThis.document = originalDocument;
    }
  }
}

function createPit(overrides = {}, isVisibleOnMap = true) {
  return {
    id: "R1-1",
    status: STATUS.HEALTHY,
    coordinates: { x: 100, y: 200 },
    name: {
      common: "Mango",
      scientific: "Mangifera indica",
    },
    ...overrides,
    isVisibleOnMap,
  };
}

test("renders a healthy marker using its status styles", () => {
  const children = render([createPit()]);
  const marker = children.find(
    (element) => element.attributes.class === "pit-marker",
  );

  assert.equal(marker.getAttribute("fill"), STATUS_STYLES[STATUS.HEALTHY].fill);
  assert.equal(
    marker.getAttribute("stroke"),
    STATUS_STYLES[STATUS.HEALTHY].stroke,
  );
});

test("renders a weak marker using its status styles", () => {
  const children = render([createPit({ status: STATUS.WEAK })]);
  const marker = children.find(
    (element) => element.attributes.class === "pit-marker",
  );

  assert.equal(marker.getAttribute("fill"), STATUS_STYLES[STATUS.WEAK].fill);
  assert.equal(
    marker.getAttribute("stroke"),
    STATUS_STYLES[STATUS.WEAK].stroke,
  );
});

test("renders an empty marker without a plant-name label", () => {
  const children = render([
    createPit({
      status: STATUS.EMPTY,
      name: undefined,
    }),
  ]);

  const marker = children.find(
    (element) => element.attributes.class === "pit-marker",
  );
  const nameLabel = children.find(
    (element) => element.attributes.class === "pit-name",
  );

  assert.equal(marker.getAttribute("fill"), STATUS_STYLES[STATUS.EMPTY].fill);
  assert.equal(
    marker.getAttribute("stroke"),
    STATUS_STYLES[STATUS.EMPTY].stroke,
  );
  assert.equal(nameLabel, undefined);
});

test("fill override takes precedence while retaining the default stroke", () => {
  const children = render([createPit({ overrides: { fill: "#ffb000" } })]);
  const marker = children.find(
    (element) => element.attributes.class === "pit-marker",
  );

  assert.equal(marker.getAttribute("fill"), "#ffb000");
  assert.equal(
    marker.getAttribute("stroke"),
    STATUS_STYLES[STATUS.HEALTHY].stroke,
  );
});

test("stroke override takes precedence while retaining the default fill", () => {
  const children = render([createPit({ overrides: { stroke: "#ff0000" } })]);
  const marker = children.find(
    (element) => element.attributes.class === "pit-marker",
  );

  assert.equal(marker.getAttribute("fill"), STATUS_STYLES[STATUS.HEALTHY].fill);
  assert.equal(marker.getAttribute("stroke"), "#ff0000");
});

test("clears existing layer content before rendering", () => {
  const originalDocument = globalThis.document;

  globalThis.document = {
    createElementNS(namespace, tagName) {
      return createElement(tagName);
    },
  };

  try {
    const pitsLayer = createPitsLayer();
    pitsLayer.appendChild(createElement("text"));

    renderPitsInSVG(
      mapSettings,
      [createPit()],
      pitsLayer,
      STATUS_STYLES,
      globalThis.document,
    );

    assert.equal(pitsLayer.children.length, 3);
    assert.equal(pitsLayer.children[0].tagName, "circle");
  } finally {
    if (originalDocument === undefined) {
      delete globalThis.document;
    } else {
      globalThis.document = originalDocument;
    }
  }
});

test("assigns the correct data index to each marker", () => {
  const children = render([
    createPit({ id: "R1-1" }),
    createPit({ id: "R1-2" }),
  ]);

  const markers = children.filter(
    (element) => element.attributes.class === "pit-marker",
  );

  assert.equal(markers[0].getAttribute("data-index"), "0");
  assert.equal(markers[1].getAttribute("data-index"), "1");
});

test("renders a pit when it is visible on the map", () => {
  const children = render([createPit({}, true)]);

  const marker = children.find(
    (element) => element.attributes.class === "pit-marker",
  );

  assert.ok(marker);
});

test("does not render a pit when it is hidden from the map", () => {
  const children = render([createPit({}, false)]);

  assert.equal(children.length, 0);
});

test("preserves original data indexes when some pits are hidden", () => {
  const children = render([
    createPit({ id: "R1-1" }),
    createPit({ id: "R1-2" }, false),
    createPit({ id: "R1-3" }),
  ]);

  const markers = children.filter(
    (element) => element.attributes.class === "pit-marker",
  );

  assert.equal(markers.length, 2);
  assert.equal(markers[0].getAttribute("data-index"), "0");
  assert.equal(markers[1].getAttribute("data-index"), "2");
});

test("treats pits without an explicit visibility value as visible", () => {
  const pit = createPit();
  delete pit.isVisibleOnMap;

  assert.equal(isPitVisible(pit), true);
  assert.ok(
    render([pit]).some((element) => element.attributes.class === "pit-marker"),
  );
});

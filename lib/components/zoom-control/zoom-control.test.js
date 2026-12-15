import test from "node:test";
import assert from "node:assert/strict";

import { ZoomControl } from "./zoom-control.js";

class MockButton {
  listeners = new Map();

  addEventListener(type, callback) {
    const listeners = this.listeners.get(type) || [];
    listeners.push(callback);
    this.listeners.set(type, listeners);
  }

  removeEventListener(type, callback) {
    const listeners = this.listeners.get(type) || [];
    this.listeners.set(
      type,
      listeners.filter((listener) => listener !== callback),
    );
  }

  click() {
    for (const listener of this.listeners.get("click") || []) listener();
  }
}

test("sets its own identity and renders its template when connected", () => {
  const attributes = {};
  const classes = [];
  const fragment = {};
  const root = {
    id: "",
    classList: {
      add(className) {
        classes.push(className);
      },
    },
    childElementCount: 0,
    ownerDocument: {
      querySelector(selector) {
        assert.equal(selector, "#zoom-control-template");
        return {
          content: {
            cloneNode(deep) {
              assert.equal(deep, true);
              return fragment;
            },
          },
        };
      },
    },
    setAttribute(name, value) {
      attributes[name] = value;
    },
    append(child) {
      assert.equal(child, fragment);
    },
  };

  ZoomControl.prototype.connectedCallback.call(root);

  assert.equal(root.id, "zoom-control");
  assert.deepEqual(classes, ["zoom-control"]);
  assert.deepEqual(attributes, {
    role: "group",
    "aria-label": "Map zoom controls",
  });
});

test("binds the zoom controls to their supplied actions", () => {
  const zoomIn = new MockButton();
  const zoomOut = new MockButton();
  const reset = new MockButton();
  const calls = [];
  const root = {
    querySelector(selector) {
      return {
        "#zoom-in": zoomIn,
        "#zoom-out": zoomOut,
        "#reset": reset,
      }[selector];
    },
  };

  ZoomControl.prototype.initialize.call(root, {
    onZoomIn: () => calls.push("in"),
    onZoomOut: () => calls.push("out"),
    onReset: () => calls.push("reset"),
  });

  zoomIn.click();
  zoomOut.click();
  reset.click();

  assert.deepEqual(calls, ["in", "out", "reset"]);
});

test("reinitializing replaces the previous zoom control handlers", () => {
  const zoomIn = new MockButton();
  const zoomOut = new MockButton();
  const reset = new MockButton();
  const calls = [];
  const root = {
    querySelector(selector) {
      return {
        "#zoom-in": zoomIn,
        "#zoom-out": zoomOut,
        "#reset": reset,
      }[selector];
    },
  };

  ZoomControl.prototype.initialize.call(root, {
    onZoomIn: () => calls.push("old-in"),
    onZoomOut: () => calls.push("old-out"),
    onReset: () => calls.push("old-reset"),
  });
  ZoomControl.prototype.initialize.call(root, {
    onZoomIn: () => calls.push("new-in"),
    onZoomOut: () => calls.push("new-out"),
    onReset: () => calls.push("new-reset"),
  });

  zoomIn.click();
  zoomOut.click();
  reset.click();

  assert.deepEqual(calls, ["new-in", "new-out", "new-reset"]);
});

import test from "node:test";
import assert from "node:assert/strict";

import { initializeZoomControl } from "../lib/components/zoom-control/zoom-control.js";

class MockButton {
  listeners = new Map();

  addEventListener(type, callback) {
    this.listeners.set(type, callback);
  }

  click() {
    this.listeners.get("click")?.();
  }
}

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

  initializeZoomControl({
    root,
    onZoomIn: () => calls.push("in"),
    onZoomOut: () => calls.push("out"),
    onReset: () => calls.push("reset"),
  });

  zoomIn.click();
  zoomOut.click();
  reset.click();

  assert.deepEqual(calls, ["in", "out", "reset"]);
});

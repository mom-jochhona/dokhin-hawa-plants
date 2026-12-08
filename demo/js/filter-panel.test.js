import assert from "node:assert/strict";
import { test } from "node:test";

import { initializeFilterPanel } from "./filter-panel.js";

class EventTargetMock {
  listeners = new Map();

  addEventListener(type, listener) {
    const listeners = this.listeners.get(type) ?? [];
    listeners.push(listener);
    this.listeners.set(type, listeners);
  }

  dispatch(type, event = {}) {
    for (const listener of this.listeners.get(type) ?? []) {
      listener({ target: this, ...event });
    }
  }
}

class ElementMock extends EventTargetMock {
  attributes = new Map();
  classes = new Set();
  children = new Set();
  hidden = false;
  inert = false;
  focused = false;

  classList = {
    toggle: (name, force) => {
      if (force) {
        this.classes.add(name);
      } else {
        this.classes.delete(name);
      }
    },
  };

  setAttribute(name, value) {
    this.attributes.set(name, value);
  }

  getAttribute(name) {
    return this.attributes.get(name) ?? null;
  }

  contains(element) {
    return element === this || this.children.has(element);
  }

  focus() {
    this.focused = true;
  }
}

function createFilterPanel(initiallyExpanded = false) {
  const document = new EventTargetMock();
  const filtersContainer = new ElementMock();
  const filterToggle = new ElementMock();
  const filterMenuIcon = new ElementMock();
  const filterCloseIcon = new ElementMock();
  const filtersPanel = new ElementMock();

  filterToggle.setAttribute("aria-expanded", String(initiallyExpanded));

  initializeFilterPanel({
    document,
    filtersContainer,
    filterToggle,
    filterMenuIcon,
    filterCloseIcon,
    filtersPanel,
  });

  return {
    document,
    filtersContainer,
    filterToggle,
    filterMenuIcon,
    filterCloseIcon,
    filtersPanel,
  };
}

test("initializes the panel from the toggle's current expanded state", () => {
  const panel = createFilterPanel();

  assert.equal(panel.filtersContainer.classes.has("is-expanded"), false);
  assert.equal(panel.filterToggle.getAttribute("aria-expanded"), "false");
  assert.equal(panel.filterToggle.getAttribute("aria-label"), "Open filters");
  assert.equal(panel.filterMenuIcon.hidden, false);
  assert.equal(panel.filterCloseIcon.hidden, true);
  assert.equal(panel.filtersPanel.getAttribute("aria-hidden"), "true");
  assert.equal(panel.filtersPanel.inert, true);
});

test("toggles the panel and synchronizes its visual and accessibility state", () => {
  const panel = createFilterPanel();

  panel.filterToggle.dispatch("click");

  assert.equal(panel.filtersContainer.classes.has("is-expanded"), true);
  assert.equal(panel.filterToggle.getAttribute("aria-expanded"), "true");
  assert.equal(panel.filterToggle.getAttribute("aria-label"), "Close filters");
  assert.equal(panel.filterMenuIcon.hidden, true);
  assert.equal(panel.filterCloseIcon.hidden, false);
  assert.equal(panel.filtersPanel.getAttribute("aria-hidden"), "false");
  assert.equal(panel.filtersPanel.inert, false);

  panel.filterToggle.dispatch("click");

  assert.equal(panel.filtersContainer.classes.has("is-expanded"), false);
  assert.equal(panel.filterToggle.getAttribute("aria-expanded"), "false");
  assert.equal(panel.filtersPanel.inert, true);
});

test("closes the expanded panel on an outside pointerdown but not an inside one", () => {
  const panel = createFilterPanel(true);
  const insideElement = new ElementMock();
  panel.filtersContainer.children.add(insideElement);
  panel.filterToggle.dispatch("click");

  panel.document.dispatch("pointerdown", { target: insideElement });

  assert.equal(panel.filterToggle.getAttribute("aria-expanded"), "true");

  panel.document.dispatch("pointerdown", { target: new ElementMock() });

  assert.equal(panel.filterToggle.getAttribute("aria-expanded"), "false");
  assert.equal(panel.filtersPanel.inert, true);
});

test("closes on Escape and restores focus to the toggle", () => {
  const panel = createFilterPanel();
  panel.setExpanded(true);

  panel.document.dispatch("keydown", { key: "Escape" });

  assert.equal(panel.filterToggle.getAttribute("aria-expanded"), "false");
  assert.equal(panel.filtersPanel.inert, true);
  assert.equal(panel.filterToggle.focused, true);
});

test("ignores Escape while the panel is already closed", () => {
  const panel = createFilterPanel();

  panel.document.dispatch("keydown", { key: "Escape" });

  assert.equal(panel.filterToggle.focused, false);
  assert.equal(panel.filterToggle.getAttribute("aria-expanded"), "false");
});

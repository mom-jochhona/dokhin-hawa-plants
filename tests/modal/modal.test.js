import test from "node:test";
import assert from "node:assert/strict";

import { initPitModal } from "../../lib/modal/modal.js";

class MockElement {
  constructor(documentRef) {
    this.documentRef = documentRef;
    this.attributes = {};
    this.listeners = new Map();
    this.children = [];
    this.hidden = false;
    this.disabled = false;
    this.inert = false;
    this.open = false;
    this.isConnected = true;
    this.underInert = false;
    this.textContent = "";
    this.classList = {
      values: new Set(),
      add: (value) => this.classList.values.add(value),
      remove: (value) => this.classList.values.delete(value),
      contains: (value) => this.classList.values.has(value),
    };
  }

  addEventListener(type, callback) {
    const callbacks = this.listeners.get(type) || [];
    callbacks.push(callback);
    this.listeners.set(type, callbacks);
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

    for (const callback of this.listeners.get(type) || []) {
      callback(event);
    }

    return event;
  }

  setAttribute(name, value) {
    this.attributes[name] = String(value);
  }

  getAttribute(name) {
    return this.attributes[name] ?? null;
  }

  removeAttribute(name) {
    delete this.attributes[name];
    if (name === "src") this._src = "";
  }

  set src(value) {
    this._src = new URL(value, this.documentRef.baseURI).href;
  }

  get src() {
    return this._src || "";
  }

  focus() {
    this.documentRef.activeElement = this;
  }

  getClientRects() {
    return this.hidden ? [] : [{}];
  }

  closest(selector) {
    return selector === "[inert]" && this.underInert ? this : null;
  }

  contains(element) {
    return this.focusableElements?.includes(element) || element === this.dialog;
  }

  querySelector(selector) {
    return this.selectors?.[selector] || null;
  }

  querySelectorAll() {
    return (this.focusableElements || []).filter(
      (element) => !element.disabled && !element.hidden,
    );
  }
}

function createModal(pits = createPits(), options = {}) {
  const documentRef = {
    baseURI: "https://example.test/",
    activeElement: null,
    listeners: new Map(),
    querySelector(selector) {
      if (selector === "#pit-modal") return modal;
      if (selector.startsWith(".pit-marker")) {
        return (
          markers.get(Number(selector.match(/data-index="(\d+)"/)?.[1])) || null
        );
      }
      return null;
    },
    querySelectorAll() {
      return backgroundElements;
    },
    addEventListener(type, callback) {
      const callbacks = this.listeners.get(type) || [];
      callbacks.push(callback);
      this.listeners.set(type, callbacks);
    },
    dispatch(type, properties = {}) {
      const event = {
        type,
        defaultPrevented: false,
        preventDefault() {
          this.defaultPrevented = true;
        },
        ...properties,
      };
      for (const callback of this.listeners.get(type) || []) callback(event);
      return event;
    },
  };

  const makeElement = () => new MockElement(documentRef);
  const modal = makeElement();
  const elements = {
    title: makeElement(),
    closeButton: makeElement(),
    previousPitButton: makeElement(),
    nextPitButton: makeElement(),
    photoFrame: makeElement(),
    image: makeElement(),
    loader: makeElement(),
    photoControls: makeElement(),
    previousPhotoButton: makeElement(),
    nextPhotoButton: makeElement(),
    photoCount: makeElement(),
    photoDate: makeElement(),
    noPhotoMessage: makeElement(),
    remarkPanel: makeElement(),
    remarkTitle: makeElement(),
    remarkText: makeElement(),
  };

  modal.selectors = Object.fromEntries(
    Object.entries(elements).map(([key, element]) => [
      {
        title: "#pit-title",
        closeButton: "#close-modal",
        previousPitButton: "#previous-pit-button",
        nextPitButton: "#next-pit-button",
        photoFrame: "#pit-photo-frame",
        image: "#pit-photo",
        loader: "#photo-loader",
        photoControls: "#photo-controls",
        previousPhotoButton: "#previous-photo",
        nextPhotoButton: "#next-photo",
        photoCount: "#photo-count",
        photoDate: "#photo-date",
        noPhotoMessage: "#no-photo-message",
        remarkPanel: "#pit-remark-panel",
        remarkTitle: "#pit-remark-title",
        remarkText: "#pit-remark-text",
      }[key],
      element,
    ]),
  );

  const backgroundElements = Array.from({ length: 6 }, makeElement);
  const markers = new Map();
  pits.forEach((pit, index) => {
    const marker = makeElement();
    marker.focus = () => {
      documentRef.activeElement = marker;
    };
    markers.set(index, marker);
  });

  modal.focusableElements = [
    elements.closeButton,
    elements.previousPitButton,
    elements.nextPitButton,
    elements.previousPhotoButton,
    elements.nextPhotoButton,
  ];
  modal.dialog = makeElement();

  const previousDocument = globalThis.document;
  const previousWindow = globalThis.window;
  const animationFrames = [];
  globalThis.document = documentRef;
  globalThis.window = {
    requestAnimationFrame(callback) {
      animationFrames.push(callback);
    },
  };

  const navigated = [];
  const closeCalls = [];
  const controller = initPitModal({
    pits,
    imageBaseUrl: "https://images.example.test/photos",
    onPitNavigate: (pit, index) => navigated.push({ pit, index }),
    onClose: () => {
      closeCalls.push(true);
      return options.waitForHistory === true;
    },
  });

  return {
    controller,
    modal,
    elements,
    backgroundElements,
    documentRef,
    animationFrames,
    markers,
    navigated,
    closeCalls,
    flushAnimationFrames() {
      animationFrames.splice(0).forEach((callback) => callback());
    },
    restoreGlobals() {
      if (previousDocument === undefined) delete globalThis.document;
      else globalThis.document = previousDocument;
      if (previousWindow === undefined) delete globalThis.window;
      else globalThis.window = previousWindow;
    },
  };
}

function createPits() {
  return [
    {
      id: "R1-1",
      name: { common: "Cluster Fig" },
      location: { section: "R1", position: "1" },
      photos: ["R1-1_20261101.webp", "R1-1_20261123.webp"],
      remark: { title: "New growth", text: "Several new buds are showing." },
    },
    {
      id: "R1-2",
      name: { common: "Hidden pit" },
      location: { section: "R1", position: "2" },
      isVisibleOnMap: false,
      photos: [],
    },
    {
      id: "R1-3",
      name: { common: "Wild Jackfruit" },
      location: { section: "R1", position: "3" },
      photos: [],
    },
  ];
}

test("opens a valid pit, updates its details, and makes the background inert", (t) => {
  const context = createModal();
  t.after(context.restoreGlobals);
  const trigger = new MockElement(context.documentRef);
  context.documentRef.activeElement = trigger;

  context.controller.open(0);

  assert.equal(context.modal.classList.contains("is-open"), true);
  assert.equal(context.modal.getAttribute("aria-hidden"), "false");
  assert.equal(context.elements.title.textContent, "Cluster Fig | R1 / 1");
  assert.equal(context.elements.remarkTitle.textContent, "New growth");
  assert.equal(
    context.elements.remarkText.textContent,
    "Several new buds are showing.",
  );
  assert.equal(context.elements.remarkPanel.open, true);
  assert.equal(context.elements.remarkPanel.hidden, false);
  assert.equal(
    context.elements.closeButton === context.documentRef.activeElement,
    true,
  );
  assert.ok(context.backgroundElements.every((element) => element.inert));
  assert.equal(context.elements.previousPitButton.disabled, true);
  assert.equal(context.elements.nextPitButton.disabled, false);
});

test("ignores invalid pit indexes without opening the modal", (t) => {
  const context = createModal();
  t.after(context.restoreGlobals);

  context.controller.open(-1);
  context.controller.open(3);
  context.controller.open(1.5);

  assert.equal(context.modal.classList.contains("is-open"), false);
  assert.equal(context.modal.getAttribute("aria-hidden"), null);
  assert.ok(context.backgroundElements.every((element) => !element.inert));
});

test("navigates between visible pits and notifies the app", (t) => {
  const context = createModal();
  t.after(context.restoreGlobals);

  context.controller.open(0);
  context.elements.nextPitButton.dispatch("click");

  assert.equal(context.elements.title.textContent, "Wild Jackfruit | R1 / 3");
  assert.equal(context.elements.previousPitButton.disabled, false);
  assert.equal(context.elements.nextPitButton.disabled, true);
  assert.deepEqual(context.navigated, [{ pit: createPits()[2], index: 2 }]);

  context.elements.previousPitButton.dispatch("click");
  assert.equal(context.elements.title.textContent, "Cluster Fig | R1 / 1");
  assert.equal(context.navigated[1].index, 0);
});

test("hides the remark panel when the selected pit has no remark", (t) => {
  const pits = createPits();
  pits[2].remark = null;
  const context = createModal(pits);
  t.after(context.restoreGlobals);

  context.controller.open(2);

  assert.equal(context.elements.remarkTitle.textContent, "");
  assert.equal(context.elements.remarkText.textContent, "");
  assert.equal(context.elements.remarkPanel.open, false);
  assert.equal(context.elements.remarkPanel.hidden, true);
});

test("closes from the close button or backdrop, but not from clicks inside the dialog", (t) => {
  const context = createModal();
  t.after(context.restoreGlobals);

  context.controller.open(0);
  context.modal.dispatch("click", { target: context.modal.dialog });
  assert.equal(context.modal.classList.contains("is-open"), true);

  context.modal.dispatch("click", { target: context.modal });
  assert.equal(context.modal.classList.contains("is-open"), false);
  assert.equal(context.modal.getAttribute("aria-hidden"), "true");
  assert.ok(context.backgroundElements.every((element) => !element.inert));
  assert.equal(context.closeCalls.length, 1);

  context.controller.open(0);
  context.elements.closeButton.dispatch("click");
  assert.equal(context.modal.classList.contains("is-open"), false);
});

test("restores focus to the previously focused connected element after closing", (t) => {
  const context = createModal();
  t.after(context.restoreGlobals);
  const trigger = new MockElement(context.documentRef);
  context.documentRef.activeElement = trigger;

  context.controller.open(0);
  context.controller.close();
  assert.equal(context.documentRef.activeElement, context.elements.closeButton);

  context.flushAnimationFrames();
  assert.equal(context.documentRef.activeElement, trigger);
});

test("returns focus to the pit marker when the original trigger is no longer available", (t) => {
  const context = createModal();
  t.after(context.restoreGlobals);
  const trigger = new MockElement(context.documentRef);
  context.documentRef.activeElement = trigger;

  context.controller.open(2);
  trigger.isConnected = false;
  context.controller.close();
  context.flushAnimationFrames();

  assert.equal(context.documentRef.activeElement, context.markers.get(2));
});

test("does not restore focus into an inert ancestor", (t) => {
  const context = createModal();
  t.after(context.restoreGlobals);
  const trigger = new MockElement(context.documentRef);
  trigger.underInert = true;
  context.documentRef.activeElement = trigger;

  context.controller.open(0);
  context.controller.close();
  context.flushAnimationFrames();

  assert.equal(context.documentRef.activeElement, context.markers.get(0));
});

test("defers focus restoration when closing starts browser history navigation", (t) => {
  const context = createModal(createPits(), { waitForHistory: true });
  t.after(context.restoreGlobals);
  const trigger = new MockElement(context.documentRef);
  context.documentRef.activeElement = trigger;

  context.controller.open(1);
  context.controller.close();

  assert.equal(context.animationFrames.length, 0);
  context.controller.restoreFocus();
  assert.equal(context.documentRef.activeElement, trigger);
});

test("traps Tab and Shift+Tab within the modal", (t) => {
  const context = createModal();
  t.after(context.restoreGlobals);
  context.controller.open(0);

  const focusable = context.modal.querySelectorAll();
  const first = focusable[0];
  const last = focusable.at(-1);

  context.documentRef.activeElement = first;
  const backwards = context.documentRef.dispatch("keydown", {
    key: "Tab",
    shiftKey: true,
  });
  assert.equal(backwards.defaultPrevented, true);
  assert.equal(context.documentRef.activeElement, last);

  context.documentRef.activeElement = last;
  const forwards = context.documentRef.dispatch("keydown", { key: "Tab" });
  assert.equal(forwards.defaultPrevented, true);
  assert.equal(context.documentRef.activeElement, first);
});

test("keeps focus inside the modal when no focusable elements are available", (t) => {
  const context = createModal();
  t.after(context.restoreGlobals);
  context.controller.open(0);
  context.modal.focusableElements = [];
  context.documentRef.activeElement = new MockElement(context.documentRef);

  const event = context.documentRef.dispatch("keydown", { key: "Tab" });

  assert.equal(event.defaultPrevented, true);
  assert.equal(context.documentRef.activeElement, context.elements.closeButton);
});

test("handles Escape and pit arrow keys only while the modal is open", (t) => {
  const context = createModal();
  t.after(context.restoreGlobals);

  context.documentRef.dispatch("keydown", { key: "ArrowRight" });
  assert.equal(context.navigated.length, 0);

  context.controller.open(0);
  const right = context.documentRef.dispatch("keydown", { key: "ArrowRight" });
  assert.equal(right.defaultPrevented, true);
  assert.equal(context.elements.title.textContent, "Wild Jackfruit | R1 / 3");

  const left = context.documentRef.dispatch("keydown", { key: "ArrowLeft" });
  assert.equal(left.defaultPrevented, true);
  assert.equal(context.elements.title.textContent, "Cluster Fig | R1 / 1");

  context.documentRef.dispatch("keydown", { key: "Escape" });
  assert.equal(context.modal.classList.contains("is-open"), false);
});

test("uses Shift+Arrow keys to navigate photographs instead of pits", (t) => {
  const context = createModal();
  t.after(context.restoreGlobals);
  context.controller.open(0);

  const right = context.documentRef.dispatch("keydown", {
    key: "ArrowRight",
    shiftKey: true,
  });
  assert.equal(right.defaultPrevented, true);
  assert.equal(context.elements.photoCount.textContent, "Photo 1 of 2");

  const left = context.documentRef.dispatch("keydown", {
    key: "ArrowLeft",
    shiftKey: true,
  });
  assert.equal(left.defaultPrevented, true);
  assert.equal(context.elements.photoCount.textContent, "Photo 2 of 2");
});

test("does not close more than once when close is called repeatedly", (t) => {
  const context = createModal();
  t.after(context.restoreGlobals);

  context.controller.open(0);
  context.controller.close();
  context.controller.close();

  assert.equal(context.closeCalls.length, 1);
  assert.equal(context.animationFrames.length, 1);
});

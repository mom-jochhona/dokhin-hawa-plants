import test from "node:test";
import assert from "node:assert/strict";

import { initPitModal } from "./pit-modal.js";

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

    if (type === "click" && properties.button === undefined) event.button = 0;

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
    return (
      this.focusableElements?.includes(element) ||
      this.purposes?.children.includes(element) ||
      element === this.dialog
    );
  }

  replaceChildren(...children) {
    this.children = children;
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
  const animationFrames = [];
  const documentRef = {
    baseURI: "https://example.test/",
    body: {},
    defaultView: {
      URL,
      location: {
        href: "https://example.test/?status=healthy&pitId=R1-1",
        pathname: "/",
      },
      requestAnimationFrame(callback) {
        animationFrames.push(callback);
      },
    },
    activeElement: null,
    listeners: new Map(),
    createElement() {
      return new MockElement(this);
    },
    querySelector(selector) {
      if (selector === "#pit-modal") return modal;
      if (selector.startsWith(".pit-marker")) {
        return (
          markers.get(Number(selector.match(/data-index="(\d+)"/)?.[1])) || null
        );
      }
      return null;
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
    purposes: makeElement(),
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
    photoDateBlock: makeElement(),
    photoDate: makeElement(),
    photoAge: makeElement(),
    noPhotoMessage: makeElement(),
    remarkPanel: makeElement(),
    remarkTitle: makeElement(),
    remarkText: makeElement(),
  };

  modal.selectors = Object.fromEntries(
    Object.entries(elements).map(([key, element]) => [
      {
        title: "#pit-title",
        purposes: "#pit-purposes",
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
        photoDateBlock: "#photo-date-block",
        photoDate: "#photo-date",
        photoAge: "#photo-age",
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
  modal.purposes = elements.purposes;

  const navigated = [];
  const closeCalls = [];
  const navigations = [];
  const controller = initPitModal({
    root: documentRef,
    backgroundElements,
    pits,
    imageBaseUrl: "https://images.example.test/photos",
    onPitNavigate: (pit, index) => navigated.push({ pit, index }),
    resetUrl: (path) => {
      const url = new URL(path, documentRef.defaultView.location.href);
      url.search = "";
      return url;
    },
    purposeSearchParam: "purpose",
    navigateTo: (path, searchParams) => {
      navigations.push({ path, searchParams });
    },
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
    navigations,
    flushAnimationFrames() {
      animationFrames.splice(0).forEach((callback) => callback());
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
      purposes: ["Flower (Showy)", "Shade"],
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

test("opens a valid pit, updates its details, and makes the background inert", () => {
  const context = createModal();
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

test("ignores invalid pit indexes without opening the modal", () => {
  const context = createModal();

  context.controller.open(-1);
  context.controller.open(3);
  context.controller.open(1.5);

  assert.equal(context.modal.classList.contains("is-open"), false);
  assert.equal(context.modal.getAttribute("aria-hidden"), null);
  assert.ok(context.backgroundElements.every((element) => !element.inert));
});

test("navigates between visible pits and notifies the app", () => {
  const context = createModal();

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

test("hides the remark panel when the selected pit has no remark", () => {
  const pits = createPits();
  pits[2].remark = null;
  const context = createModal(pits);

  context.controller.open(2);

  assert.equal(context.elements.remarkTitle.textContent, "");
  assert.equal(context.elements.remarkText.textContent, "");
  assert.equal(context.elements.remarkPanel.open, false);
  assert.equal(context.elements.remarkPanel.hidden, true);
});

test("closes from the close button or backdrop, but not from clicks inside the dialog", () => {
  const context = createModal();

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

test("restores focus to the previously focused connected element after closing", () => {
  const context = createModal();
  const trigger = new MockElement(context.documentRef);
  context.documentRef.activeElement = trigger;

  context.controller.open(0);
  context.controller.close();
  assert.equal(context.documentRef.activeElement, context.elements.closeButton);

  context.flushAnimationFrames();
  assert.equal(context.documentRef.activeElement, trigger);
});

test("returns focus to the pit marker when the original trigger is no longer available", () => {
  const context = createModal();
  const trigger = new MockElement(context.documentRef);
  context.documentRef.activeElement = trigger;

  context.controller.open(2);
  trigger.isConnected = false;
  context.controller.close();
  context.flushAnimationFrames();

  assert.equal(context.documentRef.activeElement, context.markers.get(2));
});

test("does not restore focus into an inert ancestor", () => {
  const context = createModal();
  const trigger = new MockElement(context.documentRef);
  trigger.underInert = true;
  context.documentRef.activeElement = trigger;

  context.controller.open(0);
  context.controller.close();
  context.flushAnimationFrames();

  assert.equal(context.documentRef.activeElement, context.markers.get(0));
});

test("defers focus restoration when closing starts browser history navigation", () => {
  const context = createModal(createPits(), { waitForHistory: true });
  const trigger = new MockElement(context.documentRef);
  context.documentRef.activeElement = trigger;

  context.controller.open(1);
  context.controller.close();

  assert.equal(context.animationFrames.length, 0);
  context.controller.restoreFocus();
  assert.equal(context.documentRef.activeElement, trigger);
});

test("traps Tab and Shift+Tab within the modal", () => {
  const context = createModal();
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

test("keeps focus inside the modal when no focusable elements are available", () => {
  const context = createModal();
  context.controller.open(0);
  context.modal.focusableElements = [];
  context.documentRef.activeElement = new MockElement(context.documentRef);

  const event = context.documentRef.dispatch("keydown", { key: "Tab" });

  assert.equal(event.defaultPrevented, true);
  assert.equal(context.documentRef.activeElement, context.elements.closeButton);
});

test("handles Escape and pit arrow keys only while the modal is open", () => {
  const context = createModal();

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

test("uses Shift+Arrow keys to navigate photographs instead of pits", () => {
  const context = createModal();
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

test("does not close more than once when close is called repeatedly", () => {
  const context = createModal();

  context.controller.open(0);
  context.controller.close();
  context.controller.close();

  assert.equal(context.closeCalls.length, 1);
  assert.equal(context.animationFrames.length, 1);
});

test("renders every assigned purpose as a label beneath the plant name", () => {
  const context = createModal();

  context.controller.open(0);

  assert.equal(context.elements.purposes.hidden, false);
  assert.deepEqual(
    context.elements.purposes.children.map((label) => label.textContent),
    ["Flower (Showy)", "Shade"],
  );
  assert.ok(
    context.elements.purposes.children.every((label) =>
      label.classList.contains("pit-purpose"),
    ),
  );
  assert.deepEqual(
    context.elements.purposes.children.map((label) => ({
      href: label.getAttribute("href"),
      purpose: label.getAttribute("data-purpose"),
      routerLink: label.getAttribute("data-router-link"),
    })),
    [
      {
        href: "https://example.test/?purpose=Flower+%28Showy%29",
        purpose: "Flower (Showy)",
        routerLink: "",
      },
      {
        href: "https://example.test/?purpose=Shade",
        purpose: "Shade",
        routerLink: "",
      },
    ],
  );
});

test("hides and clears purpose labels when the selected pit has no purposes", () => {
  const context = createModal();

  context.controller.open(0);
  context.elements.nextPitButton.dispatch("click");

  assert.equal(context.elements.purposes.hidden, true);
  assert.deepEqual(context.elements.purposes.children, []);
});

test("closes the modal itself when an opted-in internal link is activated", () => {
  const context = createModal();
  context.controller.open(0);
  const link = context.elements.purposes.children[0];
  link.closest = (selector) =>
    selector === "a[data-router-link]" ? link : null;
  link.hasAttribute = (name) => name === "download" && false;
  link.getAttribute = (name) => {
    if (name === "href") return link.attributes.href;
    if (name === "target") return null;
    return link.attributes[name] ?? null;
  };

  const event = context.modal.dispatch("click", { target: link, button: 0 });

  assert.equal(event.defaultPrevented, true);
  assert.equal(context.modal.classList.contains("is-open"), false);
  assert.equal(context.closeCalls.length, 0);
  assert.deepEqual(context.navigations, [
    {
      path: "/",
      searchParams: { purpose: "Flower (Showy)" },
    },
  ]);
  assert.equal(
    context.documentRef.defaultView.location.href,
    "https://example.test/?status=healthy&pitId=R1-1",
  );
});

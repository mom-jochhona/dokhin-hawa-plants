import assert from "node:assert/strict";
import { test } from "node:test";

import { createRouter } from "./router.js";

class RootMock {
  listeners = new Map();

  addEventListener(type, listener) {
    this.listeners.set(type, listener);
  }

  removeEventListener(type, listener) {
    if (this.listeners.get(type) === listener) this.listeners.delete(type);
  }

  contains(element) {
    return element.insideRoot;
  }

  dispatch(event) {
    this.listeners.get("click")?.(event);
  }
}

function createLink({
  href = "/?purpose=Shade&pitId=R1-1",
  target = null,
  download = false,
  insideRoot = true,
} = {}) {
  return {
    insideRoot,
    hasAttribute(name) {
      return name === "download" && download;
    },
    getAttribute(name) {
      if (name === "href") return href;
      if (name === "target") return target;
      return null;
    },
  };
}

function createClick(link, overrides = {}) {
  return {
    target: {
      closest: (selector) =>
        selector === "a[data-router-link]"
          ? link.closest
            ? link.closest(selector)
            : link
          : null,
    },
    button: 0,
    defaultPrevented: false,
    prevented: false,
    preventDefault() {
      this.prevented = true;
    },
    ...overrides,
  };
}

test("intercepts opted-in same-origin links and passes their destination to navigation", () => {
  const root = new RootMock();
  const destinations = [];
  const router = createRouter({
    root,
    location: { href: "https://example.test/map" },
    onNavigate: (url) => destinations.push(url.href),
  });
  const event = createClick(createLink());

  root.dispatch(event);

  assert.equal(event.prevented, true);
  assert.deepEqual(destinations, [
    "https://example.test/?purpose=Shade&pitId=R1-1",
  ]);
  router.destroy();
});

test("leaves ordinary and external links to the browser", () => {
  const root = new RootMock();
  const destinations = [];
  createRouter({
    root,
    location: { href: "https://example.test/map" },
    onNavigate: (url) => destinations.push(url.href),
  });

  const ordinaryEvent = createClick({
    ...createLink(),
    closest: () => null,
  });
  root.dispatch(ordinaryEvent);

  const externalEvent = createClick(
    createLink({ href: "https://other.test/" }),
  );
  root.dispatch(externalEvent);

  assert.equal(ordinaryEvent.prevented, false);
  assert.equal(externalEvent.prevented, false);
  assert.deepEqual(destinations, []);
});

test("leaves modified, non-primary, targeted, and download clicks to the browser", () => {
  const root = new RootMock();
  createRouter({
    root,
    location: { href: "https://example.test/" },
    onNavigate() {
      assert.fail("navigation should not run");
    },
  });

  const events = [
    createClick(createLink(), { button: 1 }),
    createClick(createLink(), { ctrlKey: true }),
    createClick(createLink(), { metaKey: true }),
    createClick(createLink({ target: "_blank" })),
    createClick(createLink({ download: true })),
  ];

  for (const event of events) {
    root.dispatch(event);
    assert.equal(event.prevented, false);
  }
});

test("ignores links outside the router root and already-handled clicks", () => {
  const root = new RootMock();
  createRouter({
    root,
    location: { href: "https://example.test/" },
    onNavigate() {
      assert.fail("navigation should not run");
    },
  });

  const outsideEvent = createClick(createLink({ insideRoot: false }));
  const handledEvent = createClick(createLink(), { defaultPrevented: true });

  root.dispatch(outsideEvent);
  root.dispatch(handledEvent);

  assert.equal(outsideEvent.prevented, false);
  assert.equal(handledEvent.prevented, false);
});

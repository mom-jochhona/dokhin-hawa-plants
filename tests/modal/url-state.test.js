import test from "node:test";
import assert from "node:assert/strict";

import { createPitUrlState } from "../../js/modal/url-state.js";

function createBrowserMocks(initialUrl) {
  const location = { href: initialUrl };
  const calls = [];

  const history = {
    state: { existing: true },

    pushState(state, title, url) {
      calls.push({ method: "pushState", state, title, url });
      this.state = state;
      location.href = url.toString();
    },

    replaceState(state, title, url) {
      calls.push({ method: "replaceState", state, title, url });
      this.state = state;
      location.href = url.toString();
    },
  };

  return { location, history, calls };
}

test("reads pitId from the URL", () => {
  const { location, history } = createBrowserMocks(
    "https://example.com/?pitId=AVENUE-2",
  );

  const urlState = createPitUrlState({ location, history });

  assert.equal(urlState.getPitId(), "AVENUE-2");
});

test("returns null when pitId is missing", () => {
  const { location, history } = createBrowserMocks("https://example.com/");

  const urlState = createPitUrlState({ location, history });

  assert.equal(urlState.getPitId(), null);
});

test("pushes pitId into the URL without losing other parameters", () => {
  const { location, history, calls } = createBrowserMocks(
    "https://example.com/?section=A#map",
  );

  const urlState = createPitUrlState({ location, history });
  const state = { ...history.state, pitModal: true };

  urlState.pushPitId("AVENUE-2", state);

  const url = new URL(location.href);

  assert.equal(url.searchParams.get("pitId"), "AVENUE-2");
  assert.equal(url.searchParams.get("section"), "A");
  assert.equal(url.hash, "#map");
  assert.equal(calls[0].method, "pushState");
  assert.deepEqual(calls[0].state, state);
  assert.deepEqual(history.state, state);
});

test("replaces pitId in the current history entry", () => {
  const { location, history, calls } = createBrowserMocks(
    "https://example.com/?pitId=AVENUE-2",
  );

  const urlState = createPitUrlState({ location, history });

  urlState.replacePitId("AVENUE-3");

  assert.equal(new URL(location.href).searchParams.get("pitId"), "AVENUE-3");
  assert.equal(calls[0].method, "replaceState");
  assert.deepEqual(calls[0].state, history.state);
});

test("clears pitId without removing other URL state", () => {
  const { location, history, calls } = createBrowserMocks(
    "https://example.com/?pitId=AVENUE-2&section=A#map",
  );

  const urlState = createPitUrlState({ location, history });

  urlState.clearPitId();

  const url = new URL(location.href);

  assert.equal(url.searchParams.has("pitId"), false);
  assert.equal(url.searchParams.get("section"), "A");
  assert.equal(url.hash, "#map");
  assert.equal(calls[0].method, "replaceState");
  assert.deepEqual(calls[0].state, history.state);
});

import test from "node:test";
import assert from "node:assert/strict";

import { createUrlState } from "../lib/state/url-state.js";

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

  const urlState = createUrlState({ location, history });

  assert.equal(urlState.getPitId(), "AVENUE-2");
});

test("returns null when pitId is missing", () => {
  const { location, history } = createBrowserMocks("https://example.com/");

  const urlState = createUrlState({ location, history });

  assert.equal(urlState.getPitId(), null);
});

test("pushes pitId into the URL without losing other parameters", () => {
  const { location, history, calls } = createBrowserMocks(
    "https://example.com/?section=A#map",
  );

  const urlState = createUrlState({ location, history });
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

  const urlState = createUrlState({ location, history });

  urlState.replacePitId("AVENUE-3");

  assert.equal(new URL(location.href).searchParams.get("pitId"), "AVENUE-3");
  assert.equal(calls[0].method, "replaceState");
  assert.deepEqual(calls[0].state, history.state);
});

test("clears pitId without removing other URL state", () => {
  const { location, history, calls } = createBrowserMocks(
    "https://example.com/?pitId=AVENUE-2&section=A#map",
  );

  const urlState = createUrlState({ location, history });

  urlState.clearPitId();

  const url = new URL(location.href);

  assert.equal(url.searchParams.has("pitId"), false);
  assert.equal(url.searchParams.get("section"), "A");
  assert.equal(url.hash, "#map");
  assert.equal(calls[0].method, "replaceState");
  assert.deepEqual(calls[0].state, history.state);
});

test("reads status and species filters from URL", () => {
  const { location, history } = createBrowserMocks(
    "https://example.com/?status=healthy&species=Neem",
  );
  const urlState = createUrlState({ location, history });

  assert.deepEqual(urlState.getFilters(), {
    status: "healthy",
    species: "Neem",
  });
});

test("returns empty strings when filters are missing", () => {
  const { location, history } = createBrowserMocks("https://example.com/");
  const urlState = createUrlState({ location, history });

  assert.deepEqual(urlState.getFilters(), {
    status: "",
    species: "",
  });
});

test("reads filters when only one filter is present", () => {
  const { location, history } = createBrowserMocks(
    "https://example.com/?status=healthy",
  );
  const urlState = createUrlState({ location, history });

  assert.deepEqual(urlState.getFilters(), {
    status: "healthy",
    species: "",
  });
});

test("replaces filters without losing pitId or hash", () => {
  const { location, history } = createBrowserMocks(
    "https://example.com/?pitId=R1-1&status=healthy#map",
  );
  const urlState = createUrlState({ location, history });

  urlState.replaceFilters({
    status: "damaged",
    species: "Neem",
  });

  assert.equal(
    location.href,
    "https://example.com/?pitId=R1-1&status=damaged&species=Neem#map",
  );
});

test("removes filter parameters when filters are cleared", () => {
  const { location, history } = createBrowserMocks(
    "https://example.com/?status=healthy&species=Neem",
  );
  const urlState = createUrlState({ location, history });

  urlState.replaceFilters({});

  assert.equal(location.href, "https://example.com/");
});

test("replaces filters using replaceState", () => {
  const { location, history, calls } = createBrowserMocks(
    "https://example.com/?status=healthy",
  );
  const urlState = createUrlState({ location, history });

  urlState.replaceFilters({ species: "Neem" });

  assert.equal(calls.length, 1);
  assert.equal(calls[0].method, "replaceState");
});

test("encodes filter values in the URL", () => {
  const { location, history } = createBrowserMocks("https://example.com/");
  const urlState = createUrlState({ location, history });

  urlState.replaceFilters({
    species: "Neem Tree",
  });

  assert.equal(new URL(location.href).searchParams.get("species"), "Neem Tree");
});

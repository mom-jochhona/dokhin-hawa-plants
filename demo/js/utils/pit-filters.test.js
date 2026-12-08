import test from "node:test";
import assert from "node:assert/strict";

import { getFilters, initializePitFiltering } from "./pit-filters.js";

const STATUS = { HEALTHY: "healthy", WEAK: "weak", EMPTY: "empty" };

function createPits() {
  return [
    { id: "PIT-1", status: STATUS.HEALTHY, name: { common: "Mango" } },
    { id: "PIT-2", status: STATUS.WEAK, name: { common: "Mango" } },
    { id: "PIT-3", status: STATUS.HEALTHY, name: { common: "Guava" } },
    { id: "PIT-4", status: STATUS.EMPTY },
  ];
}

test("initializes all pits as visible on the map", () => {
  const pits = createPits();

  const applyFilters = initializePitFiltering(pits);

  assert.equal(typeof applyFilters, "function");
  assert.ok(pits.every((pit) => pit.isVisibleOnMap));
});

test("returns all unique status and name filter values when no filters are active", () => {
  const pits = createPits();

  assert.deepEqual(getFilters(pits), {
    statuses: ["empty", "healthy", "weak"],
    names: ["Guava", "Mango"],
  });
});

test("limits status options using the active name filter", () => {
  const pits = createPits();

  assert.deepEqual(getFilters(pits, { name: "Guava" }), {
    statuses: ["healthy"],
    names: ["Guava", "Mango"],
  });
});

test("limits name options using the active status filter", () => {
  const pits = createPits();

  assert.deepEqual(getFilters(pits, { status: STATUS.HEALTHY }), {
    statuses: ["empty", "healthy", "weak"],
    names: ["Guava", "Mango"],
  });
});

test("derives each filter's options from the other active filter", () => {
  const pits = createPits();

  assert.deepEqual(getFilters(pits, { status: STATUS.WEAK, name: "Mango" }), {
    statuses: ["healthy", "weak"],
    names: ["Mango"],
  });
});

test("filters pits by status", () => {
  const pits = createPits();
  const applyFilters = initializePitFiltering(pits);

  applyFilters({ status: STATUS.HEALTHY });

  assert.deepEqual(
    pits.filter((pit) => pit.isVisibleOnMap).map((pit) => pit.id),
    ["PIT-1", "PIT-3"],
  );
});

test("filters pits by name and includes every matching pit", () => {
  const pits = createPits();
  const applyFilters = initializePitFiltering(pits);

  applyFilters({ name: "Mango" });

  assert.deepEqual(
    pits.filter((pit) => pit.isVisibleOnMap).map((pit) => pit.id),
    ["PIT-1", "PIT-2"],
  );
});

test("combines status and name filters using AND logic", () => {
  const pits = createPits();
  const applyFilters = initializePitFiltering(pits);

  applyFilters({ status: STATUS.HEALTHY, name: "Mango" });

  assert.deepEqual(
    pits.filter((pit) => pit.isVisibleOnMap).map((pit) => pit.id),
    ["PIT-1"],
  );
});

test("shows all pits when filters are cleared", () => {
  const pits = createPits();
  const applyFilters = initializePitFiltering(pits);

  applyFilters({ status: STATUS.HEALTHY, name: "Mango" });
  applyFilters();

  assert.ok(pits.every((pit) => pit.isVisibleOnMap));
});

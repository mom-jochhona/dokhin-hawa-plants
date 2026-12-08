import test from "node:test";
import assert from "node:assert/strict";

import { getFilters, initializePitFiltering } from "./pit-filters.js";

const STATUS = { HEALTHY: "healthy", WEAK: "weak", EMPTY: "empty" };
const TYPE = {
  BIG_TREE: "Big Tree",
  SMALL_TREE: "Small Tree",
  GROUND_COVER: "Ground Cover",
};

function createPits() {
  return [
    {
      id: "PIT-1",
      status: STATUS.HEALTHY,
      name: { common: "Mango" },
      type: TYPE.BIG_TREE,
    },
    {
      id: "PIT-2",
      status: STATUS.WEAK,
      name: { common: "Mango" },
      type: TYPE.SMALL_TREE,
    },
    {
      id: "PIT-3",
      status: STATUS.HEALTHY,
      name: { common: "Guava" },
      type: TYPE.BIG_TREE,
    },
    { id: "PIT-4", status: STATUS.EMPTY, type: TYPE.GROUND_COVER },
  ];
}

test("initializes all pits as visible on the map", () => {
  const pits = createPits();
  const applyFilters = initializePitFiltering(pits);

  assert.equal(typeof applyFilters, "function");
  assert.ok(pits.every((pit) => pit.isVisibleOnMap));
});

test("returns all unique status, name, and type options without active filters", () => {
  assert.deepEqual(getFilters(createPits()), {
    statuses: ["empty", "healthy", "weak"],
    names: ["Guava", "Mango"],
    types: ["Big Tree", "Ground Cover", "Small Tree"],
  });
});

test("derives status options from active name and type filters", () => {
  assert.deepEqual(
    getFilters(createPits(), { name: "Mango", type: TYPE.BIG_TREE }),
    {
      statuses: [STATUS.HEALTHY],
      names: ["Guava", "Mango"],
      types: [TYPE.BIG_TREE, TYPE.SMALL_TREE],
    },
  );
});

test("derives name options from active status and type filters", () => {
  assert.deepEqual(
    getFilters(createPits(), {
      status: STATUS.HEALTHY,
      type: TYPE.BIG_TREE,
    }),
    {
      statuses: [STATUS.HEALTHY],
      names: ["Guava", "Mango"],
      types: [TYPE.BIG_TREE],
    },
  );
});

test("derives type options from active status and name filters", () => {
  assert.deepEqual(
    getFilters(createPits(), { status: STATUS.WEAK, name: "Mango" }),
    {
      statuses: [STATUS.HEALTHY, STATUS.WEAK],
      names: ["Mango"],
      types: [TYPE.SMALL_TREE],
    },
  );
});

test("derives each filter's options using all other active filters", () => {
  assert.deepEqual(
    getFilters(createPits(), {
      status: STATUS.HEALTHY,
      name: "Mango",
      type: TYPE.BIG_TREE,
    }),
    {
      statuses: [STATUS.HEALTHY],
      names: ["Guava", "Mango"],
      types: [TYPE.BIG_TREE],
    },
  );
});

test("filters pits by type", () => {
  const pits = createPits();
  const applyFilters = initializePitFiltering(pits);

  applyFilters({ type: TYPE.SMALL_TREE });

  assert.deepEqual(
    pits.filter((pit) => pit.isVisibleOnMap).map((pit) => pit.id),
    ["PIT-2"],
  );
});

test("combines status, name, and type filters using AND logic", () => {
  const pits = createPits();
  const applyFilters = initializePitFiltering(pits);

  applyFilters({
    status: STATUS.HEALTHY,
    name: "Mango",
    type: TYPE.BIG_TREE,
  });

  assert.deepEqual(
    pits.filter((pit) => pit.isVisibleOnMap).map((pit) => pit.id),
    ["PIT-1"],
  );
});

test("shows all pits when filters are cleared", () => {
  const pits = createPits();
  const applyFilters = initializePitFiltering(pits);

  applyFilters({
    status: STATUS.HEALTHY,
    name: "Mango",
    type: TYPE.BIG_TREE,
  });
  applyFilters();

  assert.ok(pits.every((pit) => pit.isVisibleOnMap));
});

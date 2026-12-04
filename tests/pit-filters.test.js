import test from "node:test";
import assert from "node:assert/strict";

import { initializePitFilters } from "../lib/components/filters/filters.js";
import { STATUS } from "../js/plant-status.js";

function createPits() {
  return [
    {
      id: "PIT-1",
      status: STATUS.HEALTHY,
      name: { common: "Mango" },
    },
    {
      id: "PIT-2",
      status: STATUS.WEAK,
      name: { common: "Mango" },
    },
    {
      id: "PIT-3",
      status: STATUS.HEALTHY,
      name: { common: "Guava" },
    },
    {
      id: "PIT-4",
      status: STATUS.EMPTY,
    },
  ];
}

test("initializes all pits as visible on the map", () => {
  const pits = createPits();

  initializePitFilters(pits);

  assert.ok(pits.every((pit) => pit.isVisibleOnMap));
});

test("returns unique species and excludes empty pits", () => {
  const pits = createPits();

  const { species } = initializePitFilters(pits);

  assert.deepEqual(species, ["Guava", "Mango"]);
});

test("filters pits by status", () => {
  const pits = createPits();

  const { applyFilters } = initializePitFilters(pits);

  applyFilters({ status: STATUS.HEALTHY });

  assert.deepEqual(
    pits.filter((pit) => pit.isVisibleOnMap).map((pit) => pit.id),
    ["PIT-1", "PIT-3"],
  );
});

test("filters pits by species and includes every matching pit", () => {
  const pits = createPits();

  const { applyFilters } = initializePitFilters(pits);

  applyFilters({ species: "Mango" });

  assert.deepEqual(
    pits.filter((pit) => pit.isVisibleOnMap).map((pit) => pit.id),
    ["PIT-1", "PIT-2"],
  );
});

test("combines status and species filters using AND logic", () => {
  const pits = createPits();

  const { applyFilters } = initializePitFilters(pits);

  applyFilters({
    status: STATUS.HEALTHY,
    species: "Mango",
  });

  assert.deepEqual(
    pits.filter((pit) => pit.isVisibleOnMap).map((pit) => pit.id),
    ["PIT-1"],
  );
});

test("shows all pits when filters are cleared", () => {
  const pits = createPits();

  const { applyFilters } = initializePitFilters(pits);

  applyFilters({
    status: STATUS.HEALTHY,
    species: "Mango",
  });

  applyFilters();

  assert.ok(pits.every((pit) => pit.isVisibleOnMap));
});

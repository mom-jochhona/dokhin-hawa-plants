import test from "node:test";
import assert from "node:assert/strict";

import { initializeFilterControls, initializePitFilters } from "./filters.js";
const STATUS = { HEALTHY: "healthy", WEAK: "weak", EMPTY: "empty" };

function createSelect(initialValue = "") {
  return {
    value: initialValue,
    options: [],
    listeners: new Map(),
    appendChild(option) {
      this.options.push(option);
    },
    addEventListener(type, callback) {
      this.listeners.set(type, callback);
    },
    dispatch(type) {
      this.listeners.get(type)?.();
    },
  };
}

function createControls() {
  const statusSelect = createSelect();
  const speciesSelect = createSelect();
  const results = { textContent: "" };
  const elements = {
    "#status-filter": statusSelect,
    "#species-filter": speciesSelect,
    "#filter-results": results,
  };
  const root = {
    ownerDocument: {
      createElement() {
        return { value: "", textContent: "" };
      },
    },
    querySelector(selector) {
      return elements[selector];
    },
  };
  const changes = [];

  const controls = initializeFilterControls({
    root,
    statuses: ["healthy", "needs-attention"],
    species: ["Guava", "Mango"],
    onChange: (filters) => changes.push(filters),
  });

  return { controls, statusSelect, speciesSelect, results, changes };
}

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

test("populates status and species options", () => {
  const { statusSelect, speciesSelect } = createControls();

  assert.deepEqual(
    statusSelect.options.map(({ value, textContent }) => ({
      value,
      textContent,
    })),
    [
      { value: "healthy", textContent: "Healthy" },
      { value: "needs-attention", textContent: "Needs-attention" },
    ],
  );
  assert.deepEqual(
    speciesSelect.options.map(({ value, textContent }) => ({
      value,
      textContent,
    })),
    [
      { value: "Guava", textContent: "Guava" },
      { value: "Mango", textContent: "Mango" },
    ],
  );
});

test("gets and sets selected filter values", () => {
  const { controls, statusSelect, speciesSelect } = createControls();

  controls.setValues({ status: "healthy", species: "Mango" });

  assert.equal(statusSelect.value, "healthy");
  assert.equal(speciesSelect.value, "Mango");
  assert.deepEqual(controls.getValues(), {
    status: "healthy",
    species: "Mango",
  });

  controls.setValues();
  assert.deepEqual(controls.getValues(), { status: "", species: "" });
});

test("notifies the app when either filter changes", () => {
  const { statusSelect, speciesSelect, changes } = createControls();

  statusSelect.value = "healthy";
  statusSelect.dispatch("change");
  speciesSelect.value = "Mango";
  speciesSelect.dispatch("change");

  assert.deepEqual(changes, [
    { status: "healthy", species: "" },
    { status: "healthy", species: "Mango" },
  ]);
});

test("updates the visible pit count with singular and plural labels", () => {
  const { controls, results } = createControls();

  controls.updateResultCount(1);
  assert.equal(results.textContent, "1 pit shown.");

  controls.updateResultCount(4);
  assert.equal(results.textContent, "4 pits shown.");
});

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

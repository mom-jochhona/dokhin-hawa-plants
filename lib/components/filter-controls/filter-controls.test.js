import test from "node:test";
import assert from "node:assert/strict";

import { FilterControls } from "./filter-controls.js";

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
  const changes = [];
  const controls = new FilterControls();

  Object.assign(controls, {
    id: "",
    classList: {
      values: [],
      add(value) {
        this.values.push(value);
      },
    },
    childElementCount: 0,
    ownerDocument: {
      createElement() {
        return { value: "", textContent: "" };
      },
    },
    querySelector(selector) {
      return elements[selector];
    },
  });

  controls.connectedCallback();
  controls.initialize({
    statuses: ["healthy", "needs-attention"],
    species: ["Guava", "Mango"],
    onChange: (filters) => changes.push(filters),
  });

  return { controls, statusSelect, speciesSelect, results, changes };
}

test("sets its own id and class and renders its controls", () => {
  const { controls } = createControls();

  assert.equal(controls.id, "filters");
  assert.deepEqual(controls.classList.values, ["filters"]);
  assert.match(controls.innerHTML, /id="status-filter"/);
  assert.match(controls.innerHTML, /id="species-filter"/);
});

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

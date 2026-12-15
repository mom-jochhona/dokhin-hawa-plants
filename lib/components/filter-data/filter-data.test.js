import test from "node:test";
import assert from "node:assert/strict";

import { FilterData } from "./filter-data.js";

function createSelect() {
  return {
    value: "",
    options: [],
    listeners: new Map(),
    appendChild(option) {
      this.options.push(option);
    },
    replaceChildren() {
      this.options = [];
    },
    addEventListener(type, callback) {
      const listeners = this.listeners.get(type) ?? [];
      listeners.push(callback);
      this.listeners.set(type, listeners);
    },
    removeEventListener(type, callback) {
      const listeners = this.listeners.get(type) ?? [];
      this.listeners.set(
        type,
        listeners.filter((listener) => listener !== callback),
      );
    },
    dispatch(type) {
      for (const listener of this.listeners.get(type) ?? []) {
        listener();
      }
    },
  };
}

function createFilter() {
  const select = createSelect();
  const label = { textContent: "" };
  const filter = new FilterData();

  Object.assign(filter, {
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
    getAttribute(name) {
      return name === "label" ? "Status" : null;
    },
    querySelector(selector) {
      return selector === ".filter-label" ? label : select;
    },
  });

  filter.connectedCallback();

  return { filter, label, select };
}

test("renders its label and owns its styling class", () => {
  const { filter, label } = createFilter();

  assert.deepEqual(filter.classList.values, ["filter-data"]);
  assert.equal(label.textContent, "Status");
  assert.match(filter.innerHTML, /<select\b[^>]*><\/select>/);
});

test("renders the supplied options", () => {
  const { filter, select } = createFilter();

  filter.initialize({
    options: [
      { value: "", label: "All statuses" },
      { value: "healthy", label: "Healthy" },
    ],
    onChange() {},
  });

  assert.deepEqual(
    select.options.map(({ value, textContent }) => ({ value, textContent })),
    [
      { value: "", textContent: "All statuses" },
      { value: "healthy", textContent: "Healthy" },
    ],
  );
});

test("sets the selected value", () => {
  const { filter, select } = createFilter();

  filter.initialize({ options: [], onChange() {} });
  filter.value = "healthy";

  assert.equal(select.value, "healthy");
});

test("notifies the supplied callback with the selected value", () => {
  const { filter, select } = createFilter();
  const changes = [];

  filter.initialize({
    options: [{ value: "healthy", label: "Healthy" }],
    onChange: (value) => changes.push(value),
  });

  select.value = "healthy";
  select.dispatch("change");

  assert.deepEqual(changes, ["healthy"]);
});

test("reinitialization replaces the change handler", () => {
  const { filter, select } = createFilter();
  const firstChanges = [];
  const secondChanges = [];

  filter.initialize({
    options: [{ value: "healthy", label: "Healthy" }],
    onChange: (value) => firstChanges.push(value),
  });
  filter.initialize({
    options: [{ value: "weak", label: "Weak" }],
    onChange: (value) => secondChanges.push(value),
  });

  select.value = "weak";
  select.dispatch("change");

  assert.deepEqual(firstChanges, []);
  assert.deepEqual(secondChanges, ["weak"]);
  assert.equal(select.listeners.get("change").length, 1);
});

test("replaces options without accumulating duplicates and preserves a valid selection", () => {
  const { filter, select } = createFilter();

  filter.initialize({
    options: [
      { value: "", label: "All statuses" },
      { value: "healthy", label: "Healthy" },
    ],
    onChange() {},
  });
  filter.value = "healthy";

  filter.setOptions([
    { value: "", label: "All statuses" },
    { value: "healthy", label: "Healthy" },
    { value: "weak", label: "Weak" },
  ]);

  assert.deepEqual(
    select.options.map(({ value }) => value),
    ["", "healthy", "weak"],
  );
  assert.equal(select.value, "healthy");
});

test("clears the selection when it is no longer an available option", () => {
  const { filter, select } = createFilter();

  filter.initialize({
    options: [{ value: "healthy", label: "Healthy" }],
    onChange() {},
  });
  filter.value = "healthy";

  filter.setOptions([{ value: "", label: "All statuses" }]);

  assert.equal(select.value, "");
});

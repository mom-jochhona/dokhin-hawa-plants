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
    addEventListener(type, callback) {
      this.listeners.set(type, callback);
    },
    dispatch(type) {
      this.listeners.get(type)?.();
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

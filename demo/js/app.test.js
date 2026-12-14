import assert from "node:assert/strict";
import { test } from "node:test";

import { initializeApp } from "./app.js";
import { STATUS, STATUS_STYLES } from "./data.js";
import { getFilters, initializePitFiltering } from "./utils/pit-filters.js";

class EventTargetMock {
  listeners = new Map();

  addEventListener(type, listener) {
    const listeners = this.listeners.get(type) ?? [];
    listeners.push(listener);
    this.listeners.set(type, listeners);
  }

  contains(element) {
    return element.insideRoot === true;
  }

  dispatch(type, event = {}) {
    for (const listener of this.listeners.get(type) ?? []) {
      listener({ target: this, ...event });
    }
  }
}

class ElementMock {
  attributes = new Map();
  listeners = new Map();
  hidden = false;
  textContent = "";
  children = [];

  addEventListener(type, listener) {
    const listeners = this.listeners.get(type) ?? [];
    listeners.push(listener);
    this.listeners.set(type, listeners);
  }

  dispatch(type) {
    for (const listener of this.listeners.get(type) ?? []) listener();
  }

  setAttribute(name, value) {
    this.attributes.set(name, value);
  }

  querySelector() {
    return new ElementMock();
  }
}

class FilterMock {
  initialize(configuration) {
    this.configuration = configuration;
  }

  setOptions(options) {
    this.configuration.options = options;
  }

  set value(value) {
    this.selectedValue = value;
  }

  get value() {
    return this.selectedValue;
  }

  change(value) {
    this.configuration.onChange(value);
  }
}

function createApp({
  initialFilters = { status: "", name: "", type: "", purpose: "" },
  initialPitId = null,
  pitData = [
    {
      id: "pit-1",
      status: STATUS.HEALTHY,
      name: { common: "Neem" },
      type: "Big Tree",
      purposes: ["Fruit", "Shade"],
      photos: [],
    },
    {
      id: "pit-2",
      status: STATUS.WEAK,
      name: { common: "Neem" },
      type: "Small Tree",
      purposes: ["Fruit"],
      photos: [],
    },
    {
      id: "pit-3",
      status: STATUS.HEALTHY,
      name: { common: "Mango" },
      type: "Big Tree",
      purposes: ["Ornamental"],
      photos: [],
    },
  ],
  initializePitFilteringFn = initializePitFiltering,
} = {}) {
  const filtersContainer = new ElementMock();
  const filterToggle = new ElementMock();
  const filtersPanel = new ElementMock();
  const activeFilterCount = new ElementMock();
  const clearFiltersButton = new ElementMock();
  const filterResults = new ElementMock();
  const statusFilter = new FilterMock();
  const nameFilter = new FilterMock();
  const typeFilter = new FilterMock();
  const purposeFilter = new FilterMock();
  filtersPanel.querySelectorAll = () => [
    statusFilter,
    nameFilter,
    typeFilter,
    purposeFilter,
  ];

  const pitModalElement = new ElementMock();
  const mapComponent = new ElementMock();
  const bodyChildren = [filtersContainer, mapComponent, pitModalElement];
  const elements = new Map([
    [".filters-container", filtersContainer],
    ["#filters-toggle", filterToggle],
    ["#filters-panel", filtersPanel],
    ["#active-filter-count", activeFilterCount],
    ["#clear-filters", clearFiltersButton],
    ["#filter-results", filterResults],
    ["pit-modal", pitModalElement],
    ["map-component", mapComponent],
  ]);

  const root = new EventTargetMock();
  root.body = { children: bodyChildren };
  root.querySelector = (selector) => elements.get(selector);
  mapComponent.initialize = (options) => {
    mapComponent.options = options;
    return {
      render: () =>
        (mapComponent.renderCount = (mapComponent.renderCount ?? 0) + 1),
    };
  };

  const windowRef = new EventTargetMock();
  windowRef.location = {
    href: "https://example.test/map?status=healthy&name=Neem&type=Big+Tree&pitId=pit-1&source=viewer",
  };
  windowRef.history = {
    state: null,
    pushState(state, title, url) {
      this.state = state;
      windowRef.location.href = url.href;
    },
    backCount: 0,
    back() {
      this.backCount += 1;
    },
  };

  const urlState = {
    filters: initialFilters,
    pitId: initialPitId,
    pushedPitIds: [],
    replacedPitIds: [],
    clearedPitIds: 0,
    replacedFilters: [],
    getParams() {
      return this.filters;
    },
    getParam(name) {
      return name === "pitId" ? this.pitId : null;
    },
    setParam(name, value, options = {}) {
      if (name === "pitId") {
        if (options.method === "pushState") {
          this.pitId = value;
          this.pushedPitIds.push({ id: value, state: options.state });
        } else if (value) {
          this.replacedPitIds.push(value);
        } else {
          this.clearedPitIds += 1;
          this.pitId = null;
        }
      }
    },
    replaceParams(filters) {
      this.replacedFilters.push({ ...filters });
      this.filters = { ...filters };
    },
    resetUrl(path) {
      const url = new URL(path, windowRef.location.href);
      url.search = "";
      return url;
    },
  };

  const modal = {
    opened: [],
    closed: [],
    restoreFocusCount: 0,
    open(index) {
      this.opened.push(index);
    },
    close(options) {
      this.closed.push(options);
    },
    restoreFocus() {
      this.restoreFocusCount += 1;
    },
  };

  const panelInitialization = {};
  const modalInitialization = {};

  initializeApp({
    root,
    windowRef,
    pitData,
    statusStyles: STATUS_STYLES,
    imageBaseUrl: "https://images.example.test",
    initializePitFilteringFn,
    getFiltersFn: getFilters,
    createUrlStateFn: () => urlState,
    initializeFilterPanelFn: (options) =>
      Object.assign(panelInitialization, options),
    initPitModalFn: (options) => {
      Object.assign(modalInitialization, options);
      return modal;
    },
  });

  return {
    root,
    pitData,
    statusFilter,
    nameFilter,
    typeFilter,
    purposeFilter,
    activeFilterCount,
    clearFiltersButton,
    filterResults,
    mapComponent,
    windowRef,
    urlState,
    modal,
    panelInitialization,
    modalInitialization,
    filtersContainer,
    pitModalElement,
  };
}

test("routes internal purpose links through the existing filter flow", () => {
  const app = createApp({ initialPitId: "pit-1" });
  const purposeLink = {
    insideRoot: true,
    hasAttribute: () => false,
    getAttribute(name) {
      if (name === "href") return "/?purpose=Fruit";
      if (name === "target") return null;
      return null;
    },
    closest(selector) {
      return selector === "a[data-router-link]" ? this : null;
    },
  };
  let defaultPrevented = false;

  app.root.dispatch("click", {
    target: purposeLink,
    button: 0,
    preventDefault() {
      defaultPrevented = true;
    },
  });

  assert.equal(defaultPrevented, true);
  assert.equal(
    app.windowRef.location.href,
    "https://example.test/?purpose=Fruit",
  );
  assert.deepEqual(app.windowRef.history.state, {});
  assert.deepEqual(app.urlState.replacedFilters, []);
  assert.equal(app.purposeFilter.value, "Fruit");
  assert.equal(app.filterResults.textContent, "2 of 3 pits");
  assert.deepEqual(
    app.pitData.map((pit) => pit.isVisibleOnMap),
    [true, true, false],
  );
  assert.equal(app.mapComponent.renderCount, 1);
});
test("initializes filters, counts, map, modal, and filter panel from URL state", () => {
  const app = createApp({
    initialFilters: {
      status: STATUS.HEALTHY,
      name: "Neem",
      type: "Big Tree",
    },
    initialPitId: "pit-1",
  });

  assert.equal(app.statusFilter.value, STATUS.HEALTHY);
  assert.equal(app.nameFilter.value, "Neem");
  assert.equal(app.typeFilter.value, "Big Tree");
  assert.equal(app.filterResults.textContent, "1 of 3 pits");
  assert.equal(app.activeFilterCount.textContent, 3);
  assert.equal(app.activeFilterCount.hidden, false);
  assert.equal(app.clearFiltersButton.hidden, false);
  assert.deepEqual(app.modal.opened, [0]);
  assert.deepEqual(app.mapComponent.options.pits, app.pitData);
  assert.deepEqual(app.mapComponent.options.statusStyles, STATUS_STYLES);
  assert.equal(
    app.modalInitialization.backgroundElements.includes(app.pitModalElement),
    false,
  );
  assert.equal(app.modalInitialization.backgroundElements.length, 2);
  assert.equal(app.panelInitialization.filtersContainer, app.filtersContainer);
  assert.equal(app.statusFilter.configuration.options[0].label, "All statuses");
  assert.deepEqual(
    app.nameFilter.configuration.options.map(({ value }) => value),
    ["", "Mango", "Neem"],
  );
  assert.deepEqual(
    app.typeFilter.configuration.options.map(({ value }) => value),
    ["", "Big Tree"],
  );
});

test("ignores invalid URL filters and initializes with all pits visible", () => {
  const app = createApp({
    initialFilters: {
      status: "unknown",
      name: "Unknown plant",
      type: "Unknown type",
    },
  });

  assert.equal(app.statusFilter.value, "");
  assert.equal(app.nameFilter.value, "");
  assert.equal(app.filterResults.textContent, "3 of 3 pits");
  assert.equal(app.activeFilterCount.hidden, true);
  assert.equal(app.clearFiltersButton.hidden, true);
});

test("applies filter changes, updates counts and URL state, and rerenders the map", () => {
  const app = createApp();

  app.statusFilter.change(STATUS.WEAK);

  assert.deepEqual(app.urlState.replacedFilters, [
    { status: STATUS.WEAK, name: "", type: "", purpose: "" },
  ]);
  assert.equal(app.filterResults.textContent, "1 of 3 pits");
  assert.equal(app.activeFilterCount.textContent, 1);
  assert.equal(app.activeFilterCount.hidden, false);
  assert.equal(app.mapComponent.renderCount, 1);
  assert.equal(app.pitData[0].isVisibleOnMap, false);
  assert.equal(app.pitData[1].isVisibleOnMap, true);
});

test("opens a selected pit and records modal history state", () => {
  const app = createApp();

  app.mapComponent.options.onPitSelect(1);

  assert.deepEqual(app.urlState.pushedPitIds, [
    { id: "pit-2", state: { pitModal: true } },
  ]);
  assert.deepEqual(app.modal.opened, [1]);
});

test("ignores map selections that do not resolve to a pit", () => {
  const app = createApp();

  app.mapComponent.options.onPitSelect(99);

  assert.deepEqual(app.urlState.pushedPitIds, []);
  assert.deepEqual(app.modal.opened, []);
});

test("handles popstate by restoring filters and opening the matching visible pit", () => {
  const app = createApp();

  app.urlState.filters = { status: STATUS.WEAK, name: "", type: "Small Tree" };
  app.urlState.pitId = "pit-2";
  app.windowRef.dispatch("popstate");

  assert.equal(app.statusFilter.value, STATUS.WEAK);
  assert.equal(app.typeFilter.value, "Small Tree");
  assert.equal(app.filterResults.textContent, "1 of 3 pits");
  assert.deepEqual(app.modal.opened, [1]);
  assert.equal(app.mapComponent.renderCount, 1);
});

test("closes the modal and restores focus when popstate has no pit ID", () => {
  const app = createApp();

  app.urlState.pitId = null;
  app.windowRef.dispatch("popstate");

  assert.deepEqual(app.modal.closed, [{ notify: false }]);
  assert.equal(app.modal.restoreFocusCount, 1);
});

test("does not open a pit from the URL when it is hidden by the active filters", () => {
  const app = createApp({
    initialFilters: { status: STATUS.HEALTHY, name: "Mango" },
    initialPitId: "pit-1",
  });

  assert.deepEqual(app.modal.opened, []);
});

test("updates each filter's options from the other active filter", () => {
  const app = createApp();

  app.statusFilter.change(STATUS.HEALTHY);

  assert.deepEqual(
    app.nameFilter.configuration.options.map(({ value }) => value),
    ["", "Mango", "Neem"],
  );

  app.nameFilter.change("Neem");

  assert.deepEqual(
    app.statusFilter.configuration.options.map(({ value }) => value),
    ["", STATUS.HEALTHY, STATUS.WEAK],
  );
  assert.deepEqual(
    app.nameFilter.configuration.options.map(({ value }) => value),
    ["", "Mango", "Neem"],
  );
  assert.equal(app.statusFilter.value, STATUS.HEALTHY);
  assert.equal(app.nameFilter.value, "Neem");
});

test("refreshes dependent options when filters are restored from browser history", () => {
  const app = createApp();

  app.urlState.filters = { status: STATUS.WEAK, name: "", type: "" };
  app.windowRef.dispatch("popstate");

  assert.deepEqual(
    app.nameFilter.configuration.options.map(({ value }) => value),
    ["", "Neem"],
  );
  assert.equal(app.statusFilter.value, STATUS.WEAK);
});

test("applies the type filter and writes it to URL state", () => {
  const app = createApp();
  app.typeFilter.change("Small Tree");
  assert.deepEqual(app.urlState.replacedFilters, [
    { status: "", name: "", type: "Small Tree", purpose: "" },
  ]);
  assert.equal(app.filterResults.textContent, "1 of 3 pits");
  assert.equal(app.pitData[0].isVisibleOnMap, false);
  assert.equal(app.pitData[1].isVisibleOnMap, true);
  assert.equal(app.pitData[2].isVisibleOnMap, false);
});

test("updates type options when status and name filters change", () => {
  const app = createApp();
  app.statusFilter.change(STATUS.HEALTHY);
  assert.deepEqual(
    app.typeFilter.configuration.options.map(({ value }) => value),
    ["", "Big Tree"],
  );
  app.nameFilter.change("Neem");
  assert.deepEqual(
    app.typeFilter.configuration.options.map(({ value }) => value),
    ["", "Big Tree"],
  );
});

test("restores the type filter and dependent options on popstate", () => {
  const app = createApp();
  app.urlState.filters = {
    status: STATUS.WEAK,
    name: "Neem",
    type: "Small Tree",
  };
  app.windowRef.dispatch("popstate");
  assert.equal(app.statusFilter.value, STATUS.WEAK);
  assert.equal(app.nameFilter.value, "Neem");
  assert.equal(app.typeFilter.value, "Small Tree");
  assert.equal(app.filterResults.textContent, "1 of 3 pits");
});

test("clears all active filters, updates the URL, and rerenders every pit", () => {
  const app = createApp();

  app.statusFilter.change(STATUS.HEALTHY);
  app.nameFilter.change("Neem");
  app.typeFilter.change("Big Tree");

  assert.equal(app.activeFilterCount.textContent, 3);
  assert.equal(app.clearFiltersButton.hidden, false);

  app.clearFiltersButton.dispatch("click");

  assert.equal(app.statusFilter.value, "");
  assert.equal(app.nameFilter.value, "");
  assert.equal(app.typeFilter.value, "");
  assert.equal(app.activeFilterCount.hidden, true);
  assert.equal(app.clearFiltersButton.hidden, true);
  assert.equal(app.filterResults.textContent, "3 of 3 pits");
  assert.ok(app.pitData.every((pit) => pit.isVisibleOnMap));
  assert.deepEqual(app.urlState.replacedFilters.at(-1), {
    status: "",
    name: "",
    type: "",
    purpose: "",
  });
  assert.equal(app.mapComponent.renderCount, 4);
});

test("initializes the purpose filter from URL state", () => {
  const app = createApp({
    initialFilters: { status: "", name: "", type: "", purpose: "Fruit" },
  });

  assert.equal(app.purposeFilter.value, "Fruit");
  assert.equal(app.filterResults.textContent, "2 of 3 pits");
  assert.deepEqual(
    app.purposeFilter.configuration.options.map(({ value }) => value),
    ["", "Fruit", "Ornamental", "Shade"],
  );
});

test("applies purpose changes, updates URL state, and rerenders the map", () => {
  const app = createApp();

  app.purposeFilter.change("Fruit");

  assert.deepEqual(app.urlState.replacedFilters, [
    { status: "", name: "", type: "", purpose: "Fruit" },
  ]);
  assert.equal(app.filterResults.textContent, "2 of 3 pits");
  assert.deepEqual(
    app.pitData.map((pit) => pit.isVisibleOnMap),
    [true, true, false],
  );
  assert.equal(app.mapComponent.renderCount, 1);
});

test("restores the purpose filter from browser history", () => {
  const app = createApp();

  app.urlState.filters = {
    status: "",
    name: "",
    type: "",
    purpose: "Ornamental",
  };
  app.windowRef.dispatch("popstate");

  assert.equal(app.purposeFilter.value, "Ornamental");
  assert.equal(app.filterResults.textContent, "1 of 3 pits");
});

test("clears the purpose filter with the other filters", () => {
  const app = createApp();

  app.purposeFilter.change("Fruit");
  app.clearFiltersButton.dispatch("click");

  assert.equal(app.purposeFilter.value, "");
  assert.equal(app.filterResults.textContent, "3 of 3 pits");
  assert.deepEqual(app.urlState.replacedFilters.at(-1), {
    status: "",
    name: "",
    type: "",
    purpose: "",
  });
});

test("counts and opens pits with no explicit visibility value", () => {
  const pitData = [
    {
      id: "pit-uninitialized",
      status: STATUS.HEALTHY,
      name: { common: "Neem" },
      type: "Big Tree",
      purposes: [],
      photos: [],
    },
  ];
  const app = createApp({
    pitData,
    initialPitId: "pit-uninitialized",
    initializePitFilteringFn: () => () => {},
  });

  assert.equal(app.filterResults.textContent, "1 of 1 pits");
  assert.deepEqual(app.modal.opened, [0]);
});

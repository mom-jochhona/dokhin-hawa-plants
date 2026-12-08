import { pits, STATUS, STATUS_STYLES } from "./data.js";
import { IMAGE_BASE_URL } from "./config.js";
import "../../lib/components/map/map.js";
import "../../lib/components/filter-data/filter-data.js";
import { initPitModal } from "../../lib/components/pit-modal/pit-modal.js";
import { createUrlState } from "../../lib/state/url-state.js";
import { initializePitFilters } from "../../lib/filters/pit-filters.js";
import { initializeFilterPanel } from "./filter-panel.js";

const MODAL_HISTORY_KEY = "pitModal";

export function initializeApp({
  root = globalThis.document,
  windowRef = root.defaultView ?? globalThis.window,
  pitData = pits,
  status = STATUS,
  statusStyles = STATUS_STYLES,
  imageBaseUrl = IMAGE_BASE_URL,
  initializePitFiltersFn = initializePitFilters,
  createUrlStateFn = createUrlState,
  initializeFilterPanelFn = initializeFilterPanel,
  initPitModalFn = initPitModal,
} = {}) {
  const { species, applyFilters } = initializePitFiltersFn(pitData);

  const urlState = createUrlStateFn({
    location: windowRef.location,
    history: windowRef.history,
  });

  const statuses = Object.values(status).sort();
  const filtersContainer = root.querySelector(".filters-container");
  const filterToggle = root.querySelector("#filters-toggle");
  const filterMenuIcon = filterToggle.querySelector(".filters-menu-icon");
  const filterCloseIcon = filterToggle.querySelector(".filters-close-icon");
  const filtersPanel = root.querySelector("#filters-panel");
  const activeFilterCount = root.querySelector("#active-filter-count");
  const filterResults = root.querySelector("#filter-results");
  const [statusFilter, speciesFilter] =
    filtersPanel.querySelectorAll("filter-data");

  initializeFilterPanelFn({
    document: root,
    filtersContainer,
    filterToggle,
    filterMenuIcon,
    filterCloseIcon,
    filtersPanel,
  });

  function getValidFilters(filters) {
    return {
      status: statuses.includes(filters.status) ? filters.status : "",
      species: species.includes(filters.species) ? filters.species : "",
    };
  }

  let filters = getValidFilters(urlState.getFilters());

  statusFilter.initialize({
    options: [
      { value: "", label: "All statuses" },
      ...statuses.map((value) => ({
        value,
        label: value.charAt(0).toUpperCase() + value.slice(1),
      })),
    ],
    onChange: (value) => handleFilterChange({ status: value }),
  });

  speciesFilter.initialize({
    options: [
      { value: "", label: "All species" },
      ...species.map((value) => ({ value, label: value })),
    ],
    onChange: (value) => handleFilterChange({ species: value }),
  });

  function updateVisiblePitCount() {
    const count = pitData.filter((pit) => pit.isVisibleOnMap).length;
    filterResults.textContent = `${count} ${count === 1 ? "pit" : "pits"} shown.`;
  }

  function updateActiveFilterCount() {
    const count = Object.values(filters).filter(Boolean).length;

    activeFilterCount.textContent = count;
    activeFilterCount.hidden = count === 0;
  }

  statusFilter.value = filters.status;
  speciesFilter.value = filters.species;
  applyFilters(filters);
  updateVisiblePitCount();
  updateActiveFilterCount();

  const pitModalElement = root.querySelector("pit-modal");
  const backgroundElements = [...root.body.children].filter(
    (element) => element !== pitModalElement,
  );

  const pitModal = initPitModalFn({
    root,
    backgroundElements,
    pits: pitData,
    imageBaseUrl,

    onPitNavigate: (pit) => {
      urlState.replacePitId(pit.id);
    },

    onClose: () => {
      if (windowRef.history.state?.[MODAL_HISTORY_KEY]) {
        windowRef.history.back();
        return true;
      }

      urlState.clearPitId();
      return false;
    },
  });

  function openPitFromUrl() {
    const pitId = urlState.getPitId();
    const index = pitData.findIndex(
      (pit) => pit.id === pitId && pit.isVisibleOnMap,
    );

    if (index !== -1) {
      pitModal.open(index);
    }
  }

  const mapComponent = root.querySelector("map-component");
  const { render } = mapComponent.initialize({
    pits: pitData,
    statusStyles,
    onPitSelect: (index) => {
      const pit = pitData[index];

      if (!pit) return;

      urlState.pushPitId(pit.id, {
        ...windowRef.history.state,
        [MODAL_HISTORY_KEY]: true,
      });

      pitModal.open(index);
    },
  });

  function handleFilterChange(nextFilters) {
    filters = { ...filters, ...nextFilters };

    applyFilters(filters);
    updateVisiblePitCount();
    updateActiveFilterCount();

    urlState.replaceFilters(filters);

    render();
  }

  windowRef.addEventListener("popstate", () => {
    filters = getValidFilters(urlState.getFilters());

    statusFilter.value = filters.status;
    speciesFilter.value = filters.species;
    applyFilters(filters);
    updateVisiblePitCount();
    updateActiveFilterCount();
    render();

    const pitId = urlState.getPitId();

    if (!pitId) {
      pitModal.close({ notify: false });
      pitModal.restoreFocus();
      return;
    }

    const index = pitData.findIndex(
      (pit) => pit.id === pitId && pit.isVisibleOnMap,
    );

    if (index !== -1) {
      pitModal.open(index);
    } else {
      pitModal.close({ notify: false });
      pitModal.restoreFocus();
    }
  });

  openPitFromUrl();
}

if (globalThis.document?.querySelector("map-component")) {
  initializeApp();
}

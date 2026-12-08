import { pits, STATUS, STATUS_STYLES } from "./data.js";
import { IMAGE_BASE_URL } from "./config.js";
import "../../lib/components/map/map.js";
import "../../lib/components/filter-data/filter-data.js";
import { initPitModal } from "../../lib/components/pit-modal/pit-modal.js";
import { createUrlState } from "../../lib/state/url-state.js";
import { initializePitFilters } from "../../lib/filters/pit-filters.js";

const { species, applyFilters } = initializePitFilters(pits);

const urlState = createUrlState({
  location: window.location,
  history: window.history,
});

const MODAL_HISTORY_KEY = "pitModal";
const statuses = Object.values(STATUS).sort();
const filtersContainer = document.querySelector(".filters-container");
const filterToggle = document.querySelector("#filters-toggle");
const filterMenuIcon = filterToggle.querySelector(".filters-menu-icon");
const filterCloseIcon = filterToggle.querySelector(".filters-close-icon");
const filtersPanel = document.querySelector("#filters-panel");
const activeFilterCount = document.querySelector("#active-filter-count");
const filterResults = document.querySelector("#filter-results");
const [statusFilter, speciesFilter] =
  filtersPanel.querySelectorAll("filter-data");

function setFiltersExpanded(expanded) {
  filtersContainer.classList.toggle("is-expanded", expanded);
  filterToggle.setAttribute("aria-expanded", String(expanded));
  filterToggle.setAttribute(
    "aria-label",
    expanded ? "Close filters" : "Open filters",
  );
  filterMenuIcon.hidden = expanded;
  filterCloseIcon.hidden = !expanded;
  filtersPanel.setAttribute("aria-hidden", String(!expanded));
  filtersPanel.inert = !expanded;
}

filterToggle.addEventListener("click", () => {
  const isExpanded = filterToggle.getAttribute("aria-expanded") === "true";

  setFiltersExpanded(!isExpanded);
});

document.addEventListener("pointerdown", (event) => {
  const isExpanded = filterToggle.getAttribute("aria-expanded") === "true";

  if (isExpanded && !filtersContainer.contains(event.target)) {
    setFiltersExpanded(false);
  }
});

document.addEventListener("keydown", (event) => {
  const isExpanded = filterToggle.getAttribute("aria-expanded") === "true";

  if (event.key === "Escape" && isExpanded) {
    setFiltersExpanded(false);
    filterToggle.focus();
  }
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
    ...statuses.map((status) => ({
      value: status,
      label: status.charAt(0).toUpperCase() + status.slice(1),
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
  const count = pits.filter((pit) => pit.isVisibleOnMap).length;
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

const pitModalElement = document.querySelector("pit-modal");
const backgroundElements = [...document.body.children].filter(
  (element) => element !== pitModalElement,
);

const pitModal = initPitModal({
  root: document,
  backgroundElements,
  pits,
  imageBaseUrl: IMAGE_BASE_URL,

  onPitNavigate: (pit) => {
    urlState.replacePitId(pit.id);
  },

  onClose: () => {
    if (window.history.state?.[MODAL_HISTORY_KEY]) {
      window.history.back();
      return true;
    }

    urlState.clearPitId();
    return false;
  },
});

function openPitFromUrl() {
  const pitId = urlState.getPitId();
  const index = pits.findIndex((pit) => pit.id === pitId && pit.isVisibleOnMap);

  if (index !== -1) {
    pitModal.open(index);
  }
}

const mapComponent = document.querySelector("map-component");
const { render } = mapComponent.initialize({
  pits,
  statusStyles: STATUS_STYLES,
  onPitSelect: (index) => {
    const pit = pits[index];

    if (!pit) return;

    urlState.pushPitId(pit.id, {
      ...window.history.state,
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

window.addEventListener("popstate", () => {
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

  const index = pits.findIndex((pit) => pit.id === pitId && pit.isVisibleOnMap);

  if (index !== -1) {
    pitModal.open(index);
  } else {
    pitModal.close({ notify: false });
    pitModal.restoreFocus();
  }
});

openPitFromUrl();

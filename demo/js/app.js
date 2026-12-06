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
const filtersContainer = document.querySelector(".filters");
const filterResults = document.querySelector("#filter-results");
const [statusFilter, speciesFilter] =
  filtersContainer.querySelectorAll("filter-data");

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
  onChange: (value) => updatePitFilters({ status: value }),
});

speciesFilter.initialize({
  options: [
    { value: "", label: "All species" },
    ...species.map((value) => ({ value, label: value })),
  ],
  onChange: (value) => updatePitFilters({ species: value }),
});

function updateVisiblePitCount() {
  const count = pits.filter((pit) => pit.isVisibleOnMap).length;
  filterResults.textContent = `${count} ${count === 1 ? "pit" : "pits"} shown.`;
}

statusFilter.value = filters.status;
speciesFilter.value = filters.species;
applyFilters(filters);
updateVisiblePitCount();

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

function updatePitFilters(nextFilters) {
  filters = { ...filters, ...nextFilters };

  applyFilters(filters);
  updateVisiblePitCount();

  urlState.replaceFilters(filters);

  render();
}

window.addEventListener("popstate", () => {
  filters = getValidFilters(urlState.getFilters());

  statusFilter.value = filters.status;
  speciesFilter.value = filters.species;
  applyFilters(filters);
  updateVisiblePitCount();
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

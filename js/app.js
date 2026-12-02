import { pits } from "./data.js";
import { IMAGE_BASE_URL } from "./config.js";
import { initMap } from "../lib/map/map.js";
import { initPitModal } from "../lib/modal/modal.js";
import { createUrlState } from "../lib/state/url-state.js";
import { initializePitFilters } from "../lib/filters/pit-filters.js";

const { species, applyFilters } = initializePitFilters(pits);

const statusFilter = document.getElementById("status-filter");
const speciesFilter = document.getElementById("species-filter");
const filterResults = document.getElementById("filter-results");

const urlState = createUrlState({
  location: window.location,
  history: window.history,
});

const MODAL_HISTORY_KEY = "pitModal";

const pitModal = initPitModal({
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

function populateFilter(select, values, formatLabel = (value) => value) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = formatLabel(value);
    select.appendChild(option);
  });
}

const statuses = [...new Set(pits.map((pit) => pit.status))].sort();

populateFilter(
  statusFilter,
  statuses,
  (status) => status.charAt(0).toUpperCase() + status.slice(1),
);

populateFilter(speciesFilter, species);

const filters = getValidFilters(urlState.getFilters());

statusFilter.value = filters.status;
speciesFilter.value = filters.species;

applyFilters(filters);
updateFilterResults();

const { render } = initMap({
  pits,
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

function updateFilterResults() {
  const count = pits.filter((pit) => pit.isVisibleOnMap).length;
  filterResults.textContent = `${count} ${count === 1 ? "pit" : "pits"} shown.`;
}

function updatePitFilters() {
  const filters = {
    status: statusFilter.value,
    species: speciesFilter.value,
  };

  applyFilters(filters);
  updateFilterResults();

  urlState.replaceFilters(filters);

  render();
}

function getValidFilters(filters) {
  return {
    status: statuses.includes(filters.status) ? filters.status : "",
    species: species.includes(filters.species) ? filters.species : "",
  };
}

statusFilter.addEventListener("change", updatePitFilters);
speciesFilter.addEventListener("change", updatePitFilters);

window.addEventListener("popstate", () => {
  const filters = getValidFilters(urlState.getFilters());

  statusFilter.value = filters.status;
  speciesFilter.value = filters.species;

  applyFilters(filters);
  updateFilterResults();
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

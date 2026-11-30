import { pits } from "./pits.js";
import { initMap } from "./map.js";
import { initPitModal } from "./modal.js";
import { createPitUrlState } from "./modal/url-state.js";
import { initializePitFilters } from "./pit-filters.js";

const { species, applyFilters } = initializePitFilters(pits);

const statusFilter = document.getElementById("status-filter");
const speciesFilter = document.getElementById("species-filter");

const urlState = createPitUrlState({
  location: window.location,
  history: window.history,
});

const MODAL_HISTORY_KEY = "pitModal";

const pitModal = initPitModal({
  pits,

  onPitNavigate: (pit) => {
    urlState.replacePitId(pit.id);
  },

  onClose: () => {
    if (window.history.state?.[MODAL_HISTORY_KEY]) {
      window.history.back();
    } else {
      urlState.clearPitId();
    }
  },
});

function openPitFromUrl() {
  const pitId = urlState.getPitId();
  const index = pits.findIndex((pit) => pit.id === pitId);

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

const { render } = initMap({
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

function updatePitFilters() {
  applyFilters({
    status: statusFilter.value,
    species: speciesFilter.value,
  });

  render();
}

statusFilter.addEventListener("change", updatePitFilters);
speciesFilter.addEventListener("change", updatePitFilters);

window.addEventListener("popstate", () => {
  const pitId = urlState.getPitId();

  if (!pitId) {
    pitModal.close({ notify: false });
    return;
  }

  const index = pits.findIndex((pit) => pit.id === pitId);

  if (index !== -1) {
    pitModal.open(index);
  } else {
    pitModal.close({ notify: false });
  }
});

openPitFromUrl();

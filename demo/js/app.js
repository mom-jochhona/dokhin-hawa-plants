import { pits, STATUS, STATUS_STYLES } from "./data.js";
import { IMAGE_BASE_URL } from "./config.js";
import { initMap } from "../../lib/components/map/map.js";
import { initPitModal } from "../../lib/components/modal/modal.js";
import { createUrlState } from "../../lib/state/url-state.js";
import {
  initializePitFilters,
  initializeFilterControls,
} from "../../lib/components/filters/filters.js";

const { species, applyFilters } = initializePitFilters(pits);

const urlState = createUrlState({
  location: window.location,
  history: window.history,
});

const MODAL_HISTORY_KEY = "pitModal";
const statuses = Object.values(STATUS).sort();

const filterControls = initializeFilterControls({
  root: document.querySelector("#filters"),
  statuses,
  species,
  onChange: updatePitFilters,
});

function getValidFilters(filters) {
  return {
    status: statuses.includes(filters.status) ? filters.status : "",
    species: species.includes(filters.species) ? filters.species : "",
  };
}

function updateVisiblePitCount() {
  const count = pits.filter((pit) => pit.isVisibleOnMap).length;
  filterControls.updateResultCount(count);
}

const filters = getValidFilters(urlState.getFilters());

filterControls.setValues(filters);
applyFilters(filters);
updateVisiblePitCount();

const pitModal = initPitModal({
  root: document,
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

const artworkResponse = await fetch("./components/map/plantation-map.svg");

if (!artworkResponse.ok) {
  throw new Error("Unable to load the plantation map artwork.");
}

const artworkDocument = new DOMParser().parseFromString(
  await artworkResponse.text(),
  "image/svg+xml",
);
const artwork = artworkDocument.documentElement;

if (artworkDocument.querySelector("parsererror")) {
  throw new Error("The plantation map artwork is not valid SVG.");
}

const { render } = initMap({
  root: document,
  artwork,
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

function updatePitFilters(filters = filterControls.getValues()) {
  applyFilters(filters);
  updateVisiblePitCount();

  urlState.replaceFilters(filters);

  render();
}

window.addEventListener("popstate", () => {
  const filters = getValidFilters(urlState.getFilters());

  filterControls.setValues(filters);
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

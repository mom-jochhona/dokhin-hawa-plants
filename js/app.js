import { pits } from "./pits.js";
import { initMap } from "./map.js";
import { initPitModal } from "./modal.js";
import { createPitUrlState } from "./modal/url-state.js";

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

initMap({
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

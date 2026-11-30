import { createPitNavigation } from "./modal/navigation.js";
import { createPhotoViewer } from "./modal/photo-viewer.js";
import { getPitLocation } from "./utils.js";

function setVisible(element, visible) {
  element.hidden = !visible;
}

export function initPitModal({ pits, onPitNavigate, onClose }) {
  const modal = document.getElementById("pit-modal");

  const elements = {
    title: document.getElementById("pit-title"),
    closeButton: document.getElementById("close-modal"),
    previousPitButton: document.getElementById("previous-pit-button"),
    nextPitButton: document.getElementById("next-pit-button"),
    photoFrame: document.getElementById("pit-photo-frame"),
    image: document.getElementById("pit-photo"),
    loader: document.getElementById("photo-loader"),
    photoControls: document.getElementById("photo-controls"),
    previousPhotoButton: document.getElementById("previous-photo"),
    nextPhotoButton: document.getElementById("next-photo"),
    photoCount: document.getElementById("photo-count"),
    photoDate: document.getElementById("photo-date"),
    noPhotoMessage: document.getElementById("no-photo-message"),
    // position: document.getElementById('pit-position'),
    remarkPanel: document.getElementById("pit-remark-panel"),
    remarkTitle: document.getElementById("pit-remark-title"),
    remarkText: document.getElementById("pit-remark-text"),
  };

  let isOpen = false;
  let previouslyFocusedElement = null;
  const backgroundElements = [
    ...document.querySelectorAll(
      ".site-header, #toolbar, #pit-directory, .north-indicator, #map-wrap, .site-footer",
    ),
  ];

  const focusableSelector = [
    "a[href]",
    "area[href]",
    "button:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    '[tabindex]:not([tabindex="-1"])',
    "summary",
  ].join(",");

  const photoViewer = createPhotoViewer({
    elements,
    getCurrentPit: () => navigation.getCurrentPit(),
    navigatePit: (direction) => navigatePit(direction),
  });

  function updatePitDetails(pit) {
    elements.title.textContent = `${pit.name?.common ?? "Empty"} | ${getPitLocation(pit)}`;
    // elements.position.textContent = `${getPitLocation(pit)} · Pit ${index + 1} of ${pits.length}`;

    // Show the action panel only when an action is supplied in pits.js.
    if (pit.remark) {
      //ToDo: use pit.remark.titleColor
      elements.remarkTitle.textContent = pit.remark.title;
      elements.remarkText.textContent = pit.remark.text;
      elements.remarkPanel.open = true;
      setVisible(elements.remarkPanel, true);
    } else {
      elements.remarkTitle.textContent = "";
      elements.remarkText.textContent = "";
      elements.remarkPanel.open = false;
      setVisible(elements.remarkPanel, false);
    }

    elements.previousPitButton.disabled = !navigation.canGoPrevious();
    elements.nextPitButton.disabled = !navigation.canGoNext();

    photoViewer.showPhoto((pit.photos || []).length - 1);
  }

  const navigation = createPitNavigation({
    pits,
    onChange: updatePitDetails,
  });

  function navigatePit(direction) {
    const changed = direction < 0 ? navigation.previous() : navigation.next();

    if (changed) {
      onPitNavigate?.(navigation.getCurrentPit(), navigation.getIndex());
    }
  }

  function previousPit() {
    navigatePit(-1);
  }

  function nextPit() {
    navigatePit(1);
  }

  function open(index) {
    if (!navigation.setIndex(index)) return;

    previouslyFocusedElement = document.activeElement;
    backgroundElements.forEach((element) => {
      element.inert = true;
    });
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    isOpen = true;
    elements.closeButton.focus();
  }

  let pendingFocusReturn = null;

  function restoreFocus() {
    if (!pendingFocusReturn || isOpen) return;

    const { element, pitIndex } = pendingFocusReturn;
    pendingFocusReturn = null;

    if (
      element &&
      element !== document.body &&
      element.isConnected &&
      !element.closest("[inert]")
    ) {
      element.focus();
      return;
    }

    document.querySelector(`.pit-marker[data-index="${pitIndex}"]`)?.focus();
  }

  function close({ notify = true } = {}) {
    if (!isOpen) return;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    isOpen = false;
    backgroundElements.forEach((element) => {
      element.inert = false;
    });

    pendingFocusReturn = {
      element: previouslyFocusedElement,
      pitIndex: navigation.getIndex(),
    };
    previouslyFocusedElement = null;

    // The app returns true when it starts history.back(). In that case,
    // wait for popstate to rerender the map before restoring marker focus.
    const waitingForHistory = notify && onClose?.() === true;

    if (!waitingForHistory) {
      window.requestAnimationFrame(restoreFocus);
    }
  }

  function initialize() {
    photoViewer.initialize();

    elements.closeButton.addEventListener("click", close);
    elements.previousPitButton.addEventListener("click", previousPit);
    elements.nextPitButton.addEventListener("click", nextPit);

    modal.addEventListener("click", (event) => {
      if (event.target === modal) close();
    });

    document.addEventListener("keydown", (event) => {
      if (!isOpen) return;

      if (event.key === "Tab") {
        const focusable = [...modal.querySelectorAll(focusableSelector)].filter(
          (element) => !element.hidden && element.getClientRects().length > 0,
        );
        if (!focusable.length) {
          event.preventDefault();
          elements.closeButton.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (
          event.shiftKey &&
          (document.activeElement === first ||
            !modal.contains(document.activeElement))
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          (document.activeElement === last ||
            !modal.contains(document.activeElement))
        ) {
          event.preventDefault();
          first.focus();
        }
      } else if (event.key === "Escape") {
        close();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        event.shiftKey ? photoViewer.navigate(-1) : previousPit();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        event.shiftKey ? photoViewer.navigate(1) : nextPit();
      }
    });
  }

  initialize();

  return { open, close, restoreFocus };
}

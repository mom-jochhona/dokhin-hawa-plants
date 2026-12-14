const template = `
  <button
    id="zoom-in"
    class="zoom-control-button bg-white"
    type="button"
    aria-label="Zoom in"
  >
    +
  </button>
  <button
    id="zoom-out"
    class="zoom-control-button bg-white"
    type="button"
    aria-label="Zoom out"
  >
    −
  </button>
  <button
    id="reset"
    class="zoom-control-button bg-white"
    type="button"
    aria-label="Reset zoom"
  >
    0
  </button>
`;

export class ZoomControl extends (globalThis.HTMLElement ?? class {}) {
  connectedCallback() {
    this.id = "zoom-control";
    this.classList.add("zoom-control", "flex", "flex-col", "gap-2");
    this.setAttribute("role", "group");
    this.setAttribute("aria-label", "Map zoom controls");

    if (this.childElementCount) return;

    this.innerHTML = template;
  }

  initialize({ onZoomIn, onZoomOut, onReset }) {
    this.querySelector("#zoom-in").addEventListener("click", onZoomIn);
    this.querySelector("#zoom-out").addEventListener("click", onZoomOut);
    this.querySelector("#reset").addEventListener("click", onReset);
  }
}

if (globalThis.customElements && !customElements.get("zoom-control")) {
  customElements.define("zoom-control", ZoomControl);
}

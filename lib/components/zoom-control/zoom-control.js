export class ZoomControl extends (globalThis.HTMLElement ?? class {}) {
  connectedCallback() {
    this.id = "zoom-control";
    this.classList.add("zoom-control");
    this.setAttribute("role", "group");
    this.setAttribute("aria-label", "Map zoom controls");

    if (this.childElementCount) return;

    const template = this.ownerDocument.querySelector("#zoom-control-template");

    if (!template) {
      throw new Error("Zoom control template was not found.");
    }

    this.append(template.content.cloneNode(true));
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

export function initializeZoomControl({ root, onZoomIn, onZoomOut, onReset }) {
  root.querySelector("#zoom-in").addEventListener("click", onZoomIn);
  root.querySelector("#zoom-out").addEventListener("click", onZoomOut);
  root.querySelector("#reset").addEventListener("click", onReset);
}

// TODO: Remove the dependency on STATUS_STYLES in this file. It should be passed in as a parameter instead of being imported directly.
import { STATUS_STYLES } from "../../js/plant-status.js";

const svgNS = "http://www.w3.org/2000/svg";

export function renderPitsInSVG(mapSettings, pits, pitsLayer) {
  pitsLayer.replaceChildren();

  pits.forEach((pit, index) => {
    if (pit.isVisibleOnMap === false) return;

    const circle = document.createElementNS(svgNS, "circle");
    const markerStyle = {
      ...STATUS_STYLES[pit.status],
      ...pit.overrides,
    };
    circle.setAttribute("class", "pit-marker");
    circle.setAttribute("data-index", index);
    circle.setAttribute("cx", pit.coordinates.x);
    circle.setAttribute("cy", pit.coordinates.y);
    circle.setAttribute("r", mapSettings.pitRadius);
    circle.setAttribute("fill", markerStyle.fill);
    circle.setAttribute("stroke", markerStyle.stroke);
    circle.setAttribute("tabindex", "0");
    circle.setAttribute("role", "button");
    const plantName = pit.name?.common;
    const status = String(pit.status ?? "unknown").replaceAll("-", " ");
    circle.setAttribute(
      "aria-label",
      `Open pit ${pit.id}${plantName ? `, ${plantName}` : ", empty pit"}, status ${status}`,
    );
    pitsLayer.appendChild(circle);

    const pitId = document.createElementNS(svgNS, "text");
    pitId.setAttribute("class", "pit-id");
    pitId.setAttribute("x", pit.coordinates.x);
    pitId.setAttribute("y", pit.coordinates.y - mapSettings.pitRadius - 16);
    pitId.setAttribute("text-anchor", "middle");
    pitId.textContent = pit.id;
    pitsLayer.appendChild(pitId);

    if (pit.name) {
      const pitName = document.createElementNS(svgNS, "text");
      pitName.setAttribute("class", "pit-name");
      pitName.setAttribute("x", pit.coordinates.x);
      pitName.setAttribute("y", pit.coordinates.y - mapSettings.pitRadius - 4);
      pitName.setAttribute("text-anchor", "middle");
      pitName.textContent = pit.name.common;
      pitsLayer.appendChild(pitName);
    }
  });
}

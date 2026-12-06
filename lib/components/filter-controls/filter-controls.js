const template = `
  <label class="filter-control" for="status-filter">
    Status
    <select id="status-filter">
      <option value="">All statuses</option>
    </select>
  </label>

  <label class="filter-control" for="species-filter">
    Species
    <select id="species-filter">
      <option value="">All species</option>
    </select>
  </label>
  <p
    id="filter-results"
    class="sr-only"
    role="status"
    aria-live="polite"
    aria-atomic="true"
  ></p>
`;

export class FilterControls extends (globalThis.HTMLElement ?? class {}) {
  connectedCallback() {
    this.id = "filters";
    this.classList.add("filters");

    if (this.childElementCount) return;

    this.innerHTML = template;
  }

  initialize({ statuses, species, onChange }) {
    const statusSelect = this.querySelector("#status-filter");
    const speciesSelect = this.querySelector("#species-filter");
    const ownerDocument = this.ownerDocument;

    function populateOptions(select, values, formatLabel = (value) => value) {
      values.forEach((value) => {
        const option = ownerDocument.createElement("option");
        option.value = value;
        option.textContent = formatLabel(value);
        select.appendChild(option);
      });
    }

    populateOptions(
      statusSelect,
      statuses,
      (status) => status.charAt(0).toUpperCase() + status.slice(1),
    );
    populateOptions(speciesSelect, species);

    statusSelect.addEventListener("change", () => onChange(this.getValues()));
    speciesSelect.addEventListener("change", () => onChange(this.getValues()));
  }

  getValues() {
    return {
      status: this.querySelector("#status-filter").value,
      species: this.querySelector("#species-filter").value,
    };
  }

  setValues({ status = "", species = "" } = {}) {
    this.querySelector("#status-filter").value = status;
    this.querySelector("#species-filter").value = species;
  }

  updateResultCount(count) {
    const results = this.querySelector("#filter-results");
    results.textContent = `${count} ${count === 1 ? "pit" : "pits"} shown.`;
  }
}

if (globalThis.customElements && !customElements.get("filter-controls")) {
  customElements.define("filter-controls", FilterControls);
}

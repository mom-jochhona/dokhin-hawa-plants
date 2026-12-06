const template = `
  <label class="filter-control">
    <span class="filter-label"></span>
    <select></select>
  </label>
`;

export class FilterData extends (globalThis.HTMLElement ?? class {}) {
  connectedCallback() {
    this.classList.add("filter-data");

    if (!this.childElementCount) {
      this.innerHTML = template;
    }

    this.querySelector(".filter-label").textContent =
      this.getAttribute("label") ?? "";
  }

  initialize({ options, onChange }) {
    const select = this.querySelector("select");
    this.onChange = onChange;

    options.forEach(({ value, label }) => {
      const option = this.ownerDocument.createElement("option");
      option.value = value;
      option.textContent = label;
      select.appendChild(option);
    });

    select.addEventListener("change", () => {
      this.onChange?.(select.value);
    });
  }

  set value(value) {
    this.querySelector("select").value = value;
  }
}

if (globalThis.customElements && !customElements.get("filter-data")) {
  customElements.define("filter-data", FilterData);
}

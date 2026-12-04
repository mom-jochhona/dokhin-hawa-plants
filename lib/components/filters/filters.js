export function initializePitFilters(pits) {
  pits.forEach((pit) => {
    pit.isVisibleOnMap = true;
  });

  const species = [
    ...new Set(pits.map((pit) => pit.name?.common).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));

  function applyFilters({ status = "", species = "" } = {}) {
    pits.forEach((pit) => {
      const matchesStatus = !status || pit.status === status;
      const matchesSpecies = !species || pit.name?.common === species;

      pit.isVisibleOnMap = matchesStatus && matchesSpecies;
    });
  }

  return { species, applyFilters };
}

export function initializeFilterControls({
  root,
  statuses,
  species,
  onChange,
}) {
  const statusSelect = root.querySelector("#status-filter");
  const speciesSelect = root.querySelector("#species-filter");
  const results = root.querySelector("#filter-results");

  function populateOptions(select, values, formatLabel = (value) => value) {
    values.forEach((value) => {
      const option = root.ownerDocument.createElement("option");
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

  function getValues() {
    return {
      status: statusSelect.value,
      species: speciesSelect.value,
    };
  }

  function setValues({ status = "", species = "" } = {}) {
    statusSelect.value = status;
    speciesSelect.value = species;
  }

  function updateResultCount(count) {
    results.textContent = `${count} ${count === 1 ? "pit" : "pits"} shown.`;
  }

  function handleChange() {
    onChange(getValues());
  }

  statusSelect.addEventListener("change", handleChange);
  speciesSelect.addEventListener("change", handleChange);

  return {
    getValues,
    setValues,
    updateResultCount,
  };
}

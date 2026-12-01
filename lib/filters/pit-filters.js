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

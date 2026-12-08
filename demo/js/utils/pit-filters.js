export function initializePitFiltering(pits) {
  pits.forEach((pit) => {
    pit.isVisibleOnMap = true;
  });

  function applyFilters({ status = "", name = "" } = {}) {
    pits.forEach((pit) => {
      const matchesStatus = !status || pit.status === status;
      const matchesName = !name || pit.name?.common === name;

      pit.isVisibleOnMap = matchesStatus && matchesName;
    });
  }

  return applyFilters;
}

export function getFilters(pits, { status = "", name = "" } = {}) {
  const matchingPitsForStatuses = pits.filter(
    (pit) => !name || pit.name?.common === name,
  );
  const matchingPitsForNames = pits.filter(
    (pit) => !status || pit.status === status,
  );

  const statuses = [
    ...new Set(
      matchingPitsForStatuses.map((pit) => pit.status).filter(Boolean),
    ),
  ].sort((a, b) => a.localeCompare(b));

  const names = [
    ...new Set(
      matchingPitsForNames.map((pit) => pit.name?.common).filter(Boolean),
    ),
  ].sort((a, b) => a.localeCompare(b));

  return { statuses, names };
}

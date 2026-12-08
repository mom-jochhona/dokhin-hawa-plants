export function initializePitFiltering(pits) {
  pits.forEach((pit) => {
    pit.isVisibleOnMap = true;
  });

  function applyFilters({ status = "", name = "", type = "" } = {}) {
    pits.forEach((pit) => {
      const matchesStatus = !status || pit.status === status;
      const matchesName = !name || pit.name?.common === name;
      const matchesType = !type || pit.type === type;

      pit.isVisibleOnMap = matchesStatus && matchesName && matchesType;
    });
  }

  return applyFilters;
}

export function getFilters(pits, { status = "", name = "", type = "" } = {}) {
  const matchingPitsForStatuses = pits.filter(
    (pit) =>
      (!name || pit.name?.common === name) && (!type || pit.type === type),
  );
  const matchingPitsForNames = pits.filter(
    (pit) => (!status || pit.status === status) && (!type || pit.type === type),
  );
  const matchingPitsForTypes = pits.filter(
    (pit) =>
      (!status || pit.status === status) &&
      (!name || pit.name?.common === name),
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

  const types = [
    ...new Set(matchingPitsForTypes.map((pit) => pit.type).filter(Boolean)),
  ].sort((a, b) => a.localeCompare(b));

  return { statuses, names, types };
}

export function initializePitFiltering(pits) {
  pits.forEach((pit) => {
    pit.isVisibleOnMap = true;
  });

  function applyFilters({
    status = "",
    name = "",
    type = "",
    purpose = "",
  } = {}) {
    pits.forEach((pit) => {
      const matchesStatus = !status || pit.status === status;
      const matchesName = !name || pit.name?.common === name;
      const matchesType = !type || pit.type === type;
      const matchesPurpose = !purpose || pit.purposes?.includes(purpose);

      pit.isVisibleOnMap =
        matchesStatus && matchesName && matchesType && matchesPurpose;
    });
  }

  return applyFilters;
}

export function getFilters(
  pits,
  { status = "", name = "", type = "", purpose = "" } = {},
) {
  const matchingPits = {
    statuses: pits.filter(
      (pit) =>
        (!name || pit.name?.common === name) &&
        (!type || pit.type === type) &&
        (!purpose || pit.purposes?.includes(purpose)),
    ),
    names: pits.filter(
      (pit) =>
        (!status || pit.status === status) &&
        (!type || pit.type === type) &&
        (!purpose || pit.purposes?.includes(purpose)),
    ),
    types: pits.filter(
      (pit) =>
        (!status || pit.status === status) &&
        (!name || pit.name?.common === name) &&
        (!purpose || pit.purposes?.includes(purpose)),
    ),
    purposes: pits.filter(
      (pit) =>
        (!status || pit.status === status) &&
        (!name || pit.name?.common === name) &&
        (!type || pit.type === type),
    ),
  };

  const getUniqueSortedValues = (values) =>
    [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));

  return {
    statuses: getUniqueSortedValues(
      matchingPits.statuses.map((pit) => pit.status),
    ),
    names: getUniqueSortedValues(
      matchingPits.names.map((pit) => pit.name?.common),
    ),
    types: getUniqueSortedValues(matchingPits.types.map((pit) => pit.type)),
    purposes: getUniqueSortedValues(
      matchingPits.purposes.flatMap((pit) => pit.purposes ?? []),
    ),
  };
}

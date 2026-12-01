export function createUrlState({ location, history }) {
  function updateUrl(pitId, method, state = history.state) {
    const url = new URL(location.href);

    if (pitId) {
      url.searchParams.set("pitId", pitId);
    } else {
      url.searchParams.delete("pitId");
    }

    history[method](state, "", url);
  }

  function getPitId() {
    return new URL(location.href).searchParams.get("pitId");
  }

  function pushPitId(pitId, state = history.state) {
    updateUrl(pitId, "pushState", state);
  }

  function replacePitId(pitId, state = history.state) {
    updateUrl(pitId, "replaceState", state);
  }

  function clearPitId(state = history.state) {
    updateUrl(null, "replaceState", state);
  }

  function getFilters() {
    const params = new URL(location.href).searchParams;

    return {
      status: params.get("status") ?? "",
      species: params.get("species") ?? "",
    };
  }

  function replaceFilters({ status = "", species = "" } = {}) {
    const url = new URL(location.href);

    if (status) {
      url.searchParams.set("status", status);
    } else {
      url.searchParams.delete("status");
    }

    if (species) {
      url.searchParams.set("species", species);
    } else {
      url.searchParams.delete("species");
    }

    history.replaceState(history.state, "", url);
  }

  return {
    getPitId,
    pushPitId,
    replacePitId,
    clearPitId,
    getFilters,
    replaceFilters,
  };
}

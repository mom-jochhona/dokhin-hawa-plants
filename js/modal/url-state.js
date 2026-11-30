export function createPitUrlState({ location, history }) {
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

  return {
    getPitId,
    pushPitId,
    replacePitId,
    clearPitId,
  };
}

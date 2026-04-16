export function patchLegacyMapLoading() {
  window.startLoadingMaps = function startLoadingMapsModern() {
    return;
  };
}

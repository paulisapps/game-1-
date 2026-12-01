import { normalizePanoramaView } from './panorama.js';
import { normalizeSceneZoom } from './scene-placement.js';

export const DEFAULT_GARDEN_LOCATION = 'lawn';

export const GARDEN_LOCATIONS = Object.freeze([
  Object.freeze({ id: 'lawn', panorama: 'garden360', title: 'gardenLocationLawn' }),
  Object.freeze({ id: 'fountain', panorama: 'gardenFountainView', title: 'gardenLocationFountain' }),
  Object.freeze({ id: 'terrace', panorama: 'gardenTerraceView', title: 'gardenLocationTerrace' }),
]);

export function getGardenLocation(id) {
  return GARDEN_LOCATIONS.find((location) => location.id === id) || GARDEN_LOCATIONS[0];
}

export function normalizeGardenLocation(id) {
  return getGardenLocation(id).id;
}

export function normalizeGardenViews(value, legacyView) {
  const stored = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  return Object.fromEntries(GARDEN_LOCATIONS.map(({ id }) => {
    const savedView = stored[id] ?? (id === DEFAULT_GARDEN_LOCATION ? legacyView : undefined);
    return [id, normalizePanoramaView(savedView)];
  }));
}

export function normalizeGardenLocationZooms(value, legacyZoom) {
  const stored = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  return Object.fromEntries(GARDEN_LOCATIONS.map(({ id }) => {
    const savedZoom = stored[id] ?? (id === DEFAULT_GARDEN_LOCATION ? legacyZoom : undefined);
    return [id, normalizeSceneZoom(savedZoom)];
  }));
}

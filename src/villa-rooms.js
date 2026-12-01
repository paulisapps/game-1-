import { VILLA_PAN_LIMIT, normalizeScenePan, normalizeSceneZoom, scenePanLimit } from './scene-placement.js';
import { normalizePanoramaView } from './panorama.js';

export const VILLA_ROOMS = Object.freeze([
  { id: 'living', title: 'villaRoomLiving', art: 'villaScene', panorama: 'villaLiving360' },
  { id: 'hall', title: 'villaRoomHall', art: 'villaHall', panorama: 'villaHall360' },
  { id: 'kitchen', title: 'villaRoomKitchen', art: 'villaKitchen', panorama: 'villaKitchen360' },
  { id: 'bedroom', title: 'villaRoomBedroom', art: 'villaBedroom', panorama: 'villaBedroom360' },
]);

const VALID_ROOM_IDS = new Set(VILLA_ROOMS.map(({ id }) => id));

export function normalizeVillaRoom(value) {
  return VALID_ROOM_IDS.has(value) ? value : 'living';
}
export function normalizeVillaRoomViews(value = {}) {
  return Object.fromEntries(VILLA_ROOMS.map(({ id }) => [id, normalizePanoramaView(value?.[id])]));
}
export function normalizeVillaRoomZoom(value = {}, legacyLivingZoom = 1) {
  return Object.fromEntries(VILLA_ROOMS.map(({ id }) => [
    id,
    normalizeSceneZoom(value?.[id] ?? (id === 'living' ? legacyLivingZoom : 1)),
  ]));
}
export function normalizeVillaRoomPan(value = {}, legacyLivingPan = {}, zoomByRoom = {}) {
  return Object.fromEntries(VILLA_ROOMS.map(({ id }) => [
    id,
    normalizeScenePan(value?.[id] ?? (id === 'living' ? legacyLivingPan : {}), scenePanLimit(zoomByRoom?.[id], VILLA_PAN_LIMIT)),
  ]));
}

export function roomForDecoration(value) {
  return normalizeVillaRoom(value);
}

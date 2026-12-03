import { normalizeSceneZoom } from './scene-placement.js';
import { normalizePanoramaView } from './panorama.js';
import { VILLA_ROOMS, normalizeVillaRoom } from './villa-rooms.js';

const location = (id, panorama, title) => Object.freeze({ id, panorama, title });

export const VILLA_ROOM_LOCATIONS = Object.freeze({
  living: Object.freeze([
    location('center', 'villaLiving360', 'villaLocationCenter'),
    location('window', 'villaLivingSide', 'villaLocationLivingSide'),
  ]),
  hall: Object.freeze([
    location('center', 'villaHall360', 'villaLocationCenter'),
  ]),
  kitchen: Object.freeze([
    location('center', 'villaKitchen360', 'villaLocationCenter'),
  ]),
  bedroom: Object.freeze([
    location('center', 'villaBedroom360', 'villaLocationCenter'),
  ]),
});

function asRecord(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

export function getVillaRoomLocations(roomId) {
  return VILLA_ROOM_LOCATIONS[normalizeVillaRoom(roomId)] || VILLA_ROOM_LOCATIONS.living;
}

export function getVillaRoomLocation(roomId, locationId) {
  const locations = getVillaRoomLocations(roomId);
  return locations.find((entry) => entry.id === locationId) || locations[0];
}

export function normalizeVillaRoomLocation(roomId, locationId) {
  return getVillaRoomLocation(roomId, locationId).id;
}

export function normalizeVillaRoomLocations(value = {}) {
  const stored = asRecord(value);
  return Object.fromEntries(VILLA_ROOMS.map(({ id }) => [
    id,
    normalizeVillaRoomLocation(id, stored[id]),
  ]));
}

export function normalizeVillaRoomLocationViews(value = {}, legacyViews = {}) {
  const stored = asRecord(value);
  const legacy = asRecord(legacyViews);
  return Object.fromEntries(VILLA_ROOMS.map(({ id: roomId }) => {
    const roomViews = asRecord(stored[roomId]);
    return [roomId, Object.fromEntries(getVillaRoomLocations(roomId).map((entry) => {
      const savedView = roomViews[entry.id] ?? (entry.id === 'center' ? legacy[roomId] : undefined);
      return [entry.id, normalizePanoramaView(savedView)];
    }))];
  }));
}

export function normalizeVillaRoomLocationZooms(value = {}, legacyZooms = {}) {
  const stored = asRecord(value);
  const legacy = asRecord(legacyZooms);
  return Object.fromEntries(VILLA_ROOMS.map(({ id: roomId }) => {
    const roomZooms = asRecord(stored[roomId]);
    return [roomId, Object.fromEntries(getVillaRoomLocations(roomId).map((entry) => {
      const savedZoom = roomZooms[entry.id] ?? (entry.id === 'center' ? legacy[roomId] : undefined);
      return [entry.id, normalizeSceneZoom(savedZoom)];
    }))];
  }));
}

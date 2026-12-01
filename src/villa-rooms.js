import { VILLA_PAN_LIMIT, normalizeScenePan } from './scene-placement.js';

export const VILLA_ROOMS = Object.freeze([
  { id: 'living', title: 'villaRoomLiving', art: 'villaScene' },
  { id: 'hall', title: 'villaRoomHall', art: 'villaHall' },
  { id: 'kitchen', title: 'villaRoomKitchen', art: 'villaKitchen' },
  { id: 'bedroom', title: 'villaRoomBedroom', art: 'villaBedroom' },
]);

const VALID_ROOM_IDS = new Set(VILLA_ROOMS.map(({ id }) => id));

export function normalizeVillaRoom(value) {
  return VALID_ROOM_IDS.has(value) ? value : 'living';
}

export function normalizeVillaRoomPan(value = {}, legacyLivingPan = {}) {
  return Object.fromEntries(VILLA_ROOMS.map(({ id }) => [
    id,
    normalizeScenePan(value?.[id] ?? (id === 'living' ? legacyLivingPan : {}), VILLA_PAN_LIMIT),
  ]));
}

export function roomForDecoration(value) {
  return normalizeVillaRoom(value);
}

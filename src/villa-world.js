export const VILLA_WALK_SPAWN = Object.freeze({ x: -6.2, z: 0, yaw: -Math.PI / 2, pitch: 0 });
export const VILLA_WALK_SPAWNS = Object.freeze({
  living: VILLA_WALK_SPAWN,
  hall: Object.freeze({ x: 0, z: 0.65, yaw: Math.PI, pitch: 0 }),
  kitchen: Object.freeze({ x: 6.2, z: 2.15, yaw: Math.PI / 2, pitch: 0 }),
  bedroom: Object.freeze({ x: 1.48, z: -3.0, yaw: Math.PI, pitch: 0 }),
});
export const VILLA_PLAYER_RADIUS = 0.28;
export const VILLA_WALK_SPEED = 2.8;

export const VILLA_WORLD_ROOMS = Object.freeze([
  Object.freeze({ id: 'living', xMin: -10, xMax: -2, zMin: -4, zMax: 4, outside: Object.freeze(['west', 'north', 'south']) }),
  Object.freeze({ id: 'hall', xMin: -2, xMax: 2, zMin: -2, zMax: 2, outside: Object.freeze(['south']) }),
  Object.freeze({ id: 'kitchen', xMin: 2, xMax: 10, zMin: -4, zMax: 4, outside: Object.freeze(['east', 'north', 'south']) }),
  Object.freeze({ id: 'bedroom', xMin: -2, xMax: 2, zMin: -9, zMax: -2, outside: Object.freeze(['west', 'east', 'north']) }),
]);

export const VILLA_DOORS = Object.freeze([
  Object.freeze({ from: 'living', to: 'hall', axis: 'x', boundary: -2, center: 0, halfWidth: 1.02 }),
  Object.freeze({ from: 'hall', to: 'kitchen', axis: 'x', boundary: 2, center: 0, halfWidth: 1.02 }),
  Object.freeze({ from: 'hall', to: 'bedroom', axis: 'z', boundary: -2, center: 0, halfWidth: 1.02 }),
]);

const FIXED_WALK_OBSTACLES = Object.freeze([
  Object.freeze({ room: 'hall', xMin: -0.82, xMax: 0.82, zMin: 1.12, zMax: 1.76 }),
  Object.freeze({ room: 'kitchen', xMin: 2.84, xMax: 3.94, zMin: -3.2, zMax: 3.2 }),
  Object.freeze({ room: 'kitchen', xMin: 4.42, xMax: 6.18, zMin: -1.28, zMax: 1.28 }),
  Object.freeze({ room: 'kitchen', xMin: 6.68, xMax: 8.92, zMin: -1.72, zMax: 1.72 }),
  Object.freeze({ room: 'kitchen', xMin: 7.38, xMax: 9.32, zMin: 1.38, zMax: 2.82 }),
  Object.freeze({ room: 'bedroom', xMin: -1.38, xMax: 1.38, zMin: -8.16, zMax: -4.34 }),
  Object.freeze({ room: 'bedroom', xMin: -1.42, xMax: -0.48, zMin: -3.58, zMax: -2.62 }),
]);

export function villaWalkObstacles(save = {}) {
  const obstacles = [...FIXED_WALK_OBSTACLES];
  if (save.renovations?.sofa) {
    obstacles.push(
      { room: 'living', xMin: -7.68, xMax: -4.72, zMin: 0.38, zMax: 2.12 },
      { room: 'living', xMin: -6.92, xMax: -5.48, zMin: -1.02, zMax: -0.18 },
    );
  }
  if (save.renovations?.fireplace) {
    obstacles.push({ room: 'living', xMin: -9.94, xMax: -8.78, zMin: -1.02, zMax: 1.1 });
  }
  return obstacles;
}

const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));
const validNumber = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;

function paddedRoomBounds(room, radius = VILLA_PLAYER_RADIUS) {
  return {
    xMin: room.xMin + (room.outside.includes('west') ? radius : 0),
    xMax: room.xMax - (room.outside.includes('east') ? radius : 0),
    zMin: room.zMin + (room.outside.includes('north') ? radius : 0),
    zMax: room.zMax - (room.outside.includes('south') ? radius : 0),
  };
}

export function villaRoomAtPosition(x, z, radius = VILLA_PLAYER_RADIUS) {
  const px = Number(x);
  const pz = Number(z);
  if (!Number.isFinite(px) || !Number.isFinite(pz)) return null;
  const room = VILLA_WORLD_ROOMS.find((candidate) => {
    const bounds = paddedRoomBounds(candidate, radius);
    return px >= bounds.xMin && px <= bounds.xMax && pz >= bounds.zMin && pz <= bounds.zMax;
  });
  return room?.id || null;
}

function positionBlocked(position, roomId, radius, obstacles) {
  return obstacles.some((obstacle) => {
    if (obstacle.room !== roomId) return false;
    const nearestX = clamp(position.x, obstacle.xMin, obstacle.xMax);
    const nearestZ = clamp(position.z, obstacle.zMin, obstacle.zMax);
    return Math.hypot(position.x - nearestX, position.z - nearestZ) < radius - 1e-8;
  });
}

export function normalizeVillaWalk(value = {}, legacyRoom = 'living', save = {}) {
  const spawn = VILLA_WALK_SPAWNS[legacyRoom] || VILLA_WALK_SPAWN;
  const x = validNumber(value?.x, spawn.x);
  const z = validNumber(value?.z, spawn.z);
  const room = villaRoomAtPosition(x, z);
  const obstacles = villaWalkObstacles(save);
  const safePosition = room && !positionBlocked({ x, z }, room, VILLA_PLAYER_RADIUS, obstacles)
    ? { x, z }
    : { x: spawn.x, z: spawn.z };
  const rawYaw = validNumber(value?.yaw, spawn.yaw);
  const yaw = ((rawYaw + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return {
    ...safePosition,
    yaw,
    pitch: clamp(validNumber(value?.pitch, spawn.pitch), -0.82, 0.82),
  };
}

function doorConnects(firstRoom, secondRoom) {
  return VILLA_DOORS.find((door) => (
    (door.from === firstRoom && door.to === secondRoom)
    || (door.from === secondRoom && door.to === firstRoom)
  ));
}

function crossingCoordinate(from, to, door) {
  const axis = door.axis;
  const otherAxis = axis === 'x' ? 'z' : 'x';
  const delta = to[axis] - from[axis];
  if (Math.abs(delta) < 1e-8) return Number.NaN;
  const progress = (door.boundary - from[axis]) / delta;
  if (progress < -1e-7 || progress > 1 + 1e-7) return Number.NaN;
  return from[otherAxis] + (to[otherAxis] - from[otherAxis]) * progress;
}

export function canVillaWalk(fromValue, toValue, radius = VILLA_PLAYER_RADIUS, obstacles = []) {
  const from = { x: Number(fromValue?.x), z: Number(fromValue?.z) };
  const to = { x: Number(toValue?.x), z: Number(toValue?.z) };
  if (![from.x, from.z, to.x, to.z].every(Number.isFinite)) return false;
  const fromRoom = villaRoomAtPosition(from.x, from.z, radius);
  const toRoom = villaRoomAtPosition(to.x, to.z, radius);
  if (!fromRoom || !toRoom || positionBlocked(to, toRoom, radius, obstacles)) return false;
  if (fromRoom === toRoom) return true;
  const door = doorConnects(fromRoom, toRoom);
  if (!door) return false;
  const across = crossingCoordinate(from, to, door);
  return Number.isFinite(across) && Math.abs(across - door.center) <= door.halfWidth - radius;
}

export function moveVillaPosition(position, deltaX, deltaZ, radius = VILLA_PLAYER_RADIUS, obstacles = []) {
  const start = { x: Number(position?.x), z: Number(position?.z) };
  if (![start.x, start.z, Number(deltaX), Number(deltaZ)].every(Number.isFinite)) return start;
  const length = Math.hypot(deltaX, deltaZ);
  const steps = Math.max(1, Math.ceil(length / 0.08));
  const stepX = deltaX / steps;
  const stepZ = deltaZ / steps;
  let result = start;
  for (let index = 0; index < steps; index += 1) {
    const next = { x: result.x + stepX, z: result.z + stepZ };
    if (canVillaWalk(result, next, radius, obstacles)) result = next;
    else {
      const slideX = { x: result.x + stepX, z: result.z };
      const slideZ = { x: result.x, z: result.z + stepZ };
      if (canVillaWalk(result, slideX, radius, obstacles)) result = slideX;
      if (canVillaWalk(result, slideZ, radius, obstacles)) result = slideZ;
    }
  }
  return result;
}

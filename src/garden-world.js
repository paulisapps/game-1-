export const GARDEN_WALK_SPAWN = Object.freeze({ x: 0, z: 10, yaw: 0, pitch: 0 });
export const GARDEN_WALK_SPAWNS = Object.freeze({
  lawn: GARDEN_WALK_SPAWN,
  fountain: Object.freeze({ x: 8.5, z: -1.5, yaw: Math.PI / 2, pitch: 0 }),
  terrace: Object.freeze({ x: 0, z: -8.5, yaw: 0, pitch: 0 }),
});
export const GARDEN_PLAYER_RADIUS = 0.32;
export const GARDEN_WALK_SPEED = 3.35;
export const GARDEN_BOUNDS = Object.freeze({ xMin: -16.82, xMax: 16.82, zMin: -12.92, zMax: 16.62 });
export const GARDEN_DECORATION_BOUNDS = Object.freeze({ xMin: -15.5, xMax: 15.5, zMin: -12.5, zMax: 13 });

const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));
const validNumber = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;

export function gardenPointFromStored(x, y) {
  const xRatio = (clamp(Number(x) || 50, 4, 96) - 4) / 92;
  const zRatio = (clamp(Number(y) || 50, 4, 96) - 4) / 92;
  return {
    x: GARDEN_DECORATION_BOUNDS.xMin + xRatio * (GARDEN_DECORATION_BOUNDS.xMax - GARDEN_DECORATION_BOUNDS.xMin),
    z: GARDEN_DECORATION_BOUNDS.zMin + zRatio * (GARDEN_DECORATION_BOUNDS.zMax - GARDEN_DECORATION_BOUNDS.zMin),
  };
}

export function gardenPointToStored(x, z) {
  return {
    x: clamp(4 + ((x - GARDEN_DECORATION_BOUNDS.xMin) / (GARDEN_DECORATION_BOUNDS.xMax - GARDEN_DECORATION_BOUNDS.xMin)) * 92, 4, 96),
    y: clamp(4 + ((z - GARDEN_DECORATION_BOUNDS.zMin) / (GARDEN_DECORATION_BOUNDS.zMax - GARDEN_DECORATION_BOUNDS.zMin)) * 92, 4, 96),
  };
}

function savedRenovationPosition(save, instance, fallback) {
  const stored = save.decorations?.garden?.find((item) => item.instance === instance);
  return stored ? gardenPointFromStored(stored.x, stored.y) : fallback;
}

export function gardenWalkObstacles(save = {}) {
  const obstacles = [
    { x: -14.2, z: -8.5, radius: 1.25, type: 'tree' },
    { x: -14.3, z: 8.8, radius: 1.2, type: 'tree' },
    { x: 14.2, z: 8.6, radius: 1.2, type: 'tree' },
    { x: 13.5, z: -2.5, radius: 1.1, type: 'tree' },
    { x: -11.6, z: -1.5, radius: 0.72, type: 'bush' },
    { x: 11.3, z: 4.5, radius: 0.65, type: 'bush' },
    { x: -12.1, z: 12.2, radius: 0.6, type: 'bush' },
    { x: 8.3, z: -5.7, radius: 0.55, type: 'bush' },
    { ...savedRenovationPosition(save, 'renovation-fountain', { x: 4.2, z: -1.5 }), radius: 1.32, type: 'fountain' },
    { ...savedRenovationPosition(save, 'renovation-bench', { x: -5.3, z: -0.5 }), radius: 0.95, type: 'bench' },
    { ...savedRenovationPosition(save, 'renovation-shed', { x: 10.7, z: -8.4 }), radius: 1.55, type: 'shed' },
  ];
  if (save.renovations?.tree) {
    obstacles.push({ ...savedRenovationPosition(save, 'renovation-tree', { x: -9.7, z: 3.5 }), radius: 1.15, type: 'tree' });
  }
  for (const item of save.decorations?.garden || []) {
    if (!item.instance?.startsWith('placed-')) continue;
    const point = gardenPointFromStored(item.x, item.y);
    const radius = item.key?.includes('fountain') ? 1.25
      : item.key?.includes('bench') ? 0.85
        : item.key?.includes('oak') || item.key?.includes('cherry') ? 1.05
          : item.key?.includes('bush') ? 0.62 : 0.5;
    obstacles.push({ ...point, radius, type: item.key || 'decoration' });
  }
  return obstacles;
}

export function gardenPositionBlocked(position, radius = GARDEN_PLAYER_RADIUS, obstacles = []) {
  return obstacles.some((obstacle) => Math.hypot(position.x - obstacle.x, position.z - obstacle.z) < radius + obstacle.radius - 1e-8);
}

export function normalizeGardenWalk(value = {}, legacyLocation = 'lawn', save = {}) {
  const spawn = GARDEN_WALK_SPAWNS[legacyLocation] || GARDEN_WALK_SPAWN;
  const x = validNumber(value?.x, spawn.x);
  const z = validNumber(value?.z, spawn.z);
  const insideBounds = x >= GARDEN_BOUNDS.xMin + GARDEN_PLAYER_RADIUS
    && x <= GARDEN_BOUNDS.xMax - GARDEN_PLAYER_RADIUS
    && z >= GARDEN_BOUNDS.zMin + GARDEN_PLAYER_RADIUS
    && z <= GARDEN_BOUNDS.zMax - GARDEN_PLAYER_RADIUS;
  const obstacles = gardenWalkObstacles(save);
  const safePosition = insideBounds && !gardenPositionBlocked({ x, z }, GARDEN_PLAYER_RADIUS, obstacles)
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

export function canGardenWalk(fromValue, toValue, radius = GARDEN_PLAYER_RADIUS, obstacles = []) {
  const from = { x: Number(fromValue?.x), z: Number(fromValue?.z) };
  const to = { x: Number(toValue?.x), z: Number(toValue?.z) };
  if (![from.x, from.z, to.x, to.z].every(Number.isFinite)) return false;
  if (to.x < GARDEN_BOUNDS.xMin + radius || to.x > GARDEN_BOUNDS.xMax - radius
    || to.z < GARDEN_BOUNDS.zMin + radius || to.z > GARDEN_BOUNDS.zMax - radius) return false;
  return !gardenPositionBlocked(to, radius, obstacles);
}

export function moveGardenPosition(position, deltaX, deltaZ, radius = GARDEN_PLAYER_RADIUS, obstacles = []) {
  const start = { x: Number(position?.x), z: Number(position?.z) };
  if (![start.x, start.z, Number(deltaX), Number(deltaZ)].every(Number.isFinite)) return start;
  const length = Math.hypot(deltaX, deltaZ);
  const steps = Math.max(1, Math.ceil(length / 0.08));
  const stepX = deltaX / steps;
  const stepZ = deltaZ / steps;
  let result = start;
  for (let index = 0; index < steps; index += 1) {
    const next = { x: result.x + stepX, z: result.z + stepZ };
    if (canGardenWalk(result, next, radius, obstacles)) result = next;
    else {
      const slideX = { x: result.x + stepX, z: result.z };
      const slideZ = { x: result.x, z: result.z + stepZ };
      if (canGardenWalk(result, slideX, radius, obstacles)) result = slideX;
      if (canGardenWalk(result, slideZ, radius, obstacles)) result = slideZ;
    }
  }
  return result;
}

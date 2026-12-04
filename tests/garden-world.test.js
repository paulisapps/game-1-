import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GARDEN_BOUNDS,
  GARDEN_PLAYER_RADIUS,
  GARDEN_WALK_SPAWNS,
  canGardenWalk,
  gardenPointFromStored,
  gardenPointToStored,
  gardenWalkObstacles,
  moveGardenPosition,
  normalizeGardenWalk,
} from '../src/garden-world.js';

test('all legacy garden starting areas migrate to safe positions in one continuous world', () => {
  const obstacles = gardenWalkObstacles({});
  for (const [location, expected] of Object.entries(GARDEN_WALK_SPAWNS)) {
    const position = normalizeGardenWalk(undefined, location, {});
    assert.deepEqual(position, expected);
    assert.equal(canGardenWalk(position, position, GARDEN_PLAYER_RADIUS, obstacles), true);
  }
});

test('player can freely walk across the lawn and collide with the fountain', () => {
  const obstacles = gardenWalkObstacles({});
  assert.equal(canGardenWalk({ x: 0, z: 10 }, { x: 0, z: 9.7 }, GARDEN_PLAYER_RADIUS, obstacles), true);
  assert.equal(canGardenWalk({ x: 4.2, z: -1.5 }, { x: 4.25, z: -1.5 }, GARDEN_PLAYER_RADIUS, obstacles), false);
  const moved = moveGardenPosition({ x: 1.5, z: -1.5 }, 3, 0, GARDEN_PLAYER_RADIUS, obstacles);
  assert.ok(moved.x < 2.6);
  assert.ok(moved.x > 2.2);
  assert.ok(Math.abs(moved.z + 1.5) < 1e-9);
});

test('movement slides along obstacles and is blocked at all garden boundaries', () => {
  const obstacles = gardenWalkObstacles({});
  const slid = moveGardenPosition({ x: 1.8, z: -3.5 }, 3.2, 2, GARDEN_PLAYER_RADIUS, obstacles);
  const fountain = obstacles.find((item) => item.type === 'fountain');
  assert.ok(Math.hypot(slid.x - fountain.x, slid.z - fountain.z) >= GARDEN_PLAYER_RADIUS + fountain.radius - 1e-8);
  assert.ok(slid.z > -3.5);

  const minimumX = GARDEN_BOUNDS.xMin + GARDEN_PLAYER_RADIUS;
  const maximumX = GARDEN_BOUNDS.xMax - GARDEN_PLAYER_RADIUS;
  const minimumZ = GARDEN_BOUNDS.zMin + GARDEN_PLAYER_RADIUS;
  const maximumZ = GARDEN_BOUNDS.zMax - GARDEN_PLAYER_RADIUS;
  assert.equal(canGardenWalk({ x: minimumX + 0.1, z: 0 }, { x: minimumX - 0.01, z: 0 }), false);
  assert.equal(canGardenWalk({ x: maximumX - 0.1, z: 0 }, { x: maximumX + 0.01, z: 0 }), false);
  assert.equal(canGardenWalk({ x: 0, z: minimumZ + 0.1 }, { x: 0, z: minimumZ - 0.01 }), false);
  assert.equal(canGardenWalk({ x: 0, z: maximumZ - 0.1 }, { x: 0, z: maximumZ + 0.01 }), false);
});

test('renovations and placed decorations update collision locations', () => {
  const base = gardenWalkObstacles({});
  const movedRenovation = gardenWalkObstacles({
    renovations: { fountain: { variant: 'blue' } },
    decorations: { garden: [{ instance: 'renovation-fountain', key: 'garden-fountain', x: 85, y: 50 }] },
  });
  assert.ok(movedRenovation.some((item) => item.x > 10 && item.type === 'fountain'));
  assert.ok(base.some((item) => item.x === 4.2 && item.type === 'fountain'));

  const placedPoint = { x: -7.5, z: 6.25 };
  const stored = gardenPointToStored(placedPoint.x, placedPoint.z);
  const restored = gardenPointFromStored(stored.x, stored.y);
  assert.ok(Math.abs(restored.x - placedPoint.x) < 1e-10);
  assert.ok(Math.abs(restored.z - placedPoint.z) < 1e-10);
  const withDecoration = gardenWalkObstacles({ decorations: { garden: [{ instance: 'placed-bench-one', key: 'bench', ...stored }] } });
  const obstacle = withDecoration.find((item) => item.type === 'bench' && Math.abs(item.x - placedPoint.x) < 1e-8);
  assert.ok(obstacle);
  assert.equal(canGardenWalk(placedPoint, { x: placedPoint.x + 0.1, z: placedPoint.z }, GARDEN_PLAYER_RADIUS, withDecoration), false);
});

test('invalid or blocked saved positions migrate safely and camera values are normalized', () => {
  const migrated = normalizeGardenWalk({ x: 4.2, z: -1.5, yaw: Math.PI * 5, pitch: 4 }, 'lawn', {});
  assert.deepEqual({ x: migrated.x, z: migrated.z }, { x: GARDEN_WALK_SPAWNS.lawn.x, z: GARDEN_WALK_SPAWNS.lawn.z });
  assert.equal(migrated.yaw, -Math.PI);
  assert.equal(migrated.pitch, 0.82);

  const outside = normalizeGardenWalk({ x: 900, z: -900, yaw: 0.7, pitch: -4 }, 'terrace', {});
  assert.deepEqual({ x: outside.x, z: outside.z }, { x: GARDEN_WALK_SPAWNS.terrace.x, z: GARDEN_WALK_SPAWNS.terrace.z });
  assert.ok(Math.abs(outside.yaw - 0.7) < 1e-12);
  assert.equal(outside.pitch, -0.82);
  assert.deepEqual(normalizeGardenWalk({ x: Number.NaN, z: Number.POSITIVE_INFINITY }, 'unknown'), GARDEN_WALK_SPAWNS.lawn);
});

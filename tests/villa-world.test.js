import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VILLA_PLAYER_RADIUS,
  VILLA_WALK_SPAWN,
  VILLA_WALK_SPAWNS,
  canVillaWalk,
  moveVillaPosition,
  normalizeVillaWalk,
  villaRoomAtPosition,
  villaWalkObstacles,
} from '../src/villa-world.js';

test('all four interior spaces are walkable and connected through their doors', () => {
  assert.equal(villaRoomAtPosition(VILLA_WALK_SPAWNS.living.x, VILLA_WALK_SPAWNS.living.z), 'living');
  assert.equal(canVillaWalk({ x: -2.2, z: 0 }, { x: -1.8, z: 0 }), true);
  assert.equal(villaRoomAtPosition(-1.8, 0), 'hall');
  assert.equal(canVillaWalk({ x: 1.8, z: 0 }, { x: 2.2, z: 0 }), true);
  assert.equal(villaRoomAtPosition(2.2, 0), 'kitchen');
  assert.equal(canVillaWalk({ x: 0, z: -1.8 }, { x: 0, z: -2.2 }), true);
  assert.equal(villaRoomAtPosition(0, -2.2), 'bedroom');
});

test('doorways constrain crossing to the clear opening and disallow direct room jumps', () => {
  const tooFarFromDoor = 1.02 - VILLA_PLAYER_RADIUS + 0.03;
  assert.equal(canVillaWalk({ x: -2.2, z: tooFarFromDoor }, { x: -1.8, z: tooFarFromDoor }), false);
  assert.equal(canVillaWalk({ x: -2.2, z: 0 }, { x: 2.2, z: 0 }), false);
  assert.equal(canVillaWalk({ x: 0, z: -1.8 }, { x: 0, z: -2.2 }), true);
});

test('exterior walls block walking and movement slides along the interior boundary', () => {
  assert.equal(canVillaWalk({ x: -9.6, z: 0 }, { x: -10, z: 0 }), false);
  const moved = moveVillaPosition({ x: -9.5, z: 0 }, -2, 1);
  assert.ok(moved.x >= -10 + VILLA_PLAYER_RADIUS - 1e-9);
  assert.ok(moved.x < -9.45);
  assert.ok(moved.z > 0.6);
  assert.equal(villaRoomAtPosition(moved.x, moved.z), 'living');
});

test('bedroom spawn avoids the bed and furniture blocks movement instead of letting the player pass through', () => {
  const spawn = normalizeVillaWalk(undefined, 'bedroom');
  assert.deepEqual({ x: spawn.x, z: spawn.z, pitch: spawn.pitch }, {
    x: VILLA_WALK_SPAWNS.bedroom.x,
    z: VILLA_WALK_SPAWNS.bedroom.z,
    pitch: VILLA_WALK_SPAWNS.bedroom.pitch,
  });
  assert.equal(spawn.yaw, -Math.PI);

  const obstacles = villaWalkObstacles({});
  assert.equal(canVillaWalk({ x: 0, z: -4.0 }, { x: 0, z: -4.1 }, VILLA_PLAYER_RADIUS, obstacles), false);
  const moved = moveVillaPosition({ x: 0, z: -3.8 }, 0, -2, VILLA_PLAYER_RADIUS, obstacles);
  assert.ok(moved.z > -4.1 && moved.z < -3.9);
  assert.ok(villaWalkObstacles({ renovations: { sofa: { variant: 'blue' } } }).length > obstacles.length);
});

test('old saved positions inside the bed migrate to a safe point in that room', () => {
  const migrated = normalizeVillaWalk({ x: 0, z: -6.2, yaw: 0.5, pitch: 0.1 }, 'bedroom');
  assert.equal(migrated.x, VILLA_WALK_SPAWNS.bedroom.x);
  assert.equal(migrated.z, VILLA_WALK_SPAWNS.bedroom.z);
  assert.ok(Math.abs(migrated.yaw - 0.5) < 1e-12);
  assert.equal(migrated.pitch, 0.1);
});

test('missing or invalid saved positions migrate from the legacy room spawn', () => {
  assert.deepEqual(normalizeVillaWalk(undefined, 'kitchen'), VILLA_WALK_SPAWNS.kitchen);
  const migrated = normalizeVillaWalk({ x: 500, z: 500, yaw: 0.7, pitch: -0.2 }, 'bedroom');
  assert.deepEqual({ x: migrated.x, z: migrated.z, pitch: migrated.pitch }, {
    x: VILLA_WALK_SPAWNS.bedroom.x,
    z: VILLA_WALK_SPAWNS.bedroom.z,
    pitch: -0.2,
  });
  assert.ok(Math.abs(migrated.yaw - 0.7) < 1e-12);
  assert.deepEqual(normalizeVillaWalk({ x: Number.NaN, z: Number.POSITIVE_INFINITY }, 'unknown'), VILLA_WALK_SPAWN);
});

test('camera yaw wraps to a stable range and pitch clamps to a comfortable range', () => {
  const normalized = normalizeVillaWalk({ x: -6.2, z: 0, yaw: Math.PI * 5, pitch: 4 });
  assert.equal(normalized.yaw, -Math.PI);
  assert.equal(normalized.pitch, 0.82);
  const negative = normalizeVillaWalk({ x: -6.2, z: 0, yaw: -Math.PI * 5, pitch: -4 });
  assert.equal(negative.x, VILLA_WALK_SPAWN.x);
  assert.equal(negative.z, VILLA_WALK_SPAWN.z);
  assert.equal(negative.yaw, -Math.PI);
  assert.equal(negative.pitch, -0.82);
});

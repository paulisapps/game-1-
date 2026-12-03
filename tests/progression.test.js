import test from 'node:test';
import assert from 'node:assert/strict';
import {
  RENOVATIONS,
  applyRenovation,
  findTask,
  initialVariant,
  isRenovated,
  renovationVariant,
  tasksForArea,
} from '../src/progression.js';
import {
  GARDEN_PAN_LIMIT,
  SCENE_PAN_LIMIT,
  SCENE_ZOOM_MAX,
  VILLA_PAN_LIMIT,
  clampScenePosition,
  normalizeScenePan,
  normalizeSceneZoom,
  panScene,
  pinchSceneView,
  pointOnScene,
  scenePanLimit,
} from '../src/scene-placement.js';
import { PANORAMA_PITCH_LIMIT, normalizePanoramaView, panoramaFallbackYawPosition, panoramaFov, panoramaPositionFromScreen, panoramaViewAfterDrag, projectPanoramaPosition } from '../src/panorama.js';
import { VILLA_ROOMS, normalizeVillaRoom, normalizeVillaRoomPan, normalizeVillaRoomViews, normalizeVillaRoomZoom, roomForDecoration } from '../src/villa-rooms.js';
import { VILLA_ROOM_LOCATIONS, getVillaRoomLocation, normalizeVillaRoomLocation, normalizeVillaRoomLocations, normalizeVillaRoomLocationViews, normalizeVillaRoomLocationZooms } from '../src/villa-locations.js';
import { GARDEN_LOCATIONS, normalizeGardenLocation, normalizeGardenLocationZooms, normalizeGardenViews } from '../src/garden-locations.js';

function makeSave(stars = 10) {
  return { stars, renovations: {} };
}

test('renovations are grouped by garden and villa area', () => {
  assert.deepEqual(tasksForArea('garden').map(({ id }) => id), ['path', 'flowers', 'tree', 'bench', 'fountain', 'shed']);
  assert.deepEqual(tasksForArea('villa').map(({ id }) => id), ['wallpaper', 'sofa', 'fireplace']);
  assert.deepEqual(tasksForArea('unknown'), []);
});

test('findTask returns a renovation or null for an unknown id', () => {
  assert.equal(findTask('tree')?.cost, 3);
  assert.equal(findTask('missing'), null);
});

test('initialVariant selects the first available option', () => {
  assert.equal(initialVariant(findTask('path')), 'moss');
  assert.equal(initialVariant({ variants: [] }), '');
});

test('renovationVariant returns the saved choice or the supplied fallback', () => {
  assert.equal(renovationVariant({ renovations: { path: { variant: 'amber' } } }, 'path', 'moss'), 'amber');
  assert.equal(renovationVariant({ renovations: {} }, 'path', 'moss'), 'moss');
  assert.equal(renovationVariant({ renovations: {} }, 'path'), '');
});

test('applyRenovation deducts the configured cost and saves a valid variant', () => {
  const save = makeSave(5);
  assert.equal(applyRenovation(save, 'flowers', 'wild'), true);
  assert.equal(save.stars, 3);
  assert.deepEqual(save.renovations.flowers, { variant: 'wild' });
  assert.equal(isRenovated(save, 'flowers'), true);
});

test('applyRenovation falls back to the first variant when the choice is invalid', () => {
  const save = makeSave(1);
  assert.equal(applyRenovation(save, 'path', 'invalid-choice'), true);
  assert.deepEqual(save.renovations.path, { variant: 'moss' });
});

test('applyRenovation rejects unknown ids, insufficient stars and completed tasks without mutation', () => {
  const save = makeSave(1);
  assert.equal(applyRenovation(save, 'missing', 'anything'), false);
  assert.equal(applyRenovation(save, 'flowers', 'wild'), false);
  assert.equal(save.stars, 1);
  assert.deepEqual(save.renovations, {});

  assert.equal(applyRenovation(save, 'path', 'moss'), true);
  assert.equal(applyRenovation(save, 'path', 'amber'), false);
  assert.equal(save.stars, 0);
  assert.deepEqual(save.renovations.path, { variant: 'moss' });
});

test('the renovation catalogue exposes positive whole-star costs', () => {
  assert.ok(RENOVATIONS.length > 0);
  for (const task of RENOVATIONS) assert.ok(Number.isInteger(task.cost) && task.cost > 0);
});

test('scene item positions are finite and stay inside the visible world', () => {
  assert.equal(clampScenePosition(-20), 4);
  assert.equal(clampScenePosition(140), 96);
  assert.equal(clampScenePosition(Number.NaN), 50);
  assert.deepEqual(pointOnScene(250, 150, { left: 100, top: 50, width: 200, height: 200 }), { x: 75, y: 50 });
});

test('scene panning is normalized and clamped to a reachable range', () => {
  assert.deepEqual(panScene({ x: 0, y: 0 }, 100, -50, 1000, 500), { x: 0.1, y: -0.1 });
  assert.deepEqual(panScene({ x: 0.14, y: -0.14 }, 500, -500, 1000, 1000), { x: SCENE_PAN_LIMIT, y: -SCENE_PAN_LIMIT });
  assert.deepEqual(normalizeScenePan({ x: 4, y: -4 }), { x: SCENE_PAN_LIMIT, y: -SCENE_PAN_LIMIT });
});

test('garden navigation has an expanded pan range for touch exploration', () => {
  assert.deepEqual(panScene({ x: 0, y: 0 }, 1000, -1000, 1000, 1000, GARDEN_PAN_LIMIT), { x: GARDEN_PAN_LIMIT, y: -GARDEN_PAN_LIMIT });
  assert.deepEqual(normalizeScenePan({ x: 0.8, y: -0.8 }, GARDEN_PAN_LIMIT), { x: GARDEN_PAN_LIMIT, y: -GARDEN_PAN_LIMIT });
});

test('villa navigation keeps its own expanded pan range', () => {
  assert.deepEqual(panScene({ x: 0, y: 0 }, 1000, -1000, 1000, 1000), { x: SCENE_PAN_LIMIT, y: -SCENE_PAN_LIMIT });
  assert.deepEqual(panScene({ x: 0, y: 0 }, 1000, -1000, 1000, 1000, VILLA_PAN_LIMIT), { x: VILLA_PAN_LIMIT, y: -VILLA_PAN_LIMIT });
  assert.deepEqual(normalizeScenePan({ x: 0.8, y: -0.8 }, VILLA_PAN_LIMIT), { x: VILLA_PAN_LIMIT, y: -VILLA_PAN_LIMIT });
});

test('pinch zoom stays within limits and keeps the touched point under the fingers', () => {
  assert.equal(normalizeSceneZoom(-2), 1);
  assert.equal(normalizeSceneZoom(Number.POSITIVE_INFINITY), 1);
  assert.equal(normalizeSceneZoom(9), SCENE_ZOOM_MAX);
  assert.equal(scenePanLimit(2, GARDEN_PAN_LIMIT), GARDEN_PAN_LIMIT + 0.7);

  const view = pinchSceneView({ x: 0, y: 0 }, 1, 2, { x: 900, y: 400 }, { x: 900, y: 400 }, 1200, 800, GARDEN_PAN_LIMIT);
  assert.equal(view.zoom, 2);
  assert.equal(view.pan.x, -0.25);
  assert.equal(view.pan.y, 0);
  const moved = pinchSceneView({ x: 0, y: 0 }, 1, 2, { x: 900, y: 400 }, { x: 1000, y: 400 }, 1200, 800, GARDEN_PAN_LIMIT);
  assert.ok(Math.abs(moved.pan.x - (-1 / 6)) < 1e-12);
});

test('villa room navigation exposes four distinct selectable interior spaces', () => {
  assert.deepEqual(VILLA_ROOMS.map(({ id }) => id), ['living', 'hall', 'kitchen', 'bedroom']);
  assert.equal(normalizeVillaRoom('kitchen'), 'kitchen');
  assert.equal(normalizeVillaRoom('unknown'), 'living');
});

test('villa camera positions persist per room and old pan migrates to the living room', () => {
  const pans = normalizeVillaRoomPan({ kitchen: { x: 0.3, y: -0.2 } }, { x: -0.25, y: 0.1 });
  assert.deepEqual(pans.living, { x: -0.25, y: 0.1 });
  assert.deepEqual(pans.kitchen, { x: 0.3, y: -0.2 });
  assert.deepEqual(pans.hall, { x: 0, y: 0 });
  assert.equal(roomForDecoration(undefined), 'living');
});

test('villa zoom is saved independently per room and migrates the legacy living-room zoom', () => {
  const zooms = normalizeVillaRoomZoom({ kitchen: 1.8 }, 2.1);
  assert.equal(zooms.living, 2.1);
  assert.equal(zooms.kitchen, 1.8);
  assert.equal(zooms.hall, 1);
  const pans = normalizeVillaRoomPan({ living: { x: 9, y: 0 } }, {}, zooms);
  assert.equal(pans.living.x, scenePanLimit(2.1, VILLA_PAN_LIMIT));
});

test('villa panoramas rotate through 360 degrees and clamp vertical camera tilt', () => {
  assert.deepEqual(normalizePanoramaView({ yaw: -30, pitch: 90 }), { yaw: 330, pitch: PANORAMA_PITCH_LIMIT });
  assert.deepEqual(panoramaViewAfterDrag({ yaw: 350, pitch: 5 }, 200, 11, 400, 220), { yaw: 260, pitch: 10.5 });
  assert.equal(panoramaViewAfterDrag({ yaw: 0, pitch: 0 }, -1200, 900, 400, 200).yaw, 180);
  assert.equal(panoramaViewAfterDrag({ yaw: 0, pitch: 0 }, 0, 900, 400, 200).pitch, PANORAMA_PITCH_LIMIT);
  assert.ok(panoramaFov(2.6) < panoramaFov(1));
});

test('panorama screen coordinates map back to their saved room positions', () => {
  const view = { yaw: 45, pitch: 10 };
  const position = panoramaPositionFromScreen(200, 400, { left: 0, top: 0, width: 400, height: 800 }, view, 1);
  const projected = projectPanoramaPosition(position, view, 1, 400, 800);
  assert.ok(projected);
  assert.equal(projected.visible, true);
  assert.ok(Math.abs(projected.x - 200) < 1e-8);
  assert.ok(Math.abs(projected.y - 400) < 1e-8);
});

test('each villa room receives a distinct panorama and keeps its own camera position', () => {
  assert.deepEqual(VILLA_ROOMS.map(({ panorama }) => panorama), ['villaLiving360', 'villaHall360', 'villaKitchen360', 'villaBedroom360']);
  const views = normalizeVillaRoomViews({ living: { yaw: 70, pitch: 14 }, kitchen: { yaw: 260, pitch: -22 } });
  assert.deepEqual(views.living, { yaw: 70, pitch: 14 });
  assert.deepEqual(views.kitchen, { yaw: 260, pitch: -22 });
  assert.deepEqual(views.hall, { yaw: 0, pitch: 0 });
});

test('villa location navigation adds a second living-room panorama without replacing other rooms', () => {
  assert.deepEqual(VILLA_ROOM_LOCATIONS.living.map(({ id }) => id), ['center', 'window']);
  assert.equal(getVillaRoomLocation('living', 'window').panorama, 'villaLivingSide');
  assert.equal(normalizeVillaRoomLocation('living', 'unknown'), 'center');
  assert.deepEqual(VILLA_ROOMS.filter(({ id }) => id !== 'living').map(({ id }) => VILLA_ROOM_LOCATIONS[id].map(({ id: locationId }) => locationId)), [['center'], ['center'], ['center']]);
});

test('villa location camera settings migrate prior room views and preserve independent view and zoom values', () => {
  const locations = normalizeVillaRoomLocations({ living: 'window', hall: 'missing' });
  assert.deepEqual(locations, { living: 'window', hall: 'center', kitchen: 'center', bedroom: 'center' });

  const views = normalizeVillaRoomLocationViews(
    { living: { window: { yaw: 270, pitch: 8 } } },
    { living: { yaw: 40, pitch: -6 }, hall: { yaw: 155, pitch: 12 } },
  );
  assert.deepEqual(views.living.center, { yaw: 40, pitch: -6 });
  assert.deepEqual(views.living.window, { yaw: 270, pitch: 8 });
  assert.deepEqual(views.hall.center, { yaw: 155, pitch: 12 });

  const zooms = normalizeVillaRoomLocationZooms(
    { living: { window: 2.1 } },
    { living: 1.4, kitchen: 1.7 },
  );
  assert.equal(zooms.living.center, 1.4);
  assert.equal(zooms.living.window, 2.1);
  assert.equal(zooms.kitchen.center, 1.7);
  assert.equal(zooms.bedroom.center, 1);
});

test('garden navigation exposes three locations with independent camera positions and zoom', () => {
  assert.deepEqual(GARDEN_LOCATIONS.map(({ id }) => id), ['lawn', 'fountain', 'terrace']);
  assert.equal(normalizeGardenLocation('fountain'), 'fountain');
  assert.equal(normalizeGardenLocation('unknown'), 'lawn');
  const views = normalizeGardenViews({ fountain: { yaw: 370, pitch: -80 } }, { yaw: 45, pitch: 8 });
  assert.deepEqual(views.lawn, { yaw: 45, pitch: 8 });
  assert.deepEqual(views.fountain, { yaw: 10, pitch: -PANORAMA_PITCH_LIMIT });
  assert.deepEqual(views.terrace, { yaw: 0, pitch: 0 });
  const zooms = normalizeGardenLocationZooms({ terrace: 2.2 }, 1.7);
  assert.equal(zooms.lawn, 1.7);
  assert.equal(zooms.fountain, 1);
  assert.equal(zooms.terrace, 2.2);
});

test('existing garden camera settings migrate to the original lawn panorama', () => {
  assert.deepEqual(normalizeGardenViews(undefined, { yaw: 225, pitch: -14 }).lawn, { yaw: 225, pitch: -14 });
  assert.equal(normalizeGardenLocationZooms(undefined, 2.4).lawn, 2.4);
});

test('CSS panorama fallback preserves the 360-degree yaw mapping', () => {
  const center = panoramaFallbackYawPosition(0);
  const quarterTurn = panoramaFallbackYawPosition(90);
  assert.ok(Math.abs(center - 50) < 1e-10);
  assert.ok(quarterTurn > center);
  assert.ok(Math.abs(panoramaFallbackYawPosition(360) - center) < 1e-10);
  assert.ok(panoramaFallbackYawPosition(270) < center);
});

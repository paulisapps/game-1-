import './styles.css';
import './match3.css';
import { mountMatch3 } from './match3.js';
import { renderGardenScene } from './garden.js';
import { copyFor, localized } from './localization.js';
import { ART } from './art.js';
import { decorationsForArea, getDecoration } from './decorations.js';
import { applyRenovation, initialVariant, isRenovated, tasksForArea } from './progression.js';
import { clampScenePosition, GARDEN_PAN_LIMIT, normalizeScenePan, normalizeSceneZoom, panScene, pinchSceneView, pointOnScene, scenePanLimit, VILLA_PAN_LIMIT } from './scene-placement.js';
import { VILLA_ROOMS, normalizeVillaRoom, normalizeVillaRoomPan, normalizeVillaRoomViews, normalizeVillaRoomZoom, roomForDecoration } from './villa-rooms.js';
import { getVillaRoomLocation, getVillaRoomLocations, normalizeVillaRoomLocation, normalizeVillaRoomLocations, normalizeVillaRoomLocationViews, normalizeVillaRoomLocationZooms } from './villa-locations.js';
import { DEFAULT_GARDEN_LOCATION, GARDEN_LOCATIONS, getGardenLocation, normalizeGardenLocation, normalizeGardenLocationZooms, normalizeGardenViews } from './garden-locations.js';
import { bindPanoramaOverlays, createPanoramaViewer, panoramaPositionFromScreen, panoramaViewAfterDrag } from './panorama.js';

const SAVE_KEY = 'gertrudes-greinwald-garden-save-v2';
const LEGACY_SAVE_KEY = 'gertrudes-greinwald-garden-save-v1';
const DEFAULT_SAVE = Object.freeze({
  version: 2,
  stars: 0,
  puzzleLevel: 1,
  language: 'de',
  activeScene: 'garden',
  gardenLocation: DEFAULT_GARDEN_LOCATION,
  gardenView: { yaw: 0, pitch: 0 },
  gardenViews: { lawn: { yaw: 0, pitch: 0 }, fountain: { yaw: 0, pitch: 0 }, terrace: { yaw: 0, pitch: 0 } },
  gardenZooms: { lawn: 1, fountain: 1, terrace: 1 },
  villaRoom: 'living',
  villaRoomView: { living: { yaw: 0, pitch: 0 }, hall: { yaw: 0, pitch: 0 }, kitchen: { yaw: 0, pitch: 0 }, bedroom: { yaw: 0, pitch: 0 } },
  villaRoomLocations: {},
  villaRoomLocationViews: {},
  villaRoomLocationZooms: {},
  villaRoomPan: { living: { x: 0, y: 0 }, hall: { x: 0, y: 0 }, kitchen: { x: 0, y: 0 }, bedroom: { x: 0, y: 0 } },
  villaRoomZoom: { living: 1, hall: 1, kitchen: 1, bedroom: 1 },
  renovations: {},
  decorations: { garden: [], villa: [] },
  scenePan: { garden: { x: 0, y: 0 }, villa: { x: 0, y: 0 } },
  sceneZoom: { garden: 1, villa: 1 },
  legacyDecor: [],
});

const appRoot = document.querySelector('#gameRoot');
const match3Root = document.querySelector('#match3Root');
let match3 = null;
let renovationFullscreen = false;
let fullscreenTasksCollapsed = false;
let toastTimer = null;
const selectedVariants = new Map();
const expandedTasks = new Set();
let activePlacement = null;
let activePanoramaViewer = null;
let activePanoramaOverlayUpdate = null;

function validLanguage(language) {
  return language === 'pt-BR' ? 'pt-BR' : 'de';
}

function normalizedSave(value = {}) {
  const activeScene = value.activeScene === 'villa' ? 'villa' : 'garden';
  const gardenLocation = normalizeGardenLocation(value.gardenLocation);
  const gardenViews = normalizeGardenViews(value.gardenViews, value.gardenView);
  const gardenZooms = normalizeGardenLocationZooms(value.gardenZooms, value.sceneZoom?.garden);
  const gardenView = gardenViews[gardenLocation];
  const villaRoom = normalizeVillaRoom(value.villaRoom);
  const legacyVillaRoomView = normalizeVillaRoomViews(value.villaRoomView);
  const legacyVillaRoomZoom = normalizeVillaRoomZoom(value.villaRoomZoom, value.sceneZoom?.villa);
  const villaRoomLocations = normalizeVillaRoomLocations(value.villaRoomLocations);
  const villaRoomLocationViews = normalizeVillaRoomLocationViews(value.villaRoomLocationViews, legacyVillaRoomView);
  const villaRoomLocationZooms = normalizeVillaRoomLocationZooms(value.villaRoomLocationZooms, legacyVillaRoomZoom);
  const villaRoomView = Object.fromEntries(VILLA_ROOMS.map(({ id }) => [id, villaRoomLocationViews[id][villaRoomLocations[id]]]));
  const villaRoomZoom = Object.fromEntries(VILLA_ROOMS.map(({ id }) => [id, villaRoomLocationZooms[id][villaRoomLocations[id]]]));
  const sceneZoom = { garden: gardenZooms[gardenLocation], villa: villaRoomZoom[villaRoom] };
  const villaRoomPan = normalizeVillaRoomPan(value.villaRoomPan, value.scenePan?.villa, villaRoomZoom);
  const renovations = value.renovations && typeof value.renovations === 'object' ? value.renovations : {};
  return {
    ...DEFAULT_SAVE,
    ...value,
    version: 2,
    stars: Math.max(0, Math.floor(Number(value.stars) || 0)),
    puzzleLevel: Math.max(1, Math.floor(Number(value.puzzleLevel) || Number(value.level) || 1)),
    language: validLanguage(value.language),
    activeScene,
    gardenLocation,
    gardenView,
    gardenViews,
    gardenZooms,
    villaRoom,
    villaRoomLocations,
    villaRoomLocationViews,
    villaRoomLocationZooms,
    villaRoomView,
    villaRoomPan,
    villaRoomZoom,
    sceneZoom,
    renovations: { ...renovations },
    decorations: {
      garden: normalizeDecorations(value.decorations?.garden, 'garden'),
      villa: normalizeDecorations(value.decorations?.villa, 'villa'),
    },
    scenePan: {
      garden: normalizeScenePan(value.scenePan?.garden, scenePanLimit(sceneZoom.garden, GARDEN_PAN_LIMIT)),
      villa: villaRoomPan[villaRoom],
    },
    legacyDecor: Array.isArray(value.legacyDecor) ? value.legacyDecor : [],
  };
}

function normalizeDecorations(items, area) {
  if (!Array.isArray(items)) return [];
  return items.slice(0, 60).flatMap((item) => {
    if (!item || typeof item !== 'object' || typeof item.instance !== 'string') return [];
    if (!/^[a-z0-9-]{1,96}$/i.test(item.instance) || (!getDecoration(item.key, area) && !(area === 'garden' && item.key === 'shed'))) return [];
    return [{ instance: item.instance, key: item.key, x: clampScenePosition(item.x), y: clampScenePosition(item.y), ...(area === 'villa' ? { room: roomForDecoration(item.room) } : {}) }];
  });
}

function migrateLegacySave(oldSave) {
  const migrated = normalizedSave(oldSave);
  const oldRestored = oldSave.restored || {};
  if (oldRestored.fountain && !migrated.renovations.fountain) migrated.renovations.fountain = { variant: 'blue' };
  if (oldRestored.bench && !migrated.renovations.bench) migrated.renovations.bench = { variant: 'oak' };
  const legacyDecor = [
    ...(Array.isArray(oldSave.owned) ? oldSave.owned : []),
    ...(Array.isArray(oldSave.placedItems) ? oldSave.placedItems.map((item) => item?.key).filter(Boolean) : []),
  ];
  if (legacyDecor.includes('flowerBed') && !migrated.renovations.flowers) migrated.renovations.flowers = { variant: 'wild' };
  migrated.legacyDecor = [...new Set([...migrated.legacyDecor, ...legacyDecor])];
  return migrated;
}

function readSave() {
  try {
    const current = localStorage.getItem(SAVE_KEY);
    if (current) return normalizedSave(JSON.parse(current));
    const old = localStorage.getItem(LEGACY_SAVE_KEY);
    if (old) {
      const migrated = migrateLegacySave(JSON.parse(old));
      localStorage.setItem(SAVE_KEY, JSON.stringify(migrated));
      return migrated;
    }
  } catch (error) {
    console.warn('Der Spielstand konnte nicht gelesen werden.', error);
  }
  return normalizedSave();
}

const save = readSave();

function persist() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch (error) {
    console.warn('Der Spielstand konnte nicht gespeichert werden.', error);
    showToast('Speichern ist auf diesem Gerät gerade nicht verfügbar.');
  }
}

function activeSceneZoom() {
  return save.activeScene === 'villa'
    ? save.villaRoomLocationZooms[save.villaRoom][save.villaRoomLocations[save.villaRoom]]
    : save.gardenZooms[save.gardenLocation];
}

function activeScenePan() {
  return save.activeScene === 'villa' ? save.villaRoomPan[save.villaRoom] : save.scenePan.garden;
}

function activeScenePanLimit(zoom = activeSceneZoom()) {
  const baseLimit = save.activeScene === 'villa' ? VILLA_PAN_LIMIT : GARDEN_PAN_LIMIT;
  return scenePanLimit(zoom, baseLimit);
}

function applySceneView(stage, pan, zoom) {
  stage.style.setProperty('--scene-pan-x', `${pan.x * window.innerWidth}px`);
  stage.style.setProperty('--scene-pan-y', `${pan.y * window.innerHeight}px`);
  stage.style.setProperty('--scene-zoom', String(zoom));
}

function saveActiveSceneView(pan, zoom) {
  if (save.activeScene === 'villa') {
    save.villaRoomPan[save.villaRoom] = { ...pan };
    save.villaRoomZoom[save.villaRoom] = zoom;
    save.villaRoomLocationZooms[save.villaRoom][save.villaRoomLocations[save.villaRoom]] = zoom;
    save.scenePan.villa = { ...pan };
    save.sceneZoom.villa = zoom;
  } else {
    save.scenePan.garden = { ...pan };
    save.sceneZoom.garden = zoom;
  }
  persist();
}

function saveActivePanoramaView(view, zoom) {
  if (save.activeScene === 'villa') {
    const roomId = save.villaRoom;
    const locationId = save.villaRoomLocations[roomId];
    save.villaRoomLocationViews[roomId][locationId] = { ...view };
    save.villaRoomLocationZooms[roomId][locationId] = zoom;
    save.villaRoomView[roomId] = { ...view };
    save.villaRoomZoom[roomId] = zoom;
    save.sceneZoom.villa = zoom;
  } else {
    save.gardenView = { ...view };
    save.gardenViews[save.gardenLocation] = { ...view };
    save.gardenZooms[save.gardenLocation] = zoom;
    save.sceneZoom.garden = zoom;
  }
  persist();
}

function showToast(message) {
  const toast = appRoot.querySelector('#gameToast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

function taskImage(id) {
  const sources = {
    path: ART.bush,
    flowers: save.renovations.flowers?.variant === 'sunflower' ? ART.renovatedSunflowers : ART.renovatedWildflowers,
    tree: save.renovations.tree?.variant === 'oak' ? ART.renovatedOak : ART.renovatedCherry,
    bench: ART.renovatedBench,
    fountain: ART.renovatedFountain,
    shed: ART.shovel,
    wallpaper: ART.windowFrame,
    sofa: ART.renovatedSofa,
    fireplace: ART.renovatedFireplace,
  };
  return sources[id] || ART.flowerBed;
}

function renderTaskCard(task, copy) {
  const complete = isRenovated(save, task.id);
  const card = document.createElement('details');
  card.className = `renovation-card${complete ? ' is-complete' : ''}`;
  card.open = !complete && expandedTasks.has(task.id);
  const summary = document.createElement('summary');
  summary.className = 'renovation-summary';
  const icon = document.createElement('img');
  icon.className = 'renovation-icon';
  icon.src = taskImage(task.id);
  icon.alt = '';
  icon.draggable = false;
  const details = document.createElement('div');
  details.className = 'renovation-details';
  const heading = document.createElement('h3');
  heading.textContent = copy[task.title];
  details.append(heading);
  summary.append(icon, details);

  if (complete) {
    const completed = document.createElement('span');
    completed.className = 'renovation-complete';
    completed.textContent = copy.done;
    summary.appendChild(completed);
    card.appendChild(summary);
    return card;
  }

  const cost = document.createElement('span');
  cost.className = 'renovation-cost';
  cost.textContent = `${task.cost} ★`;
  summary.appendChild(cost);
  summary.setAttribute('aria-expanded', String(card.open));
  card.appendChild(summary);

  const panel = document.createElement('div');
  panel.className = 'renovation-panel';
  const description = document.createElement('p');
  description.className = 'renovation-description';
  description.textContent = copy[task.description];
  panel.appendChild(description);

  const selected = selectedVariants.get(task.id) || initialVariant(task);
  if (task.variants.length > 1) {
    const choices = document.createElement('div');
    choices.className = 'renovation-choices';
    choices.setAttribute('role', 'group');
    choices.setAttribute('aria-label', copy.available);
    for (const variant of task.variants) {
      const choice = document.createElement('button');
      choice.type = 'button';
      choice.className = 'variant-chip';
      choice.dataset.variant = variant.id;
      choice.dataset.task = task.id;
      choice.setAttribute('aria-pressed', String(selected === variant.id));
      choice.textContent = copy[variant.label];
      choices.appendChild(choice);
    }
    panel.appendChild(choices);
  }

  const action = document.createElement('button');
  action.type = 'button';
  action.className = 'renovate-button';
  action.dataset.renovate = task.id;
  action.textContent = `${copy.renovate} · ${task.cost} ★`;
  panel.appendChild(action);
  card.appendChild(panel);
  card.addEventListener('toggle', () => {
    if (card.open) expandedTasks.add(task.id);
    else expandedTasks.delete(task.id);
    summary.setAttribute('aria-expanded', String(card.open));
  });
  return card;
}

function renderTasks(copy) {
  const taskList = appRoot.querySelector('#taskList');
  const tasks = tasksForArea(save.activeScene);
  taskList.replaceChildren();
  for (const task of tasks) taskList.appendChild(renderTaskCard(task, copy));
}

function renderDecorationTray(copy, area) {
  const items = decorationsForArea(area).map((item) => `
    <button class="decoration-choice" type="button" data-place-decoration="${item.id}" aria-label="${copy[item.label]}">
      <img src="${item.asset}" alt="" draggable="false"><span>${copy[item.label]}</span>
    </button>`).join('');
  const wallpaper = area === 'villa' && save.villaRoom === 'living' ? `
    <div class="wallpaper-tools" role="group" aria-label="${copy.wallpaperTool}">
      <strong>${copy.wallpaperTool}</strong>
      <button class="wallpaper-choice${activePlacement?.type === 'wallpaper' && activePlacement.variant === 'sage' ? ' is-selected' : ''}" type="button" data-place-wallpaper="sage" aria-pressed="${activePlacement?.type === 'wallpaper' && activePlacement.variant === 'sage'}">${copy.wallpaperSage}</button>
      <button class="wallpaper-choice${activePlacement?.type === 'wallpaper' && activePlacement.variant === 'rose' ? ' is-selected' : ''}" type="button" data-place-wallpaper="rose" aria-pressed="${activePlacement?.type === 'wallpaper' && activePlacement.variant === 'rose'}">${copy.wallpaperRose}</button>
    </div>` : '';
  return `<section class="placement-tools" aria-labelledby="placementHeading">
    <h3 id="placementHeading">${copy.decorHeading}</h3>
    <p class="placement-help" data-placement-help>${activePlacement?.type === 'wallpaper' ? copy.wallpaperHint : copy.decorHelp}</p>
    ${wallpaper}
    <div class="decoration-tray">${items}</div>
  </section>`;
}

function renderVillaRoomTabs(copy) {
  if (save.activeScene !== 'villa') return '';
  return `<div class="villa-room-tabs" role="group" aria-label="${copy.villaRooms}">
    ${VILLA_ROOMS.map((room) => `<button type="button" data-villa-room-tab="${room.id}" aria-pressed="${save.villaRoom === room.id}">${copy[room.title]}</button>`).join('')}
  </div>`;
}

function renderVillaLocationTabs(copy) {
  if (save.activeScene !== 'villa') return '';
  const locations = getVillaRoomLocations(save.villaRoom);
  if (locations.length < 2) return '';
  const selectedLocation = save.villaRoomLocations[save.villaRoom];
  return `<div class="villa-room-tabs villa-location-tabs" role="group" aria-label="${copy.villaLocationGroup}">
    ${locations.map((entry) => `<button type="button" data-villa-location-tab="${entry.id}" aria-pressed="${selectedLocation === entry.id}">${copy[entry.title]}</button>`).join('')}
  </div>`;
}

function renderGardenLocationTabs(copy) {
  if (save.activeScene !== 'garden') return '';
  return `<div class="garden-location-tabs" role="group" aria-label="${copy.gardenLocations}">
    ${GARDEN_LOCATIONS.map((location) => `<button type="button" data-garden-location-tab="${location.id}" aria-pressed="${save.gardenLocation === location.id}">${copy[location.title]}</button>`).join('')}
  </div>`;
}

function renderFullscreen(copy, currentIsGarden) {
  const currentRoom = VILLA_ROOMS.find(({ id }) => id === save.villaRoom) || VILLA_ROOMS[0];
  const currentVillaLocation = getVillaRoomLocation(save.villaRoom, save.villaRoomLocations[save.villaRoom]);
  const currentGardenLocation = getGardenLocation(save.gardenLocation);
  appRoot.innerHTML = `
    <section class="renovation-fullscreen" role="dialog" aria-modal="true" aria-labelledby="fullscreenTitle">
      <div id="fullscreenSceneCanvas" class="fullscreen-scene-canvas"></div>
      <header class="fullscreen-topbar">
        <div class="fullscreen-topline">
          <button class="fullscreen-back" type="button" data-exit-fullscreen aria-label="${copy.backToEstate}"><span aria-hidden="true">‹</span><small>${copy.backToEstate}</small></button>
          <div class="fullscreen-title-block"><p class="fullscreen-kicker">${copy.title}</p><h1 id="fullscreenTitle">${currentIsGarden ? copy.gardenScene : copy[currentRoom.title]}</h1></div>
          <div class="fullscreen-stars" aria-label="${copy.stars}: ${save.stars}"><span aria-hidden="true">★</span><strong>${save.stars}</strong></div>
        </div>
        <div class="fullscreen-area-tabs" role="group" aria-label="${copy.sceneGarden} / ${copy.sceneVilla}">
          <button type="button" data-scene="garden" aria-pressed="${currentIsGarden}">${copy.garden}</button>
          <button type="button" data-scene="villa" aria-pressed="${!currentIsGarden}">${copy.villa}</button>
        </div>
        ${renderGardenLocationTabs(copy)}
        ${renderVillaRoomTabs(copy)}
        ${renderVillaLocationTabs(copy)}
      </header>
      <section class="fullscreen-task-panel${fullscreenTasksCollapsed ? ' is-collapsed' : ''}" aria-label="${currentIsGarden ? copy.gardenTasks : copy.villaTasks}">
        <button class="fullscreen-panel-toggle" type="button" data-toggle-task-panel aria-controls="fullscreen-task-content" aria-expanded="${!fullscreenTasksCollapsed}"><span aria-hidden="true">${fullscreenTasksCollapsed ? '⌃' : '⌄'}</span>${fullscreenTasksCollapsed ? copy.openTasks : copy.closeTasks}</button>
        <div class="fullscreen-task-content" id="fullscreen-task-content"${fullscreenTasksCollapsed ? ' hidden' : ''}>
          <div class="renovation-heading"><div><p class="section-kicker">${currentIsGarden ? copy.gardenTasks : copy.villaTasks}</p><h2 id="taskHeading">${copy.taskHeading}</h2></div><span class="star-reminder">★ ${save.stars}</span></div>
          <p class="task-hint">${copy.taskHint}</p>
          <div class="task-list" id="taskList"></div>
          ${renderDecorationTray(copy, save.activeScene)}
        </div>
      </section>
      <div class="game-toast" id="gameToast" role="status" aria-live="polite" aria-atomic="true"></div>
    </section>`;
  renderGardenScene(appRoot.querySelector('#fullscreenSceneCanvas'), save, save.language);
  const scene = appRoot.querySelector('.fullscreen-scene-canvas .diorama');
  if (scene) {
    activePanoramaViewer?.destroy();
    activePanoramaViewer = null;
    activePanoramaOverlayUpdate = null;
    const villaPanorama = save.activeScene === 'villa';
    const panoramaCanvas = scene.querySelector(villaPanorama ? '.villa-panorama-view' : '.garden-panorama-view');
    if (panoramaCanvas) {
      const panoramaAsset = ART[villaPanorama ? currentVillaLocation.panorama : currentGardenLocation.panorama];
      const panoramaView = villaPanorama
        ? save.villaRoomLocationViews[save.villaRoom][currentVillaLocation.id]
        : save.gardenViews[currentGardenLocation.id];
      const viewer = createPanoramaViewer(panoramaCanvas, panoramaAsset, panoramaView, activeSceneZoom(), scene.dataset.wallpaper || '');
      const updateOverlays = bindPanoramaOverlays(scene, save, villaPanorama ? save.villaRoom : undefined, villaPanorama ? 'villa' : 'garden');
      updateOverlays(viewer.getView(), viewer.getZoom());
      viewer.setResizeHandler(() => updateOverlays(viewer.getView(), viewer.getZoom()));
      activePanoramaViewer = viewer;
      activePanoramaOverlayUpdate = updateOverlays;
      attachSceneGestures(appRoot.querySelector('#fullscreenSceneCanvas'), scene, viewer, updateOverlays);
    } else {
      const zoom = activeSceneZoom();
      const pan = normalizeScenePan(activeScenePan(), activeScenePanLimit(zoom));
      applySceneView(scene, pan, zoom);
      attachSceneGestures(appRoot.querySelector('#fullscreenSceneCanvas'), scene);
    }
  }
  renderTasks(copy);
}

function saveSceneItemPosition(element, area, point) {
  const instance = element.dataset.instance;
  const key = element.dataset.decorationKey;
  const isRenovationShed = area === 'garden' && instance === 'renovation-shed' && key === 'shed';
  if (!instance || (!getDecoration(key, area) && !isRenovationShed)) return;
  const saved = save.decorations[area].find((item) => item.instance === instance);
  const room = area === 'villa' ? save.villaRoom : undefined;
  if (saved) Object.assign(saved, point, room ? { room } : {});
  else save.decorations[area].push({ instance, key, x: point.x, y: point.y, ...(room ? { room } : {}) });
  persist();
}

function applyWallpaperAtWall(variant) {
  const saved = save.renovations.wallpaper;
  if (!saved && !applyRenovation(save, 'wallpaper', variant)) {
    showToast(copyFor(save.language).notEnough);
    return false;
  }
  if (saved) saved.variant = variant;
  activePlacement = null;
  persist();
  renderApp();
  showToast(copyFor(save.language).wallpaperPlaced);
  return true;
}

function attachSceneGestures(canvas, stage, panoramaViewer = null, updatePanoramaOverlays = null) {
  let gesture = null;
  const pointers = new Map();
  const midpoint = (first, second) => ({ x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 });
  const distance = (first, second) => Math.hypot(second.x - first.x, second.y - first.y);
  const saveRoomCamera = (view, zoom) => {
    saveActivePanoramaView(view, zoom);
    updatePanoramaOverlays?.(view, zoom);
  };
  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    const movable = event.target.closest?.('[data-scene-movable="true"]');
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const rect = stage.getBoundingClientRect();
    const itemRect = movable?.getBoundingClientRect();
    if (!gesture) {
      const zoom = panoramaViewer ? panoramaViewer.getZoom() : activeSceneZoom();
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, mode: movable ? 'item' : 'pan', movable, rect,
        offsetX: itemRect ? event.clientX - (itemRect.left + itemRect.width / 2) : 0,
        offsetY: itemRect ? event.clientY - (itemRect.top + itemRect.height / 2) : 0,
        startItemStyle: movable ? { left: movable.style.left, top: movable.style.top, right: movable.style.right, bottom: movable.style.bottom, transform: movable.style.transform } : null,
        startPanoramaPosition: movable ? { x: movable.dataset.panoramaX, y: movable.dataset.panoramaY } : null,
        startPan: { ...activeScenePan() }, startView: panoramaViewer?.getView(), startZoom: zoom,
        baseLimit: save.activeScene === 'villa' ? VILLA_PAN_LIMIT : GARDEN_PAN_LIMIT, moved: false };
    } else if (gesture.mode !== 'pinch' && pointers.size >= 2) {
      if (gesture.mode === 'item') {
        gesture.movable.classList.remove('is-being-moved');
        if (gesture.moved && gesture.point) {
          saveSceneItemPosition(gesture.movable, save.activeScene, gesture.point);
          if (panoramaViewer) {
            gesture.movable.dataset.panoramaX = String(gesture.point.x);
            gesture.movable.dataset.panoramaY = String(gesture.point.y);
          }
        }
      }
      const ids = Array.from(pointers.keys()).slice(0, 2);
      const first = pointers.get(ids[0]);
      const second = pointers.get(ids[1]);
      gesture = { mode: 'pinch', ids, startDistance: Math.max(1, distance(first, second)), startCenter: midpoint(first, second),
        startPan: { ...(gesture.pan || gesture.startPan) }, startView: gesture.view || gesture.startView,
        startZoom: gesture.zoom ?? gesture.startZoom, baseLimit: gesture.baseLimit };
      if (panoramaViewer && updatePanoramaOverlays) updatePanoramaOverlays(panoramaViewer.getView(), panoramaViewer.getZoom());
    }
    canvas.setPointerCapture?.(event.pointerId);
    event.preventDefault();
  });
  canvas.addEventListener('pointermove', (event) => {
    if (pointers.has(event.pointerId)) pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (!gesture) return;
    if (gesture.mode === 'pinch') {
      if (!gesture.ids.includes(event.pointerId)) return;
      const first = pointers.get(gesture.ids[0]);
      const second = pointers.get(gesture.ids[1]);
      if (!first || !second) return;
      const center = midpoint(first, second);
      const zoom = normalizeSceneZoom(gesture.startZoom * distance(first, second) / gesture.startDistance);
      if (panoramaViewer) {
        const view = panoramaViewAfterDrag(gesture.startView, center.x - gesture.startCenter.x, center.y - gesture.startCenter.y,
          gesture.rect?.width || window.innerWidth, gesture.rect?.height || window.innerHeight);
        gesture.view = view;
        gesture.zoom = zoom;
        panoramaViewer.setView(view, zoom);
        updatePanoramaOverlays?.(view, zoom);
      } else {
        const view = pinchSceneView(gesture.startPan, gesture.startZoom, zoom, gesture.startCenter, center,
          window.innerWidth, window.innerHeight, gesture.baseLimit);
        gesture.zoom = view.zoom;
        gesture.pan = view.pan;
        applySceneView(stage, gesture.pan, gesture.zoom);
      }
      gesture.moved = true;
      return;
    }
    if (gesture.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 4) gesture.moved = true;
    if (!gesture.moved) return;
    if (gesture.mode === 'item') {
      const clientX = event.clientX - gesture.offsetX;
      const clientY = event.clientY - gesture.offsetY;
      const point = panoramaViewer
        ? panoramaPositionFromScreen(clientX, clientY, gesture.rect, panoramaViewer.getView(), panoramaViewer.getZoom())
        : pointOnScene(clientX, clientY, gesture.rect);
      if (panoramaViewer) {
        gesture.movable.dataset.panoramaX = String(point.x);
        gesture.movable.dataset.panoramaY = String(point.y);
        Object.assign(gesture.movable.style, { left: `${clientX - gesture.rect.left}px`, top: `${clientY - gesture.rect.top}px`, right: 'auto', bottom: 'auto', transform: 'translate(-50%, -50%)' });
      } else Object.assign(gesture.movable.style, { left: `${point.x}%`, top: `${point.y}%`, right: 'auto', bottom: 'auto', transform: 'translate(-50%, -50%)' });
      gesture.movable.classList.add('is-being-moved');
      gesture.point = point;
    } else if (panoramaViewer) {
      gesture.view = panoramaViewAfterDrag(gesture.startView, dx, dy, gesture.rect.width, gesture.rect.height);
      panoramaViewer.setView(gesture.view, gesture.startZoom);
      updatePanoramaOverlays?.(gesture.view, gesture.startZoom);
    } else {
      gesture.pan = panScene(gesture.startPan, dx, dy, window.innerWidth, window.innerHeight,
        scenePanLimit(gesture.startZoom, gesture.baseLimit));
      applySceneView(stage, gesture.pan, gesture.startZoom);
    }
  });
  const finish = (event, cancelled = false) => {
    pointers.delete(event.pointerId);
    if (!gesture) return;
    if (gesture.mode === 'pinch') {
      if (!gesture.ids.includes(event.pointerId)) return;
      const done = gesture;
      gesture = null;
      pointers.clear();
      if (cancelled) {
        if (panoramaViewer) {
          panoramaViewer.setView(done.startView, done.startZoom);
          updatePanoramaOverlays?.(done.startView, done.startZoom);
        } else applySceneView(stage, done.startPan, done.startZoom);
      } else if (done.moved && done.zoom) {
        if (panoramaViewer) saveRoomCamera(done.view, done.zoom);
        else if (done.pan) saveActiveSceneView(done.pan, done.zoom);
      }
      return;
    }
    if (gesture.id !== event.pointerId) return;
    const done = gesture;
    gesture = null;
    if (cancelled) {
      if (done.mode === 'item') {
        done.movable.classList.remove('is-being-moved');
        Object.assign(done.movable.style, done.startItemStyle);
        if (panoramaViewer && done.startPanoramaPosition) {
          done.movable.dataset.panoramaX = done.startPanoramaPosition.x;
          done.movable.dataset.panoramaY = done.startPanoramaPosition.y;
          updatePanoramaOverlays?.(panoramaViewer.getView(), panoramaViewer.getZoom());
        }
      } else if (panoramaViewer) {
        panoramaViewer.setView(done.startView, done.startZoom);
        updatePanoramaOverlays?.(done.startView, done.startZoom);
      } else applySceneView(stage, done.startPan, done.startZoom);
      return;
    }
    if (done.mode === 'item' && done.moved && done.point) {
      done.movable.classList.remove('is-being-moved');
      saveSceneItemPosition(done.movable, save.activeScene, done.point);
      if (panoramaViewer) updatePanoramaOverlays?.(panoramaViewer.getView(), panoramaViewer.getZoom());
    } else if (done.mode === 'pan' && done.moved) {
      if (panoramaViewer && done.view) saveRoomCamera(done.view, done.startZoom);
      else if (!panoramaViewer && done.pan) saveActiveSceneView(done.pan, done.startZoom);
    } else if (done.mode === 'pan' && activePlacement?.type === 'wallpaper') {
      const point = panoramaViewer
        ? panoramaPositionFromScreen(event.clientX, event.clientY, stage.getBoundingClientRect(), panoramaViewer.getView(), panoramaViewer.getZoom())
        : pointOnScene(event.clientX, event.clientY, stage.getBoundingClientRect());
      const isWall = panoramaViewer ? point.y >= 25 && point.y <= 70 : point.x >= 17 && point.x <= 96 && point.y >= 22 && point.y <= 69;
      if (save.activeScene === 'villa' && save.villaRoom === 'living' && isWall) applyWallpaperAtWall(activePlacement.variant);
    }
  };
  canvas.addEventListener('pointerup', finish);
  canvas.addEventListener('pointercancel', (event) => finish(event, true));
}

function renderApp() {
  if (!appRoot) return;
  if (!renovationFullscreen && activePanoramaViewer) {
    activePanoramaViewer.destroy();
    activePanoramaViewer = null;
    activePanoramaOverlayUpdate = null;
  }
  const copy = copyFor(save.language);
  const currentIsGarden = save.activeScene === 'garden';
  const currentRoom = VILLA_ROOMS.find(({ id }) => id === save.villaRoom) || VILLA_ROOMS[0];
  if (renovationFullscreen) {
    document.body.classList.add('is-renovation-fullscreen');
    renderFullscreen(copy, currentIsGarden);
    return;
  }
  document.body.classList.remove('is-renovation-fullscreen');
  appRoot.innerHTML = `
    <div class="app-shell">
      <header class="app-header">
        <span class="brand-mark" aria-hidden="true">✿</span>
        <div class="brand-copy"><p class="brand-kicker">${copy.tagline}</p><h1>${copy.title}</h1></div>
        <button class="language-button" id="languageButton" type="button" aria-label="${copy.language}">${save.language === 'de' ? 'DE' : 'PT'}</button>
      </header>
      <section class="status-strip" aria-label="${copy.level}, ${copy.stars}">
        <div class="status-group">
          <div class="status-pill level-pill"><span class="status-symbol" aria-hidden="true">✿</span><span><small>${copy.level}</small><strong>${save.puzzleLevel}</strong></span></div>
          <div class="status-pill star-pill"><span class="status-symbol" aria-hidden="true">★</span><span><small>${copy.stars}</small><strong>${save.stars}</strong></span></div>
        </div>
        <button class="play-button" id="playMatch3" type="button"><span class="play-button-icon" aria-hidden="true">◆</span><span><small>${copy.nextPuzzle} ${save.puzzleLevel}</small><strong>${copy.play}</strong></span><span class="play-arrow" aria-hidden="true">›</span></button>
      </section>
      <main class="home-content">
        <section class="scene-card" aria-labelledby="sceneTitle">
          <div class="scene-heading">
            <div><p class="section-kicker">${currentIsGarden ? copy.garden : copy.villa}</p><h2 id="sceneTitle">${currentIsGarden ? copy.gardenScene : copy[currentRoom.title]}</h2></div>
            <div class="scene-tabs" role="group" aria-label="${copy.sceneGarden} / ${copy.sceneVilla}">
              <button type="button" data-scene="garden" aria-pressed="${currentIsGarden}">${copy.garden}</button>
              <button type="button" data-scene="villa" aria-pressed="${!currentIsGarden}">${copy.villa}</button>
            </div>
          </div>
          <div id="sceneCanvas" class="scene-canvas"></div>
          <div class="scene-preview-footer"><p class="scene-caption">${currentIsGarden ? copy.gardenCaption : copy.villaCaption}</p><button id="openFullscreen" class="scene-open-button" type="button" data-open-fullscreen><span aria-hidden="true">⛶</span>${copy.openRenovation}</button></div>
        </section>
        <section class="renovation-section" aria-labelledby="taskHeading">
          <div class="renovation-heading"><div><p class="section-kicker">${currentIsGarden ? copy.gardenTasks : copy.villaTasks}</p><h2 id="taskHeading">${copy.taskHeading}</h2></div><span class="star-reminder">★ ${save.stars}</span></div>
          <p class="task-hint">${copy.taskHint}</p>
          <div class="task-list" id="taskList"></div>
        </section>
      </main>
      <nav class="bottom-nav" aria-label="${copy.title}">
        <button type="button" data-nav="garden" class="${currentIsGarden ? 'is-active' : ''}" aria-current="${currentIsGarden ? 'page' : 'false'}"><span aria-hidden="true">✿</span><small>${copy.garden}</small></button>
        <button type="button" data-nav="villa" class="${!currentIsGarden ? 'is-active' : ''}" aria-current="${!currentIsGarden ? 'page' : 'false'}"><span aria-hidden="true">⌂</span><small>${copy.villa}</small></button>
        <button type="button" data-nav="puzzle"><span aria-hidden="true">◆</span><small>${copy.puzzle}</small></button>
      </nav>
      <div class="game-toast" id="gameToast" role="status" aria-live="polite" aria-atomic="true"></div>
    </div>`;
  renderGardenScene(appRoot.querySelector('#sceneCanvas'), save, save.language);
  renderTasks(copy);
}

function startMatch3() {
  if (match3) return;
  match3Root.hidden = false;
  match3 = mountMatch3(match3Root, {
    level: save.puzzleLevel,
    language: save.language,
    extraTools: Boolean(save.renovations.shed),
    onReward({ nextLevel }) {
      save.stars += 1;
      save.puzzleLevel = nextLevel;
      persist();
      renderApp();
      showToast(copyFor(save.language).reward);
    },
    onBack() {
      match3?.destroy();
      match3 = null;
      match3Root.hidden = true;
      renderApp();
    },
  });
}

appRoot.addEventListener('click', (event) => {
  const exitFullscreen = event.target.closest('[data-exit-fullscreen]');
  if (exitFullscreen) {
    renovationFullscreen = false;
    renderApp();
    appRoot.querySelector('#openFullscreen')?.focus({ preventScroll: true });
    return;
  }

  const taskPanelToggle = event.target.closest('[data-toggle-task-panel]');
  if (taskPanelToggle) {
    fullscreenTasksCollapsed = !fullscreenTasksCollapsed;
    renderApp();
    appRoot.querySelector('[data-toggle-task-panel]')?.focus({ preventScroll: true });
    return;
  }

  const openFullscreen = event.target.closest('[data-open-fullscreen]');
  if (openFullscreen) {
    renovationFullscreen = true;
    renderApp();
    appRoot.querySelector('[data-exit-fullscreen]')?.focus({ preventScroll: true });
    return;
  }

  const languageButton = event.target.closest('#languageButton');
  if (languageButton) {
    save.language = save.language === 'de' ? 'pt-BR' : 'de';
    persist();
    renderApp();
    match3?.setLanguage(save.language);
    return;
  }

  const gardenLocationButton = event.target.closest('[data-garden-location-tab]');
  if (gardenLocationButton) {
    const locationId = normalizeGardenLocation(gardenLocationButton.dataset.gardenLocationTab);
    if (locationId === save.gardenLocation) return;
    save.gardenLocation = locationId;
    save.gardenView = { ...save.gardenViews[locationId] };
    save.sceneZoom.garden = save.gardenZooms[locationId];
    persist();
    appRoot.querySelectorAll('[data-garden-location-tab]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.gardenLocationTab === locationId));
    });
    const destination = getGardenLocation(locationId);
    if (activePanoramaViewer) activePanoramaViewer.setSource(ART[destination.panorama], save.gardenViews[locationId], save.gardenZooms[locationId]);
    else renderApp();
    return;
  }

  const villaRoomButton = event.target.closest('[data-villa-room-tab]');
  if (villaRoomButton) {
    save.villaRoom = normalizeVillaRoom(villaRoomButton.dataset.villaRoomTab);
    save.scenePan.villa = { ...save.villaRoomPan[save.villaRoom] };
    save.sceneZoom.villa = save.villaRoomZoom[save.villaRoom];
    if (save.villaRoom !== 'living') activePlacement = null;
    persist();
    renderApp();
    return;
  }

  const villaLocationButton = event.target.closest('[data-villa-location-tab]');
  if (villaLocationButton) {
    const roomId = save.villaRoom;
    const locationId = normalizeVillaRoomLocation(roomId, villaLocationButton.dataset.villaLocationTab);
    if (locationId === save.villaRoomLocations[roomId]) return;
    save.villaRoomLocations[roomId] = locationId;
    const view = save.villaRoomLocationViews[roomId][locationId];
    const zoom = save.villaRoomLocationZooms[roomId][locationId];
    save.villaRoomView[roomId] = { ...view };
    save.villaRoomZoom[roomId] = zoom;
    save.sceneZoom.villa = zoom;
    persist();
    appRoot.querySelectorAll('[data-villa-location-tab]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.villaLocationTab === locationId));
    });
    const destination = getVillaRoomLocation(roomId, locationId);
    if (activePanoramaViewer) activePanoramaViewer.setSource(ART[destination.panorama], view, zoom);
    else renderApp();
    return;
  }

  const sceneButton = event.target.closest('[data-scene], [data-nav]');
  if (sceneButton) {
    const scene = sceneButton.dataset.scene || sceneButton.dataset.nav;
    if (scene === 'puzzle') { startMatch3(); return; }
    if (scene === 'garden' || scene === 'villa') {
      save.activeScene = scene;
      if (scene === 'villa') {
        save.scenePan.villa = { ...save.villaRoomPan[save.villaRoom] };
        save.sceneZoom.villa = save.villaRoomZoom[save.villaRoom];
      }
      if (sceneButton.matches('[data-nav]')) renovationFullscreen = true;
      persist();
      renderApp();
    }
    return;
  }

  const wallpaperChoice = event.target.closest('[data-place-wallpaper]');
  if (wallpaperChoice) {
    activePlacement = { type: 'wallpaper', variant: wallpaperChoice.dataset.placeWallpaper };
    renderApp();
    return;
  }

  const decorationChoice = event.target.closest('[data-place-decoration]');
  if (decorationChoice) {
    const item = getDecoration(decorationChoice.dataset.placeDecoration, save.activeScene);
    if (!item) return;
    if (save.decorations[save.activeScene].length >= 60) { showToast(copyFor(save.language).decorLimit); return; }
    const offset = (save.decorations[save.activeScene].length % 5) * 3;
    save.decorations[save.activeScene].push({ instance: `placed-${item.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, key: item.id, x: 50 + offset, y: save.activeScene === 'garden' ? 62 - offset : 76 - offset, ...(save.activeScene === 'villa' ? { room: save.villaRoom } : {}) });
    activePlacement = null;
    persist();
    renderApp();
    showToast(copyFor(save.language).decorAdded);
    return;
  }

  const playButton = event.target.closest('#playMatch3');
  if (playButton) { startMatch3(); return; }

  const choice = event.target.closest('[data-variant][data-task]');
  if (choice) {
    selectedVariants.set(choice.dataset.task, choice.dataset.variant);
    expandedTasks.add(choice.dataset.task);
    renderApp();
    return;
  }

  const renovateButton = event.target.closest('[data-renovate]');
  if (renovateButton) {
    const taskId = renovateButton.dataset.renovate;
    const task = tasksForArea(save.activeScene).find((candidate) => candidate.id === taskId);
    if (!task) return;
    const variant = selectedVariants.get(task.id) || initialVariant(task);
    if (!applyRenovation(save, task.id, variant)) {
      showToast(copyFor(save.language).notEnough);
      return;
    }
    selectedVariants.delete(taskId);
    expandedTasks.delete(taskId);
    persist();
    renderApp();
    showToast(copyFor(save.language).renovated);
  }
});

appRoot.addEventListener('keydown', (event) => {
  const movable = event.target.closest?.('[data-scene-movable="true"]');
  if (!movable || !['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  if (activePanoramaViewer && movable.dataset.panoramaX !== undefined) {
    const position = {
      x: clampScenePosition(Number(movable.dataset.panoramaX) + (event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0) * (event.shiftKey ? 5 : 1)),
      y: clampScenePosition(Number(movable.dataset.panoramaY) + (event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0) * (event.shiftKey ? 5 : 1)),
    };
    movable.dataset.panoramaX = String(position.x);
    movable.dataset.panoramaY = String(position.y);
    saveSceneItemPosition(movable, save.activeScene, position);
    activePanoramaOverlayUpdate?.(activePanoramaViewer.getView(), activePanoramaViewer.getZoom());
    return;
  }
  const rect = movable.closest('.diorama').getBoundingClientRect();
  const x = Number.parseFloat(movable.style.left) || 50;
  const y = Number.parseFloat(movable.style.top) || 50;
  const delta = event.shiftKey ? 5 : 1;
  const next = { x: clampScenePosition(x + (event.key === 'ArrowLeft' ? -delta : event.key === 'ArrowRight' ? delta : 0)), y: clampScenePosition(y + (event.key === 'ArrowUp' ? -delta : event.key === 'ArrowDown' ? delta : 0)) };
  Object.assign(movable.style, { left: `${next.x}%`, top: `${next.y}%`, right: 'auto', bottom: 'auto', transform: 'translate(-50%, -50%)' });
  saveSceneItemPosition(movable, save.activeScene, next);
});

window.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !renovationFullscreen) return;
  renovationFullscreen = false;
  renderApp();
});

renderApp();

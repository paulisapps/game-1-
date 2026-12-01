export const SCENE_POSITION_MIN = 4;
export const SCENE_POSITION_MAX = 96;
export const SCENE_PAN_LIMIT = 0.15;
export const GARDEN_PAN_LIMIT = 0.42;
export const VILLA_PAN_LIMIT = 0.42;
export const SCENE_ZOOM_MIN = 1;
export const SCENE_ZOOM_MAX = 2.6;

export function normalizeSceneZoom(value) {
  const zoom = Number(value);
  if (!Number.isFinite(zoom)) return SCENE_ZOOM_MIN;
  return Math.min(SCENE_ZOOM_MAX, Math.max(SCENE_ZOOM_MIN, zoom));
}

export function scenePanLimit(zoom, baseLimit = SCENE_PAN_LIMIT) {
  const base = Math.max(0, Math.abs(Number(baseLimit) || SCENE_PAN_LIMIT));
  return base + (normalizeSceneZoom(zoom) - SCENE_ZOOM_MIN) * 0.7;
}

export function clampScenePosition(value, fallback = 50) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(SCENE_POSITION_MAX, Math.max(SCENE_POSITION_MIN, number));
}

export function pointOnScene(clientX, clientY, rect) {
  if (!rect || rect.width <= 0 || rect.height <= 0) return { x: 50, y: 50 };
  return {
    x: clampScenePosition(((clientX - rect.left) / rect.width) * 100),
    y: clampScenePosition(((clientY - rect.top) / rect.height) * 100),
  };
}

export function panScene(startPan, deltaX, deltaY, width, height, limit = SCENE_PAN_LIMIT) {
  const safeWidth = Math.max(1, Number(width) || 1);
  const safeHeight = Math.max(1, Number(height) || 1);
  const range = Math.max(0, Math.abs(Number(limit) || SCENE_PAN_LIMIT));
  const startX = Math.max(-range, Math.min(range, Number(startPan?.x) || 0));
  const startY = Math.max(-range, Math.min(range, Number(startPan?.y) || 0));
  return {
    x: Math.max(-range, Math.min(range, startX + deltaX / safeWidth)),
    y: Math.max(-range, Math.min(range, startY + deltaY / safeHeight)),
  };
}

export function normalizeScenePan(value = {}, limit = SCENE_PAN_LIMIT) {
  const range = Math.max(0, Math.abs(Number(limit) || SCENE_PAN_LIMIT));
  const clamp = (entry) => {
    const number = Number(entry);
    if (!Number.isFinite(number)) return 0;
    return Math.max(-range, Math.min(range, number));
  };
  return { x: clamp(value.x), y: clamp(value.y) };
}

export function pinchSceneView(startPan, startZoom, nextZoom, startCenter, center, width, height, baseLimit = SCENE_PAN_LIMIT) {
  const safeWidth = Math.max(1, Number(width) || 1);
  const safeHeight = Math.max(1, Number(height) || 1);
  const initialZoom = normalizeSceneZoom(startZoom);
  const zoom = normalizeSceneZoom(nextZoom);
  const initialPan = normalizeScenePan(startPan, scenePanLimit(initialZoom, baseLimit));
  const coordinate = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
  const startX = coordinate(startCenter?.x, safeWidth / 2);
  const startY = coordinate(startCenter?.y, safeHeight / 2);
  const centerX = coordinate(center?.x, startX);
  const centerY = coordinate(center?.y, startY);
  const worldX = (startX - safeWidth / 2 - initialPan.x * safeWidth) / initialZoom;
  const worldY = (startY - safeHeight / 2 - initialPan.y * safeHeight) / initialZoom;
  const pan = {
    x: (centerX - safeWidth / 2 - worldX * zoom) / safeWidth,
    y: (centerY - safeHeight / 2 - worldY * zoom) / safeHeight,
  };
  return { zoom, pan: normalizeScenePan(pan, scenePanLimit(zoom, baseLimit)) };
}

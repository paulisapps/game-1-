import { clampScenePosition, normalizeSceneZoom } from './scene-placement.js';

export const PANORAMA_BASE_FOV = 76;
export const PANORAMA_PITCH_LIMIT = 50;
export const PANORAMA_LATITUDE_LIMIT = 77.142857;
const LATITUDE_PER_PERCENT = PANORAMA_LATITUDE_LIMIT / 50;
const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

const wrapAngle = (value) => ((value % 360) + 360) % 360;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function normalizePanoramaView(value = {}) {
  const yaw = Number(value?.yaw);
  const pitch = Number(value?.pitch);
  return {
    yaw: wrapAngle(Number.isFinite(yaw) ? yaw : 0),
    pitch: clamp(Number.isFinite(pitch) ? pitch : 0, -PANORAMA_PITCH_LIMIT, PANORAMA_PITCH_LIMIT),
  };
}

export function panoramaFov(zoom = 1) {
  return PANORAMA_BASE_FOV / normalizeSceneZoom(zoom);
}

export function panoramaFallbackYawPosition(yaw, zoom = 1) {
  const imageScale = 360 / panoramaFov(zoom);
  const longitude = wrapAngle((Number(yaw) || 0) + 180) / 360;
  return ((0.5 - longitude * imageScale) / (1 - imageScale)) * 100;
}

export function panoramaViewAfterDrag(startView, deltaX, deltaY, width, height) {
  const view = normalizePanoramaView(startView);
  const safeWidth = Math.max(1, Number(width) || 1);
  const safeHeight = Math.max(1, Number(height) || 1);
  return normalizePanoramaView({
    yaw: view.yaw - (Number(deltaX) || 0) / safeWidth * 180,
    pitch: view.pitch + (Number(deltaY) || 0) / safeHeight * 110,
  });
}

function cameraBasis(view) {
  const yaw = view.yaw * DEG;
  const pitch = view.pitch * DEG;
  const sinYaw = Math.sin(yaw);
  const cosYaw = Math.cos(yaw);
  const sinPitch = Math.sin(pitch);
  const cosPitch = Math.cos(pitch);
  return {
    right: [cosYaw, 0, -sinYaw],
    up: [-sinYaw * sinPitch, cosPitch, -cosYaw * sinPitch],
    forward: [sinYaw * cosPitch, sinPitch, cosYaw * cosPitch],
  };
}

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

export function panoramaPositionFromScreen(clientX, clientY, rect, view, zoom = 1) {
  const width = Math.max(1, Number(rect?.width) || 1);
  const height = Math.max(1, Number(rect?.height) || 1);
  const x = ((Number(clientX) - (Number(rect?.left) || 0)) / width) * 2 - 1;
  const y = 1 - ((Number(clientY) - (Number(rect?.top) || 0)) / height) * 2;
  const tangent = Math.tan(panoramaFov(zoom) * DEG / 2);
  const cameraRay = [x * width / height * tangent, y * tangent, 1];
  const length = Math.hypot(...cameraRay) || 1;
  const normalizedRay = cameraRay.map((component) => component / length);
  const basis = cameraBasis(normalizePanoramaView(view));
  const world = [0, 1, 2].map((axis) => (
    basis.right[axis] * normalizedRay[0]
    + basis.up[axis] * normalizedRay[1]
    + basis.forward[axis] * normalizedRay[2]
  ));
  const longitude = Math.atan2(world[0], world[2]) * RAD;
  const latitude = Math.asin(clamp(world[1], -1, 1)) * RAD;
  return {
    x: clampScenePosition((wrapAngle(longitude + 180) / 360) * 100),
    y: clampScenePosition(50 - latitude / LATITUDE_PER_PERCENT),
  };
}

export function projectPanoramaPosition(position, view, zoom, width, height) {
  const safeWidth = Math.max(1, Number(width) || 1);
  const safeHeight = Math.max(1, Number(height) || 1);
  const x = clampScenePosition(position?.x) / 100;
  const y = clampScenePosition(position?.y) / 100;
  const longitude = (x * 360 - 180) * DEG;
  const latitude = (50 - y * 100) * LATITUDE_PER_PERCENT * DEG;
  const cosLatitude = Math.cos(latitude);
  const world = [Math.sin(longitude) * cosLatitude, Math.sin(latitude), Math.cos(longitude) * cosLatitude];
  const basis = cameraBasis(normalizePanoramaView(view));
  const camera = {
    x: dot(world, basis.right),
    y: dot(world, basis.up),
    z: dot(world, basis.forward),
  };
  if (camera.z <= 0.02) return null;
  const tangent = Math.tan(panoramaFov(zoom) * DEG / 2);
  const aspect = safeWidth / safeHeight;
  const ndcX = camera.x / (camera.z * tangent * aspect);
  const ndcY = camera.y / (camera.z * tangent);
  return {
    x: (ndcX * 0.5 + 0.5) * safeWidth,
    y: (1 - (ndcY * 0.5 + 0.5)) * safeHeight,
    scale: clamp(1 / camera.z, 0.35, 2.2),
    visible: Math.abs(ndcX) <= 1.15 && Math.abs(ndcY) <= 1.15,
  };
}

export function bindPanoramaOverlays(stage, save, room, area = 'villa') {
  const elements = Array.from(stage.querySelectorAll('.scene-movable'));
  const placements = save.decorations?.[area] || [];
  for (const element of elements) {
    const placement = placements.find((item) => item.instance === element.dataset.instance);
    const inlineX = element.style.left.endsWith('%') ? Number.parseFloat(element.style.left) : Number.NaN;
    const inlineY = element.style.top.endsWith('%') ? Number.parseFloat(element.style.top) : Number.NaN;
    let position = placement ? { x: placement.x, y: placement.y }
      : Number.isFinite(inlineX) && Number.isFinite(inlineY) ? { x: inlineX, y: inlineY }
        : { x: 50, y: 72 };
    if (area === 'villa' && room === 'living' && element.dataset.instance === 'renovation-sofa' && !placement) position = { x: 50, y: 67 };
    if (area === 'villa' && room === 'living' && element.dataset.instance === 'renovation-fireplace' && !placement) position = { x: 76, y: 48 };
    element.dataset.panoramaX = String(clampScenePosition(position.x));
    element.dataset.panoramaY = String(clampScenePosition(position.y));
    element.style.right = 'auto';
    element.style.bottom = 'auto';
  }
  const rug = area === 'villa' ? stage.querySelector('.renovated-rug') : null;
  if (rug) {
    rug.dataset.panoramaX = '50';
    rug.dataset.panoramaY = '82';
    rug.style.right = 'auto';
    rug.style.bottom = 'auto';
  }

  return (view, zoom) => {
    const rect = stage.getBoundingClientRect();
    const all = rug ? [...elements, rug] : elements;
    for (const element of all) {
      const projection = projectPanoramaPosition({
        x: Number(element.dataset.panoramaX),
        y: Number(element.dataset.panoramaY),
      }, view, zoom, rect.width, rect.height);
      if (!projection || !projection.visible) {
        element.style.visibility = 'hidden';
        continue;
      }
      element.style.visibility = 'visible';
      element.style.left = `${projection.x}px`;
      element.style.top = `${projection.y}px`;
      element.style.transform = `translate(-50%, -50%) scale(${projection.scale})`;
    }
  };
}

function shader(gl, type, source) {
  const result = gl.createShader(type);
  gl.shaderSource(result, source);
  gl.compileShader(result);
  if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(result);
    gl.deleteShader(result);
    throw new Error(message || 'Panorama-Shader konnte nicht erstellt werden.');
  }
  return result;
}

const VERTEX_SHADER = `
attribute vec2 aPosition;
varying vec2 vScreen;
void main() {
  vScreen = aPosition;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `
precision mediump float;
uniform sampler2D uPanorama;
uniform float uAspect;
uniform float uYaw;
uniform float uPitch;
uniform float uFov;
uniform float uWallpaper;
varying vec2 vScreen;
const float PI = 3.14159265358979323846;
const float LATITUDE_LIMIT = 1.3463968515;
void main() {
  float tangent = tan(uFov * 0.5);
  vec3 ray = normalize(vec3(vScreen.x * uAspect * tangent, vScreen.y * tangent, 1.0));
  float sy = sin(uYaw);
  float cy = cos(uYaw);
  float sp = sin(uPitch);
  float cp = cos(uPitch);
  vec3 right = vec3(cy, 0.0, -sy);
  vec3 up = vec3(-sy * sp, cp, -cy * sp);
  vec3 forward = vec3(sy * cp, sp, cy * cp);
  vec3 world = normalize(right * ray.x + up * ray.y + forward * ray.z);
  float u = fract(atan(world.x, world.z) / (2.0 * PI) + 0.5);
  float v = clamp(0.5 + asin(clamp(world.y, -1.0, 1.0)) / (2.0 * LATITUDE_LIMIT), 0.002, 0.998);
  vec4 color = texture2D(uPanorama, vec2(u, v));
  if (uWallpaper > 0.5) {
    vec3 tint = uWallpaper < 1.5 ? vec3(0.77, 0.91, 0.70) : vec3(1.0, 0.78, 0.76);
    float wallBand = 1.0 - smoothstep(0.28, 0.66, abs(world.y));
    color.rgb = mix(color.rgb, color.rgb * tint, wallBand * 0.38);
  }
  gl_FragColor = color;
}`;

export function createPanoramaViewer(canvas, source, initialView = {}, initialZoom = 1, wallpaper = '') {
  let view = normalizePanoramaView(initialView);
  let zoom = normalizeSceneZoom(initialZoom);
  let wallpaperVariant = wallpaper;
  const stage = canvas.parentElement;
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  let image = null;
  let sourceUrl = source;
  let imageLoadSequence = 0;
  let drawFrame = () => {};
  let uploadTexture = () => {};
  let fallback = false;
  let observer;
  let resizeHandler = () => {};

  const wallpaperCode = () => wallpaperVariant === 'sage' ? 1 : wallpaperVariant === 'rose' ? 2 : 0;
  const drawFallback = () => {
    if (!fallback || !image || !image.complete || !image.naturalWidth) return;
    const yawPosition = panoramaFallbackYawPosition(view.yaw, zoom);
    const zoomScale = `${Math.round(360 / panoramaFov(zoom) * 100)}% auto`;
    stage.style.backgroundImage = `url("${sourceUrl}")`;
    stage.style.backgroundSize = zoomScale;
    stage.style.backgroundPosition = `${yawPosition}% ${50 + view.pitch / 180 * 100}%`;
    stage.style.backgroundRepeat = 'repeat-x';
  };

  try {
    if (!gl) throw new Error('WebGL ist nicht verfügbar.');
    const program = gl.createProgram();
    gl.attachShader(program, shader(gl, gl.VERTEX_SHADER, VERTEX_SHADER));
    gl.attachShader(program, shader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || 'Panorama-Programm konnte nicht verknüpft werden.');
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const uniforms = {
      aspect: gl.getUniformLocation(program, 'uAspect'),
      yaw: gl.getUniformLocation(program, 'uYaw'),
      pitch: gl.getUniformLocation(program, 'uPitch'),
      fov: gl.getUniformLocation(program, 'uFov'),
      wallpaper: gl.getUniformLocation(program, 'uWallpaper'),
      panorama: gl.getUniformLocation(program, 'uPanorama'),
    };
    uploadTexture = () => {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    };
    drawFrame = () => {
      if (!image || !image.complete || !image.naturalWidth || !canvas.isConnected) return;
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(bounds.width * ratio));
      const height = Math.max(1, Math.round(bounds.height * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.useProgram(program);
      gl.uniform1f(uniforms.aspect, width / height);
      gl.uniform1f(uniforms.yaw, view.yaw * DEG);
      gl.uniform1f(uniforms.pitch, view.pitch * DEG);
      gl.uniform1f(uniforms.fov, panoramaFov(zoom) * DEG);
      gl.uniform1f(uniforms.wallpaper, wallpaperCode());
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(uniforms.panorama, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
  } catch {
    fallback = true;
    canvas.style.display = 'none';
    stage.classList.add('panorama-fallback');
  }

  if (typeof ResizeObserver === 'function') {
    observer = new ResizeObserver(() => {
      drawFrame();
      drawFallback();
      resizeHandler();
    });
    observer.observe(stage);
  }
  const loadImage = (nextSource, nextView, nextZoom, travelling = false) => {
    const sequence = ++imageLoadSequence;
    if (travelling) stage.classList.add('is-traveling');
    const nextImage = new Image();
    nextImage.onload = () => {
      if (sequence !== imageLoadSequence) return;
      image = nextImage;
      sourceUrl = nextSource;
      view = normalizePanoramaView(nextView);
      zoom = normalizeSceneZoom(nextZoom);
      if (!fallback) uploadTexture();
      drawFrame();
      drawFallback();
      resizeHandler();
      stage.classList.remove('is-traveling');
    };
    nextImage.onerror = () => {
      if (sequence !== imageLoadSequence) return;
      stage.classList.remove('is-traveling');
    };
    nextImage.src = nextSource;
  };
  loadImage(source, view, zoom);

  const setView = (nextView, nextZoom = zoom) => {
    view = normalizePanoramaView(nextView);
    zoom = normalizeSceneZoom(nextZoom);
    drawFrame();
    drawFallback();
  };
  const setSource = (nextSource, nextView = view, nextZoom = zoom) => {
    if (typeof nextSource !== 'string' || !nextSource) return;
    if (nextSource === sourceUrl && image?.complete) {
      imageLoadSequence += 1;
      stage.classList.remove('is-traveling');
      setView(nextView, nextZoom);
      return;
    }
    loadImage(nextSource, nextView, nextZoom, true);
  };
  const setWallpaper = (nextWallpaper) => {
    wallpaperVariant = nextWallpaper;
    drawFrame();
  };
  const setResizeHandler = (handler) => { resizeHandler = typeof handler === 'function' ? handler : () => {}; };
  const destroy = () => {
    imageLoadSequence += 1;
    observer?.disconnect();
    stage.classList.remove('is-traveling');
  };
  return { setView, setSource, setWallpaper, setResizeHandler, getView: () => ({ ...view }), getZoom: () => zoom, destroy };
}

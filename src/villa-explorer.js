import * as THREE from 'three';
import { moveVillaPosition, normalizeVillaWalk, villaRoomAtPosition, villaWalkObstacles, VILLA_PLAYER_RADIUS, VILLA_WALK_SPEED, VILLA_WORLD_ROOMS } from './villa-world.js';

const ROOM_HEIGHT = 3.25;
const WALL_THICKNESS = 0.16;
const DOOR_HEIGHT = 2.34;
const LOOK_SENSITIVITY = 0.004;
const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));

function makeMaterial(color, roughness = 0.86, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, ...extra });
}

function addBox(parent, dimensions, position, material, name = '') {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...dimensions), material);
  mesh.position.set(...position);
  mesh.name = name;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  parent.add(mesh);
  return mesh;
}

function makeWoodTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  context.fillStyle = '#b89066';
  context.fillRect(0, 0, 512, 512);
  const plankHeight = 64;
  for (let row = 0; row < 8; row += 1) {
    const offset = row % 2 ? -64 : 0;
    context.fillStyle = row % 3 === 0 ? '#c59c70' : row % 3 === 1 ? '#b88f64' : '#c09a70';
    context.fillRect(0, row * plankHeight, 512, plankHeight);
    context.strokeStyle = 'rgba(83, 53, 34, .44)';
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(0, row * plankHeight + 1.5);
    context.lineTo(512, row * plankHeight + 1.5);
    context.stroke();
    for (let column = -1; column < 3; column += 1) {
      const x = column * 192 + offset;
      context.strokeStyle = 'rgba(88, 57, 35, .42)';
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(x, row * plankHeight + 2);
      context.lineTo(x, (row + 1) * plankHeight - 2);
      context.stroke();
      context.strokeStyle = 'rgba(245, 220, 182, .22)';
      context.lineWidth = 1;
      for (let grain = 0; grain < 5; grain += 1) {
        const y = row * plankHeight + 9 + grain * 11;
        context.beginPath();
        context.moveTo(Math.max(0, x + 5), y);
        context.bezierCurveTo(x + 40, y - 3, x + 105, y + 3, Math.min(512, x + 182), y - 1);
        context.stroke();
      }
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

function segmentRanges(minimum, maximum, openings = []) {
  const sorted = openings
    .map(({ center, halfWidth }) => [center - halfWidth, center + halfWidth])
    .sort((first, second) => first[0] - second[0]);
  const result = [];
  let cursor = minimum;
  for (const [start, end] of sorted) {
    if (start > cursor) result.push([cursor, Math.min(start, maximum)]);
    cursor = Math.max(cursor, end);
  }
  if (cursor < maximum) result.push([cursor, maximum]);
  return result.filter(([start, end]) => end - start > 0.04);
}

function createRoomWallMaterial(roomId, wallpaper) {
  let color = 0xeee4d0;
  if (roomId === 'living' && wallpaper === 'sage') color = 0xd6e0c4;
  if (roomId === 'living' && wallpaper === 'rose') color = 0xecd2c8;
  if (roomId === 'kitchen') color = 0xe8e1ce;
  if (roomId === 'bedroom') color = 0xe2e0d3;
  if (roomId === 'hall') color = 0xe8dfcd;
  return makeMaterial(color, 0.98);
}

function addWall(scene, wall, material) {
  const openings = wall.openings || [];
  const segments = segmentRanges(wall.minimum, wall.maximum, openings);
  for (const [start, end] of segments) {
    const length = end - start;
    const midpoint = (start + end) / 2;
    const dimensions = wall.axis === 'z'
      ? [length, ROOM_HEIGHT, WALL_THICKNESS]
      : [WALL_THICKNESS, ROOM_HEIGHT, length];
    const position = wall.axis === 'z'
      ? [midpoint, ROOM_HEIGHT / 2, wall.coordinate]
      : [wall.coordinate, ROOM_HEIGHT / 2, midpoint];
    const mesh = addBox(scene, dimensions, position, material, `Villa wall ${wall.roomId}`);
    mesh.userData.isVillaWall = true;
    mesh.userData.roomId = wall.roomId;
  }
  for (const opening of openings) {
    const length = opening.halfWidth * 2;
    const dimensions = wall.axis === 'z'
      ? [length, ROOM_HEIGHT - DOOR_HEIGHT, WALL_THICKNESS]
      : [WALL_THICKNESS, ROOM_HEIGHT - DOOR_HEIGHT, length];
    const position = wall.axis === 'z'
      ? [opening.center, (ROOM_HEIGHT + DOOR_HEIGHT) / 2, wall.coordinate]
      : [wall.coordinate, (ROOM_HEIGHT + DOOR_HEIGHT) / 2, opening.center];
    const header = addBox(scene, dimensions, position, material, `Villa doorway header ${wall.roomId}`);
    header.userData.isVillaWall = true;
    header.userData.roomId = wall.roomId;
  }
}

function addDoorFrame(scene, axis, coordinate, center, halfWidth, side = 1) {
  const wood = makeMaterial(0x805b3e, 0.72);
  const trim = makeMaterial(0xc59b6a, 0.72);
  const width = halfWidth * 2;
  if (axis === 'x') {
    for (const z of [center - halfWidth, center + halfWidth]) {
      addBox(scene, [0.13, DOOR_HEIGHT, 0.13], [coordinate + side * 0.06, DOOR_HEIGHT / 2, z], wood, 'Door post');
    }
    addBox(scene, [0.15, 0.13, width + 0.14], [coordinate + side * 0.06, DOOR_HEIGHT + 0.03, center], trim, 'Door lintel trim');
  } else {
    for (const x of [center - halfWidth, center + halfWidth]) {
      addBox(scene, [0.13, DOOR_HEIGHT, 0.13], [x, DOOR_HEIGHT / 2, coordinate + side * 0.06], wood, 'Door post');
    }
    addBox(scene, [width + 0.14, 0.13, 0.15], [center, DOOR_HEIGHT + 0.03, coordinate + side * 0.06], trim, 'Door lintel trim');
  }
}

function addFloor(scene, room, woodTexture) {
  const width = room.xMax - room.xMin;
  const depth = room.zMax - room.zMin;
  const texture = woodTexture.clone();
  texture.repeat.set(width / 1.35, depth / 1.35);
  texture.needsUpdate = true;
  const floorMaterial = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.82 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set((room.xMin + room.xMax) / 2, 0, (room.zMin + room.zMax) / 2);
  scene.add(floor);
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    makeMaterial(room.id === 'bedroom' ? 0xf7f1e1 : 0xfff7e6, 0.99, { side: THREE.DoubleSide }),
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set((room.xMin + room.xMax) / 2, ROOM_HEIGHT, (room.zMin + room.zMax) / 2);
  scene.add(ceiling);
}

function addWindowAtZ(scene, x, z, width, height, facingRoom) {
  const frame = makeMaterial(0xf5ead4, 0.72);
  const glass = makeMaterial(0x9dc8c7, 0.32, { emissive: 0x365e64, emissiveIntensity: 0.16 });
  const side = facingRoom === 'north-side' ? 1 : -1;
  const surfaceZ = z + side * 0.105;
  addBox(scene, [width, height, 0.045], [x, 2.04, surfaceZ], glass, 'Window glass');
  for (const dx of [-width / 2, width / 2]) addBox(scene, [0.12, height + 0.18, 0.09], [x + dx, 2.04, surfaceZ + side * 0.035], frame, 'Window frame');
  for (const dy of [-height / 2, height / 2]) addBox(scene, [width + 0.12, 0.12, 0.09], [x, 2.04 + dy, surfaceZ + side * 0.035], frame, 'Window frame');
  addBox(scene, [0.09, height, 0.1], [x, 2.04, surfaceZ + side * 0.045], frame, 'Window mullion');
  addBox(scene, [width, 0.08, 0.1], [x, 2.04, surfaceZ + side * 0.045], frame, 'Window rail');
  addBox(scene, [width + 0.36, 0.12, 0.26], [x, 1.39, surfaceZ + side * 0.03], makeMaterial(0xa77d53, 0.72), 'Window sill');
}

function addRug(parent, width, depth, color = 0x946f5d) {
  const rug = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    makeMaterial(color, 0.98, { side: THREE.DoubleSide }),
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.y = 0.018;
  parent.add(rug);
  const border = new THREE.Mesh(
    new THREE.PlaneGeometry(width * 0.88, depth * 0.88),
    makeMaterial(color === 0x946f5d ? 0xc9a77d : 0xe6d1a2, 0.97, { side: THREE.DoubleSide }),
  );
  border.rotation.x = -Math.PI / 2;
  border.position.y = 0.021;
  parent.add(border);
  const inset = new THREE.Mesh(new THREE.PlaneGeometry(width * 0.78, depth * 0.78), makeMaterial(color, 0.98, { side: THREE.DoubleSide }));
  inset.rotation.x = -Math.PI / 2;
  inset.position.y = 0.024;
  parent.add(inset);
}

function addSofa(parent, color = 0x71805e) {
  const upholstery = makeMaterial(color, 0.97);
  const piping = makeMaterial(color === 0x536f86 ? 0x7894a7 : 0x91a279, 0.96);
  const wood = makeMaterial(0x72553d, 0.8);
  addBox(parent, [2.65, 0.42, 0.92], [0, 0.31, 0], wood, 'Sofa base');
  addBox(parent, [2.55, 0.42, 0.82], [0, 0.67, -0.02], upholstery, 'Sofa seat');
  addBox(parent, [2.66, 0.82, 0.27], [0, 0.93, 0.33], upholstery, 'Sofa back');
  for (const x of [-1.28, 1.28]) {
    addBox(parent, [0.24, 0.76, 0.94], [x, 0.66, 0.02], piping, 'Sofa arm');
    addBox(parent, [0.11, 0.16, 0.11], [x * 0.78, 0.1, 0], wood, 'Sofa foot');
  }
  for (const x of [-0.62, 0, 0.62]) addBox(parent, [0.67, 0.55, 0.16], [x, 0.94, 0.17], piping, 'Sofa cushion');
}

function addFireplace(parent, warm = false) {
  const stone = makeMaterial(0xc7b9a0, 0.93);
  const mantle = makeMaterial(0x79543a, 0.72);
  const dark = makeMaterial(0x342c25, 0.95);
  const ember = makeMaterial(0xff8b38, 0.35, { emissive: warm ? 0xff4c12 : 0x000000, emissiveIntensity: warm ? 1.25 : 0 });
  addBox(parent, [0.34, 1.48, 1.76], [0, 0.76, 0], stone, 'Fireplace surround');
  addBox(parent, [0.43, 0.18, 2.0], [0, 1.55, 0], mantle, 'Fireplace mantel');
  addBox(parent, [0.13, 0.77, 1.03], [0.2, 0.64, 0], dark, 'Fireplace opening');
  addBox(parent, [0.06, 0.16, 0.65], [0.12, 0.28, 0], ember, 'Fireplace hearth glow');
  if (warm) {
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.46, 7), ember);
    flame.position.set(0.02, 0.49, 0);
    parent.add(flame);
  }
}

function addPlant(parent, leafColor = 0x66865a) {
  const pot = makeMaterial(0xb87857, 0.92);
  const soil = makeMaterial(0x55402b, 0.99);
  const leaves = makeMaterial(leafColor, 0.96);
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.14, 0.36, 12), pot);
  bowl.position.y = 0.18;
  parent.add(bowl);
  const earth = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.035, 12), soil);
  earth.position.y = 0.37;
  parent.add(earth);
  for (let index = 0; index < 6; index += 1) {
    const angle = index * Math.PI / 3;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), leaves);
    leaf.scale.set(0.58, 1.15, 0.55);
    leaf.position.set(Math.cos(angle) * 0.19, 0.68 + (index % 2) * 0.09, Math.sin(angle) * 0.19);
    leaf.rotation.z = Math.cos(angle) * 0.25;
    parent.add(leaf);
  }
  const centerLeaf = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), leaves);
  centerLeaf.scale.set(0.62, 1.25, 0.62);
  centerLeaf.position.set(0, 0.88, 0);
  parent.add(centerLeaf);
  return parent;
}

function addBed(parent) {
  const wood = makeMaterial(0x815f42, 0.78);
  const linen = makeMaterial(0xf0e5cf, 0.98);
  const quilt = makeMaterial(0x9ea887, 0.98);
  addBox(parent, [2.7, 0.34, 3.7], [0, 0.33, 0], wood, 'Bed frame');
  addBox(parent, [2.55, 0.28, 3.45], [0, 0.61, -0.06], linen, 'Mattress');
  addBox(parent, [2.48, 0.17, 2.18], [0, 0.81, 0.52], quilt, 'Quilt');
  addBox(parent, [2.8, 1.13, 0.16], [0, 0.69, -1.86], wood, 'Headboard');
  for (const x of [-0.68, 0.68]) addBox(parent, [0.74, 0.13, 0.5], [x, 0.82, -1.23], linen, 'Pillow');
}

function addKitchen(parent) {
  const cabinet = makeMaterial(0xeee4d1, 0.85);
  const wood = makeMaterial(0x956a48, 0.76);
  const counter = makeMaterial(0x837c69, 0.47);
  const brass = makeMaterial(0xb9955e, 0.42, { metalness: 0.45 });
  for (let index = 0; index < 4; index += 1) {
    const z = -2.6 + index * 1.45;
    addBox(parent, [0.74, 1.05, 1.35], [3.45, 0.55, z], cabinet, 'Kitchen base cabinet');
    addBox(parent, [0.08, 0.64, 0.04], [3.06, 0.65, z], brass, 'Kitchen cabinet handle');
  }
  addBox(parent, [0.94, 0.15, 6.15], [3.35, 1.12, 0], counter, 'Kitchen counter');
  addBox(parent, [1.85, 0.96, 3.1], [7.8, 0.5, 0], cabinet, 'Kitchen run');
  addBox(parent, [1.98, 0.15, 3.18], [7.8, 1.04, 0], counter, 'Kitchen worktop');
  addBox(parent, [1.0, 0.1, 0.65], [7.78, 1.14, -0.48], makeMaterial(0x728c8a, 0.34, { metalness: 0.25 }), 'Kitchen sink');
  const island = new THREE.Group();
  addBox(island, [1.55, 0.88, 2.35], [0, 0.47, 0], wood, 'Kitchen island');
  addBox(island, [1.72, 0.12, 2.52], [0, 0.97, 0], counter, 'Kitchen island top');
  island.position.set(5.3, 0, 0);
  parent.add(island);
  const dining = new THREE.Group();
  addBox(dining, [1.65, 0.14, 1.15], [0, 0.91, 0], wood, 'Kitchen dining table');
  for (const x of [-0.67, 0.67]) for (const z of [-0.42, 0.42]) addBox(dining, [0.12, 0.84, 0.12], [x, 0.42, z], wood, 'Kitchen table leg');
  dining.position.set(8.35, 0, 2.1);
  parent.add(dining);
}

function addHallConsole(parent) {
  const wood = makeMaterial(0x805b3f, 0.78);
  const cream = makeMaterial(0xe7d9bd, 0.86);
  addBox(parent, [1.55, 0.16, 0.48], [0, 0.9, 1.42], wood, 'Hall console');
  addBox(parent, [0.11, 0.9, 0.11], [-0.62, 0.45, 1.42], wood, 'Hall console leg');
  addBox(parent, [0.11, 0.9, 0.11], [0.62, 0.45, 1.42], wood, 'Hall console leg');
  addBox(parent, [0.98, 1.05, 0.07], [0, 1.9, -1.82], cream, 'Hall mirror frame');
  addBox(parent, [0.76, 0.83, 0.035], [0, 1.9, -1.76], makeMaterial(0x9db7b4, 0.18, { metalness: 0.2 }), 'Hall mirror');
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.13, 0.12, 12), makeMaterial(0xb79a64, 0.7));
  bowl.position.set(0, 1.06, 1.42);
  parent.add(bowl);
}

function addDecorationModel(scene, placement, roomId) {
  const group = new THREE.Group();
  const room = VILLA_WORLD_ROOMS.find(({ id }) => id === roomId) || VILLA_WORLD_ROOMS[0];
  const xRatio = (clamp(Number(placement.x) || 50, 4, 96) - 4) / 92;
  const zRatio = (clamp(Number(placement.y) || 72, 4, 96) - 4) / 92;
  const x = room.xMin + 0.65 + xRatio * Math.max(0.7, room.xMax - room.xMin - 1.3);
  const z = room.zMin + 0.65 + zRatio * Math.max(0.7, room.zMax - room.zMin - 1.3);
  group.position.set(x, 0, z);
  group.userData.movableInstance = placement.instance;
  group.userData.decorationKey = placement.key;
  group.userData.roomId = roomId;
  const key = placement.key || '';
  if (key.includes('sofa')) addSofa(group, 0x71805e);
  else if (key.includes('rug')) addRug(group, 1.8, 1.25, 0x9b755e);
  else if (key.includes('fireplace')) addFireplace(group, true);
  else if (key.includes('curtains')) {
    const fabric = makeMaterial(0x8c9b76, 0.98);
    addBox(group, [0.48, 2.15, 0.13], [-0.31, 1.96, 0], fabric, 'Curtain');
    addBox(group, [0.48, 2.15, 0.13], [0.31, 1.96, 0], fabric, 'Curtain');
  } else if (key.includes('frame')) {
    addBox(group, [0.95, 0.78, 0.09], [0, 1.85, 0], makeMaterial(0x805b3f, 0.8), 'Wall picture frame');
    addBox(group, [0.74, 0.57, 0.045], [0, 1.85, 0.06], makeMaterial(0x91a678, 0.9), 'Wall picture');
  } else addPlant(group, key.includes('sunflower') ? 0x97a84f : 0x678960);
  const mark = (object) => {
    object.userData.villaMovableRoot = group;
    for (const child of object.children) mark(child);
  };
  mark(group);
  scene.add(group);
  return group;
}

function addVillaArchitecture(scene, save) {
  const woodTexture = makeWoodTexture();
  const wallpaper = save.renovations?.wallpaper?.variant || '';
  for (const room of VILLA_WORLD_ROOMS) addFloor(scene, room, woodTexture);

  const walls = [
    { axis: 'x', coordinate: -10, minimum: -4, maximum: 4, roomId: 'living' },
    { axis: 'z', coordinate: -4, minimum: -10, maximum: -2, roomId: 'living' },
    { axis: 'z', coordinate: 4, minimum: -10, maximum: -2, roomId: 'living' },
    { axis: 'x', coordinate: -2, minimum: -4, maximum: 4, roomId: 'living', openings: [{ center: 0, halfWidth: 1.02 }] },
    { axis: 'x', coordinate: 2, minimum: -4, maximum: 4, roomId: 'kitchen', openings: [{ center: 0, halfWidth: 1.02 }] },
    { axis: 'x', coordinate: 10, minimum: -4, maximum: 4, roomId: 'kitchen' },
    { axis: 'z', coordinate: -4, minimum: 2, maximum: 10, roomId: 'kitchen' },
    { axis: 'z', coordinate: 4, minimum: 2, maximum: 10, roomId: 'kitchen' },
    { axis: 'z', coordinate: 2, minimum: -2, maximum: 2, roomId: 'hall' },
    { axis: 'z', coordinate: -2, minimum: -2, maximum: 2, roomId: 'bedroom', openings: [{ center: 0, halfWidth: 1.02 }] },
    { axis: 'x', coordinate: -2, minimum: -9, maximum: -2, roomId: 'bedroom' },
    { axis: 'x', coordinate: 2, minimum: -9, maximum: -2, roomId: 'bedroom' },
    { axis: 'z', coordinate: -9, minimum: -2, maximum: 2, roomId: 'bedroom' },
  ];
  for (const wall of walls) addWall(scene, wall, createRoomWallMaterial(wall.roomId, wallpaper));

  addDoorFrame(scene, 'x', -2, 0, 1.02, 1);
  addDoorFrame(scene, 'x', 2, 0, 1.02, -1);
  addDoorFrame(scene, 'z', -2, 0, 1.02, 1);
  addWindowAtZ(scene, -6.2, -4, 2.3, 1.32, 'north-side');
  addWindowAtZ(scene, 6.2, 4, 2.4, 1.24, 'south-side');
  addWindowAtZ(scene, 0, -9, 1.65, 1.1, 'north-side');

  const trim = makeMaterial(0xd7c5a5, 0.83);
  for (const room of VILLA_WORLD_ROOMS) {
    const width = room.xMax - room.xMin;
    const depth = room.zMax - room.zMin;
    addBox(scene, [width - 0.08, 0.09, depth - 0.08], [(room.xMin + room.xMax) / 2, 0.08, (room.zMin + room.zMax) / 2], trim, 'Room skirting base');
  }

  const livingRug = new THREE.Group();
  livingRug.position.set(-6.2, 0, -0.45);
  addRug(livingRug, 3.0, 2.5, save.renovations?.sofa ? 0x8f705d : 0xa48768);
  scene.add(livingRug);
  if (save.renovations?.sofa) {
    const sofa = new THREE.Group();
    sofa.position.set(-6.2, 0, 1.25);
    addSofa(sofa, save.renovations.sofa.variant === 'blue' ? 0x536f86 : 0x71805e);
    scene.add(sofa);
    const table = new THREE.Group();
    const tableWood = makeMaterial(0x845f41, 0.77);
    addBox(table, [1.25, 0.12, 0.72], [0, 0.51, 0], tableWood, 'Coffee table');
    for (const x of [-0.48, 0.48]) for (const z of [-0.22, 0.22]) addBox(table, [0.08, 0.48, 0.08], [x, 0.24, z], tableWood, 'Coffee table leg');
    table.position.set(-6.2, 0, -0.6);
    scene.add(table);
  }
  if (save.renovations?.fireplace) {
    const fireplace = new THREE.Group();
    fireplace.position.set(-9.78, 0, 0.05);
    fireplace.rotation.y = Math.PI / 2;
    addFireplace(fireplace, save.renovations.fireplace.variant === 'warm');
    scene.add(fireplace);
  }

  const hall = new THREE.Group();
  addHallConsole(hall);
  scene.add(hall);
  const kitchen = new THREE.Group();
  addKitchen(kitchen);
  scene.add(kitchen);
  const bedroom = new THREE.Group();
  addBed(bedroom);
  bedroom.position.set(0, 0, -6.25);
  scene.add(bedroom);
  const bedside = makeMaterial(0x8e6848, 0.78);
  for (const x of [-1.5, 1.5]) {
    addBox(scene, [0.62, 0.7, 0.58], [x, 0.35, -7.2], bedside, 'Bedside cabinet');
    addBox(scene, [0.68, 0.09, 0.64], [x, 0.73, -7.2], makeMaterial(0xd6c49f, 0.78), 'Bedside top');
  }
  const bedroomPlant = new THREE.Group();
  addPlant(bedroomPlant, 0x77915f);
  bedroomPlant.position.set(-0.95, 0, -3.1);
  scene.add(bedroomPlant);
  for (const placement of save.decorations?.villa || []) {
    const roomId = VILLA_WORLD_ROOMS.some(({ id }) => id === placement.room) ? placement.room : 'living';
    addDecorationModel(scene, placement, roomId);
  }
  woodTexture.dispose();
}

function createJoystick(parent, label) {
  const joystick = document.createElement('div');
  joystick.className = 'villa-joystick';
  joystick.setAttribute('role', 'application');
  joystick.setAttribute('aria-label', label);
  joystick.innerHTML = '<span class="villa-joystick-ring" aria-hidden="true"></span><span class="villa-joystick-knob" aria-hidden="true"></span>';
  parent.appendChild(joystick);
  return { joystick, knob: joystick.querySelector('.villa-joystick-knob') };
}

export function createVillaExplorer(host, save, { labels = {}, activePlacement = null, onRoomChange, onWalkChange, onDecorationMove, onWallpaperAtWall } = {}) {
  if (!host) return null;
  host.classList.add('villa-explorer');
  host.replaceChildren();
  const canvas = document.createElement('canvas');
  canvas.className = 'villa-3d-canvas';
  canvas.setAttribute('aria-label', labels.scene || 'Begehbare 3D-Ansicht der Villa');
  const hint = document.createElement('div');
  hint.className = 'villa-walk-hint';
  hint.textContent = labels.hint || 'Joystick links: gehen · rechts ziehen: umsehen';
  host.append(canvas, hint);
  const { joystick, knob } = createJoystick(host, labels.joystick || 'Villa bewegen');

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'low-power' });
  } catch (error) {
    host.classList.add('villa-explorer-unavailable');
    hint.textContent = labels.unavailable || '3D ist auf diesem Gerät nicht verfügbar.';
    console.warn('Die 3D-Villa konnte nicht gestartet werden.', error);
    return { destroy() { host.classList.remove('villa-explorer'); } };
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x857c69);
  scene.fog = new THREE.Fog(0x857c69, 17, 34);
  const camera = new THREE.PerspectiveCamera(67, 1, 0.08, 70);
  const walkObstacles = villaWalkObstacles(save);
  let walk = normalizeVillaWalk(save.villaWalk, save.villaRoom, save);
  let activeRoom = villaRoomAtPosition(walk.x, walk.z) || 'living';
  camera.position.set(walk.x, 1.62, walk.z);
  camera.rotation.order = 'YXZ';
  camera.rotation.set(walk.pitch, walk.yaw, 0);

  scene.add(new THREE.HemisphereLight(0xfff2dd, 0x75644f, 2.25));
  const sunlight = new THREE.DirectionalLight(0xffe2bc, 2.1);
  sunlight.position.set(-3, 8, 4);
  scene.add(sunlight);
  const livingFill = new THREE.PointLight(0xffd9ad, 32, 13, 1.8);
  livingFill.position.set(-5.2, 2.72, -0.4);
  scene.add(livingFill);
  const kitchenFill = new THREE.PointLight(0xffedcc, 24, 11, 1.8);
  kitchenFill.position.set(6.1, 2.65, -0.3);
  scene.add(kitchenFill);
  addVillaArchitecture(scene, save);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(Math.max(1, host.clientWidth), Math.max(1, host.clientHeight), false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const movement = { x: 0, y: 0 };
  const pressed = new Set();
  const pointerModes = new Map();
  let joystickPointer = null;
  let lastSavedAt = 0;
  let lastPersisted = { ...walk };
  let frame = 0;
  let previousFrameAt = 0;
  let destroyed = false;
  let activeDrag = null;

  const setCamera = () => {
    camera.position.set(walk.x, 1.62, walk.z);
    camera.rotation.set(walk.pitch, walk.yaw, 0);
    camera.updateMatrixWorld();
  };

  const resize = () => {
    if (destroyed) return;
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  resizeObserver?.observe(host);
  window.addEventListener('resize', resize);

  const saveWalk = (force = false) => {
    const now = performance.now();
    const changed = Math.abs(lastPersisted.x - walk.x) > 0.02
      || Math.abs(lastPersisted.z - walk.z) > 0.02
      || Math.abs(lastPersisted.yaw - walk.yaw) > 0.005
      || Math.abs(lastPersisted.pitch - walk.pitch) > 0.005;
    if (!changed || (!force && now - lastSavedAt < 1200)) return;
    lastPersisted = { ...walk };
    lastSavedAt = now;
    onWalkChange?.({ ...walk });
  };

  const updateJoystick = (event) => {
    const rect = joystick.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const maxRadius = Math.max(20, rect.width * 0.32);
    const dx = event.clientX - centerX;
    const dy = event.clientY - centerY;
    const length = Math.hypot(dx, dy);
    const scale = length > maxRadius ? maxRadius / length : 1;
    const knobX = dx * scale;
    const knobY = dy * scale;
    movement.x = clamp(knobX / maxRadius, -1, 1);
    movement.y = clamp(knobY / maxRadius, -1, 1);
    knob.style.transform = `translate(${knobX}px, ${knobY}px)`;
  };
  const resetJoystick = () => {
    movement.x = 0;
    movement.y = 0;
    joystickPointer = null;
    knob.style.transform = 'translate(0, 0)';
  };
  const onJoystickDown = (event) => {
    event.preventDefault();
    if (joystickPointer !== null) return;
    joystickPointer = event.pointerId;
    joystick.setPointerCapture?.(event.pointerId);
    updateJoystick(event);
  };
  const onJoystickMove = (event) => {
    if (event.pointerId === joystickPointer) updateJoystick(event);
  };
  const onJoystickUp = (event) => {
    if (event.pointerId === joystickPointer) resetJoystick();
  };
  joystick.addEventListener('pointerdown', onJoystickDown);
  joystick.addEventListener('pointermove', onJoystickMove);
  joystick.addEventListener('pointerup', onJoystickUp);
  joystick.addEventListener('pointercancel', onJoystickUp);

  const setPointerRay = (event) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    return raycaster.intersectObjects(scene.children, true);
  };
  const findMovableRoot = (object) => {
    let current = object;
    while (current) {
      if (current.userData?.movableInstance) return current;
      current = current.parent;
    }
    return null;
  };
  const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.02);
  const dragPoint = new THREE.Vector3();
  const onCanvasDown = (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    event.preventDefault();
    setCamera();
    const hits = setPointerRay(event);
    const movable = hits.map(({ object }) => findMovableRoot(object)).find(Boolean);
    if (movable) {
      activeDrag = { group: movable, roomId: movable.userData.roomId };
      pointerModes.set(event.pointerId, { mode: 'decoration', x: event.clientX, y: event.clientY, moved: false });
    } else if (activePlacement?.type === 'wallpaper' && activeRoom === 'living' && hits.some(({ object }) => object.userData?.isVillaWall)) {
      pointerModes.set(event.pointerId, { mode: 'wallpaper', variant: activePlacement.variant, x: event.clientX, y: event.clientY, moved: false });
    } else {
      pointerModes.set(event.pointerId, { mode: 'look', x: event.clientX, y: event.clientY });
    }
    canvas.setPointerCapture?.(event.pointerId);
  };
  const onCanvasMove = (event) => {
    const state = pointerModes.get(event.pointerId);
    if (!state) return;
    event.preventDefault();
    if (state.mode === 'look') {
      const dx = event.clientX - state.x;
      const dy = event.clientY - state.y;
      walk.yaw -= dx * LOOK_SENSITIVITY;
      walk.pitch = clamp(walk.pitch - dy * LOOK_SENSITIVITY, -0.82, 0.82);
      state.x = event.clientX;
      state.y = event.clientY;
      setCamera();
    } else if (state.mode === 'decoration' && activeDrag) {
      if (Math.hypot(event.clientX - state.x, event.clientY - state.y) > 3) state.moved = true;
      setPointerRay(event);
      if (raycaster.ray.intersectPlane(floorPlane, dragPoint)) {
        const room = VILLA_WORLD_ROOMS.find(({ id }) => id === activeDrag.roomId) || VILLA_WORLD_ROOMS[0];
        activeDrag.group.position.x = clamp(dragPoint.x, room.xMin + VILLA_PLAYER_RADIUS + 0.15, room.xMax - VILLA_PLAYER_RADIUS - 0.15);
        activeDrag.group.position.z = clamp(dragPoint.z, room.zMin + VILLA_PLAYER_RADIUS + 0.15, room.zMax - VILLA_PLAYER_RADIUS - 0.15);
      }
    } else if (state.mode === 'wallpaper' && Math.hypot(event.clientX - state.x, event.clientY - state.y) > 8) {
      state.moved = true;
    }
  };
  const onCanvasUp = (event) => {
    const state = pointerModes.get(event.pointerId);
    if (!state) return;
    pointerModes.delete(event.pointerId);
    if (state.mode === 'decoration' && activeDrag) {
      const { group, roomId } = activeDrag;
      activeDrag = null;
      const room = VILLA_WORLD_ROOMS.find(({ id }) => id === roomId) || VILLA_WORLD_ROOMS[0];
      const x = 4 + ((group.position.x - room.xMin - 0.65) / Math.max(0.7, room.xMax - room.xMin - 1.3)) * 92;
      const y = 4 + ((group.position.z - room.zMin - 0.65) / Math.max(0.7, room.zMax - room.zMin - 1.3)) * 92;
      onDecorationMove?.({ instance: group.userData.movableInstance, key: group.userData.decorationKey, room: roomId, x: clamp(x, 4, 96), y: clamp(y, 4, 96) });
    } else if (state.mode === 'wallpaper' && !state.moved) {
      onWallpaperAtWall?.(state.variant);
    }
    saveWalk(true);
  };
  canvas.addEventListener('pointerdown', onCanvasDown);
  canvas.addEventListener('pointermove', onCanvasMove);
  canvas.addEventListener('pointerup', onCanvasUp);
  canvas.addEventListener('pointercancel', onCanvasUp);

  const keyNames = new Set(['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift']);
  const onKeyDown = (event) => {
    const key = event.key.toLowerCase();
    if (!keyNames.has(key)) return;
    if (event.target?.matches?.('input, textarea, select, button')) return;
    pressed.add(key);
    event.preventDefault();
  };
  const onKeyUp = (event) => pressed.delete(event.key.toLowerCase());
  const onBlur = () => { pressed.clear(); resetJoystick(); };
  window.addEventListener('keydown', onKeyDown, { passive: false });
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);

  const frameLoop = (now) => {
    if (destroyed) return;
    frame = window.requestAnimationFrame(frameLoop);
    const delta = previousFrameAt ? Math.min(0.05, (now - previousFrameAt) / 1000) : 0;
    previousFrameAt = now;
    const forwardKeys = Number(pressed.has('w') || pressed.has('arrowup')) - Number(pressed.has('s') || pressed.has('arrowdown'));
    const strafeKeys = Number(pressed.has('d') || pressed.has('arrowright')) - Number(pressed.has('a') || pressed.has('arrowleft'));
    const forward = clamp(-movement.y + forwardKeys, -1, 1);
    const strafe = clamp(movement.x + strafeKeys, -1, 1);
    const magnitude = Math.hypot(forward, strafe);
    if (magnitude > 0.01 && delta > 0) {
      const norm = Math.min(1, magnitude);
      const speed = VILLA_WALK_SPEED * (pressed.has('shift') ? 1.65 : 1) * norm * delta;
      const forwardX = -Math.sin(walk.yaw);
      const forwardZ = -Math.cos(walk.yaw);
      const rightX = Math.cos(walk.yaw);
      const rightZ = -Math.sin(walk.yaw);
      const dx = (forwardX * forward + rightX * strafe) * speed / magnitude;
      const dz = (forwardZ * forward + rightZ * strafe) * speed / magnitude;
      const next = moveVillaPosition(walk, dx, dz, VILLA_PLAYER_RADIUS, walkObstacles);
      walk.x = next.x;
      walk.z = next.z;
      const nextRoom = villaRoomAtPosition(walk.x, walk.z) || activeRoom;
      if (nextRoom !== activeRoom) {
        activeRoom = nextRoom;
        onRoomChange?.(activeRoom);
      }
      setCamera();
      saveWalk(false);
    }
    renderer.render(scene, camera);
  };
  frame = window.requestAnimationFrame(frameLoop);

  return {
    getWalk: () => ({ ...walk }),
    destroy() {
      if (destroyed) return;
      destroyed = true;
      saveWalk(true);
      window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      joystick.removeEventListener('pointerdown', onJoystickDown);
      joystick.removeEventListener('pointermove', onJoystickMove);
      joystick.removeEventListener('pointerup', onJoystickUp);
      joystick.removeEventListener('pointercancel', onJoystickUp);
      canvas.removeEventListener('pointerdown', onCanvasDown);
      canvas.removeEventListener('pointermove', onCanvasMove);
      canvas.removeEventListener('pointerup', onCanvasUp);
      canvas.removeEventListener('pointercancel', onCanvasUp);
      renderer.dispose();
      scene.traverse((object) => {
        object.geometry?.dispose?.();
        const disposeMaterial = (material) => {
          material.map?.dispose?.();
          material.dispose?.();
        };
        if (Array.isArray(object.material)) object.material.forEach(disposeMaterial);
        else if (object.material) disposeMaterial(object.material);
      });
      host.classList.remove('villa-explorer', 'villa-explorer-unavailable');
      host.replaceChildren();
    },
  };
}

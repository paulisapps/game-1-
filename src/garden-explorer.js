import * as THREE from 'three';
import {
  canGardenWalk,
  gardenPointFromStored,
  gardenPointToStored,
  gardenWalkObstacles,
  moveGardenPosition,
  normalizeGardenWalk,
  GARDEN_BOUNDS,
  GARDEN_DECORATION_BOUNDS,
  GARDEN_PLAYER_RADIUS,
  GARDEN_WALK_SPEED,
} from './garden-world.js';

const LOOK_SENSITIVITY = 0.004;
const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));
const material = (color, roughness = 0.88, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });

function addBox(parent, size, position, surface, name = '') {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), surface);
  mesh.position.set(...position);
  mesh.name = name;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  parent.add(mesh);
  return mesh;
}

function makeGrassTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  const gradient = context.createLinearGradient(0, 0, 512, 512);
  gradient.addColorStop(0, '#77915a');
  gradient.addColorStop(0.5, '#839b62');
  gradient.addColorStop(1, '#718851');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 512, 512);
  let seed = 113;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let index = 0; index < 4800; index += 1) {
    const x = random() * 512;
    const y = random() * 512;
    const shade = random() > 0.52 ? 'rgba(224, 230, 171, .16)' : 'rgba(36, 58, 31, .16)';
    context.strokeStyle = shade;
    context.lineWidth = 1 + random() * 1.8;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x + (random() - 0.5) * 4, y - 3 - random() * 6);
    context.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(7, 7);
  texture.anisotropy = 4;
  return texture;
}

function addGround(scene) {
  const grassTexture = makeGrassTexture();
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(GARDEN_BOUNDS.xMax - GARDEN_BOUNDS.xMin, GARDEN_BOUNDS.zMax - GARDEN_BOUNDS.zMin),
    new THREE.MeshStandardMaterial({ map: grassTexture, roughness: 1 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -0.025, (GARDEN_BOUNDS.zMin + GARDEN_BOUNDS.zMax) / 2);
  ground.name = 'Garden lawn';
  scene.add(ground);
}

function addFence(scene) {
  const wood = material(0x71583b, 0.9);
  const paleWood = material(0xb5986e, 0.82);
  const hedge = material(0x536b42, 0.96);
  const minX = -17.82;
  const maxX = 17.82;
  const minZ = -13.8;
  const maxZ = 17.8;

  for (const z of [minZ, maxZ]) {
    const isFront = z === maxZ;
    const posts = [];
    for (let x = minX; x <= maxX; x += 2.15) {
      if (isFront && Math.abs(x) < 2.1) continue;
      posts.push(x);
    }
    for (const x of posts) {
      addBox(scene, [0.17, 1.32, 0.17], [x, 0.66, z], wood, 'Garden fence post');
      addBox(scene, [0.26, 0.13, 0.26], [x, 1.37, z], paleWood, 'Fence post cap');
    }
    const spans = isFront ? [[minX, -2.2], [2.2, maxX]] : [[minX, maxX]];
    for (const [start, end] of spans) {
      addBox(scene, [end - start, 0.14, 0.14], [(start + end) / 2, 0.48, z], paleWood, 'Garden fence rail');
      addBox(scene, [end - start, 0.14, 0.14], [(start + end) / 2, 1.05, z], paleWood, 'Garden fence rail');
    }
  }
  for (const x of [minX, maxX]) {
    const length = maxZ - minZ;
    addBox(scene, [0.14, 0.14, length], [x, 0.48, (minZ + maxZ) / 2], paleWood, 'Garden fence rail');
    addBox(scene, [0.14, 0.14, length], [x, 1.05, (minZ + maxZ) / 2], paleWood, 'Garden fence rail');
    for (let z = minZ; z <= maxZ; z += 2.15) addBox(scene, [0.17, 1.32, 0.17], [x, 0.66, z], wood, 'Garden fence post');
  }

  const hedgeWidth = maxX - minX - 1;
  const hedgeDepth = maxZ - minZ - 1;
  const hedgeHalf = hedgeWidth / 2;
  for (const [x, z, width, depth] of [
    [0, minZ + 0.48, hedgeWidth, 0.76],
    [(-hedgeHalf - 2.2) / 2, maxZ - 0.48, hedgeHalf - 2.2, 0.76],
    [(hedgeHalf + 2.2) / 2, maxZ - 0.48, hedgeHalf - 2.2, 0.76],
    [minX + 0.48, 1.7, 0.76, hedgeDepth],
    [maxX - 0.48, 1.7, 0.76, hedgeDepth],
  ]) {
    const base = addBox(scene, [width, 0.95, depth], [x, 0.47, z], hedge, 'Trimmed garden hedge');
    base.scale.y = 1;
    for (let i = 0; i < Math.floor(width / 1.05); i += 1) {
      const bx = x - width / 2 + 0.55 + i * 1.05;
      const bz = z - depth / 2 + 0.55 + i * 1.05;
      if (width > depth) {
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 6), hedge);
        leaf.scale.set(1.15, 0.8, 1.2);
        leaf.position.set(bx, 0.88, z + (i % 2 ? 0.12 : -0.12));
        scene.add(leaf);
      } else {
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 6), hedge);
        leaf.scale.set(1.2, 0.8, 1.15);
        leaf.position.set(x + (i % 2 ? 0.12 : -0.12), 0.88, bz);
        scene.add(leaf);
      }
    }
  }
  return { wood, paleWood };
}

function addHouse(scene) {
  const plaster = material(0xe1d4bd, 0.95);
  const trim = material(0xf1e8d7, 0.82);
  const roof = material(0x754c39, 0.91);
  const roofLight = material(0x8d5d43, 0.88);
  const door = material(0x604833, 0.84);
  const glass = material(0x8bb4b0, 0.3, { emissive: 0x294c4e, emissiveIntensity: 0.18 });
  addBox(scene, [18, 7.2, 6.3], [0, 3.6, -17.25], plaster, 'Villa garden facade');
  addBox(scene, [18.5, 0.28, 6.7], [0, 6.05, -17.2], roofLight, 'Roof eaves');
  const roofLeft = addBox(scene, [9.9, 0.34, 7.2], [-4.35, 7.22, -17.22], roof, 'Pitched roof left');
  roofLeft.rotation.z = 0.39;
  const roofRight = addBox(scene, [9.9, 0.34, 7.2], [4.35, 7.22, -17.22], roof, 'Pitched roof right');
  roofRight.rotation.z = -0.39;
  addBox(scene, [0.42, 0.3, 7.4], [0, 8.95, -17.22], roofLight, 'Roof ridge');

  for (const x of [-6.1, -2.75, 2.75, 6.1]) {
    addBox(scene, [2.0, 1.82, 0.14], [x, 3.65, -14.04], trim, 'Facade window surround');
    addBox(scene, [1.66, 1.48, 0.08], [x, 3.65, -13.94], glass, 'Garden window');
    addBox(scene, [0.1, 1.5, 0.12], [x, 3.65, -13.87], trim, 'Window mullion');
    addBox(scene, [2.05, 0.11, 0.2], [x, 2.74, -13.9], trim, 'Window sill');
  }
  addBox(scene, [2.1, 3.1, 0.22], [0, 1.56, -13.9], trim, 'Garden entrance trim');
  addBox(scene, [1.72, 2.82, 0.1], [0, 1.46, -13.74], door, 'Garden entrance door');
  addBox(scene, [0.1, 0.38, 0.12], [0.58, 1.43, -13.65], material(0xc1a05d, 0.5, { metalness: 0.45 }), 'Door handle');

  const deck = material(0xa7794c, 0.86);
  const decking = addBox(scene, [13.5, 0.16, 4.7], [0, 0.08, -11.6], deck, 'Terrace deck');
  decking.receiveShadow = false;
  for (let x = -6.2; x <= 6.2; x += 0.62) addBox(scene, [0.035, 0.01, 4.45], [x, 0.166, -11.6], material(0x604732, 0.9), 'Deck board seam');
  const steps = material(0xb3a28a, 0.92);
  for (let level = 0; level < 3; level += 1) {
    addBox(scene, [4.0 - level * 0.4, 0.13, 0.55], [0, 0.065 + level * 0.13, -9.0 + level * 0.48], steps, 'Terrace step');
  }
}

function addPath(scene, save) {
  const repaired = Boolean(save.renovations?.path);
  const stone = repaired
    ? save.renovations.path.variant === 'amber' ? material(0xb79664, 0.92) : material(0x7a806a, 0.96)
    : material(0x9a8b6d, 0.98);
  const grout = material(0x586342, 1);
  addBox(scene, [3.15, 0.045, 26.5], [0, 0.018, 3.2], grout, 'Garden path bed');
  for (let row = 0; row < 28; row += 1) {
    const z = -9.6 + row * 0.93;
    const stagger = row % 2 ? 0.22 : -0.22;
    for (let column = 0; column < 3; column += 1) {
      const x = -0.92 + column * 0.92 + stagger;
      const variation = ((row + column) % 3) * 0.04;
      const paver = addBox(scene, [0.78, 0.1, 0.78], [x, 0.09, z], stone, repaired ? 'Garden stepping stone' : 'Old garden stepping stone');
      paver.rotation.y = ((row * 7 + column * 3) % 5) * 0.035;
      if (!repaired && (row + column) % 4 === 0) {
        const moss = new THREE.Mesh(new THREE.SphereGeometry(0.13 + variation, 8, 5), material(0x63734c, 1));
        moss.scale.set(1.2, 0.2, 0.7);
        moss.position.set(x + 0.1, 0.15, z + 0.18);
        scene.add(moss);
      }
    }
  }
  if (repaired) {
    const edge = save.renovations.path.variant === 'amber' ? 0xb59a69 : 0x6e7658;
    for (const x of [-1.73, 1.73]) {
      const strip = addBox(scene, [0.1, 0.075, 25.7], [x, 0.035, 3.2], material(edge, 0.98), 'Restored garden path border');
      strip.receiveShadow = false;
    }
  }
}

function addTree(parent, style = 'oak') {
  const group = new THREE.Group();
  const trunk = material(style === 'cherry' ? 0x72533b : 0x715238, 0.98);
  const leaves = material(style === 'cherry' ? 0xc47a80 : 0x597748, 0.98);
  const lightLeaves = material(style === 'cherry' ? 0xe4a3a2 : 0x829a59, 0.98);
  const trunkMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 3.15, 8), trunk);
  trunkMesh.position.y = 1.56;
  group.add(trunkMesh);
  const branchMaterial = trunk;
  for (const [x, y, z, length, angle] of [[-0.63, 2.42, 0, 1.55, -0.47], [0.62, 2.56, 0.16, 1.4, 0.48], [0.1, 2.9, -0.3, 1.5, 0.2]]) {
    const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.18, length, 6), branchMaterial);
    branch.position.set(x * 0.55, y, z);
    branch.rotation.z = angle;
    group.add(branch);
  }
  const crown = style === 'cherry'
    ? [[0, 4.1, 0, 1.35], [-0.95, 3.67, 0.12, 0.87], [0.93, 3.76, -0.12, 0.92], [-0.48, 4.55, -0.22, 0.86], [0.53, 4.5, 0.26, 0.89], [0.12, 3.35, 0.62, 0.76]]
    : [[0, 4.25, 0, 1.45], [-0.98, 3.7, 0.12, 0.95], [0.98, 3.77, -0.12, 0.95], [-0.45, 4.77, -0.18, 0.92], [0.48, 4.76, 0.21, 0.9], [0.08, 3.4, 0.64, 0.83]];
  crown.forEach(([x, y, z, scale], index) => {
    const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(scale, 1), index % 3 === 0 ? lightLeaves : leaves);
    mesh.position.set(x, y, z);
    mesh.scale.set(1.05, 0.94, 0.94);
    group.add(mesh);
  });
  if (style === 'cherry') {
    for (let i = 0; i < 16; i += 1) {
      const angle = i * 2.399;
      const flower = new THREE.Mesh(new THREE.SphereGeometry(0.105, 6, 5), material(i % 2 ? 0xf0c7c2 : 0xf7ded5, 0.95));
      flower.position.set(Math.cos(angle) * (0.46 + (i % 3) * 0.18), 3.62 + (i % 5) * 0.2, Math.sin(angle) * 0.56);
      group.add(flower);
    }
  }
  parent.add(group);
  return group;
}

function addBush(parent, scale = 1) {
  const group = new THREE.Group();
  const shades = [0x4f6c3e, 0x68804a, 0x7b9154];
  for (let i = 0; i < 7; i += 1) {
    const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(0.58 * scale, 1), material(shades[i % shades.length], 0.99));
    const angle = i * Math.PI * 2 / 7;
    blob.position.set(Math.cos(angle) * 0.48 * scale, 0.45 * scale + (i % 3) * 0.14, Math.sin(angle) * 0.42 * scale);
    blob.scale.set(1.1, 0.8, 0.95);
    group.add(blob);
  }
  parent.add(group);
  return group;
}

function addFlowerPatch(parent, flowerKind = 'wild', scale = 1) {
  const group = new THREE.Group();
  const colors = flowerKind === 'sunflower'
    ? [0xe6b93c, 0xf1cc50, 0xdca02d]
    : [0xd58b99, 0xf1d3c7, 0x9c9abe, 0xe7bc6b, 0xf4ead6];
  const stem = material(0x4e7041, 0.99);
  for (let index = 0; index < 22; index += 1) {
    const angle = index * 2.399;
    const radius = Math.sqrt((index + 0.5) / 22) * 1.35 * scale;
    const height = (flowerKind === 'sunflower' ? 0.78 : 0.43) + (index % 5) * (flowerKind === 'sunflower' ? 0.1 : 0.055);
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, height, 5), stem);
    stalk.position.set(x, height / 2, z);
    group.add(stalk);
    const head = new THREE.Group();
    const center = new THREE.Mesh(new THREE.SphereGeometry(flowerKind === 'sunflower' ? 0.105 : 0.075, 7, 5), material(flowerKind === 'sunflower' ? 0x5d4227 : 0xe1bd61, 0.98));
    head.add(center);
    for (let petal = 0; petal < 6; petal += 1) {
      const petalMesh = new THREE.Mesh(new THREE.SphereGeometry(flowerKind === 'sunflower' ? 0.105 : 0.073, 6, 5), material(colors[index % colors.length], 0.98));
      const petalAngle = petal * Math.PI / 3;
      petalMesh.position.set(Math.cos(petalAngle) * 0.12, 0, Math.sin(petalAngle) * 0.12);
      petalMesh.scale.set(0.68, 0.65, 1.1);
      head.add(petalMesh);
    }
    head.position.set(x, height + 0.04, z);
    group.add(head);
  }
  parent.add(group);
  return group;
}

function addBench(parent, colorVariant = 'oak') {
  const group = new THREE.Group();
  const wood = material(colorVariant === 'sage' ? 0x718365 : 0x946b43, 0.88);
  const darkWood = material(0x674b34, 0.9);
  for (let index = 0; index < 4; index += 1) addBox(group, [2.05, 0.11, 0.17], [0, 0.72, -0.26 + index * 0.17], wood, 'Garden bench seat board');
  for (const x of [-0.84, 0.84]) {
    addBox(group, [0.13, 0.67, 0.14], [x, 0.36, -0.18], darkWood, 'Garden bench front leg');
    addBox(group, [0.13, 1.05, 0.14], [x, 0.84, 0.41], darkWood, 'Garden bench back support');
    addBox(group, [0.18, 0.14, 0.79], [x, 0.53, 0.08], darkWood, 'Garden bench side rail');
  }
  for (let index = 0; index < 4; index += 1) addBox(group, [2.04, 0.11, 0.14], [0, 1.15 + index * 0.18, 0.48], wood, 'Garden bench back board');
  return group;
}

function addFountain(parent, variant = '') {
  const group = new THREE.Group();
  const stone = material(variant === 'rose' ? 0xc28a87 : 0xb2a78f, 0.83);
  const paleStone = material(variant === 'rose' ? 0xe0b8a5 : 0xd8c9a7, 0.88);
  const water = material(variant === 'rose' ? 0x9cc1b5 : 0x77b5bd, 0.24, { metalness: 0.14, emissive: 0x174958, emissiveIntensity: 0.13 });
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.58, 0.42, 16), stone);
  plinth.position.y = 0.22;
  group.add(plinth);
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(1.28, 1.15, 0.58, 16, 1, true), paleStone);
  basin.position.y = 0.62;
  group.add(basin);
  const innerBasin = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.06, 0.12, 16), stone);
  innerBasin.position.y = 0.77;
  group.add(innerBasin);
  const waterSurface = new THREE.Mesh(new THREE.CircleGeometry(1.03, 18), water);
  waterSurface.rotation.x = -Math.PI / 2;
  waterSurface.position.y = 0.82;
  group.add(waterSurface);
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.35, 1.18, 10), stone);
  column.position.y = 1.28;
  group.add(column);
  const upperBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.36, 0.24, 14), paleStone);
  upperBowl.position.y = 1.9;
  group.add(upperBowl);
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.2, 9, 7), stone);
  finial.position.y = 2.22;
  group.add(finial);
  if (variant) {
    const waterJet = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 0.42, 6), water);
    waterJet.position.y = 1.95;
    group.add(waterJet);
  }
  return group;
}

function addShed(parent, neat = false) {
  const group = new THREE.Group();
  const boards = material(neat ? 0xc79b63 : 0x94724e, 0.91);
  const roof = material(neat ? 0x6b7652 : 0x665442, 0.92);
  const door = material(0x5d4834, 0.89);
  addBox(group, [3.2, 2.45, 2.65], [0, 1.28, 0], boards, 'Garden shed');
  const roofLeft = addBox(group, [1.88, 0.17, 3.2], [-0.8, 2.76, 0], roof, 'Shed roof left');
  roofLeft.rotation.z = -0.5;
  const roofRight = addBox(group, [1.88, 0.17, 3.2], [0.8, 2.76, 0], roof, 'Shed roof right');
  roofRight.rotation.z = 0.5;
  addBox(group, [1.15, 1.96, 0.09], [0, 1.02, 1.36], door, 'Shed door');
  addBox(group, [0.08, 0.15, 0.08], [0.4, 1.1, 1.43], material(0xc0a064, 0.48, { metalness: 0.4 }), 'Shed handle');
  for (let index = 0; index < (neat ? 4 : 2); index += 1) {
    const tool = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.86, 0.07), material(index % 2 ? 0x80744e : 0x5a6f52, 0.82));
    tool.position.set(-1.0 + index * 0.18, 0.72, 1.42);
    group.add(tool);
  }
  return group;
}

function markMovable(root, instance, key) {
  root.userData.movableInstance = instance;
  root.userData.decorationKey = key;
  const mark = (object) => {
    object.userData.gardenMovableRoot = root;
    for (const child of object.children) mark(child);
  };
  mark(root);
}

function savedRenovationPosition(save, instance, fallback) {
  const stored = save.decorations?.garden?.find((item) => item.instance === instance);
  return stored ? gardenPointFromStored(stored.x, stored.y) : fallback;
}

function addGardenArchitecture(scene, save) {
  addGround(scene);
  addHouse(scene);
  addFence(scene);
  addPath(scene, save);

  const gardenSoil = material(0x635841, 0.98);
  for (const [x, z, width, depth] of [[-5.3, -0.5, 3.8, 2.7], [4.2, -1.5, 4.2, 4.2], [-9.7, 3.5, 4.8, 3.2]]) {
    const bed = new THREE.Mesh(new THREE.CircleGeometry(Math.max(width, depth) / 2, 16), gardenSoil);
    bed.rotation.x = -Math.PI / 2;
    bed.scale.set(width / Math.max(width, depth), 1, depth / Math.max(width, depth));
    bed.position.set(x, 0.012, z);
    scene.add(bed);
  }

  for (const [x, z, style, scale] of [
    [-14.2, -8.5, 'oak', 1], [-14.3, 8.8, 'oak', 0.92], [14.2, 8.6, 'oak', 0.96], [13.5, -2.5, 'cherry', 0.88],
  ]) {
    const tree = addTree(scene, style);
    tree.position.set(x, 0, z);
    tree.scale.setScalar(scale);
    for (const child of tree.children) child.userData.gardenBlockingType = 'tree';
  }

  for (const [x, z, scale] of [[-11.6, -1.5, 1], [11.3, 4.5, 0.9], [-12.1, 12.2, 0.82], [8.3, -5.7, 0.72]]) {
    const shrub = addBush(scene, scale);
    shrub.position.set(x, 0, z);
  }

  const fountainGroup = addFountain(scene, save.renovations?.fountain?.variant || '');
  const fountainPosition = savedRenovationPosition(save, 'renovation-fountain', { x: 4.2, z: -1.5 });
  fountainGroup.position.set(fountainPosition.x, 0, fountainPosition.z);
  fountainGroup.name = 'Garden fountain';
  if (save.renovations?.fountain) markMovable(fountainGroup, 'renovation-fountain', 'garden-fountain');

  const benchGroup = addBench(scene, save.renovations?.bench?.variant || 'oak');
  const benchPosition = savedRenovationPosition(save, 'renovation-bench', { x: -5.3, z: -0.5 });
  benchGroup.position.set(benchPosition.x, 0, benchPosition.z);
  benchGroup.rotation.y = -0.22;
  benchGroup.name = 'Garden bench';
  if (save.renovations?.bench) markMovable(benchGroup, 'renovation-bench', 'garden-bench');

  const shedGroup = addShed(scene, save.renovations?.shed?.variant === 'neat');
  const shedPosition = savedRenovationPosition(save, 'renovation-shed', { x: 10.7, z: -8.4 });
  shedGroup.position.set(shedPosition.x, 0, shedPosition.z);
  shedGroup.name = 'Garden shed';
  if (save.renovations?.shed) markMovable(shedGroup, 'renovation-shed', 'shed');

  if (save.renovations?.tree) {
    const style = save.renovations.tree.variant === 'cherry' ? 'cherry' : 'oak';
    const tree = addTree(scene, style);
    const position = savedRenovationPosition(save, 'renovation-tree', { x: -9.7, z: 3.5 });
    tree.position.set(position.x, 0, position.z);
    markMovable(tree, 'renovation-tree', `garden-${style}`);
  }
  if (save.renovations?.flowers) {
    const kind = save.renovations.flowers.variant === 'sunflower' ? 'sunflower' : 'wild';
    const flowers = addFlowerPatch(scene, kind, 1.2);
    const position = savedRenovationPosition(save, 'renovation-flowers', { x: -4.0, z: -3.2 });
    flowers.position.set(position.x, 0, position.z);
    markMovable(flowers, 'renovation-flowers', kind === 'sunflower' ? 'garden-sunflowers' : 'garden-flowers');
  }
  if (save.decorations?.garden?.length) {
    for (const placement of save.decorations.garden) {
      if (!placement.instance.startsWith('placed-')) continue;
      const point = gardenPointFromStored(placement.x, placement.y);
      const key = placement.key || '';
      const group = new THREE.Group();
      if (key.includes('oak') || key.includes('cherry')) addTree(group, key.includes('cherry') ? 'cherry' : 'oak');
      else if (key.includes('flowers') || key.includes('sunflowers')) addFlowerPatch(group, key.includes('sunflowers') ? 'sunflower' : 'wild', 0.75);
      else if (key.includes('bench')) group.add(addBench(group, save.renovations?.bench?.variant || 'oak'));
      else if (key.includes('fountain')) group.add(addFountain(group, save.renovations?.fountain?.variant || 'blue'));
      else if (key.includes('bush')) addBush(group, 0.95);
      else addFlowerPatch(group, 'wild', 0.7);
      group.position.set(point.x, 0, point.z);
      markMovable(group, placement.instance, key);
      scene.add(group);
    }
  }

  for (let index = 0; index < 36; index += 1) {
    const x = -13 + (index * 7.37 % 26);
    const z = -11 + (index * 11.13 % 25);
    if (Math.abs(x) < 2.2 && z > -10 && z < 15) continue;
    const flower = new THREE.Mesh(new THREE.SphereGeometry(0.07 + (index % 3) * 0.012, 6, 5), material(index % 4 ? 0xe5d49d : 0xe5a8a7, 0.98));
    flower.position.set(x, 0.16, z);
    scene.add(flower);
  }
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

export function createGardenExplorer(host, save, { labels = {}, onWalkChange, onDecorationMove } = {}) {
  if (!host) return null;
  host.classList.add('garden-explorer');
  host.replaceChildren();
  const canvas = document.createElement('canvas');
  canvas.className = 'garden-3d-canvas';
  canvas.setAttribute('aria-label', labels.scene || 'Begehbarer 3D-Garten');
  const hint = document.createElement('div');
  hint.className = 'villa-walk-hint garden-walk-hint';
  hint.textContent = labels.hint || 'Joystick links: gehen · Bild ziehen: umsehen';
  host.append(canvas, hint);
  const { joystick, knob } = createJoystick(host, labels.joystick || 'Garten bewegen');

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'low-power' });
  } catch (error) {
    host.classList.add('garden-explorer-unavailable');
    hint.textContent = labels.unavailable || '3D ist auf diesem Gerät nicht verfügbar.';
    console.warn('Der 3D-Garten konnte nicht gestartet werden.', error);
    return { destroy() { host.classList.remove('garden-explorer'); } };
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x9bb9c0);
  scene.fog = new THREE.Fog(0x9bb9c0, 32, 72);
  const camera = new THREE.PerspectiveCamera(68, 1, 0.08, 110);
  let walk = normalizeGardenWalk(save.gardenWalk, save.gardenLocation, save);
  camera.position.set(walk.x, 1.62, walk.z);
  camera.rotation.order = 'YXZ';
  camera.rotation.set(walk.pitch, walk.yaw, 0);

  scene.add(new THREE.HemisphereLight(0xf0f5df, 0x65714c, 2.1));
  const sunlight = new THREE.DirectionalLight(0xffe2b6, 2.3);
  sunlight.position.set(-8, 18, 5);
  scene.add(sunlight);
  const gardenGlow = new THREE.PointLight(0xffe4b4, 28, 21, 1.8);
  gardenGlow.position.set(0, 7, -7);
  scene.add(gardenGlow);
  addGardenArchitecture(scene, save);
  let walkObstacles = gardenWalkObstacles(save);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
  renderer.setSize(Math.max(1, host.clientWidth), Math.max(1, host.clientHeight), false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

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
  const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const dragPoint = new THREE.Vector3();
  const onCanvasDown = (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    event.preventDefault();
    setCamera();
    const hits = setPointerRay(event);
    const movable = hits.map(({ object }) => findMovableRoot(object)).find(Boolean);
    if (movable) {
      activeDrag = { group: movable };
      pointerModes.set(event.pointerId, { mode: 'decoration', x: event.clientX, y: event.clientY, moved: false });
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
        activeDrag.group.position.x = clamp(dragPoint.x, GARDEN_DECORATION_BOUNDS.xMin, GARDEN_DECORATION_BOUNDS.xMax);
        activeDrag.group.position.z = clamp(dragPoint.z, GARDEN_DECORATION_BOUNDS.zMin, GARDEN_DECORATION_BOUNDS.zMax);
      }
    }
  };
  const onCanvasUp = (event) => {
    const state = pointerModes.get(event.pointerId);
    if (!state) return;
    pointerModes.delete(event.pointerId);
    if (state.mode === 'decoration' && activeDrag) {
      const { group } = activeDrag;
      activeDrag = null;
      const position = gardenPointToStored(group.position.x, group.position.z);
      onDecorationMove?.({ instance: group.userData.movableInstance, key: group.userData.decorationKey, ...position });
      walkObstacles = gardenWalkObstacles(save);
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
      const speed = GARDEN_WALK_SPEED * (pressed.has('shift') ? 1.6 : 1) * norm * delta;
      const forwardX = -Math.sin(walk.yaw);
      const forwardZ = -Math.cos(walk.yaw);
      const rightX = Math.cos(walk.yaw);
      const rightZ = -Math.sin(walk.yaw);
      const dx = (forwardX * forward + rightX * strafe) * speed / magnitude;
      const dz = (forwardZ * forward + rightZ * strafe) * speed / magnitude;
      const next = moveGardenPosition(walk, dx, dz, GARDEN_PLAYER_RADIUS, walkObstacles);
      walk.x = next.x;
      walk.z = next.z;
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
        const disposeMaterial = (surface) => {
          surface.map?.dispose?.();
          surface.dispose?.();
        };
        if (Array.isArray(object.material)) object.material.forEach(disposeMaterial);
        else if (object.material) disposeMaterial(object.material);
      });
      host.classList.remove('garden-explorer', 'garden-explorer-unavailable');
      host.replaceChildren();
    },
  };
}

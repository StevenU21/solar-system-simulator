import * as THREE from 'three';
import { VISUAL_SCALES } from '../config/constants';
import {
  ALPHA_CEN_ECCENTRICITY,
  ALPHA_CEN_FRAC_A,
  ALPHA_CEN_FRAC_B,
  ALPHA_CEN_VISUAL_SEMI_MAJOR,
  computeAlphaCentauriOrbit
} from '../physics/orbitalMath';
import { AlphaCentauriEvolutionState } from '../types/simulation';
import { createSeededRandom } from '../utils/random';
import { createPlanetTexture } from './textures/celestialTextures';
import { createGlowSpriteTexture } from './textures/effectsTextures';
import { disposeObjectTree } from './visualLayer';

export interface DeepSpaceContext {
  group: THREE.Group;
  milkyWayCube: THREE.CubeTexture;
  mainBeltGroup: THREE.Group;
  kuiperBeltGroup: THREE.Group;
  oortCloud: THREE.Points;
  oortMaterial: THREE.PointsMaterial;
  dustMaterials: THREE.PointsMaterial[];
  proximaWorldPos: THREE.Vector3;
  proximaMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  proximaTexture: THREE.CanvasTexture;
  alphaCenGroup: THREE.Group;
  alphaCenBarycenterPos: THREE.Vector3;
  alphaCenAMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  alphaCenBMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  alphaCenAGlowOuter: THREE.Sprite;
  alphaCenAGlowInner: THREE.Sprite;
  alphaCenNebulaInner: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  alphaCenNebulaOuter: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  alphaCenTexture: THREE.CanvasTexture;
  alphaCenAOrbitLine: THREE.Line;
  alphaCenBOrbitLine: THREE.Line;
  alphaCenBarycenterMarker: THREE.Mesh;
  oortLabelPos: THREE.Vector3;
  kuiperLabelPos: THREE.Vector3;
  glowTexture: THREE.CanvasTexture;
  starSprites: THREE.Sprite[];
}

function fract(x: number): number {
  return x - Math.floor(x);
}

function clamp01(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function hash31(x: number, y: number, z: number): number {
  let px = fract(x * 0.1031);
  let py = fract(y * 0.1031);
  let pz = fract(z * 0.1031);
  const d = px * (py + 33.33) + py * (pz + 33.33) + pz * (px + 33.33);
  px += d;
  py += d;
  pz += d;
  return fract((px + py) * pz);
}

function noise3(x: number, y: number, z: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  let fx = x - ix;
  let fy = y - iy;
  let fz = z - iz;
  fx = fx * fx * (3 - 2 * fx);
  fy = fy * fy * (3 - 2 * fy);
  fz = fz * fz * (3 - 2 * fz);

  const n000 = hash31(ix, iy, iz);
  const n100 = hash31(ix + 1, iy, iz);
  const n010 = hash31(ix, iy + 1, iz);
  const n110 = hash31(ix + 1, iy + 1, iz);
  const n001 = hash31(ix, iy, iz + 1);
  const n101 = hash31(ix + 1, iy, iz + 1);
  const n011 = hash31(ix, iy + 1, iz + 1);
  const n111 = hash31(ix + 1, iy + 1, iz + 1);

  const nx00 = n000 + (n100 - n000) * fx;
  const nx10 = n010 + (n110 - n010) * fx;
  const nx01 = n001 + (n101 - n001) * fx;
  const nx11 = n011 + (n111 - n011) * fx;
  const nxy0 = nx00 + (nx10 - nx00) * fy;
  const nxy1 = nx01 + (nx11 - nx01) * fy;
  return nxy0 + (nxy1 - nxy0) * fz;
}

function fbm3(x: number, y: number, z: number): number {
  let value = 0;
  let amp = 0.5;
  let px = x;
  let py = y;
  let pz = z;
  for (let i = 0; i < 3; i++) {
    value += amp * noise3(px, py, pz);
    px *= 2.04;
    py *= 2.04;
    pz *= 2.04;
    amp *= 0.5;
  }
  return value;
}

function createMilkyWayCubeTexture(): THREE.CubeTexture {
  const size = 128;
  const cosX = Math.cos(-1.05);
  const sinX = Math.sin(-1.05);
  const cosY = Math.cos(-0.28);
  const sinY = Math.sin(-0.28);

  const faceDirs: Array<(u: number, v: number) => [number, number, number]> = [
    (u, v) => [1, -v, -u],
    (u, v) => [-1, -v, u],
    (u, v) => [u, 1, v],
    (u, v) => [u, -1, -v],
    (u, v) => [u, -v, 1],
    (u, v) => [-u, -v, -1]
  ];

  const canvases: HTMLCanvasElement[] = faceDirs.map((mapDir) => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not acquire 2D canvas context for Milky Way cubemap');
    }
    const image = ctx.createImageData(size, size);
    const data = image.data;

    for (let y = 0; y < size; y++) {
      const v = ((y + 0.5) / size) * 2 - 1;
      for (let x = 0; x < size; x++) {
        const u = ((x + 0.5) / size) * 2 - 1;
        const [rx, ry, rz] = mapDir(u, v);
        const invLen = 1 / Math.hypot(rx, ry, rz);
        const nx = rx * invLen;
        const ny = ry * invLen;
        const nz = rz * invLen;

        const ty = ny * cosX - nz * sinX;
        const tz1 = ny * sinX + nz * cosX;
        const dx = nx * cosY + tz1 * sinY;
        const dy = ty;
        const dz = -nx * sinY + tz1 * cosY;

        const band = Math.exp(-dy * dy * 20);
        const wideHaze = Math.exp(-dy * dy * 5.5);
        const clouds = fbm3(dx * 4.0, dy * 4.0, dz * 4.0);
        const rift =
          smoothstep(0.36, 0.72, fbm3(dx * 6.8 + 3.1, dy * 6.8 + 1.7, dz * 6.8 + 2.4)) *
          Math.exp(-dy * dy * 68);

        const planarLen = Math.max(0.0001, Math.hypot(dx, dz));
        const coreDot = Math.max(0, (dx / planarLen) * 0.75 + (dz / planarLen) * 0.66);
        const coreDir = Math.pow(coreDot, 2.5);

        const density =
          band * (0.28 + 0.72 * smoothstep(0.28, 0.82, clouds)) * (1 - rift * 0.7);
        const intensity = Math.min(0.11, density * 0.088 + wideHaze * 0.012 + density * coreDir * 0.042);

        const mixCore = clamp01(coreDir * 0.65);
        const cr = (0.24 + (0.56 - 0.24) * mixCore) * intensity * 255 * 1.4;
        const cg = (0.37 + (0.45 - 0.37) * mixCore) * intensity * 255 * 1.4;
        const cb = (0.58 + (0.34 - 0.58) * mixCore) * intensity * 255 * 1.4;

        const idx = (y * size + x) * 4;
        data[idx] = Math.min(255, Math.round(8 + cr));
        data[idx + 1] = Math.min(255, Math.round(14 + cg));
        data[idx + 2] = Math.min(255, Math.round(28 + cb));
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(image, 0, 0);
    return canvas;
  });

  const cubeTexture = new THREE.CubeTexture(canvases);
  cubeTexture.colorSpace = THREE.SRGBColorSpace;
  cubeTexture.needsUpdate = true;
  return cubeTexture;
}

const STAR_VERTEX_SHADER = `
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;
uniform float uPixelRatio;
varying float vAlpha;
varying vec3 vColor;

void main() {
  vAlpha = aAlpha;
  vColor = aColor;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uPixelRatio;
  gl_Position = projectionMatrix * mvPosition;
}
`;

const STAR_FRAGMENT_SHADER = `
varying float vAlpha;
varying vec3 vColor;

void main() {
  float d = length(gl_PointCoord - vec2(0.5)) * 2.0;
  if (d > 1.0) {
    discard;
  }
  float core = exp(-d * d * 7.5);
  float halo = 0.25 * exp(-d * d * 2.2);
  float strength = (core + halo) * vAlpha;
  gl_FragColor = vec4(vColor, strength);
}
`;

function createSharpStarfield(pixelRatio: number): THREE.Points {
  const count = 3400;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const alphas = new Float32Array(count);
  const rand = createSeededRandom(12345);

  for (let i = 0; i < count; i++) {
    const r = 6200 + rand() * 2800;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const mag = Math.pow(rand(), 4.2);
    sizes[i] = 1.15 + mag * 3.1;
    alphas[i] = 0.3 + mag * 0.68;

    const tint = rand();
    if (tint < 0.14) {
      colors[i * 3] = 0.68;
      colors[i * 3 + 1] = 0.82;
      colors[i * 3 + 2] = 1.0;
    } else if (tint < 0.34) {
      colors[i * 3] = 0.84;
      colors[i * 3 + 1] = 0.91;
      colors[i * 3 + 2] = 1.0;
    } else if (tint > 0.88) {
      colors[i * 3] = 1.0;
      colors[i * 3 + 1] = 0.78;
      colors[i * 3 + 2] = 0.58;
    } else if (tint > 0.74) {
      colors[i * 3] = 1.0;
      colors[i * 3 + 1] = 0.93;
      colors[i * 3 + 2] = 0.78;
    } else {
      colors[i * 3] = 0.96;
      colors[i * 3 + 1] = 0.97;
      colors[i * 3 + 2] = 1.0;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));

  const material = new THREE.ShaderMaterial({
    vertexShader: STAR_VERTEX_SHADER,
    fragmentShader: STAR_FRAGMENT_SHADER,
    uniforms: {
      uPixelRatio: { value: pixelRatio }
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  return new THREE.Points(geometry, material);
}

function buildInstancedRocks(
  count: number,
  innerAU: number,
  outerAU: number,
  heightSpan: number,
  minScale: number,
  maxScale: number,
  palette: readonly number[],
  roughness: number,
  seed: number,
  isIcy: boolean
): THREE.InstancedMesh<THREE.DodecahedronGeometry, THREE.MeshStandardMaterial> {
  const geometry = new THREE.DodecahedronGeometry(1, 0);
  const material = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness,
    metalness: 0.05
  });
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  const rand = createSeededRandom(seed);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const spanAU = outerAU - innerAU;

  for (let i = 0; i < count; i++) {
    const radialFactor = isIcy ? rand() : (rand() + rand()) * 0.5;
    const r = (innerAU + radialFactor * spanAU) * VISUAL_SCALES.AU_TO_UNITS;
    const angle = rand() * Math.PI * 2;
    const y = (rand() - 0.5) * heightSpan * (isIcy ? 0.55 + radialFactor * 0.45 : 1.0);

    dummy.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
    dummy.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
    const base = minScale + rand() * (maxScale - minScale);
    dummy.scale.set(
      base * (0.72 + rand() * 0.52),
      base * (0.58 + rand() * 0.46),
      base * (0.72 + rand() * 0.52)
    );
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);

    const hex = palette[Math.floor(rand() * palette.length)];
    color.setHex(hex);
    color.multiplyScalar(0.82 + rand() * 0.3);
    mesh.setColorAt(i, color);
  }

  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) {
    mesh.instanceColor.needsUpdate = true;
  }
  return mesh;
}

function buildBeltDust(
  count: number,
  innerAU: number,
  outerAU: number,
  heightSpan: number,
  size: number,
  opacity: number,
  seed: number,
  isIcy: boolean,
  dotTexture: THREE.CanvasTexture
): THREE.Points {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const rand = createSeededRandom(seed);
  const spanAU = outerAU - innerAU;

  for (let i = 0; i < count; i++) {
    const radialFactor = isIcy ? rand() : (rand() + rand()) * 0.5;
    const r = (innerAU + radialFactor * spanAU) * VISUAL_SCALES.AU_TO_UNITS;
    const angle = rand() * Math.PI * 2;
    const y = (rand() - 0.5) * heightSpan;
    positions[i * 3] = Math.cos(angle) * r;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(angle) * r;

    const shade = 0.5 + rand() * 0.32;
    if (isIcy) {
      colors[i * 3] = shade * 0.72;
      colors[i * 3 + 1] = shade * 0.84;
      colors[i * 3 + 2] = shade;
    } else {
      colors[i * 3] = shade;
      colors[i * 3 + 1] = shade * 0.88;
      colors[i * 3 + 2] = shade * 0.76;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({
    size,
    sizeAttenuation: false,
    map: dotTexture,
    vertexColors: true,
    transparent: true,
    opacity,
    depthWrite: false
  });
  return new THREE.Points(geometry, material);
}

function buildOortCloud(dotTexture: THREE.CanvasTexture): {
  points: THREE.Points;
  material: THREE.PointsMaterial;
} {
  const count = 1100;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const rand = createSeededRandom(9201);

  for (let i = 0; i < count; i++) {
    const r = 1500 + rand() * 1100;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const lum = 0.58 + rand() * 0.28;
    colors[i * 3] = lum * 0.76;
    colors[i * 3 + 1] = lum * 0.88;
    colors[i * 3 + 2] = lum;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({
    size: 1.4,
    sizeAttenuation: false,
    map: dotTexture,
    vertexColors: true,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const points = new THREE.Points(geometry, material);
  points.visible = false;
  return { points, material };
}

export function createDeepSpace(
  starDotTexture: THREE.CanvasTexture,
  pixelRatio = 1
): DeepSpaceContext {
  const group = new THREE.Group();
  const milkyWayCube = createMilkyWayCubeTexture();

  const starfield = createSharpStarfield(pixelRatio);
  group.add(starfield);

  const mainBeltGroup = new THREE.Group();
  const mainRocks = buildInstancedRocks(
    320,
    1.95,
    2.45,
    7.0,
    0.22,
    0.52,
    [0x78716c, 0x8a7e72, 0x64605c],
    0.92,
    5150,
    false
  );
  const mainDust = buildBeltDust(750, 1.95, 2.45, 7.5, 1.2, 0.22, 5151, false, starDotTexture);
  mainBeltGroup.add(mainRocks);
  mainBeltGroup.add(mainDust);
  group.add(mainBeltGroup);

  const kuiperBeltGroup = new THREE.Group();
  const kuiperRocks = buildInstancedRocks(
    260,
    7.35,
    9.6,
    30,
    0.38,
    0.85,
    [0x7b8fa6, 0x8ea1b5, 0x64748b],
    0.82,
    7310,
    true
  );
  const kuiperDust = buildBeltDust(900, 7.35, 9.6, 34, 1.3, 0.18, 7311, true, starDotTexture);
  kuiperBeltGroup.add(kuiperRocks);
  kuiperBeltGroup.add(kuiperDust);
  kuiperBeltGroup.rotation.x = 0.03;
  group.add(kuiperBeltGroup);

  const oort = buildOortCloud(starDotTexture);
  group.add(oort.points);

  const glowTexture = createGlowSpriteTexture(
    'rgba(255, 255, 255, 1)',
    'rgba(255, 255, 255, 0.18)'
  );
  const starSprites: THREE.Sprite[] = [];
  const proximaWorldPos = new THREE.Vector3(2850, 520, -2450);

  const makeStarSprite = (
    pos: THREE.Vector3,
    colorHex: number,
    scale: number,
    opacity: number
  ): THREE.Sprite => {
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color: colorHex,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity,
        depthWrite: false
      })
    );
    sprite.position.copy(pos);
    sprite.scale.set(scale, scale, 1);
    group.add(sprite);
    starSprites.push(sprite);
    return sprite;
  };

  const proximaTexture = createPlanetTexture('sun');
  const proximaMesh = new THREE.Mesh(
    new THREE.SphereGeometry(3.8, 32, 32),
    new THREE.MeshBasicMaterial({ map: proximaTexture, color: 0xff5a36 })
  );
  proximaMesh.position.copy(proximaWorldPos);
  group.add(proximaMesh);

  makeStarSprite(proximaWorldPos, 0xff6b4a, 34, 0.85);
  makeStarSprite(proximaWorldPos, 0xffd6c7, 14, 0.62);

  const alphaCenBarycenterPos = proximaWorldPos
    .clone()
    .add(new THREE.Vector3(-230, 115, -110));
  const alphaCenGroup = new THREE.Group();
  alphaCenGroup.position.copy(alphaCenBarycenterPos);
  alphaCenGroup.rotation.set(0.26, 0.42, -0.14);
  group.add(alphaCenGroup);

  const alphaCenTexture = createPlanetTexture('sun');
  const makeAttachedGlow = (
    parent: THREE.Object3D,
    colorHex: number,
    scale: number,
    opacity: number
  ): THREE.Sprite => {
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color: colorHex,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity,
        depthWrite: false
      })
    );
    sprite.scale.set(scale, scale, 1);
    parent.add(sprite);
    starSprites.push(sprite);
    return sprite;
  };

  const alphaCenAMesh = new THREE.Mesh(
    new THREE.SphereGeometry(5.2, 32, 32),
    new THREE.MeshBasicMaterial({ map: alphaCenTexture, color: 0xfff1c4 })
  );
  const alphaCenAGlowOuter = makeAttachedGlow(alphaCenAMesh, 0xfff4d6, 42, 0.82);
  const alphaCenAGlowInner = makeAttachedGlow(alphaCenAMesh, 0xffe0a3, 19, 0.55);
  alphaCenGroup.add(alphaCenAMesh);

  const alphaCenNebulaInner = new THREE.Mesh(
    new THREE.SphereGeometry(1, 32, 24),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
  );
  alphaCenNebulaInner.visible = false;
  alphaCenGroup.add(alphaCenNebulaInner);

  const alphaCenNebulaOuter = new THREE.Mesh(
    new THREE.SphereGeometry(1, 32, 24),
    new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
  );
  alphaCenNebulaOuter.visible = false;
  alphaCenGroup.add(alphaCenNebulaOuter);

  const alphaCenBMesh = new THREE.Mesh(
    new THREE.SphereGeometry(3.8, 32, 32),
    new THREE.MeshBasicMaterial({ map: alphaCenTexture, color: 0xffb45c })
  );
  makeAttachedGlow(alphaCenBMesh, 0xffca80, 28, 0.8);
  makeAttachedGlow(alphaCenBMesh, 0xffa94d, 14, 0.55);
  alphaCenGroup.add(alphaCenBMesh);

  const createBinaryEllipseLine = (
    scaleFactor: number,
    sign: number,
    colorHex: number
  ): THREE.Line => {
    const pts: THREE.Vector3[] = [];
    const e = ALPHA_CEN_ECCENTRICITY;
    const sqrtOneMinusE2 = Math.sqrt(1 - e * e);
    const a = ALPHA_CEN_VISUAL_SEMI_MAJOR * scaleFactor;
    for (let i = 0; i <= 128; i++) {
      const E = (i / 128) * Math.PI * 2;
      pts.push(
        new THREE.Vector3(
          sign * a * (Math.cos(E) - e),
          0,
          -sign * a * sqrtOneMinusE2 * Math.sin(E)
        )
      );
    }
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.42
      })
    );
    line.visible = false;
    return line;
  };

  const alphaCenAOrbitLine = createBinaryEllipseLine(ALPHA_CEN_FRAC_A, -1, 0xfde68a);
  const alphaCenBOrbitLine = createBinaryEllipseLine(ALPHA_CEN_FRAC_B, 1, 0xfdba74);
  const alphaCenBarycenterMarker = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.65, 0),
    new THREE.MeshBasicMaterial({ color: 0xfef08a, wireframe: true })
  );
  alphaCenBarycenterMarker.visible = false;
  alphaCenGroup.add(alphaCenAOrbitLine);
  alphaCenGroup.add(alphaCenBOrbitLine);
  alphaCenGroup.add(alphaCenBarycenterMarker);

  const initialAlpha = computeAlphaCentauriOrbit(0);
  alphaCenAMesh.position.set(initialAlpha.aX, 0, initialAlpha.aZ);
  alphaCenBMesh.position.set(initialAlpha.bX, 0, initialAlpha.bZ);

  return {
    group,
    milkyWayCube,
    mainBeltGroup,
    kuiperBeltGroup,
    oortCloud: oort.points,
    oortMaterial: oort.material,
    dustMaterials: [
      mainDust.material as THREE.PointsMaterial,
      kuiperDust.material as THREE.PointsMaterial
    ],
    proximaWorldPos,
    proximaMesh,
    proximaTexture,
    alphaCenGroup,
    alphaCenBarycenterPos,
    alphaCenAMesh,
    alphaCenBMesh,
    alphaCenAGlowOuter,
    alphaCenAGlowInner,
    alphaCenNebulaInner,
    alphaCenNebulaOuter,
    alphaCenTexture,
    alphaCenAOrbitLine,
    alphaCenBOrbitLine,
    alphaCenBarycenterMarker,
    oortLabelPos: new THREE.Vector3(-1320, 420, 620),
    kuiperLabelPos: new THREE.Vector3(
      -6.2 * VISUAL_SCALES.AU_TO_UNITS,
      28,
      5.8 * VISUAL_SCALES.AU_TO_UNITS
    ),
    glowTexture,
    starSprites
  };
}

export function updateDeepSpace(
  ctx: DeepSpaceContext,
  cameraDistance: number,
  isSolarView: boolean,
  dtSec = 0,
  daysElapsed = 0,
  showAlphaOrbits = false,
  showAlphaBarycenter = false,
  alphaCen?: AlphaCentauriEvolutionState
): void {
  ctx.mainBeltGroup.rotation.y += 0.0108 * dtSec;
  ctx.kuiperBeltGroup.rotation.y += 0.0036 * dtSec;
  ctx.oortCloud.rotation.y += 0.0009 * dtSec;
  ctx.proximaMesh.rotation.y += 0.18 * dtSec;

  const alphaOrbit = computeAlphaCentauriOrbit(daysElapsed, alphaCen?.massSolar);
  ctx.alphaCenAMesh.position.set(alphaOrbit.aX, 0, alphaOrbit.aZ);
  ctx.alphaCenBMesh.position.set(alphaOrbit.bX, 0, alphaOrbit.bZ);
  ctx.alphaCenAOrbitLine.scale.setScalar(
    alphaOrbit.expansion * (alphaOrbit.fracA / ALPHA_CEN_FRAC_A)
  );
  ctx.alphaCenBOrbitLine.scale.setScalar(
    alphaOrbit.expansion * (alphaOrbit.fracB / ALPHA_CEN_FRAC_B)
  );
  ctx.alphaCenAMesh.rotation.y += 0.14 * dtSec;
  ctx.alphaCenBMesh.rotation.y += 0.11 * dtSec;
  ctx.alphaCenBarycenterMarker.rotation.y += 1.2 * dtSec;
  ctx.alphaCenAOrbitLine.visible = showAlphaOrbits;
  ctx.alphaCenBOrbitLine.visible = showAlphaOrbits;
  ctx.alphaCenBarycenterMarker.visible = showAlphaBarycenter;

  if (alphaCen) {
    ctx.alphaCenAMesh.scale.setScalar(alphaCen.visualScale);
    ctx.alphaCenAMesh.material.color.setHex(alphaCen.colorHex);
    ctx.alphaCenAGlowOuter.material.color.setHex(alphaCen.colorHex);
    ctx.alphaCenAGlowInner.material.color.setHex(alphaCen.colorHex);
    const showNebula = alphaCen.nebulaProgress > 0.005;
    ctx.alphaCenNebulaInner.visible = showNebula;
    ctx.alphaCenNebulaOuter.visible = showNebula;
    if (showNebula) {
      ctx.alphaCenNebulaInner.position.copy(ctx.alphaCenAMesh.position);
      ctx.alphaCenNebulaOuter.position.copy(ctx.alphaCenAMesh.position);
      const t = Math.max(0, Math.min(1, (alphaCen.elapsedYears - 330) / 170));
      const innerR = 14 + 92 * t;
      const outerR = 22 + 145 * t;
      ctx.alphaCenNebulaInner.scale.set(innerR, innerR * 0.86, innerR);
      ctx.alphaCenNebulaOuter.scale.set(outerR, outerR * 0.92, outerR);
      ctx.alphaCenNebulaInner.material.opacity = 0.24 * alphaCen.nebulaProgress;
      ctx.alphaCenNebulaOuter.material.opacity = 0.18 * alphaCen.nebulaProgress;
      ctx.alphaCenNebulaInner.rotation.y += 0.09 * dtSec;
      ctx.alphaCenNebulaOuter.rotation.y -= 0.06 * dtSec;
    }
  }

  const showOort = isSolarView && cameraDistance >= 750;
  ctx.oortCloud.visible = showOort;
  if (showOort) {
    const zoomBlend = Math.max(0, Math.min(1, (cameraDistance - 750) / 1450));
    ctx.oortMaterial.opacity = 0.22 * zoomBlend;
  } else {
    ctx.oortMaterial.opacity = 0;
  }
}

export function refreshDeepSpaceTextures(
  ctx: DeepSpaceContext,
  freshStarDot: THREE.CanvasTexture,
  scene: THREE.Scene
): void {
  const oldCube = ctx.milkyWayCube;
  const oldGlow = ctx.glowTexture;
  const oldProximaTex = ctx.proximaTexture;
  const oldAlphaTex = ctx.alphaCenTexture;

  ctx.milkyWayCube = createMilkyWayCubeTexture();
  scene.background = ctx.milkyWayCube;

  ctx.proximaTexture = createPlanetTexture('sun');
  ctx.proximaMesh.material.map = ctx.proximaTexture;
  ctx.proximaMesh.material.needsUpdate = true;

  ctx.alphaCenTexture = createPlanetTexture('sun');
  ctx.alphaCenAMesh.material.map = ctx.alphaCenTexture;
  ctx.alphaCenAMesh.material.needsUpdate = true;
  ctx.alphaCenBMesh.material.map = ctx.alphaCenTexture;
  ctx.alphaCenBMesh.material.needsUpdate = true;

  for (const mat of ctx.dustMaterials) {
    mat.map = freshStarDot;
    mat.needsUpdate = true;
  }

  ctx.oortMaterial.map = freshStarDot;
  ctx.oortMaterial.needsUpdate = true;

  ctx.glowTexture = createGlowSpriteTexture(
    'rgba(255, 255, 255, 1)',
    'rgba(255, 255, 255, 0.18)'
  );
  for (const sprite of ctx.starSprites) {
    sprite.material.map = ctx.glowTexture;
    sprite.material.needsUpdate = true;
  }

  oldCube.dispose();
  oldGlow.dispose();
  oldProximaTex.dispose();
  oldAlphaTex.dispose();
}

export function disposeDeepSpace(ctx: DeepSpaceContext): void {
  ctx.milkyWayCube.dispose();
  ctx.glowTexture.dispose();
  ctx.proximaTexture.dispose();
  ctx.alphaCenTexture.dispose();
  disposeObjectTree(ctx.group);
}

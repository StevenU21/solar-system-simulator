import * as THREE from 'three';
import { VISUAL_SCALES } from '../config/constants';
import { SimulationState } from '../types/simulation';
import { createSeededRandom } from '../utils/random';
import {
  appendTrailPoint,
  clearTrailBuffer,
  createTrail,
  SceneContext
} from './sceneSetup';
import { disposeObjectTree, VisualLayer } from './visualLayer';

const ION_VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const ION_FRAGMENT_SHADER = `
uniform float uOpacity;
uniform float uTime;
varying vec2 vUv;
void main() {
  float rootFade = smoothstep(0.0, 0.08, vUv.y);
  float tipFade = pow(1.0 - vUv.y, 1.45);
  float sideFade = sin(vUv.x * 3.14159265);
  float ripple = 0.85 + 0.15 * sin(vUv.y * 28.0 - uTime * 5.2 + vUv.x * 6.0);
  float alpha = rootFade * tipFade * (0.45 + 0.55 * sideFade) * ripple * uOpacity;
  vec3 col = mix(vec3(0.55, 0.90, 1.0), vec3(0.14, 0.58, 0.98), vUv.y);
  gl_FragColor = vec4(col * 1.45, alpha);
}
`;

const DUST_VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const DUST_FRAGMENT_SHADER = `
uniform float uOpacity;
varying vec2 vUv;
void main() {
  float rootFade = smoothstep(0.0, 0.06, vUv.x);
  float tipFade = pow(1.0 - vUv.x, 1.35);
  float center = 1.0 - abs(vUv.y * 2.0 - 1.0);
  float edgeFade = pow(max(0.0, center), 1.35);
  float alpha = rootFade * tipFade * edgeFade * uOpacity;
  vec3 col = mix(vec3(1.0, 0.95, 0.78), vec3(0.95, 0.62, 0.16), vUv.x);
  gl_FragColor = vec4(col * 1.25, alpha);
}
`;

const DUST_SEGMENTS = 20;
const SPARKLE_COUNT = 180;
const UP_AXIS = new THREE.Vector3(0, 1, 0);

function createComaTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size * 0.5,
      size * 0.5,
      2,
      size * 0.5,
      size * 0.5,
      size * 0.5
    );
    grad.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.22, 'rgba(186, 230, 253, 0.82)');
    grad.addColorStop(0.52, 'rgba(56, 189, 248, 0.28)');
    grad.addColorStop(1, 'rgba(56, 189, 248, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDustSparkleGeometry(): {
  geometry: THREE.BufferGeometry;
  tOffsets: Float32Array;
  spreadOffsets: Float32Array;
  heightOffsets: Float32Array;
} {
  const rand = createSeededRandom(404);
  const positions = new Float32Array(SPARKLE_COUNT * 3);
  const tOffsets = new Float32Array(SPARKLE_COUNT);
  const spreadOffsets = new Float32Array(SPARKLE_COUNT);
  const heightOffsets = new Float32Array(SPARKLE_COUNT);
  for (let i = 0; i < SPARKLE_COUNT; i++) {
    tOffsets[i] = rand();
    spreadOffsets[i] = (rand() - 0.5) * 2;
    heightOffsets[i] = (rand() - 0.5) * 2;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  return { geometry, tOffsets, spreadOffsets, heightOffsets };
}

export function createCometVisuals(
  ctx: SceneContext,
  signal: AbortSignal
): VisualLayer {
  const group = new THREE.Group();
  group.visible = false;
  ctx.scene.add(group);

  const nucleusGeo = new THREE.DodecahedronGeometry(0.62, 0);
  const nucleusMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.45,
    roughness: 0.62,
    metalness: 0.08
  });
  const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat);
  group.add(nucleusMesh);

  let comaTex = createComaTexture();
  const comaMat = new THREE.SpriteMaterial({
    map: comaTex,
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const comaSprite = new THREE.Sprite(comaMat);
  comaSprite.scale.set(6, 6, 1);
  group.add(comaSprite);

  const ionGeo = new THREE.CylinderGeometry(2.1, 0.22, 1, 16, 1, true);
  ionGeo.translate(0, 0.5, 0);
  const ionMat = new THREE.ShaderMaterial({
    vertexShader: ION_VERTEX_SHADER,
    fragmentShader: ION_FRAGMENT_SHADER,
    uniforms: {
      uOpacity: { value: 0 },
      uTime: { value: 0 }
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const ionTailMesh = new THREE.Mesh(ionGeo, ionMat);
  group.add(ionTailMesh);

  const vertCount = (DUST_SEGMENTS + 1) * 2;
  const dustPositions = new Float32Array(vertCount * 3);
  const dustUvs = new Float32Array(vertCount * 2);
  const dustIndices: number[] = [];
  for (let i = 0; i <= DUST_SEGMENTS; i++) {
    const u = i / DUST_SEGMENTS;
    dustUvs[i * 4] = u;
    dustUvs[i * 4 + 1] = 0;
    dustUvs[i * 4 + 2] = u;
    dustUvs[i * 4 + 3] = 1;
    if (i < DUST_SEGMENTS) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      dustIndices.push(a, c, b, b, c, d);
    }
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  dustGeo.setAttribute('uv', new THREE.BufferAttribute(dustUvs, 2));
  dustGeo.setIndex(dustIndices);

  const dustMat = new THREE.ShaderMaterial({
    vertexShader: DUST_VERTEX_SHADER,
    fragmentShader: DUST_FRAGMENT_SHADER,
    uniforms: {
      uOpacity: { value: 0 }
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const dustTailMesh = new THREE.Mesh(dustGeo, dustMat);
  group.add(dustTailMesh);

  const sparkleData = createDustSparkleGeometry();
  const sparkleMat = new THREE.PointsMaterial({
    size: 0.72,
    map: comaTex,
    color: 0xfde68a,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const dustSparkles = new THREE.Points(sparkleData.geometry, sparkleMat);
  group.add(dustSparkles);

  const trail = createTrail(0x38bdf8, 0.42, 340);
  trail.line.visible = false;
  ctx.scene.add(trail.line);

  const ionDirScratch = new THREE.Vector3(1, 0, 0);
  const dustDirScratch = new THREE.Vector3(1, 0, 0);
  const tangentScratch = new THREE.Vector3();
  const sideScratch = new THREE.Vector3();
  const posScratch = new THREE.Vector3();
  let elapsedTime = 0;

  ctx.renderer.domElement.addEventListener(
    'webglcontextrestored',
    () => {
      const nextTex = createComaTexture();
      comaMat.map = nextTex;
      comaMat.needsUpdate = true;
      sparkleMat.map = nextTex;
      sparkleMat.needsUpdate = true;
      comaTex.dispose();
      comaTex = nextTex;
    },
    { signal }
  );

  const clear = (): void => {
    group.visible = false;
    trail.line.visible = false;
    ionTailMesh.material.uniforms.uOpacity.value = 0;
    dustTailMesh.material.uniforms.uOpacity.value = 0;
    dustSparkles.material.opacity = 0;
    clearTrailBuffer(trail);
  };

  const update = (state: SimulationState, dtSec: number): void => {
    const comet = state.comet;
    if (!comet.active) {
      group.visible = false;
      trail.line.visible = false;
      return;
    }

    elapsedTime += dtSec;
    group.visible = true;

    const px = comet.xAU * VISUAL_SCALES.AU_TO_UNITS;
    const py = comet.yAU * VISUAL_SCALES.AU_TO_UNITS;
    const pz = comet.zAU * VISUAL_SCALES.AU_TO_UNITS;
    group.position.set(px, py, pz);
    nucleusMesh.rotation.y += dtSec * 0.65;
    nucleusMesh.rotation.x += dtSec * 0.28;

    const act = Math.max(0, Math.min(1, comet.activity));
    const comaScale = 2.8 + act * 14.5;
    comaSprite.scale.set(comaScale, comaScale, 1);
    comaSprite.material.opacity = 0.25 + act * 0.72;
    nucleusMesh.material.emissiveIntensity = 0.15 + act * 0.95;

    ionDirScratch.set(comet.ionDirX, comet.ionDirY, comet.ionDirZ).normalize();
    dustDirScratch.set(comet.dustDirX, comet.dustDirY, comet.dustDirZ).normalize();

    const ionLen = 10 + act * 86;
    const ionWidth = 0.5 + act * 1.45;
    ionTailMesh.visible = act > 0.02;
    ionTailMesh.scale.set(ionWidth, ionLen, ionWidth);
    ionTailMesh.quaternion.setFromUnitVectors(UP_AXIS, ionDirScratch);
    ionTailMesh.material.uniforms.uOpacity.value = act * 0.86;
    ionTailMesh.material.uniforms.uTime.value = elapsedTime;

    const dustLen = 8 + act * 66;
    dustTailMesh.visible = act > 0.02;
    dustTailMesh.material.uniforms.uOpacity.value = act * 0.78;
    dustSparkles.visible = act > 0.04;
    dustSparkles.material.opacity = act * 0.76;

    if (act > 0.02) {
      sideScratch.crossVectors(ionDirScratch, dustDirScratch);
      if (sideScratch.lengthSq() < 1e-6) {
        sideScratch.set(0, 1, 0);
      } else {
        sideScratch.normalize();
      }

      const posAttr = dustTailMesh.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i <= DUST_SEGMENTS; i++) {
        const t = i / DUST_SEGMENTS;
        const curveBlend = Math.pow(t, 1.35);
        tangentScratch
          .copy(ionDirScratch)
          .lerp(dustDirScratch, curveBlend)
          .normalize();
        const centerDist = t * dustLen;
        const cx = tangentScratch.x * centerDist;
        const cy = tangentScratch.y * centerDist;
        const cz = tangentScratch.z * centerDist;
        const halfWidth = 0.45 + t * (3.6 + act * 7.8);

        const base = i * 6;
        arr[base] = cx - sideScratch.x * halfWidth;
        arr[base + 1] = cy - sideScratch.y * halfWidth;
        arr[base + 2] = cz - sideScratch.z * halfWidth;
        arr[base + 3] = cx + sideScratch.x * halfWidth;
        arr[base + 4] = cy + sideScratch.y * halfWidth;
        arr[base + 5] = cz + sideScratch.z * halfWidth;
      }
      posAttr.needsUpdate = true;

      const spAttr = dustSparkles.geometry.attributes.position as THREE.BufferAttribute;
      const spArr = spAttr.array as Float32Array;
      for (let i = 0; i < SPARKLE_COUNT; i++) {
        const t = (sparkleData.tOffsets[i] + elapsedTime * 0.14) % 1;
        const curveBlend = Math.pow(t, 1.35);
        tangentScratch
          .copy(ionDirScratch)
          .lerp(dustDirScratch, curveBlend)
          .normalize();
        const d = t * dustLen * 0.96;
        const wOff = sparkleData.spreadOffsets[i] * (0.35 + t * (2.6 + act * 5.8));
        const hOff = sparkleData.heightOffsets[i] * (0.2 + t * 1.4);
        spArr[i * 3] = tangentScratch.x * d + sideScratch.x * wOff;
        spArr[i * 3 + 1] = tangentScratch.y * d + sideScratch.y * wOff + hOff;
        spArr[i * 3 + 2] = tangentScratch.z * d + sideScratch.z * wOff;
      }
      spAttr.needsUpdate = true;
    }

    trail.line.visible = state.orbitLines.planets;
    posScratch.set(px, py, pz);
    appendTrailPoint(trail, posScratch, 1.8, 340);
  };

  return {
    update,
    clear,
    dispose: () => {
      clear();
      comaTex.dispose();
      disposeObjectTree(group);
      disposeObjectTree(trail.line);
    }
  };
}

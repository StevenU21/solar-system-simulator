import * as THREE from 'three';
import { VISUAL_SCALES } from '../config/constants';
import { ICE_COMET_IMPACT_SEC } from '../physics/climateEngine';
import { SimulationState } from '../types/simulation';
import { createSeededRandom } from '../utils/random';
import { SceneContext } from './sceneSetup';
import { createGlowSpriteTexture, createStarDotTexture } from './textures/effectsTextures';

const IMPACT_RAND = createSeededRandom(5101);
const EJECTA_RAND = createSeededRandom(5109);
const EJECTA_COUNT = 56;
const Y_UP = new THREE.Vector3(0, 1, 0);
const Z_AXIS = new THREE.Vector3(0, 0, 1);

const TAIL_VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const TAIL_FRAGMENT_SHADER = `
uniform float uOpacity;
uniform float uTime;
varying vec2 vUv;
void main() {
  float rootFade = smoothstep(0.0, 0.08, vUv.y);
  float tipFade = pow(1.0 - vUv.y, 1.35);
  float sideFade = sin(vUv.x * 3.14159265);
  float ripple = 0.84 + 0.16 * sin(vUv.y * 26.0 - uTime * 9.5 + vUv.x * 6.28318);
  float alpha = rootFade * tipFade * (0.4 + 0.6 * sideFade) * ripple * uOpacity;
  vec3 col = mix(vec3(0.88, 0.97, 1.0), vec3(0.22, 0.74, 0.97), vUv.y);
  gl_FragColor = vec4(col * 1.38, alpha);
}
`;

interface EjectaTemplate {
  tx: number;
  ty: number;
  outSpeed: number;
  tanSpeed: number;
}

export interface IceCometVisuals {
  group: THREE.Group;
  nucleusMesh: THREE.Mesh<THREE.DodecahedronGeometry, THREE.MeshStandardMaterial>;
  comaSprite: THREE.Sprite;
  tailMesh: THREE.Mesh<THREE.CylinderGeometry, THREE.ShaderMaterial>;
  flashLight: THREE.PointLight;
  flashSphere: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  splashRingInner: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  splashRingOuter: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  ejectaParticles: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;
  ejectaTemplates: EjectaTemplate[];
  normalVec: THREE.Vector3;
  tangentA: THREE.Vector3;
  tangentB: THREE.Vector3;
  camWorldScratch: THREE.Vector3;
  earthWorldScratch: THREE.Vector3;
  toCamScratch: THREE.Vector3;
  clickIndex: number;
  comaTexture: THREE.CanvasTexture;
  dotTexture: THREE.CanvasTexture;
  disposed: boolean;
}

function buildBasis(
  normal: THREE.Vector3,
  tangentA: THREE.Vector3,
  tangentB: THREE.Vector3
): void {
  const ref = Math.abs(normal.y) < 0.9 ? Y_UP : Z_AXIS;
  tangentA.crossVectors(ref, normal).normalize();
  tangentB.crossVectors(normal, tangentA).normalize();
}

export function createIceCometVisuals(ctx: SceneContext): IceCometVisuals {
  const group = new THREE.Group();
  group.visible = false;
  ctx.earthSystemGroup.add(group);

  const r = VISUAL_SCALES.EARTH_VISUAL_RADIUS;
  const nucleusMesh = new THREE.Mesh(
    new THREE.DodecahedronGeometry(r * 0.14, 0),
    new THREE.MeshStandardMaterial({
      color: 0xf0f9ff,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.72,
      roughness: 0.42,
      metalness: 0.08
    })
  );
  group.add(nucleusMesh);

  let comaTexture = createGlowSpriteTexture(
    'rgba(240, 249, 255, 0.98)',
    'rgba(56, 189, 248, 0.36)'
  );
  const comaSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: comaTexture,
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  group.add(comaSprite);

  const tailGeo = new THREE.CylinderGeometry(r * 0.24, r * 0.05, 1.0, 16, 1, true);
  tailGeo.translate(0, 0.5, 0);
  const tailMesh = new THREE.Mesh(
    tailGeo,
    new THREE.ShaderMaterial({
      vertexShader: TAIL_VERTEX_SHADER,
      fragmentShader: TAIL_FRAGMENT_SHADER,
      uniforms: {
        uOpacity: { value: 0 },
        uTime: { value: 0 }
      },
      transparent: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  group.add(tailMesh);

  const flashLight = new THREE.PointLight(0xbae6fd, 0, 28, 0);
  group.add(flashLight);

  const flashSphere = new THREE.Mesh(
    new THREE.SphereGeometry(r * 0.36, 20, 16),
    new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  group.add(flashSphere);

  const splashRingInner = new THREE.Mesh(
    new THREE.RingGeometry(r * 0.14, r * 0.28, 40),
    new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  group.add(splashRingInner);

  const splashRingOuter = new THREE.Mesh(
    new THREE.RingGeometry(r * 0.26, r * 0.42, 44),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  group.add(splashRingOuter);

  const positions = new Float32Array(EJECTA_COUNT * 3);
  const colors = new Float32Array(EJECTA_COUNT * 3);
  const ejectaTemplates: EjectaTemplate[] = [];
  for (let i = 0; i < EJECTA_COUNT; i++) {
    const angle = EJECTA_RAND() * Math.PI * 2;
    const spread = 0.55 + EJECTA_RAND() * 0.85;
    ejectaTemplates.push({
      tx: Math.cos(angle) * spread,
      ty: Math.sin(angle) * spread,
      outSpeed: 1.45 + EJECTA_RAND() * 2.25,
      tanSpeed: 0.95 + EJECTA_RAND() * 2.4
    });
    const mix = EJECTA_RAND();
    colors[i * 3] = 0.72 + mix * 0.26;
    colors[i * 3 + 1] = 0.91 + mix * 0.08;
    colors[i * 3 + 2] = 1.0;
  }

  const ejectaGeo = new THREE.BufferGeometry();
  ejectaGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  ejectaGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  let dotTexture = createStarDotTexture();
  const ejectaParticles = new THREE.Points(
    ejectaGeo,
    new THREE.PointsMaterial({
      size: 0.34,
      map: dotTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true
    })
  );
  group.add(ejectaParticles);

  const visuals: IceCometVisuals = {
    group,
    nucleusMesh,
    comaSprite,
    tailMesh,
    flashLight,
    flashSphere,
    splashRingInner,
    splashRingOuter,
    ejectaParticles,
    ejectaTemplates,
    normalVec: new THREE.Vector3(0.45, 0.32, 0.83).normalize(),
    tangentA: new THREE.Vector3(1, 0, 0),
    tangentB: new THREE.Vector3(0, 1, 0),
    camWorldScratch: new THREE.Vector3(),
    earthWorldScratch: new THREE.Vector3(),
    toCamScratch: new THREE.Vector3(),
    clickIndex: 0,
    comaTexture,
    dotTexture,
    disposed: false
  };

  buildBasis(visuals.normalVec, visuals.tangentA, visuals.tangentB);

  ctx.renderer.domElement.addEventListener('webglcontextrestored', () => {
    if (visuals.disposed) {
      return;
    }
    visuals.comaTexture.dispose();
    visuals.dotTexture.dispose();
    comaTexture = createGlowSpriteTexture(
      'rgba(240, 249, 255, 0.98)',
      'rgba(56, 189, 248, 0.36)'
    );
    dotTexture = createStarDotTexture();
    visuals.comaTexture = comaTexture;
    visuals.dotTexture = dotTexture;
    visuals.comaSprite.material.map = comaTexture;
    visuals.comaSprite.material.needsUpdate = true;
    visuals.ejectaParticles.material.map = dotTexture;
    visuals.ejectaParticles.material.needsUpdate = true;
  });

  return visuals;
}

export function triggerIceCometImpactVisual(
  visuals: IceCometVisuals,
  ctx: SceneContext
): void {
  ctx.camera.getWorldPosition(visuals.camWorldScratch);
  ctx.earthMesh.getWorldPosition(visuals.earthWorldScratch);
  visuals.toCamScratch.subVectors(visuals.camWorldScratch, visuals.earthWorldScratch);
  if (visuals.toCamScratch.lengthSq() < 1e-4) {
    visuals.toCamScratch.set(0.3, 0.3, 0.9).normalize();
  } else {
    visuals.toCamScratch.normalize();
  }

  const side = visuals.clickIndex % 2 === 0 ? 1 : -1;
  visuals.clickIndex += 1;
  const azOffset = side * (0.42 + IMPACT_RAND() * 0.44);
  const elOffset = 0.22 + (IMPACT_RAND() - 0.35) * 0.42;

  buildBasis(visuals.toCamScratch, visuals.tangentA, visuals.tangentB);
  visuals.normalVec
    .copy(visuals.toCamScratch)
    .multiplyScalar(Math.cos(azOffset))
    .addScaledVector(visuals.tangentA, Math.sin(azOffset))
    .addScaledVector(visuals.tangentB, elOffset)
    .normalize();
  buildBasis(visuals.normalVec, visuals.tangentA, visuals.tangentB);

  visuals.group.visible = true;
}

export function clearIceCometVisuals(visuals: IceCometVisuals): void {
  visuals.group.visible = false;
  visuals.nucleusMesh.visible = false;
  visuals.comaSprite.visible = false;
  visuals.comaSprite.material.opacity = 0;
  visuals.tailMesh.visible = false;
  visuals.tailMesh.material.uniforms.uOpacity.value = 0;
  visuals.flashLight.intensity = 0;
  visuals.flashSphere.visible = false;
  visuals.flashSphere.material.opacity = 0;
  visuals.splashRingInner.visible = false;
  visuals.splashRingInner.material.opacity = 0;
  visuals.splashRingOuter.visible = false;
  visuals.splashRingOuter.material.opacity = 0;
  visuals.ejectaParticles.visible = false;
  visuals.ejectaParticles.material.opacity = 0;
}

export function updateIceCometVisuals(
  visuals: IceCometVisuals,
  ctx: SceneContext,
  state: SimulationState,
  _dtSec: number
): void {
  if (!state.iceComet.active || state.solar.engulfed) {
    if (visuals.group.visible) {
      clearIceCometVisuals(visuals);
    }
    return;
  }

  const t = state.iceComet.elapsedSec;
  const earthR = VISUAL_SCALES.EARTH_VISUAL_RADIUS * state.earthRadius;
  const nx = visuals.normalVec.x;
  const ny = visuals.normalVec.y;
  const nz = visuals.normalVec.z;

  visuals.group.visible = true;
  visuals.group.position.copy(ctx.earthMesh.position);

  if (t < ICE_COMET_IMPACT_SEC) {
    const p = Math.max(0, Math.min(1, t / ICE_COMET_IMPACT_SEC));
    const eased = p * (0.48 + 0.52 * p);
    const dist = earthR * (5.2 - eased * 4.19);
    const px = nx * dist;
    const py = ny * dist;
    const pz = nz * dist;

    visuals.nucleusMesh.visible = true;
    visuals.nucleusMesh.position.set(px, py, pz);
    visuals.nucleusMesh.scale.setScalar(state.earthRadius);
    visuals.nucleusMesh.rotation.set(t * 2.8, t * 3.6, t * 1.9);

    const comaFade = Math.min(1, p * 2.8);
    const comaSize = earthR * (0.85 + p * 0.55);
    visuals.comaSprite.visible = true;
    visuals.comaSprite.position.set(px, py, pz);
    visuals.comaSprite.scale.set(comaSize, comaSize, 1);
    visuals.comaSprite.material.opacity = comaFade * 0.92;

    const tailLen = earthR * (1.8 + p * 1.9);
    visuals.tailMesh.visible = true;
    visuals.tailMesh.position.set(px, py, pz);
    visuals.tailMesh.quaternion.setFromUnitVectors(Y_UP, visuals.normalVec);
    visuals.tailMesh.scale.set(state.earthRadius, tailLen, state.earthRadius);
    visuals.tailMesh.material.uniforms.uOpacity.value = Math.min(1, p * 2.4) * 0.92;
    visuals.tailMesh.material.uniforms.uTime.value = t;
  } else {
    visuals.nucleusMesh.visible = false;
    visuals.comaSprite.visible = false;
    visuals.tailMesh.visible = false;
  }

  if (t >= ICE_COMET_IMPACT_SEC) {
    const bt = t - ICE_COMET_IMPACT_SEC;
    const surfaceDist = earthR * 1.015;
    const sx = nx * surfaceDist;
    const sy = ny * surfaceDist;
    const sz = nz * surfaceDist;

    const lightFade = Math.exp(-bt * 4.4);
    visuals.flashLight.position.set(nx * (earthR * 1.45), ny * (earthR * 1.45), nz * (earthR * 1.45));
    visuals.flashLight.intensity = lightFade * 11.5;

    const flashFade = Math.exp(-bt * 3.5);
    visuals.flashSphere.visible = flashFade > 0.015;
    visuals.flashSphere.position.set(sx, sy, sz);
    visuals.flashSphere.scale.setScalar(state.earthRadius * (0.45 + bt * 2.55));
    visuals.flashSphere.material.opacity = flashFade * 0.88;

    const innerFade = Math.exp(-bt * 2.35);
    visuals.splashRingInner.visible = innerFade > 0.015;
    visuals.splashRingInner.position.set(sx * 1.03, sy * 1.03, sz * 1.03);
    visuals.splashRingInner.quaternion.setFromUnitVectors(Z_AXIS, visuals.normalVec);
    visuals.splashRingInner.scale.setScalar(state.earthRadius * (0.52 + bt * 3.25));
    visuals.splashRingInner.material.opacity = innerFade * 0.94;

    const outerFade = Math.exp(-bt * 1.75);
    visuals.splashRingOuter.visible = outerFade > 0.015;
    visuals.splashRingOuter.position.set(sx * 1.045, sy * 1.045, sz * 1.045);
    visuals.splashRingOuter.quaternion.setFromUnitVectors(Z_AXIS, visuals.normalVec);
    visuals.splashRingOuter.scale.setScalar(state.earthRadius * (0.68 + bt * 4.65));
    visuals.splashRingOuter.material.opacity = outerFade * 0.72;

    const ejectaFade = Math.exp(-bt * 1.42);
    visuals.ejectaParticles.visible = ejectaFade > 0.02;
    if (visuals.ejectaParticles.visible) {
      const attr = visuals.ejectaParticles.geometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      const gravity = 1.65;
      for (let i = 0; i < EJECTA_COUNT; i++) {
        const tpl = visuals.ejectaTemplates[i];
        const radialOut = Math.max(0, tpl.outSpeed * bt - 0.5 * gravity * bt * bt);
        const tangentDist = tpl.tanSpeed * bt;
        arr[i * 3] =
          sx +
          nx * (radialOut * state.earthRadius) +
          (visuals.tangentA.x * tpl.tx + visuals.tangentB.x * tpl.ty) *
            tangentDist *
            state.earthRadius;
        arr[i * 3 + 1] =
          sy +
          ny * (radialOut * state.earthRadius) +
          (visuals.tangentA.y * tpl.tx + visuals.tangentB.y * tpl.ty) *
            tangentDist *
            state.earthRadius;
        arr[i * 3 + 2] =
          sz +
          nz * (radialOut * state.earthRadius) +
          (visuals.tangentA.z * tpl.tx + visuals.tangentB.z * tpl.ty) *
            tangentDist *
            state.earthRadius;
      }
      attr.needsUpdate = true;
      visuals.ejectaParticles.material.size = 0.28 + state.earthRadius * 0.14;
      visuals.ejectaParticles.material.opacity = ejectaFade * 0.96;
    }
  } else {
    visuals.flashLight.intensity = 0;
    visuals.flashSphere.visible = false;
    visuals.splashRingInner.visible = false;
    visuals.splashRingOuter.visible = false;
    visuals.ejectaParticles.visible = false;
  }
}

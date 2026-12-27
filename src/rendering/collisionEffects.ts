import * as THREE from 'three';
import { VISUAL_SCALES } from '../config/constants';
import { CollisionRegime, OrbitStatus } from '../config/enums';
import {
  getProtoMoonRecessionProgress,
  hasActiveProtoMoon
} from '../physics/orbitalMath';
import { createDefaultCollisionMetrics } from '../state/simulationState';
import { SimulationState } from '../types/simulation';
import { createSeededRandom } from '../utils/random';
import { getMaxSafeLocalOrbitUnits, SceneContext } from './sceneSetup';
import { createDebrisRingTexture, createStarDotTexture } from './textures/effectsTextures';

interface DebrisFragment {
  mesh: THREE.Mesh<THREE.DodecahedronGeometry, THREE.MeshStandardMaterial>;
  baseScale: THREE.Vector3;
  hotColor: THREE.Color;
  coolColor: THREE.Color;
  orbitRadius: number;
  orbitAngle: number;
  orbitSpeed: number;
  heightOffset: number;
  escaping: boolean;
  escapeVelocity: THREE.Vector3;
  angularVelocity: THREE.Vector3;
}

export interface CollisionEffectsState {
  debrisGroup: THREE.Group | null;
  debrisRing: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial> | null;
  protoMoonMesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshStandardMaterial> | null;
  protoMoonBaseOrbitRadius: number;
  fragments: DebrisFragment[];
  particles: THREE.Points | null;
  particleAngles: Float32Array;
  particleRadii: Float32Array;
  particleSpeeds: Float32Array;
  particleHeights: Float32Array;
  particleEscaping: Uint8Array;
  particleEscapeVels: THREE.Vector3[];
  lastParticleHeat: number;
  shockwaveSphere: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial> | null;
  shockwaveRing: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial> | null;
  flashLight: THREE.PointLight | null;
  ownedGeometries: THREE.BufferGeometry[];
  ownedMaterials: THREE.Material[];
  ownedTextures: THREE.Texture[];
  contextRestoreCleanup: (() => void) | null;
}

const HOT_RING_COLOR = new THREE.Color(0xf97316);
const COOL_RING_COLOR = new THREE.Color(0x94a3b8);
const RING_TILT_X = Math.PI / 2 - 0.14;

export function createCollisionEffectsState(): CollisionEffectsState {
  return {
    debrisGroup: null,
    debrisRing: null,
    protoMoonMesh: null,
    protoMoonBaseOrbitRadius: 5.1,
    fragments: [],
    particles: null,
    particleAngles: new Float32Array(0),
    particleRadii: new Float32Array(0),
    particleSpeeds: new Float32Array(0),
    particleHeights: new Float32Array(0),
    particleEscaping: new Uint8Array(0),
    particleEscapeVels: [],
    lastParticleHeat: -1,
    shockwaveSphere: null,
    shockwaveRing: null,
    flashLight: null,
    ownedGeometries: [],
    ownedMaterials: [],
    ownedTextures: [],
    contextRestoreCleanup: null
  };
}

function disposeOwnedResources(effects: CollisionEffectsState): void {
  if (effects.contextRestoreCleanup) {
    effects.contextRestoreCleanup();
    effects.contextRestoreCleanup = null;
  }
  for (const texture of effects.ownedTextures) {
    texture.dispose();
  }
  for (const material of effects.ownedMaterials) {
    material.dispose();
  }
  for (const geometry of effects.ownedGeometries) {
    geometry.dispose();
  }
  effects.ownedTextures = [];
  effects.ownedMaterials = [];
  effects.ownedGeometries = [];
}

export function clearCollisionDebris(
  ctx: SceneContext,
  effects: CollisionEffectsState,
  state: SimulationState
): void {
  if (effects.debrisGroup) {
    ctx.earthSystemGroup.remove(effects.debrisGroup);
  }
  disposeOwnedResources(effects);
  effects.debrisGroup = null;
  effects.debrisRing = null;
  effects.protoMoonMesh = null;
  effects.fragments = [];
  effects.particles = null;
  effects.particleAngles = new Float32Array(0);
  effects.particleRadii = new Float32Array(0);
  effects.particleSpeeds = new Float32Array(0);
  effects.particleHeights = new Float32Array(0);
  effects.particleEscaping = new Uint8Array(0);
  effects.particleEscapeVels = [];
  effects.lastParticleHeat = -1;
  effects.shockwaveSphere = null;
  effects.shockwaveRing = null;
  effects.flashLight = null;
  state.collision = createDefaultCollisionMetrics();
  state.rocheBreakupProgress = 0;

  ctx.earthMesh.visible = true;
  ctx.earthMesh.material.emissive.setHex(0x0b1729);
  ctx.earthMesh.material.emissiveIntensity = 0.34;
  ctx.earthAtmoMesh.visible = true;
  ctx.earthTideBulge.visible = true;
  ctx.moonMesh.visible = true;
  ctx.moonMesh.scale.setScalar(state.moonRadiusMultiplier);
  ctx.moonMesh.material.emissive.setHex(0x111827);
  ctx.moonMesh.material.emissiveIntensity = 0.24;
}

export function spawnCollisionDebris(
  ctx: SceneContext,
  effects: CollisionEffectsState,
  state: SimulationState
): void {
  if (effects.debrisGroup) {
    ctx.earthSystemGroup.remove(effects.debrisGroup);
  }
  disposeOwnedResources(effects);

  const ownedGeometries: THREE.BufferGeometry[] = [];
  const ownedMaterials: THREE.Material[] = [];
  const ownedTextures: THREE.Texture[] = [];
  const rand = createSeededRandom(42071);
  const coll = state.collision;
  const debrisScale = Math.max(0.35, Math.min(2.4, coll.debrisMassScale));
  const ringScaleClamped = Math.min(1.6, debrisScale);
  const escapeFrac = Math.max(0.04, Math.min(0.65, coll.escapeFraction));
  const escapingThresholdIdx = Math.max(12, Math.round(64 * (1 - escapeFrac)));
  const ringOuterFactor = 2.5 + 0.9 * ringScaleClamped;
  const isRoche = coll.regime === CollisionRegime.RocheDisintegration;
  const flashPeak = isRoche ? 3.5 : 11.0 * debrisScale;

  ctx.earthMesh.visible = true;
  ctx.earthAtmoMesh.visible = true;
  ctx.earthTideBulge.visible = false;
  ctx.moonMesh.visible = false;

  ctx.earthMesh.position.set(0, 0, 0);
  ctx.earthAtmoMesh.position.set(0, 0, 0);

  const debrisGroup = new THREE.Group();
  debrisGroup.position.set(0, 0, 0);
  ctx.earthSystemGroup.add(debrisGroup);

  const earthVisR = VISUAL_SCALES.EARTH_VISUAL_RADIUS * state.earthRadius;

  const flashLight = new THREE.PointLight(0xffedd5, flashPeak, 55 + debrisScale * 22, 0);
  debrisGroup.add(flashLight);

  const shockwaveSphereGeo = new THREE.SphereGeometry(earthVisR * 0.95, 24, 24);
  const shockwaveSphereMat = new THREE.MeshBasicMaterial({
    color: 0xfef08a,
    transparent: true,
    opacity: Math.min(1.0, 0.72 + 0.2 * ringScaleClamped),
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  ownedGeometries.push(shockwaveSphereGeo);
  ownedMaterials.push(shockwaveSphereMat);
  const shockwaveSphere = new THREE.Mesh(shockwaveSphereGeo, shockwaveSphereMat);
  debrisGroup.add(shockwaveSphere);

  const shockwaveRingGeo = new THREE.RingGeometry(earthVisR * 0.9, earthVisR * 1.55, 48);
  const shockwaveRingMat = new THREE.MeshBasicMaterial({
    color: 0xf97316,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: Math.min(1.0, 0.65 + 0.25 * ringScaleClamped),
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  ownedGeometries.push(shockwaveRingGeo);
  ownedMaterials.push(shockwaveRingMat);
  const shockwaveRing = new THREE.Mesh(shockwaveRingGeo, shockwaveRingMat);
  shockwaveRing.rotation.x = RING_TILT_X;
  debrisGroup.add(shockwaveRing);

  const debrisRingTex = createDebrisRingTexture();
  const debrisRingGeo = new THREE.RingGeometry(earthVisR * 1.48, earthVisR * ringOuterFactor, 72);
  const debrisRingMat = new THREE.MeshBasicMaterial({
    map: debrisRingTex,
    color: 0xf97316,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0,
    depthWrite: false
  });
  ownedTextures.push(debrisRingTex);
  ownedGeometries.push(debrisRingGeo);
  ownedMaterials.push(debrisRingMat);
  const debrisRing = new THREE.Mesh(debrisRingGeo, debrisRingMat);
  debrisRing.rotation.x = RING_TILT_X;
  debrisGroup.add(debrisRing);

  const ringPlane = new THREE.Group();
  ringPlane.rotation.x = RING_TILT_X - Math.PI / 2;
  debrisGroup.add(ringPlane);

  const protoMoonBaseOrbitRadius = earthVisR * Math.max(2.9, ringOuterFactor * 1.03);
  const protoMoonGeo = new THREE.SphereGeometry(
    VISUAL_SCALES.MOON_VISUAL_RADIUS * Math.max(0.2, coll.protoMoonRadiusRatio),
    28,
    28
  );
  const protoMoonMat = new THREE.MeshStandardMaterial({
    map: ctx.moonTexture,
    emissive: 0x111827,
    emissiveIntensity: 0.24,
    roughness: 0.84,
    metalness: 0.04
  });
  ownedGeometries.push(protoMoonGeo);
  ownedMaterials.push(protoMoonMat);
  const protoMoonMesh = new THREE.Mesh(protoMoonGeo, protoMoonMat);
  protoMoonMesh.visible = false;
  protoMoonMesh.scale.setScalar(0.01);
  ringPlane.add(protoMoonMesh);

  const fragmentGeometry = new THREE.DodecahedronGeometry(0.16, 0);
  ownedGeometries.push(fragmentGeometry);
  const fragments: DebrisFragment[] = [];
  const fragSizeBoost = 0.7 + 0.35 * debrisScale;
  for (let i = 0; i < 64; i++) {
    const isHotter = rand() > 0.35;
    const hotColor = new THREE.Color(isHotter ? 0xea580c : 0xc2410c);
    const coolColor = new THREE.Color(isHotter ? 0x94a3b8 : 0x64748b);
    const material = new THREE.MeshStandardMaterial({
      color: hotColor.clone(),
      emissive: new THREE.Color(0xf97316),
      emissiveIntensity: isHotter ? 1.2 : 0.4,
      roughness: 0.88
    });
    ownedMaterials.push(material);
    const mesh = new THREE.Mesh(fragmentGeometry, material);
    const scale = (0.4 + rand() * 1.1) * fragSizeBoost;
    const baseScale = new THREE.Vector3(
      scale,
      scale * (0.55 + rand() * 0.5),
      scale * (0.55 + rand() * 0.5)
    );
    mesh.scale.copy(baseScale);

    const orbitAngle = rand() * Math.PI * 2;
    const orbitRadius = earthVisR * (1.45 + rand() * (ringOuterFactor - 1.45));
    const orbitSpeed = 0.72 / Math.sqrt(Math.max(1, orbitRadius));
    const heightOffset = (rand() - 0.5) * earthVisR * (0.28 + 0.14 * ringScaleClamped);
    const escaping = i >= escapingThresholdIdx;

    const escapeSpeed = (2.6 + rand() * 3.8) * (0.75 + 0.35 * ringScaleClamped);
    const escapeVelocity = new THREE.Vector3(
      Math.cos(orbitAngle) * escapeSpeed,
      (rand() - 0.5) * escapeSpeed * 0.4,
      Math.sin(orbitAngle) * escapeSpeed
    );

    mesh.position.set(
      Math.cos(orbitAngle) * earthVisR * 1.05,
      heightOffset * 0.4,
      Math.sin(orbitAngle) * earthVisR * 1.05
    );

    const angularVelocity = new THREE.Vector3(
      (rand() - 0.5) * 3.5,
      (rand() - 0.5) * 3.5,
      (rand() - 0.5) * 3.5
    );

    ringPlane.add(mesh);
    fragments.push({
      mesh,
      baseScale,
      hotColor,
      coolColor,
      orbitRadius,
      orbitAngle,
      orbitSpeed,
      heightOffset,
      escaping,
      escapeVelocity,
      angularVelocity
    });
  }

  const particleCount = 960;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const particleAngles = new Float32Array(particleCount);
  const particleRadii = new Float32Array(particleCount);
  const particleSpeeds = new Float32Array(particleCount);
  const particleHeights = new Float32Array(particleCount);
  const particleEscaping = new Uint8Array(particleCount);
  const particleEscapeVels: THREE.Vector3[] = [];

  for (let i = 0; i < particleCount; i++) {
    const angle = rand() * Math.PI * 2;
    const radius = earthVisR * (1.42 + rand() * (ringOuterFactor - 1.4));
    const height = (rand() - 0.5) * earthVisR * (0.24 + 0.14 * ringScaleClamped);
    const speed = 0.78 / Math.sqrt(Math.max(1, radius));
    const isEscaping = rand() < escapeFrac ? 1 : 0;

    particleAngles[i] = angle;
    particleRadii[i] = radius;
    particleSpeeds[i] = speed;
    particleHeights[i] = height;
    particleEscaping[i] = isEscaping;

    const eSpeed = (2.0 + rand() * 5.2) * (0.75 + 0.35 * ringScaleClamped);
    particleEscapeVels.push(
      new THREE.Vector3(
        Math.cos(angle) * eSpeed,
        (rand() - 0.5) * eSpeed * 0.45,
        Math.sin(angle) * eSpeed
      )
    );

    positions[i * 3] = Math.cos(angle) * earthVisR * 1.02;
    positions[i * 3 + 1] = height;
    positions[i * 3 + 2] = Math.sin(angle) * earthVisR * 1.02;

    colors[i * 3] = 1.0;
    colors[i * 3 + 1] = 0.55;
    colors[i * 3 + 2] = 0.22;
  }

  const particleTex = createStarDotTexture();
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const particleMaterial = new THREE.PointsMaterial({
    size: 0.36,
    map: particleTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  ownedTextures.push(particleTex);
  ownedGeometries.push(particleGeometry);
  ownedMaterials.push(particleMaterial);
  const particles = new THREE.Points(particleGeometry, particleMaterial);
  ringPlane.add(particles);

  const canvas = ctx.renderer.domElement;
  const handleContextRestored = (): void => {
    const nextRingTex = createDebrisRingTexture();
    const nextParticleTex = createStarDotTexture();
    if (debrisRingMat.map) {
      debrisRingMat.map.dispose();
    }
    debrisRingMat.map = nextRingTex;
    debrisRingMat.needsUpdate = true;
    if (particleMaterial.map) {
      particleMaterial.map.dispose();
    }
    particleMaterial.map = nextParticleTex;
    particleMaterial.needsUpdate = true;
    effects.ownedTextures = [nextRingTex, nextParticleTex];
  };
  canvas.addEventListener('webglcontextrestored', handleContextRestored);

  effects.debrisGroup = debrisGroup;
  effects.debrisRing = debrisRing;
  effects.protoMoonMesh = protoMoonMesh;
  effects.protoMoonBaseOrbitRadius = protoMoonBaseOrbitRadius;
  effects.fragments = fragments;
  effects.particles = particles;
  effects.particleAngles = particleAngles;
  effects.particleRadii = particleRadii;
  effects.particleSpeeds = particleSpeeds;
  effects.particleHeights = particleHeights;
  effects.particleEscaping = particleEscaping;
  effects.particleEscapeVels = particleEscapeVels;
  effects.lastParticleHeat = 1.0;
  effects.shockwaveSphere = shockwaveSphere;
  effects.shockwaveRing = shockwaveRing;
  effects.flashLight = flashLight;
  effects.ownedGeometries = ownedGeometries;
  effects.ownedMaterials = ownedMaterials;
  effects.ownedTextures = ownedTextures;
  effects.contextRestoreCleanup = (): void => {
    canvas.removeEventListener('webglcontextrestored', handleContextRestored);
  };
}

export function stepCollisionDebris(
  effects: CollisionEffectsState,
  state: SimulationState,
  dtSec: number
): void {
  if (state.status !== OrbitStatus.Collided || !effects.debrisGroup) {
    return;
  }

  state.collision.timer += dtSec;
  const t = state.collision.timer;
  const age = state.collision.postCollisionYears;
  const isRoche = state.collision.regime === CollisionRegime.RocheDisintegration;
  const ringHeat =
    (isRoche ? 0.38 : 1.0) *
    Math.exp(-age / (9.0 * Math.max(0.25, state.collision.coolingScale)));
  const coolProgress = 1 - ringHeat;
  const ringRemaining = state.collision.ringRemaining;
  const protoProgress = state.collision.protoMoonProgress;
  const recession = getProtoMoonRecessionProgress(state);
  const debrisScale = Math.max(0.35, Math.min(2.4, state.collision.debrisMassScale));
  const ringScaleClamped = Math.min(1.5, debrisScale);
  const boundFragCount = Math.max(
    12,
    Math.round(64 * (1 - Math.max(0.04, Math.min(0.65, state.collision.escapeFraction))))
  );
  const earthVisR = VISUAL_SCALES.EARTH_VISUAL_RADIUS * state.earthRadius;
  const maxSafeLocal = getMaxSafeLocalOrbitUnits(state);
  const ringOuter = earthVisR * (2.5 + 0.9 * Math.min(1.6, debrisScale));
  const groupScale = Math.min(1, maxSafeLocal / Math.max(0.1, ringOuter));
  effects.debrisGroup.scale.setScalar(groupScale);

  if (effects.flashLight) {
    const peak = isRoche ? 3.5 : 11.0 * debrisScale;
    effects.flashLight.intensity = Math.max(0, peak * Math.exp(-t * 1.9));
  }
  if (effects.shockwaveSphere) {
    const s = 1 + t * (5.2 + 1.8 * ringScaleClamped);
    effects.shockwaveSphere.scale.set(s, s, s);
    effects.shockwaveSphere.material.opacity = Math.max(
      0,
      Math.min(1, 0.72 + 0.2 * ringScaleClamped) * Math.exp(-t * 1.6)
    );
  }
  if (effects.shockwaveRing) {
    const sr = 1 + t * (6.2 + 2.1 * ringScaleClamped);
    effects.shockwaveRing.scale.set(sr, sr, 1);
    effects.shockwaveRing.material.opacity = Math.max(
      0,
      Math.min(1, 0.65 + 0.25 * ringScaleClamped) * Math.exp(-t * 0.8)
    );
  }
  if (effects.debrisRing) {
    const fadeIn = Math.min(1, Math.max(0, (t - 0.3) * 0.45));
    const maxOpacity = Math.min(0.92, 0.42 + 0.24 * ringScaleClamped);
    effects.debrisRing.material.opacity = fadeIn * maxOpacity * ringRemaining;
    effects.debrisRing.material.color.copy(HOT_RING_COLOR).lerp(COOL_RING_COLOR, coolProgress);
    effects.debrisRing.rotation.z += dtSec * 0.14;
  }

  if (effects.protoMoonMesh) {
    if (protoProgress > 0.02 && hasActiveProtoMoon(state)) {
      effects.protoMoonMesh.visible = true;
      const scale = 0.18 + protoProgress * 0.82;
      effects.protoMoonMesh.scale.setScalar(scale);
      const rawOrbitR = effects.protoMoonBaseOrbitRadius + recession * 1.65;
      const orbitR = Math.min(rawOrbitR, maxSafeLocal / Math.max(0.1, groupScale));
      const angle = state.collision.protoMoonAngleRad;
      effects.protoMoonMesh.position.set(
        Math.cos(angle) * orbitR,
        0,
        Math.sin(angle) * orbitR
      );
      effects.protoMoonMesh.rotation.y += dtSec * 0.25;
    } else {
      effects.protoMoonMesh.visible = false;
    }
  }

  const settleBlend = 1 - Math.exp(-dtSec * 2.2);
  const fragEmissive = ringHeat > 0.01 ? ringHeat * 1.15 : 0;
  const fragShrink = Math.max(0.18, Math.sqrt(ringRemaining)) * (1 - protoProgress * 0.28);

  for (let i = 0; i < effects.fragments.length; i++) {
    const fragment = effects.fragments[i];
    if (fragment.escaping) {
      fragment.mesh.position.addScaledVector(fragment.escapeVelocity, dtSec);
      fragment.escapeVelocity.multiplyScalar(Math.exp(-dtSec * 0.18));
      fragment.mesh.visible = ringRemaining > 0.25;
    } else {
      fragment.mesh.visible = i / boundFragCount <= ringRemaining * 1.15;
      fragment.orbitAngle += fragment.orbitSpeed * dtSec;
      const targetX = Math.cos(fragment.orbitAngle) * fragment.orbitRadius;
      const targetZ = Math.sin(fragment.orbitAngle) * fragment.orbitRadius;
      const targetY = fragment.heightOffset * (1 - Math.min(1, age / 80) * 0.82);
      fragment.mesh.position.x += (targetX - fragment.mesh.position.x) * settleBlend;
      fragment.mesh.position.y += (targetY - fragment.mesh.position.y) * settleBlend;
      fragment.mesh.position.z += (targetZ - fragment.mesh.position.z) * settleBlend;
      fragment.mesh.scale.copy(fragment.baseScale).multiplyScalar(fragShrink);
    }

    fragment.mesh.material.color.copy(fragment.hotColor).lerp(fragment.coolColor, coolProgress);
    fragment.mesh.material.emissiveIntensity = fragEmissive;
    fragment.mesh.rotation.x += fragment.angularVelocity.x * dtSec;
    fragment.mesh.rotation.y += fragment.angularVelocity.y * dtSec;
    fragment.mesh.rotation.z += fragment.angularVelocity.z * dtSec;
  }

  if (effects.particles) {
    const posAttr = effects.particles.geometry.attributes.position as THREE.BufferAttribute;
    const array = posAttr.array as Float32Array;
    const drag = Math.exp(-dtSec * 0.22);

    for (let i = 0; i < effects.particleAngles.length; i++) {
      if (effects.particleEscaping[i] === 1) {
        const v = effects.particleEscapeVels[i];
        array[i * 3] += v.x * dtSec;
        array[i * 3 + 1] += v.y * dtSec;
        array[i * 3 + 2] += v.z * dtSec;
        v.multiplyScalar(drag);
      } else {
        effects.particleAngles[i] += effects.particleSpeeds[i] * dtSec;
        const r = effects.particleRadii[i];
        const a = effects.particleAngles[i];
        const targetX = Math.cos(a) * r;
        const targetZ = Math.sin(a) * r;
        const targetY = effects.particleHeights[i] * (1 - Math.min(1, age / 80) * 0.78);
        array[i * 3] += (targetX - array[i * 3]) * settleBlend;
        array[i * 3 + 1] += (targetY - array[i * 3 + 1]) * settleBlend;
        array[i * 3 + 2] += (targetZ - array[i * 3 + 2]) * settleBlend;
      }
    }
    posAttr.needsUpdate = true;

    if (Math.abs(ringHeat - effects.lastParticleHeat) > 0.025) {
      const colAttr = effects.particles.geometry.attributes.color as THREE.BufferAttribute;
      const colArr = colAttr.array as Float32Array;
      const cr = 0.68 + ringHeat * 0.32;
      const cg = 0.74 - ringHeat * 0.19;
      const cb = 0.82 - ringHeat * 0.60;
      for (let i = 0; i < effects.particleAngles.length; i++) {
        colArr[i * 3] = cr;
        colArr[i * 3 + 1] = cg;
        colArr[i * 3 + 2] = cb;
      }
      colAttr.needsUpdate = true;
      effects.lastParticleHeat = ringHeat;
    }

    const pMat = effects.particles.material as THREE.PointsMaterial;
    pMat.opacity = 0.88 * Math.max(0.04, ringRemaining);
  }
}

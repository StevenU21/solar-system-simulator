import * as THREE from 'three';
import { OrbitStatus } from '../config/enums';
import { SimulationState } from '../types/simulation';
import { SceneContext } from './sceneSetup';

interface DebrisFragment {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
  angularVelocity: THREE.Vector3;
}

export interface CollisionEffectsState {
  debrisGroup: THREE.Group | null;
  fragments: DebrisFragment[];
  particles: THREE.Points | null;
  particleVelocities: THREE.Vector3[];
  shockwaveSphere: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial> | null;
  shockwaveRing: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial> | null;
  flashLight: THREE.PointLight | null;
}

export function createCollisionEffectsState(): CollisionEffectsState {
  return {
    debrisGroup: null,
    fragments: [],
    particles: null,
    particleVelocities: [],
    shockwaveSphere: null,
    shockwaveRing: null,
    flashLight: null
  };
}

export function clearCollisionDebris(
  ctx: SceneContext,
  effects: CollisionEffectsState,
  state: SimulationState
): void {
  if (effects.debrisGroup) {
    ctx.earthSystemGroup.remove(effects.debrisGroup);
  }
  effects.debrisGroup = null;
  effects.fragments = [];
  effects.particles = null;
  effects.particleVelocities = [];
  effects.shockwaveSphere = null;
  effects.shockwaveRing = null;
  effects.flashLight = null;
  state.collision.timer = 0;
  state.collision.shake = 0;

  ctx.earthMesh.visible = true;
  ctx.earthAtmoMesh.visible = true;
  ctx.earthTideBulge.visible = true;
  ctx.companionMesh.visible = true;
  ctx.companionAtmoMesh.visible = state.twinActive;
  ctx.companionTideBulge.visible = state.twinActive;
}

export function spawnCollisionDebris(
  ctx: SceneContext,
  effects: CollisionEffectsState
): void {
  ctx.earthMesh.visible = false;
  ctx.earthAtmoMesh.visible = false;
  ctx.earthTideBulge.visible = false;
  ctx.companionMesh.visible = false;
  ctx.companionAtmoMesh.visible = false;
  ctx.companionTideBulge.visible = false;

  const debrisGroup = new THREE.Group();
  const impactPos = ctx.earthMesh.position.clone().lerp(ctx.companionMesh.position, 0.5);
  debrisGroup.position.copy(impactPos);
  ctx.earthSystemGroup.add(debrisGroup);

  const flashLight = new THREE.PointLight(0xffedd5, 9.0, 45, 0);
  debrisGroup.add(flashLight);

  const shockwaveSphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.4, 24, 24),
    new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending
    })
  );
  debrisGroup.add(shockwaveSphere);

  const shockwaveRing = new THREE.Mesh(
    new THREE.RingGeometry(1.1, 2.2, 48),
    new THREE.MeshBasicMaterial({
      color: 0xf97316,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    })
  );
  shockwaveRing.rotation.x = Math.PI / 2;
  debrisGroup.add(shockwaveRing);

  const fragmentGeometry = new THREE.DodecahedronGeometry(0.28, 0);
  const fragments: DebrisFragment[] = [];
  for (let i = 0; i < 54; i++) {
    const isMagma = Math.random() > 0.35;
    const material = new THREE.MeshStandardMaterial({
      color: isMagma ? 0xea580c : 0x57534e,
      emissive: isMagma ? 0xf97316 : 0x7c2d12,
      emissiveIntensity: isMagma ? 1.4 : 0.45,
      roughness: 0.85
    });
    const mesh = new THREE.Mesh(fragmentGeometry, material);
    const scale = 0.45 + Math.random() * 1.45;
    mesh.scale.set(
      scale,
      scale * (0.6 + Math.random() * 0.6),
      scale * (0.6 + Math.random() * 0.6)
    );

    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const speed = 1.6 + Math.random() * 5.2;
    const velocity = new THREE.Vector3(
      Math.sin(phi) * Math.cos(theta) * speed,
      Math.cos(phi) * speed * 0.55,
      Math.sin(phi) * Math.sin(theta) * speed
    );
    const angularVelocity = new THREE.Vector3(
      (Math.random() - 0.5) * 4,
      (Math.random() - 0.5) * 4,
      (Math.random() - 0.5) * 4
    );

    debrisGroup.add(mesh);
    fragments.push({ mesh, velocity, angularVelocity });
  }

  const particleCount = 900;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const particleVelocities: THREE.Vector3[] = [];

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 0.8;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 0.8;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 0.8;

    const heat = Math.random();
    colors[i * 3] = 1.0;
    colors[i * 3 + 1] = 0.35 + heat * 0.55;
    colors[i * 3 + 2] = heat * 0.25;

    const angle = Math.random() * Math.PI * 2;
    const speed = 0.9 + Math.random() * 7.5;
    particleVelocities.push(
      new THREE.Vector3(
        Math.cos(angle) * speed,
        (Math.random() - 0.5) * speed * 0.45,
        Math.sin(angle) * speed
      )
    );
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const particleMaterial = new THREE.PointsMaterial({
    size: 0.28,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending
  });
  const particles = new THREE.Points(particleGeometry, particleMaterial);
  debrisGroup.add(particles);

  effects.debrisGroup = debrisGroup;
  effects.fragments = fragments;
  effects.particles = particles;
  effects.particleVelocities = particleVelocities;
  effects.shockwaveSphere = shockwaveSphere;
  effects.shockwaveRing = shockwaveRing;
  effects.flashLight = flashLight;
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
  state.collision.shake = Math.max(0, state.collision.shake - dtSec * 1.1);

  if (effects.flashLight) {
    effects.flashLight.intensity = Math.max(0, 9.0 * Math.exp(-t * 1.8));
  }
  if (effects.shockwaveSphere) {
    const s = 1 + t * 7.5;
    effects.shockwaveSphere.scale.set(s, s, s);
    effects.shockwaveSphere.material.opacity = Math.max(0, 0.92 * Math.exp(-t * 1.4));
  }
  if (effects.shockwaveRing) {
    const sr = 1 + t * 8.5;
    effects.shockwaveRing.scale.set(sr, sr, 1);
    effects.shockwaveRing.material.opacity = Math.max(0, 0.85 * Math.exp(-t * 0.7));
  }

  const drag = Math.exp(-dtSec * 0.32);
  const angleStep = dtSec * 0.16;
  const cosStep = Math.cos(angleStep);
  const sinStep = Math.sin(angleStep);

  for (const fragment of effects.fragments) {
    fragment.mesh.position.addScaledVector(fragment.velocity, dtSec);
    fragment.velocity.multiplyScalar(drag);
    const p = fragment.mesh.position;
    const nx = p.x * cosStep - p.z * sinStep;
    const nz = p.x * sinStep + p.z * cosStep;
    p.x = nx;
    p.z = nz;
    fragment.mesh.rotation.x += fragment.angularVelocity.x * dtSec;
    fragment.mesh.rotation.y += fragment.angularVelocity.y * dtSec;
    fragment.mesh.rotation.z += fragment.angularVelocity.z * dtSec;
  }

  if (effects.particles) {
    const posAttr = effects.particles.geometry.attributes.position as THREE.BufferAttribute;
    const array = posAttr.array as Float32Array;
    for (let i = 0; i < effects.particleVelocities.length; i++) {
      const v = effects.particleVelocities[i];
      array[i * 3] += v.x * dtSec;
      array[i * 3 + 1] += v.y * dtSec;
      array[i * 3 + 2] += v.z * dtSec;
      v.multiplyScalar(drag);
    }
    posAttr.needsUpdate = true;
    effects.particles.rotation.y += dtSec * 0.12;
  }
}

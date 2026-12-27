import * as THREE from 'three';
import { VISUAL_SCALES } from '../config/constants';
import { SimulationState } from '../types/simulation';
import { createSeededRandom } from '../utils/random';
import { SceneContext } from './sceneSetup';

const IMPACT_DURATION_SEC = 1.25;
const STREAK_DURATION_SEC = 0.35;
const IMPACT_RAND = createSeededRandom(5101);

export interface IceCometVisuals {
  group: THREE.Group;
  streakMesh: THREE.Mesh<THREE.CylinderGeometry, THREE.MeshBasicMaterial>;
  flashSphere: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  splashRing: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  active: boolean;
  elapsedSec: number;
  azimuthRad: number;
  elevationRad: number;
}

export function createIceCometVisuals(ctx: SceneContext): IceCometVisuals {
  const group = new THREE.Group();
  group.visible = false;
  ctx.earthSystemGroup.add(group);

  const r = VISUAL_SCALES.EARTH_VISUAL_RADIUS;
  const streakGeo = new THREE.CylinderGeometry(0.03, 0.14, r * 2.4, 12, 1, false);
  streakGeo.rotateX(Math.PI / 2);
  const streakMesh = new THREE.Mesh(
    streakGeo,
    new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  group.add(streakMesh);

  const flashSphere = new THREE.Mesh(
    new THREE.SphereGeometry(r * 0.42, 20, 16),
    new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  group.add(flashSphere);

  const splashRing = new THREE.Mesh(
    new THREE.RingGeometry(r * 0.25, r * 0.44, 36),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  group.add(splashRing);

  return {
    group,
    streakMesh,
    flashSphere,
    splashRing,
    active: false,
    elapsedSec: 0,
    azimuthRad: 0.4,
    elevationRad: 0.25
  };
}

export function triggerIceCometImpactVisual(visuals: IceCometVisuals): void {
  visuals.active = true;
  visuals.elapsedSec = 0;
  visuals.azimuthRad = IMPACT_RAND() * Math.PI * 2;
  visuals.elevationRad = (IMPACT_RAND() - 0.5) * 0.9;
  visuals.group.visible = true;
}

export function clearIceCometVisuals(visuals: IceCometVisuals): void {
  visuals.active = false;
  visuals.elapsedSec = 0;
  visuals.group.visible = false;
  visuals.streakMesh.material.opacity = 0;
  visuals.flashSphere.material.opacity = 0;
  visuals.splashRing.material.opacity = 0;
}

export function updateIceCometVisuals(
  visuals: IceCometVisuals,
  ctx: SceneContext,
  state: SimulationState,
  dtSec: number
): void {
  if (!visuals.active || state.solar.engulfed) {
    if (visuals.group.visible) {
      clearIceCometVisuals(visuals);
    }
    return;
  }

  visuals.elapsedSec += dtSec;
  const t = visuals.elapsedSec;
  if (t >= IMPACT_DURATION_SEC) {
    clearIceCometVisuals(visuals);
    return;
  }

  const earthR = VISUAL_SCALES.EARTH_VISUAL_RADIUS * state.earthRadius;
  const cosE = Math.cos(visuals.elevationRad);
  const nx = cosE * Math.sin(visuals.azimuthRad);
  const ny = Math.sin(visuals.elevationRad);
  const nz = cosE * Math.cos(visuals.azimuthRad);

  visuals.group.position.copy(ctx.earthMesh.position);

  if (t < STREAK_DURATION_SEC) {
    const p = t / STREAK_DURATION_SEC;
    const dist = earthR * (3.2 - p * 2.15);
    visuals.streakMesh.visible = true;
    visuals.streakMesh.position.set(nx * dist, ny * dist, nz * dist);
    visuals.streakMesh.lookAt(ctx.earthMesh.position);
    visuals.streakMesh.scale.setScalar(state.earthRadius);
    visuals.streakMesh.material.opacity = Math.min(1, p * 2.5) * 0.92;
  } else {
    visuals.streakMesh.visible = false;
  }

  if (t >= 0.28) {
    const bt = t - 0.28;
    const flashFade = Math.exp(-bt * 4.2);
    const sx = earthR * 1.02;
    visuals.flashSphere.visible = flashFade > 0.02;
    visuals.flashSphere.position.set(nx * sx, ny * sx, nz * sx);
    visuals.flashSphere.scale.setScalar(state.earthRadius * (0.4 + bt * 2.3));
    visuals.flashSphere.material.opacity = flashFade * 0.85;

    const ringFade = Math.exp(-bt * 2.8);
    visuals.splashRing.visible = ringFade > 0.02;
    visuals.splashRing.position.set(nx * (sx * 1.04), ny * (sx * 1.04), nz * (sx * 1.04));
    visuals.splashRing.lookAt(
      visuals.group.position.x + nx * 10,
      visuals.group.position.y + ny * 10,
      visuals.group.position.z + nz * 10
    );
    visuals.splashRing.scale.setScalar(state.earthRadius * (0.55 + bt * 4.2));
    visuals.splashRing.material.opacity = ringFade * 0.9;
  } else {
    visuals.flashSphere.visible = false;
    visuals.splashRing.visible = false;
  }
}

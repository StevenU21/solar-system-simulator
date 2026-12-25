import * as THREE from 'three';
import { PHYSICS_CONSTANTS, VISUAL_SCALES } from '../config/constants';
import {
  getCompanionMassEarthUnits,
  getPrimaryMassEarthUnits
} from '../physics/orbitalMath';
import { SimulationState } from '../types/simulation';
import { createSeededRandom } from '../utils/random';

export interface AsteroidBody {
  mesh: THREE.Mesh;
  xAU: number;
  zAU: number;
  vxAU: number;
  vzAU: number;
  yOffset: number;
  cooldownDays: number;
}

export function createAsteroids(scene: THREE.Scene): AsteroidBody[] {
  const rand = createSeededRandom(888);
  const geometry = new THREE.DodecahedronGeometry(0.26, 0);
  const material = new THREE.MeshStandardMaterial({
    color: 0xfb923c,
    emissive: 0xc2410c,
    emissiveIntensity: 0.45,
    roughness: 0.8
  });

  const asteroids: AsteroidBody[] = [];
  for (let i = 0; i < 36; i++) {
    const mesh = new THREE.Mesh(geometry, material);
    const au = 0.82 + rand() * 0.42;
    const angle = rand() * Math.PI * 2;
    const rUnits = au * VISUAL_SCALES.AU_TO_UNITS;
    const vCirc = Math.sqrt(PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2 / au);
    const yOffset = (rand() - 0.5) * 3.5;

    mesh.position.set(Math.cos(angle) * rUnits, (rand() - 0.5) * 4, -Math.sin(angle) * rUnits);
    scene.add(mesh);

    asteroids.push({
      mesh,
      xAU: Math.cos(angle) * au,
      zAU: -Math.sin(angle) * au,
      vxAU: -Math.sin(angle) * vCirc * (0.94 + rand() * 0.12),
      vzAU: -Math.cos(angle) * vCirc * (0.94 + rand() * 0.12),
      yOffset,
      cooldownDays: 0
    });
  }

  return asteroids;
}

export function stepAsteroids(
  asteroids: AsteroidBody[],
  state: SimulationState,
  dtDays: number
): number {
  if (dtDays <= 0) {
    return 0;
  }

  const step = Math.min(dtDays, 4.0);
  const muSun = state.gravityMultiplier * PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2;
  const totalSystemMass = getPrimaryMassEarthUnits(state) + getCompanionMassEarthUnits(state);
  const ex = state.solar.xAU;
  const ez = state.solar.zAU;
  let deflections = 0;

  for (const asteroid of asteroids) {
    if (asteroid.cooldownDays > 0) {
      asteroid.cooldownDays -= step;
    }

    const rSun = Math.max(0.25, Math.hypot(asteroid.xAU, asteroid.zAU));
    let ax = (-muSun * asteroid.xAU) / (rSun * rSun * rSun);
    let az = (-muSun * asteroid.zAU) / (rSun * rSun * rSun);

    const dx = asteroid.xAU - ex;
    const dz = asteroid.zAU - ez;
    const distEarth = Math.hypot(dx, dz);
    if (distEarth < 0.25) {
      const effectiveDist = Math.max(0.035, distEarth);
      const muEarthAU =
        muSun * (totalSystemMass / PHYSICS_CONSTANTS.SUN_MASS_IN_EARTH_MASSES) * 120;
      ax -= (muEarthAU * dx) / (effectiveDist * effectiveDist * effectiveDist);
      az -= (muEarthAU * dz) / (effectiveDist * effectiveDist * effectiveDist);

      if (distEarth < 0.08 && asteroid.cooldownDays <= 0) {
        deflections++;
        asteroid.cooldownDays = 45;
      }
    }

    asteroid.vxAU += ax * step;
    asteroid.vzAU += az * step;
    asteroid.xAU += asteroid.vxAU * step;
    asteroid.zAU += asteroid.vzAU * step;

    const newRadius = Math.hypot(asteroid.xAU, asteroid.zAU);
    if (newRadius > 4.5 || newRadius < 0.25) {
      const angle = Math.random() * Math.PI * 2;
      const au = 0.88 + Math.random() * 0.28;
      const vCirc = Math.sqrt(muSun / au);
      asteroid.xAU = Math.cos(angle) * au;
      asteroid.zAU = -Math.sin(angle) * au;
      asteroid.vxAU = -Math.sin(angle) * vCirc;
      asteroid.vzAU = -Math.cos(angle) * vCirc;
    }

    asteroid.mesh.position.set(
      asteroid.xAU * VISUAL_SCALES.AU_TO_UNITS,
      asteroid.yOffset,
      asteroid.zAU * VISUAL_SCALES.AU_TO_UNITS
    );
    asteroid.mesh.rotation.y += 0.02;
  }

  return deflections;
}

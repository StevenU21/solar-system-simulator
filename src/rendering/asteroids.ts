import * as THREE from 'three';
import { PHYSICS_CONSTANTS, VISUAL_SCALES } from '../config/constants';
import { computeIntruderHeliocentricAccel } from '../physics/intruderStar';
import { SimulationState } from '../types/simulation';
import { createSeededRandom } from '../utils/random';

export interface AsteroidBody {
  xAU: number;
  zAU: number;
  vxAU: number;
  vzAU: number;
  yOffset: number;
  rotY: number;
  cooldownDays: number;
}

export interface AsteroidField {
  mesh: THREE.InstancedMesh<THREE.DodecahedronGeometry, THREE.MeshStandardMaterial>;
  bodies: AsteroidBody[];
}

const dummy = new THREE.Object3D();

export function createAsteroids(scene: THREE.Scene): AsteroidField {
  const rand = createSeededRandom(888);
  const count = 36;
  const geometry = new THREE.DodecahedronGeometry(0.26, 0);
  const material = new THREE.MeshStandardMaterial({
    color: 0xfb923c,
    emissive: 0xc2410c,
    emissiveIntensity: 0.45,
    roughness: 0.8
  });

  const mesh = new THREE.InstancedMesh(geometry, material, count);
  const bodies: AsteroidBody[] = [];

  for (let i = 0; i < count; i++) {
    const au = 0.82 + rand() * 0.42;
    const angle = rand() * Math.PI * 2;
    const rUnits = au * VISUAL_SCALES.AU_TO_UNITS;
    const vCirc = Math.sqrt(PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2 / au);
    const yOffset = (rand() - 0.5) * 3.5;

    dummy.position.set(Math.cos(angle) * rUnits, yOffset, -Math.sin(angle) * rUnits);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);

    bodies.push({
      xAU: Math.cos(angle) * au,
      zAU: -Math.sin(angle) * au,
      vxAU: -Math.sin(angle) * vCirc * (0.94 + rand() * 0.12),
      vzAU: -Math.cos(angle) * vCirc * (0.94 + rand() * 0.12),
      yOffset,
      rotY: rand() * Math.PI * 2,
      cooldownDays: 0
    });
  }

  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  scene.add(mesh);
  return { mesh, bodies };
}

export function stepAsteroids(
  field: AsteroidField,
  state: SimulationState,
  dtDays: number
): number {
  if (dtDays <= 0) {
    return 0;
  }

  const step = Math.min(dtDays, 4.0);
  const baseSunMu = state.gravityMultiplier * PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2;
  const muSun = baseSunMu * state.sun.massSolar;
  const totalSystemMass = state.earthMass + PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES;
  const earthActive = !state.solar.engulfed;
  const ex = state.solar.xAU;
  const ez = state.solar.zAU;
  const minR = Math.max(0.25, state.sun.engulfRadiusAU * 1.06);
  let deflections = 0;

  for (let i = 0; i < field.bodies.length; i++) {
    const asteroid = field.bodies[i];
    if (asteroid.cooldownDays > 0) {
      asteroid.cooldownDays -= step;
    }

    const rSun = Math.max(0.25, Math.hypot(asteroid.xAU, asteroid.zAU));
    const intr = computeIntruderHeliocentricAccel(state, asteroid.xAU, asteroid.zAU);
    let ax = (-muSun * asteroid.xAU) / (rSun * rSun * rSun) + intr.ax;
    let az = (-muSun * asteroid.zAU) / (rSun * rSun * rSun) + intr.az;

    if (earthActive) {
      const dx = asteroid.xAU - ex;
      const dz = asteroid.zAU - ez;
      const distEarth = Math.hypot(dx, dz);
      if (distEarth < 0.25) {
        const effectiveDist = Math.max(0.035, distEarth);
        const muEarthAU =
          baseSunMu * (totalSystemMass / PHYSICS_CONSTANTS.SUN_MASS_IN_EARTH_MASSES) * 120;
        ax -= (muEarthAU * dx) / (effectiveDist * effectiveDist * effectiveDist);
        az -= (muEarthAU * dz) / (effectiveDist * effectiveDist * effectiveDist);

        if (distEarth < 0.08 && asteroid.cooldownDays <= 0) {
          deflections++;
          asteroid.cooldownDays = 45;
        }
      }
    }

    asteroid.vxAU += ax * step;
    asteroid.vzAU += az * step;
    asteroid.xAU += asteroid.vxAU * step;
    asteroid.zAU += asteroid.vzAU * step;

    const newRadius = Math.hypot(asteroid.xAU, asteroid.zAU);
    if (newRadius > 9.5 || newRadius < minR) {
      const angle = Math.random() * Math.PI * 2;
      const lo = Math.max(0.88, minR + 0.35);
      const hi = Math.max(1.16, minR + 0.85);
      const au = lo + Math.random() * (hi - lo);
      const vCirc = Math.sqrt(muSun / au);
      asteroid.xAU = Math.cos(angle) * au;
      asteroid.zAU = -Math.sin(angle) * au;
      asteroid.vxAU = -Math.sin(angle) * vCirc;
      asteroid.vzAU = -Math.cos(angle) * vCirc;
    }

    asteroid.rotY += 0.02;
    dummy.position.set(
      asteroid.xAU * VISUAL_SCALES.AU_TO_UNITS,
      asteroid.yOffset,
      asteroid.zAU * VISUAL_SCALES.AU_TO_UNITS
    );
    dummy.rotation.set(0, asteroid.rotY, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    field.mesh.setMatrixAt(i, dummy.matrix);
  }

  field.mesh.instanceMatrix.needsUpdate = true;
  return deflections;
}

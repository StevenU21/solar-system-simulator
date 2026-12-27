import { PHYSICS_CONSTANTS, VISUAL_SCALES } from '../config/constants';
import { OrbitStatus } from '../config/enums';
import { SimulationState } from '../types/simulation';
import { createSeededRandom } from '../utils/random';
import { computeIntruderHeliocentricAccel } from './intruderStar';

export const ASTEROID_BELT_COUNT = 36;

export interface Vec3Like {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export interface AsteroidBody {
  xAU: number;
  zAU: number;
  vxAU: number;
  vzAU: number;
  yOffset: number;
  rotY: number;
  cooldownDays: number;
}

export interface AsteroidBeltState {
  bodies: AsteroidBody[];
  rand: () => number;
}

function buildAsteroidBodies(rand: () => number, count: number): AsteroidBody[] {
  const bodies: AsteroidBody[] = [];

  for (let i = 0; i < count; i++) {
    let au = 0.82 + rand() * 0.42;
    let angle = rand() * Math.PI * 2;
    for (let attempt = 0; attempt < 16; attempt++) {
      const tx = Math.cos(angle) * au;
      const tz = -Math.sin(angle) * au;
      if (Math.hypot(tx - 1.0, tz) >= 0.18) {
        break;
      }
      au = 0.82 + rand() * 0.42;
      angle = rand() * Math.PI * 2;
    }
    const vCirc = Math.sqrt(PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2 / au);
    bodies.push({
      xAU: Math.cos(angle) * au,
      zAU: -Math.sin(angle) * au,
      vxAU: -Math.sin(angle) * vCirc * (0.94 + rand() * 0.12),
      vzAU: -Math.cos(angle) * vCirc * (0.94 + rand() * 0.12),
      yOffset: (rand() - 0.5) * 3.5,
      rotY: rand() * Math.PI * 2,
      cooldownDays: 0
    });
  }

  return bodies;
}

export function createInitialAsteroidBelt(
  seed = 888,
  count = ASTEROID_BELT_COUNT
): AsteroidBeltState {
  const rand = createSeededRandom(seed);
  return {
    bodies: buildAsteroidBodies(rand, count),
    rand
  };
}

export function resetAsteroidBelt(belt: AsteroidBeltState, seed = 888): void {
  const count = belt.bodies.length || ASTEROID_BELT_COUNT;
  const rand = createSeededRandom(seed);
  belt.bodies = buildAsteroidBodies(rand, count);
  belt.rand = rand;
}

export function respawnAsteroidSafe(
  asteroid: AsteroidBody,
  minR: number,
  muSun: number,
  earthXAU: number,
  earthZAU: number,
  rand: () => number = createSeededRandom(889)
): void {
  const lo = Math.max(0.88, minR + 0.35);
  const hi = Math.max(1.18, minR + 0.85);
  let angle = rand() * Math.PI * 2;
  let au = lo + rand() * (hi - lo);
  let x = Math.cos(angle) * au;
  let z = -Math.sin(angle) * au;

  for (let attempt = 0; attempt < 16; attempt++) {
    if (Math.hypot(x - earthXAU, z - earthZAU) >= 0.45) {
      break;
    }
    angle = rand() * Math.PI * 2;
    au = lo + rand() * (hi - lo);
    x = Math.cos(angle) * au;
    z = -Math.sin(angle) * au;
  }

  const vCirc = Math.sqrt(muSun / Math.max(0.25, au));
  asteroid.xAU = x;
  asteroid.zAU = z;
  asteroid.vxAU = -Math.sin(angle) * vCirc;
  asteroid.vzAU = -Math.cos(angle) * vCirc;
  asteroid.cooldownDays = 30;
}

export function stepAsteroidBelt(
  belt: AsteroidBeltState,
  state: SimulationState,
  dtDays: number,
  earthWorldPos?: Vec3Like,
  moonWorldPos?: Vec3Like | null,
  dtSec?: number
): number {
  if (dtDays <= 0) {
    return 0;
  }

  const totalDays =
    dtSec !== undefined
      ? Math.min(dtDays, 240 * Math.max(0, dtSec))
      : Math.min(dtDays, 4.0);
  if (totalDays <= 0) {
    return 0;
  }
  const chunks = Math.max(1, Math.ceil(totalDays / 4.0));
  const step = totalDays / chunks;
  const baseSunMu = PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2;
  const muSun = baseSunMu * state.sun.massSolar;
  const totalSystemMass = state.earthMass + PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES;
  const earthActive = !state.solar.engulfed;
  const ex = earthWorldPos ? earthWorldPos.x / VISUAL_SCALES.AU_TO_UNITS : state.solar.xAU;
  const ey = earthWorldPos ? earthWorldPos.y / VISUAL_SCALES.AU_TO_UNITS : 0;
  const ez = earthWorldPos ? earthWorldPos.z / VISUAL_SCALES.AU_TO_UNITS : state.solar.zAU;
  const evx = state.solar.vxAU;
  const evz = state.solar.vzAU;
  const hasMoon = earthActive && Boolean(moonWorldPos) && state.status !== OrbitStatus.Collided;
  const mx = moonWorldPos ? moonWorldPos.x / VISUAL_SCALES.AU_TO_UNITS : 0;
  const my = moonWorldPos ? moonWorldPos.y / VISUAL_SCALES.AU_TO_UNITS : 0;
  const mz = moonWorldPos ? moonWorldPos.z / VISUAL_SCALES.AU_TO_UNITS : 0;

  const earthHitAU =
    (VISUAL_SCALES.EARTH_VISUAL_RADIUS * state.earthRadius + 0.36) /
    VISUAL_SCALES.AU_TO_UNITS;
  const moonHitAU =
    (VISUAL_SCALES.MOON_VISUAL_RADIUS + 0.3) / VISUAL_SCALES.AU_TO_UNITS;
  const muEarthAU =
    baseSunMu * (totalSystemMass / PHYSICS_CONSTANTS.SUN_MASS_IN_EARTH_MASSES) * 420;
  const minR = Math.max(0.25, state.sun.engulfRadiusAU * 1.06);
  let deflections = 0;

  for (let chunk = 0; chunk < chunks; chunk++) {
  for (let i = 0; i < belt.bodies.length; i++) {
    const asteroid = belt.bodies[i];
    if (asteroid.cooldownDays > 0) {
      asteroid.cooldownDays -= step;
    }

    const approxEarthDist = Math.hypot(asteroid.xAU - ex, asteroid.zAU - ez);
    const subSteps = approxEarthDist < 0.22 ? 4 : 1;
    const h = step / subSteps;

    for (let s = 0; s < subSteps; s++) {
      const rSun = Math.max(0.25, Math.hypot(asteroid.xAU, asteroid.zAU));
      const intr = computeIntruderHeliocentricAccel(state, asteroid.xAU, asteroid.zAU);
      let ax = (-muSun * asteroid.xAU) / (rSun * rSun * rSun) + intr.ax;
      let az = (-muSun * asteroid.zAU) / (rSun * rSun * rSun) + intr.az;

      if (earthActive) {
        const dx = asteroid.xAU - ex;
        const dy = asteroid.yOffset / VISUAL_SCALES.AU_TO_UNITS - ey;
        const dz = asteroid.zAU - ez;
        const dist3D = Math.hypot(dx, dy, dz);
        if (dist3D < 0.28) {
          const eff = Math.max(earthHitAU * 1.35, dist3D);
          ax -= (muEarthAU * dx) / (eff * eff * eff);
          az -= (muEarthAU * dz) / (eff * eff * eff);
          if (dist3D < earthHitAU * 2.4 && asteroid.cooldownDays <= 0) {
            deflections++;
            asteroid.cooldownDays = 45;
          }
        }
      }

      asteroid.vxAU += ax * h;
      asteroid.vzAU += az * h;
      asteroid.xAU += asteroid.vxAU * h;
      asteroid.zAU += asteroid.vzAU * h;

      if (earthActive) {
        const ndx = asteroid.xAU - ex;
        const ndy = asteroid.yOffset / VISUAL_SCALES.AU_TO_UNITS - ey;
        const ndz = asteroid.zAU - ez;
        const newDist3D = Math.hypot(ndx, ndy, ndz);

        if (newDist3D <= earthHitAU * 1.12) {
          const distXZ = Math.hypot(ndx, ndz);
          const nx = distXZ > 1e-6 ? ndx / distXZ : 1;
          const nz = distXZ > 1e-6 ? ndz / distXZ : 0;
          const rvx = asteroid.vxAU - evx;
          const rvz = asteroid.vzAU - evz;
          const relSpeed = Math.hypot(rvx, rvz);
          const sinAlpha =
            Math.abs(ndx * rvz - ndz * rvx) /
            Math.max(1e-8, distXZ * Math.max(1e-8, relSpeed));

          if (sinAlpha < 0.25 && newDist3D < earthHitAU * 0.92) {
            if (asteroid.cooldownDays <= 0) {
              deflections++;
            }
            respawnAsteroidSafe(asteroid, minR, muSun, ex, ez, belt.rand);
            break;
          }

          const safeR = earthHitAU * 1.16;
          asteroid.xAU = ex + nx * safeR;
          asteroid.zAU = ez + nz * safeR;
          const vDotN = rvx * nx + rvz * nz;
          if (vDotN < 0) {
            const reflVx = rvx - 2 * vDotN * nx;
            const reflVz = rvz - 2 * vDotN * nz;
            const tx = -nz;
            const tz = nx;
            const vDotT = reflVx * tx + reflVz * tz;
            const outVx = (reflVx - vDotT * tx) + vDotT * 1.18 * tx;
            const outVz = (reflVz - vDotT * tz) + vDotT * 1.18 * tz;
            asteroid.vxAU = evx + outVx;
            asteroid.vzAU = evz + outVz;
          }
          if (asteroid.cooldownDays <= 0) {
            deflections++;
            asteroid.cooldownDays = 45;
          }
        }
      }

      if (hasMoon) {
        const mdx = asteroid.xAU - mx;
        const mdy = asteroid.yOffset / VISUAL_SCALES.AU_TO_UNITS - my;
        const mdz = asteroid.zAU - mz;
        const mDist3D = Math.hypot(mdx, mdy, mdz);
        if (mDist3D <= moonHitAU * 1.1) {
          const mDistXZ = Math.hypot(mdx, mdz);
          const mnx = mDistXZ > 1e-6 ? mdx / mDistXZ : 1;
          const mnz = mDistXZ > 1e-6 ? mdz / mDistXZ : 0;
          const safeM = moonHitAU * 1.15;
          asteroid.xAU = mx + mnx * safeM;
          asteroid.zAU = mz + mnz * safeM;
          const mrvx = asteroid.vxAU - evx;
          const mrvz = asteroid.vzAU - evz;
          const mvDotN = mrvx * mnx + mrvz * mnz;
          if (mvDotN < 0) {
            asteroid.vxAU = evx + (mrvx - 2 * mvDotN * mnx);
            asteroid.vzAU = evz + (mrvz - 2 * mvDotN * mnz);
          }
        }
      }
    }

    const newRadius = Math.hypot(asteroid.xAU, asteroid.zAU);
    if (newRadius > 9.5 || newRadius < minR) {
      respawnAsteroidSafe(asteroid, minR, muSun, ex, ez, belt.rand);
    }

    asteroid.rotY += 0.02 * step;
  }
  }

  return deflections;
}

import { PHYSICS_CONSTANTS } from '../config/constants';
import { OrbitStatus } from '../config/enums';
import { BinaryStepResult, SimulationState } from '../types/simulation';
import {
  computeRocheDisruptionIntensity,
  getBinaryMuKm3PerDay2,
  getCollisionLimitKm,
  getHillRadiusKm,
  getSolarAngularVelocityRadPerDay
} from './orbitalMath';

const INITIAL_GIBBOUS_PHASE_RAD = -1.15;

function hillAcceleration(
  x: number,
  y: number,
  z: number,
  vx: number,
  vy: number,
  muVal: number,
  omegaSun: number
) {
  const r2 = x * x + y * y + z * z;
  const r = Math.max(2500, Math.sqrt(r2));
  const invR3 = -muVal / (r * r * r);
  const omega2 = omegaSun * omegaSun;
  return {
    ax: x * invR3 + 2 * omegaSun * vy + 3 * omega2 * x,
    ay: y * invR3 - 2 * omegaSun * vx,
    az: z * invR3 - omega2 * z
  };
}

export function resetBinaryOrbit(state: SimulationState): BinaryStepResult {
  const r0 = state.initialDistanceDL * PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM;
  const muVal = getBinaryMuKm3PerDay2(state);
  const omegaSun = state.solar.escaped ? 0 : getSolarAngularVelocityRadPerDay(state);

  const circularInertialVelocity = Math.sqrt(muVal / r0);
  const rotatingVelocity = Math.max(0, circularInertialVelocity - omegaSun * r0);

  const cosA = Math.cos(INITIAL_GIBBOUS_PHASE_RAD);
  const sinA = Math.sin(INITIAL_GIBBOUS_PHASE_RAD);

  state.rel = {
    x: r0 * cosA,
    y: r0 * sinA,
    z: 0,
    vx: -rotatingVelocity * sinA,
    vy: rotatingVelocity * cosA,
    vz: 0
  };
  state.minDistanceKm = r0;
  state.maxDistanceKm = r0;
  state.rocheBreakupProgress = 0;
  state.status = OrbitStatus.Stable;

  if (r0 <= getCollisionLimitKm(state)) {
    return {
      collided: true,
      rocheDisintegrated: false,
      impactVelocityKmPerDay: circularInertialVelocity,
      rupturedNow: false
    };
  }

  return {
    collided: false,
    rocheDisintegrated: false,
    impactVelocityKmPerDay: 0,
    rupturedNow: false
  };
}

export function applyBaselineMoonVelocity(state: SimulationState): void {
  const r0 = state.initialDistanceDL * PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM;
  const baselineMu =
    (1.0 + PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES) *
    PHYSICS_CONSTANTS.EARTH_MU_KM3_PER_DAY2;
  const muNow = getBinaryMuKm3PerDay2(state);
  const rPerigeeSafe = Math.max(48000, getCollisionLimitKm(state) * 1.12);
  const omegaSun = state.solar.escaped ? 0 : getSolarAngularVelocityRadPerDay(state);
  const circularBaselineInertial = Math.sqrt(baselineMu / r0);
  const vSafeInertial = Math.sqrt(
    (muNow / r0) * ((2 * rPerigeeSafe) / (r0 + rPerigeeSafe))
  );
  const inertialVelocity = Math.max(circularBaselineInertial, vSafeInertial);
  const rotatingVelocity = Math.max(0, inertialVelocity - omegaSun * r0);

  const cosA = Math.cos(INITIAL_GIBBOUS_PHASE_RAD);
  const sinA = Math.sin(INITIAL_GIBBOUS_PHASE_RAD);
  state.rel = {
    x: r0 * cosA,
    y: r0 * sinA,
    z: 0,
    vx: -rotatingVelocity * sinA,
    vy: rotatingVelocity * cosA,
    vz: 0
  };
  state.minDistanceKm = r0;
  state.maxDistanceKm = r0;
  state.status = OrbitStatus.Perturbed;
}

export function applySecularTidalCircularization(
  state: SimulationState,
  dtYears: number
): void {
  if (
    dtYears <= 0 ||
    state.status === OrbitStatus.Collided ||
    state.status === OrbitStatus.Ruptured ||
    state.solar.engulfed
  ) {
    return;
  }

  const mu = getBinaryMuKm3PerDay2(state);
  const omegaSun = state.solar.escaped ? 0 : getSolarAngularVelocityRadPerDay(state);
  const { x, y, z, vx, vy, vz } = state.rel;
  const r = Math.hypot(x, y, z);
  if (r < 5000) {
    return;
  }

  const vix = vx - omegaSun * y;
  const viy = vy + omegaSun * x;
  const viz = vz;
  const hx = y * viz - z * viy;
  const hy = z * vix - x * viz;
  const hz = x * viy - y * vix;
  const hMag = Math.hypot(hx, hy, hz);
  if (hMag < 1e4) {
    return;
  }

  const v2 = vix * vix + viy * viy + viz * viz;
  const energy = 0.5 * v2 - mu / r;
  if (energy >= 0) {
    return;
  }

  const a = -mu / (2 * energy);
  const p = (hMag * hMag) / mu;
  const e = Math.sqrt(Math.max(0, 1 - p / Math.max(1, a)));
  if (e <= 0.015) {
    return;
  }

  const rPerigee = p / (1 + e);
  const rPerigeeDL = Math.max(0.15, rPerigee / PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM);
  const tauYears =
    (95 / Math.max(0.5, Math.sqrt(state.earthMass))) *
    Math.pow(rPerigeeDL / 0.42, 2.4);
  if (tauYears > 2500) {
    return;
  }

  const eNext = e * Math.exp(-dtYears / tauYears);
  const rx = x / r;
  const ry = y / r;
  const rz = z / r;
  const htx = (hy * rz - hz * ry) / hMag;
  const hty = (hz * rx - hx * rz) / hMag;
  const htz = (hx * ry - hy * rx) / hMag;

  const rDotV = x * vix + y * viy + z * viz;
  const rawCos = Math.max(-1, Math.min(1, (p / r - 1) / e));
  const rawSin = Math.max(-1, Math.min(1, (hMag * rDotV) / Math.max(1e-6, mu * r * e)));
  const norm = Math.max(1e-6, Math.hypot(rawCos, rawSin));
  const cosNu = rawCos / norm;
  const sinNu = rawSin / norm;

  const rNext = Math.max(getCollisionLimitKm(state) * 1.15, p / (1 + eNext * cosNu));
  const vrNext = (mu / hMag) * eNext * sinNu;
  const vtNext = hMag / rNext;

  const nx = rx * rNext;
  const ny = ry * rNext;
  const nz = rz * rNext;
  const nvix = vrNext * rx + vtNext * htx;
  const nviy = vrNext * ry + vtNext * hty;
  const nviz = vrNext * rz + vtNext * htz;

  state.rel = {
    x: nx,
    y: ny,
    z: nz,
    vx: nvix + omegaSun * ny,
    vy: nviy - omegaSun * nx,
    vz: nviz
  };

  if (eNext <= 0.14 && rNext <= getHillRadiusKm(state) * 0.98) {
    state.status = OrbitStatus.Stable;
    state.minDistanceKm = Math.max(state.minDistanceKm, p / (1 + eNext));
    state.maxDistanceKm = Math.min(state.maxDistanceKm, p / Math.max(0.05, 1 - eNext));
  }
}

export function stepBinaryHillRK4(
  state: SimulationState,
  dtDays: number
): BinaryStepResult {
  if (state.status === OrbitStatus.Collided || dtDays <= 0) {
    return {
      collided: false,
      rocheDisintegrated: false,
      impactVelocityKmPerDay: 0,
      rupturedNow: false
    };
  }

  const muVal = getBinaryMuKm3PerDay2(state);
  const omegaSun = state.solar.escaped ? 0 : getSolarAngularVelocityRadPerDay(state);
  const collisionLimitKm = getCollisionLimitKm(state);
  const hillRadiusKm = getHillRadiusKm(state);
  let remaining = dtDays;
  let { x, y, z, vx, vy, vz } = state.rel;
  let safetyIter = 0;

  while (remaining > 1e-6 && safetyIter < 1200) {
    safetyIter++;
    const rCur = Math.max(8000, Math.hypot(x, y, z));
    const localPeriod =
      2 * Math.PI * Math.sqrt((rCur * rCur * rCur) / Math.max(1e6, muVal));
    const hMax = Math.max(0.02, Math.min(0.45, localPeriod / 75));
    const h = Math.min(remaining, hMax);

    const k1 = hillAcceleration(x, y, z, vx, vy, muVal, omegaSun);
    const x2 = x + 0.5 * h * vx;
    const y2 = y + 0.5 * h * vy;
    const z2 = z + 0.5 * h * vz;
    const vx2 = vx + 0.5 * h * k1.ax;
    const vy2 = vy + 0.5 * h * k1.ay;
    const vz2 = vz + 0.5 * h * k1.az;

    const k2 = hillAcceleration(x2, y2, z2, vx2, vy2, muVal, omegaSun);
    const x3 = x + 0.5 * h * vx2;
    const y3 = y + 0.5 * h * vy2;
    const z3 = z + 0.5 * h * vz2;
    const vx3 = vx + 0.5 * h * k2.ax;
    const vy3 = vy + 0.5 * h * k2.ay;
    const vz3 = vz + 0.5 * h * k2.az;

    const k3 = hillAcceleration(x3, y3, z3, vx3, vy3, muVal, omegaSun);
    const x4 = x + h * vx3;
    const y4 = y + h * vy3;
    const z4 = z + h * vz3;
    const vx4 = vx + h * k3.ax;
    const vy4 = vy + h * k3.ay;
    const vz4 = vz + h * k3.az;

    const k4 = hillAcceleration(x4, y4, z4, vx4, vy4, muVal, omegaSun);

    x += (h / 6) * (vx + 2 * vx2 + 2 * vx3 + vx4);
    y += (h / 6) * (vy + 2 * vy2 + 2 * vy3 + vy4);
    z += (h / 6) * (vz + 2 * vz2 + 2 * vz3 + vz4);
    vx += (h / 6) * (k1.ax + 2 * k2.ax + 2 * k3.ax + k4.ax);
    vy += (h / 6) * (k1.ay + 2 * k2.ay + 2 * k3.ay + k4.ay);
    vz += (h / 6) * (k1.az + 2 * k2.az + 2 * k3.az + k4.az);

    remaining -= h;

    const distNow = Math.hypot(x, y, z);
    if (distNow <= collisionLimitKm) {
      state.rel = { x, y, z, vx, vy, vz };
      return {
        collided: true,
        rocheDisintegrated: false,
        impactVelocityKmPerDay: Math.hypot(vx, vy, vz),
        rupturedNow: false
      };
    }

    const maxClampDistance = hillRadiusKm * 3.8;
    if (distNow > maxClampDistance) {
      const scale = maxClampDistance / distNow;
      x *= scale;
      y *= scale;
      z *= scale;
      vx *= 0.85;
      vy *= 0.85;
      vz *= 0.85;
      break;
    }
  }

  state.rel = { x, y, z, vx, vy, vz };
  const distNow = Math.hypot(x, y, z);
  if (distNow < state.minDistanceKm) {
    state.minDistanceKm = distNow;
  }
  if (distNow > state.maxDistanceKm) {
    state.maxDistanceKm = distNow;
  }

  const prevStatus = state.status;
  if (distNow > hillRadiusKm * 1.02) {
    state.status = OrbitStatus.Ruptured;
  } else if (
    distNow > hillRadiusKm * 0.56 ||
    state.maxDistanceKm / Math.max(1, state.minDistanceKm) > 1.48
  ) {
    state.status = OrbitStatus.Perturbed;
  } else {
    state.status = OrbitStatus.Stable;
  }

  if (state.status !== OrbitStatus.Ruptured) {
    const rocheStress = computeRocheDisruptionIntensity(state);
    if (rocheStress > 0.02) {
      const breakupRatePerDay = 0.04 + 0.12 * Math.pow(rocheStress, 1.2);
      state.rocheBreakupProgress = Math.min(
        1,
        state.rocheBreakupProgress + dtDays * breakupRatePerDay
      );
      if (state.rocheBreakupProgress >= 1) {
        return {
          collided: false,
          rocheDisintegrated: true,
          impactVelocityKmPerDay: Math.hypot(state.rel.vx, state.rel.vy, state.rel.vz),
          rupturedNow: false
        };
      }
    } else if (state.rocheBreakupProgress > 0) {
      state.rocheBreakupProgress = Math.max(
        0,
        state.rocheBreakupProgress - dtDays * 0.08
      );
    }
  }

  return {
    collided: false,
    rocheDisintegrated: false,
    impactVelocityKmPerDay: 0,
    rupturedNow: state.status === OrbitStatus.Ruptured && prevStatus !== OrbitStatus.Ruptured
  };
}

export function setCollisionCourseVelocity(state: SimulationState): void {
  const r = Math.max(1, Math.hypot(state.rel.x, state.rel.y, state.rel.z));
  const muVal = getBinaryMuKm3PerDay2(state);
  const fallSpeed = Math.sqrt((2 * muVal) / r) * 0.65;
  state.rel.vx = -(state.rel.x / r) * fallSpeed;
  state.rel.vy = -(state.rel.y / r) * fallSpeed;
  state.rel.vz = -(state.rel.z / r) * fallSpeed;
}

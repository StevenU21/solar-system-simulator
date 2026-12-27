import { PHYSICS_CONSTANTS } from '../config/constants';
import {
  IntruderStarState,
  IntruderStepResult,
  SimulationState
} from '../types/simulation';
import { integrateRK42D } from './integrators';

const INTRUDER_MASS_SOLAR = 0.5;
const INTRUDER_LUMINOSITY_SOLAR = 0.22;
const INTRUDER_DIRECT_SOFT_SQ = 0.06 * 0.06;
const INTRUDER_INDIRECT_SOFT_SQ = 0.18 * 0.18;

export function createInitialIntruderState(): IntruderStarState {
  return {
    active: false,
    massSolar: INTRUDER_MASS_SOLAR,
    luminositySolar: INTRUDER_LUMINOSITY_SOLAR,
    xAU: 7.5,
    zAU: 0,
    vxAU: 0,
    vzAU: 0,
    minSunDistanceAU: 99,
    minEarthDistanceAU: 99,
    elapsedYears: 0,
    perihelionPassed: false,
    departed: false
  };
}

export function launchIntruderStar(
  state: SimulationState,
  seedOffset?: number
): void {
  const r0 = 7.5;
  const q = 1.85;
  const muBase = PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2;
  const muTot = muBase * (state.sun.massSolar + INTRUDER_MASS_SOLAR);
  const vInf = 1.05 * Math.sqrt(muBase);
  const vq = Math.sqrt(vInf * vInf + (2 * muTot) / q);
  const h = q * vq;
  const v0 = Math.sqrt(vInf * vInf + (2 * muTot) / r0);
  const vt = h / r0;
  const vr = -Math.sqrt(Math.max(0, v0 * v0 - vt * vt));

  const theta = seedOffset !== undefined ? seedOffset : state.earthHelioAngle - 0.9;
  const ux = Math.cos(theta);
  const uz = -Math.sin(theta);
  const tx = -Math.sin(theta);
  const tz = -Math.cos(theta);

  const xAU = r0 * ux;
  const zAU = r0 * uz;

  state.intruder = {
    active: true,
    massSolar: INTRUDER_MASS_SOLAR,
    luminositySolar: INTRUDER_LUMINOSITY_SOLAR,
    xAU,
    zAU,
    vxAU: vr * ux + vt * tx,
    vzAU: vr * uz + vt * tz,
    minSunDistanceAU: r0,
    minEarthDistanceAU: Math.hypot(xAU - state.solar.xAU, zAU - state.solar.zAU),
    elapsedYears: 0,
    perihelionPassed: false,
    departed: false
  };
}

export function computeIntruderHeliocentricAccel(
  state: SimulationState,
  px: number,
  pz: number
): { ax: number; az: number } {
  const intr = state.intruder;
  if (!intr.active) {
    return { ax: 0, az: 0 };
  }

  const muInt = intr.massSolar * PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2;
  const ix = intr.xAU;
  const iz = intr.zAU;

  const dx = px - ix;
  const dz = pz - iz;
  const rD2 = dx * dx + dz * dz + INTRUDER_DIRECT_SOFT_SQ;
  const invD3 = -muInt / (rD2 * Math.sqrt(rD2));

  const rI2 = ix * ix + iz * iz + INTRUDER_INDIRECT_SOFT_SQ;
  const invI3 = -muInt / (rI2 * Math.sqrt(rI2));

  return {
    ax: dx * invD3 + ix * invI3,
    az: dz * invD3 + iz * invI3
  };
}

export function computeIntruderFluxAt(
  state: SimulationState,
  px: number,
  pz: number
): number {
  const intr = state.intruder;
  if (!intr.active) {
    return 0;
  }
  const dx = px - intr.xAU;
  const dz = pz - intr.zAU;
  return intr.luminositySolar / Math.max(0.04, dx * dx + dz * dz);
}

export function stepIntruderStarRK4(
  state: SimulationState,
  dtDays: number
): IntruderStepResult {
  const intr = state.intruder;
  if (!intr.active || dtDays <= 0) {
    return { perihelionNow: false, departedNow: false };
  }

  const muTot =
    (state.sun.massSolar + intr.massSolar) *
    PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2;

  const { x, z, vx, vz } = integrateRK42D(
    { x: intr.xAU, z: intr.zAU, vx: intr.vxAU, vz: intr.vzAU },
    dtDays,
    {
      maxIterations: 3000,
      getMaxStep: (px, pz) => {
        const rCur = Math.max(0.18, Math.hypot(px, pz));
        return Math.max(0.08, Math.min(3.5, rCur * 0.45));
      },
      acceleration: (px, pz) => {
        const r = Math.max(0.18, Math.hypot(px, pz));
        const invR3 = -muTot / (r * r * r);
        return { ax: px * invR3, az: pz * invR3 };
      }
    }
  );

  intr.xAU = x;
  intr.zAU = z;
  intr.vxAU = vx;
  intr.vzAU = vz;
  intr.elapsedYears += dtDays / PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS;

  const rNow = Math.hypot(x, z);
  if (rNow < intr.minSunDistanceAU) {
    intr.minSunDistanceAU = rNow;
  }
  if (!state.solar.engulfed) {
    const dEarth = Math.hypot(x - state.solar.xAU, z - state.solar.zAU);
    if (dEarth < intr.minEarthDistanceAU) {
      intr.minEarthDistanceAU = dEarth;
    }
  }

  let perihelionNow = false;
  let departedNow = false;
  const radialVel = x * vx + z * vz;

  if (!intr.perihelionPassed && radialVel > 0 && rNow < 4.5) {
    intr.perihelionPassed = true;
    perihelionNow = true;
  }

  if (intr.perihelionPassed && rNow > 16.0 && !intr.departed) {
    intr.departed = true;
    departedNow = true;
  }

  if (intr.perihelionPassed && rNow > 24.0) {
    intr.active = false;
  }

  return { perihelionNow, departedNow };
}

import { PHYSICS_CONSTANTS } from '../config/constants';
import { SolarPhase } from '../config/enums';
import { SimulationState, SolarStepResult } from '../types/simulation';
import { integrateRK42D } from './integrators';
import { computeIntruderHeliocentricAccel } from './intruderStar';

export function resetSolarOrbit(state: SimulationState, auDistance: number): void {
  const minAU = state.sun.phase === SolarPhase.WhiteDwarf ? 0.05 : 0.35;
  const rAU = Math.max(minAU, Math.min(3.2, auDistance));
  const muSun =
    state.sun.massSolar *
    PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2;
  const circularVelocity = Math.sqrt(muSun / rAU);
  const angle = state.earthHelioAngle || 0;
  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);

  state.solar.xAU = rAU * cosA;
  state.solar.zAU = -rAU * sinA;
  state.solar.vxAU = -circularVelocity * sinA;
  state.solar.vzAU = -circularVelocity * cosA;
  state.solar.rAU = rAU;
  state.solar.escaped = false;
  state.solar.engulfed = false;
}

export function stepSolarOrbitRK4(
  state: SimulationState,
  dtDays: number
): SolarStepResult {
  if (dtDays <= 0 || state.solar.engulfed) {
    return { escapedNow: false, engulfedNow: false };
  }

  if (
    state.solar.escaped &&
    state.solar.rAU >= 28.0 - 1e-6 &&
    state.solar.xAU * state.solar.vxAU + state.solar.zAU * state.solar.vzAU >= 0
  ) {
    return { escapedNow: false, engulfedNow: false };
  }

  const muSun =
    state.sun.massSolar *
    PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2;

  const next = integrateRK42D(
    {
      x: state.solar.xAU,
      z: state.solar.zAU,
      vx: state.solar.vxAU,
      vz: state.solar.vzAU
    },
    dtDays,
    {
      maxIterations: 4000,
      getMaxStep: (px, pz) => {
        const rCur = Math.max(0.04, Math.hypot(px, pz));
        const localPeriod =
          2 * Math.PI * Math.sqrt((rCur * rCur * rCur) / Math.max(1e-9, muSun));
        return Math.max(0.02, Math.min(2.5, localPeriod / 90));
      },
      acceleration: (px, pz) => {
        const r2 = px * px + pz * pz;
        const r = Math.max(0.04, Math.sqrt(r2));
        const invR3 = -muSun / (r * r * r);
        const intr = computeIntruderHeliocentricAccel(state, px, pz);
        return { ax: px * invR3 + intr.ax, az: pz * invR3 + intr.az };
      }
    }
  );
  let { x, z, vx, vz } = next;

  let rNow = Math.hypot(x, z);
  const v2 = vx * vx + vz * vz;
  const specificEnergy = 0.5 * v2 - muSun / Math.max(0.04, rNow);

  if (
    !state.solar.engulfed &&
    state.sun.engulfRadiusAU > 0 &&
    rNow <= state.sun.engulfRadiusAU * 0.98
  ) {
    state.solar.xAU = x;
    state.solar.zAU = z;
    state.solar.vxAU = vx;
    state.solar.vzAU = vz;
    state.solar.rAU = rNow;
    state.solar.escaped = false;
    state.solar.engulfed = true;
    state.earthHelioAngle = Math.atan2(-z, x);
    return { escapedNow: false, engulfedNow: true };
  }

  const wasEscaped = state.solar.escaped;
  state.solar.escaped = specificEnergy >= 0 || rNow > 14.0;

  if (rNow > 28.0) {
    const clampScale = 28.0 / rNow;
    x *= clampScale;
    z *= clampScale;
    rNow = Math.hypot(x, z);
  }

  state.solar.xAU = x;
  state.solar.zAU = z;
  state.solar.vxAU = vx;
  state.solar.vzAU = vz;
  state.solar.rAU = rNow;
  state.earthHelioAngle = Math.atan2(-z, x);

  return { escapedNow: state.solar.escaped && !wasEscaped, engulfedNow: false };
}

export function applySolarEscapeImpulse(state: SimulationState): void {
  const muSun =
    state.sun.massSolar *
    PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2;
  const r = Math.max(0.25, state.solar.rAU);
  const escapeSpeed = Math.sqrt((2 * muSun) / r) * 1.18;
  const currentSpeed = Math.hypot(state.solar.vxAU, state.solar.vzAU);

  if (currentSpeed > 1e-6) {
    state.solar.vxAU = (state.solar.vxAU / currentSpeed) * escapeSpeed;
    state.solar.vzAU = (state.solar.vzAU / currentSpeed) * escapeSpeed;
  } else {
    state.solar.vxAU = escapeSpeed;
  }

  state.solar.escaped = true;
}

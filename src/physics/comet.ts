import { PHYSICS_CONSTANTS } from '../config/constants';
import { SolarPhase } from '../config/enums';
import { CometState, CometStepResult, SimulationState } from '../types/simulation';
import { computeIntruderHeliocentricAccel } from './intruderStar';

export const COMET_ECCENTRICITY = 0.88;
export const COMET_PERIHELION_AU = 0.36;
export const COMET_INCLINATION_RAD = (7 * Math.PI) / 180;

const COMET_SEMI_MAJOR_AU = COMET_PERIHELION_AU / (1 - COMET_ECCENTRICITY);
const COMET_SEMI_LATUS_AU = COMET_SEMI_MAJOR_AU * (1 - COMET_ECCENTRICITY * COMET_ECCENTRICITY);
const COMET_START_RADIUS_AU = 2.45;

function solveMeanAnomalyFromRadius(rAU: number): { nu: number; meanAnomaly: number } {
  const cosNu = Math.max(
    -1,
    Math.min(1, (COMET_SEMI_LATUS_AU / Math.max(COMET_PERIHELION_AU, rAU) - 1) / COMET_ECCENTRICITY)
  );
  const nu = -Math.acos(cosNu);
  const tanHalfE =
    Math.sqrt((1 - COMET_ECCENTRICITY) / (1 + COMET_ECCENTRICITY)) * Math.tan(nu * 0.5);
  const eccentricAnomaly = 2 * Math.atan(tanHalfE);
  const meanAnomaly = eccentricAnomaly - COMET_ECCENTRICITY * Math.sin(eccentricAnomaly);
  return { nu, meanAnomaly };
}

function updateTailVectors(comet: CometState): void {
  const r = Math.max(1e-5, Math.hypot(comet.xAU, comet.yAU, comet.zAU));
  const ix = comet.xAU / r;
  const iy = comet.yAU / r;
  const iz = comet.zAU / r;
  comet.ionDirX = ix;
  comet.ionDirY = iy;
  comet.ionDirZ = iz;

  const v = Math.max(1e-6, Math.hypot(comet.vxAU, comet.vyAU, comet.vzAU));
  const dx = ix * 0.72 - (comet.vxAU / v) * 0.28;
  const dy = iy * 0.72 - (comet.vyAU / v) * 0.28;
  const dz = iz * 0.72 - (comet.vzAU / v) * 0.28;
  const dLen = Math.max(1e-5, Math.hypot(dx, dy, dz));
  comet.dustDirX = dx / dLen;
  comet.dustDirY = dy / dLen;
  comet.dustDirZ = dz / dLen;
}

export function createInitialCometState(): CometState {
  return {
    active: false,
    xAU: 0,
    yAU: 0,
    zAU: 0,
    vxAU: 0,
    vyAU: 0,
    vzAU: 0,
    rAU: 0,
    earthDistanceAU: 99,
    minSunDistanceAU: 99,
    minEarthDistanceAU: 99,
    activity: 0,
    meteorShowerIntensity: 0,
    passedPerihelion: false,
    meteorShowerNotified: false,
    elapsedDays: 0,
    ionDirX: 1,
    ionDirY: 0,
    ionDirZ: 0,
    dustDirX: 1,
    dustDirY: 0,
    dustDirZ: 0
  };
}

export function launchGiantComet(state: SimulationState): void {
  const muSun =
    state.gravityMultiplier *
    PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2 *
    Math.max(0.05, state.sun.massSolar);
  const nComet = Math.sqrt(
    muSun / (COMET_SEMI_MAJOR_AU * COMET_SEMI_MAJOR_AU * COMET_SEMI_MAJOR_AU)
  );
  const startOrb = solveMeanAnomalyFromRadius(COMET_START_RADIUS_AU);
  const earthCrossOrb = solveMeanAnomalyFromRadius(Math.max(0.42, state.solar.rAU));
  const timeToEarthDays = Math.max(0, (earthCrossOrb.meanAnomaly - startOrb.meanAnomaly) / nComet);

  const omegaEarth = Math.sqrt(
    muSun / Math.pow(Math.max(0.35, state.solar.rAU), 3)
  );
  const periAngle = state.earthHelioAngle + timeToEarthDays * omegaEarth - earthCrossOrb.nu;

  const hMag = Math.sqrt(muSun * COMET_SEMI_LATUS_AU);
  const nu = startOrb.nu;
  const r0 = COMET_SEMI_LATUS_AU / (1 + COMET_ECCENTRICITY * Math.cos(nu));
  const vr = (muSun / hMag) * COMET_ECCENTRICITY * Math.sin(nu);
  const vt = hMag / r0;

  const cosArg = Math.cos(nu);
  const sinArg = Math.sin(nu);
  const cosInc = Math.cos(COMET_INCLINATION_RAD);
  const sinInc = Math.sin(COMET_INCLINATION_RAD);
  const cosP = Math.cos(periAngle);
  const sinP = Math.sin(periAngle);

  const xOrb = r0 * cosArg;
  const yOrb = r0 * sinArg;
  const vxOrb = vr * cosArg - vt * sinArg;
  const vyOrb = vr * sinArg + vt * cosArg;

  const xTilted = xOrb;
  const yTilted = yOrb * cosInc;
  const zTilted = yOrb * sinInc;

  const vxTilted = vxOrb;
  const vyTilted = vyOrb * cosInc;
  const vzTilted = vyOrb * sinInc;

  const xAU = xTilted * cosP - yTilted * sinP;
  const zAU = -(xTilted * sinP + yTilted * cosP);
  const yAU = zTilted;

  const vxAU = vxTilted * cosP - vyTilted * sinP;
  const vzAU = -(vxTilted * sinP + vyTilted * cosP);
  const vyAU = vzTilted;

  const earthDist = Math.hypot(xAU - state.solar.xAU, yAU, zAU - state.solar.zAU);
  const flux =
    state.sun.phase === SolarPhase.BlackHole || state.sun.phase === SolarPhase.NeutronStar
      ? 0
      : state.sun.luminositySolar / Math.max(0.04, r0 * r0);
  const activity = flux <= 0.15 ? 0 : Math.min(1, Math.pow((flux - 0.15) / 4.2, 0.58));

  const comet: CometState = {
    active: true,
    xAU,
    yAU,
    zAU,
    vxAU,
    vyAU,
    vzAU,
    rAU: r0,
    earthDistanceAU: earthDist,
    minSunDistanceAU: r0,
    minEarthDistanceAU: earthDist,
    activity,
    meteorShowerIntensity: 0,
    passedPerihelion: false,
    meteorShowerNotified: false,
    elapsedDays: 0,
    ionDirX: 1,
    ionDirY: 0,
    ionDirZ: 0,
    dustDirX: 1,
    dustDirY: 0,
    dustDirZ: 0
  };
  updateTailVectors(comet);
  state.comet = comet;
}

export function stepCometRK4(
  state: SimulationState,
  dtDays: number
): CometStepResult {
  const comet = state.comet;
  if (!comet.active || dtDays <= 0) {
    return { perihelionNow: false, meteorShowerNow: false };
  }

  const muSun =
    state.gravityMultiplier *
    PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2 *
    Math.max(0.05, state.sun.massSolar);

  const accel = (px: number, py: number, pz: number) => {
    const r2 = Math.max(0.04 * 0.04, px * px + py * py + pz * pz);
    const invR3 = -muSun / (r2 * Math.sqrt(r2));
    const intr = computeIntruderHeliocentricAccel(state, px, pz);
    return {
      ax: px * invR3 + intr.ax,
      ay: py * invR3,
      az: pz * invR3 + intr.az
    };
  };

  let { xAU: x, yAU: y, zAU: z, vxAU: vx, vyAU: vy, vzAU: vz } = comet;
  let remaining = dtDays;
  let prevDotRV = x * vx + y * vy + z * vz;
  let perihelionNow = false;
  let safetyIter = 0;

  while (remaining > 1e-6 && safetyIter < 2400) {
    safetyIter++;
    const rCur = Math.max(0.18, Math.hypot(x, y, z));
    const hMax = Math.max(0.08, Math.min(2.5, Math.pow(rCur, 1.5) * 1.4));
    const h = Math.min(remaining, hMax);

    const k1 = accel(x, y, z);
    const vx2 = vx + 0.5 * h * k1.ax;
    const vy2 = vy + 0.5 * h * k1.ay;
    const vz2 = vz + 0.5 * h * k1.az;
    const k2 = accel(x + 0.5 * h * vx, y + 0.5 * h * vy, z + 0.5 * h * vz);

    const vx3 = vx + 0.5 * h * k2.ax;
    const vy3 = vy + 0.5 * h * k2.ay;
    const vz3 = vz + 0.5 * h * k2.az;
    const k3 = accel(x + 0.5 * h * vx2, y + 0.5 * h * vy2, z + 0.5 * h * vz2);

    const vx4 = vx + h * k3.ax;
    const vy4 = vy + h * k3.ay;
    const vz4 = vz + h * k3.az;
    const k4 = accel(x + h * vx3, y + h * vy3, z + h * vz3);

    x += (h / 6) * (vx + 2 * vx2 + 2 * vx3 + vx4);
    y += (h / 6) * (vy + 2 * vy2 + 2 * vy3 + vy4);
    z += (h / 6) * (vz + 2 * vz2 + 2 * vz3 + vz4);
    vx += (h / 6) * (k1.ax + 2 * k2.ax + 2 * k3.ax + k4.ax);
    vy += (h / 6) * (k1.ay + 2 * k2.ay + 2 * k3.ay + k4.ay);
    vz += (h / 6) * (k1.az + 2 * k2.az + 2 * k3.az + k4.az);

    const rNow = Math.hypot(x, y, z);
    const curDotRV = x * vx + y * vy + z * vz;
    if (rNow < comet.minSunDistanceAU) {
      comet.minSunDistanceAU = rNow;
    }
    if (!comet.passedPerihelion && prevDotRV < 0 && curDotRV >= 0 && rNow < 0.75) {
      comet.passedPerihelion = true;
      perihelionNow = true;
    }
    prevDotRV = curDotRV;
    remaining -= h;
  }

  comet.xAU = x;
  comet.yAU = y;
  comet.zAU = z;
  comet.vxAU = vx;
  comet.vyAU = vy;
  comet.vzAU = vz;
  comet.rAU = Math.hypot(x, y, z);
  comet.elapsedDays += dtDays;

  if (comet.rAU < comet.minSunDistanceAU) {
    comet.minSunDistanceAU = comet.rAU;
  }

  const earthDist = state.solar.engulfed
    ? 99
    : Math.hypot(x - state.solar.xAU, y, z - state.solar.zAU);
  comet.earthDistanceAU = earthDist;
  if (earthDist < comet.minEarthDistanceAU) {
    comet.minEarthDistanceAU = earthDist;
  }

  const sunLit =
    state.sun.phase !== SolarPhase.BlackHole &&
    state.sun.phase !== SolarPhase.NeutronStar &&
    state.sun.luminositySolar >= 0.01;
  if (!sunLit) {
    comet.activity = 0;
  } else {
    const flux = state.sun.luminositySolar / Math.max(0.04, comet.rAU * comet.rAU);
    comet.activity = flux <= 0.15 ? 0 : Math.min(1, Math.pow((flux - 0.15) / 4.2, 0.58));
  }

  updateTailVectors(comet);

  let meteorShowerNow = false;
  if (!state.solar.engulfed && comet.activity > 0.12 && earthDist < 0.65) {
    const target = Math.min(
      1,
      (1 - earthDist / 0.65) * (0.45 + 0.55 * comet.activity) * 1.4
    );
    comet.meteorShowerIntensity +=
      (target - comet.meteorShowerIntensity) * (1 - Math.exp(-dtDays / 4.0));
  } else {
    comet.meteorShowerIntensity *= Math.exp(-dtDays / 24.0);
    if (comet.meteorShowerIntensity < 0.005) {
      comet.meteorShowerIntensity = 0;
    }
  }

  if (!comet.meteorShowerNotified && comet.meteorShowerIntensity >= 0.25) {
    comet.meteorShowerNotified = true;
    meteorShowerNow = true;
  }

  return { perihelionNow, meteorShowerNow };
}

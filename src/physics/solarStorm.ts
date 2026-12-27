import {
  SimulationState,
  SolarStormState,
  SolarStormStepResult
} from '../types/simulation';
import { recordClimateHistoryPoint } from './climateEngine';

export const CME_TRANSIT_SECONDS = 3.6;
export const STORM_TOTAL_SECONDS = 22.0;

export function createInitialSolarStormState(): SolarStormState {
  return {
    active: false,
    elapsedSec: 0,
    durationSec: STORM_TOTAL_SECONDS,
    frontAU: 0,
    targetAU: 1.0,
    dirX: 1,
    dirZ: 0,
    impactIntensity: 0,
    auroraIntensity: 0,
    hitEarth: false,
    hitAtSec: null,
    unshieldedImpact: false
  };
}

export function launchSolarStorm(state: SimulationState): void {
  const r = Math.max(0.01, Math.hypot(state.solar.xAU, state.solar.zAU));
  state.solarStorm = {
    active: true,
    elapsedSec: 0,
    durationSec: STORM_TOTAL_SECONDS,
    frontAU: Math.min(
      Math.max(0.02, state.sun.visualRadiusAU),
      Math.max(0.02, state.solar.rAU * 0.35)
    ),
    targetAU: Math.max(0.05, state.solar.rAU),
    dirX: state.solar.xAU / r,
    dirZ: state.solar.zAU / r,
    impactIntensity: 0,
    auroraIntensity: 0,
    hitEarth: false,
    hitAtSec: null,
    unshieldedImpact: !state.magneticFieldEnabled
  };
}

export function stepSolarStorm(
  state: SimulationState,
  dtSec: number
): SolarStormStepResult {
  const storm = state.solarStorm;
  if (!storm.active || dtSec <= 0) {
    return { hitEarthNow: false, finishedNow: false };
  }

  storm.elapsedSec += dtSec;

  if (!storm.hitEarth && !state.solar.engulfed) {
    const r = Math.max(0.01, Math.hypot(state.solar.xAU, state.solar.zAU));
    const blend = Math.min(1, dtSec * 3.0);
    const tx = state.solar.xAU / r;
    const tz = state.solar.zAU / r;
    const nx = storm.dirX + (tx - storm.dirX) * blend;
    const nz = storm.dirZ + (tz - storm.dirZ) * blend;
    const nLen = Math.max(1e-6, Math.hypot(nx, nz));
    storm.dirX = nx / nLen;
    storm.dirZ = nz / nLen;
    storm.targetAU = Math.max(0.05, state.solar.rAU);
  }

  const speedAU = Math.max(0.015, storm.targetAU / CME_TRANSIT_SECONDS);
  storm.frontAU += speedAU * dtSec;

  const hitMargin = Math.min(0.04, state.solar.rAU * 0.2);
  let hitEarthNow = false;
  if (
    !storm.hitEarth &&
    !state.solar.engulfed &&
    !state.solar.escaped &&
    storm.frontAU >= state.solar.rAU - hitMargin
  ) {
    storm.hitEarth = true;
    storm.hitAtSec = storm.elapsedSec;
    hitEarthNow = true;
    storm.unshieldedImpact = !state.magneticFieldEnabled;
    if (storm.unshieldedImpact) {
      state.climate.solarAtmoRetention = Math.max(0.02, state.climate.solarAtmoRetention * 0.52);
      state.climate.atmosphere = Math.max(0, state.climate.atmosphere * 0.62);
      state.climate.radiationDamage = Math.min(1, state.climate.radiationDamage + 0.72);
      state.climate.lifeProb = Math.max(0, state.climate.lifeProb * 0.35);
      state.climate.tempC = Math.min(1650, state.climate.tempC + 6.5);
      recordClimateHistoryPoint(state, true);
    }
  }

  const rem = Math.max(0, storm.durationSec - storm.elapsedSec);
  if (storm.hitEarth && !state.solar.engulfed) {
    const tHit = Math.max(
      0,
      storm.elapsedSec - (storm.hitAtSec ?? CME_TRANSIT_SECONDS)
    );
    const rampImpact = Math.min(1, (tHit + 0.35) / 0.75);
    const fadeImpact = Math.min(1, rem / 4.5);
    storm.impactIntensity =
      rampImpact * fadeImpact * (0.88 + 0.12 * Math.sin(storm.elapsedSec * 3.4));

    const rampAurora = Math.min(1, (tHit + 0.2) / 1.1);
    const fadeAurora = Math.min(1, rem / 3.2);
    storm.auroraIntensity =
      rampAurora * fadeAurora * (0.9 + 0.1 * Math.sin(storm.elapsedSec * 2.1));
  } else if (!state.solar.engulfed && !state.solar.escaped) {
    const distLeft = Math.max(0, state.solar.rAU - storm.frontAU);
    storm.impactIntensity = Math.max(0, 1 - distLeft / 0.14) * 0.28;
    storm.auroraIntensity = 0;
  } else {
    storm.impactIntensity = 0;
    storm.auroraIntensity = 0;
  }

  if (storm.elapsedSec >= storm.durationSec) {
    storm.active = false;
    storm.impactIntensity = 0;
    storm.auroraIntensity = 0;
    return { hitEarthNow, finishedNow: true };
  }

  return { hitEarthNow, finishedNow: false };
}

export function completeSolarStormNow(
  state: SimulationState
): SolarStormStepResult {
  if (!state.solarStorm.active) {
    return { hitEarthNow: false, finishedNow: false };
  }
  const remainingSec = Math.max(
    0.1,
    state.solarStorm.durationSec - state.solarStorm.elapsedSec + 0.05
  );
  const steps = 24;
  const dt = remainingSec / steps;
  let hitEarthNow = false;
  let finishedNow = false;
  for (let i = 0; i < steps; i++) {
    const res = stepSolarStorm(state, dt);
    if (res.hitEarthNow) {
      hitEarthNow = true;
    }
    if (res.finishedNow) {
      finishedNow = true;
      break;
    }
  }
  return { hitEarthNow, finishedNow };
}

import { PHYSICS_CONSTANTS } from '../config/constants';
import { ClimateScenario } from '../config/enums';
import {
  AsteroidImpactState,
  AsteroidImpactStepResult,
  SimulationState
} from '../types/simulation';

export const ASTEROID_APPROACH_SECONDS = 2.2;

export function createInitialAsteroidImpactState(): AsteroidImpactState {
  return {
    active: false,
    impacted: false,
    progress: 0,
    yearsSinceImpact: 0,
    flashTimer: 0,
    impactNormalX: 0,
    impactNormalY: 0.35,
    impactNormalZ: 0.94,
    craterU: 0.25,
    craterV: 0.38,
    impactEarthRotY: 0,
    lastVisualAge: -1,
    minTempC: 14.8,
    minLifeProb: 96
  };
}

export function launchChicxulubAsteroid(state: SimulationState): void {
  const sunDist = Math.max(0.01, Math.hypot(state.solar.xAU, state.solar.zAU));
  const sunDirX = -state.solar.xAU / sunDist;
  const sunDirZ = -state.solar.zAU / sunDist;
  const tanX = sunDirZ;
  const tanZ = -sunDirX;
  const nx = sunDirX * 0.45 + tanX * 0.82;
  const ny = 0.36;
  const nz = sunDirZ * 0.45 + tanZ * 0.82;
  const len = Math.max(1e-6, Math.hypot(nx, ny, nz));

  state.asteroidImpact = {
    active: true,
    impacted: false,
    progress: 0,
    yearsSinceImpact: 0,
    flashTimer: 0,
    impactNormalX: nx / len,
    impactNormalY: ny / len,
    impactNormalZ: nz / len,
    craterU: 0.25,
    craterV: 0.38,
    impactEarthRotY: 0,
    lastVisualAge: -1,
    minTempC: state.climate.tempC,
    minLifeProb: state.climate.lifeProb
  };
}

export function triggerAsteroidImpactNow(state: SimulationState): void {
  state.asteroidImpact.impacted = true;
  state.asteroidImpact.progress = 1;
  state.asteroidImpact.flashTimer = 0;
  state.asteroidImpact.yearsSinceImpact = 0;
  state.asteroidImpact.minTempC = state.climate.tempC;
  state.asteroidImpact.minLifeProb = state.climate.lifeProb;
  state.climate.event = ClimateScenario.Winter;
  state.climate.eventAgeYears = 0;
  state.collision.shake = Math.max(state.collision.shake, 0.65);
}

export function stepAsteroidImpact(
  state: SimulationState,
  dtSec: number,
  dtDays: number
): AsteroidImpactStepResult {
  const impact = state.asteroidImpact;
  if (!impact.active || state.solar.engulfed) {
    return { impactedNow: false };
  }

  if (!impact.impacted) {
    impact.progress += Math.max(0, dtSec) / ASTEROID_APPROACH_SECONDS;
    if (impact.progress >= 1) {
      triggerAsteroidImpactNow(state);
      return { impactedNow: true };
    }
    return { impactedNow: false };
  }

  impact.flashTimer += Math.max(0, dtSec);
  impact.yearsSinceImpact += Math.max(0, dtDays / PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS);
  impact.minTempC = Math.min(impact.minTempC, state.climate.tempC);
  impact.minLifeProb = Math.min(impact.minLifeProb, state.climate.lifeProb);
  return { impactedNow: false };
}

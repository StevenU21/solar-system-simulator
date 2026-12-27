import { SOLAR_PLANETS } from '../config/catalogs';
import { SolarPhase } from '../config/enums';
import {
  SimulationState,
  SupernovaState,
  SupernovaStepResult
} from '../types/simulation';

export const SUPERNOVA_DETONATION_SEC = 1.2;
export const SUPERNOVA_SHOCK_DURATION_SEC = 13.3;
export const SUPERNOVA_REMNANT_MASS_SOLAR = 0.22;

export function createInitialSupernovaState(): SupernovaState {
  return {
    active: false,
    elapsedSec: 0,
    shockwaveRadiusAU: 0,
    flashIntensity: 0,
    remnantIntensity: 0,
    detonated: false,
    vaporizedPlanets: [],
    earthHit: false,
    transitionedToPulsar: false
  };
}

export function activateSupernova(state: SimulationState): void {
  state.sun = {
    active: false,
    elapsedYears: 0,
    epochYearOffset: 0,
    phase: SolarPhase.Supernova,
    massSolar: 1.0,
    luminositySolar: 12.0,
    visualRadiusAU: 0.1,
    engulfRadiusAU: 0,
    nebulaProgress: 0,
    colorHex: 0xe0f2fe,
    lightIntensity: 4.5
  };
  state.supernova = {
    active: true,
    elapsedSec: 0,
    shockwaveRadiusAU: 0,
    flashIntensity: 0,
    remnantIntensity: 0,
    detonated: false,
    vaporizedPlanets: [],
    earthHit: false,
    transitionedToPulsar: false
  };
  state.collision.shake = Math.max(state.collision.shake, 0.22);
}

export function stepSupernova(
  state: SimulationState,
  dtSec: number
): SupernovaStepResult {
  const sn = state.supernova;
  if (!sn.active || dtSec <= 0) {
    return {
      detonatedNow: false,
      vaporizedPlanetsNow: [],
      earthHitNow: false,
      becamePulsarNow: false
    };
  }

  sn.elapsedSec += dtSec;
  const t = sn.elapsedSec;
  let detonatedNow = false;
  const vaporizedPlanetsNow: string[] = [];
  let earthHitNow = false;
  let becamePulsarNow = false;

  if (t < SUPERNOVA_DETONATION_SEC) {
    const u = Math.max(0, Math.min(1, t / SUPERNOVA_DETONATION_SEC));
    const s = u * u * (3 - 2 * u);
    state.sun.visualRadiusAU = 0.1 - 0.068 * s;
    state.sun.luminositySolar = 12 + 168 * s;
    state.sun.lightIntensity = 4.5 + 4.0 * s;
    state.sun.colorHex = 0xe0f2fe;
    return { detonatedNow, vaporizedPlanetsNow, earthHitNow, becamePulsarNow };
  }

  if (!sn.detonated) {
    sn.detonated = true;
    detonatedNow = true;
    state.sun.massSolar = SUPERNOVA_REMNANT_MASS_SOLAR;
    state.collision.shake = Math.max(state.collision.shake, 1.15);
  }

  const post = t - SUPERNOVA_DETONATION_SEC;
  sn.flashIntensity = Math.exp(-post * 0.65);
  const uShock = Math.min(1, post / SUPERNOVA_SHOCK_DURATION_SEC);
  sn.shockwaveRadiusAU = 0.06 + Math.pow(uShock, 1.06) * 12.4;
  state.sun.luminositySolar = 12000 * Math.exp(-post * 0.9) + 0.002;
  state.sun.lightIntensity = 13.5 * Math.exp(-post * 0.85) + 0.55;

  for (let i = 0; i < SOLAR_PLANETS.length; i++) {
    const config = SOLAR_PLANETS[i];
    const body = state.solarPlanets[i];
    if (!body || body.engulfed) {
      continue;
    }
    const rNow = Math.hypot(body.xAU, body.zAU);
    if (config.isInnerNBody && body.initialAU <= 0.55 && sn.shockwaveRadiusAU >= rNow) {
      body.engulfed = true;
      sn.vaporizedPlanets.push(config.name);
      vaporizedPlanetsNow.push(config.name);
      continue;
    }
    if (config.hasRings && body.ringIntegrity > 0.04 && sn.shockwaveRadiusAU >= rNow) {
      body.ringIntegrity = Math.min(body.ringIntegrity, 0.04);
    }
  }

  if (!sn.earthHit && !state.solar.engulfed && sn.shockwaveRadiusAU >= state.solar.rAU) {
    sn.earthHit = true;
    earthHitNow = true;
    state.collision.shake = Math.max(state.collision.shake, 0.72);
    state.climate.tempC = Math.max(state.climate.tempC, 1850);
    state.climate.liquidWater = 0;
    state.climate.iceCover = 0;
    state.climate.waterInventory = 0;
    state.climate.atmosphere = Math.min(state.climate.atmosphere, 0.02);
    state.climate.solarAtmoRetention = 0.02;
    state.climate.lifeProb = 0;
  }

  if (!sn.transitionedToPulsar && t >= 5.5) {
    sn.transitionedToPulsar = true;
    becamePulsarNow = true;
    state.sun.phase = SolarPhase.NeutronStar;
    state.sun.visualRadiusAU = 0.012;
    state.sun.colorHex = 0xbae6fd;
  }

  sn.remnantIntensity = Math.max(0, Math.min(1, (t - 2.4) / 4.2));

  return { detonatedNow, vaporizedPlanetsNow, earthHitNow, becamePulsarNow };
}

export function completeSupernovaShockwaveNow(
  state: SimulationState
): SupernovaStepResult {
  if (!state.supernova.active) {
    return {
      detonatedNow: false,
      vaporizedPlanetsNow: [],
      earthHitNow: false,
      becamePulsarNow: false
    };
  }
  const remainingSec = Math.max(0.1, 16.0 - state.supernova.elapsedSec);
  const steps = 16;
  const dt = remainingSec / steps;
  let detonatedNow = false;
  const vaporizedPlanetsNow: string[] = [];
  let earthHitNow = false;
  let becamePulsarNow = false;
  for (let i = 0; i < steps; i++) {
    const res = stepSupernova(state, dt);
    if (res.detonatedNow) {
      detonatedNow = true;
    }
    for (const planetName of res.vaporizedPlanetsNow) {
      vaporizedPlanetsNow.push(planetName);
    }
    if (res.earthHitNow) {
      earthHitNow = true;
    }
    if (res.becamePulsarNow) {
      becamePulsarNow = true;
    }
  }
  return { detonatedNow, vaporizedPlanetsNow, earthHitNow, becamePulsarNow };
}

import { SOLAR_PLANETS } from '../config/catalogs';
import { PHYSICS_CONSTANTS } from '../config/constants';
import { SolarEventMode, SolarPhase } from '../config/enums';
import {
  SimulationState,
  SolarEvolutionState,
  SolarEvolutionStepResult
} from '../types/simulation';
import { createInitialSolarStormState } from './solarStorm';
import { activateSupernova, createInitialSupernovaState } from './supernova';

export const SOLAR_DEATH_DURATION_YEARS = 500;
export const SOLAR_DEATH_EPOCH_YEARS = 5_400_000_000;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function lerpHexColor(a: number, b: number, t: number): number {
  const c = Math.max(0, Math.min(1, t));
  const ar = (a >> 16) & 255;
  const ag = (a >> 8) & 255;
  const ab = a & 255;
  const br = (b >> 16) & 255;
  const bg = (b >> 8) & 255;
  const bb = b & 255;
  const rr = Math.round(lerp(ar, br, c));
  const rg = Math.round(lerp(ag, bg, c));
  const rb = Math.round(lerp(ab, bb, c));
  return (rr << 16) | (rg << 8) | rb;
}

export function createInitialSolarEvolutionState(): SolarEvolutionState {
  return {
    active: false,
    elapsedYears: 0,
    epochYearOffset: 0,
    phase: SolarPhase.MainSequence,
    massSolar: 1.0,
    luminositySolar: 1.0,
    visualRadiusAU: 0.1,
    engulfRadiusAU: 0,
    nebulaProgress: 0,
    colorHex: 0xffd27d,
    lightIntensity: 3.2
  };
}

export function getSolarPhaseLabel(phase: SolarPhase): string {
  switch (phase) {
    case SolarPhase.Subgiant:
      return 'Subgigante';
    case SolarPhase.RedGiant:
      return 'Gigante Roja';
    case SolarPhase.PlanetaryNebula:
      return 'Nebulosa Planetaria';
    case SolarPhase.WhiteDwarf:
      return 'Enana Blanca';
    case SolarPhase.BlackHole:
      return 'Agujero Negro';
    case SolarPhase.Supernova:
      return 'Supernova';
    case SolarPhase.NeutronStar:
      return 'Púlsar';
    default:
      return 'Secuencia Principal';
  }
}

export function activateBlackHoleSun(state: SimulationState): void {
  state.sun = {
    active: false,
    elapsedYears: 0,
    epochYearOffset: 0,
    phase: SolarPhase.BlackHole,
    massSolar: 1.0,
    luminositySolar: 0,
    visualRadiusAU: 0.028,
    engulfRadiusAU: 0.028,
    nebulaProgress: 0,
    colorHex: 0x000000,
    lightIntensity: 0.28
  };
}

export function setSolarEventMode(
  state: SimulationState,
  mode: SolarEventMode
): void {
  state.supernova = createInitialSupernovaState();
  switch (mode) {
    case SolarEventMode.Normal:
      state.sun = createInitialSolarEvolutionState();
      break;
    case SolarEventMode.SolarDeath:
      state.sun = createInitialSolarEvolutionState();
      state.sun.active = true;
      state.sun.epochYearOffset = SOLAR_DEATH_EPOCH_YEARS;
      break;
    case SolarEventMode.BlackHole:
      activateBlackHoleSun(state);
      state.solarStorm = createInitialSolarStormState();
      break;
    case SolarEventMode.Supernova:
      activateSupernova(state);
      state.solarStorm = createInitialSolarStormState();
      break;
  }
}

export function estimatePlanetSurfaceTempC(
  rAU: number,
  luminositySolar: number,
  albedo: number,
  greenhouseK: number,
  auScaleRatio = 1.0
): number {
  const effectiveAU = Math.max(0.18, rAU * auScaleRatio);
  const flux = Math.max(0, luminositySolar) / (effectiveAU * effectiveAU);
  const bareK =
    PHYSICS_CONSTANTS.BASELINE_BARE_TEMP_K *
    Math.pow(
      (flux * (1 - albedo)) / PHYSICS_CONSTANTS.BASELINE_SOLAR_ABSORBED_FRACTION,
      0.25
    );
  const scaledGreenhouseK = greenhouseK * Math.min(1, flux * 20);
  return Math.max(-255, Math.min(2600, bareK + scaledGreenhouseK - 273.15));
}

export function stepSolarEvolution(
  state: SimulationState,
  dtDays: number
): SolarEvolutionStepResult {
  const sun = state.sun;
  if (!sun.active || dtDays <= 0) {
    return { phaseChangedTo: null };
  }

  const dtYears = dtDays / PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS;
  sun.elapsedYears += dtYears;
  const age = sun.elapsedYears;
  const prevPhase = sun.phase;

  if (age < 120) {
    const s = smoothstep(age / 120);
    sun.phase = SolarPhase.Subgiant;
    sun.massSolar = lerp(1.0, 0.98, s);
    sun.luminositySolar = Math.pow(8.0, s);
    sun.visualRadiusAU = lerp(0.1, 0.25, s);
    sun.engulfRadiusAU = sun.visualRadiusAU;
    sun.nebulaProgress = 0;
    sun.colorHex = lerpHexColor(0xffd88a, 0xffa64d, s);
    sun.lightIntensity = lerp(3.2, 4.1, s);
  } else if (age < 330) {
    const u = (age - 120) / 210;
    const s = smoothstep(u);
    sun.phase = SolarPhase.RedGiant;
    sun.massSolar = lerp(0.98, 0.75, Math.pow(u, 1.25));
    sun.luminositySolar = 8.0 * Math.pow(350 / 8.0, s);
    sun.visualRadiusAU = lerp(0.25, 0.98, s);
    sun.engulfRadiusAU = sun.visualRadiusAU;
    sun.nebulaProgress = 0;
    sun.colorHex = lerpHexColor(0xffa64d, 0xef4423, s);
    sun.lightIntensity = lerp(4.1, 5.2, s);
  } else if (age < 430) {
    const u = (age - 330) / 100;
    const s = smoothstep(u);
    sun.phase = SolarPhase.PlanetaryNebula;
    sun.massSolar = lerp(0.75, 0.55, s);
    sun.luminositySolar = 350.0 * Math.pow(0.08 / 350.0, s);
    sun.visualRadiusAU = lerp(0.98, 0.016, Math.pow(u, 0.65));
    sun.engulfRadiusAU = 0;
    sun.nebulaProgress = u;
    sun.colorHex = lerpHexColor(0xef4423, 0xbfe4ff, s);
    sun.lightIntensity = lerp(5.2, 1.35, s);
  } else {
    const u = Math.min(1, (age - 430) / 70);
    const s = smoothstep(u);
    sun.phase = SolarPhase.WhiteDwarf;
    sun.massSolar = 0.55;
    sun.luminositySolar = lerp(0.08, 0.004, s);
    sun.visualRadiusAU = lerp(0.016, 0.014, s);
    sun.engulfRadiusAU = 0;
    sun.nebulaProgress = Math.max(0, 1 - u);
    sun.colorHex = 0xdbeafe;
    sun.lightIntensity = lerp(1.35, 0.62, s);
  }

  for (let i = 0; i < SOLAR_PLANETS.length; i++) {
    const config = SOLAR_PLANETS[i];
    if (!config.hasRings) {
      continue;
    }
    const body = state.solarPlanets[i];
    if (!body || body.engulfed) {
      continue;
    }
    const realR = Math.hypot(body.xAU, body.zAU) * config.auScaleRatio;
    const flux = sun.luminositySolar / Math.max(1, realR * realR);
    if (flux > 0.35) {
      body.ringIntegrity += (0.12 - body.ringIntegrity) * (1 - Math.exp(-dtYears / 38));
    }
  }

  return {
    phaseChangedTo: sun.phase !== prevPhase ? sun.phase : null
  };
}

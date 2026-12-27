import { SOLAR_PLANETS } from '../config/catalogs';
import { PHYSICS_CONSTANTS } from '../config/constants';
import { SolarEventMode, SolarPhase } from '../config/enums';
import {
  AlphaCentauriEvolutionState,
  SimulationState,
  SolarEvolutionState,
  SolarEvolutionStepResult
} from '../types/simulation';
import { createInitialSolarStormState } from './solarStorm';
import { activateSupernova, createInitialSupernovaState } from './supernova';

export const SOLAR_DEATH_DURATION_YEARS = 500;
export const SOLAR_DEATH_EPOCH_YEARS = 5_400_000_000;
export const ALPHA_CEN_DEATH_EPOCH_YEARS = 2_800_000_000;
export const ALPHA_CEN_A_BASE_MASS_SOLAR = 1.08;
export const ALPHA_CEN_A_BASE_LUMINOSITY_SOLAR = 1.52;

interface StellarDeathProfile {
  phase: SolarPhase;
  massRatio: number;
  luminosityRatio: number;
  visualRadiusAU: number;
  engulfRadiusAU: number;
  nebulaProgress: number;
  colorHex: number;
  lightIntensity: number;
}

function evaluateSolarDeathProfile(age: number): StellarDeathProfile {
  if (age < 120) {
    const s = smoothstep(age / 120);
    const radius = lerp(0.1, 0.25, s);
    return {
      phase: SolarPhase.Subgiant,
      massRatio: lerp(1.0, 0.98, s),
      luminosityRatio: Math.pow(8.0, s),
      visualRadiusAU: radius,
      engulfRadiusAU: radius,
      nebulaProgress: 0,
      colorHex: lerpHexColor(0xffd88a, 0xffa64d, s),
      lightIntensity: lerp(3.2, 4.1, s)
    };
  }
  if (age < 330) {
    const u = (age - 120) / 210;
    const s = smoothstep(u);
    const radius = lerp(0.25, 0.98, s);
    return {
      phase: SolarPhase.RedGiant,
      massRatio: lerp(0.98, 0.75, Math.pow(u, 1.25)),
      luminosityRatio: 8.0 * Math.pow(350 / 8.0, s),
      visualRadiusAU: radius,
      engulfRadiusAU: radius,
      nebulaProgress: 0,
      colorHex: lerpHexColor(0xffa64d, 0xef4423, s),
      lightIntensity: lerp(4.1, 5.2, s)
    };
  }
  if (age < 430) {
    const u = (age - 330) / 100;
    const s = smoothstep(u);
    return {
      phase: SolarPhase.PlanetaryNebula,
      massRatio: lerp(0.75, 0.55, s),
      luminosityRatio: 350.0 * Math.pow(0.08 / 350.0, s),
      visualRadiusAU: lerp(0.98, 0.016, Math.pow(u, 0.65)),
      engulfRadiusAU: 0,
      nebulaProgress: u,
      colorHex: lerpHexColor(0xef4423, 0xbfe4ff, s),
      lightIntensity: lerp(5.2, 1.35, s)
    };
  }
  const u = Math.min(1, (age - 430) / 70);
  const s = smoothstep(u);
  return {
    phase: SolarPhase.WhiteDwarf,
    massRatio: 0.55,
    luminosityRatio: lerp(0.08, 0.004, s),
    visualRadiusAU: lerp(0.016, 0.014, s),
    engulfRadiusAU: 0,
    nebulaProgress: Math.max(0, 1 - u),
    colorHex: 0xdbeafe,
    lightIntensity: lerp(1.35, 0.62, s)
  };
}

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
  const prevPhase = sun.phase;
  const profile = evaluateSolarDeathProfile(sun.elapsedYears);
  sun.phase = profile.phase;
  sun.massSolar = profile.massRatio;
  sun.luminositySolar = profile.luminosityRatio;
  sun.visualRadiusAU = profile.visualRadiusAU;
  sun.engulfRadiusAU = profile.engulfRadiusAU;
  sun.nebulaProgress = profile.nebulaProgress;
  sun.colorHex = profile.colorHex;
  sun.lightIntensity = profile.lightIntensity;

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

export function createInitialAlphaCentauriState(): AlphaCentauriEvolutionState {
  return {
    active: false,
    elapsedYears: 0,
    epochYearOffset: 0,
    phase: SolarPhase.MainSequence,
    massSolar: ALPHA_CEN_A_BASE_MASS_SOLAR,
    luminositySolar: ALPHA_CEN_A_BASE_LUMINOSITY_SOLAR,
    physicalRadiusAU: 0.0057,
    visualScale: 1.0,
    nebulaProgress: 0,
    colorHex: 0xfff1c4
  };
}

export function activateAlphaCentauriDeath(state: SimulationState): void {
  state.alphaCentauri = createInitialAlphaCentauriState();
  state.alphaCentauri.active = true;
  state.alphaCentauri.epochYearOffset = ALPHA_CEN_DEATH_EPOCH_YEARS;
}

export function stepAlphaCentauriEvolution(
  state: SimulationState,
  dtDays: number
): SolarEvolutionStepResult {
  const ac = state.alphaCentauri;
  if (!ac.active || dtDays <= 0) {
    return { phaseChangedTo: null };
  }

  const dtYears = dtDays / PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS;
  ac.elapsedYears += dtYears;
  const age = ac.elapsedYears;
  const prevPhase = ac.phase;
  const profile = evaluateSolarDeathProfile(age);

  ac.phase = profile.phase;
  ac.massSolar = ALPHA_CEN_A_BASE_MASS_SOLAR * profile.massRatio;
  ac.luminositySolar = ALPHA_CEN_A_BASE_LUMINOSITY_SOLAR * profile.luminosityRatio;
  ac.physicalRadiusAU = profile.visualRadiusAU * 1.15;
  ac.nebulaProgress = profile.nebulaProgress;
  ac.colorHex = profile.colorHex;

  if (age < 120) {
    ac.visualScale = lerp(1.0, 1.45, smoothstep(age / 120));
  } else if (age < 330) {
    ac.visualScale = lerp(1.45, 2.65, smoothstep((age - 120) / 210));
  } else if (age < 430) {
    ac.visualScale = lerp(2.65, 0.24, Math.pow((age - 330) / 100, 0.65));
  } else {
    ac.visualScale = lerp(0.24, 0.2, smoothstep(Math.min(1, (age - 430) / 70)));
  }

  return {
    phaseChangedTo: ac.phase !== prevPhase ? ac.phase : null
  };
}

import { PHYSICS_CONSTANTS, VISUAL_SCALES } from '../config/constants';
import { OrbitStatus } from '../config/enums';
import {
  MoonPhaseInfo,
  SimulationState,
  TelemetrySnapshot
} from '../types/simulation';

export function getPrimaryMassEarthUnits(state: SimulationState): number {
  return state.earthMass;
}

export function getBinaryMuKm3PerDay2(state: SimulationState): number {
  const totalMass = state.earthMass + PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES;
  return state.gravityMultiplier * totalMass * PHYSICS_CONSTANTS.EARTH_MU_KM3_PER_DAY2;
}

export function getSolarAngularVelocityRadPerDay(state: SimulationState): number {
  const rAU = Math.max(0.22, state.solar.rAU);
  const muSun = state.gravityMultiplier * PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2;
  return Math.sqrt(muSun / (rAU * rAU * rAU));
}

export function getHillRadiusKm(state: SimulationState): number {
  const rAU = Math.max(0.22, state.solar.rAU);
  const totalMass = state.earthMass + PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES;
  return (
    rAU *
    PHYSICS_CONSTANTS.ASTRONOMICAL_UNIT_KM *
    Math.cbrt(totalMass / (3 * PHYSICS_CONSTANTS.SUN_MASS_IN_EARTH_MASSES))
  );
}

export function getCollisionLimitKm(state: SimulationState): number {
  const r1Km = state.earthRadius * PHYSICS_CONSTANTS.EARTH_RADIUS_KM;
  const r2Km = PHYSICS_CONSTANTS.MOON_RADIUS_KM;
  const visualScaleKm =
    (VISUAL_SCALES.EARTH_VISUAL_RADIUS * state.earthRadius + VISUAL_SCALES.MOON_VISUAL_RADIUS) *
    (PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM / VISUAL_SCALES.LUNAR_DISTANCE_TO_UNITS);
  return Math.max((r1Km + r2Km) * 1.45, visualScaleKm * 0.92);
}

export function computeTidalMultiplier(
  state: SimulationState,
  currentDistanceDL: number
): number {
  if (state.status === OrbitStatus.Ruptured || state.status === OrbitStatus.Collided) {
    return 0;
  }
  return (
    (state.gravityMultiplier * state.earthRadius) /
    Math.pow(Math.max(0.2, currentDistanceDL), 3)
  );
}

export function computeMoonPhase(state: SimulationState): MoonPhaseInfo {
  if (state.status === OrbitStatus.Collided) {
    return {
      illum: 0,
      illumPct: 0,
      isWaxing: true,
      name: 'Destruidos',
      isSolarEclipse: false
    };
  }

  const r = Math.max(1, Math.hypot(state.rel.x, state.rel.y, state.rel.z));
  const cosPhi = Math.max(-1, Math.min(1, state.rel.x / r));
  const illum = 0.5 * (1 + cosPhi);
  const illumPct = Math.round(illum * 100);
  const isWaxing = state.rel.y < 0;

  let name = 'Luna Llena';
  if (illum < 0.04) {
    name = 'Luna Nueva';
  } else if (illum > 0.96) {
    name = 'Luna Llena';
  } else if (isWaxing) {
    if (illum < 0.42) {
      name = 'Creciente';
    } else if (illum <= 0.58) {
      name = 'Cuarto Creciente';
    } else {
      name = 'Gibosa Creciente';
    }
  } else {
    if (illum > 0.58) {
      name = 'Gibosa Menguante';
    } else if (illum >= 0.42) {
      name = 'Cuarto Menguante';
    } else {
      name = 'Menguante';
    }
  }

  const isSolarEclipse = illum < 0.015 && state.status !== OrbitStatus.Ruptured;
  return { illum, illumPct, isWaxing, name, isSolarEclipse };
}

export function computeTelemetrySnapshot(state: SimulationState): TelemetrySnapshot {
  const primaryMass = state.earthMass;
  const moonMass = PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES;
  const totalMass = primaryMass + moonMass;
  const muVal = getBinaryMuKm3PerDay2(state);

  const currentDistanceKm = Math.max(1000, Math.hypot(state.rel.x, state.rel.y, state.rel.z));
  const currentDistanceDL = currentDistanceKm / PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM;
  const hillRadiusKm = getHillRadiusKm(state);
  const hillOccupancyPct = (currentDistanceKm / Math.max(1, hillRadiusKm)) * 100;
  const orbitalPeriodDays =
    2 * Math.PI * Math.sqrt(Math.pow(currentDistanceKm, 3) / Math.max(1e6, muVal));
  const tidalMultiplier = computeTidalMultiplier(state, currentDistanceDL);
  const barycenterOffsetKm = currentDistanceKm * (moonMass / totalMass);

  const earthSurfaceGravityRel =
    state.gravityMultiplier * (primaryMass / (state.earthRadius * state.earthRadius));
  const earthDensityGcm3 =
    PHYSICS_CONSTANTS.EARTH_MEAN_DENSITY_GCM3 * (primaryMass / Math.pow(state.earthRadius, 3));

  const moonRadiusEarth =
    PHYSICS_CONSTANTS.MOON_RADIUS_KM / PHYSICS_CONSTANTS.EARTH_RADIUS_KM;
  const moonSurfaceGravityRel =
    state.gravityMultiplier * (moonMass / (moonRadiusEarth * moonRadiusEarth));
  const moonDensityGcm3 =
    PHYSICS_CONSTANTS.EARTH_MEAN_DENSITY_GCM3 * (moonMass / Math.pow(moonRadiusEarth, 3));

  const jupiterMassPct = (totalMass / PHYSICS_CONSTANTS.JUPITER_MASS_IN_EARTH_MASSES) * 100;
  const sunMassPct = (totalMass / PHYSICS_CONSTANTS.SUN_MASS_IN_EARTH_MASSES) * 100;
  const planetaryPullFactor = totalMass * state.gravityMultiplier;
  const solarFlux = 1 / Math.max(0.04, state.solar.rAU * state.solar.rAU);

  const phase = computeMoonPhase(state);
  const angularSizeMultiplier = 1 / Math.max(0.2, currentDistanceDL);
  const angularSizeDegrees = angularSizeMultiplier * 0.52;
  const fullBrightnessMultiplier =
    (angularSizeMultiplier * angularSizeMultiplier) /
    Math.max(0.15, state.solar.rAU * state.solar.rAU);
  const liveBrightnessMultiplier = fullBrightnessMultiplier * Math.pow(phase.illum, 1.35);

  return {
    yearsElapsed: state.daysElapsed / PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS,
    primaryMass,
    moonMass,
    totalMass,
    currentDistanceKm,
    currentDistanceDL,
    hillRadiusKm,
    hillOccupancyPct,
    orbitalPeriodDays,
    tidalMultiplier,
    barycenterOffsetKm,
    earthSurfaceGravityRel,
    earthDensityGcm3,
    moonSurfaceGravityRel,
    moonDensityGcm3,
    jupiterMassPct,
    sunMassPct,
    planetaryPullFactor,
    solarFlux,
    angularSizeMultiplier,
    angularSizeDegrees,
    fullBrightnessMultiplier,
    liveBrightnessMultiplier,
    phase
  };
}

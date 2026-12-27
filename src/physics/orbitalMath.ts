import { PHYSICS_CONSTANTS, VISUAL_SCALES } from '../config/constants';
import { OrbitStatus, SolarPhase } from '../config/enums';
import {
  MoonPhaseInfo,
  SimulationState,
  TelemetrySnapshot
} from '../types/simulation';
import { computeIntruderFluxAt } from './intruderStar';

const PROTO_MOON_ACTIVE_THRESHOLD = 0.15;

function getPrimaryHillRadiusKm(state: SimulationState): number {
  const rAU = Math.max(0.045, state.solar.rAU);
  const sunMass = PHYSICS_CONSTANTS.SUN_MASS_IN_EARTH_MASSES * state.sun.massSolar;
  return (
    rAU *
    PHYSICS_CONSTANTS.ASTRONOMICAL_UNIT_KM *
    Math.cbrt(state.earthMass / (3 * sunMass))
  );
}

export function hasActiveProtoMoon(state: SimulationState): boolean {
  return (
    state.status === OrbitStatus.Collided &&
    state.collision.protoMoonProgress >= PROTO_MOON_ACTIVE_THRESHOLD &&
    getPrimaryHillRadiusKm(state) >= 42000
  );
}

export function getProtoMoonRecessionProgress(state: SimulationState): number {
  return Math.max(0, Math.min(1, (state.collision.postCollisionYears - 550) / 9450));
}

export function getProtoMoonDistanceKm(state: SimulationState): number {
  const recession = getProtoMoonRecessionProgress(state);
  const rawKm = (60000 + 115000 * Math.pow(recession, 0.65)) * state.earthRadius;
  const maxBoundKm = getPrimaryHillRadiusKm(state) * 0.78;
  return Math.max(36000 * state.earthRadius, Math.min(rawKm, maxBoundKm));
}

export function getProtoMoonMassEarthUnits(state: SimulationState): number {
  return (
    PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES *
    0.18 *
    Math.pow(state.collision.protoMoonProgress, 1.5)
  );
}

export function getProtoMoonRadiusKm(state: SimulationState): number {
  return (
    PHYSICS_CONSTANTS.MOON_RADIUS_KM *
    0.58 *
    (0.35 + 0.65 * state.collision.protoMoonProgress)
  );
}

export function getPrimaryMassEarthUnits(state: SimulationState): number {
  return state.earthMass;
}

export function getActiveMoonMassEarthUnits(state: SimulationState): number {
  return PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES * state.moonMassMultiplier;
}

export function getBinaryMuKm3PerDay2(state: SimulationState): number {
  const totalMass = state.earthMass + getActiveMoonMassEarthUnits(state);
  return state.gravityMultiplier * totalMass * PHYSICS_CONSTANTS.EARTH_MU_KM3_PER_DAY2;
}

export function getSolarAngularVelocityRadPerDay(state: SimulationState): number {
  const rAU = Math.max(0.045, state.solar.rAU);
  const muSun =
    state.gravityMultiplier *
    state.sun.massSolar *
    PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2;
  return Math.sqrt(muSun / (rAU * rAU * rAU));
}

export function getHillRadiusKm(state: SimulationState): number {
  const rAU = Math.max(0.045, state.solar.rAU);
  const satelliteMass = hasActiveProtoMoon(state)
    ? getProtoMoonMassEarthUnits(state)
    : getActiveMoonMassEarthUnits(state);
  const totalMass = state.earthMass + satelliteMass;
  const sunMass = PHYSICS_CONSTANTS.SUN_MASS_IN_EARTH_MASSES * state.sun.massSolar;
  const rHillSun =
    rAU *
    PHYSICS_CONSTANTS.ASTRONOMICAL_UNIT_KM *
    Math.cbrt(totalMass / (3 * sunMass));
  if (!state.intruder.active) {
    return rHillSun;
  }
  const dIntAU = Math.max(
    0.06,
    Math.hypot(state.solar.xAU - state.intruder.xAU, state.solar.zAU - state.intruder.zAU)
  );
  const intruderMass = PHYSICS_CONSTANTS.SUN_MASS_IN_EARTH_MASSES * state.intruder.massSolar;
  const rHillInt =
    dIntAU *
    PHYSICS_CONSTANTS.ASTRONOMICAL_UNIT_KM *
    Math.cbrt(totalMass / (3 * intruderMass));
  return Math.min(rHillSun, rHillInt);
}

export function getCollisionLimitKm(state: SimulationState): number {
  const r1Km = state.earthRadius * PHYSICS_CONSTANTS.EARTH_RADIUS_KM;
  const r2Km = PHYSICS_CONSTANTS.MOON_RADIUS_KM * state.moonRadiusMultiplier;
  const visualScaleKm =
    (VISUAL_SCALES.EARTH_VISUAL_RADIUS * state.earthRadius +
      VISUAL_SCALES.MOON_VISUAL_RADIUS * state.moonRadiusMultiplier) *
    (PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM / VISUAL_SCALES.LUNAR_DISTANCE_TO_UNITS);
  return Math.max((r1Km + r2Km) * 1.45, visualScaleKm * 0.92);
}

export function computeTidalMultiplier(
  state: SimulationState,
  currentDistanceDL: number
): number {
  if (state.status === OrbitStatus.Ruptured) {
    return 0;
  }
  if (state.status === OrbitStatus.Collided) {
    if (!hasActiveProtoMoon(state)) {
      return 0;
    }
    const massRatio =
      getProtoMoonMassEarthUnits(state) / PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES;
    const protoDistDL = getProtoMoonDistanceKm(state) / PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM;
    return (
      (state.gravityMultiplier * massRatio * state.earthRadius) /
      Math.pow(Math.max(0.08, protoDistDL), 3)
    );
  }
  return (
    (state.gravityMultiplier * state.moonMassMultiplier * state.earthRadius) /
    Math.pow(Math.max(0.2, currentDistanceDL), 3)
  );
}

function classifyPhase(
  cosPhi: number,
  isWaxing: boolean,
  fullLabel: string,
  newLabel: string,
  allowEclipse: boolean
): MoonPhaseInfo {
  const clamped = Math.max(-1, Math.min(1, cosPhi));
  const illum = 0.5 * (1 + clamped);
  const illumPct = Math.round(illum * 100);

  let name = fullLabel;
  if (illum < 0.04) {
    name = newLabel;
  } else if (illum > 0.96) {
    name = fullLabel;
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

  return {
    illum,
    illumPct,
    isWaxing,
    name,
    isSolarEclipse: allowEclipse && illum < 0.015
  };
}

export function computeMoonPhase(state: SimulationState): MoonPhaseInfo {
  const noSunlight =
    state.sun.phase === SolarPhase.BlackHole ||
    state.sun.phase === SolarPhase.NeutronStar ||
    (state.solar.escaped && state.solar.rAU > 10);

  if (state.status === OrbitStatus.Collided) {
    if (!hasActiveProtoMoon(state)) {
      return {
        illum: 0,
        illumPct: 0,
        isWaxing: true,
        name:
          state.collision.postCollisionYears < 25
            ? 'Anillo incandescente'
            : noSunlight
              ? 'Anillo en oscuridad'
              : 'Anillo rocoso',
        isSolarEclipse: false
      };
    }
    if (noSunlight) {
      return {
        illum: 0,
        illumPct: 0,
        isWaxing: false,
        name: 'Sin luz solar',
        isSolarEclipse: false
      };
    }
    const ang = state.collision.protoMoonAngleRad;
    return classifyPhase(
      Math.cos(ang),
      Math.sin(ang) < 0,
      'Proto-Luna Llena',
      'Proto-Luna Nueva',
      true
    );
  }

  if (noSunlight) {
    return {
      illum: 0,
      illumPct: 0,
      isWaxing: false,
      name: 'Sin luz solar',
      isSolarEclipse: false
    };
  }

  const r = Math.max(1, Math.hypot(state.rel.x, state.rel.y, state.rel.z));
  return classifyPhase(
    state.rel.x / r,
    state.rel.y < 0,
    'Luna Llena',
    'Luna Nueva',
    state.status !== OrbitStatus.Ruptured
  );
}

export function getEarthRotationPeriodHours(state: SimulationState): number {
  return (
    ((23.9345 / Math.pow(Math.max(0.35, state.earthMass), 0.31)) *
      Math.pow(Math.max(0.2, state.moonMassMultiplier), 0.14)) /
    Math.max(0.2, state.earthRotationMultiplier)
  );
}

export function computeTelemetrySnapshot(state: SimulationState): TelemetrySnapshot {
  const primaryMass = state.earthMass;
  const protoActive = hasActiveProtoMoon(state);
  const collidedNoMoon = state.status === OrbitStatus.Collided && !protoActive;

  const moonMass = protoActive
    ? getProtoMoonMassEarthUnits(state)
    : collidedNoMoon
      ? 0
      : getActiveMoonMassEarthUnits(state);
  const totalMass = primaryMass + moonMass;
  const hillRadiusKm = getHillRadiusKm(state);

  const currentDistanceKm = protoActive
    ? getProtoMoonDistanceKm(state)
    : collidedNoMoon
      ? 0
      : Math.max(1000, Math.hypot(state.rel.x, state.rel.y, state.rel.z));
  const currentDistanceDL = currentDistanceKm / PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM;
  const hillOccupancyPct = (currentDistanceKm / Math.max(1, hillRadiusKm)) * 100;

  const activeMu =
    state.gravityMultiplier * totalMass * PHYSICS_CONSTANTS.EARTH_MU_KM3_PER_DAY2;
  const orbitalPeriodDays = collidedNoMoon
    ? 0
    : 2 * Math.PI * Math.sqrt(Math.pow(currentDistanceKm, 3) / Math.max(1e6, activeMu));

  const tidalMultiplier = computeTidalMultiplier(state, currentDistanceDL);
  const barycenterOffsetKm = collidedNoMoon
    ? 0
    : currentDistanceKm * (moonMass / Math.max(1e-6, totalMass));

  const earthSurfaceGravityRel =
    state.gravityMultiplier * (primaryMass / (state.earthRadius * state.earthRadius));
  const earthDensityGcm3 =
    PHYSICS_CONSTANTS.EARTH_MEAN_DENSITY_GCM3 * (primaryMass / Math.pow(state.earthRadius, 3));

  const moonRadiusKm = protoActive
    ? getProtoMoonRadiusKm(state)
    : PHYSICS_CONSTANTS.MOON_RADIUS_KM * state.moonRadiusMultiplier;
  const moonRadiusEarth = moonRadiusKm / PHYSICS_CONSTANTS.EARTH_RADIUS_KM;
  const moonSurfaceGravityRel = collidedNoMoon
    ? 0
    : state.gravityMultiplier * (moonMass / (moonRadiusEarth * moonRadiusEarth));
  const moonDensityGcm3 = collidedNoMoon
    ? 0
    : PHYSICS_CONSTANTS.EARTH_MEAN_DENSITY_GCM3 * (moonMass / Math.pow(moonRadiusEarth, 3));

  const jupiterMassPct = (totalMass / PHYSICS_CONSTANTS.JUPITER_MASS_IN_EARTH_MASSES) * 100;
  const sunMassPct =
    (totalMass / (PHYSICS_CONSTANTS.SUN_MASS_IN_EARTH_MASSES * state.sun.massSolar)) * 100;
  const planetaryPullFactor = totalMass * state.gravityMultiplier;
  const solarFlux = state.solar.engulfed
    ? 0
    : state.sun.luminositySolar / Math.max(0.002, state.solar.rAU * state.solar.rAU) +
      computeIntruderFluxAt(state, state.solar.xAU, state.solar.zAU);

  const phase = computeMoonPhase(state);
  const angularSizeMultiplier = collidedNoMoon
    ? 0
    : (moonRadiusKm / PHYSICS_CONSTANTS.MOON_RADIUS_KM) / Math.max(0.08, currentDistanceDL);
  const angularSizeDegrees = angularSizeMultiplier * 0.52;
  const lumScale =
    state.sun.phase === SolarPhase.BlackHole ||
    state.sun.phase === SolarPhase.NeutronStar
      ? 0
      : Math.min(80, Math.max(0.004, state.sun.luminositySolar));
  const fullBrightnessMultiplier = collidedNoMoon
    ? 0
    : (angularSizeMultiplier * angularSizeMultiplier * lumScale) /
      Math.max(0.002, state.solar.rAU * state.solar.rAU);
  const liveBrightnessMultiplier = fullBrightnessMultiplier * Math.pow(phase.illum, 1.35);

  const earthSpeedAU = Math.hypot(state.solar.vxAU, state.solar.vzAU);
  const earthOrbitalSpeedKmS = state.solar.engulfed
    ? 0
    : (earthSpeedAU * PHYSICS_CONSTANTS.ASTRONOMICAL_UNIT_KM) / 86400;
  const muSun =
    state.gravityMultiplier *
    PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2 *
    state.sun.massSolar;
  const earthSolarPeriodDays =
    state.solar.engulfed || state.solar.escaped
      ? 0
      : 2 * Math.PI * Math.sqrt(Math.pow(Math.max(0.05, state.solar.rAU), 3) / Math.max(1e-9, muSun));
  const earthRotationPeriodHours = state.solar.engulfed
    ? 0
    : getEarthRotationPeriodHours(state);
  const earthRotationSpeedKmH = state.solar.engulfed
    ? 0
    : (2 * Math.PI * PHYSICS_CONSTANTS.EARTH_RADIUS_KM * state.earthRadius) /
      earthRotationPeriodHours;
  const earthEscapeVelocityKmS = state.solar.engulfed
    ? 0
    : 11.186 *
      Math.sqrt(
        (state.gravityMultiplier * state.earthMass) / Math.max(0.1, state.earthRadius)
      );

  const satelliteLabel = protoActive
    ? 'Proto-Luna'
    : collidedNoMoon
      ? 'Sin satélite'
      : state.moonMassMultiplier >= 3.0
        ? 'Súper-Luna'
        : 'La Luna';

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
    phase,
    satelliteLabel,
    hasActiveSatellite: !collidedNoMoon,
    earthOrbitalSpeedKmS,
    earthSolarPeriodDays,
    earthRotationPeriodHours,
    earthRotationSpeedKmH,
    earthEscapeVelocityKmS
  };
}

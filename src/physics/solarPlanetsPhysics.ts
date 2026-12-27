import { SOLAR_PLANETS } from '../config/catalogs';
import { PHYSICS_CONSTANTS } from '../config/constants';
import {
  PlanetEncounterEvent,
  SimulationState,
  SolarPlanetBodyState,
  SolarPlanetConfig
} from '../types/simulation';
import { Accel2D, integrateRK42D } from './integrators';
import { computeIntruderHeliocentricAccel } from './intruderStar';
import { estimatePlanetSurfaceTempC } from './solarEvolution';

const EARTH_SOFTENING_SQ = 0.012 * 0.012;
const GIANT_SOFTENING_SQ = 0.05 * 0.05;
const ENCOUNTER_DISTANCE_AU = 0.085;
const ENCOUNTER_COOLDOWN_DAYS = 120;

export function createInitialSolarPlanetsState(): SolarPlanetBodyState[] {
  return SOLAR_PLANETS.map((config) => {
    const vCirc = Math.sqrt(PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2 / config.au);
    const cosA = Math.cos(config.initialAngle);
    const sinA = Math.sin(config.initialAngle);
    return {
      name: config.name,
      xAU: config.au * cosA,
      zAU: -config.au * sinA,
      vxAU: -vCirc * sinA,
      vzAU: -vCirc * cosA,
      angle: config.initialAngle,
      initialAU: config.au,
      minAU: config.au,
      maxAU: config.au,
      eccentricity: 0,
      closeEncounters: 0,
      encounterCooldownDays: 0,
      ejected: false,
      engulfed: false,
      estimatedTempC: estimatePlanetSurfaceTempC(
        config.au,
        1.0,
        config.albedo,
        config.greenhouseK,
        config.auScaleRatio
      ),
      massMultiplier: 1.0,
      ringIntegrity: config.hasRings ? 1.0 : 0
    };
  });
}

export function repositionSolarPlanet(
  state: SimulationState,
  planetName: string,
  targetAU: number
): boolean {
  const index = SOLAR_PLANETS.findIndex((item) => item.name === planetName);
  const body = state.solarPlanets[index];
  const config = SOLAR_PLANETS[index];
  if (!body || !config) {
    return false;
  }
  const safeAU = Math.max(0.25, Math.min(8.0, targetAU));
  const muSun = PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2 * state.sun.massSolar;
  const vCirc = Math.sqrt(Math.max(1e-9, muSun) / safeAU);
  const cosA = Math.cos(body.angle);
  const sinA = Math.sin(body.angle);

  body.xAU = safeAU * cosA;
  body.zAU = -safeAU * sinA;
  body.vxAU = -vCirc * sinA;
  body.vzAU = -vCirc * cosA;
  body.initialAU = safeAU;
  body.minAU = safeAU;
  body.maxAU = safeAU;
  body.eccentricity = 0;
  body.closeEncounters = 0;
  body.encounterCooldownDays = 0;
  body.ejected = false;
  body.engulfed = false;
  body.estimatedTempC = estimatePlanetSurfaceTempC(
    safeAU,
    state.sun.luminositySolar,
    config.albedo,
    config.greenhouseK,
    config.auScaleRatio
  );
  return true;
}

export function setSolarPlanetMassMultiplier(
  state: SimulationState,
  planetName: string,
  multiplier: number
): boolean {
  const body = state.solarPlanets.find((item) => item.name === planetName);
  if (!body) {
    return false;
  }
  body.massMultiplier = Math.max(0.1, Math.min(5.0, multiplier));
  return true;
}

export function ejectSolarPlanet(state: SimulationState, planetName: string): boolean {
  const body = state.solarPlanets.find((item) => item.name === planetName);
  if (!body || body.engulfed) {
    return false;
  }
  const speed = Math.hypot(body.vxAU, body.vzAU);
  if (speed > 1e-6) {
    body.vxAU *= 1.48;
    body.vzAU *= 1.48;
  } else {
    const r = Math.max(0.25, Math.hypot(body.xAU, body.zAU));
    const muSun = PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2 * state.sun.massSolar;
    const vEsc = Math.sqrt((2 * Math.max(1e-9, muSun)) / r) * 1.1;
    body.vxAU = (-body.zAU / r) * vEsc;
    body.vzAU = (body.xAU / r) * vEsc;
  }
  body.ejected = true;
  return true;
}

export function resetSingleSolarPlanet(
  state: SimulationState,
  planetName: string
): boolean {
  const config = SOLAR_PLANETS.find((item) => item.name === planetName);
  const body = state.solarPlanets.find((item) => item.name === planetName);
  if (!config || !body) {
    return false;
  }
  body.massMultiplier = 1.0;
  body.ringIntegrity = config.hasRings ? 1.0 : 0;
  return repositionSolarPlanet(state, planetName, config.au);
}

function stepBodyRK4(
  body: SolarPlanetBodyState,
  dtDays: number,
  hMax: number,
  acceleration: (px: number, pz: number) => Accel2D
): { x: number; z: number; vx: number; vz: number } {
  return integrateRK42D(
    { x: body.xAU, z: body.zAU, vx: body.vxAU, vz: body.vzAU },
    dtDays,
    {
      maxIterations: 2500,
      getMaxStep: () => hMax,
      acceleration
    }
  );
}

function isParkedAtOuterBoundary(body: SolarPlanetBodyState): boolean {
  return (
    body.ejected &&
    Math.hypot(body.xAU, body.zAU) >= 30.0 - 1e-6 &&
    body.xAU * body.vxAU + body.zAU * body.vzAU >= 0
  );
}

function finalizeBodyState(
  body: SolarPlanetBodyState,
  config: SolarPlanetConfig,
  next: { x: number; z: number; vx: number; vz: number },
  muSun: number,
  state: SimulationState,
  events: PlanetEncounterEvent[]
): void {
  let { x, z, vx, vz } = next;
  let rNow = Math.hypot(x, z);

  if (
    !body.engulfed &&
    state.sun.engulfRadiusAU > 0 &&
    rNow <= state.sun.engulfRadiusAU * 0.98
  ) {
    body.xAU = x;
    body.zAU = z;
    body.vxAU = vx;
    body.vzAU = vz;
    body.engulfed = true;
    events.push({ planetName: config.name, type: 'engulfed' });
    return;
  }

  const v2 = vx * vx + vz * vz;
  const specificEnergy = 0.5 * v2 - muSun / Math.max(0.16, rNow);

  const wasEjected = body.ejected;
  if (specificEnergy >= 0 || rNow > 22.0) {
    body.ejected = true;
    if (!wasEjected) {
      events.push({ planetName: config.name, type: 'ejected' });
    }
  }

  if (rNow > 30.0) {
    const clampScale = 30.0 / rNow;
    x *= clampScale;
    z *= clampScale;
    rNow = Math.hypot(x, z);
  }

  body.xAU = x;
  body.zAU = z;
  body.vxAU = vx;
  body.vzAU = vz;
  body.angle = Math.atan2(-z, x);

  if (rNow < body.minAU) {
    body.minAU = rNow;
  }
  if (rNow > body.maxAU) {
    body.maxAU = rNow;
  }

  const hAng = x * vz - z * vx;
  const eTerm = 1 + (2 * specificEnergy * hAng * hAng) / Math.max(1e-12, muSun * muSun);
  body.eccentricity = Math.sqrt(Math.max(0, eTerm));

  body.estimatedTempC = estimatePlanetSurfaceTempC(
    rNow,
    state.sun.luminositySolar,
    config.albedo,
    config.greenhouseK,
    config.auScaleRatio
  );
}

export function stepSolarPlanetsPhysics(
  state: SimulationState,
  dtDays: number
): PlanetEncounterEvent[] {
  if (dtDays <= 0) {
    return [];
  }

  const events: PlanetEncounterEvent[] = [];
  const baseSunMu = PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2;
  const muSun = baseSunMu * state.sun.massSolar;
  const earthSystemMass =
    state.earthMass + PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES * state.moonMassMultiplier;
  const muEarth = baseSunMu * (earthSystemMass / PHYSICS_CONSTANTS.SUN_MASS_IN_EARTH_MASSES);
  const outerAcceleration = (px: number, pz: number) => {
    const rSun = Math.max(0.16, Math.hypot(px, pz));
    const invSun3 = -muSun / (rSun * rSun * rSun);
    const intr = computeIntruderHeliocentricAccel(state, px, pz);
    return { ax: px * invSun3 + intr.ax, az: pz * invSun3 + intr.az };
  };

  for (let i = 0; i < SOLAR_PLANETS.length; i++) {
    const config = SOLAR_PLANETS[i];
    if (config.isInnerNBody) {
      continue;
    }
    const body = state.solarPlanets[i];
    if (body.engulfed) {
      continue;
    }
    if (isParkedAtOuterBoundary(body)) {
      body.estimatedTempC = estimatePlanetSurfaceTempC(
        Math.hypot(body.xAU, body.zAU),
        state.sun.luminositySolar,
        config.albedo,
        config.greenhouseK,
        config.auScaleRatio
      );
      continue;
    }
    const rCur = Math.max(0.5, Math.hypot(body.xAU, body.zAU));
    const localPeriod = 2 * Math.PI * Math.sqrt((rCur * rCur * rCur) / Math.max(1e-9, muSun));
    const hMax = Math.max(0.5, Math.min(18.0, localPeriod / 90));
    const next = stepBodyRK4(body, dtDays, hMax, outerAcceleration);
    finalizeBodyState(body, config, next, muSun, state, events);
  }

  const perturbers: Array<{ x: number; z: number; mu: number }> = [];
  for (let i = 0; i < SOLAR_PLANETS.length; i++) {
    const config = SOLAR_PLANETS[i];
    if (!config.perturbsInnerPlanets) {
      continue;
    }
    const body = state.solarPlanets[i];
    if (!body || body.engulfed) {
      continue;
    }
    const mu =
      baseSunMu *
      ((config.massEarthUnits * body.massMultiplier) /
        PHYSICS_CONSTANTS.SUN_MASS_IN_EARTH_MASSES);
    perturbers.push({ x: body.xAU, z: body.zAU, mu });
  }
  const earthActive = !state.solar.engulfed;
  const ex = state.solar.xAU;
  const ez = state.solar.zAU;

  const innerAcceleration = (px: number, pz: number) => {
    const rSun = Math.max(0.16, Math.hypot(px, pz));
    const invSun3 = -muSun / (rSun * rSun * rSun);
    let ax = px * invSun3;
    let az = pz * invSun3;

    if (earthActive) {
      const dxE = px - ex;
      const dzE = pz - ez;
      const rE2 = dxE * dxE + dzE * dzE + EARTH_SOFTENING_SQ;
      const invE3 = -muEarth / (rE2 * Math.sqrt(rE2));
      ax += dxE * invE3;
      az += dzE * invE3;
    }

    for (const perturber of perturbers) {
      const dxP = px - perturber.x;
      const dzP = pz - perturber.z;
      const rP2 = dxP * dxP + dzP * dzP + GIANT_SOFTENING_SQ;
      const invP3 = -perturber.mu / (rP2 * Math.sqrt(rP2));
      ax += dxP * invP3;
      az += dzP * invP3;
    }

    const intr = computeIntruderHeliocentricAccel(state, px, pz);
    ax += intr.ax;
    az += intr.az;

    return { ax, az };
  };

  for (let i = 0; i < SOLAR_PLANETS.length; i++) {
    const config = SOLAR_PLANETS[i];
    if (!config.isInnerNBody) {
      continue;
    }
    const body = state.solarPlanets[i];
    if (body.engulfed) {
      continue;
    }
    if (isParkedAtOuterBoundary(body)) {
      body.estimatedTempC = estimatePlanetSurfaceTempC(
        Math.hypot(body.xAU, body.zAU),
        state.sun.luminositySolar,
        config.albedo,
        config.greenhouseK,
        config.auScaleRatio
      );
      continue;
    }
    if (body.encounterCooldownDays > 0) {
      body.encounterCooldownDays = Math.max(0, body.encounterCooldownDays - dtDays);
    }

    const hMax = Math.max(0.08, Math.min(2.0, config.periodDays / 85));
    const next = stepBodyRK4(body, dtDays, hMax, innerAcceleration);
    finalizeBodyState(body, config, next, muSun, state, events);

    if (earthActive && !body.engulfed) {
      const distToEarth = Math.hypot(body.xAU - ex, body.zAU - ez);
      if (distToEarth < ENCOUNTER_DISTANCE_AU && body.encounterCooldownDays <= 0) {
        body.closeEncounters++;
        body.encounterCooldownDays = ENCOUNTER_COOLDOWN_DAYS;
        events.push({ planetName: config.name, type: 'encounter' });
      }
    }
  }

  return events;
}

import { SOLAR_PLANETS } from '../config/catalogs';
import { PHYSICS_CONSTANTS } from '../config/constants';
import {
  PlanetEncounterEvent,
  SimulationState,
  SolarPlanetBodyState
} from '../types/simulation';

const EARTH_SOFTENING_SQ = 0.012 * 0.012;
const JUPITER_SOFTENING_SQ = 0.05 * 0.05;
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
      ejected: false
    };
  });
}

export function stepSolarPlanetsPhysics(
  state: SimulationState,
  dtDays: number
): PlanetEncounterEvent[] {
  if (dtDays <= 0) {
    return [];
  }

  const events: PlanetEncounterEvent[] = [];
  const muSun = state.gravityMultiplier * PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2;
  const earthSystemMass = state.earthMass + PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES;
  const muEarth = muSun * (earthSystemMass / PHYSICS_CONSTANTS.SUN_MASS_IN_EARTH_MASSES);
  const muJupiter =
    muSun * (PHYSICS_CONSTANTS.JUPITER_MASS_IN_EARTH_MASSES / PHYSICS_CONSTANTS.SUN_MASS_IN_EARTH_MASSES);
  const sqrtG = Math.sqrt(state.gravityMultiplier);

  for (let i = 0; i < SOLAR_PLANETS.length; i++) {
    const config = SOLAR_PLANETS[i];
    if (config.isInnerNBody) {
      continue;
    }
    const body = state.solarPlanets[i];
    body.angle += ((2 * Math.PI) / config.periodDays) * sqrtG * dtDays;
    body.xAU = config.au * Math.cos(body.angle);
    body.zAU = -config.au * Math.sin(body.angle);
  }

  const jupiter = state.solarPlanets.find((body) => body.name === 'Júpiter');
  const jx = jupiter ? jupiter.xAU : 2.85;
  const jz = jupiter ? jupiter.zAU : 0;
  const ex = state.solar.xAU;
  const ez = state.solar.zAU;

  const acceleration = (px: number, pz: number) => {
    const rSun = Math.max(0.16, Math.hypot(px, pz));
    const invSun3 = -muSun / (rSun * rSun * rSun);
    let ax = px * invSun3;
    let az = pz * invSun3;

    const dxE = px - ex;
    const dzE = pz - ez;
    const rE2 = dxE * dxE + dzE * dzE + EARTH_SOFTENING_SQ;
    const invE3 = -muEarth / (rE2 * Math.sqrt(rE2));
    ax += dxE * invE3;
    az += dzE * invE3;

    const dxJ = px - jx;
    const dzJ = pz - jz;
    const rJ2 = dxJ * dxJ + dzJ * dzJ + JUPITER_SOFTENING_SQ;
    const invJ3 = -muJupiter / (rJ2 * Math.sqrt(rJ2));
    ax += dxJ * invJ3;
    az += dzJ * invJ3;

    return { ax, az };
  };

  for (let i = 0; i < SOLAR_PLANETS.length; i++) {
    const config = SOLAR_PLANETS[i];
    if (!config.isInnerNBody) {
      continue;
    }
    const body = state.solarPlanets[i];
    if (body.encounterCooldownDays > 0) {
      body.encounterCooldownDays = Math.max(0, body.encounterCooldownDays - dtDays);
    }

    let { xAU: x, zAU: z, vxAU: vx, vzAU: vz } = body;
    let remaining = dtDays;
    const hMax = Math.max(0.08, Math.min(2.0, config.periodDays / 85));
    let safetyIter = 0;

    while (remaining > 1e-6 && safetyIter < 2500) {
      safetyIter++;
      const h = Math.min(remaining, hMax);

      const k1 = acceleration(x, z);
      const k2 = acceleration(x + 0.5 * h * vx, z + 0.5 * h * vz);
      const k3 = acceleration(
        x + 0.5 * h * (vx + 0.5 * h * k1.ax),
        z + 0.5 * h * (vz + 0.5 * h * k1.az)
      );
      const k4 = acceleration(
        x + h * (vx + 0.5 * h * k2.ax),
        z + h * (vz + 0.5 * h * k2.az)
      );

      x +=
        (h / 6) *
        (vx + 2 * (vx + 0.5 * h * k1.ax) + 2 * (vx + 0.5 * h * k2.ax) + (vx + h * k3.ax));
      z +=
        (h / 6) *
        (vz + 2 * (vz + 0.5 * h * k1.az) + 2 * (vz + 0.5 * h * k2.az) + (vz + h * k3.az));
      vx += (h / 6) * (k1.ax + 2 * k2.ax + 2 * k3.ax + k4.ax);
      vz += (h / 6) * (k1.az + 2 * k2.az + 2 * k3.az + k4.az);
      remaining -= h;
    }

    let rNow = Math.hypot(x, z);
    const v2 = vx * vx + vz * vz;
    const specificEnergy = 0.5 * v2 - muSun / Math.max(0.16, rNow);

    const wasEjected = body.ejected;
    if (specificEnergy >= 0 || rNow > 8.0) {
      body.ejected = true;
      if (!wasEjected) {
        events.push({ planetName: config.name, type: 'ejected' });
      }
    }

    if (rNow > 18.0) {
      const clampScale = 18.0 / rNow;
      x *= clampScale;
      z *= clampScale;
      vx *= 0.94;
      vz *= 0.94;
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
    body.eccentricity = (body.maxAU - body.minAU) / Math.max(0.01, body.maxAU + body.minAU);

    const distToEarth = Math.hypot(x - ex, z - ez);
    if (distToEarth < ENCOUNTER_DISTANCE_AU && body.encounterCooldownDays <= 0) {
      body.closeEncounters++;
      body.encounterCooldownDays = ENCOUNTER_COOLDOWN_DAYS;
      events.push({ planetName: config.name, type: 'encounter' });
    }
  }

  return events;
}

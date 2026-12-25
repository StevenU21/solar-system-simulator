import { CLIMATE_SCENARIOS } from '../config/catalogs';
import { PHYSICS_CONSTANTS } from '../config/constants';
import { OrbitStatus } from '../config/enums';
import {
  ClimateState,
  ClimateVisualFactors,
  SimulationState
} from '../types/simulation';
import {
  getCompanionMassEarthUnits,
  getPrimaryMassEarthUnits
} from './orbitalMath';

function computeScenarioDecay(climate: ClimateState): number {
  const scenario = CLIMATE_SCENARIOS[climate.event];
  if (scenario.decayYears === null) {
    return 1.0;
  }
  return Math.exp(-climate.eventAgeYears / scenario.decayYears);
}

const MAX_HISTORY_POINTS = 140;
const MIN_HISTORY_STEP_YEARS = 0.08;

export function recordClimateHistoryPoint(
  state: SimulationState,
  force = false
): void {
  const history = state.climate.history;
  const years = state.daysElapsed / PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS;
  const last = history[history.length - 1];

  if (
    state.status === OrbitStatus.Collided &&
    last &&
    last.tempC === 1850 &&
    last.lifeProb === 0
  ) {
    return;
  }

  if (!force && last && years - last.years < MIN_HISTORY_STEP_YEARS) {
    return;
  }

  history.push({
    years,
    tempC: state.climate.tempC,
    lifeProb: state.climate.lifeProb
  });

  if (history.length > MAX_HISTORY_POINTS) {
    history.shift();
  }
}

export function stepClimateAndLife(
  state: SimulationState,
  dtDays: number,
  isFastForward: boolean
): void {
  const c = state.climate;
  const dtYears = Math.max(0, dtDays / PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS);
  c.eventAgeYears += dtYears;

  if (state.status === OrbitStatus.Collided) {
    c.tempC = 1850;
    c.targetTempC = 1850;
    c.iceCover = 0;
    c.liquidWater = 0;
    c.atmosphere = 0;
    c.axialStability = 0;
    c.lifeProb = 0;
    c.factors = { temp: 0, grav: 0, tides: 0, axial: 0 };
    recordClimateHistoryPoint(state, true);
    return;
  }

  const scenario = CLIMATE_SCENARIOS[c.event];
  const scenarioDecay = computeScenarioDecay(c);

  const m1 = getPrimaryMassEarthUnits(state);
  const m2 = getCompanionMassEarthUnits(state);
  const r1 = state.earthRadius;
  const earthGravityRel = state.gravityMultiplier * (m1 / (r1 * r1));
  const rAU = Math.max(0.22, state.solar.rAU);
  const solarFlux = 1 / (rAU * rAU);

  const currDistKm = Math.max(12000, Math.hypot(state.rel.x, state.rel.y, state.rel.z));
  const currDistDL = currDistKm / PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM;
  const tideMult =
    state.status === OrbitStatus.Ruptured
      ? 0.02
      : (state.gravityMultiplier *
          (m2 * PHYSICS_CONSTANTS.EARTH_TO_MOON_MASS_RATIO) *
          r1) /
        Math.pow(Math.max(0.22, currDistDL), 3);

  let targetAtmo = 1.0;
  if (earthGravityRel < 0.45) {
    targetAtmo = Math.max(0.03, Math.pow(earthGravityRel / 0.45, 1.8));
  } else if (earthGravityRel > 1.25) {
    targetAtmo = Math.min(2.2, 1.0 + (earthGravityRel - 1.25) * 0.42);
  }
  if (rAU < 0.55) {
    targetAtmo *= Math.max(0.25, rAU / 0.55);
  }
  targetAtmo = Math.min(2.2, targetAtmo * scenario.atmosphereMultiplier);
  c.atmosphere += (targetAtmo - c.atmosphere) * (1 - Math.exp(-dtYears / 16.0));

  let targetAxial = state.twinActive ? 0.94 : 0.96;
  if (state.status === OrbitStatus.Ruptured) {
    targetAxial = 0.22;
  } else if (state.status === OrbitStatus.Perturbed) {
    targetAxial = 0.62;
  }
  c.axialStability += (targetAxial - c.axialStability) * (1 - Math.exp(-dtYears / 22.0));

  const dustAlbedoBoost = scenario.dustAlbedoBoost * scenarioDecay;
  const baseAlbedo = Math.min(
    0.84,
    Math.max(0.14, 0.225 + 0.56 * c.iceCover + dustAlbedoBoost)
  );
  const bareTempK =
    PHYSICS_CONSTANTS.BASELINE_BARE_TEMP_K *
    Math.pow((solarFlux * (1 - baseAlbedo)) / PHYSICS_CONSTANTS.BASELINE_SOLAR_ABSORBED_FRACTION, 0.25);

  let greenhouseK = 33.0 * Math.pow(Math.max(0.01, c.atmosphere), 0.68);
  if (c.tempC > 30 && c.liquidWater > 0.05) {
    greenhouseK += Math.min(95, (c.tempC - 30) * 0.55);
  }
  if (solarFlux > 1.45 && c.atmosphere > 0.25) {
    greenhouseK += Math.min(180, (solarFlux - 1.45) * 65);
  }

  const tidalHeatK =
    tideMult > 25 ? Math.min(180, Math.pow((tideMult - 25) / 35, 0.85) * 3.8) : 0;

  const eventForcingK = scenario.thermalForcingK * scenarioDecay;

  const axialSwingAmp = (1 - c.axialStability) * 18.0;
  c.seasonalWaveC = isFastForward ? 0 : Math.sin(state.earthHelioAngle * 2) * axialSwingAmp;

  const equilibriumTempC = Math.max(
    -245,
    Math.min(580, bareTempK + greenhouseK + tidalHeatK + eventForcingK - 273.15)
  );
  c.targetTempC = equilibriumTempC;

  const thermalTauYears = c.liquidWater > 0.2 ? 4.2 : 1.4;
  c.tempC += (equilibriumTempC - c.tempC) * (1 - Math.exp(-dtYears / thermalTauYears));
  const effectiveTempC = c.tempC + c.seasonalWaveC * 0.35;

  let targetIce = 0.12;
  if (effectiveTempC <= -28) {
    targetIce = 1.0;
  } else if (effectiveTempC >= 32) {
    targetIce = 0.0;
  } else {
    targetIce = 1 / (1 + Math.exp((effectiveTempC - 1.5) / 6.8));
  }
  c.iceCover += (targetIce - c.iceCover) * (1 - Math.exp(-dtYears / 7.5));

  const boilStartC = 68 + Math.min(35, c.atmosphere * 22);
  const boilFullC = boilStartC + 42;
  let unboiledFraction = 1.0;
  if (effectiveTempC > boilStartC) {
    unboiledFraction = Math.max(0, 1 - (effectiveTempC - boilStartC) / (boilFullC - boilStartC));
  }
  const targetWater = Math.max(0, Math.min(1, (1 - c.iceCover * 0.96) * unboiledFraction));
  c.liquidWater += (targetWater - c.liquidWater) * (1 - Math.exp(-dtYears / 5.5));

  let scoreTemp = 1.0;
  if (effectiveTempC >= 4 && effectiveTempC <= 26) {
    scoreTemp = 1.0;
  } else if (effectiveTempC < 4) {
    if (effectiveTempC > -25) {
      scoreTemp = 0.38 + 0.62 * ((effectiveTempC + 25) / 29);
    } else if (effectiveTempC > -85) {
      scoreTemp = 0.10 + 0.28 * ((effectiveTempC + 85) / 60);
    } else {
      scoreTemp = Math.max(0.03, 0.10 * Math.exp((effectiveTempC + 85) / 65));
    }
  } else {
    if (effectiveTempC < 58) {
      scoreTemp = 0.32 + 0.68 * ((58 - effectiveTempC) / 32);
    } else if (effectiveTempC < 105) {
      scoreTemp = 0.04 + 0.28 * ((105 - effectiveTempC) / 47);
    } else {
      scoreTemp = 0.0;
    }
  }
  if (c.liquidWater < 0.05 && effectiveTempC > 75) {
    scoreTemp *= 0.15;
  }

  let scoreGrav = 1.0;
  if (earthGravityRel < 0.55) {
    scoreGrav = Math.max(0.08, earthGravityRel / 0.55);
  } else if (earthGravityRel > 1.75) {
    scoreGrav = Math.max(0.15, 1 - (earthGravityRel - 1.75) * 0.28);
  }
  const atmoPenalty =
    c.atmosphere < 0.45
      ? Math.max(0.1, c.atmosphere / 0.45)
      : c.atmosphere > 1.85
        ? 0.72
        : 1.0;
  const scoreGravAtmo = Math.max(0.02, Math.min(1, scoreGrav * atmoPenalty));

  let scoreTides = 1.0;
  if (tideMult > 3) {
    scoreTides = Math.max(0.12, 1 / (1 + Math.pow((tideMult - 3) / 55, 0.85)));
  }

  const scoreAxial = 0.48 + 0.52 * c.axialStability;

  c.factors = {
    temp: Math.round(scoreTemp * 100),
    grav: Math.round(scoreGravAtmo * 100),
    tides: Math.round(scoreTides * 100),
    axial: Math.round(scoreAxial * 100)
  };

  let targetLife = scoreTemp * scoreGravAtmo * scoreTides * scoreAxial * 100;
  if (state.solar.escaped && effectiveTempC < -80 && m1 >= 0.4) {
    targetLife = Math.max(targetLife, 3.5);
  }
  targetLife = Math.max(0, Math.min(100, targetLife));

  const lifeTau = isFastForward ? 1.5 : 2.2;
  const effectiveDtYears = Math.max(dtYears, isFastForward ? dtYears : 0.04);
  c.lifeProb += (targetLife - c.lifeProb) * (1 - Math.exp(-effectiveDtYears / lifeTau));
  recordClimateHistoryPoint(state, false);
}

export function computeClimateVisualFactors(climate: ClimateState): ClimateVisualFactors {
  const scenario = CLIMATE_SCENARIOS[climate.event];
  const scenarioDecay = computeScenarioDecay(climate);
  return {
    iceCover: climate.iceCover,
    heatFactor: Math.max(0, Math.min(1, (climate.tempC - 35) / 75)),
    dustFactor: scenario.visualDustIntensity * scenarioDecay
  };
}

import { CLIMATE_SCENARIOS } from '../config/catalogs';
import { PHYSICS_CONSTANTS } from '../config/constants';
import {
  ClimateScenario,
  CollisionRegime,
  OrbitStatus,
  SolarPhase
} from '../config/enums';
import {
  ClimateFactors,
  ClimateState,
  ClimateVisualFactors,
  IceCometStepResult,
  SimulationState
} from '../types/simulation';
import {
  computeTidalMultiplier,
  getEarthRotationPeriodHours,
  getProtoMoonDistanceKm,
  getProtoMoonMassEarthUnits
} from './orbitalMath';
import { computeIntruderFluxAt } from './intruderStar';

const MAX_HISTORY_POINTS = 140;
const MIN_HISTORY_STEP_YEARS = 0.08;
const DRAPER_POINT_C = 525;

function computePostCollisionAtmosphericRetention(state: SimulationState): number {
  const earthGravityRel = state.earthMass / (state.earthRadius * state.earthRadius);
  const rAU = Math.max(0.045, state.solar.rAU);
  const solarFlux =
    state.sun.luminositySolar / (rAU * rAU) +
    computeIntruderFluxAt(state, state.solar.xAU, state.solar.zAU);
  const gravRetention =
    earthGravityRel < 0.45
      ? Math.max(0.03, Math.pow(earthGravityRel / 0.45, 1.8))
      : Math.min(1.45, 1.0 + Math.max(0, earthGravityRel - 1.25) * 0.3);
  const solarRetention =
    solarFlux > 3.5 && state.sun.phase !== SolarPhase.WhiteDwarf
      ? Math.max(0.25, Math.sqrt(3.5 / solarFlux))
      : 1.0;
  return gravRetention * solarRetention;
}

function computeScenarioDecay(climate: ClimateState): number {
  const scenario = CLIMATE_SCENARIOS[climate.event];
  if (scenario.decayYears === null) {
    return 1.0;
  }
  return Math.exp(-climate.eventAgeYears / scenario.decayYears);
}

function evaluateHabitability(
  effectiveTempC: number,
  liquidWater: number,
  iceCover: number,
  earthGravityRel: number,
  atmosphere: number,
  tideMult: number,
  axialStability: number
): { factors: ClimateFactors; potentialLife: number } {
  const hasHydrosphere = liquidWater + iceCover >= 0.05 && atmosphere >= 0.12;
  let scoreTemp = 1.0;
  if (effectiveTempC >= 4 && effectiveTempC <= 26) {
    scoreTemp = 1.0;
  } else if (effectiveTempC < 4) {
    if (effectiveTempC > -25) {
      scoreTemp = 0.38 + 0.62 * ((effectiveTempC + 25) / 29);
    } else if (effectiveTempC > -85) {
      scoreTemp = 0.10 + 0.28 * ((effectiveTempC + 85) / 60);
    } else {
      scoreTemp = hasHydrosphere
        ? Math.max(0.03, 0.10 * Math.exp((effectiveTempC + 85) / 65))
        : 0.0;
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
  if (liquidWater < 0.05 && effectiveTempC > 75) {
    scoreTemp *= 0.15;
  }
  if (liquidWater < 0.01 && iceCover < 0.05 && atmosphere < 0.12) {
    scoreTemp = 0.0;
  }

  let scoreGrav = 1.0;
  if (earthGravityRel < 0.55) {
    scoreGrav = Math.max(0.08, earthGravityRel / 0.55);
  } else if (earthGravityRel > 1.35) {
    scoreGrav = Math.max(0.15, 1 - (earthGravityRel - 1.35) * 0.34);
  }
  const atmoPenalty =
    atmosphere < 0.45
      ? Math.max(0.1, atmosphere / 0.45)
      : atmosphere > 1.85
        ? Math.max(0.28, 1 - (atmosphere - 1.85) * 0.14)
        : 1.0;
  const scoreGravAtmo = Math.max(0.02, Math.min(1, scoreGrav * atmoPenalty));

  let scoreTides = 1.0;
  if (liquidWater < 0.02) {
    scoreTides = 0.0;
  } else if (tideMult < 0.3) {
    scoreTides = 0.55 + (tideMult / 0.3) * 0.45;
  } else if (tideMult > 3) {
    scoreTides = Math.max(0.12, 1 / (1 + Math.pow((tideMult - 3) / 55, 0.85)));
  }

  const scoreAxial = 0.48 + 0.52 * axialStability;

  return {
    factors: {
      temp: Math.round(scoreTemp * 100),
      grav: Math.round(scoreGravAtmo * 100),
      tides: Math.round(scoreTides * 100),
      axial: Math.round(scoreAxial * 100)
    },
    potentialLife: Math.max(
      0,
      Math.min(100, scoreTemp * scoreGravAtmo * scoreTides * scoreAxial * 100)
    )
  };
}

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
    Math.abs(last.tempC - state.climate.tempC) < 12 &&
    Math.abs(last.lifeProb - state.climate.lifeProb) < 1.5 &&
    years - last.years < 2.0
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

function getPostCollisionAxialBase(regime: CollisionRegime): number {
  if (regime === CollisionRegime.RocheDisintegration) {
    return 0.55;
  }
  if (regime === CollisionRegime.RegionalMelt) {
    return 0.42;
  }
  if (
    regime === CollisionRegime.GiantSynestia ||
    regime === CollisionRegime.CatastrophicDisruption
  ) {
    return 0.1;
  }
  return 0.18;
}

export function initializePostCollisionClimate(state: SimulationState): void {
  const c = state.climate;
  const coll = state.collision;
  const isRoche = coll.regime === CollisionRegime.RocheDisintegration;
  const retention = computePostCollisionAtmosphericRetention(state);
  const baseTargetAtmo = isRoche
    ? Math.max(1.05, getTargetBaseAtmosphereAtm(state) * 0.95)
    : Math.max(1.85, getTargetBaseAtmosphereAtm(state) * 0.85);
  c.tempC = coll.initialTempC;
  c.targetTempC = coll.initialTempC;
  c.seasonalWaveC = 0;
  c.iceCover = 0;
  c.liquidWater = isRoche && c.tempC < 120 ? Math.min(c.liquidWater, 0.45) : 0;
  if (coll.waterSurvivalFactor < 1.0) {
    c.waterInventory = Math.min(c.waterInventory, coll.waterSurvivalFactor);
  }
  c.atmosphere = state.atmosphereEnabled
    ? Math.min(6.0, baseTargetAtmo * retention * coll.atmoRetentionFactor)
    : 0;
  c.axialStability = getPostCollisionAxialBase(coll.regime);
  c.lifeProb = 0;
  c.factors = {
    temp: 0,
    grav: 100,
    tides: 0,
    axial: Math.round((0.48 + 0.52 * c.axialStability) * 100)
  };
  coll.postCollisionYears = 0;
  coll.protoMoonProgress = 0;
  coll.protoMoonAngleRad = -1.15;
  coll.ringRemaining = 1.0;
  coll.bioRecovery = 0;
  recordClimateHistoryPoint(state, true);
}

export function isAtmosphereVacuum(state: SimulationState): boolean {
  return (
    !state.atmosphereEnabled ||
    state.climate.atmosphere < PHYSICS_CONSTANTS.ATMO_VACUUM_THRESHOLD
  );
}

export function getTargetBaseAtmosphereAtm(state: SimulationState): number {
  const earthGravityRel = state.earthMass / (state.earthRadius * state.earthRadius);
  if (earthGravityRel < 0.45) {
    return Math.max(0.03, Math.pow(earthGravityRel / 0.45, 1.8));
  }
  if (earthGravityRel > 1.1) {
    return Math.min(6.0, 1.0 + Math.pow(earthGravityRel - 1.1, 1.25) * 3.1);
  }
  return 1.0;
}

export const ICE_COMET_IMPACT_SEC = 0.75;
export const ICE_COMET_TOTAL_SEC = 2.6;

export function launchIceComet(state: SimulationState): void {
  state.iceComet.active = true;
  state.iceComet.elapsedSec = 0;
  state.iceComet.durationSec = ICE_COMET_TOTAL_SEC;
  state.iceComet.impacted = false;
}

export function completeIceCometNow(
  state: SimulationState
): { prevInventory: number; nextInventory: number; added: number } | null {
  if (!state.iceComet.active) {
    return null;
  }
  const needsDelivery = !state.iceComet.impacted;
  state.iceComet.impacted = true;
  state.iceComet.active = false;
  state.iceComet.elapsedSec = state.iceComet.durationSec;
  return needsDelivery ? deliverIceCometWater(state, 0.42) : null;
}

export function stepIceComet(
  state: SimulationState,
  dtSec: number
): IceCometStepResult {
  if (!state.iceComet.active) {
    return { impactedNow: false, finishedNow: false };
  }
  if (state.solar.engulfed) {
    state.iceComet.active = false;
    state.iceComet.elapsedSec = 0;
    state.iceComet.impacted = false;
    return { impactedNow: false, finishedNow: true };
  }

  state.iceComet.elapsedSec += Math.max(0, dtSec);
  let impactedNow = false;
  if (!state.iceComet.impacted && state.iceComet.elapsedSec >= ICE_COMET_IMPACT_SEC) {
    state.iceComet.impacted = true;
    deliverIceCometWater(state, 0.42);
    impactedNow = true;
  }

  let finishedNow = false;
  if (state.iceComet.elapsedSec >= state.iceComet.durationSec) {
    state.iceComet.active = false;
    finishedNow = true;
  }

  return { impactedNow, finishedNow };
}

export function deliverIceCometWater(
  state: SimulationState,
  amount = 0.42
): { prevInventory: number; nextInventory: number; added: number } {
  const c = state.climate;
  const prevInventory = c.waterInventory;
  const nextInventory = Math.min(2.0, prevInventory + amount);
  const added = nextInventory - prevInventory;
  c.waterInventory = nextInventory;

  const boilFullC = 64 + Math.min(30, c.atmosphere * 20) + 32;
  if (c.tempC <= -20) {
    c.iceCover = Math.min(1.0, c.iceCover + amount * 0.65);
  } else if (c.tempC < boilFullC && c.atmosphere >= 0.08) {
    c.liquidWater = Math.min(1.0, c.liquidWater + amount * 0.72);
  } else if (c.tempC < boilFullC) {
    c.liquidWater = Math.min(0.45, c.liquidWater + amount * 0.35);
  }

  recordClimateHistoryPoint(state, true);
  return { prevInventory, nextInventory, added };
}

export function stepClimateAndLife(
  state: SimulationState,
  dtDays: number,
  isFastForward: boolean,
  dtSec?: number
): void {
  const c = state.climate;
  const dtYears = Math.max(0, dtDays / PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS);
  const minLifeStepYears = isFastForward
    ? 0
    : dtSec !== undefined
      ? Math.max(0, dtSec) * 2.4
      : 0.04;
  c.eventAgeYears += dtYears;

  if (state.solar.engulfed) {
    c.tempC = 3200;
    c.targetTempC = 3200;
    c.seasonalWaveC = 0;
    c.iceCover = 0;
    c.liquidWater = 0;
    c.waterInventory = 0;
    c.atmosphere = 0;
    c.lifeProb = 0;
    c.factors = { temp: 0, grav: 0, tides: 0, axial: 0 };
    recordClimateHistoryPoint(state, false);
    return;
  }

  const m1 = state.earthMass;
  const r1 = state.earthRadius;
  const earthGravityRel = m1 / (r1 * r1);
  const rAU = Math.max(0.045, state.solar.rAU);
  const solarFlux =
    state.sun.luminositySolar / (rAU * rAU) +
    computeIntruderFluxAt(state, state.solar.xAU, state.solar.zAU);

  if (solarFlux > 45) {
    const stripIntensity = Math.min(1, (solarFlux - 45) / 110);
    c.solarAtmoRetention +=
      (0.04 - c.solarAtmoRetention) * (1 - Math.exp((-dtYears * stripIntensity) / 28));
  }
  if (!state.magneticFieldEnabled && solarFlux > 0.05) {
    const windRate = Math.min(3.5, Math.sqrt(solarFlux));
    c.solarAtmoRetention +=
      (0.02 - c.solarAtmoRetention) * (1 - Math.exp((-dtYears * windRate) / 55));
  }
  const radTau = state.magneticFieldEnabled ? 18.0 : 45.0;
  c.radiationDamage *= Math.exp(-dtYears / radTau);
  if (c.radiationDamage < 0.005) {
    c.radiationDamage = 0;
  }

  if (state.status === OrbitStatus.Collided) {
    const coll = state.collision;
    coll.postCollisionYears += dtYears;
    const age = coll.postCollisionYears;
    const ringScaleSqrt = Math.sqrt(Math.max(0.25, coll.debrisMassScale));
    const coolScale = Math.max(0.25, coll.coolingScale);
    const magmaScale = Math.max(0.03, (coll.initialTempC - 40) / 2170);

    coll.protoMoonProgress =
      coll.protoMoonMassRatio >= 0.04
        ? Math.max(0, Math.min(1, (age - 120) / 420))
        : 0;
    const ringPlateauYears = 1000 * ringScaleSqrt;
    coll.ringRemaining =
      age <= ringPlateauYears
        ? 1.0
        : Math.max(
            0.03,
            Math.exp(-(age - ringPlateauYears) / (3400 * ringScaleSqrt))
          );

    if (coll.protoMoonProgress > 0.02) {
      const protoDistKm = getProtoMoonDistanceKm(state);
      const protoMass = getProtoMoonMassEarthUnits(state);
      const mu = (m1 + protoMass) * PHYSICS_CONSTANTS.EARTH_MU_KM3_PER_DAY2;
      const periodDays = Math.max(
        1.2,
        2 * Math.PI * Math.sqrt(Math.pow(protoDistKm, 3) / Math.max(1e6, mu))
      );
      const maxProtoVisualDays =
        dtSec !== undefined ? 6.0 * Math.max(0, dtSec) * periodDays : 0.35 * periodDays;
      const visualStepDays = isFastForward ? Math.min(dtDays, maxProtoVisualDays) : dtDays;
      coll.protoMoonAngleRad =
        (coll.protoMoonAngleRad + (2 * Math.PI * visualStepDays) / periodDays) %
        (Math.PI * 2);
    }

    const retention = computePostCollisionAtmosphericRetention(state);
    const isRoche = coll.regime === CollisionRegime.RocheDisintegration;
    const postBaseAtmo = isRoche
      ? Math.max(1.0 + 0.1 * Math.exp(-age / (120 * coolScale)), getTargetBaseAtmosphereAtm(state) * 0.95)
      : Math.max(
          0.92 + 0.93 * Math.exp(-age / (240 * coolScale)),
          getTargetBaseAtmosphereAtm(state) * 0.82
        );
    const targetAtmo = state.atmosphereEnabled
      ? Math.min(6.0, postBaseAtmo * retention * coll.atmoRetentionFactor) *
        c.solarAtmoRetention
      : 0;
    const postAtmoTau = state.atmosphereEnabled ? 18.0 : 1.2;
    c.atmosphere += (targetAtmo - c.atmosphere) * (1 - Math.exp(-dtYears / postAtmoTau));
    if (!state.atmosphereEnabled && c.atmosphere < 0.005) {
      c.atmosphere = 0;
    }

    const tideMult = computeTidalMultiplier(state, 1.0);
    const tidalHeatK =
      tideMult > 25 ? Math.min(180, Math.pow((tideMult - 25) / 35, 0.85) * 3.8) : 0;

    const baseAlbedo = Math.min(
      0.84,
      Math.max(0.14, 0.16 + 0.58 * c.iceCover + 0.12 * Math.exp(-age / (80 * coolScale)))
    );
    const bareTempK =
      PHYSICS_CONSTANTS.BASELINE_BARE_TEMP_K *
      Math.pow((solarFlux * (1 - baseAlbedo)) / PHYSICS_CONSTANTS.BASELINE_SOLAR_ABSORBED_FRACTION, 0.25);
    const greenhouseK =
      33.0 * Math.pow(Math.max(0.01, c.atmosphere), 0.68) +
      45.0 * Math.exp(-age / (220 * coolScale)) * Math.min(1, c.atmosphere);
    const magmaHeatK =
      (1520 * Math.exp(-age / (26 * coolScale)) +
        650 * Math.exp(-age / (190 * coolScale))) *
      magmaScale;

    c.targetTempC = Math.max(
      -245,
      Math.min(4400, bareTempK + greenhouseK + magmaHeatK + tidalHeatK - 273.15)
    );
    c.tempC += (c.targetTempC - c.tempC) * (1 - Math.exp(-dtYears / 3.0));
    c.seasonalWaveC = 0;

    const vaporAvailability = Math.max(0, Math.min(1, (c.atmosphere - 0.08) / 0.35));
    const waterCeiling = 0.78 * Math.max(0.02, Math.min(1.0, coll.waterSurvivalFactor));
    let targetIce = 0;
    if (c.tempC <= -28) {
      targetIce = 1.0;
    } else if (c.tempC >= 12) {
      targetIce = 0.0;
    } else {
      targetIce = 1 / (1 + Math.exp((c.tempC - 1.0) / 6.5));
    }
    targetIce *= vaporAvailability * Math.max(0.02, Math.min(1.0, coll.waterSurvivalFactor));
    c.iceCover += (targetIce - c.iceCover) * (1 - Math.exp(-dtYears / 24.0));

    const boilStartC = 75 + Math.min(45, c.atmosphere * 24);
    const boilFullC = boilStartC + 42;
    const unboiled =
      c.tempC > boilStartC
        ? Math.max(0, 1 - (c.tempC - boilStartC) / (boilFullC - boilStartC))
        : 1.0;
    const targetWater = Math.max(
      0,
      Math.min(
        waterCeiling,
        (1 - c.iceCover * 0.96) * unboiled * vaporAvailability * waterCeiling
      )
    );
    c.liquidWater += (targetWater - c.liquidWater) * (1 - Math.exp(-dtYears / 28.0));
    c.waterInventory = Math.max(c.waterInventory, Math.min(1, c.liquidWater + c.iceCover));

    c.axialStability = Math.min(
      0.98,
      getPostCollisionAxialBase(coll.regime) + 0.56 * coll.protoMoonProgress
    );

    const habitability = evaluateHabitability(
      c.tempC,
      c.liquidWater,
      c.iceCover,
      earthGravityRel,
      c.atmosphere,
      tideMult,
      c.axialStability
    );
    c.factors = habitability.factors;

    if (
      age >= 1500 &&
      habitability.potentialLife >= 25 &&
      c.liquidWater >= 0.12 &&
      c.tempC < 85
    ) {
      coll.bioRecovery +=
        (1 - coll.bioRecovery) * (1 - Math.exp(-dtYears / 1600));
    } else if (c.tempC > 105 || c.liquidWater < 0.04) {
      coll.bioRecovery *= Math.exp(-dtYears / 120);
    }

    const targetLife = habitability.potentialLife * coll.bioRecovery;
    const lifeTau = isFastForward ? 18.0 : 24.0;
    c.lifeProb +=
      (targetLife - c.lifeProb) * (1 - Math.exp(-Math.max(dtYears, minLifeStepYears) / lifeTau));
    recordClimateHistoryPoint(state, false);
    return;
  }

  const scenario = CLIMATE_SCENARIOS[c.event];
  const scenarioDecay = computeScenarioDecay(c);

  const currDistKm = Math.max(12000, Math.hypot(state.rel.x, state.rel.y, state.rel.z));
  const currDistDL = currDistKm / PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM;
  const tideMult = computeTidalMultiplier(state, currDistDL);

  let targetAtmo = 0;
  if (state.atmosphereEnabled) {
    targetAtmo = getTargetBaseAtmosphereAtm(state);
    if (solarFlux > 3.5 && state.sun.phase !== SolarPhase.WhiteDwarf) {
      targetAtmo *= Math.max(0.25, Math.sqrt(3.5 / solarFlux));
    }
    targetAtmo = Math.min(6.0, targetAtmo * scenario.atmosphereMultiplier) * c.solarAtmoRetention;
  }
  const atmoTau = state.atmosphereEnabled ? 16.0 : 1.2;
  c.atmosphere += (targetAtmo - c.atmosphere) * (1 - Math.exp(-dtYears / atmoTau));
  if (!state.atmosphereEnabled && c.atmosphere < 0.005) {
    c.atmosphere = 0;
  }

  let targetAxial = 0.96;
  if (state.status === OrbitStatus.Ruptured) {
    targetAxial = 0.22;
  } else if (state.status === OrbitStatus.Perturbed) {
    targetAxial = 0.62;
  } else if (state.moonMassMultiplier >= 3.0) {
    targetAxial = 0.99;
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

  let greenhouseK = 0;
  if (c.atmosphere >= 0.01) {
    greenhouseK =
      c.atmosphere > 1.0
        ? 33.0 * (1 + 0.52 * Math.log(c.atmosphere))
        : 33.0 * Math.pow(Math.max(0.01, c.atmosphere), 0.68);
    if (c.tempC > 30 && c.liquidWater > 0.01) {
      const moistFactor = Math.min(1, c.liquidWater / 0.25);
      greenhouseK += Math.min(95, (c.tempC - 30) * 0.55) * moistFactor;
    }
    if (solarFlux > 1.45 && c.atmosphere > 0.25) {
      greenhouseK += Math.min(200, (solarFlux - 1.45) * 115);
    }
  }

  const tidalHeatK =
    tideMult > 25 ? Math.min(180, Math.pow((tideMult - 25) / 35, 0.85) * 3.8) : 0;

  const eventForcingK = scenario.thermalForcingK * scenarioDecay;
  const winterReboundK =
    c.event === ClimateScenario.Winter
      ? 22.0 * (1 - scenarioDecay) * (1 - scenarioDecay) * Math.exp(-c.eventAgeYears / 22)
      : 0;

  const axialSwingAmp = (1 - c.axialStability) * 18.0;
  c.seasonalWaveC = isFastForward ? 0 : Math.sin(state.earthHelioAngle * 2) * axialSwingAmp;

  const equilibriumTempC = Math.max(
    -245,
    Math.min(
      1650,
      bareTempK + greenhouseK + tidalHeatK + eventForcingK + winterReboundK - 273.15
    )
  );
  c.targetTempC = equilibriumTempC;

  const thermalTauYears = c.liquidWater > 0.2 ? 4.2 : 1.4;
  c.tempC += (equilibriumTempC - c.tempC) * (1 - Math.exp(-dtYears / thermalTauYears));
  const effectiveTempC = c.tempC + c.seasonalWaveC * 0.35;

  const boilStartC = 64 + Math.min(30, c.atmosphere * 20);
  const boilFullC = boilStartC + 32;
  let unboiledFraction = 1.0;
  if (effectiveTempC > boilStartC) {
    unboiledFraction = Math.max(0, 1 - (effectiveTempC - boilStartC) / (boilFullC - boilStartC));
  }

  const boilLossFactor = effectiveTempC > boilStartC ? 1 - unboiledFraction : 0;
  const vacuumLossFactor = !state.atmosphereEnabled
    ? 1.0
    : c.atmosphere < 0.08
      ? 1.0
      : c.atmosphere < 0.12 && c.solarAtmoRetention < 0.45
        ? Math.max(0, 1 - Math.max(0, c.atmosphere - 0.08) / 0.04)
        : 0;
  if (boilLossFactor > 0.01) {
    const boilDropPerYear =
      (0.14 + boilLossFactor * 0.26) * Math.max(0.25, boilLossFactor);
    const canLoseBaseWater =
      state.sun.phase === SolarPhase.MainSequence || c.solarAtmoRetention < 0.45;
    const minFloor = canLoseBaseWater ? 0 : 1.0;
    if (c.waterInventory > minFloor) {
      c.waterInventory = Math.max(minFloor, c.waterInventory - boilDropPerYear * dtYears);
    }
  }
  if (vacuumLossFactor > 0.01) {
    const vacTau = !state.atmosphereEnabled ? 2.0 : 6.0;
    c.waterInventory *= Math.exp((-dtYears * vacuumLossFactor) / vacTau);
  }
  if (c.waterInventory < 0.004) {
    c.waterInventory = 0;
  }

  const availableHydrosphere = Math.min(1.0, c.waterInventory);
  const excessWater = Math.max(0, c.waterInventory - 1.0);

  let rawTargetIce = 0.12;
  if (effectiveTempC <= -28) {
    rawTargetIce = 1.0;
  } else if (effectiveTempC >= 32) {
    rawTargetIce = 0.0;
  } else {
    rawTargetIce = 1 / (1 + Math.exp((effectiveTempC - 1.5) / 6.8));
  }
  const targetIce = rawTargetIce * availableHydrosphere;
  const iceTau = !state.atmosphereEnabled
    ? 1.8
    : c.event === ClimateScenario.Winter && targetIce > c.iceCover
      ? 22.0
      : 7.5;
  c.iceCover += (targetIce - c.iceCover) * (1 - Math.exp(-dtYears / iceTau));
  if (targetIce === 0 && c.iceCover < 0.004) {
    c.iceCover = 0;
  }

  const liquidPotential =
    effectiveTempC <= -20
      ? 0
      : Math.max(0, Math.min(1, 1 - rawTargetIce * 0.96 + excessWater * 0.25));
  const targetWater =
    Math.max(0, Math.min(1, liquidPotential * unboiledFraction)) * availableHydrosphere;
  const waterTau = state.atmosphereEnabled ? 5.5 : 1.8;
  c.liquidWater += (targetWater - c.liquidWater) * (1 - Math.exp(-dtYears / waterTau));
  if (targetWater === 0 && c.liquidWater < 0.004) {
    c.liquidWater = 0;
  }

  const habitability = evaluateHabitability(
    effectiveTempC,
    c.liquidWater,
    c.iceCover,
    earthGravityRel,
    c.atmosphere,
    tideMult,
    c.axialStability
  );
  c.factors = habitability.factors;

  let targetLife = habitability.potentialLife;
  if (c.waterInventory > 1.45 && c.liquidWater >= 0.85) {
    targetLife *= Math.max(0.76, 1 - (c.waterInventory - 1.45) * 0.42);
  }
  const dayHours = getEarthRotationPeriodHours(state);
  let spinFactor = 1.0;
  if (dayHours < 8) {
    spinFactor = Math.max(0.45, 1 - ((8 - dayHours) / 8) * 0.55);
  } else if (dayHours > 60) {
    spinFactor = Math.max(0.55, 1 - ((dayHours - 60) / 90) * 0.45);
  }
  if (spinFactor < 1.0) {
    c.factors.temp = Math.round(c.factors.temp * spinFactor);
    targetLife *= spinFactor;
  }
  if (!state.magneticFieldEnabled) {
    c.factors.grav = Math.round(c.factors.grav * 0.62);
    targetLife *= 0.62;
  }
  if (c.radiationDamage > 0.01) {
    targetLife *= Math.max(0.05, 1 - c.radiationDamage * 0.78);
  }
  if (c.waterInventory < 0.01 && c.liquidWater < 0.01 && c.iceCover < 0.01) {
    targetLife = 0;
    c.factors.temp = 0;
  }
  if (c.solarAtmoRetention < 0.15 && c.liquidWater < 0.02) {
    targetLife = 0;
    c.factors.temp = 0;
  }
  if (!state.atmosphereEnabled && c.atmosphere < 0.05) {
    targetLife = 0;
    c.factors.temp = 0;
    c.factors.grav = 0;
  }
  if (c.event === ClimateScenario.Winter) {
    targetLife *= Math.max(0.18, 1 - 0.85 * Math.pow(scenarioDecay, 0.45));
  }
  if (
    (state.solar.escaped ||
      state.sun.phase === SolarPhase.BlackHole ||
      state.sun.phase === SolarPhase.NeutronStar) &&
    effectiveTempC < -80 &&
    m1 >= 0.4 &&
    state.atmosphereEnabled &&
    c.atmosphere >= 0.05 &&
    c.solarAtmoRetention >= 0.15 &&
    c.liquidWater + c.iceCover >= 0.05
  ) {
    targetLife = Math.max(targetLife, 3.5);
  }

  const lifeTau =
    c.event === ClimateScenario.Winter && targetLife > c.lifeProb
      ? 14.0
      : isFastForward
        ? 1.5
        : 2.2;
  const effectiveDtYears = Math.max(dtYears, minLifeStepYears);
  c.lifeProb += (targetLife - c.lifeProb) * (1 - Math.exp(-effectiveDtYears / lifeTau));
  if (targetLife === 0 && c.lifeProb < 0.45) {
    c.lifeProb = 0;
  }
  recordClimateHistoryPoint(state, false);
}

export function computeClimateVisualFactors(
  state: SimulationState
): ClimateVisualFactors {
  const c = state.climate;
  if (state.status === OrbitStatus.Collided) {
    const magmaFactor =
      c.tempC <= DRAPER_POINT_C ? 0 : Math.min(1, (c.tempC - DRAPER_POINT_C) / 1600);
    return {
      iceCover: c.iceCover,
      heatFactor: Math.max(0, Math.min(1, (c.tempC - 40) / 120)),
      dustFactor: 0.45 * Math.exp(-state.collision.postCollisionYears / 120),
      magmaFactor
    };
  }

  const scenario = CLIMATE_SCENARIOS[c.event];
  const scenarioDecay = computeScenarioDecay(c);
  const magmaFactor =
    c.tempC <= DRAPER_POINT_C ? 0 : Math.min(1, (c.tempC - DRAPER_POINT_C) / 1100);
  return {
    iceCover: c.iceCover,
    heatFactor: Math.max(0, Math.min(1, (c.tempC - 35) / 75)),
    dustFactor: scenario.visualDustIntensity * scenarioDecay,
    magmaFactor
  };
}

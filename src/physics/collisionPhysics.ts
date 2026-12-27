import { PHYSICS_CONSTANTS } from '../config/constants';
import { CollisionRegime } from '../config/enums';
import { CollisionMetrics, SimulationState } from '../types/simulation';
import {
  getFluidRocheLimitKm,
  getSolarAngularVelocityRadPerDay
} from './orbitalMath';

const BASELINE_ETA = 0.0158;
const BASELINE_SPECIFIC_ENERGY_J_PER_KG = 5.97e5;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function calculateCollisionMetrics(
  state: SimulationState,
  relativeVelocityKmPerDay: number
): CollisionMetrics {
  const m1Kg = state.earthMass * PHYSICS_CONSTANTS.EARTH_MASS_KG;
  const moonMassEarth =
    PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES * state.moonMassMultiplier;
  const m2Kg = moonMassEarth * PHYSICS_CONSTANTS.EARTH_MASS_KG;
  const totalMassKg = m1Kg + m2Kg;
  const reducedMassKg = (m1Kg * m2Kg) / totalMassKg;

  const r1Meters = state.earthRadius * PHYSICS_CONSTANTS.EARTH_RADIUS_KM * 1000;
  const r2Meters =
    PHYSICS_CONSTANTS.MOON_RADIUS_KM * state.moonRadiusMultiplier * 1000;
  const impactRadiusMeters = Math.max(1e6, r1Meters + r2Meters);

  const omegaSun = state.solar.escaped
    ? 0
    : getSolarAngularVelocityRadPerDay(state);
  const { x, y, z, vx, vy, vz } = state.rel;
  const vix = vx - omegaSun * y;
  const viy = vy + omegaSun * x;
  const viz = vz;
  const relDistKm = Math.hypot(x, y, z);
  const stopRadiusMeters = Math.max(impactRadiusMeters, relDistKm * 1000);
  const stopSpeedKmPerDay = Math.max(
    relativeVelocityKmPerDay,
    Math.hypot(vix, viy, viz)
  );
  const stopSpeedMS = (stopSpeedKmPerDay * 1000) / 86400;

  const mutualEscapeMS = Math.sqrt(
    (2 * PHYSICS_CONSTANTS.GRAVITATIONAL_CONSTANT_SI * totalMassKg) /
      impactRadiusMeters
  );
  const deltaV2 =
    2 *
    PHYSICS_CONSTANTS.GRAVITATIONAL_CONSTANT_SI *
    totalMassKg *
    Math.max(0, 1 / impactRadiusMeters - 1 / stopRadiusMeters);
  const impactVelocityMS = Math.max(
    0.72 * mutualEscapeMS,
    Math.sqrt(stopSpeedMS * stopSpeedMS + deltaV2)
  );

  let impactObliquity = 0.35;
  if (relDistKm >= 100) {
    const hx = y * viz - z * viy;
    const hy = z * vix - x * viz;
    const hz = x * viy - y * vix;
    const hMag = Math.hypot(hx, hy, hz);
    const maxH = (impactRadiusMeters / 1000) * (impactVelocityMS * 86.4);
    impactObliquity = clamp(hMag / Math.max(1, maxH), 0, 1);
  }

  const energyJoules = 0.5 * reducedMassKg * impactVelocityMS * impactVelocityMS;
  const effRadiusMeters = Math.cbrt(
    r1Meters * r1Meters * r1Meters + r2Meters * r2Meters * r2Meters
  );
  const bindingEnergyJ =
    (0.6 *
      PHYSICS_CONSTANTS.GRAVITATIONAL_CONSTANT_SI *
      totalMassKg *
      totalMassKg) /
    Math.max(1e6, effRadiusMeters);
  const energyToBindingRatio = energyJoules / Math.max(1, bindingEnergyJ);
  const etaRel = energyToBindingRatio / BASELINE_ETA;
  const specificEnergy = energyJoules / totalMassKg;
  const epsRel = specificEnergy / BASELINE_SPECIFIC_ENERGY_J_PER_KG;
  const massRatio = m2Kg / m1Kg;

  let regime = CollisionRegime.GlobalMagma;
  if (energyToBindingRatio >= 0.18 || massRatio >= 0.55) {
    regime = CollisionRegime.CatastrophicDisruption;
  } else if (etaRel >= 3.0) {
    regime = CollisionRegime.GiantSynestia;
  } else if (etaRel < 0.45) {
    regime = CollisionRegime.RegionalMelt;
  }

  const thermalIndex =
    Math.pow(Math.max(0.01, epsRel), 0.6) *
    Math.pow(Math.max(0.01, etaRel), 0.4);
  const initialTempC = Math.round(
    clamp(520 + 1730 * Math.pow(thermalIndex, 0.48), 850, 4200)
  );
  const coolingScale = clamp(Math.pow(thermalIndex, 0.45), 0.28, 3.0);

  const earthGravityRel =
    state.earthMass / Math.max(0.01, state.earthRadius * state.earthRadius);
  const atmoBaseRetention = regime === CollisionRegime.RegionalMelt ? 1.15 : 1.0;
  const atmoRetentionFactor = clamp(
    atmoBaseRetention /
      (1 + (Math.max(0, etaRel - 1.2) * 0.14) / Math.max(0.18, earthGravityRel)),
    0.06,
    1.25
  );

  let waterSurvivalFactor = 1.0;
  if (regime === CollisionRegime.CatastrophicDisruption) {
    waterSurvivalFactor = clamp(
      0.28 / Math.max(0.8, Math.sqrt(etaRel / 4)),
      0.05,
      0.25
    );
  } else if (regime === CollisionRegime.GiantSynestia) {
    waterSurvivalFactor = clamp(0.85 - 0.04 * Math.min(8, etaRel), 0.48, 0.8);
  } else if (earthGravityRel < 0.35) {
    waterSurvivalFactor = clamp(earthGravityRel / 0.35, 0.18, 1.0);
  }

  const escapeFraction = clamp(
    0.06 +
      (0.08 * Math.pow(Math.max(0.01, etaRel), 0.65)) /
        Math.pow(Math.max(0.3, earthGravityRel), 0.25),
    0.04,
    0.65
  );

  const obliquityBoost = 0.65 + 0.7 * impactObliquity;
  const gravDiskPenalty = 1 / Math.pow(Math.max(0.45, state.earthMass), 0.35);
  const rawProtoMass =
    0.18 *
    state.moonMassMultiplier *
    obliquityBoost *
    gravDiskPenalty *
    (1 - escapeFraction * 0.55);
  const protoMoonMassRatio =
    rawProtoMass < 0.04 ? 0 : clamp(rawProtoMass, 0.04, 2.2);
  const protoMoonRadiusRatio =
    protoMoonMassRatio > 0
      ? Math.pow(protoMoonMassRatio / 0.18, 0.305) * 0.58
      : 0;

  const debrisMassScale = clamp(
    Math.pow(
      state.moonMassMultiplier *
        obliquityBoost *
        Math.pow(Math.max(0.05, etaRel), 0.35),
      0.42
    ),
    0.35,
    2.4
  );
  const shake = clamp(0.65 + 0.75 * Math.pow(debrisMassScale, 0.75), 0.55, 2.6);
  const rocheLimitKm = getFluidRocheLimitKm(state);

  const lostFrac = Math.min(
    0.65,
    escapeFraction * 0.5 +
      (protoMoonMassRatio / Math.max(0.2, state.moonMassMultiplier)) * 0.22
  );
  const accretedMassEarth = moonMassEarth * (1 - lostFrac);
  const spinBoostFactor =
    1 + Math.min(4.5, massRatio * (0.4 + 2.6 * impactObliquity) * 14.0);

  return {
    impactVelocityKmS: impactVelocityMS / 1000,
    energyJoules,
    chicxulubEquivalent: energyJoules / PHYSICS_CONSTANTS.CHICXULUB_IMPACT_JOULES,
    regime,
    energyToBindingRatio,
    massRatio,
    impactObliquity,
    rocheLimitKm,
    initialTempC,
    coolingScale,
    atmoRetentionFactor,
    waterSurvivalFactor,
    debrisMassScale,
    protoMoonMassRatio,
    protoMoonRadiusRatio,
    escapeFraction,
    accretedMassEarth,
    spinBoostFactor,
    timer: 0,
    shake,
    postCollisionYears: 0,
    protoMoonProgress: 0,
    protoMoonAngleRad: -1.15,
    ringRemaining: 1.0,
    bioRecovery: 0
  };
}

export function calculateRocheDisintegrationMetrics(
  state: SimulationState,
  orbitalVelocityKmPerDay: number
): CollisionMetrics {
  const m1Kg = state.earthMass * PHYSICS_CONSTANTS.EARTH_MASS_KG;
  const moonMassEarth =
    PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES * state.moonMassMultiplier;
  const m2Kg = moonMassEarth * PHYSICS_CONSTANTS.EARTH_MASS_KG;
  const totalMassKg = m1Kg + m2Kg;
  const reducedMassKg = (m1Kg * m2Kg) / totalMassKg;

  const r1Meters = state.earthRadius * PHYSICS_CONSTANTS.EARTH_RADIUS_KM * 1000;
  const r2Meters =
    PHYSICS_CONSTANTS.MOON_RADIUS_KM * state.moonRadiusMultiplier * 1000;
  const effRadiusMeters = Math.cbrt(
    r1Meters * r1Meters * r1Meters + r2Meters * r2Meters * r2Meters
  );
  const bindingEnergyJ =
    (0.6 *
      PHYSICS_CONSTANTS.GRAVITATIONAL_CONSTANT_SI *
      totalMassKg *
      totalMassKg) /
    Math.max(1e6, effRadiusMeters);

  const impactVelocityKmS = Math.max(
    1.5,
    (orbitalVelocityKmPerDay * 1000) / 86400 / 1000
  );
  const impactVelocityMS = impactVelocityKmS * 1000;
  const equivDirectEnergy = 0.5 * reducedMassKg * impactVelocityMS * impactVelocityMS;
  const energyJoules = Math.max(1e26, equivDirectEnergy * 0.15);
  const energyToBindingRatio = energyJoules / Math.max(1, bindingEnergyJ);
  const massRatio = m2Kg / m1Kg;

  const earthGravityRel =
    state.earthMass / Math.max(0.01, state.earthRadius * state.earthRadius);
  const initialTempC = Math.round(
    clamp(
      95 +
        (210 * Math.pow(massRatio / 0.0123, 0.55)) /
          Math.pow(Math.max(0.4, state.earthMass), 0.35),
      90,
      950
    )
  );
  const coolingScale = clamp(
    0.38 * Math.pow(Math.max(0.2, massRatio / 0.0123), 0.3),
    0.28,
    1.1
  );
  const atmoRetentionFactor = clamp(
    1.05 / (1 + (Math.max(0, massRatio - 0.1) * 1.2) / Math.max(0.2, earthGravityRel)),
    0.35,
    1.15
  );
  const waterSurvivalFactor = clamp(
    0.95 - Math.max(0, initialTempC - 260) / 1400,
    0.45,
    1.0
  );
  const debrisMassScale = clamp(
    1.35 * Math.pow(state.moonMassMultiplier, 0.35),
    0.75,
    2.4
  );
  const escapeFraction = 0.05;
  const protoMoonMassRatio = clamp(
    (0.26 * state.moonMassMultiplier) / Math.pow(Math.max(0.45, state.earthMass), 0.25),
    0.06,
    2.0
  );
  const protoMoonRadiusRatio = Math.pow(protoMoonMassRatio / 0.18, 0.305) * 0.58;
  const accretedMassEarth = moonMassEarth * 0.2;
  const spinBoostFactor = 1 + Math.min(0.8, massRatio * 8.0);
  const rocheLimitKm = getFluidRocheLimitKm(state);

  return {
    impactVelocityKmS,
    energyJoules,
    chicxulubEquivalent: energyJoules / PHYSICS_CONSTANTS.CHICXULUB_IMPACT_JOULES,
    regime: CollisionRegime.RocheDisintegration,
    energyToBindingRatio,
    massRatio,
    impactObliquity: 0.92,
    rocheLimitKm,
    initialTempC,
    coolingScale,
    atmoRetentionFactor,
    waterSurvivalFactor,
    debrisMassScale,
    protoMoonMassRatio,
    protoMoonRadiusRatio,
    escapeFraction,
    accretedMassEarth,
    spinBoostFactor,
    timer: 0,
    shake: 0.55,
    postCollisionYears: 0,
    protoMoonProgress: 0,
    protoMoonAngleRad: -1.15,
    ringRemaining: 1.0,
    bioRecovery: 0
  };
}

export function applyPostCollisionBodyChanges(
  state: SimulationState,
  metrics: CollisionMetrics
): void {
  state.earthMass = Math.min(10.0, state.earthMass + metrics.accretedMassEarth);
  state.earthRadius = Math.min(
    2.5,
    Math.cbrt(
      Math.pow(state.earthRadius, 3) +
        metrics.accretedMassEarth * (5.51 / 3.34) * 0.85
    )
  );
  state.earthRotationMultiplier = Math.min(
    8.0,
    Math.max(0.2, state.earthRotationMultiplier * metrics.spinBoostFactor)
  );
  metrics.rocheLimitKm = getFluidRocheLimitKm(state);
}

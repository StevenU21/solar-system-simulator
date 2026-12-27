import { PHYSICS_CONSTANTS } from '../config/constants';
import { CollisionMetrics, SimulationState } from '../types/simulation';

export function calculateCollisionMetrics(
  state: SimulationState,
  relativeVelocityKmPerDay: number
): CollisionMetrics {
  const m1Kg = state.earthMass * PHYSICS_CONSTANTS.EARTH_MASS_KG;
  const m2Kg =
    PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES *
    state.moonMassMultiplier *
    PHYSICS_CONSTANTS.EARTH_MASS_KG;
  const reducedMassKg = (m1Kg * m2Kg) / (m1Kg + m2Kg);

  const impactRadiusMeters =
    (state.earthRadius * PHYSICS_CONSTANTS.EARTH_RADIUS_KM +
      PHYSICS_CONSTANTS.MOON_RADIUS_KM * state.moonRadiusMultiplier) *
    1000;

  const mutualEscapeMS = Math.sqrt(
    (2 * PHYSICS_CONSTANTS.GRAVITATIONAL_CONSTANT_SI * state.gravityMultiplier * (m1Kg + m2Kg)) /
      Math.max(1e6, impactRadiusMeters)
  );
  const simulatedImpactMS = (relativeVelocityKmPerDay * 1000) / 86400;
  const impactVelocityMS = Math.max(mutualEscapeMS, simulatedImpactMS);
  const energyJoules = 0.5 * reducedMassKg * impactVelocityMS * impactVelocityMS;

  return {
    impactVelocityKmS: impactVelocityMS / 1000,
    energyJoules,
    chicxulubEquivalent: energyJoules / PHYSICS_CONSTANTS.CHICXULUB_IMPACT_JOULES,
    timer: 0,
    shake: 1.4,
    postCollisionYears: 0,
    protoMoonProgress: 0,
    protoMoonAngleRad: -1.15,
    ringRemaining: 1.0,
    bioRecovery: 0
  };
}

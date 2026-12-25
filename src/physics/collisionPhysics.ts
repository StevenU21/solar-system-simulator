import { PHYSICS_CONSTANTS } from '../config/constants';
import { CollisionMetrics, SimulationState } from '../types/simulation';
import {
  getCompanionMassEarthUnits,
  getPrimaryMassEarthUnits
} from './orbitalMath';

export function calculateCollisionMetrics(
  state: SimulationState,
  relativeVelocityKmPerDay: number
): CollisionMetrics {
  const m1Kg = getPrimaryMassEarthUnits(state) * PHYSICS_CONSTANTS.EARTH_MASS_KG;
  const m2Kg = getCompanionMassEarthUnits(state) * PHYSICS_CONSTANTS.EARTH_MASS_KG;
  const reducedMassKg = (m1Kg * m2Kg) / (m1Kg + m2Kg);

  const companionRadiusKm = state.twinActive
    ? state.twinRadius * PHYSICS_CONSTANTS.EARTH_RADIUS_KM
    : PHYSICS_CONSTANTS.MOON_RADIUS_KM;
  const impactRadiusMeters =
    (state.earthRadius * PHYSICS_CONSTANTS.EARTH_RADIUS_KM + companionRadiusKm) * 1000;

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
    shake: 1.4
  };
}

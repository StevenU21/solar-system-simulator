import { PHYSICS_CONSTANTS } from '../config/constants';
import {
  CameraMode,
  ClimateScenario,
  CollisionRegime,
  OrbitStatus,
  TimeScale
} from '../config/enums';
import { createInitialAsteroidImpactState } from '../physics/asteroidImpact';
import { ICE_COMET_TOTAL_SEC } from '../physics/climateEngine';
import { createInitialCometState } from '../physics/comet';
import { createInitialIntruderState } from '../physics/intruderStar';
import {
  createInitialAlphaCentauriState,
  createInitialSolarEvolutionState
} from '../physics/solarEvolution';
import { createInitialSolarStormState } from '../physics/solarStorm';
import { createInitialSupernovaState } from '../physics/supernova';
import { createInitialSolarPlanetsState } from '../physics/solarPlanetsPhysics';
import { ClimateState, CollisionMetrics, SimulationState } from '../types/simulation';

export function createDefaultCollisionMetrics(): CollisionMetrics {
  return {
    impactVelocityKmS: 0,
    energyJoules: 0,
    chicxulubEquivalent: 0,
    regime: CollisionRegime.GlobalMagma,
    energyToBindingRatio: 0.0158,
    massRatio: PHYSICS_CONSTANTS.MOON_MASS_IN_EARTH_MASSES,
    impactObliquity: 0.35,
    rocheLimitKm: 18374,
    initialTempC: 2250,
    coolingScale: 1.0,
    atmoRetentionFactor: 1.0,
    waterSurvivalFactor: 1.0,
    debrisMassScale: 1.0,
    protoMoonMassRatio: 0.18,
    protoMoonRadiusRatio: 0.58,
    escapeFraction: 0.14,
    accretedMassEarth: 0,
    spinBoostFactor: 1.0,
    timer: 0,
    shake: 0,
    postCollisionYears: 0,
    protoMoonProgress: 0,
    protoMoonAngleRad: -1.15,
    ringRemaining: 1.0,
    bioRecovery: 0
  };
}

export function createInitialClimateState(): ClimateState {
  return {
    event: ClimateScenario.Normal,
    eventAgeYears: 0,
    tempC: 14.8,
    targetTempC: 14.8,
    seasonalWaveC: 0,
    iceCover: 0.12,
    liquidWater: 0.88,
    waterInventory: 1.0,
    atmosphere: 1.0,
    solarAtmoRetention: 1.0,
    radiationDamage: 0,
    axialStability: 0.96,
    lifeProb: 96,
    factors: { temp: 100, grav: 100, tides: 100, axial: 96 },
    history: [{ years: 0, tempC: 14.8, lifeProb: 96 }]
  };
}

export function createInitialSimulationState(): SimulationState {
  return {
    initialDistanceDL: 1.0,
    moonMassMultiplier: 1.0,
    moonRadiusMultiplier: 1.0,
    earthMass: 1.0,
    earthRadius: 1.0,
    earthRotationMultiplier: 1.0,
    atmosphereEnabled: true,
    magneticFieldEnabled: true,
    sunInitialDistanceAU: 1.0,
    sun: createInitialSolarEvolutionState(),
    alphaCentauri: createInitialAlphaCentauriState(),
    supernova: createInitialSupernovaState(),
    intruder: createInitialIntruderState(),
    asteroidImpact: createInitialAsteroidImpactState(),
    solarStorm: createInitialSolarStormState(),
    comet: createInitialCometState(),
    iceComet: {
      active: false,
      elapsedSec: 0,
      durationSec: ICE_COMET_TOTAL_SEC,
      impacted: false
    },
    solar: {
      xAU: 1.0,
      zAU: 0.0,
      vxAU: 0.0,
      vzAU: -Math.sqrt(PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2),
      rAU: 1.0,
      escaped: false,
      engulfed: false
    },
    earthHelioAngle: 0.0,
    rel: { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0 },
    minDistanceKm: 0,
    maxDistanceKm: 0,
    rocheBreakupProgress: 0,
    status: OrbitStatus.Stable,
    collision: createDefaultCollisionMetrics(),
    paused: false,
    timeScale: TimeScale.Days,
    speedMultiplier: 1.0,
    daysElapsed: 0,
    asteroidsDeflected: 0,
    climate: createInitialClimateState(),
    cameraMode: CameraMode.Earth,
    cam: {
      yaw: 0.65,
      pitch: 0.42,
      distance: 30,
      targetDistance: 30,
      lockToSun: false,
      isDragging: false,
      lastX: 0,
      lastY: 0,
      pinchDistance: 0
    },
    showLabels: true,
    orbitLines: { earth: true, moon: true, planets: true, guides: true, cleanFastTrails: true },
    selectedPlanetName: null,
    activeExperimentId: null,
    solarPlanets: createInitialSolarPlanetsState()
  };
}

export function resetSimulationState(state: SimulationState): void {
  const preservedCameraMode = state.cameraMode;
  const preservedCam = state.cam;
  const preservedShowLabels = state.showLabels;
  const preservedOrbitLines = { ...state.orbitLines };
  const fresh = createInitialSimulationState();
  Object.assign(state, fresh);
  state.cameraMode = preservedCameraMode;
  state.cam = preservedCam;
  state.showLabels = preservedShowLabels;
  state.orbitLines = preservedOrbitLines;
}

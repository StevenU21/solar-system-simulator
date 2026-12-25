import { PHYSICS_CONSTANTS } from '../config/constants';
import {
  CameraMode,
  ClimateScenario,
  EditTarget,
  OrbitStatus,
  TimeScale
} from '../config/enums';
import { ClimateState, SimulationState } from '../types/simulation';

export function createInitialClimateState(twinActive: boolean): ClimateState {
  return {
    event: ClimateScenario.Normal,
    eventAgeYears: 0,
    tempC: 14.8,
    targetTempC: 14.8,
    seasonalWaveC: 0,
    iceCover: 0.12,
    liquidWater: 0.88,
    atmosphere: 1.0,
    axialStability: twinActive ? 0.94 : 0.96,
    lifeProb: 96,
    factors: { temp: 100, grav: 100, tides: 100, axial: 96 },
    lastTextureIce: -1,
    lastTextureHeat: -1,
    history: [{ years: 0, tempC: 14.8, lifeProb: 96 }]
  };
}

export function createInitialSimulationState(twinActive = true): SimulationState {
  return {
    twinActive,
    editTarget: EditTarget.Earth,
    initialDistanceDL: twinActive ? 2.0 : 1.0,
    earthMass: 1.0,
    earthRadius: 1.0,
    twinMass: 1.0,
    twinRadius: 1.0,
    gravityMultiplier: 1.0,
    sunInitialDistanceAU: 1.0,
    solar: {
      xAU: 1.0,
      zAU: 0.0,
      vxAU: 0.0,
      vzAU: -Math.sqrt(PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2),
      rAU: 1.0,
      escaped: false
    },
    earthHelioAngle: 0.0,
    rel: { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0 },
    minDistanceKm: 0,
    maxDistanceKm: 0,
    status: OrbitStatus.Stable,
    collision: {
      impactVelocityKmS: 0,
      energyJoules: 0,
      chicxulubEquivalent: 0,
      timer: 0,
      shake: 0
    },
    paused: false,
    timeScale: TimeScale.Days,
    speedMultiplier: 1.0,
    daysElapsed: 0,
    asteroidsDeflected: 0,
    climate: createInitialClimateState(twinActive),
    cameraMode: CameraMode.Earth,
    cam: {
      yaw: 0.65,
      pitch: 0.42,
      distance: 30,
      targetDistance: 30,
      isDragging: false,
      lastX: 0,
      lastY: 0,
      pinchDistance: 0
    },
    showLabels: true
  };
}

export function resetSimulationState(state: SimulationState): void {
  const preservedTwinActive = state.twinActive;
  const preservedCameraMode = state.cameraMode;
  const preservedCam = state.cam;
  const preservedShowLabels = state.showLabels;
  const fresh = createInitialSimulationState(preservedTwinActive);
  Object.assign(state, fresh);
  state.cameraMode = preservedCameraMode;
  state.cam = preservedCam;
  state.showLabels = preservedShowLabels;
}

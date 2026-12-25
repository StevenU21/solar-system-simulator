import {
  CameraMode,
  ClimateScenario,
  EditTarget,
  OrbitStatus,
  TimeScale
} from '../config/enums';

export interface SolarOrbitState {
  xAU: number;
  zAU: number;
  vxAU: number;
  vzAU: number;
  rAU: number;
  escaped: boolean;
}

export interface RelativeOrbitState {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
}

export interface CollisionMetrics {
  impactVelocityKmS: number;
  energyJoules: number;
  chicxulubEquivalent: number;
  timer: number;
  shake: number;
}

export interface ClimateFactors {
  temp: number;
  grav: number;
  tides: number;
  axial: number;
}

export interface ClimateHistoryPoint {
  years: number;
  tempC: number;
  lifeProb: number;
}

export interface ClimateState {
  event: ClimateScenario;
  eventAgeYears: number;
  tempC: number;
  targetTempC: number;
  seasonalWaveC: number;
  iceCover: number;
  liquidWater: number;
  atmosphere: number;
  axialStability: number;
  lifeProb: number;
  factors: ClimateFactors;
  lastTextureIce: number;
  lastTextureHeat: number;
  history: ClimateHistoryPoint[];
}

export interface CameraState {
  yaw: number;
  pitch: number;
  distance: number;
  targetDistance: number;
  isDragging: boolean;
  lastX: number;
  lastY: number;
  pinchDistance: number;
}

export interface SimulationState {
  twinActive: boolean;
  editTarget: EditTarget;
  initialDistanceDL: number;
  earthMass: number;
  earthRadius: number;
  twinMass: number;
  twinRadius: number;
  gravityMultiplier: number;
  sunInitialDistanceAU: number;
  solar: SolarOrbitState;
  earthHelioAngle: number;
  rel: RelativeOrbitState;
  minDistanceKm: number;
  maxDistanceKm: number;
  status: OrbitStatus;
  collision: CollisionMetrics;
  paused: boolean;
  timeScale: TimeScale;
  speedMultiplier: number;
  daysElapsed: number;
  asteroidsDeflected: number;
  climate: ClimateState;
  cameraMode: CameraMode;
  cam: CameraState;
  showLabels: boolean;
}

export interface SolarPlanetConfig {
  readonly name: string;
  readonly au: number;
  readonly periodDays: number;
  readonly visualRadius: number;
  readonly colorHex: number;
  readonly initialAngle: number;
  readonly hasRings?: boolean;
}

export interface ClimateScenarioConfig {
  readonly label: string;
  readonly thermalForcingK: number;
  readonly atmosphereMultiplier: number;
  readonly decayYears: number | null;
  readonly dustAlbedoBoost: number;
  readonly visualDustIntensity: number;
}

export interface BodyPresetConfig {
  readonly mass: number;
  readonly radius: number;
}

export interface CameraPresetConfig {
  readonly computeTargetDistance: (initialDistanceDL: number, dlUnits: number) => number;
}

export interface TimeScaleConfig {
  readonly baseDaysPerSecond: number;
  readonly isFastForward: boolean;
}

export interface CompanionPhaseInfo {
  illum: number;
  illumPct: number;
  isWaxing: boolean;
  name: string;
  isSolarEclipse: boolean;
}

export interface TelemetrySnapshot {
  yearsElapsed: number;
  primaryMass: number;
  companionMass: number;
  totalMass: number;
  currentDistanceKm: number;
  currentDistanceDL: number;
  hillRadiusKm: number;
  hillOccupancyPct: number;
  orbitalPeriodDays: number;
  tidalMultiplier: number;
  barycenterOffsetKm: number;
  earthSurfaceGravityRel: number;
  earthDensityGcm3: number;
  companionSurfaceGravityRel: number;
  companionDensityGcm3: number;
  jupiterMassPct: number;
  sunMassPct: number;
  planetaryPullFactor: number;
  solarFlux: number;
  angularSizeMultiplier: number;
  angularSizeDegrees: number;
  fullBrightnessMultiplier: number;
  liveBrightnessMultiplier: number;
  phase: CompanionPhaseInfo;
}

export interface SolarStepResult {
  escapedNow: boolean;
}

export interface BinaryStepResult {
  collided: boolean;
  impactVelocityKmPerDay: number;
  rupturedNow: boolean;
}

export interface ClimateVisualFactors {
  iceCover: number;
  heatFactor: number;
  dustFactor: number;
}

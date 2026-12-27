import {
  CameraMode,
  ClimateScenario,
  CollisionRegime,
  OrbitStatus,
  SolarPhase,
  TimeScale
} from '../config/enums';

export interface SolarEvolutionState {
  active: boolean;
  elapsedYears: number;
  epochYearOffset: number;
  phase: SolarPhase;
  massSolar: number;
  luminositySolar: number;
  visualRadiusAU: number;
  engulfRadiusAU: number;
  nebulaProgress: number;
  colorHex: number;
  lightIntensity: number;
}

export interface SolarEvolutionStepResult {
  phaseChangedTo: SolarPhase | null;
}

export interface AlphaCentauriEvolutionState {
  active: boolean;
  elapsedYears: number;
  epochYearOffset: number;
  phase: SolarPhase;
  massSolar: number;
  luminositySolar: number;
  physicalRadiusAU: number;
  visualScale: number;
  nebulaProgress: number;
  colorHex: number;
}

export interface IntruderStarState {
  active: boolean;
  massSolar: number;
  luminositySolar: number;
  xAU: number;
  zAU: number;
  vxAU: number;
  vzAU: number;
  minSunDistanceAU: number;
  minEarthDistanceAU: number;
  perihelionPassed: boolean;
  departed: boolean;
}

export interface IntruderStepResult {
  perihelionNow: boolean;
  departedNow: boolean;
}

export interface AsteroidImpactState {
  active: boolean;
  impacted: boolean;
  progress: number;
  yearsSinceImpact: number;
  flashTimer: number;
  impactNormalX: number;
  impactNormalY: number;
  impactNormalZ: number;
  craterU: number;
  craterV: number;
  impactEarthRotY: number;
}

export interface AsteroidImpactStepResult {
  impactedNow: boolean;
}

export interface SolarStormState {
  active: boolean;
  elapsedSec: number;
  durationSec: number;
  frontAU: number;
  targetAU: number;
  dirX: number;
  dirZ: number;
  impactIntensity: number;
  auroraIntensity: number;
  hitEarth: boolean;
  hitAtSec: number | null;
  unshieldedImpact: boolean;
}

export interface SolarStormStepResult {
  hitEarthNow: boolean;
  finishedNow: boolean;
}

export interface CometState {
  active: boolean;
  xAU: number;
  yAU: number;
  zAU: number;
  vxAU: number;
  vyAU: number;
  vzAU: number;
  rAU: number;
  earthDistanceAU: number;
  minSunDistanceAU: number;
  activity: number;
  meteorShowerIntensity: number;
  passedPerihelion: boolean;
  meteorShowerNotified: boolean;
  elapsedDays: number;
  ionDirX: number;
  ionDirY: number;
  ionDirZ: number;
  dustDirX: number;
  dustDirY: number;
  dustDirZ: number;
}

export interface CometStepResult {
  perihelionNow: boolean;
  meteorShowerNow: boolean;
}

export interface IceCometState {
  active: boolean;
  elapsedSec: number;
  durationSec: number;
  impacted: boolean;
}

export interface IceCometStepResult {
  impactedNow: boolean;
  finishedNow: boolean;
}

export interface SolarOrbitState {
  xAU: number;
  zAU: number;
  vxAU: number;
  vzAU: number;
  rAU: number;
  escaped: boolean;
  engulfed: boolean;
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
  regime: CollisionRegime;
  energyToBindingRatio: number;
  massRatio: number;
  impactObliquity: number;
  rocheLimitKm: number;
  initialTempC: number;
  coolingScale: number;
  atmoRetentionFactor: number;
  waterSurvivalFactor: number;
  debrisMassScale: number;
  protoMoonMassRatio: number;
  protoMoonRadiusRatio: number;
  escapeFraction: number;
  accretedMassEarth: number;
  spinBoostFactor: number;
  timer: number;
  shake: number;
  postCollisionYears: number;
  protoMoonProgress: number;
  protoMoonAngleRad: number;
  ringRemaining: number;
  bioRecovery: number;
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
  waterInventory: number;
  atmosphere: number;
  solarAtmoRetention: number;
  radiationDamage: number;
  axialStability: number;
  lifeProb: number;
  factors: ClimateFactors;
  history: ClimateHistoryPoint[];
}

export interface CameraState {
  yaw: number;
  pitch: number;
  distance: number;
  targetDistance: number;
  lockToSun: boolean;
  isDragging: boolean;
  lastX: number;
  lastY: number;
  pinchDistance: number;
}

export type ExperimentId =
  | 'moon_impact'
  | 'dying_sun'
  | 'dying_alpha_centauri'
  | 'supernova'
  | 'intruder_star'
  | 'black_hole_sun'
  | 'dino_asteroid'
  | 'solar_storm'
  | 'giant_comet'
  | 'lose_moon'
  | 'venus_orbit'
  | 'rogue_earth'
  | 'ice_age'
  | 'super_moon'
  | 'super_earth';

export type ExperimentTrigger =
  | { readonly type: 'moon_collision' }
  | { readonly type: 'solar_escape' }
  | { readonly type: 'solar_death' }
  | { readonly type: 'alpha_centauri_death' }
  | { readonly type: 'intruder_star' }
  | { readonly type: 'black_hole_sun' }
  | { readonly type: 'dino_asteroid' }
  | { readonly type: 'solar_storm' }
  | { readonly type: 'giant_comet' }
  | { readonly type: 'sudden_mass_increase' }
  | { readonly type: 'supernova' };

export interface ExperimentConfig {
  readonly id: ExperimentId;
  readonly tag: string;
  readonly title: string;
  readonly description: string;
  readonly cameraMode: CameraMode;
  readonly timeScale: TimeScale;
  readonly speedMultiplier: number;
  readonly moonDistanceDL?: number;
  readonly moonMassMultiplier?: number;
  readonly moonRadiusMultiplier?: number;
  readonly earthMass?: number;
  readonly earthRadius?: number;
  readonly sunDistanceAU?: number;
  readonly climateScenario?: ClimateScenario;
  readonly trigger?: ExperimentTrigger;
}

export interface SolarPlanetBodyState {
  name: string;
  xAU: number;
  zAU: number;
  vxAU: number;
  vzAU: number;
  angle: number;
  initialAU: number;
  eccentricity: number;
  closeEncounters: number;
  encounterCooldownDays: number;
  ejected: boolean;
  engulfed: boolean;
  estimatedTempC: number;
  massMultiplier: number;
  ringIntegrity: number;
}

export interface PlanetEncounterEvent {
  planetName: string;
  type: 'encounter' | 'ejected' | 'engulfed';
}

export type OrbitLineGroup = 'earth' | 'moon' | 'planets' | 'guides';

export interface OrbitLinesVisibility {
  earth: boolean;
  moon: boolean;
  planets: boolean;
  guides: boolean;
  cleanFastTrails: boolean;
}

export interface SupernovaState {
  active: boolean;
  elapsedSec: number;
  shockwaveRadiusAU: number;
  flashIntensity: number;
  remnantIntensity: number;
  detonated: boolean;
  earthHit: boolean;
  transitionedToPulsar: boolean;
}

export interface SupernovaStepResult {
  detonatedNow: boolean;
  vaporizedPlanetsNow: string[];
  earthHitNow: boolean;
  becamePulsarNow: boolean;
}

export interface SimulationState {
  initialDistanceDL: number;
  moonMassMultiplier: number;
  moonRadiusMultiplier: number;
  earthMass: number;
  earthRadius: number;
  earthRotationMultiplier: number;
  atmosphereEnabled: boolean;
  magneticFieldEnabled: boolean;
  sunInitialDistanceAU: number;
  sun: SolarEvolutionState;
  alphaCentauri: AlphaCentauriEvolutionState;
  supernova: SupernovaState;
  intruder: IntruderStarState;
  asteroidImpact: AsteroidImpactState;
  solarStorm: SolarStormState;
  comet: CometState;
  iceComet: IceCometState;
  solar: SolarOrbitState;
  earthHelioAngle: number;
  rel: RelativeOrbitState;
  minDistanceKm: number;
  maxDistanceKm: number;
  rocheBreakupProgress: number;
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
  orbitLines: OrbitLinesVisibility;
  selectedPlanetName: string | null;
  activeExperimentId: ExperimentId | null;
  solarPlanets: SolarPlanetBodyState[];
}

export type PlanetSurfaceStyle =
  | 'cratered'
  | 'hazy'
  | 'rust'
  | 'banded'
  | 'golden_gas'
  | 'cyan_ice'
  | 'deep_ice';

export interface SolarPlanetConfig {
  readonly name: string;
  readonly au: number;
  readonly periodDays: number;
  readonly visualRadius: number;
  readonly colorHex: number;
  readonly initialAngle: number;
  readonly massEarthUnits: number;
  readonly isInnerNBody: boolean;
  readonly hasRings?: boolean;
  readonly albedo: number;
  readonly greenhouseK: number;
  readonly auScaleRatio: number;
  readonly perturbsInnerPlanets: boolean;
  readonly surfaceStyle: PlanetSurfaceStyle;
  readonly category: string;
  readonly radiusEarthUnits: number;
  readonly surfaceGravityG: number;
  readonly rotationPeriodHours: number;
  readonly rotationSpeedKmH: number;
  readonly funFact: string;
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

export interface MoonPhaseInfo {
  illum: number;
  illumPct: number;
  isWaxing: boolean;
  name: string;
  isSolarEclipse: boolean;
}

export interface PlanetaryWindInfo {
  surfaceSpeedKmH: number;
  equivalentSpeedKmH: number;
  regime: string;
  bandingFactor: number;
  dustTint: number;
}

export interface PlanetInspectorTelemetry {
  rAU: number;
  realAU: number;
  speedKmS: number;
  realPeriodDays: number;
  effectiveMassEarth: number;
  effectiveGravityG: number;
}

export interface TelemetrySnapshot {
  yearsElapsed: number;
  primaryMass: number;
  moonMass: number;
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
  moonSurfaceGravityRel: number;
  moonDensityGcm3: number;
  jupiterMassPct: number;
  sunMassPct: number;
  planetaryPullFactor: number;
  solarFlux: number;
  angularSizeMultiplier: number;
  angularSizeDegrees: number;
  fullBrightnessMultiplier: number;
  liveBrightnessMultiplier: number;
  phase: MoonPhaseInfo;
  satelliteLabel: string;
  hasActiveSatellite: boolean;
  earthOrbitalSpeedKmS: number;
  earthSolarPeriodDays: number;
  earthRotationPeriodHours: number;
  earthRotationSpeedKmH: number;
  earthEscapeVelocityKmS: number;
  rocheLimitKm: number;
  rocheDisruptionIntensity: number;
  wind: PlanetaryWindInfo;
}

export interface SolarStepResult {
  escapedNow: boolean;
  engulfedNow: boolean;
}

export interface BinaryStepResult {
  collided: boolean;
  rocheDisintegrated: boolean;
  impactVelocityKmPerDay: number;
  rupturedNow: boolean;
}

export interface ClimateVisualFactors {
  iceCover: number;
  heatFactor: number;
  dustFactor: number;
  magmaFactor: number;
}

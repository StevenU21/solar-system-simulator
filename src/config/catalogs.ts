import {
  BodyPresetConfig,
  CameraPresetConfig,
  ClimateScenarioConfig,
  SolarPlanetConfig,
  TimeScaleConfig
} from '../types/simulation';
import {
  BodyPresetId,
  CameraMode,
  ClimateScenario,
  TimeScale
} from './enums';

export const SOLAR_PLANETS: readonly SolarPlanetConfig[] = Object.freeze([
  Object.freeze({ name: 'Mercurio', au: 0.39, periodDays: 87.97, visualRadius: 0.72, colorHex: 0xa8a29e, initialAngle: 0.9 }),
  Object.freeze({ name: 'Venus', au: 0.72, periodDays: 224.7, visualRadius: 1.25, colorHex: 0xfcd34d, initialAngle: 2.4 }),
  Object.freeze({ name: 'Marte', au: 1.52, periodDays: 686.98, visualRadius: 0.92, colorHex: 0xf97316, initialAngle: -0.7 }),
  Object.freeze({ name: 'Júpiter', au: 2.85, periodDays: 4332.59, visualRadius: 3.85, colorHex: 0xd97706, initialAngle: 1.1 }),
  Object.freeze({ name: 'Saturno', au: 4.15, periodDays: 10759.22, visualRadius: 3.15, colorHex: 0xeab308, initialAngle: -2.1, hasRings: true })
]);

export const CLIMATE_SCENARIOS: Readonly<Record<ClimateScenario, ClimateScenarioConfig>> = Object.freeze({
  [ClimateScenario.Normal]: Object.freeze({
    label: 'Equilibrio',
    thermalForcingK: 0,
    atmosphereMultiplier: 1.0,
    decayYears: null,
    dustAlbedoBoost: 0,
    visualDustIntensity: 0
  }),
  [ClimateScenario.IceAge]: Object.freeze({
    label: 'Era de Hielo',
    thermalForcingK: -19.5,
    atmosphereMultiplier: 1.0,
    decayYears: null,
    dustAlbedoBoost: 0,
    visualDustIntensity: 0
  }),
  [ClimateScenario.HotEarth]: Object.freeze({
    label: 'Tierra Caliente',
    thermalForcingK: 42.0,
    atmosphereMultiplier: 1.35,
    decayYears: null,
    dustAlbedoBoost: 0,
    visualDustIntensity: 0
  }),
  [ClimateScenario.Winter]: Object.freeze({
    label: 'Invierno Global',
    thermalForcingK: -24.0,
    atmosphereMultiplier: 1.0,
    decayYears: 18.0,
    dustAlbedoBoost: 0.30,
    visualDustIntensity: 1.0
  })
});

export const BODY_PRESETS: Readonly<Record<BodyPresetId, BodyPresetConfig>> = Object.freeze({
  [BodyPresetId.Mars]: Object.freeze({ mass: 0.11, radius: 0.53 }),
  [BodyPresetId.Earth]: Object.freeze({ mass: 1.0, radius: 1.0 }),
  [BodyPresetId.Super]: Object.freeze({ mass: 4.5, radius: 1.55 })
});

export const CAMERA_PRESETS: Readonly<Record<CameraMode, CameraPresetConfig>> = Object.freeze({
  [CameraMode.Earth]: Object.freeze({
    computeTargetDistance: (initialDistanceDL: number, dlUnits: number) =>
      Math.max(20, initialDistanceDL * dlUnits * 2.5)
  }),
  [CameraMode.Inner]: Object.freeze({
    computeTargetDistance: () => 235
  }),
  [CameraMode.Solar]: Object.freeze({
    computeTargetDistance: () => 540
  })
});

export const TIME_SCALES: Readonly<Record<TimeScale, TimeScaleConfig>> = Object.freeze({
  [TimeScale.Days]: Object.freeze({ baseDaysPerSecond: 5.0, isFastForward: false }),
  [TimeScale.Months]: Object.freeze({ baseDaysPerSecond: 30.0, isFastForward: false }),
  [TimeScale.Years]: Object.freeze({ baseDaysPerSecond: 365.25, isFastForward: true }),
  [TimeScale.Decades]: Object.freeze({ baseDaysPerSecond: 1826.25, isFastForward: true })
});

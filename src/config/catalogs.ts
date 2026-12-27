import {
  BodyPresetConfig,
  CameraPresetConfig,
  ClimateScenarioConfig,
  ExperimentConfig,
  SolarPlanetConfig,
  TimeScaleConfig
} from '../types/simulation';
import {
  BodyPresetId,
  CameraMode,
  ClimateScenario,
  TimeScale
} from './enums';

export const SUN_BODY_NAME = 'Sol';
export const PROXIMA_BODY_NAME = 'Próxima Centauri';
export const ALPHA_CEN_A_BODY_NAME = 'Alfa Centauri A';
export const ALPHA_CEN_B_BODY_NAME = 'Alfa Centauri B';

export function isDistantStarName(name: string | null): boolean {
  return (
    name === PROXIMA_BODY_NAME ||
    name === ALPHA_CEN_A_BODY_NAME ||
    name === ALPHA_CEN_B_BODY_NAME
  );
}

export const SOLAR_PLANETS: readonly SolarPlanetConfig[] = Object.freeze([
  Object.freeze({
    name: 'Mercurio',
    au: 0.39,
    periodDays: 87.97,
    visualRadius: 0.72,
    colorHex: 0xa8a29e,
    initialAngle: 0.9,
    massEarthUnits: 0.055,
    isInnerNBody: true,
    albedo: 0.12,
    greenhouseK: 0,
    auScaleRatio: 1.0,
    perturbsInnerPlanets: false,
    surfaceStyle: 'cratered',
    category: 'Planeta rocoso',
    radiusEarthUnits: 0.38,
    surfaceGravityG: 0.38,
    rotationPeriodHours: 1407.6,
    rotationSpeedKmH: 10.9,
    funFact: 'Su núcleo metálico ocupa cerca del 85% de su radio y casi no retiene atmósfera.'
  }),
  Object.freeze({
    name: 'Venus',
    au: 0.72,
    periodDays: 224.7,
    visualRadius: 1.25,
    colorHex: 0xfcd34d,
    initialAngle: 2.4,
    massEarthUnits: 0.815,
    isInnerNBody: true,
    albedo: 0.75,
    greenhouseK: 480,
    auScaleRatio: 1.0,
    perturbsInnerPlanets: false,
    surfaceStyle: 'hazy',
    category: 'Planeta rocoso',
    radiusEarthUnits: 0.95,
    surfaceGravityG: 0.9,
    rotationPeriodHours: -5832.5,
    rotationSpeedKmH: 6.5,
    funFact: 'Un efecto invernadero extremo mantiene su superficie más caliente que Mercurio.'
  }),
  Object.freeze({
    name: 'Marte',
    au: 1.52,
    periodDays: 686.98,
    visualRadius: 0.92,
    colorHex: 0xf97316,
    initialAngle: -0.7,
    massEarthUnits: 0.107,
    isInnerNBody: true,
    albedo: 0.25,
    greenhouseK: 6,
    auScaleRatio: 1.0,
    perturbsInnerPlanets: false,
    surfaceStyle: 'rust',
    category: 'Planeta rocoso',
    radiusEarthUnits: 0.53,
    surfaceGravityG: 0.38,
    rotationPeriodHours: 24.62,
    rotationSpeedKmH: 868,
    funFact: 'Alberga el Monte Olimpo, el volcán más alto del Sistema Solar con unos 22 km.'
  }),
  Object.freeze({
    name: 'Júpiter',
    au: 2.85,
    periodDays: 4332.59,
    visualRadius: 3.85,
    colorHex: 0xd97706,
    initialAngle: 1.1,
    massEarthUnits: 317.8,
    isInnerNBody: false,
    albedo: 0.5,
    greenhouseK: 15,
    auScaleRatio: 5.2 / 2.85,
    perturbsInnerPlanets: true,
    surfaceStyle: 'banded',
    category: 'Gigante gaseoso',
    radiusEarthUnits: 11.2,
    surfaceGravityG: 2.53,
    rotationPeriodHours: 9.93,
    rotationSpeedKmH: 45583,
    funFact: 'Tiene más del doble de masa que todos los demás planetas juntos y moldea órbitas interiores.'
  }),
  Object.freeze({
    name: 'Saturno',
    au: 4.15,
    periodDays: 10759.22,
    visualRadius: 3.15,
    colorHex: 0xeab308,
    initialAngle: -2.1,
    massEarthUnits: 95.16,
    isInnerNBody: false,
    hasRings: true,
    albedo: 0.47,
    greenhouseK: 10,
    auScaleRatio: 9.5 / 4.15,
    perturbsInnerPlanets: false,
    surfaceStyle: 'golden_gas',
    category: 'Gigante gaseoso',
    radiusEarthUnits: 9.45,
    surfaceGravityG: 1.07,
    rotationPeriodHours: 10.7,
    rotationSpeedKmH: 36840,
    funFact: 'Sus anillos están hechos sobre todo de hielo de agua; se subliman si el Sol se expande.'
  }),
  Object.freeze({
    name: 'Urano',
    au: 5.45,
    periodDays: 30687.15,
    visualRadius: 2.15,
    colorHex: 0x67e8f9,
    initialAngle: 0.45,
    massEarthUnits: 14.54,
    isInnerNBody: false,
    albedo: 0.3,
    greenhouseK: 12,
    auScaleRatio: 19.2 / 5.45,
    perturbsInnerPlanets: false,
    surfaceStyle: 'cyan_ice',
    category: 'Gigante helado',
    radiusEarthUnits: 4.01,
    surfaceGravityG: 0.89,
    rotationPeriodHours: -17.24,
    rotationSpeedKmH: 9320,
    funFact: 'Su eje de rotación está inclinado 98°, por lo que rueda prácticamente de lado en su órbita.'
  }),
  Object.freeze({
    name: 'Neptuno',
    au: 6.65,
    periodDays: 60190.03,
    visualRadius: 2.08,
    colorHex: 0x3b82f6,
    initialAngle: 2.15,
    massEarthUnits: 17.15,
    isInnerNBody: false,
    albedo: 0.29,
    greenhouseK: 15,
    auScaleRatio: 30.1 / 6.65,
    perturbsInnerPlanets: false,
    surfaceStyle: 'deep_ice',
    category: 'Gigante helado',
    radiusEarthUnits: 3.88,
    surfaceGravityG: 1.14,
    rotationPeriodHours: 16.11,
    rotationSpeedKmH: 9719,
    funFact: 'Registra vientos supersónicos de más de 2,000 km/h pese a recibir mínima luz solar.'
  })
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
    thermalForcingK: -34.0,
    atmosphereMultiplier: 1.0,
    decayYears: 5.0,
    dustAlbedoBoost: 0.28,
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
    computeTargetDistance: () => 790
  })
});

export const TIME_SCALES: Readonly<Record<TimeScale, TimeScaleConfig>> = Object.freeze({
  [TimeScale.Days]: Object.freeze({ baseDaysPerSecond: 5.0, isFastForward: false }),
  [TimeScale.Months]: Object.freeze({ baseDaysPerSecond: 30.0, isFastForward: false }),
  [TimeScale.Years]: Object.freeze({ baseDaysPerSecond: 365.25, isFastForward: true }),
  [TimeScale.Decades]: Object.freeze({ baseDaysPerSecond: 1826.25, isFastForward: true })
});

export const EXPERIMENTS: readonly ExperimentConfig[] = Object.freeze([
  Object.freeze({
    id: 'moon_impact',
    tag: 'Impacto',
    title: '¿Y si la Luna cae a la Tierra?',
    description: 'Lanza la Luna contra la Tierra y observa nacer un planeta de magma con anillo.',
    cameraMode: CameraMode.Earth,
    timeScale: TimeScale.Days,
    speedMultiplier: 1.0,
    trigger: Object.freeze({ type: 'moon_collision' })
  }),
  Object.freeze({
    id: 'dying_sun',
    tag: 'Estrella',
    title: '¿Y si el Sol muere?',
    description: 'Observa 500 años de Gigante Roja, Nebulosa Planetaria y Enana Blanca en todo el sistema.',
    cameraMode: CameraMode.Inner,
    timeScale: TimeScale.Decades,
    speedMultiplier: 2.0,
    trigger: Object.freeze({ type: 'solar_death' })
  }),
  Object.freeze({
    id: 'dying_alpha_centauri',
    tag: 'Estrella Vecina',
    title: '¿Y si muere Alfa Centauri A?',
    description: 'Observa 500 años de Gigante Roja y Nebulosa Planetaria a 4.37 al: expande su binario con B y brilla en el Cielo terrestre.',
    cameraMode: CameraMode.Solar,
    timeScale: TimeScale.Decades,
    speedMultiplier: 2.0,
    trigger: Object.freeze({ type: 'alpha_centauri_death' })
  }),
  Object.freeze({
    id: 'supernova',
    tag: 'Cataclismo',
    title: '¿Y si el Sol explotara en Supernova?',
    description: 'Hipótesis física (>75% pérdida súbita de masa): onda expansiva, escape planetario y Púlsar central.',
    cameraMode: CameraMode.Inner,
    timeScale: TimeScale.Months,
    speedMultiplier: 1.5,
    trigger: Object.freeze({ type: 'supernova' })
  }),
  Object.freeze({
    id: 'intruder_star',
    tag: 'Caos N-Cuerpos',
    title: '¿Y si pasa una estrella intrusa?',
    description: 'Una enana naranja de 0.50 M☉ deforma el sistema en elipses cruzadas y deja a la Tierra en estaciones extremas.',
    cameraMode: CameraMode.Solar,
    timeScale: TimeScale.Months,
    speedMultiplier: 1.5,
    trigger: Object.freeze({ type: 'intruder_star' })
  }),
  Object.freeze({
    id: 'black_hole_sun',
    tag: 'Gravedad',
    title: '¿Y si el Sol fuera un Agujero Negro?',
    description: 'Colapsa el Sol a 1 M☉: ninguna órbita cambia, pero la luz se apaga y todo se congela.',
    cameraMode: CameraMode.Inner,
    timeScale: TimeScale.Years,
    speedMultiplier: 1.5,
    trigger: Object.freeze({ type: 'black_hole_sun' })
  }),
  Object.freeze({
    id: 'dino_asteroid',
    tag: 'Extinción',
    title: '¿Y si cae el asteroide de los dinosaurios?',
    description: 'Un asteroide de 10 km (Chicxulub) golpea la Tierra: invierno de hollín, extinción parcial y recuperación en décadas.',
    cameraMode: CameraMode.Earth,
    timeScale: TimeScale.Days,
    speedMultiplier: 1.0,
    trigger: Object.freeze({ type: 'dino_asteroid' })
  }),
  Object.freeze({
    id: 'solar_storm',
    tag: 'Magnetosfera',
    title: '¿Y si llega una Tormenta Solar?',
    description: 'Una eyección solar viaja hasta la Tierra: observa el escudo magnético desviarla y encender auroras boreales.',
    cameraMode: CameraMode.Earth,
    timeScale: TimeScale.Days,
    speedMultiplier: 0.6,
    trigger: Object.freeze({ type: 'solar_storm' })
  }),
  Object.freeze({
    id: 'giant_comet',
    tag: 'Cometa',
    title: '¿Y si un Cometa Gigante cruza el Sistema Solar?',
    description: 'Órbita hiper-excéntrica (e = 0.88): doble cola siempre contraria al Sol y lluvia de meteoros en Cielo.',
    cameraMode: CameraMode.Inner,
    timeScale: TimeScale.Months,
    speedMultiplier: 0.8,
    trigger: Object.freeze({ type: 'giant_comet' })
  }),
  Object.freeze({
    id: 'lose_moon',
    tag: 'Órbita',
    title: '¿Y si perdemos la Luna?',
    description: 'Aleja la Luna al límite de Hill hasta que el Sol la arranque de su órbita.',
    cameraMode: CameraMode.Earth,
    timeScale: TimeScale.Months,
    speedMultiplier: 1.4,
    moonDistanceDL: 3.25
  }),
  Object.freeze({
    id: 'venus_orbit',
    tag: 'Calor',
    title: '¿Y si orbitáramos como Venus?',
    description: 'Acerca la Tierra a 0.72 UA: hierven los océanos y puede perturbar a Venus.',
    cameraMode: CameraMode.Earth,
    timeScale: TimeScale.Years,
    speedMultiplier: 1.2,
    sunDistanceAU: 0.72
  }),
  Object.freeze({
    id: 'rogue_earth',
    tag: 'Escape',
    title: '¿Y si salimos del Sistema Solar?',
    description: 'Expulsa la Tierra al espacio interestelar y mira cómo se congela sin Sol.',
    cameraMode: CameraMode.Inner,
    timeScale: TimeScale.Years,
    speedMultiplier: 1.0,
    trigger: Object.freeze({ type: 'solar_escape' })
  }),
  Object.freeze({
    id: 'ice_age',
    tag: 'Clima',
    title: '¿Y si vuelve la Era de Hielo?',
    description: 'Activa el enfriamiento global y observa cómo el hielo avanza hacia el ecuador.',
    cameraMode: CameraMode.Earth,
    timeScale: TimeScale.Years,
    speedMultiplier: 1.4,
    climateScenario: ClimateScenario.IceAge
  }),
  Object.freeze({
    id: 'super_moon',
    tag: 'Sistema Binario',
    title: '¿Y si la Luna fuera tan grande como Marte?',
    description: 'Sube la Luna a 9× su masa (0.11 M⊕): el baricentro sale de la Tierra, mareas de 9× y noches 4× más brillantes.',
    cameraMode: CameraMode.Earth,
    timeScale: TimeScale.Days,
    speedMultiplier: 1.0,
    moonMassMultiplier: 9.0,
    moonRadiusMultiplier: 1.95
  }),
  Object.freeze({
    id: 'super_earth',
    tag: 'Gravedad',
    title: '¿Y si la Tierra fuera una Supertierra?',
    description: 'Sube la masa a 4.5 M⊕ de golpe: atmósfera densa (~3.2 atm), día de 15 h y una Luna elíptica que tarda siglos en estabilizarse.',
    cameraMode: CameraMode.Earth,
    timeScale: TimeScale.Days,
    speedMultiplier: 1.0,
    earthMass: 4.5,
    earthRadius: 1.55,
    trigger: Object.freeze({ type: 'sudden_mass_increase' })
  })
]);

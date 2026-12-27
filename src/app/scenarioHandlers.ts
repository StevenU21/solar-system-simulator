import {
  CameraMode,
  OrbitStatus,
  SolarPhase,
  TelemetryTab,
  TimeScale,
  ToastVariant
} from '../config/enums';
import { launchChicxulubAsteroid } from '../physics/asteroidImpact';
import {
  applyBaselineMoonVelocity,
  setCollisionCourseVelocity
} from '../physics/binaryOrbit';
import { initializePostCollisionClimate } from '../physics/climateEngine';
import { calculateCollisionMetrics } from '../physics/collisionPhysics';
import { launchGiantComet } from '../physics/comet';
import { launchIntruderStar } from '../physics/intruderStar';
import {
  activateBlackHoleSun,
  SOLAR_DEATH_EPOCH_YEARS
} from '../physics/solarEvolution';
import { applySolarEscapeImpulse } from '../physics/solarOrbit';
import { stepSolarPlanetsPhysics } from '../physics/solarPlanetsPhysics';
import { launchSolarStorm } from '../physics/solarStorm';
import { activateSupernova } from '../physics/supernova';
import {
  AsteroidImpactVisuals,
  clearAsteroidImpactVisuals
} from '../rendering/asteroidImpactVisuals';
import {
  CollisionEffectsState,
  spawnCollisionDebris
} from '../rendering/collisionEffects';
import {
  clearCometVisuals,
  CometVisuals
} from '../rendering/cometVisuals';
import { IceCometVisuals } from '../rendering/iceCometVisuals';
import { PostProcessingContext } from '../rendering/postProcessing';
import {
  clearIntruderTrail,
  SceneContext
} from '../rendering/sceneSetup';
import { syncEarthClimateVisuals, syncSolarVisuals } from '../rendering/sceneSync';
import {
  clearSolarStormVisuals,
  SolarStormVisuals
} from '../rendering/solarStormVisuals';
import {
  clearSupernovaVisuals,
  SupernovaVisuals
} from '../rendering/supernovaVisuals';
import { ExperimentConfig, SimulationState } from '../types/simulation';
import {
  selectTelemetryTabUI,
  syncBlackHoleButton,
  syncCometButton,
  syncDinoAsteroidButton,
  syncIntruderButton,
  syncPlayPauseButton,
  syncSolarDeathButton,
  syncSolarDistanceBounds,
  syncSolarStormButton,
  syncSunLockButton,
  syncSupernovaButton,
  syncTimeControls
} from '../ui/controlsBinder';
import { PerfMonitor } from '../ui/perfMonitor';
import { showToast } from '../ui/toast';

export interface CoordinatorDeps {
  state: SimulationState;
  sceneCtx: SceneContext;
  asteroidVisuals: AsteroidImpactVisuals;
  solarStormVisuals: SolarStormVisuals;
  supernovaVisuals: SupernovaVisuals;
  cometVisuals: CometVisuals;
  iceCometVisuals: IceCometVisuals;
  collisionEffects: CollisionEffectsState;
  perfMonitor: PerfMonitor;
  postProcessing: PostProcessingContext;
  getShowPerf: () => boolean;
  setShowPerf: (visible: boolean) => void;
}

export interface CoordinatorCore {
  deps: CoordinatorDeps;
  refreshTelemetry: () => void;
  clearExperimentHighlight: () => void;
  selectCameraMode: (mode: CameraMode) => void;
  rebuildBinaryOrbit: () => void;
  rebuildSolarOrbit: (au: number) => void;
  syncCraterSurfaceCoords: () => void;
}

export interface ScenarioHandlers {
  announceSolarPhase: (phase: SolarPhase) => void;
  announcePlanetEvents: (events: ReturnType<typeof stepSolarPlanetsPhysics>) => void;
  handleEarthEngulfed: () => void;
  handleCollision: (impactVelocityKmPerDay: number) => void;
  applySolarStormView: () => void;
  startSolarDeath: () => void;
  triggerSupernova: () => void;
  launchIntruderStar: () => void;
  collapseBlackHole: () => void;
  launchDinoAsteroid: () => void;
  launchSolarStorm: () => void;
  launchGiantComet: () => void;
  applyExperimentTriggers: (config: ExperimentConfig) => void;
  applyExperimentPostCamera: (config: ExperimentConfig) => void;
}

interface ExperimentTriggerRule {
  isActive: (config: ExperimentConfig) => boolean;
  apply: (core: CoordinatorCore) => void;
  postCamera?: (scenarios: ScenarioHandlers) => void;
}

const EXPERIMENT_TRIGGER_RULES: readonly ExperimentTriggerRule[] = Object.freeze([
  {
    isActive: (config) => Boolean(config.launchCollision),
    apply: (core) => {
      setCollisionCourseVelocity(core.deps.state);
    }
  },
  {
    isActive: (config) => Boolean(config.ejectSolar),
    apply: (core) => {
      applySolarEscapeImpulse(core.deps.state);
    }
  },
  {
    isActive: (config) => Boolean(config.startSolarDeath),
    apply: (core) => {
      core.deps.state.sun.active = true;
      core.deps.state.sun.epochYearOffset = SOLAR_DEATH_EPOCH_YEARS;
    }
  },
  {
    isActive: (config) => Boolean(config.launchIntruderStar),
    apply: (core) => {
      launchIntruderStar(core.deps.state);
    }
  },
  {
    isActive: (config) => Boolean(config.collapseToBlackHole),
    apply: (core) => {
      activateBlackHoleSun(core.deps.state);
    }
  },
  {
    isActive: (config) => Boolean(config.launchDinoAsteroid),
    apply: (core) => {
      launchChicxulubAsteroid(core.deps.state);
    }
  },
  {
    isActive: (config) => Boolean(config.launchSolarStorm),
    apply: (core) => {
      launchSolarStorm(core.deps.state);
    },
    postCamera: (scenarios) => {
      scenarios.applySolarStormView();
    }
  },
  {
    isActive: (config) => Boolean(config.launchGiantComet),
    apply: (core) => {
      launchGiantComet(core.deps.state);
    }
  },
  {
    isActive: (config) => Boolean(config.suddenMassIncrease),
    apply: (core) => {
      applyBaselineMoonVelocity(core.deps.state);
    }
  },
  {
    isActive: (config) => Boolean(config.triggerSupernova),
    apply: (core) => {
      activateSupernova(core.deps.state);
    }
  }
]);

export function createScenarioHandlers(core: CoordinatorCore): ScenarioHandlers {
  const {
    state,
    sceneCtx,
    asteroidVisuals,
    solarStormVisuals,
    supernovaVisuals,
    cometVisuals,
    collisionEffects
  } = core.deps;

  const announceSolarPhase = (phase: SolarPhase): void => {
    if (phase === SolarPhase.Subgiant) {
      showToast('El Sol entra en fase Subgigante: su brillo empieza a aumentar.', ToastVariant.Warn);
    } else if (phase === SolarPhase.RedGiant) {
      showToast('Gigante Roja: el Sol se expande, pierde masa y altera las órbitas.', ToastVariant.Danger);
    } else if (phase === SolarPhase.PlanetaryNebula) {
      showToast('Nebulosa Planetaria: el Sol expulsa sus capas exteriores.', ToastVariant.Info);
    } else if (phase === SolarPhase.WhiteDwarf) {
      syncSolarDistanceBounds(true);
      showToast('Enana Blanca: ahora puedes acercar la Tierra hasta 0.05 UA para probar su zona habitable.', ToastVariant.Info);
    }
  };

  const announcePlanetEvents = (
    events: ReturnType<typeof stepSolarPlanetsPhysics>
  ): void => {
    for (const event of events) {
      if (event.type === 'engulfed') {
        if (state.selectedPlanetName === event.planetName) {
          state.selectedPlanetName = null;
          core.selectCameraMode(CameraMode.Inner);
        }
        showToast(
          `El Sol en fase de Gigante Roja engulló a ${event.planetName}.`,
          ToastVariant.Danger
        );
      } else if (event.type === 'ejected') {
        if (
          state.sun.phase === SolarPhase.Supernova ||
          state.sun.phase === SolarPhase.NeutronStar
        ) {
          continue;
        }
        showToast(
          `La gravedad alteró tanto la órbita que ${event.planetName} salió expulsado del Sistema Solar.`,
          ToastVariant.Danger
        );
      } else {
        showToast(
          `Encuentro cercano: la Tierra perturbó la órbita de ${event.planetName}.`,
          ToastVariant.Warn
        );
      }
    }
  };

  const handleEarthEngulfed = (): void => {
    if (state.cameraMode === CameraMode.Earth) {
      core.selectCameraMode(CameraMode.Inner);
    }
    core.refreshTelemetry();
    showToast(
      'La Gigante Roja engulló a la Tierra y a la Luna.',
      ToastVariant.Danger
    );
  };

  const handleCollision = (impactVelocityKmPerDay: number): void => {
    if (state.status === OrbitStatus.Collided) {
      return;
    }
    state.status = OrbitStatus.Collided;
    state.collision = calculateCollisionMetrics(state, impactVelocityKmPerDay);
    initializePostCollisionClimate(state);
    spawnCollisionDebris(sceneCtx, collisionEffects, state.earthRadius);
    syncEarthClimateVisuals(sceneCtx, state, true);
    core.refreshTelemetry();
    showToast(
      'Impacto lunar: nace una Tierra de magma rodeada por un anillo de escombros.',
      ToastVariant.Danger
    );
  };

  const applySolarStormView = (): void => {
    state.paused = false;
    state.timeScale = TimeScale.Days;
    state.speedMultiplier = 0.6;
    core.selectCameraMode(CameraMode.Earth);
    state.cam.lockToSun = true;
    state.cam.yaw = 0.34;
    state.cam.pitch = 0.16;
    state.cam.targetDistance = 20;
    syncSunLockButton(true);
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncSolarStormButton(true);
    selectTelemetryTabUI(TelemetryTab.Sky);
  };

  const startSolarDeath = (): void => {
    core.clearExperimentHighlight();
    if (state.sun.active) {
      showToast('La evolución solar ya está en marcha.', ToastVariant.Info);
      return;
    }
    state.sun.active = true;
    state.sun.epochYearOffset = SOLAR_DEATH_EPOCH_YEARS;
    state.paused = false;
    if (state.timeScale === TimeScale.Days || state.timeScale === TimeScale.Months) {
      state.timeScale = TimeScale.Decades;
    }
    if (state.speedMultiplier < 1.5) {
      state.speedMultiplier = 1.5;
    }
    if (state.cameraMode === CameraMode.Earth) {
      core.selectCameraMode(CameraMode.Inner);
    }
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncSolarDeathButton(true);
    syncSupernovaButton(false);
    syncBlackHoleButton(false);
    core.refreshTelemetry();
    showToast(
      'Salto a +5,400 millones de años: el Sol agota su hidrógeno e inicia su fase final (500 a comprimidos).',
      ToastVariant.Warn
    );
  };

  const launchIntruderStarAction = (): void => {
    core.clearExperimentHighlight();
    clearIntruderTrail(sceneCtx);
    launchIntruderStar(state);
    state.paused = false;
    if (state.timeScale === TimeScale.Days) {
      state.timeScale = TimeScale.Months;
    }
    if (state.speedMultiplier < 1.2) {
      state.speedMultiplier = 1.5;
    }
    if (state.cameraMode === CameraMode.Earth) {
      core.selectCameraMode(CameraMode.Solar);
    }
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncIntruderButton(true);
    core.refreshTelemetry();
    showToast(
      'Estrella intrusa (0.50 M☉) entrando: deformará las órbitas en elipses y aparecerá como segundo sol en Cielo.',
      ToastVariant.Warn
    );
  };

  const collapseBlackHole = (): void => {
    core.clearExperimentHighlight();
    if (state.sun.phase === SolarPhase.BlackHole) {
      showToast('El Sol ya es un Agujero Negro de 1.00 M☉.', ToastVariant.Info);
      return;
    }
    activateBlackHoleSun(state);
    state.paused = false;
    if (state.timeScale === TimeScale.Days || state.timeScale === TimeScale.Months) {
      state.timeScale = TimeScale.Years;
    }
    if (state.speedMultiplier < 1.5) {
      state.speedMultiplier = 1.5;
    }
    if (state.cameraMode === CameraMode.Earth) {
      core.selectCameraMode(CameraMode.Inner);
    }
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncSolarDeathButton(false);
    syncSupernovaButton(false);
    syncBlackHoleButton(true);
    syncSolarDistanceBounds(false);
    syncSolarVisuals(sceneCtx, state);
    syncEarthClimateVisuals(sceneCtx, state);
    core.refreshTelemetry();
    showToast(
      'Sol colapsado en Agujero Negro de 1.00 M☉: todas las órbitas siguen iguales, pero la luz se apaga.',
      ToastVariant.Info
    );
  };

  const launchDinoAsteroid = (): void => {
    if (state.solar.engulfed) {
      showToast('La Tierra fue engullida por el Sol; pulsa Restaurar primero.', ToastVariant.Warn);
      return;
    }
    if (state.status === OrbitStatus.Collided) {
      showToast('La Tierra ya está en fase post-colisión lunar; pulsa Restaurar primero.', ToastVariant.Warn);
      return;
    }
    core.clearExperimentHighlight();
    clearAsteroidImpactVisuals(asteroidVisuals);
    launchChicxulubAsteroid(state);
    state.paused = false;
    state.timeScale = TimeScale.Days;
    state.speedMultiplier = 1.0;
    core.selectCameraMode(CameraMode.Earth);
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncDinoAsteroidButton(true);
    core.refreshTelemetry();
    showToast(
      'Asteroide de 10 km (Chicxulub) detectado en rumbo directo a la Tierra.',
      ToastVariant.Danger
    );
  };

  const launchSolarStormAction = (): void => {
    if (
      state.sun.phase === SolarPhase.BlackHole ||
      state.sun.phase === SolarPhase.NeutronStar
    ) {
      showToast('Sin estrella activa de secuencia principal no hay tormentas solares.', ToastVariant.Warn);
      return;
    }
    if (state.solar.engulfed) {
      showToast('La Tierra fue engullida por el Sol.', ToastVariant.Warn);
      return;
    }
    core.clearExperimentHighlight();
    clearSolarStormVisuals(solarStormVisuals);
    launchSolarStorm(state);
    applySolarStormView();
    core.refreshTelemetry();
    if (!state.magneticFieldEnabled) {
      showToast(
        'CME lanzada hacia una Tierra SIN campo magnético: impacto directo de radiación en camino.',
        ToastVariant.Danger
      );
    } else {
      showToast(
        'Eyección de masa coronal (CME) lanzada desde el Sol hacia la Tierra.',
        ToastVariant.Info
      );
    }
  };

  const launchGiantCometAction = (): void => {
    core.clearExperimentHighlight();
    clearCometVisuals(cometVisuals);
    launchGiantComet(state);
    state.paused = false;
    state.timeScale = TimeScale.Months;
    state.speedMultiplier = 0.8;
    if (state.cameraMode === CameraMode.Earth) {
      core.selectCameraMode(CameraMode.Inner);
    }
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncCometButton(true);
    core.refreshTelemetry();
    showToast(
      'Cometa Gigante (e = 0.88) en rumbo al perihelio: su cola azul iónica siempre apunta contra el Sol.',
      ToastVariant.Info
    );
  };

  const triggerSupernovaAction = (): void => {
    if (state.supernova.active) {
      showToast('La supernova ya está en curso.', ToastVariant.Info);
      return;
    }
    core.clearExperimentHighlight();
    clearSupernovaVisuals(supernovaVisuals);
    clearSolarStormVisuals(solarStormVisuals);
    activateSupernova(state);
    state.paused = false;
    state.timeScale = TimeScale.Months;
    state.speedMultiplier = 1.5;
    core.selectCameraMode(CameraMode.Inner);
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncSolarDeathButton(false);
    syncBlackHoleButton(false);
    syncSolarStormButton(false);
    syncSupernovaButton(true);
    syncSolarDistanceBounds(false);
    syncSolarVisuals(sceneCtx, state);
    core.refreshTelemetry();
    showToast(
      'Supernova hipotética iniciada (un Sol real de 1 M☉ no explota): observa el colapso y la onda expansiva.',
      ToastVariant.Warn
    );
  };

  const scenarios: ScenarioHandlers = {
    announceSolarPhase,
    announcePlanetEvents,
    handleEarthEngulfed,
    handleCollision,
    applySolarStormView,
    startSolarDeath,
    triggerSupernova: triggerSupernovaAction,
    launchIntruderStar: launchIntruderStarAction,
    collapseBlackHole,
    launchDinoAsteroid,
    launchSolarStorm: launchSolarStormAction,
    launchGiantComet: launchGiantCometAction,
    applyExperimentTriggers: (config) => {
      for (const rule of EXPERIMENT_TRIGGER_RULES) {
        if (rule.isActive(config)) {
          rule.apply(core);
        }
      }
    },
    applyExperimentPostCamera: (config) => {
      for (const rule of EXPERIMENT_TRIGGER_RULES) {
        if (rule.isActive(config) && rule.postCamera) {
          rule.postCamera(scenarios);
        }
      }
    }
  };

  return scenarios;
}

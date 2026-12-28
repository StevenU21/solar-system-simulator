import { type SpaceAudioEngine } from '../audio/spaceAudioEngine';
import { ALPHA_CEN_A_BODY_NAME } from '../config/catalogs';
import {
  CameraMode,
  CollisionRegime,
  OrbitStatus,
  SolarEventMode,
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
import {
  applyPostCollisionBodyChanges,
  calculateCollisionMetrics,
  calculateRocheDisintegrationMetrics
} from '../physics/collisionPhysics';
import { launchGiantComet } from '../physics/comet';
import { launchIntruderStar } from '../physics/intruderStar';
import {
  activateAlphaCentauriDeath,
  setSolarEventMode
} from '../physics/solarEvolution';
import { applySolarEscapeImpulse } from '../physics/solarOrbit';
import { stepSolarPlanetsPhysics } from '../physics/solarPlanetsPhysics';
import { launchSolarStorm } from '../physics/solarStorm';
import { AsteroidImpactVisuals } from '../rendering/asteroidImpactVisuals';
import {
  CollisionEffectsState,
  spawnCollisionDebris
} from '../rendering/collisionEffects';
import { IceCometVisualLayer } from '../rendering/iceCometVisuals';
import { PostProcessingContext } from '../rendering/postProcessing';
import {
  clearIntruderTrail,
  SceneContext,
  syncEarthScale
} from '../rendering/sceneSetup';
import { syncEarthClimateVisuals, syncSolarVisuals } from '../rendering/sceneSync';
import { VisualLayer, VisualLayerRegistry } from '../rendering/visualLayer';
import {
  ExperimentConfig,
  ExperimentTrigger,
  SimulationState,
  SupernovaStepResult
} from '../types/simulation';
import {
  selectTelemetryTabUI,
  syncEventButtons,
  syncMoonControlsLock,
  syncPhysicsSliders,
  syncPlayPauseButton,
  syncSolarDistanceBounds,
  syncSolarStormButton,
  syncSunLockButton,
  syncTimeControls
} from '../ui/controlsBinder';
import { PerfMonitor } from '../ui/perfMonitor';
import { showToast } from '../ui/toast';

export interface AppVisualLayers extends Record<string, VisualLayer> {
  asteroidImpact: AsteroidImpactVisuals;
  solarStorm: VisualLayer;
  supernova: VisualLayer;
  comet: VisualLayer;
  iceComet: IceCometVisualLayer;
  rocheTidal: VisualLayer;
}

export interface CoordinatorDeps {
  state: SimulationState;
  sceneCtx: SceneContext;
  visuals: VisualLayerRegistry<AppVisualLayers>;
  resetAsteroids: () => void;
  collisionEffects: CollisionEffectsState;
  perfMonitor: PerfMonitor;
  postProcessing: PostProcessingContext;
  getShowPerf: () => boolean;
  setShowPerf: (visible: boolean) => void;
  audio?: SpaceAudioEngine;
}

export interface CoordinatorCore {
  deps: CoordinatorDeps;
  refreshTelemetry: () => void;
  clearExperimentHighlight: () => void;
  selectCameraMode: (mode: CameraMode) => void;
  selectPlanet: (planetName: string | null) => void;
  rebuildBinaryOrbit: () => void;
  rebuildSolarOrbit: (au: number) => void;
  syncCraterSurfaceCoords: () => void;
}

export interface ScenarioHandlers {
  announceSolarPhase: (phase: SolarPhase) => void;
  announceAlphaCentauriPhase: (phase: SolarPhase) => void;
  announcePlanetEvents: (events: ReturnType<typeof stepSolarPlanetsPhysics>) => void;
  handleEarthEngulfed: () => void;
  handleCollision: (impactVelocityKmPerDay: number) => void;
  handleRocheDisintegration: (orbitalVelocityKmPerDay: number) => void;
  handleSupernovaStepResult: (res: SupernovaStepResult) => void;
  applySolarStormView: () => void;
  startSolarDeath: () => void;
  startAlphaCentauriDeath: () => void;
  triggerSupernova: () => void;
  launchIntruderStar: () => void;
  collapseBlackHole: () => void;
  launchDinoAsteroid: () => void;
  launchSolarStorm: () => void;
  launchGiantComet: () => void;
  applyExperimentTriggers: (config: ExperimentConfig) => void;
  applyExperimentPostCamera: (config: ExperimentConfig) => void;
  getExperimentToastVariant: (config: ExperimentConfig) => ToastVariant;
}

interface ExperimentTriggerHandler {
  apply: (core: CoordinatorCore) => void;
  postCamera?: (scenarios: ScenarioHandlers) => void;
  toastVariant?: ToastVariant;
}

const EXPERIMENT_TRIGGER_HANDLERS: Readonly<
  Record<ExperimentTrigger['type'], ExperimentTriggerHandler>
> = Object.freeze({
  moon_collision: {
    apply: (core) => {
      setCollisionCourseVelocity(core.deps.state);
    },
    toastVariant: ToastVariant.Warn
  },
  solar_escape: {
    apply: (core) => {
      applySolarEscapeImpulse(core.deps.state);
    },
    toastVariant: ToastVariant.Warn
  },
  solar_death: {
    apply: (core) => {
      setSolarEventMode(core.deps.state, SolarEventMode.SolarDeath);
    }
  },
  alpha_centauri_death: {
    apply: (core) => {
      activateAlphaCentauriDeath(core.deps.state);
    },
    postCamera: (scenarios) => {
      scenarios.announceAlphaCentauriPhase(SolarPhase.Subgiant);
    }
  },
  intruder_star: {
    apply: (core) => {
      launchIntruderStar(core.deps.state);
    }
  },
  black_hole_sun: {
    apply: (core) => {
      setSolarEventMode(core.deps.state, SolarEventMode.BlackHole);
    }
  },
  dino_asteroid: {
    apply: (core) => {
      launchChicxulubAsteroid(core.deps.state);
    }
  },
  solar_storm: {
    apply: (core) => {
      launchSolarStorm(core.deps.state);
    },
    postCamera: (scenarios) => {
      scenarios.applySolarStormView();
    }
  },
  giant_comet: {
    apply: (core) => {
      launchGiantComet(core.deps.state);
    }
  },
  sudden_mass_increase: {
    apply: (core) => {
      applyBaselineMoonVelocity(core.deps.state);
    }
  },
  supernova: {
    apply: (core) => {
      setSolarEventMode(core.deps.state, SolarEventMode.Supernova);
    }
  }
});

export function createScenarioHandlers(core: CoordinatorCore): ScenarioHandlers {
  const { state, sceneCtx, visuals, collisionEffects } = core.deps;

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

  const announceAlphaCentauriPhase = (phase: SolarPhase): void => {
    if (phase === SolarPhase.Subgiant) {
      showToast('Alfa Centauri A entra en Subgigante: se vuelve la estrella más brillante de la noche terrestre.', ToastVariant.Info);
    } else if (phase === SolarPhase.RedGiant) {
      showToast('Alfa Centauri A es Gigante Roja (4.37 al): brilla como Venus en la pestaña Cielo sin afectar a la Tierra.', ToastVariant.Warn);
    } else if (phase === SolarPhase.PlanetaryNebula) {
      showToast('Nebulosa Planetaria de Alfa Centauri A: abre Cielo para verla abarcar ~6° (>10× la Luna llena).', ToastVariant.Info);
    } else if (phase === SolarPhase.WhiteDwarf) {
      showToast('Alfa Centauri A se convirtió en Enana Blanca; su órbita binaria con B quedó más amplia.', ToastVariant.Info);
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
    if (state.selectedPlanetName === null && state.cameraMode === CameraMode.Earth) {
      core.selectCameraMode(CameraMode.Inner);
    }
    syncMoonControlsLock(state);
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
    state.rocheBreakupProgress = 0;
    const metrics = calculateCollisionMetrics(state, impactVelocityKmPerDay);
    state.collision = metrics;
    applyPostCollisionBodyChanges(state, metrics);
    visuals.byId.rocheTidal.clear();
    initializePostCollisionClimate(state);
    syncPhysicsSliders(state);
    syncMoonControlsLock(state);
    syncEarthScale(sceneCtx, state);
    spawnCollisionDebris(sceneCtx, collisionEffects, state);
    syncEarthClimateVisuals(sceneCtx, state, true);
    core.refreshTelemetry();
    core.deps.audio?.playImpact('heavy');
    const toastByRegime: Record<CollisionRegime, string> = {
      [CollisionRegime.RegionalMelt]:
        'Impacto absorbido: la gran gravedad retuvo la atmósfera y dejó solo un anillo tenue.',
      [CollisionRegime.GlobalMagma]:
        'Impacto lunar: nace una Tierra de magma rodeada por un anillo de escombros.',
      [CollisionRegime.GiantSynestia]:
        'Impacto gigante tipo Theia: sinestia incandescente, giro acelerado y disco masivo para una gran Proto-Luna.',
      [CollisionRegime.CatastrophicDisruption]:
        'Disrupción catastrófica: la masa lunar supera el enlace gravitacional, expulsa escombros y arranca volátiles.',
      [CollisionRegime.RocheDisintegration]:
        'Desintegración de Roche: la Luna se fragmentó en un anillo planetario sin chocar en bloque.'
    };
    showToast(toastByRegime[metrics.regime], ToastVariant.Danger, 'moon_collision');
  };

  const handleRocheDisintegration = (orbitalVelocityKmPerDay: number): void => {
    if (state.status === OrbitStatus.Collided) {
      return;
    }
    state.status = OrbitStatus.Collided;
    state.rocheBreakupProgress = 1;
    const metrics = calculateRocheDisintegrationMetrics(state, orbitalVelocityKmPerDay);
    state.collision = metrics;
    applyPostCollisionBodyChanges(state, metrics);
    visuals.byId.rocheTidal.clear();
    initializePostCollisionClimate(state);
    syncPhysicsSliders(state);
    syncMoonControlsLock(state);
    syncEarthScale(sceneCtx, state);
    spawnCollisionDebris(sceneCtx, collisionEffects, state);
    syncEarthClimateVisuals(sceneCtx, state, true);
    core.refreshTelemetry();
    core.deps.audio?.playImpact('heavy');
    showToast(
      'Desintegración de Roche: la Luna se fragmentó en un anillo planetario sin chocar en bloque.',
      ToastVariant.Warn,
      'moon_collision'
    );
  };

  const handleSupernovaStepResult = (res: SupernovaStepResult): void => {
    if (res.detonatedNow) {
      showToast(
        'Detonación: la masa solar cayó a 0.22 M☉ y los planetas sobrevivientes inician su escape hiperbólico.',
        ToastVariant.Danger
      );
    }
    for (const planetName of res.vaporizedPlanetsNow) {
      if (state.selectedPlanetName === planetName) {
        state.selectedPlanetName = null;
        core.selectCameraMode(CameraMode.Inner);
      }
      showToast(`La onda de supernova vaporizó a ${planetName}.`, ToastVariant.Danger);
    }
    if (res.earthHitNow) {
      syncEarthClimateVisuals(sceneCtx, state, true);
      showToast(
        'La onda impactó la Tierra: océanos y atmósfera evaporados; escapa junto a la Luna hacia el frío interestelar.',
        ToastVariant.Danger
      );
    }
    if (res.becamePulsarNow) {
      syncEventButtons(state);
      core.refreshTelemetry();
      showToast(
        'En el centro permanece un Púlsar (0.22 M☉) girando con haces polares y nebulosa remanente.',
        ToastVariant.Info
      );
    }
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
    visuals.byId.supernova.clear();
    setSolarEventMode(state, SolarEventMode.SolarDeath);
    state.paused = false;
    if (state.timeScale === TimeScale.Days || state.timeScale === TimeScale.Months) {
      state.timeScale = TimeScale.Decades;
    }
    if (state.speedMultiplier < 1.5) {
      state.speedMultiplier = 1.5;
    }
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncEventButtons(state);
    syncSolarDistanceBounds(false);
    core.refreshTelemetry();
    core.deps.audio?.playStellarEvent();
    showToast(
      'Salto a +5,400 millones de años: el Sol agota su hidrógeno e inicia su fase final (500 a comprimidos).',
      ToastVariant.Warn
    );
  };

  const startAlphaCentauriDeath = (): void => {
    core.clearExperimentHighlight();
    if (state.alphaCentauri.active) {
      showToast('La evolución de Alfa Centauri A ya está en marcha.', ToastVariant.Info);
      return;
    }
    activateAlphaCentauriDeath(state);
    state.paused = false;
    if (state.timeScale === TimeScale.Days || state.timeScale === TimeScale.Months) {
      state.timeScale = TimeScale.Decades;
    }
    if (state.speedMultiplier < 1.5) {
      state.speedMultiplier = 1.5;
    }
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncEventButtons(state);
    core.refreshTelemetry();
    core.deps.audio?.playStellarEvent();
    showToast(
      'Salto a +2,800 millones de años: Alfa Centauri A (1.08 M☉) agota su hidrógeno e inicia su fase final (500 a comprimidos).',
      ToastVariant.Info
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
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncEventButtons(state);
    core.refreshTelemetry();
    core.deps.audio?.playStellarEvent();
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
    visuals.byId.supernova.clear();
    visuals.byId.solarStorm.clear();
    setSolarEventMode(state, SolarEventMode.BlackHole);
    state.paused = false;
    if (state.timeScale === TimeScale.Days || state.timeScale === TimeScale.Months) {
      state.timeScale = TimeScale.Years;
    }
    if (state.speedMultiplier < 1.5) {
      state.speedMultiplier = 1.5;
    }
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncEventButtons(state);
    syncSolarDistanceBounds(false);
    syncSolarVisuals(sceneCtx, state);
    syncEarthClimateVisuals(sceneCtx, state, true);
    core.refreshTelemetry();
    core.deps.audio?.playImpact('heavy');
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
    visuals.byId.asteroidImpact.clear();
    launchChicxulubAsteroid(state);
    state.paused = false;
    state.timeScale = TimeScale.Days;
    state.speedMultiplier = 1.0;
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncEventButtons(state);
    core.refreshTelemetry();
    core.deps.audio?.playStellarEvent();
    showToast(
      'Asteroide de 10 km (Chicxulub) detectado en rumbo directo a la Tierra.',
      ToastVariant.Danger
    );
  };

  const launchSolarStormAction = (): void => {
    const nonStormPhase =
      state.sun.phase === SolarPhase.BlackHole ||
      state.sun.phase === SolarPhase.NeutronStar ||
      state.sun.phase === SolarPhase.Supernova ||
      state.sun.phase === SolarPhase.PlanetaryNebula ||
      state.sun.phase === SolarPhase.WhiteDwarf;
    if (nonStormPhase) {
      showToast(
        'Solo una estrella activa (Secuencia Principal, Subgigante o Gigante Roja) genera tormentas solares.',
        ToastVariant.Warn
      );
      return;
    }
    if (state.solar.engulfed) {
      showToast('La Tierra fue engullida por el Sol.', ToastVariant.Warn);
      return;
    }
    core.clearExperimentHighlight();
    visuals.byId.solarStorm.clear();
    launchSolarStorm(state);
    state.paused = false;
    syncPlayPauseButton(false);
    syncSolarStormButton(true);
    syncEventButtons(state);
    core.refreshTelemetry();
    core.deps.audio?.playStellarEvent();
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
    visuals.byId.comet.clear();
    launchGiantComet(state);
    state.paused = false;
    state.timeScale = TimeScale.Months;
    state.speedMultiplier = 0.8;
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncEventButtons(state);
    core.refreshTelemetry();
    core.deps.audio?.playStellarEvent();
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
    visuals.byId.supernova.clear();
    visuals.byId.solarStorm.clear();
    setSolarEventMode(state, SolarEventMode.Supernova);
    state.paused = false;
    state.timeScale = TimeScale.Months;
    state.speedMultiplier = 1.5;
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncEventButtons(state);
    syncSolarDistanceBounds(false);
    syncSolarVisuals(sceneCtx, state);
    core.refreshTelemetry();
    core.deps.audio?.playImpact('heavy');
    showToast(
      'Supernova hipotética iniciada (un Sol real de 1 M☉ no explota): observa el colapso y la onda expansiva.',
      ToastVariant.Warn
    );
  };

  const scenarios: ScenarioHandlers = {
    announceSolarPhase,
    announceAlphaCentauriPhase,
    announcePlanetEvents,
    handleEarthEngulfed,
    handleCollision,
    handleRocheDisintegration,
    handleSupernovaStepResult,
    applySolarStormView,
    startSolarDeath,
    startAlphaCentauriDeath,
    triggerSupernova: triggerSupernovaAction,
    launchIntruderStar: launchIntruderStarAction,
    collapseBlackHole,
    launchDinoAsteroid,
    launchSolarStorm: launchSolarStormAction,
    launchGiantComet: launchGiantCometAction,
    applyExperimentTriggers: (config) => {
      if (!config.trigger) {
        return;
      }
      EXPERIMENT_TRIGGER_HANDLERS[config.trigger.type].apply(core);
    },
    applyExperimentPostCamera: (config) => {
      if (!config.trigger) {
        return;
      }
      if (config.trigger.type === 'alpha_centauri_death') {
        core.selectPlanet(ALPHA_CEN_A_BODY_NAME);
        state.cam.targetDistance = 108;
        return;
      }
      EXPERIMENT_TRIGGER_HANDLERS[config.trigger.type].postCamera?.(scenarios);
    },
    getExperimentToastVariant: (config) => {
      if (!config.trigger) {
        return ToastVariant.Info;
      }
      return EXPERIMENT_TRIGGER_HANDLERS[config.trigger.type].toastVariant ?? ToastVariant.Info;
    }
  };

  return scenarios;
}

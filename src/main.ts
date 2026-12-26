import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/600.css';
import '@fontsource/jetbrains-mono/700.css';
import './styles/main.css';
import * as THREE from 'three';
import {
  BODY_PRESETS,
  CAMERA_PRESETS,
  CLIMATE_SCENARIOS,
  EXPERIMENTS,
  TIME_SCALES
} from './config/catalogs';
import { PHYSICS_CONSTANTS, VISUAL_SCALES } from './config/constants';
import {
  ClimateScenario,
  CameraMode,
  OrbitStatus,
  SolarPhase,
  TelemetryTab,
  TimeScale,
  ToastVariant
} from './config/enums';
import {
  launchChicxulubAsteroid,
  stepAsteroidImpact,
  triggerAsteroidImpactNow
} from './physics/asteroidImpact';
import {
  resetBinaryOrbit,
  setCollisionCourseVelocity,
  stepBinaryHillRK4
} from './physics/binaryOrbit';
import {
  initializePostCollisionClimate,
  stepClimateAndLife
} from './physics/climateEngine';
import { calculateCollisionMetrics } from './physics/collisionPhysics';
import {
  computeTelemetrySnapshot,
  getBinaryMuKm3PerDay2,
  getCollisionLimitKm
} from './physics/orbitalMath';
import {
  launchIntruderStar,
  stepIntruderStarRK4
} from './physics/intruderStar';
import {
  activateBlackHoleSun,
  SOLAR_DEATH_EPOCH_YEARS,
  stepSolarEvolution
} from './physics/solarEvolution';
import { launchSolarStorm, stepSolarStorm } from './physics/solarStorm';
import {
  applySolarEscapeImpulse,
  resetSolarOrbit,
  stepSolarOrbitRK4
} from './physics/solarOrbit';
import { stepSolarPlanetsPhysics } from './physics/solarPlanetsPhysics';
import {
  clearAsteroidImpactVisuals,
  createAsteroidImpactVisuals,
  updateAsteroidImpactVisuals
} from './rendering/asteroidImpactVisuals';
import { createAsteroids, stepAsteroids } from './rendering/asteroids';
import {
  bindCameraInputs,
  updateCameraTransform
} from './rendering/cameraController';
import { renderClimateChart } from './rendering/climateChart';
import {
  clearCollisionDebris,
  createCollisionEffectsState,
  spawnCollisionDebris,
  stepCollisionDebris
} from './rendering/collisionEffects';
import {
  createLabelsOverlay,
  updateLabelsOverlay
} from './rendering/labelsOverlay';
import {
  clearBinaryTrails,
  clearHelioTrail,
  clearInnerPlanetTrails,
  clearIntruderTrail,
  createSolarScene,
  syncEarthClimateVisuals,
  syncEarthScale,
  syncSolarVisuals,
  updateSceneTransforms
} from './rendering/sceneSetup';
import { renderSkyPreview } from './rendering/skyCanvas';
import {
  clearSolarStormVisuals,
  createSolarStormVisuals,
  updateSolarStormVisuals
} from './rendering/solarStormVisuals';
import {
  createInitialSimulationState,
  resetSimulationState
} from './state/simulationState';
import { ExperimentId } from './types/simulation';
import {
  bindControls,
  selectTelemetryTabUI,
  syncActiveExperiment,
  syncBlackHoleButton,
  syncCameraButtons,
  syncClimateButtons,
  syncDinoAsteroidButton,
  syncIntruderButton,
  syncLabelsButton,
  syncMoonDistanceUI,
  syncPerfButton,
  syncPhysicsSliders,
  syncPlayPauseButton,
  syncSolarDeathButton,
  syncSolarDistanceBounds,
  syncSolarStormButton,
  syncSunDistanceUI,
  syncSunLockButton,
  syncTimeControls
} from './ui/controlsBinder';
import { requireElement } from './ui/dom';
import { createPerfMonitor } from './ui/perfMonitor';
import { renderTelemetry, syncSimulationStatusBadge } from './ui/telemetryView';
import { showToast } from './ui/toast';

function bootstrap(): () => void {
  const container = requireElement('canvas-container');
  const state = createInitialSimulationState();
  const sceneCtx = createSolarScene(container, state.climate.iceCover);
  const labelsOverlay = createLabelsOverlay(requireElement('labels-overlay'));
  const asteroids = createAsteroids(sceneCtx.scene);
  const asteroidVisuals = createAsteroidImpactVisuals(sceneCtx);
  const solarStormVisuals = createSolarStormVisuals(sceneCtx);
  const collisionEffects = createCollisionEffectsState();
  const perfMonitor = createPerfMonitor(sceneCtx.renderer);
  const earthWorldScratch = new THREE.Vector3();
  const moonWorldScratch = new THREE.Vector3();

  let lastFrameTime = performance.now();
  let uiFrameCounter = 0;
  let rafId = 0;
  let disposed = false;
  let showPerf = true;

  const refreshTelemetry = (): void => {
    renderTelemetry(state, computeTelemetrySnapshot(state));
  };

  const clearExperimentHighlight = (): void => {
    if (state.activeExperimentId !== null) {
      state.activeExperimentId = null;
      syncActiveExperiment(null);
    }
  };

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
        showToast(
          `El Sol en fase de Gigante Roja engulló a ${event.planetName}.`,
          ToastVariant.Danger
        );
      } else if (event.type === 'ejected') {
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
      selectCameraMode(CameraMode.Inner);
    }
    refreshTelemetry();
    showToast(
      'La Gigante Roja engulló a la Tierra y a la Luna.',
      ToastVariant.Danger
    );
  };

  const handleStartSolarDeath = (): void => {
    clearExperimentHighlight();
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
      selectCameraMode(CameraMode.Inner);
    }
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncSolarDeathButton(true);
    syncBlackHoleButton(false);
    refreshTelemetry();
    showToast(
      'Salto a +5,400 millones de años: el Sol agota su hidrógeno e inicia su fase final (500 a comprimidos).',
      ToastVariant.Warn
    );
  };

  const handleLaunchIntruderStar = (): void => {
    clearExperimentHighlight();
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
      selectCameraMode(CameraMode.Solar);
    }
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncIntruderButton(true);
    refreshTelemetry();
    showToast(
      'Estrella intrusa (0.75 M☉) detectada entrando al Sistema Solar en trayectoria hiperbólica.',
      ToastVariant.Warn
    );
  };

  const handleCollapseBlackHole = (): void => {
    clearExperimentHighlight();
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
      selectCameraMode(CameraMode.Inner);
    }
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncSolarDeathButton(false);
    syncBlackHoleButton(true);
    syncSolarDistanceBounds(false);
    syncSolarVisuals(sceneCtx, state);
    syncEarthClimateVisuals(sceneCtx, state);
    refreshTelemetry();
    showToast(
      'Sol colapsado en Agujero Negro de 1.00 M☉: todas las órbitas siguen iguales, pero la luz se apaga.',
      ToastVariant.Info
    );
  };

  const syncCraterSurfaceCoords = (): void => {
    const impact = state.asteroidImpact;
    const rotY = sceneCtx.earthMesh.rotation.y;
    const nx = impact.impactNormalX;
    const ny = Math.max(-1, Math.min(1, impact.impactNormalY));
    const nz = impact.impactNormalZ;
    const cosR = Math.cos(rotY);
    const sinR = Math.sin(rotY);
    const lx = nx * cosR - nz * sinR;
    const lz = nx * sinR + nz * cosR;
    impact.craterU = ((Math.atan2(lz, -lx) / (Math.PI * 2)) + 1) % 1;
    impact.craterV = Math.acos(ny) / Math.PI;
    impact.impactEarthRotY = rotY;
    impact.lastVisualAge = -1;
    state.climate.lastTextureIce = -1;
  };

  const handleLaunchDinoAsteroid = (): void => {
    if (state.solar.engulfed) {
      showToast('La Tierra fue engullida por el Sol; pulsa Restaurar primero.', ToastVariant.Warn);
      return;
    }
    if (state.status === OrbitStatus.Collided) {
      showToast('La Tierra ya está en fase post-colisión lunar; pulsa Restaurar primero.', ToastVariant.Warn);
      return;
    }
    clearExperimentHighlight();
    clearAsteroidImpactVisuals(asteroidVisuals);
    launchChicxulubAsteroid(state);
    state.paused = false;
    state.timeScale = TimeScale.Days;
    state.speedMultiplier = 1.0;
    selectCameraMode(CameraMode.Earth);
    syncPlayPauseButton(false);
    syncTimeControls(state);
    syncDinoAsteroidButton(true);
    refreshTelemetry();
    showToast(
      'Asteroide de 10 km (Chicxulub) detectado en rumbo directo a la Tierra.',
      ToastVariant.Danger
    );
  };

  const applySolarStormView = (): void => {
    state.paused = false;
    state.timeScale = TimeScale.Days;
    state.speedMultiplier = 0.6;
    selectCameraMode(CameraMode.Earth);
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

  const handleLaunchSolarStorm = (): void => {
    if (state.sun.phase === SolarPhase.BlackHole) {
      showToast('Un Agujero Negro sin estrella activa no emite tormentas solares.', ToastVariant.Warn);
      return;
    }
    if (state.solar.engulfed) {
      showToast('La Tierra fue engullida por el Sol.', ToastVariant.Warn);
      return;
    }
    clearExperimentHighlight();
    clearSolarStormVisuals(solarStormVisuals);
    launchSolarStorm(state);
    applySolarStormView();
    refreshTelemetry();
    showToast(
      'Eyección de masa coronal (CME) lanzada desde el Sol hacia la Tierra.',
      ToastVariant.Info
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
    syncEarthClimateVisuals(sceneCtx, state);
    refreshTelemetry();
    showToast(
      'Impacto lunar: nace una Tierra de magma rodeada por un anillo de escombros.',
      ToastVariant.Danger
    );
  };

  const rebuildBinaryOrbit = (): void => {
    clearCollisionDebris(sceneCtx, collisionEffects, state);
    clearBinaryTrails(sceneCtx);
    const result = resetBinaryOrbit(state);
    if (result.collided) {
      handleCollision(result.impactVelocityKmPerDay);
    }
  };

  const rebuildSolarOrbit = (au: number): void => {
    resetSolarOrbit(state, au);
    clearHelioTrail(sceneCtx);
  };

  const selectCameraMode = (mode: CameraMode): void => {
    state.cameraMode = mode;
    if (mode !== CameraMode.Earth && state.cam.lockToSun) {
      state.cam.lockToSun = false;
      syncSunLockButton(false);
    }
    state.cam.targetDistance = CAMERA_PRESETS[mode].computeTargetDistance(
      state.initialDistanceDL,
      VISUAL_SCALES.LUNAR_DISTANCE_TO_UNITS
    );
    syncCameraButtons(mode);
  };

  const handleToggleSunLock = (): void => {
    if (state.solar.engulfed) {
      showToast('La Tierra fue engullida por el Sol.', ToastVariant.Info);
      return;
    }
    if (!state.cam.lockToSun || state.cameraMode !== CameraMode.Earth) {
      state.cam.lockToSun = true;
      state.cam.yaw = 0.28;
      state.cam.pitch = 0.14;
      if (state.cameraMode !== CameraMode.Earth) {
        selectCameraMode(CameraMode.Earth);
      }
      syncSunLockButton(true);
      showToast(
        'Cámara fijada hacia el Sol desde la Tierra. Arrastra para ajustar el ángulo.',
        ToastVariant.Info
      );
    } else {
      state.cam.yaw = state.earthHelioAngle + Math.PI / 2 + state.cam.yaw;
      state.cam.lockToSun = false;
      syncSunLockButton(false);
      showToast('Cámara libre restaurada.', ToastVariant.Info);
    }
  };

  const handleJumpDecade = (): void => {
    const jumpYears = 10;
    const totalJumpDays = jumpYears * PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS;
    const steps = 120;
    const stepDays = totalJumpDays / steps;

    state.daysElapsed += totalJumpDays;

    if (state.asteroidImpact.active && !state.asteroidImpact.impacted) {
      triggerAsteroidImpactNow(state);
      state.collision.shake = 0.45;
      syncCraterSurfaceCoords();
      syncClimateButtons(ClimateScenario.Winter);
    }

    const encountered = new Map<string, 'encounter' | 'ejected' | 'engulfed'>();
    let lastPhaseChange: SolarPhase | null = null;
    let earthEngulfedNow = false;
    let intrPerihelion = false;
    let intrDeparted = false;
    for (let i = 0; i < steps; i++) {
      const sunRes = stepSolarEvolution(state, stepDays);
      if (sunRes.phaseChangedTo) {
        lastPhaseChange = sunRes.phaseChangedTo;
      }
      const intrRes = stepIntruderStarRK4(state, stepDays);
      if (intrRes.perihelionNow) {
        intrPerihelion = true;
      }
      if (intrRes.departedNow) {
        intrDeparted = true;
      }
      const solRes = stepSolarOrbitRK4(state, stepDays);
      if (solRes.engulfedNow) {
        earthEngulfedNow = true;
      }
      const events = stepSolarPlanetsPhysics(state, stepDays);
      for (const ev of events) {
        if (ev.type === 'engulfed' || ev.type === 'ejected' || !encountered.has(ev.planetName)) {
          encountered.set(ev.planetName, ev.type);
        }
      }
      stepClimateAndLife(state, stepDays, true);
      if (state.asteroidImpact.active && state.asteroidImpact.impacted) {
        stepAsteroidImpact(state, 0.05, stepDays);
      }
    }
    if (lastPhaseChange) {
      announceSolarPhase(lastPhaseChange);
    }
    if (intrPerihelion) {
      showToast(
        `La estrella intrusa alcanzó su perihelio a ${state.intruder.minSunDistanceAU.toFixed(2)} UA del Sol.`,
        ToastVariant.Danger
      );
    }
    if (intrDeparted) {
      syncIntruderButton(false);
      showToast('La estrella intrusa abandonó el Sistema Solar.', ToastVariant.Info);
    }
    if (earthEngulfedNow) {
      handleEarthEngulfed();
    }
    announcePlanetEvents(
      Array.from(encountered, ([planetName, type]) => ({ planetName, type }))
    );

    if (!state.solar.engulfed && state.status !== OrbitStatus.Collided) {
      const muVal = getBinaryMuKm3PerDay2(state);
      const rRef = Math.max(
        PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM * 0.25,
        Math.hypot(state.rel.x, state.rel.y, state.rel.z)
      );
      const orbPeriod = 2 * Math.PI * Math.sqrt(Math.pow(rRef, 3) / Math.max(1e6, muVal));
      const hillAdvanceDays =
        state.status === OrbitStatus.Ruptured
          ? 24
          : Math.min(30, totalJumpDays % Math.max(5, orbPeriod));
      const hillResult = stepBinaryHillRK4(state, hillAdvanceDays);
      if (hillResult.collided) {
        handleCollision(hillResult.impactVelocityKmPerDay);
      } else if (hillResult.rupturedNow) {
        showToast('La Luna escapó de la Esfera de Hill.', ToastVariant.Danger);
      }
    }

    clearHelioTrail(sceneCtx);
    syncEarthClimateVisuals(sceneCtx, state);
    refreshTelemetry();
    showToast(
      `Salto +10 años · Temp: ${state.climate.tempC.toFixed(1)} °C · Vida: ${Math.round(state.climate.lifeProb)}%`,
      ToastVariant.Info
    );
  };

  const handleResetSimulation = (): void => {
    resetSimulationState(state);
    clearInnerPlanetTrails(sceneCtx);
    clearIntruderTrail(sceneCtx);
    clearAsteroidImpactVisuals(asteroidVisuals);
    clearSolarStormVisuals(solarStormVisuals);
    syncPlayPauseButton(state.paused);
    syncTimeControls(state);
    syncClimateButtons(state.climate.event);
    syncSunDistanceUI(state.sunInitialDistanceAU);
    syncMoonDistanceUI(state.initialDistanceDL);
    syncPhysicsSliders(state);
    syncActiveExperiment(null);
    syncSolarDeathButton(false);
    syncBlackHoleButton(false);
    syncDinoAsteroidButton(false);
    syncSolarStormButton(false);
    syncIntruderButton(false);
    syncSolarDistanceBounds(false);
    state.cam.lockToSun = false;
    syncSunLockButton(false);
    syncEarthScale(sceneCtx, state);
    rebuildSolarOrbit(1.0);
    rebuildBinaryOrbit();
    selectCameraMode(CameraMode.Earth);
    syncSolarVisuals(sceneCtx, state);
    syncEarthClimateVisuals(sceneCtx, state);
    sceneCtx.earthSystemGroup.visible = true;
    refreshTelemetry();
    showToast('Todo restaurado a condiciones iniciales.', ToastVariant.Info);
  };

  const handleRunExperiment = (experimentId: ExperimentId): void => {
    const config = EXPERIMENTS.find((item) => item.id === experimentId);
    if (!config) {
      return;
    }

    resetSimulationState(state);
    clearInnerPlanetTrails(sceneCtx);
    clearCollisionDebris(sceneCtx, collisionEffects, state);
    clearHelioTrail(sceneCtx);
    clearBinaryTrails(sceneCtx);
    clearIntruderTrail(sceneCtx);
    clearAsteroidImpactVisuals(asteroidVisuals);
    clearSolarStormVisuals(solarStormVisuals);

    state.activeExperimentId = config.id;
    state.timeScale = config.timeScale;
    state.speedMultiplier = config.speedMultiplier;
    state.paused = false;

    if (config.moonDistanceDL !== undefined) {
      state.initialDistanceDL = config.moonDistanceDL;
    }
    if (config.earthMass !== undefined) {
      state.earthMass = config.earthMass;
    }
    if (config.earthRadius !== undefined) {
      state.earthRadius = config.earthRadius;
    }
    if (config.sunDistanceAU !== undefined) {
      state.sunInitialDistanceAU = config.sunDistanceAU;
    }
    if (config.climateScenario !== undefined) {
      state.climate.event = config.climateScenario;
      state.climate.eventAgeYears = 0;
    }

    rebuildSolarOrbit(state.sunInitialDistanceAU);
    rebuildBinaryOrbit();

    if (config.launchCollision) {
      setCollisionCourseVelocity(state);
    }
    if (config.ejectSolar) {
      applySolarEscapeImpulse(state);
    }
    if (config.startSolarDeath) {
      state.sun.active = true;
      state.sun.epochYearOffset = SOLAR_DEATH_EPOCH_YEARS;
    }
    if (config.launchIntruderStar) {
      launchIntruderStar(state);
    }
    if (config.collapseToBlackHole) {
      activateBlackHoleSun(state);
    }
    if (config.launchDinoAsteroid) {
      launchChicxulubAsteroid(state);
    }
    if (config.launchSolarStorm) {
      launchSolarStorm(state);
    }

    syncTimeControls(state);
    syncPlayPauseButton(false);
    syncClimateButtons(state.climate.event);
    syncSunDistanceUI(state.sunInitialDistanceAU);
    syncMoonDistanceUI(state.initialDistanceDL);
    syncPhysicsSliders(state);
    syncActiveExperiment(config.id);
    syncSolarDeathButton(Boolean(config.startSolarDeath));
    syncBlackHoleButton(Boolean(config.collapseToBlackHole));
    syncDinoAsteroidButton(Boolean(config.launchDinoAsteroid));
    syncSolarStormButton(Boolean(config.launchSolarStorm));
    syncIntruderButton(Boolean(config.launchIntruderStar));
    syncSolarDistanceBounds(false);
    syncEarthScale(sceneCtx, state);
    selectCameraMode(config.cameraMode);
    if (config.launchSolarStorm) {
      applySolarStormView();
    }
    syncSolarVisuals(sceneCtx, state);
    syncEarthClimateVisuals(sceneCtx, state);
    refreshTelemetry();

    showToast(
      `Experimento activo: ${config.title}`,
      config.launchCollision || config.ejectSolar ? ToastVariant.Warn : ToastVariant.Info
    );
  };

  bindCameraInputs(sceneCtx.renderer.domElement, sceneCtx.camera, sceneCtx.renderer, state);

  bindControls({
    onRunExperiment: handleRunExperiment,

    onChangeMoonDistance: (distanceDL) => {
      clearExperimentHighlight();
      state.initialDistanceDL = distanceDL;
      syncMoonDistanceUI(distanceDL);
      rebuildBinaryOrbit();
      refreshTelemetry();
    },

    onLaunchCollisionCourse: () => {
      clearExperimentHighlight();
      if (state.status === OrbitStatus.Collided) {
        rebuildBinaryOrbit();
      }
      setCollisionCourseVelocity(state);
      state.paused = false;
      syncPlayPauseButton(false);
      syncSimulationStatusBadge(state);
      showToast(
        'Rumbo de colisión activado: la Tierra y la Luna en trayectoria de impacto.',
        ToastVariant.Danger
      );
    },

    onChangeBodyMass: (mass) => {
      clearExperimentHighlight();
      state.earthMass = mass;
      requireElement('mass-val').textContent = `${mass.toFixed(2)} M⊕`;
      refreshTelemetry();
    },

    onChangeBodyRadius: (radius) => {
      clearExperimentHighlight();
      state.earthRadius = radius;
      requireElement('radius-val').textContent = `${radius.toFixed(2)} R⊕`;
      syncEarthScale(sceneCtx, state);
      const currentDistKm = Math.hypot(state.rel.x, state.rel.y, state.rel.z);
      if (state.status !== OrbitStatus.Collided && currentDistKm <= getCollisionLimitKm(state)) {
        handleCollision(Math.hypot(state.rel.vx, state.rel.vy, state.rel.vz));
      }
      refreshTelemetry();
    },

    onChangeGravity: (gravityMultiplier) => {
      clearExperimentHighlight();
      state.gravityMultiplier = gravityMultiplier;
      requireElement('gravity-val').textContent = `${gravityMultiplier.toFixed(2)}× G`;
      refreshTelemetry();
    },

    onApplyBodyPreset: (presetId) => {
      clearExperimentHighlight();
      const preset = BODY_PRESETS[presetId];
      state.earthMass = preset.mass;
      state.earthRadius = preset.radius;
      syncPhysicsSliders(state);
      syncEarthScale(sceneCtx, state);
      refreshTelemetry();
    },

    onResetPhysics: handleResetSimulation,

    onChangeSunDistance: (au) => {
      clearExperimentHighlight();
      state.sunInitialDistanceAU = au;
      syncSunDistanceUI(au);
      rebuildSolarOrbit(au);
      refreshTelemetry();
    },

    onEjectSolarOrbit: () => {
      clearExperimentHighlight();
      applySolarEscapeImpulse(state);
      selectCameraMode(CameraMode.Inner);
      showToast(
        'Impulso hiperbólico aplicado: la Tierra abandona la órbita solar.',
        ToastVariant.Danger
      );
    },

    onStartSolarDeath: handleStartSolarDeath,
    onLaunchIntruderStar: handleLaunchIntruderStar,
    onCollapseBlackHole: handleCollapseBlackHole,
    onLaunchDinoAsteroid: handleLaunchDinoAsteroid,
    onLaunchSolarStorm: handleLaunchSolarStorm,

    onSelectClimateScenario: (scenario) => {
      clearExperimentHighlight();
      state.climate.event = scenario;
      state.climate.eventAgeYears = 0;
      syncClimateButtons(scenario);
      showToast(
        `Escenario climático: ${CLIMATE_SCENARIOS[scenario].label}. Usa +10a o acelera el tiempo para ver su evolución.`,
        ToastVariant.Info
      );
    },

    onSelectCameraMode: selectCameraMode,
    onToggleSunLock: handleToggleSunLock,

    onTogglePlayPause: () => {
      state.paused = !state.paused;
      syncPlayPauseButton(state.paused);
      syncSimulationStatusBadge(state);
    },

    onChangeTimeScale: (scale) => {
      state.timeScale = scale;
    },

    onChangeSpeed: (speed) => {
      state.speedMultiplier = speed;
    },

    onJumpDecade: handleJumpDecade,
    onResetSimulation: handleResetSimulation,

    onSelectTelemetryTab: (tab) => {
      if (tab === TelemetryTab.Sky) {
        const canvas = requireElement<HTMLCanvasElement>('sky-canvas');
        renderSkyPreview(canvas, state, computeTelemetrySnapshot(state));
      } else if (tab === TelemetryTab.Climate) {
        const chartCanvas = requireElement<HTMLCanvasElement>('climate-chart');
        renderClimateChart(chartCanvas, state);
      }
    },

    onToggleLabels: () => {
      state.showLabels = !state.showLabels;
      syncLabelsButton(state.showLabels);
    },

    onTogglePerf: () => {
      showPerf = !showPerf;
      perfMonitor.setVisible(showPerf);
      syncPerfButton(showPerf);
    }
  });

  const animate = (now: number): void => {
    if (disposed) {
      return;
    }
    rafId = requestAnimationFrame(animate);
    perfMonitor.beginFrame(now);
    const dtSec = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    if (!state.paused) {
      const scaleConfig = TIME_SCALES[state.timeScale];
      const dtDays = scaleConfig.baseDaysPerSecond * state.speedMultiplier * dtSec;
      state.daysElapsed += dtDays;

      const sunResult = stepSolarEvolution(state, dtDays);
      if (sunResult.phaseChangedTo) {
        announceSolarPhase(sunResult.phaseChangedTo);
      }

      const intrResult = stepIntruderStarRK4(state, dtDays);
      if (intrResult.perihelionNow) {
        showToast(
          `La estrella intrusa alcanzó su perihelio a ${state.intruder.minSunDistanceAU.toFixed(2)} UA del Sol.`,
          ToastVariant.Danger
        );
      }
      if (intrResult.departedNow) {
        syncIntruderButton(false);
        showToast('La estrella intrusa abandonó el Sistema Solar.', ToastVariant.Info);
      }

      const solarResult = stepSolarOrbitRK4(state, dtDays);
      if (solarResult.engulfedNow) {
        handleEarthEngulfed();
      } else if (solarResult.escapedNow) {
        showToast(
          'La Tierra salió de la órbita solar y se aleja al espacio interestelar.',
          ToastVariant.Danger
        );
      }

      stepClimateAndLife(state, dtDays, scaleConfig.isFastForward);
      announcePlanetEvents(stepSolarPlanetsPhysics(state, dtDays));

      if (!state.solar.engulfed && state.status !== OrbitStatus.Collided) {
        const hillDt = scaleConfig.isFastForward ? Math.min(dtDays, 8.0) : dtDays;
        const hillResult = stepBinaryHillRK4(state, hillDt);
        if (hillResult.collided) {
          handleCollision(hillResult.impactVelocityKmPerDay);
        } else if (hillResult.rupturedNow) {
          showToast('La Luna escapó de la Esfera de Hill.', ToastVariant.Danger);
        }
      }

      sceneCtx.earthMesh.getWorldPosition(earthWorldScratch);
      const moonPos = sceneCtx.moonMesh.visible
        ? sceneCtx.moonMesh.getWorldPosition(moonWorldScratch)
        : null;
      state.asteroidsDeflected += stepAsteroids(
        asteroids,
        state,
        dtDays,
        earthWorldScratch,
        moonPos
      );
      const asteroidRes = stepAsteroidImpact(state, dtSec, dtDays);
      if (asteroidRes.impactedNow) {
        syncCraterSurfaceCoords();
        syncClimateButtons(ClimateScenario.Winter);
        if (state.timeScale === TimeScale.Days || state.timeScale === TimeScale.Months) {
          state.timeScale = TimeScale.Years;
          state.speedMultiplier = 1.2;
          syncTimeControls(state);
        }
        syncEarthClimateVisuals(sceneCtx, state);
        refreshTelemetry();
        showToast(
          'Impacto tipo Chicxulub (10 km): nube global de hollín y extinción parcial; observa la recuperación en décadas.',
          ToastVariant.Warn
        );
      }
      syncEarthClimateVisuals(sceneCtx, state);
    }

    stepCollisionDebris(collisionEffects, state, dtSec);
    const stormRes = stepSolarStorm(state, state.paused ? 0 : dtSec);
    if (stormRes.hitEarthNow) {
      showToast(
        'La tormenta solar alcanzó la Tierra: la magnetosfera la desvía y enciende auroras boreales.',
        ToastVariant.Info
      );
    }
    if (stormRes.finishedNow) {
      syncSolarStormButton(false);
      refreshTelemetry();
      showToast('La tormenta solar concluyó sin alterar las órbitas.', ToastVariant.Info);
    }
    updateSceneTransforms(sceneCtx, state);
    updateAsteroidImpactVisuals(asteroidVisuals, sceneCtx, state);
    updateSolarStormVisuals(solarStormVisuals, sceneCtx, state);
    updateCameraTransform(sceneCtx, state, dtSec);
    perfMonitor.beginGpuPass();
    sceneCtx.renderer.render(sceneCtx.scene, sceneCtx.camera);
    perfMonitor.endGpuPass();
    updateLabelsOverlay(labelsOverlay, sceneCtx, collisionEffects, asteroidVisuals, state);

    uiFrameCounter++;
    if (uiFrameCounter % 5 === 0) {
      refreshTelemetry();
    } else if (
      state.solarStorm.auroraIntensity > 0.02 &&
      uiFrameCounter % 2 === 0 &&
      !requireElement('tab-sky').classList.contains('hidden')
    ) {
      const skyCanvas = requireElement<HTMLCanvasElement>('sky-canvas');
      renderSkyPreview(skyCanvas, state, computeTelemetrySnapshot(state));
    }
    perfMonitor.endFrame();
  };

  rebuildSolarOrbit(1.0);
  syncTimeControls(state);
  syncMoonDistanceUI(state.initialDistanceDL);
  syncPhysicsSliders(state);
  syncEarthScale(sceneCtx, state);
  rebuildBinaryOrbit();
  selectCameraMode(CameraMode.Earth);
  state.cam.lockToSun = false;
  syncSunLockButton(false);
  syncSolarDistanceBounds(false);
  syncBlackHoleButton(false);
  syncDinoAsteroidButton(false);
  syncSolarStormButton(false);
  syncIntruderButton(false);
  clearAsteroidImpactVisuals(asteroidVisuals);
  clearSolarStormVisuals(solarStormVisuals);
  syncLabelsButton(state.showLabels);
  syncPerfButton(showPerf);
  perfMonitor.setVisible(showPerf);
  syncEarthClimateVisuals(sceneCtx, state);
  refreshTelemetry();

  lastFrameTime = performance.now();
  rafId = requestAnimationFrame(animate);

  return () => {
    if (disposed) {
      return;
    }
    disposed = true;
    cancelAnimationFrame(rafId);
    sceneCtx.renderer.dispose();
    container.innerHTML = '';
  };
}

let disposeApp: (() => void) | undefined;
try {
  disposeApp = bootstrap();
} catch (error) {
  console.error('Error al iniciar la simulación:', error);
  showToast('Ocurrió un error al inicializar la escena 3D.', ToastVariant.Danger);
}

window.addEventListener('pagehide', () => {
  disposeApp?.();
});

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    disposeApp?.();
  });
}

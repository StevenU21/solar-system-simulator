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
import { createSimulationCoordinator } from './app/simulationCoordinator';
import { createSpaceAudioEngine } from './audio/spaceAudioEngine';
import {
  advanceBinaryHillStep,
  advanceOrbitalAndClimateStep,
  createEmptyStepOutcome,
  dispatchStepOutcome
} from './app/simulationStepper';
import { TIME_SCALES } from './config/catalogs';
import { PHYSICS_CONSTANTS } from './config/constants';
import {
  CameraMode,
  ClimateScenario,
  TimeScale,
  ToastVariant
} from './config/enums';
import {
  createInitialAsteroidBelt,
  resetAsteroidBelt,
  stepAsteroidBelt
} from './physics/asteroidBelt';
import { stepAsteroidImpact } from './physics/asteroidImpact';
import { isAtmosphereVacuum, stepIceComet } from './physics/climateEngine';
import { computeTelemetrySnapshot } from './physics/orbitalMath';
import { stepSolarStorm } from './physics/solarStorm';
import { stepSupernova } from './physics/supernova';
import { createAsteroidImpactVisuals } from './rendering/asteroidImpactVisuals';
import { createAsteroidsVisual } from './rendering/asteroids';
import {
  bindCameraInputs,
  updateCameraTransform
} from './rendering/cameraController';
import {
  clearCollisionDebris,
  createCollisionEffectsState,
  stepCollisionDebris
} from './rendering/collisionEffects';
import { createCometVisuals } from './rendering/cometVisuals';
import { createIceCometVisuals } from './rendering/iceCometVisuals';
import { createRocheTidalVisuals } from './rendering/rocheTidalVisuals';
import {
  createLabelsOverlay,
  updateLabelsOverlay
} from './rendering/labelsOverlay';
import { createPostProcessing } from './rendering/postProcessing';
import { createSolarScene, syncEarthScale } from './rendering/sceneSetup';
import {
  syncEarthClimateVisuals,
  updateSceneTransforms
} from './rendering/sceneSync';
import { needsFastSkyRefresh, renderSkyPreview } from './rendering/skyCanvas';
import { createSolarStormVisuals } from './rendering/solarStormVisuals';
import { createSupernovaVisuals } from './rendering/supernovaVisuals';
import { createVisualLayerRegistry } from './rendering/visualLayer';
import { createInitialSimulationState } from './state/simulationState';
import {
  bindControls,
  syncAudioButton,
  syncBloomButton,
  syncClimateButtons,
  syncEventButtons,
  syncLabelsButton,
  syncMobileFocusUI,
  syncMoonControlsLock,
  syncMoonDistanceUI,
  syncMoonMassUI,
  syncOrbitLinesUI,
  syncPerfButton,
  syncPhysicsSliders,
  syncSolarDistanceBounds,
  syncSolarStormButton,
  syncSunLockButton,
  syncTimeControls
} from './ui/controlsBinder';
import { requireElement } from './ui/dom';
import { createExitConfirmModal } from './ui/exitConfirmModal';
import { createOnboardingTour } from './ui/onboardingTour';
import { createPerfMonitor } from './ui/perfMonitor';
import { createTitleScreen } from './ui/titleScreen';
import { showToast } from './ui/toast';

function bootstrap(): () => void {
  const container = requireElement('canvas-container');
  const rightPanel = requireElement('right-panel');
  const skyTabPanel = requireElement('tab-sky');
  const skyCanvas = requireElement<HTMLCanvasElement>('sky-canvas');
  const state = createInitialSimulationState();
  const visualAbortController = new AbortController();
  const sceneCtx = createSolarScene(
    container,
    state.climate.iceCover,
    visualAbortController.signal
  );
  const labelsOverlay = createLabelsOverlay(requireElement('labels-overlay'), (name) =>
    coordinator.selectPlanet(name)
  );
  const asteroidBelt = createInitialAsteroidBelt();
  const asteroidsVisual = createAsteroidsVisual(
    sceneCtx.scene,
    asteroidBelt.bodies.length
  );
  asteroidsVisual.sync(asteroidBelt);
  const asteroidVisuals = createAsteroidImpactVisuals(
    sceneCtx,
    visualAbortController.signal
  );
  const solarStormVisuals = createSolarStormVisuals(
    sceneCtx,
    visualAbortController.signal
  );
  const supernovaVisuals = createSupernovaVisuals(
    sceneCtx,
    visualAbortController.signal
  );
  const cometVisuals = createCometVisuals(sceneCtx, visualAbortController.signal);
  const iceCometVisuals = createIceCometVisuals(sceneCtx, visualAbortController.signal);
  const rocheTidalVisuals = createRocheTidalVisuals(sceneCtx, visualAbortController.signal);
  const visuals = createVisualLayerRegistry({
    asteroidImpact: asteroidVisuals,
    solarStorm: solarStormVisuals,
    supernova: supernovaVisuals,
    comet: cometVisuals,
    iceComet: iceCometVisuals,
    rocheTidal: rocheTidalVisuals
  });
  const collisionEffects = createCollisionEffectsState();
  const perfMonitor = createPerfMonitor(sceneCtx.renderer);
  const postProcessing = createPostProcessing(sceneCtx, true);
  const audio = createSpaceAudioEngine();
  const earthWorldScratch = new THREE.Vector3();
  const moonWorldScratch = new THREE.Vector3();

  const UI_REFRESH_INTERVAL_SEC = 1 / 12;
  const SKY_REFRESH_INTERVAL_SEC = 1 / 30;
  let lastFrameTime = performance.now();
  let uiAccumSec = 0;
  let skyAccumSec = 0;
  let rafId = 0;
  let disposed = false;
  let showPerf = true;

  const coordinator = createSimulationCoordinator({
    state,
    sceneCtx,
    visuals,
    resetAsteroids: () => {
      resetAsteroidBelt(asteroidBelt);
      asteroidsVisual.sync(asteroidBelt);
    },
    collisionEffects,
    perfMonitor,
    postProcessing,
    getShowPerf: () => showPerf,
    setShowPerf: (visible) => {
      showPerf = visible;
    },
    audio
  });

  const controlsHandle = bindControls(coordinator.controlActions);
  const tour = createOnboardingTour({
    beforeStart: () => {
      controlsHandle.ensureTourUiVisible();
    },
    autoStart: false,
    onUiSound: () => audio.playUiClick()
  });
  const titleScreen = createTitleScreen({
    onStartBegin: () => {
      audio.unlock();
      audio.playStartSim();
    },
    onStart: () => {
      tour.startIfFirstVisit();
    },
    onUiSound: () => audio.playUiClick()
  });
  const exitConfirmModal = createExitConfirmModal({
    onUiSound: () => audio.playUiClick()
  });
  const unbindCamera = bindCameraInputs(
    sceneCtx,
    state,
    (name) => coordinator.selectPlanet(name),
    () => {
      if (controlsHandle.isMobileSheetOpen()) {
        controlsHandle.closeMobileSheets();
      }
    }
  );

  const animate = (now: number): void => {
    if (disposed) {
      return;
    }
    rafId = requestAnimationFrame(animate);
    perfMonitor.beginFrame(now);
    const dtSec = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
    const simDtSec = state.paused ? 0 : dtSec;
    lastFrameTime = now;

    if (!state.paused) {
      const scaleConfig = TIME_SCALES[state.timeScale];
      const dtDays = scaleConfig.baseDaysPerSecond * state.speedMultiplier * dtSec;
      state.daysElapsed += dtDays;

      const outcome = createEmptyStepOutcome();
      advanceOrbitalAndClimateStep(
        state,
        dtDays,
        scaleConfig.isFastForward,
        simDtSec,
        outcome
      );
      dispatchStepOutcome(state, outcome, coordinator);

      const hillDt = scaleConfig.isFastForward
        ? Math.min(dtDays, 480 * dtSec)
        : dtDays;
      advanceBinaryHillStep(
        state,
        hillDt,
        dtDays / PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS,
        coordinator.handleCollision,
        coordinator.handleRocheDisintegration
      );

      sceneCtx.earthMesh.getWorldPosition(earthWorldScratch);
      const moonPos = sceneCtx.moonMesh.visible
        ? sceneCtx.moonMesh.getWorldPosition(moonWorldScratch)
        : null;
      state.asteroidsDeflected += stepAsteroidBelt(
        asteroidBelt,
        state,
        dtDays,
        earthWorldScratch,
        moonPos,
        simDtSec
      );
      asteroidsVisual.sync(asteroidBelt);
      const asteroidRes = stepAsteroidImpact(state, dtSec, dtDays);
      if (asteroidRes.impactedNow) {
        coordinator.syncCraterSurfaceCoords();
        syncClimateButtons(ClimateScenario.Winter);
        if (state.timeScale === TimeScale.Days || state.timeScale === TimeScale.Months) {
          state.timeScale = TimeScale.Years;
          state.speedMultiplier = 1.2;
          syncTimeControls(state);
        }
        syncEarthClimateVisuals(sceneCtx, state, true);
        coordinator.refreshTelemetry();
        audio.playImpact('medium');
        showToast(
          'Impacto tipo Chicxulub (10 km): nube global de hollín y extinción parcial; observa la recuperación en décadas.',
          ToastVariant.Warn
        );
      }
      syncEarthClimateVisuals(sceneCtx, state);
    }

    stepCollisionDebris(collisionEffects, state, simDtSec);
    coordinator.handleSupernovaStepResult(stepSupernova(state, simDtSec));
    const stormRes = stepSolarStorm(state, simDtSec);
    if (stormRes.hitEarthNow) {
      if (state.solarStorm.unshieldedImpact) {
        state.collision.shake = Math.max(state.collision.shake, 0.35);
        syncEarthClimateVisuals(sceneCtx, state, true);
        coordinator.refreshTelemetry();
        audio.playImpact('medium');
        showToast(
          'Impacto solar sin magnetosfera: la CME arranca atmósfera y dispara radiación letal en superficie.',
          ToastVariant.Danger
        );
      } else {
        audio.playAuroraShimmer();
        showToast(
          'La tormenta solar alcanzó la Tierra: la magnetosfera la desvía y enciende auroras boreales.',
          ToastVariant.Info
        );
      }
    }
    if (stormRes.finishedNow) {
      syncSolarStormButton(false);
      coordinator.refreshTelemetry();
      showToast(
        state.solarStorm.unshieldedImpact
          ? 'La tormenta solar concluyó dejando erosión atmosférica y daño por radiación.'
          : 'La tormenta solar concluyó sin alterar las órbitas.',
        state.solarStorm.unshieldedImpact ? ToastVariant.Warn : ToastVariant.Info
      );
    }
    updateSceneTransforms(sceneCtx, state, simDtSec, dtSec);
    const iceRes = stepIceComet(state, simDtSec);
    if (iceRes.impactedNow) {
      state.collision.shake = Math.max(state.collision.shake, 0.2);
      syncEarthClimateVisuals(sceneCtx, state, true);
      coordinator.refreshTelemetry();
      audio.playImpact('light');
      const inv = state.climate.waterInventory;
      if (isAtmosphereVacuum(state)) {
        showToast(
          'Cometa de hielo impactó (+agua), pero sin atmósfera se sublimará al vacío.',
          ToastVariant.Warn,
          'ice_comet'
        );
      } else if (inv >= 1.85) {
        showToast(
          'Mundo Oceánico (200% agua): los continentes quedaron cubiertos; calienta el planeta para evaporar el exceso.',
          ToastVariant.Info,
          'ice_comet'
        );
      } else if (inv > 1.05) {
        showToast(
          `Cometa de hielo impactó: exceso hídrico (${Math.round(inv * 100)}%) inundando continentes.`,
          ToastVariant.Info,
          'ice_comet'
        );
      } else {
        showToast(
          `Cometa de hielo impactó: reserva de agua al ${Math.round(inv * 100)}%.`,
          ToastVariant.Info,
          'ice_comet'
        );
      }
    }
    visuals.updateAll(state, simDtSec);
    if (titleScreen.isOpen()) {
      state.cam.yaw += dtSec * 0.06;
    }
    updateCameraTransform(sceneCtx, state, dtSec);
    perfMonitor.beginGpuPass();
    postProcessing.render();
    perfMonitor.endGpuPass();
    updateLabelsOverlay(
      labelsOverlay,
      sceneCtx,
      collisionEffects,
      visuals.byId.asteroidImpact,
      state
    );

    uiAccumSec += dtSec;
    skyAccumSec += dtSec;
    if (uiAccumSec >= UI_REFRESH_INTERVAL_SEC) {
      uiAccumSec %= UI_REFRESH_INTERVAL_SEC;
      skyAccumSec = 0;
      coordinator.refreshTelemetry();
    } else if (
      skyAccumSec >= SKY_REFRESH_INTERVAL_SEC &&
      !skyTabPanel.classList.contains('hidden') &&
      (window.innerWidth >= 1024 || !rightPanel.classList.contains('hidden')) &&
      needsFastSkyRefresh(state)
    ) {
      skyAccumSec %= SKY_REFRESH_INTERVAL_SEC;
      renderSkyPreview(skyCanvas, state, computeTelemetrySnapshot(state));
    }
    perfMonitor.endFrame();
  };

  coordinator.rebuildSolarOrbit(1.0);
  syncTimeControls(state);
  syncMoonDistanceUI(state.initialDistanceDL);
  syncMoonMassUI(state.moonMassMultiplier);
  syncMoonControlsLock(state);
  syncPhysicsSliders(state);
  syncEarthScale(sceneCtx, state);
  coordinator.rebuildBinaryOrbit();
  coordinator.selectCameraMode(CameraMode.Earth);
  state.cam.lockToSun = false;
  syncSunLockButton(false);
  syncSolarDistanceBounds(false);
  syncEventButtons(state);
  visuals.clearAll();
  syncLabelsButton(state.showLabels);
  syncOrbitLinesUI(state.orbitLines);
  syncPerfButton(showPerf);
  syncBloomButton(postProcessing.isEnabled());
  syncAudioButton(audio.isEnabled());
  syncMobileFocusUI(state.selectedPlanetName);
  perfMonitor.setVisible(showPerf);
  syncEarthClimateVisuals(sceneCtx, state);
  coordinator.refreshTelemetry();

  lastFrameTime = performance.now();
  rafId = requestAnimationFrame(animate);

  return () => {
    if (disposed) {
      return;
    }
    disposed = true;
    cancelAnimationFrame(rafId);
    exitConfirmModal.dispose();
    titleScreen.dispose();
    tour.dispose();
    audio.dispose();
    controlsHandle.dispose();
    unbindCamera();
    visualAbortController.abort();
    visuals.disposeAll();
    asteroidsVisual.dispose();
    clearCollisionDebris(sceneCtx, collisionEffects, state);
    labelsOverlay.container.innerHTML = '';
    postProcessing.dispose();
    sceneCtx.dispose();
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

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
import { TIME_SCALES } from './config/catalogs';
import { PHYSICS_CONSTANTS } from './config/constants';
import {
  CameraMode,
  ClimateScenario,
  OrbitStatus,
  TimeScale,
  ToastVariant
} from './config/enums';
import {
  createInitialAsteroidBelt,
  resetAsteroidBelt,
  stepAsteroidBelt
} from './physics/asteroidBelt';
import { stepAsteroidImpact } from './physics/asteroidImpact';
import {
  applySecularTidalCircularization,
  stepBinaryHillRK4
} from './physics/binaryOrbit';
import { stepClimateAndLife, stepIceComet } from './physics/climateEngine';
import { stepCometRK4 } from './physics/comet';
import { stepIntruderStarRK4 } from './physics/intruderStar';
import { computeTelemetrySnapshot } from './physics/orbitalMath';
import { stepSolarEvolution } from './physics/solarEvolution';
import { stepSolarOrbitRK4 } from './physics/solarOrbit';
import { stepSolarPlanetsPhysics } from './physics/solarPlanetsPhysics';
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
  syncBloomButton,
  syncClimateButtons,
  syncEventButtons,
  syncIntruderButton,
  syncLabelsButton,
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
import { createPerfMonitor } from './ui/perfMonitor';
import { showToast } from './ui/toast';

function bootstrap(): () => void {
  const container = requireElement('canvas-container');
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
  const visuals = createVisualLayerRegistry({
    asteroidImpact: asteroidVisuals,
    solarStorm: solarStormVisuals,
    supernova: supernovaVisuals,
    comet: cometVisuals,
    iceComet: iceCometVisuals
  });
  const collisionEffects = createCollisionEffectsState();
  const perfMonitor = createPerfMonitor(sceneCtx.renderer);
  const postProcessing = createPostProcessing(sceneCtx, true);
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
    triggerIceCometVisual: iceCometVisuals.triggerImpact,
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
    }
  });

  const unbindCamera = bindCameraInputs(sceneCtx, state, (name) =>
    coordinator.selectPlanet(name)
  );
  const unbindControls = bindControls(coordinator.controlActions);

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

      const sunResult = stepSolarEvolution(state, dtDays);
      if (sunResult.phaseChangedTo) {
        coordinator.announceSolarPhase(sunResult.phaseChangedTo);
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
        coordinator.handleEarthEngulfed();
      } else if (solarResult.escapedNow) {
        showToast(
          'La Tierra salió de la órbita solar y se aleja al espacio interestelar.',
          ToastVariant.Danger
        );
      }

      stepClimateAndLife(state, dtDays, scaleConfig.isFastForward, simDtSec);
      const cometRes = stepCometRK4(state, dtDays);
      if (cometRes.perihelionNow) {
        showToast(
          `El cometa alcanzó su perihelio (${state.comet.minSunDistanceAU.toFixed(2)} UA): su cola azul apunta contra el Sol, no hacia atrás.`,
          ToastVariant.Info
        );
      }
      if (cometRes.meteorShowerNow) {
        showToast(
          'Lluvia de meteoros activa: abre la pestaña Cielo para ver los fragmentos cruzar la atmósfera.',
          ToastVariant.Info
        );
      }
      coordinator.announcePlanetEvents(stepSolarPlanetsPhysics(state, dtDays));

      if (!state.solar.engulfed && state.status !== OrbitStatus.Collided) {
        applySecularTidalCircularization(
          state,
          dtDays / PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS
        );
        const hillDt = scaleConfig.isFastForward
          ? Math.min(dtDays, 480 * dtSec)
          : dtDays;
        const hillResult = stepBinaryHillRK4(state, hillDt);
        if (hillResult.collided) {
          coordinator.handleCollision(hillResult.impactVelocityKmPerDay);
        } else if (hillResult.rupturedNow) {
          showToast('La Luna escapó de la Esfera de Hill.', ToastVariant.Danger);
        }
      }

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
        showToast(
          'Impacto tipo Chicxulub (10 km): nube global de hollín y extinción parcial; observa la recuperación en décadas.',
          ToastVariant.Warn
        );
      }
      syncEarthClimateVisuals(sceneCtx, state);
    }

    stepCollisionDebris(collisionEffects, state, simDtSec);
    const snRes = stepSupernova(state, simDtSec);
    if (snRes.detonatedNow) {
      showToast(
        'Detonación: la masa solar cayó a 0.22 M☉ y los planetas sobrevivientes inician su escape hiperbólico.',
        ToastVariant.Danger
      );
    }
    for (const planetName of snRes.vaporizedPlanetsNow) {
      showToast(`La onda de supernova vaporizó a ${planetName}.`, ToastVariant.Danger);
    }
    if (snRes.earthHitNow) {
      syncEarthClimateVisuals(sceneCtx, state, true);
      showToast(
        'La onda impactó la Tierra: océanos y atmósfera evaporados; escapa junto a la Luna hacia el frío interestelar.',
        ToastVariant.Danger
      );
    }
    if (snRes.becamePulsarNow) {
      coordinator.refreshTelemetry();
      showToast(
        'En el centro permanece un Púlsar (0.22 M☉) girando con haces polares y nebulosa remanente.',
        ToastVariant.Info
      );
    }
    const stormRes = stepSolarStorm(state, simDtSec);
    if (stormRes.hitEarthNow) {
      if (state.solarStorm.unshieldedImpact) {
        state.collision.shake = Math.max(state.collision.shake, 0.35);
        syncEarthClimateVisuals(sceneCtx, state, true);
        coordinator.refreshTelemetry();
        showToast(
          'Impacto solar sin magnetosfera: la CME arranca atmósfera y dispara radiación letal en superficie.',
          ToastVariant.Danger
        );
      } else {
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
      const inv = state.climate.waterInventory;
      if (!state.atmosphereEnabled || state.climate.atmosphere < 0.08) {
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
    updateCameraTransform(sceneCtx, state, dtSec);
    perfMonitor.beginGpuPass();
    postProcessing.render();
    perfMonitor.endGpuPass();
    updateLabelsOverlay(labelsOverlay, sceneCtx, collisionEffects, asteroidVisuals, state);

    uiAccumSec += dtSec;
    skyAccumSec += dtSec;
    if (uiAccumSec >= UI_REFRESH_INTERVAL_SEC) {
      uiAccumSec %= UI_REFRESH_INTERVAL_SEC;
      skyAccumSec = 0;
      coordinator.refreshTelemetry();
    } else if (
      skyAccumSec >= SKY_REFRESH_INTERVAL_SEC &&
      !skyTabPanel.classList.contains('hidden') &&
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
    unbindControls();
    unbindCamera();
    visualAbortController.abort();
    visuals.disposeAll();
    asteroidsVisual.dispose();
    clearCollisionDebris(sceneCtx, collisionEffects, state);
    labelsOverlay.container.innerHTML = '';
    postProcessing.dispose();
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

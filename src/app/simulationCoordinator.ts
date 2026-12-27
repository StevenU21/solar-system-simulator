import {
  BODY_PRESETS,
  CAMERA_PRESETS,
  CLIMATE_SCENARIOS
} from '../config/catalogs';
import { VISUAL_SCALES } from '../config/constants';
import {
  CameraMode,
  OrbitStatus,
  SolarPhase,
  TelemetryTab,
  ToastVariant
} from '../config/enums';
import {
  resetBinaryOrbit,
  setCollisionCourseVelocity
} from '../physics/binaryOrbit';
import {
  deliverIceCometWater,
  getTargetBaseAtmosphereAtm,
  recordClimateHistoryPoint
} from '../physics/climateEngine';
import {
  computeTelemetrySnapshot,
  getCollisionLimitKm
} from '../physics/orbitalMath';
import {
  applySolarEscapeImpulse,
  resetSolarOrbit
} from '../physics/solarOrbit';
import {
  ejectSolarPlanet,
  repositionSolarPlanet,
  resetSingleSolarPlanet,
  setSolarPlanetMassMultiplier,
  stepSolarPlanetsPhysics
} from '../physics/solarPlanetsPhysics';
import { renderClimateChart } from '../rendering/climateChart';
import { clearCollisionDebris } from '../rendering/collisionEffects';
import { triggerIceCometImpactVisual } from '../rendering/iceCometVisuals';
import {
  clearBinaryTrails,
  clearHelioTrail,
  clearTrailBuffer,
  syncEarthScale
} from '../rendering/sceneSetup';
import { syncEarthClimateVisuals } from '../rendering/sceneSync';
import { renderSkyPreview } from '../rendering/skyCanvas';
import {
  ControlActions,
  syncActiveExperiment,
  syncBloomButton,
  syncCameraButtons,
  syncClimateButtons,
  syncEarthProtectionButtons,
  syncLabelsButton,
  syncMoonDistanceUI,
  syncMoonMassUI,
  syncOrbitLinesUI,
  syncPerfButton,
  syncPhysicsSliders,
  syncPlayPauseButton,
  syncSunDistanceUI,
  syncSunLockButton
} from '../ui/controlsBinder';
import { requireElement } from '../ui/dom';
import { syncPlanetInspectorControls } from '../ui/telemetry/planetInspector';
import { renderTelemetry, syncSimulationStatusBadge } from '../ui/telemetryView';
import { showToast } from '../ui/toast';
import {
  CoordinatorCore,
  CoordinatorDeps,
  createScenarioHandlers,
  ScenarioHandlers
} from './scenarioHandlers';
import { createTimeJumpAndReset } from './timeJumpAndReset';

export type { CoordinatorDeps } from './scenarioHandlers';

export interface SimulationCoordinator {
  refreshTelemetry: () => void;
  announceSolarPhase: (phase: SolarPhase) => void;
  announcePlanetEvents: (events: ReturnType<typeof stepSolarPlanetsPhysics>) => void;
  handleEarthEngulfed: () => void;
  handleCollision: (impactVelocityKmPerDay: number) => void;
  syncCraterSurfaceCoords: () => void;
  rebuildSolarOrbit: (au: number) => void;
  rebuildBinaryOrbit: () => void;
  selectCameraMode: (mode: CameraMode) => void;
  selectPlanet: (planetName: string | null) => void;
  controlActions: ControlActions;
}

export function createSimulationCoordinator(
  deps: CoordinatorDeps
): SimulationCoordinator {
  const {
    state,
    sceneCtx,
    iceCometVisuals,
    collisionEffects,
    perfMonitor,
    postProcessing,
    getShowPerf,
    setShowPerf
  } = deps;

  let scenarios: ScenarioHandlers | null = null;

  const refreshTelemetry = (): void => {
    renderTelemetry(state, computeTelemetrySnapshot(state));
  };

  const clearExperimentHighlight = (): void => {
    if (state.activeExperimentId !== null) {
      state.activeExperimentId = null;
      syncActiveExperiment(null);
    }
  };

  const selectCameraMode = (mode: CameraMode): void => {
    state.selectedPlanetName = null;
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
    refreshTelemetry();
  };

  const selectPlanet = (planetName: string | null): void => {
    if (planetName === null) {
      selectCameraMode(CameraMode.Earth);
      return;
    }
    const entity = sceneCtx.planets.find((item) => item.config.name === planetName);
    const body = state.solarPlanets.find((item) => item.name === planetName);
    if (!entity || !body) {
      return;
    }
    if (body.engulfed) {
      showToast(`${planetName} fue engullido por el Sol.`, ToastVariant.Warn);
      return;
    }
    state.selectedPlanetName = planetName;
    state.cam.lockToSun = false;
    syncSunLockButton(false);
    state.cam.targetDistance = Math.max(10, entity.config.visualRadius * 4.4);
    syncPlanetInspectorControls(state);
    refreshTelemetry();
    showToast(`Enfocando ${planetName}. Pulsa 1 para volver a la Tierra.`, ToastVariant.Info);
  };

  const rebuildBinaryOrbit = (): void => {
    clearCollisionDebris(sceneCtx, collisionEffects, state);
    clearBinaryTrails(sceneCtx);
    const result = resetBinaryOrbit(state);
    if (result.collided) {
      scenarios?.handleCollision(result.impactVelocityKmPerDay);
    }
  };

  const rebuildSolarOrbit = (au: number): void => {
    resetSolarOrbit(state, au);
    clearHelioTrail(sceneCtx);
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

  const core: CoordinatorCore = {
    deps,
    refreshTelemetry,
    clearExperimentHighlight,
    selectCameraMode,
    rebuildBinaryOrbit,
    rebuildSolarOrbit,
    syncCraterSurfaceCoords
  };

  const resolvedScenarios = createScenarioHandlers(core);
  scenarios = resolvedScenarios;
  const lifecycle = createTimeJumpAndReset(core, resolvedScenarios);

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

  const controlActions: ControlActions = {
    onRunExperiment: lifecycle.runExperiment,

    onChangeMoonDistance: (distanceDL) => {
      clearExperimentHighlight();
      state.initialDistanceDL = distanceDL;
      syncMoonDistanceUI(distanceDL);
      rebuildBinaryOrbit();
      refreshTelemetry();
    },

    onChangeMoonMass: (massMultiplier) => {
      clearExperimentHighlight();
      state.moonMassMultiplier = massMultiplier;
      state.moonRadiusMultiplier = Math.pow(massMultiplier, 0.305);
      syncMoonMassUI(massMultiplier);
      syncEarthScale(sceneCtx, state);
      const currentDistKm = Math.hypot(state.rel.x, state.rel.y, state.rel.z);
      if (state.status !== OrbitStatus.Collided && currentDistKm <= getCollisionLimitKm(state)) {
        resolvedScenarios.handleCollision(Math.hypot(state.rel.vx, state.rel.vy, state.rel.vz));
      }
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
        resolvedScenarios.handleCollision(Math.hypot(state.rel.vx, state.rel.vy, state.rel.vz));
      }
      refreshTelemetry();
    },

    onChangeEarthRotation: (multiplier) => {
      clearExperimentHighlight();
      state.earthRotationMultiplier = multiplier;
      syncPhysicsSliders(state);
      syncEarthScale(sceneCtx, state);
      refreshTelemetry();
    },

    onToggleAtmosphere: () => {
      if (state.solar.engulfed) {
        showToast('La Tierra fue engullida por el Sol.', ToastVariant.Warn);
        return;
      }
      clearExperimentHighlight();
      const isCurrentlyAirless =
        !state.atmosphereEnabled || state.climate.atmosphere < 0.08;
      if (isCurrentlyAirless) {
        state.atmosphereEnabled = true;
        state.climate.solarAtmoRetention = 1.0;
        state.climate.atmosphere = getTargetBaseAtmosphereAtm(state);
        state.climate.lastTextureAtmo = -1;
        state.climate.lastTextureWater = -1;
        recordClimateHistoryPoint(state, true);
        showToast(
          state.magneticFieldEnabled
            ? 'Atmósfera restaurada al 100%: la presión vuelve y el clima comienza a estabilizarse.'
            : 'Atmósfera restaurada al 100%: sin campo magnético el viento solar volverá a erosionarla.',
          ToastVariant.Info
        );
      } else {
        state.atmosphereEnabled = false;
        state.climate.atmosphere = 0;
        state.climate.lastTextureAtmo = -1;
        state.climate.lastTextureWater = -1;
        recordClimateHistoryPoint(state, true);
        showToast(
          'Atmósfera arrancada a 0.00 atm: observa cómo se enfría el planeta y desaparecen los océanos.',
          ToastVariant.Warn
        );
      }
      syncEarthProtectionButtons(state);
      syncEarthClimateVisuals(sceneCtx, state);
      refreshTelemetry();
    },

    onToggleMagneticField: () => {
      clearExperimentHighlight();
      state.magneticFieldEnabled = !state.magneticFieldEnabled;
      syncEarthProtectionButtons(state);
      refreshTelemetry();
      showToast(
        state.magneticFieldEnabled
          ? 'Campo magnético reactivado: la magnetosfera vuelve a proteger la Tierra.'
          : 'Campo magnético desactivado: el viento solar erosiona la atmósfera y las tormentas solares impactarán directo.',
        state.magneticFieldEnabled ? ToastVariant.Info : ToastVariant.Warn
      );
    },

    onLaunchIceComet: () => {
      if (state.solar.engulfed) {
        showToast('La Tierra fue engullida por el Sol.', ToastVariant.Warn);
        return;
      }
      clearExperimentHighlight();
      const res = deliverIceCometWater(state, 0.42);
      triggerIceCometImpactVisual(iceCometVisuals);
      state.collision.shake = Math.max(state.collision.shake, 0.16);
      syncEarthClimateVisuals(sceneCtx, state);
      refreshTelemetry();
      if (!state.atmosphereEnabled || state.climate.atmosphere < 0.08) {
        showToast(
          'Cometa de hielo impactó (+agua), pero sin atmósfera se sublimará al vacío.',
          ToastVariant.Warn,
          'ice_comet'
        );
      } else if (res.nextInventory >= 1.85) {
        showToast(
          'Mundo Oceánico (200% agua): los continentes quedaron cubiertos; calienta el planeta para evaporar el exceso.',
          ToastVariant.Info,
          'ice_comet'
        );
      } else if (res.nextInventory > 1.05) {
        showToast(
          `Cometa de hielo impactó: exceso hídrico (${Math.round(res.nextInventory * 100)}%) inundando continentes.`,
          ToastVariant.Info,
          'ice_comet'
        );
      } else {
        showToast(
          `Cometa de hielo impactó: reserva de agua al ${Math.round(res.nextInventory * 100)}%.`,
          ToastVariant.Info,
          'ice_comet'
        );
      }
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

    onResetPhysics: lifecycle.resetSimulation,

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

    onStartSolarDeath: resolvedScenarios.startSolarDeath,
    onTriggerSupernova: resolvedScenarios.triggerSupernova,
    onLaunchIntruderStar: resolvedScenarios.launchIntruderStar,
    onCollapseBlackHole: resolvedScenarios.collapseBlackHole,
    onLaunchDinoAsteroid: resolvedScenarios.launchDinoAsteroid,
    onLaunchSolarStorm: resolvedScenarios.launchSolarStorm,
    onLaunchGiantComet: resolvedScenarios.launchGiantComet,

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

    onJumpDecade: lifecycle.jumpDecade,
    onResetSimulation: lifecycle.resetSimulation,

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

    onToggleOrbitLines: () => {
      const anyVisible =
        state.orbitLines.earth ||
        state.orbitLines.moon ||
        state.orbitLines.planets ||
        state.orbitLines.guides;
      const next = !anyVisible;
      state.orbitLines.earth = next;
      state.orbitLines.moon = next;
      state.orbitLines.planets = next;
      state.orbitLines.guides = next;
      syncOrbitLinesUI(state.orbitLines);
      showToast(
        next ? 'Todas las líneas orbitales visibles.' : 'Todas las líneas orbitales ocultas.',
        ToastVariant.Info
      );
    },

    onToggleOrbitLineGroup: (group) => {
      state.orbitLines[group] = !state.orbitLines[group];
      syncOrbitLinesUI(state.orbitLines);
    },

    onToggleCleanFastTrails: () => {
      state.orbitLines.cleanFastTrails = !state.orbitLines.cleanFastTrails;
      syncOrbitLinesUI(state.orbitLines);
      showToast(
        state.orbitLines.cleanFastTrails
          ? 'Corrección de estelas en cámara rápida activada.'
          : 'Estelas sin filtro en cámara rápida.',
        ToastVariant.Info
      );
    },

    onSelectPlanet: selectPlanet,

    onChangePlanetDistance: (au) => {
      const name = state.selectedPlanetName;
      if (!name) {
        return;
      }
      if (repositionSolarPlanet(state, name, au)) {
        const entity = sceneCtx.planets.find((item) => item.config.name === name);
        if (entity?.trail) {
          clearTrailBuffer(entity.trail);
        }
        refreshTelemetry();
      }
    },

    onChangePlanetMass: (multiplier) => {
      const name = state.selectedPlanetName;
      if (!name) {
        return;
      }
      if (setSolarPlanetMassMultiplier(state, name, multiplier)) {
        refreshTelemetry();
      }
    },

    onEjectSelectedPlanet: () => {
      const name = state.selectedPlanetName;
      if (!name) {
        return;
      }
      if (ejectSolarPlanet(state, name)) {
        refreshTelemetry();
        showToast(
          `Impulso hiperbólico aplicado: ${name} abandona el Sistema Solar.`,
          ToastVariant.Danger
        );
      }
    },

    onResetSelectedPlanet: () => {
      const name = state.selectedPlanetName;
      if (!name) {
        return;
      }
      if (resetSingleSolarPlanet(state, name)) {
        const entity = sceneCtx.planets.find((item) => item.config.name === name);
        if (entity?.trail) {
          clearTrailBuffer(entity.trail);
        }
        syncPlanetInspectorControls(state);
        refreshTelemetry();
        showToast(`${name} restaurado a su órbita original.`, ToastVariant.Info);
      }
    },

    onTogglePerf: () => {
      const next = !getShowPerf();
      setShowPerf(next);
      perfMonitor.setVisible(next);
      syncPerfButton(next);
    },

    onToggleBloom: () => {
      const next = !postProcessing.isEnabled();
      postProcessing.setEnabled(next);
      syncBloomButton(next);
      showToast(
        next ? 'Bloom cinematográfico activado.' : 'Bloom desactivado (modo ligero).',
        ToastVariant.Info
      );
    }
  };

  return {
    refreshTelemetry,
    announceSolarPhase: resolvedScenarios.announceSolarPhase,
    announcePlanetEvents: resolvedScenarios.announcePlanetEvents,
    handleEarthEngulfed: resolvedScenarios.handleEarthEngulfed,
    handleCollision: resolvedScenarios.handleCollision,
    syncCraterSurfaceCoords,
    rebuildSolarOrbit,
    rebuildBinaryOrbit,
    selectCameraMode,
    selectPlanet,
    controlActions
  };
}

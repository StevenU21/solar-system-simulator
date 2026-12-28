import {
  ALPHA_CEN_A_BODY_NAME,
  ALPHA_CEN_B_BODY_NAME,
  BODY_PRESETS,
  CAMERA_PRESETS,
  CLIMATE_SCENARIOS,
  isDistantStarName,
  PROXIMA_BODY_NAME,
  SUN_BODY_NAME
} from '../config/catalogs';
import { VISUAL_SCALES } from '../config/constants';
import {
  CameraMode,
  OrbitStatus,
  SolarPhase,
  ToastVariant
} from '../config/enums';
import {
  resetBinaryOrbit,
  setCollisionCourseVelocity
} from '../physics/binaryOrbit';
import {
  completeIceCometNow,
  getTargetBaseAtmosphereAtm,
  isAtmosphereVacuum,
  launchIceComet,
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
import { clearCollisionDebris } from '../rendering/collisionEffects';
import {
  clearBinaryTrails,
  clearHelioTrail,
  clearTrailBuffer,
  syncEarthScale
} from '../rendering/sceneSetup';
import {
  invalidateEarthTextureCache,
  syncEarthClimateVisuals
} from '../rendering/sceneSync';
import {
  ControlActions,
  syncActiveExperiment,
  syncAudioButton,
  syncBloomButton,
  syncCameraButtons,
  syncClimateButtons,
  syncEarthProtectionButtons,
  syncLabelsButton,
  syncMobileFocusUI,
  syncMoonControlsLock,
  syncMoonDistanceUI,
  syncMoonMassUI,
  syncOrbitLinesUI,
  syncPerfButton,
  syncPhysicsSliders,
  syncPlayPauseButton,
  syncSunDistanceUI,
  syncSunLockButton
} from '../ui/controlsBinder';
import { syncPlanetInspectorControls } from '../ui/telemetry/planetInspector';
import { renderTelemetry, syncSimulationStatusBadge } from '../ui/telemetryView';
import { showToast } from '../ui/toast';
import { SupernovaStepResult } from '../types/simulation';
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
  announceAlphaCentauriPhase: (phase: SolarPhase) => void;
  announcePlanetEvents: (events: ReturnType<typeof stepSolarPlanetsPhysics>) => void;
  handleEarthEngulfed: () => void;
  handleCollision: (impactVelocityKmPerDay: number) => void;
  handleRocheDisintegration: (orbitalVelocityKmPerDay: number) => void;
  handleSupernovaStepResult: (res: SupernovaStepResult) => void;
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
    visuals,
    collisionEffects,
    perfMonitor,
    postProcessing,
    getShowPerf,
    setShowPerf,
    audio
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

  const getReturnToEarthHint = (): string =>
    window.innerWidth < 1024
      ? 'Toca ← Tierra para volver.'
      : 'Pulsa 1 para volver a la Tierra.';

  const selectCameraMode = (mode: CameraMode): void => {
    const wasDistantStar = isDistantStarName(state.selectedPlanetName);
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
    syncMobileFocusUI(null);
    if (wasDistantStar) {
      syncEarthClimateVisuals(sceneCtx, state, true);
    }
    audio?.playCameraSwoosh();
    refreshTelemetry();
  };

  const selectPlanet = (planetName: string | null): void => {
    if (planetName === null) {
      selectCameraMode(CameraMode.Earth);
      return;
    }
    const wasDistantStar = isDistantStarName(state.selectedPlanetName);
    if (
      planetName === ALPHA_CEN_A_BODY_NAME ||
      planetName === ALPHA_CEN_B_BODY_NAME
    ) {
      const wasAlpha =
        state.selectedPlanetName === ALPHA_CEN_A_BODY_NAME ||
        state.selectedPlanetName === ALPHA_CEN_B_BODY_NAME;
      state.selectedPlanetName = planetName;
      state.cam.lockToSun = false;
      syncSunLockButton(false);
      if (!wasAlpha) {
        const p = sceneCtx.deepSpace.alphaCenBarycenterPos;
        state.cam.yaw = Math.atan2(p.x, p.z) + 0.35;
        state.cam.pitch = 0.36;
        state.cam.targetDistance = 96;
      } else {
        state.cam.targetDistance = Math.min(state.cam.targetDistance, 56);
      }
      syncMobileFocusUI(planetName);
      audio?.playCameraSwoosh();
      refreshTelemetry();
      showToast(
        `Enfocando ${planetName} (4.37 al). Sistema binario de 79.9 años; acelera a Años/s para ver su órbita. ${getReturnToEarthHint()}`,
        ToastVariant.Info
      );
      return;
    }
    if (planetName === PROXIMA_BODY_NAME) {
      state.selectedPlanetName = PROXIMA_BODY_NAME;
      state.cam.lockToSun = false;
      syncSunLockButton(false);
      const p = sceneCtx.deepSpace.proximaWorldPos;
      state.cam.yaw = Math.atan2(p.x, p.z) + 0.24;
      state.cam.pitch = 0.16;
      state.cam.targetDistance = 22;
      syncMobileFocusUI(PROXIMA_BODY_NAME);
      audio?.playCameraSwoosh();
      refreshTelemetry();
      showToast(
        `Enfocando Próxima Centauri (4.24 al). Mira el fondo para ver nuestro Sistema Solar. ${getReturnToEarthHint()}`,
        ToastVariant.Info
      );
      return;
    }
    if (planetName === SUN_BODY_NAME) {
      state.selectedPlanetName = SUN_BODY_NAME;
      state.cam.lockToSun = false;
      syncSunLockButton(false);
      if (state.sun.phase === SolarPhase.BlackHole) {
        state.cam.targetDistance = 26;
      } else if (state.sun.phase === SolarPhase.NeutronStar) {
        state.cam.targetDistance = 32;
      } else if (state.sun.phase === SolarPhase.WhiteDwarf) {
        state.cam.targetDistance = 18;
      } else {
        state.cam.targetDistance = Math.max(
          24,
          state.sun.visualRadiusAU * VISUAL_SCALES.AU_TO_UNITS * 3.2
        );
      }
      if (wasDistantStar) {
        syncEarthClimateVisuals(sceneCtx, state, true);
      }
      syncMobileFocusUI(SUN_BODY_NAME);
      audio?.playCameraSwoosh();
      refreshTelemetry();
      showToast(`Enfocando el Sol. ${getReturnToEarthHint()}`, ToastVariant.Info);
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
    if (wasDistantStar) {
      syncEarthClimateVisuals(sceneCtx, state, true);
    }
    syncPlanetInspectorControls(state);
    syncMobileFocusUI(planetName);
    audio?.playCameraSwoosh();
    refreshTelemetry();
    showToast(`Enfocando ${planetName}. ${getReturnToEarthHint()}`, ToastVariant.Info);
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
    invalidateEarthTextureCache(sceneCtx);
  };

  const core: CoordinatorCore = {
    deps,
    refreshTelemetry,
    clearExperimentHighlight,
    selectCameraMode,
    selectPlanet,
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

  const checkImmediateMoonCollision = (): void => {
    const currentDistKm = Math.hypot(state.rel.x, state.rel.y, state.rel.z);
    if (state.status !== OrbitStatus.Collided && currentDistKm <= getCollisionLimitKm(state)) {
      resolvedScenarios.handleCollision(Math.hypot(state.rel.vx, state.rel.vy, state.rel.vz));
    }
  };

  const controlActions: ControlActions = {
    experiments: {
      run: (experimentId) => {
        audio?.playUiClick();
        lifecycle.runExperiment(experimentId);
      }
    },

    moon: {
      changeDistance: (distanceDL) => {
        if (state.status === OrbitStatus.Collided || state.solar.engulfed) {
          syncMoonDistanceUI(state.initialDistanceDL);
          syncMoonMassUI(state.moonMassMultiplier);
          syncMoonControlsLock(state);
          showToast(
            'La Luna ya fue destruida. Pulsa Restaurar para reiniciar el sistema.',
            ToastVariant.Warn,
            'moon_destroyed_lock'
          );
          return;
        }
        clearExperimentHighlight();
        state.initialDistanceDL = distanceDL;
        syncMoonDistanceUI(distanceDL);
        rebuildBinaryOrbit();
        refreshTelemetry();
      },
      changeMass: (massMultiplier) => {
        if (state.status === OrbitStatus.Collided || state.solar.engulfed) {
          syncMoonDistanceUI(state.initialDistanceDL);
          syncMoonMassUI(state.moonMassMultiplier);
          syncMoonControlsLock(state);
          showToast(
            'La Luna ya fue destruida. Pulsa Restaurar para reiniciar el sistema.',
            ToastVariant.Warn,
            'moon_destroyed_lock'
          );
          return;
        }
        clearExperimentHighlight();
        state.moonMassMultiplier = massMultiplier;
        state.moonRadiusMultiplier = Math.pow(massMultiplier, 0.305);
        syncMoonMassUI(massMultiplier);
        syncPhysicsSliders(state);
        syncEarthScale(sceneCtx, state);
        checkImmediateMoonCollision();
        refreshTelemetry();
      },
      launchCollisionCourse: () => {
        if (state.status === OrbitStatus.Collided || state.solar.engulfed) {
          syncMoonDistanceUI(state.initialDistanceDL);
          syncMoonMassUI(state.moonMassMultiplier);
          syncMoonControlsLock(state);
          showToast(
            'La Luna ya fue destruida. Pulsa Restaurar para reiniciar el sistema.',
            ToastVariant.Warn,
            'moon_destroyed_lock'
          );
          return;
        }
        clearExperimentHighlight();
        setCollisionCourseVelocity(state);
        state.paused = false;
        syncPlayPauseButton(false);
        syncSimulationStatusBadge(state);
        showToast(
          'Rumbo de colisión activado: la Tierra y la Luna en trayectoria de impacto.',
          ToastVariant.Danger
        );
      }
    },

    earth: {
      changeMass: (mass) => {
        clearExperimentHighlight();
        state.earthMass = mass;
        syncPhysicsSliders(state);
        refreshTelemetry();
      },
      changeRadius: (radius) => {
        clearExperimentHighlight();
        state.earthRadius = radius;
        syncPhysicsSliders(state);
        syncEarthScale(sceneCtx, state);
        checkImmediateMoonCollision();
        refreshTelemetry();
      },
      changeRotation: (multiplier) => {
        clearExperimentHighlight();
        state.earthRotationMultiplier = multiplier;
        syncPhysicsSliders(state);
        syncEarthScale(sceneCtx, state);
        refreshTelemetry();
      },
      toggleAtmosphere: () => {
        if (state.solar.engulfed) {
          showToast('La Tierra fue engullida por el Sol.', ToastVariant.Warn);
          return;
        }
        clearExperimentHighlight();
        if (isAtmosphereVacuum(state)) {
          state.atmosphereEnabled = true;
          state.climate.solarAtmoRetention = 1.0;
          state.climate.atmosphere = getTargetBaseAtmosphereAtm(state);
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
          recordClimateHistoryPoint(state, true);
          showToast(
            'Atmósfera arrancada a 0.00 atm: observa cómo se enfría el planeta y desaparecen los océanos.',
            ToastVariant.Warn
          );
        }
        syncEarthProtectionButtons(state);
        syncEarthClimateVisuals(sceneCtx, state, true);
        refreshTelemetry();
      },
      toggleMagneticField: () => {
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
      launchIceComet: () => {
        if (state.solar.engulfed) {
          showToast('La Tierra fue engullida por el Sol.', ToastVariant.Warn);
          return;
        }
        clearExperimentHighlight();
        if (state.iceComet.active && !state.iceComet.impacted) {
          completeIceCometNow(state);
        }
        launchIceComet(state);
        audio?.playUiClick();
        visuals.byId.iceComet.triggerImpact();
        syncEarthClimateVisuals(sceneCtx, state, true);
        refreshTelemetry();
        showToast(
          'Cometa de hielo en rumbo de impacto (+agua): observa el choque en 3D y en la pestaña Cielo.',
          ToastVariant.Info,
          'ice_comet'
        );
      },
      applyPreset: (presetId) => {
        clearExperimentHighlight();
        const preset = BODY_PRESETS[presetId];
        state.earthMass = preset.mass;
        state.earthRadius = preset.radius;
        syncPhysicsSliders(state);
        syncEarthScale(sceneCtx, state);
        checkImmediateMoonCollision();
        refreshTelemetry();
      },
      changeSunDistance: (au) => {
        clearExperimentHighlight();
        state.sunInitialDistanceAU = au;
        syncSunDistanceUI(au);
        rebuildSolarOrbit(au);
        refreshTelemetry();
      },
      ejectSolarOrbit: () => {
        clearExperimentHighlight();
        applySolarEscapeImpulse(state);
        showToast(
          'Impulso hiperbólico aplicado: la Tierra abandona la órbita solar.',
          ToastVariant.Danger
        );
      },
      selectClimateScenario: (scenario) => {
        clearExperimentHighlight();
        state.climate.event = scenario;
        state.climate.eventAgeYears = 0;
        syncClimateButtons(scenario);
        showToast(
          `Escenario climático: ${CLIMATE_SCENARIOS[scenario].label}. Usa +10a o acelera el tiempo para ver su evolución.`,
          ToastVariant.Info
        );
      }
    },

    events: {
      startSolarDeath: resolvedScenarios.startSolarDeath,
      startAlphaCentauriDeath: resolvedScenarios.startAlphaCentauriDeath,
      triggerSupernova: resolvedScenarios.triggerSupernova,
      launchIntruderStar: resolvedScenarios.launchIntruderStar,
      collapseBlackHole: resolvedScenarios.collapseBlackHole,
      launchDinoAsteroid: resolvedScenarios.launchDinoAsteroid,
      launchSolarStorm: resolvedScenarios.launchSolarStorm,
      launchGiantComet: resolvedScenarios.launchGiantComet
    },

    viewport: {
      selectCameraMode,
      toggleSunLock: handleToggleSunLock,
      togglePlayPause: () => {
        state.paused = !state.paused;
        syncPlayPauseButton(state.paused);
        syncSimulationStatusBadge(state);
      },
      changeTimeScale: (scale) => {
        state.timeScale = scale;
      },
      changeSpeed: (speed) => {
        state.speedMultiplier = speed;
      },
      jumpDecade: lifecycle.jumpDecade,
      resetSimulation: lifecycle.resetSimulation,
      selectTelemetryTab: () => {
        refreshTelemetry();
      },
      refreshTelemetry,
      toggleLabels: () => {
        state.showLabels = !state.showLabels;
        syncLabelsButton(state.showLabels);
      },
      toggleOrbitLines: () => {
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
      toggleOrbitLineGroup: (group) => {
        state.orbitLines[group] = !state.orbitLines[group];
        syncOrbitLinesUI(state.orbitLines);
      },
      toggleCleanFastTrails: () => {
        state.orbitLines.cleanFastTrails = !state.orbitLines.cleanFastTrails;
        syncOrbitLinesUI(state.orbitLines);
        showToast(
          state.orbitLines.cleanFastTrails
            ? 'Corrección de estelas en cámara rápida activada.'
            : 'Estelas sin filtro en cámara rápida.',
          ToastVariant.Info
        );
      },
      togglePerf: () => {
        const next = !getShowPerf();
        setShowPerf(next);
        perfMonitor.setVisible(next);
        syncPerfButton(next);
      },
      toggleBloom: () => {
        const next = !postProcessing.isEnabled();
        postProcessing.setEnabled(next);
        syncBloomButton(next);
        showToast(
          next ? 'Bloom cinematográfico activado.' : 'Bloom desactivado (modo ligero).',
          ToastVariant.Info
        );
      },
      toggleAudio: () => {
        if (!audio) {
          return;
        }
        const next = audio.toggle();
        syncAudioButton(next);
        if (next) {
          audio.playUiClick();
        }
        showToast(
          next ? 'Audio espacial activado.' : 'Audio espacial silenciado.',
          ToastVariant.Info
        );
      }
    },

    planetInspector: {
      select: selectPlanet,
      changeDistance: (au) => {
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
      changeMass: (multiplier) => {
        const name = state.selectedPlanetName;
        if (!name) {
          return;
        }
        if (setSolarPlanetMassMultiplier(state, name, multiplier)) {
          refreshTelemetry();
        }
      },
      eject: () => {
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
      reset: () => {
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
      }
    }
  };

  return {
    refreshTelemetry,
    announceSolarPhase: resolvedScenarios.announceSolarPhase,
    announceAlphaCentauriPhase: resolvedScenarios.announceAlphaCentauriPhase,
    announcePlanetEvents: resolvedScenarios.announcePlanetEvents,
    handleEarthEngulfed: resolvedScenarios.handleEarthEngulfed,
    handleCollision: resolvedScenarios.handleCollision,
    handleRocheDisintegration: resolvedScenarios.handleRocheDisintegration,
    handleSupernovaStepResult: resolvedScenarios.handleSupernovaStepResult,
    syncCraterSurfaceCoords,
    rebuildSolarOrbit,
    rebuildBinaryOrbit,
    selectCameraMode,
    selectPlanet,
    controlActions
  };
}

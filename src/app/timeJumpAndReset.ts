import { EXPERIMENTS } from '../config/catalogs';
import { PHYSICS_CONSTANTS } from '../config/constants';
import {
  CameraMode,
  ClimateScenario,
  OrbitStatus,
  SolarPhase,
  ToastVariant
} from '../config/enums';
import {
  stepAsteroidImpact,
  triggerAsteroidImpactNow
} from '../physics/asteroidImpact';
import {
  applySecularTidalCircularization,
  stepBinaryHillRK4
} from '../physics/binaryOrbit';
import { completeIceCometNow, stepClimateAndLife } from '../physics/climateEngine';
import { stepCometRK4 } from '../physics/comet';
import { stepIntruderStarRK4 } from '../physics/intruderStar';
import { getBinaryMuKm3PerDay2 } from '../physics/orbitalMath';
import { stepSolarEvolution } from '../physics/solarEvolution';
import { stepSolarOrbitRK4 } from '../physics/solarOrbit';
import { stepSolarPlanetsPhysics } from '../physics/solarPlanetsPhysics';
import { completeSolarStormNow } from '../physics/solarStorm';
import { completeSupernovaShockwaveNow } from '../physics/supernova';
import { clearCollisionDebris } from '../rendering/collisionEffects';
import {
  clearBinaryTrails,
  clearHelioTrail,
  clearInnerPlanetTrails,
  clearIntruderTrail,
  syncEarthScale
} from '../rendering/sceneSetup';
import { syncEarthClimateVisuals, syncSolarVisuals } from '../rendering/sceneSync';
import { resetSimulationState } from '../state/simulationState';
import { ExperimentId } from '../types/simulation';
import {
  syncActiveExperiment,
  syncClimateButtons,
  syncEventButtons,
  syncIntruderButton,
  syncMoonDistanceUI,
  syncMoonMassUI,
  syncOrbitLinesUI,
  syncPhysicsSliders,
  syncPlayPauseButton,
  syncSolarDistanceBounds,
  syncSunDistanceUI,
  syncSunLockButton,
  syncTimeControls
} from '../ui/controlsBinder';
import { showToast } from '../ui/toast';
import { CoordinatorCore, ScenarioHandlers } from './scenarioHandlers';

export interface TimeJumpAndReset {
  jumpDecade: () => void;
  resetSimulation: () => void;
  runExperiment: (experimentId: ExperimentId) => void;
}

export function createTimeJumpAndReset(
  core: CoordinatorCore,
  scenarios: ScenarioHandlers
): TimeJumpAndReset {
  const {
    state,
    sceneCtx,
    visuals,
    collisionEffects
  } = core.deps;

  const jumpDecade = (): void => {
    const jumpYears = 10;
    const totalJumpDays = jumpYears * PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS;
    const steps = 120;
    const stepDays = totalJumpDays / steps;

    state.daysElapsed += totalJumpDays;

    if (state.supernova.active && !state.supernova.transitionedToPulsar) {
      const snJump = completeSupernovaShockwaveNow(state);
      scenarios.handleSupernovaStepResult(snJump);
    }

    if (state.asteroidImpact.active && !state.asteroidImpact.impacted) {
      triggerAsteroidImpactNow(state);
      state.collision.shake = 0.45;
      core.syncCraterSurfaceCoords();
      syncClimateButtons(ClimateScenario.Winter);
    }

    if (state.iceComet.active) {
      completeIceCometNow(state);
      visuals.byId.iceComet.clear();
    }

    const stormJump = completeSolarStormNow(state);
    if (stormJump.finishedNow) {
      syncEventButtons(state);
      if (stormJump.hitEarthNow && state.solarStorm.unshieldedImpact) {
        showToast(
          'Impacto solar sin magnetosfera: la CME arranca atmósfera y dispara radiación letal en superficie.',
          ToastVariant.Danger
        );
      }
    }

    const encountered = new Map<string, 'encounter' | 'ejected' | 'engulfed'>();
    let lastPhaseChange: SolarPhase | null = null;
    let earthEngulfedNow = false;
    let earthEscapedNow = false;
    let intrPerihelion = false;
    let intrDeparted = false;
    let cometPerihelion = false;
    let cometMeteorShower = false;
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
      } else if (solRes.escapedNow) {
        earthEscapedNow = true;
      }
      const cometRes = stepCometRK4(state, stepDays);
      if (cometRes.perihelionNow) {
        cometPerihelion = true;
      }
      if (cometRes.meteorShowerNow) {
        cometMeteorShower = true;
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
      scenarios.announceSolarPhase(lastPhaseChange);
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
    if (cometPerihelion) {
      showToast(
        `El cometa alcanzó su perihelio (${state.comet.minSunDistanceAU.toFixed(2)} UA): su cola azul apunta contra el Sol, no hacia atrás.`,
        ToastVariant.Info
      );
    }
    if (cometMeteorShower) {
      showToast(
        'Lluvia de meteoros activa: abre la pestaña Cielo para ver los fragmentos cruzar la atmósfera.',
        ToastVariant.Info
      );
    }
    if (earthEngulfedNow) {
      scenarios.handleEarthEngulfed();
    } else if (earthEscapedNow) {
      showToast(
        'La Tierra salió de la órbita solar y se aleja al espacio interestelar.',
        ToastVariant.Danger
      );
    }
    scenarios.announcePlanetEvents(
      Array.from(encountered, ([planetName, type]) => ({ planetName, type }))
    );

    if (!state.solar.engulfed && state.status !== OrbitStatus.Collided) {
      applySecularTidalCircularization(state, jumpYears);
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
        scenarios.handleCollision(hillResult.impactVelocityKmPerDay);
      } else if (hillResult.rupturedNow) {
        showToast('La Luna escapó de la Esfera de Hill.', ToastVariant.Danger);
      }
    }

    clearHelioTrail(sceneCtx);
    syncEarthClimateVisuals(sceneCtx, state);
    core.refreshTelemetry();
    showToast(
      `Salto +10 años · Temp: ${state.climate.tempC.toFixed(1)} °C · Vida: ${Math.round(state.climate.lifeProb)}%`,
      ToastVariant.Info,
      'jump_decade'
    );
  };

  const resetSimulation = (): void => {
    resetSimulationState(state);
    core.deps.resetAsteroids();
    clearInnerPlanetTrails(sceneCtx);
    clearIntruderTrail(sceneCtx);
    visuals.clearAll();
    syncPlayPauseButton(state.paused);
    syncTimeControls(state);
    syncClimateButtons(state.climate.event);
    syncSunDistanceUI(state.sunInitialDistanceAU);
    syncMoonDistanceUI(state.initialDistanceDL);
    syncMoonMassUI(state.moonMassMultiplier);
    syncPhysicsSliders(state);
    syncActiveExperiment(null);
    syncEventButtons(state);
    syncSolarDistanceBounds(false);
    state.orbitLines = {
      earth: true,
      moon: true,
      planets: true,
      guides: true,
      cleanFastTrails: true
    };
    syncOrbitLinesUI(state.orbitLines);
    state.cam.lockToSun = false;
    syncSunLockButton(false);
    syncEarthScale(sceneCtx, state);
    core.rebuildSolarOrbit(1.0);
    core.rebuildBinaryOrbit();
    core.selectCameraMode(CameraMode.Earth);
    syncSolarVisuals(sceneCtx, state);
    syncEarthClimateVisuals(sceneCtx, state, true);
    sceneCtx.earthSystemGroup.visible = true;
    core.refreshTelemetry();
    showToast('Todo restaurado a condiciones iniciales.', ToastVariant.Info);
  };

  const runExperiment = (experimentId: ExperimentId): void => {
    const config = EXPERIMENTS.find((item) => item.id === experimentId);
    if (!config) {
      return;
    }

    resetSimulationState(state);
    core.deps.resetAsteroids();
    clearInnerPlanetTrails(sceneCtx);
    clearCollisionDebris(sceneCtx, collisionEffects, state);
    clearHelioTrail(sceneCtx);
    clearBinaryTrails(sceneCtx);
    clearIntruderTrail(sceneCtx);
    visuals.clearAll();

    state.activeExperimentId = config.id;
    state.timeScale = config.timeScale;
    state.speedMultiplier = config.speedMultiplier;
    state.paused = false;

    if (config.moonDistanceDL !== undefined) {
      state.initialDistanceDL = config.moonDistanceDL;
    }
    if (config.moonMassMultiplier !== undefined) {
      state.moonMassMultiplier = config.moonMassMultiplier;
      state.moonRadiusMultiplier =
        config.moonRadiusMultiplier ?? Math.pow(config.moonMassMultiplier, 0.305);
    } else if (config.moonRadiusMultiplier !== undefined) {
      state.moonRadiusMultiplier = config.moonRadiusMultiplier;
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

    core.rebuildSolarOrbit(state.sunInitialDistanceAU);
    core.rebuildBinaryOrbit();
    scenarios.applyExperimentTriggers(config);

    syncTimeControls(state);
    syncPlayPauseButton(false);
    syncClimateButtons(state.climate.event);
    syncSunDistanceUI(state.sunInitialDistanceAU);
    syncMoonDistanceUI(state.initialDistanceDL);
    syncMoonMassUI(state.moonMassMultiplier);
    syncPhysicsSliders(state);
    syncActiveExperiment(config.id);
    syncEventButtons(state);
    syncSolarDistanceBounds(false);
    syncEarthScale(sceneCtx, state);
    core.selectCameraMode(config.cameraMode);
    scenarios.applyExperimentPostCamera(config);
    syncSolarVisuals(sceneCtx, state);
    syncEarthClimateVisuals(sceneCtx, state, true);
    core.refreshTelemetry();

    showToast(
      `Experimento activo: ${config.title}`,
      scenarios.getExperimentToastVariant(config)
    );
  };

  return {
    jumpDecade,
    resetSimulation,
    runExperiment
  };
}

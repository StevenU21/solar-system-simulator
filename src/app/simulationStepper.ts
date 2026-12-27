import { OrbitStatus, SolarPhase, ToastVariant } from '../config/enums';
import {
  applySecularTidalCircularization,
  stepBinaryHillRK4
} from '../physics/binaryOrbit';
import { stepClimateAndLife } from '../physics/climateEngine';
import { stepCometRK4 } from '../physics/comet';
import { stepIntruderStarRK4 } from '../physics/intruderStar';
import {
  stepAlphaCentauriEvolution,
  stepSolarEvolution
} from '../physics/solarEvolution';
import { stepSolarOrbitRK4 } from '../physics/solarOrbit';
import { stepSolarPlanetsPhysics } from '../physics/solarPlanetsPhysics';
import { PlanetEncounterEvent, SimulationState } from '../types/simulation';
import { syncIntruderButton } from '../ui/controlsBinder';
import { showToast } from '../ui/toast';

export interface SimulationStepOutcome {
  lastSolarPhase: SolarPhase | null;
  lastAlphaCentauriPhase: SolarPhase | null;
  intruderPerihelion: boolean;
  intruderDeparted: boolean;
  earthEngulfed: boolean;
  earthEscaped: boolean;
  cometPerihelion: boolean;
  cometMeteorShower: boolean;
  planetEvents: PlanetEncounterEvent[];
}

export interface StepOutcomeHandlers {
  announceSolarPhase: (phase: SolarPhase) => void;
  announceAlphaCentauriPhase: (phase: SolarPhase) => void;
  announcePlanetEvents: (events: PlanetEncounterEvent[]) => void;
  handleEarthEngulfed: () => void;
  handleCollision: (impactVelocityKmPerDay: number) => void;
}

export function createEmptyStepOutcome(): SimulationStepOutcome {
  return {
    lastSolarPhase: null,
    lastAlphaCentauriPhase: null,
    intruderPerihelion: false,
    intruderDeparted: false,
    earthEngulfed: false,
    earthEscaped: false,
    cometPerihelion: false,
    cometMeteorShower: false,
    planetEvents: []
  };
}

export function advanceOrbitalAndClimateStep(
  state: SimulationState,
  dtDays: number,
  isFastForward: boolean,
  simDtSec: number | undefined,
  outcome: SimulationStepOutcome,
  planetEventMap?: Map<string, PlanetEncounterEvent['type']>
): void {
  const sunResult = stepSolarEvolution(state, dtDays);
  if (sunResult.phaseChangedTo) {
    outcome.lastSolarPhase = sunResult.phaseChangedTo;
  }

  const alphaResult = stepAlphaCentauriEvolution(state, dtDays);
  if (alphaResult.phaseChangedTo) {
    outcome.lastAlphaCentauriPhase = alphaResult.phaseChangedTo;
  }

  const intrResult = stepIntruderStarRK4(state, dtDays);
  if (intrResult.perihelionNow) {
    outcome.intruderPerihelion = true;
  }
  if (intrResult.departedNow) {
    outcome.intruderDeparted = true;
  }

  const solarResult = stepSolarOrbitRK4(state, dtDays);
  if (solarResult.engulfedNow) {
    outcome.earthEngulfed = true;
  } else if (solarResult.escapedNow) {
    outcome.earthEscaped = true;
  }

  stepClimateAndLife(state, dtDays, isFastForward, simDtSec);

  const cometRes = stepCometRK4(state, dtDays);
  if (cometRes.perihelionNow) {
    outcome.cometPerihelion = true;
  }
  if (cometRes.meteorShowerNow) {
    outcome.cometMeteorShower = true;
  }

  const events = stepSolarPlanetsPhysics(state, dtDays);
  if (planetEventMap) {
    for (const ev of events) {
      if (
        ev.type === 'engulfed' ||
        ev.type === 'ejected' ||
        !planetEventMap.has(ev.planetName)
      ) {
        planetEventMap.set(ev.planetName, ev.type);
      }
    }
  } else {
    for (const ev of events) {
      outcome.planetEvents.push(ev);
    }
  }
}

export function dispatchStepOutcome(
  state: SimulationState,
  outcome: SimulationStepOutcome,
  handlers: StepOutcomeHandlers
): void {
  if (outcome.lastSolarPhase) {
    handlers.announceSolarPhase(outcome.lastSolarPhase);
  }
  if (outcome.lastAlphaCentauriPhase) {
    handlers.announceAlphaCentauriPhase(outcome.lastAlphaCentauriPhase);
  }
  if (outcome.intruderPerihelion) {
    showToast(
      `La estrella intrusa alcanzó su perihelio a ${state.intruder.minSunDistanceAU.toFixed(2)} UA del Sol.`,
      ToastVariant.Danger
    );
  }
  if (outcome.intruderDeparted) {
    syncIntruderButton(false);
    showToast('La estrella intrusa abandonó el Sistema Solar.', ToastVariant.Info);
  }
  if (outcome.earthEngulfed) {
    handlers.handleEarthEngulfed();
  } else if (outcome.earthEscaped) {
    showToast(
      'La Tierra salió de la órbita solar y se aleja al espacio interestelar.',
      ToastVariant.Danger
    );
  }
  if (outcome.cometPerihelion) {
    showToast(
      `El cometa alcanzó su perihelio (${state.comet.minSunDistanceAU.toFixed(2)} UA): su cola azul apunta contra el Sol, no hacia atrás.`,
      ToastVariant.Info
    );
  }
  if (outcome.cometMeteorShower) {
    showToast(
      'Lluvia de meteoros activa: abre la pestaña Cielo para ver los fragmentos cruzar la atmósfera.',
      ToastVariant.Info
    );
  }
  handlers.announcePlanetEvents(outcome.planetEvents);
}

export function advanceBinaryHillStep(
  state: SimulationState,
  hillDtDays: number,
  secularYears: number,
  handleCollision: (impactVelocityKmPerDay: number) => void,
  handleRocheDisintegration?: (orbitalVelocityKmPerDay: number) => void
): void {
  if (state.solar.engulfed || state.status === OrbitStatus.Collided) {
    return;
  }
  applySecularTidalCircularization(state, secularYears);
  const hillResult = stepBinaryHillRK4(state, hillDtDays);
  if (hillResult.collided) {
    handleCollision(hillResult.impactVelocityKmPerDay);
  } else if (hillResult.rocheDisintegrated) {
    if (handleRocheDisintegration) {
      handleRocheDisintegration(hillResult.impactVelocityKmPerDay);
    } else {
      handleCollision(hillResult.impactVelocityKmPerDay);
    }
  } else if (hillResult.rupturedNow) {
    showToast('La Luna escapó de la Esfera de Hill.', ToastVariant.Danger);
  }
}

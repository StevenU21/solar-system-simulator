import { OrbitStatus, SolarPhase } from '../config/enums';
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
  _state: SimulationState,
  outcome: SimulationStepOutcome,
  handlers: StepOutcomeHandlers
): void {
  if (outcome.lastSolarPhase) {
    handlers.announceSolarPhase(outcome.lastSolarPhase);
  }
  if (outcome.lastAlphaCentauriPhase) {
    handlers.announceAlphaCentauriPhase(outcome.lastAlphaCentauriPhase);
  }
  if (outcome.intruderDeparted) {
    syncIntruderButton(false);
  }
  if (outcome.earthEngulfed) {
    handlers.handleEarthEngulfed();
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
  }
}

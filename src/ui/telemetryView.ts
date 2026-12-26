import { SimulationState, TelemetrySnapshot } from '../types/simulation';
import { renderClimateTab } from './telemetry/climateTab';
import {
  renderHeaderHud,
  renderLiveStoryAndHints,
  renderSolarStatusPill,
  syncSimulationStatusBadge
} from './telemetry/headerAndStory';
import { renderOrbitTab } from './telemetry/orbitTab';
import { renderPlanetsTab } from './telemetry/planetsTab';
import { renderSkyTab } from './telemetry/skyTab';

export { syncSimulationStatusBadge };

export function renderTelemetry(
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  renderHeaderHud(state, telemetry);
  renderLiveStoryAndHints(state, telemetry);
  renderSolarStatusPill(state);
  renderClimateTab(state, telemetry);
  renderOrbitTab(state, telemetry);
  renderPlanetsTab(state, telemetry);
  renderSkyTab(state, telemetry);
}

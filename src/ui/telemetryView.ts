import { SimulationState, TelemetrySnapshot } from '../types/simulation';
import { syncEarthProtectionButtons } from './controls/controlsSync';
import { renderClimateTab } from './telemetry/climateTab';
import {
  renderHeaderHud,
  renderLiveStoryAndHints,
  renderSolarStatusPill,
  syncSimulationStatusBadge
} from './telemetry/headerAndStory';
import { renderOrbitTab } from './telemetry/orbitTab';
import { renderPlanetInspector } from './telemetry/planetInspector';
import { renderPlanetsTab } from './telemetry/planetsTab';
import { renderSkyTab } from './telemetry/skyTab';

export { syncSimulationStatusBadge };

export function renderTelemetry(
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  renderHeaderHud(state, telemetry);
  renderSolarStatusPill(state);
  syncEarthProtectionButtons(state);
  if (state.selectedPlanetName) {
    renderPlanetInspector(state);
    return;
  }
  renderPlanetInspector(state);
  renderLiveStoryAndHints(state, telemetry);
  renderClimateTab(state, telemetry);
  renderOrbitTab(state, telemetry);
  renderPlanetsTab(state, telemetry);
  renderSkyTab(state, telemetry);
}

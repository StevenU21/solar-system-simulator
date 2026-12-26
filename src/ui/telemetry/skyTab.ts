import { OrbitStatus, SolarPhase } from '../../config/enums';
import { renderSkyPreview } from '../../rendering/skyCanvas';
import { SimulationState, TelemetrySnapshot } from '../../types/simulation';
import { requireElement } from '../dom';

export function renderSkyTab(
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  const phase = telemetry.phase;
  const badge = requireElement('sky-phase-badge');

  if (state.solar.engulfed) {
    badge.textContent = 'Sin cielo · Engullida';
    requireElement('sky-ang-size').textContent = '--';
    requireElement('sky-deg').textContent = 'En el interior solar';
    requireElement('sky-brightness').textContent = 'Plasma';
    requireElement('sky-bright-max').textContent = 'Tierra vaporizada';
    requireElement('sky-desc').textContent =
      'La Tierra y la Luna dejaron de existir al quedar dentro de la Gigante Roja.';
  } else {
    badge.textContent = telemetry.hasActiveSatellite
      ? `${phase.name} · ${phase.illumPct}%`
      : phase.name;
    if (state.solarStorm.auroraIntensity > 0.12 && !state.solar.engulfed) {
      badge.textContent += ' · Auroras';
    }

    if (state.status === OrbitStatus.Collided && !telemetry.hasActiveSatellite) {
      requireElement('sky-ang-size').textContent = 'Anillo';
      requireElement('sky-deg').textContent = 'Arco en el horizonte';
      requireElement('sky-brightness').textContent =
        state.collision.postCollisionYears < 25 ? 'Resplandor ígneo' : 'Brillo rocoso';
      requireElement('sky-bright-max').textContent =
        `Densidad ${Math.round(state.collision.ringRemaining * 100)}%`;
      requireElement('sky-desc').textContent =
        'En lugar de la Luna, un enorme anillo de escombros cruza el cielo, enfriándose de naranja incandescente a polvo gris.';
    } else {
      const liveBright = telemetry.liveBrightnessMultiplier;
      const fullBright = telemetry.fullBrightnessMultiplier;
      requireElement('sky-ang-size').textContent = `${telemetry.angularSizeMultiplier.toFixed(2)}× Luna`;
      requireElement('sky-deg').textContent = `${telemetry.angularSizeDegrees.toFixed(2)}° en el cielo`;
      requireElement('sky-brightness').textContent =
        liveBright < 0.05
          ? 'Noche oscura'
          : `${liveBright >= 100 ? Math.round(liveBright) : liveBright.toFixed(1)}× Luna`;
      requireElement('sky-bright-max').textContent =
        `Máx. llena: ${fullBright >= 100 ? Math.round(fullBright) : fullBright.toFixed(1)}×`;

      const desc =
        state.solarStorm.auroraIntensity > 0.12 && !state.solar.engulfed
          ? 'Tormenta geomagnética (G5): la magnetosfera desvía el viento solar hacia los polos, encendiendo auroras boreales verdes y violetas en el cielo.'
          : state.sun.phase === SolarPhase.BlackHole
          ? 'Sin luz solar que reflejar, la Luna no tiene fases y queda en negro absoluto, visible solo al ocultar estrellas.'
          : state.solar.escaped && state.solar.rAU > 10
            ? 'Lejos del Sol en el espacio interestelar, la Luna no recibe luz y solo se distingue al ocultar estrellas.'
            : state.sun.phase === SolarPhase.RedGiant
          ? 'La Gigante Roja tiñe el cielo de carmesí y multiplica el brillo reflejado sobre la Luna.'
          : state.sun.phase === SolarPhase.WhiteDwarf
            ? 'Bajo la tenue Enana Blanca, incluso la Luna llena se vuelve casi invisible en una noche perpetua.'
            : state.status === OrbitStatus.Collided
              ? `Anillo residual (${Math.round(state.collision.ringRemaining * 100)}%) y Proto-Luna en fase ${phase.name.toLowerCase()} (${phase.illumPct}%), ocupando ${telemetry.angularSizeDegrees.toFixed(2)}° en el cielo.`
              : state.status === OrbitStatus.Ruptured
                ? 'Al escapar de la órbita, la Luna se encoge lentamente hasta volverse un punto brillante errante en el cielo.'
                : phase.isSolarEclipse
                  ? 'Alineación directa con el Sol: la Luna produce un eclipse solar desde nuestra perspectiva.'
                  : `Fase ${phase.name.toLowerCase()} (${phase.illumPct}%): la Luna a ${telemetry.currentDistanceDL.toFixed(2)}× su distancia actual ocupa ${telemetry.angularSizeDegrees.toFixed(2)}° en el cielo.`;
      requireElement('sky-desc').textContent = desc;
    }
  }

  if (!requireElement('tab-sky').classList.contains('hidden')) {
    const canvas = requireElement<HTMLCanvasElement>('sky-canvas');
    renderSkyPreview(canvas, state, telemetry);
  }
}

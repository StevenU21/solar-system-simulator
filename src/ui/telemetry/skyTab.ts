import { ClimateScenario, OrbitStatus, SolarPhase } from '../../config/enums';
import { ICE_COMET_IMPACT_SEC } from '../../physics/climateEngine';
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
    const isFreshImpact =
      state.status === OrbitStatus.Collided &&
      state.collision.postCollisionYears < 0.5 &&
      state.collision.timer < 3.8;
    const isMagmaSky =
      state.status === OrbitStatus.Collided &&
      !telemetry.hasActiveSatellite &&
      state.climate.tempC > 525;

    const isAsteroidActive =
      state.status !== OrbitStatus.Collided && state.asteroidImpact.active;
    const isAsteroidEntering = isAsteroidActive && !state.asteroidImpact.impacted;
    const isFreshAsteroidBlast =
      isAsteroidActive &&
      state.asteroidImpact.impacted &&
      state.asteroidImpact.flashTimer < 3.6 &&
      state.asteroidImpact.yearsSinceImpact < 8.0;
    const isAsteroidWinter =
      isAsteroidActive &&
      state.asteroidImpact.impacted &&
      state.asteroidImpact.yearsSinceImpact < 25 &&
      state.climate.event === ClimateScenario.Winter;
    const isIceCometActive =
      state.iceComet.active &&
      state.status !== OrbitStatus.Collided &&
      !isAsteroidEntering &&
      !isFreshAsteroidBlast;
    const isIceCometEntering =
      isIceCometActive && state.iceComet.elapsedSec < ICE_COMET_IMPACT_SEC;
    const isIceCometImpact =
      isIceCometActive && state.iceComet.elapsedSec >= ICE_COMET_IMPACT_SEC;

    if (state.status === OrbitStatus.Collided && !telemetry.hasActiveSatellite) {
      badge.textContent = isFreshImpact
        ? 'Impacto lunar'
        : isMagmaSky
          ? 'Cielo de magma'
          : phase.name;
    } else if (isAsteroidEntering) {
      badge.textContent = 'Bólido 10 km';
    } else if (isFreshAsteroidBlast) {
      badge.textContent = 'Impacto Chicxulub';
    } else if (isIceCometEntering) {
      badge.textContent = 'Cometa de hielo';
    } else if (isIceCometImpact) {
      badge.textContent = 'Impacto glacial';
    } else if (isAsteroidWinter) {
      badge.textContent = 'Invierno de Impacto';
    } else if (
      state.sun.phase === SolarPhase.WhiteDwarf &&
      telemetry.fullBrightnessMultiplier < 0.02
    ) {
      badge.textContent = `Penumbra · ${phase.illumPct}%`;
    } else {
      badge.textContent = telemetry.hasActiveSatellite
        ? `${phase.name} · ${phase.illumPct}%`
        : phase.name;
    }
    const isUnshieldedStorm =
      state.solarStorm.unshieldedImpact || !state.magneticFieldEnabled;
    const noSunlight =
      state.sun.phase === SolarPhase.BlackHole ||
      state.sun.phase === SolarPhase.NeutronStar ||
      (state.solar.escaped && state.solar.rAU > 10);
    if (state.solarStorm.auroraIntensity > 0.12 && !state.solar.engulfed) {
      badge.textContent += isUnshieldedStorm ? ' · Radiación CME' : ' · Auroras';
    }
    const intruderEarthDist = state.intruder.active
      ? Math.hypot(
          state.intruder.xAU - state.solar.xAU,
          state.intruder.zAU - state.solar.zAU
        )
      : 99;
    if (
      state.comet.meteorShowerIntensity > 0.12 &&
      !state.solar.engulfed &&
      !isAsteroidActive &&
      state.status !== OrbitStatus.Collided
    ) {
      badge.textContent = badge.textContent.includes('·')
        ? `${badge.textContent} · Meteoros`
        : 'Lluvia de meteoros';
    } else if (
      state.intruder.active &&
      !state.solar.engulfed &&
      intruderEarthDist < 4.8 &&
      !isAsteroidActive &&
      state.status !== OrbitStatus.Collided &&
      state.solarStorm.auroraIntensity <= 0.12
    ) {
      badge.textContent = `2.º Sol · ${phase.illumPct}%`;
    }

    if (state.status === OrbitStatus.Collided && !telemetry.hasActiveSatellite) {
      if (isFreshImpact) {
        requireElement('sky-ang-size').textContent = 'Impacto';
        requireElement('sky-deg').textContent = 'Onda de choque global';
        requireElement('sky-brightness').textContent = 'Destello cegador';
        requireElement('sky-bright-max').textContent = 'Atmósfera vaporizada';
        requireElement('sky-desc').textContent =
          'Impacto cataclísmico desde la superficie: una bóveda de fuego y vapor de roca cubre todo el cielo mientras los escombros salen eyectados a órbita.';
      } else if (isMagmaSky) {
        requireElement('sky-ang-size').textContent = 'Anillo + Lluvia';
        requireElement('sky-deg').textContent = 'Cielo de vapor rocoso';
        requireElement('sky-brightness').textContent = 'Resplandor ígneo';
        requireElement('sky-bright-max').textContent =
          `Densidad ${Math.round(state.collision.ringRemaining * 100)}%`;
        requireElement('sky-desc').textContent =
          'Desde el océano de magma el cielo arde en rojo por el vapor de silicato; fragmentos incandescentes llueven desde el anillo de escombros.';
      } else {
        requireElement('sky-ang-size').textContent = 'Anillo';
        requireElement('sky-deg').textContent = 'Arco en el horizonte';
        requireElement('sky-brightness').textContent =
          state.collision.postCollisionYears < 25 ? 'Resplandor ígneo' : 'Brillo rocoso';
        requireElement('sky-bright-max').textContent =
          `Densidad ${Math.round(state.collision.ringRemaining * 100)}%`;
        requireElement('sky-desc').textContent =
          'En lugar de la Luna, un enorme anillo de escombros cruza el cielo, enfriándose de naranja incandescente a polvo gris.';
      }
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
        isAsteroidEntering
          ? 'Un asteroide de 10 km atraviesa la atmósfera como una bola de fuego cegadora en rumbo directo hacia el horizonte.'
          : isFreshAsteroidBlast
            ? 'Destello de impacto y columna de eyecta: el choque proyecta polvo y hollín incandescentes hacia la estratosfera.'
            : isIceCometEntering
              ? 'Un cometa de hielo entra a gran velocidad ionizando la atmósfera en tonos cian antes de liberar su reserva de agua.'
              : isIceCometImpact
                ? 'Impacto glacial en el horizonte: una onda de choque y una enorme columna de vapor alimentan la hidrosfera terrestre.'
                : isAsteroidWinter
              ? 'Cielo cubierto por un denso velo de hollín y ceniza: las estrellas desaparecen y la luz lunar se atenúa durante décadas.'
              : state.comet.meteorShowerIntensity > 0.12 && !state.solar.engulfed
                ? 'Cometa Gigante y lluvia de meteoros visibles en el cielo: distingue su doble cola mientras los granos de polvo se vaporizan en la atmósfera.'
                : state.comet.active &&
                    state.comet.activity > 0.12 &&
                    state.comet.earthDistanceAU < 1.8 &&
                    !state.solar.engulfed
                  ? 'Cometa Gigante visible a simple vista: su cola recta azul de iones apunta contra el Sol y su abanico dorado curvo brilla en la noche.'
                  : state.intruder.active &&
                      !state.solar.engulfed &&
                      intruderEarthDist < 4.8
                    ? 'Estrella intrusa (0.50 M☉) visible como un segundo sol naranja en el cielo nocturno mientras deforma las órbitas del sistema.'
                    : state.status !== OrbitStatus.Collided &&
        state.status !== OrbitStatus.Ruptured &&
        telemetry.currentDistanceDL < 0.2
          ? 'Aproximación extrema: la Luna domina gran parte del cielo y las fuerzas de marea comienzan a desgarrar su superficie antes del impacto.'
          : state.solarStorm.auroraIntensity > 0.12 && !state.solar.engulfed
          ? isUnshieldedStorm
            ? 'Impacto directo de plasma solar sin campo magnético: la radiación ioniza el cielo en rojo carmesí y erosiona la atmósfera.'
            : 'Tormenta geomagnética (G5): la magnetosfera desvía el viento solar hacia los polos, encendiendo auroras boreales verdes y violetas en el cielo.'
          : state.climate.atmosphere < 0.08 && !noSunlight
            ? 'Sin atmósfera no hay dispersión ni protección: las estrellas brillan incluso de día con sombras negras absolutas.'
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

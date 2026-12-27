import { ClimateScenario, OrbitStatus, SolarPhase } from '../../config/enums';
import {
  ICE_COMET_IMPACT_SEC,
  isAtmosphereVacuum
} from '../../physics/climateEngine';
import { renderSkyPreview } from '../../rendering/skyCanvas';
import { SimulationState, TelemetrySnapshot } from '../../types/simulation';
import { requireElement } from '../dom';

interface SkyDescContext {
  state: SimulationState;
  telemetry: TelemetrySnapshot;
  isAsteroidEntering: boolean;
  isFreshAsteroidBlast: boolean;
  isIceCometEntering: boolean;
  isIceCometImpact: boolean;
  isAsteroidWinter: boolean;
  isUnshieldedStorm: boolean;
  noSunlight: boolean;
  intruderEarthDist: number;
}

interface SkyDescRule {
  readonly when: (ctx: SkyDescContext) => boolean;
  readonly render: (ctx: SkyDescContext) => string;
}

const SKY_DESC_RULES: readonly SkyDescRule[] = Object.freeze([
  {
    when: (ctx) => ctx.isAsteroidEntering,
    render: () =>
      'Un asteroide de 10 km atraviesa la atmósfera como una bola de fuego cegadora en rumbo directo hacia el horizonte.'
  },
  {
    when: (ctx) => ctx.isFreshAsteroidBlast,
    render: () =>
      'Destello de impacto y columna de eyecta: el choque proyecta polvo y hollín incandescentes hacia la estratosfera.'
  },
  {
    when: (ctx) => ctx.isIceCometEntering,
    render: () =>
      'Un cometa de hielo entra a gran velocidad ionizando la atmósfera en tonos cian antes de liberar su reserva de agua.'
  },
  {
    when: (ctx) => ctx.isIceCometImpact,
    render: () =>
      'Impacto glacial en el horizonte: una onda de choque y una enorme columna de vapor alimentan la hidrosfera terrestre.'
  },
  {
    when: (ctx) => ctx.isAsteroidWinter,
    render: () =>
      'Cielo cubierto por un denso velo de hollín y ceniza: las estrellas desaparecen y la luz lunar se atenúa durante décadas.'
  },
  {
    when: (ctx) => ctx.state.comet.meteorShowerIntensity > 0.12 && !ctx.state.solar.engulfed,
    render: () =>
      'Cometa Gigante y lluvia de meteoros visibles en el cielo: distingue su doble cola mientras los granos de polvo se vaporizan en la atmósfera.'
  },
  {
    when: (ctx) =>
      ctx.state.comet.active &&
      ctx.state.comet.activity > 0.12 &&
      ctx.state.comet.earthDistanceAU < 1.8 &&
      !ctx.state.solar.engulfed,
    render: () =>
      'Cometa Gigante visible a simple vista: su cola recta azul de iones apunta contra el Sol y su abanico dorado curvo brilla en la noche.'
  },
  {
    when: (ctx) =>
      ctx.state.intruder.active && !ctx.state.solar.engulfed && ctx.intruderEarthDist < 4.8,
    render: () =>
      'Estrella intrusa (0.50 M☉) visible como un segundo sol naranja en el cielo nocturno mientras deforma las órbitas del sistema.'
  },
  {
    when: (ctx) =>
      ctx.state.alphaCentauri.active &&
      ctx.state.alphaCentauri.phase === SolarPhase.PlanetaryNebula &&
      !ctx.state.solar.engulfed,
    render: () =>
      'Nebulosa Planetaria de Alfa Centauri A (4.37 al): a esta distancia abarcaría ~6° en la noche terrestre (>10× la Luna llena) sin alterar el clima.'
  },
  {
    when: (ctx) =>
      ctx.state.alphaCentauri.active &&
      (ctx.state.alphaCentauri.phase === SolarPhase.RedGiant ||
        ctx.state.alphaCentauri.phase === SolarPhase.Subgiant) &&
      !ctx.state.solar.engulfed,
    render: (ctx) =>
      ctx.state.alphaCentauri.phase === SolarPhase.RedGiant
        ? 'Alfa Centauri A en fase Gigante Roja: brilla en tono carmesí con intensidad comparable a Venus (~mag. -4), sin efecto climático ni orbital en la Tierra.'
        : 'Alfa Centauri A entra en fase Subgigante y se convierte en la estrella más brillante de la noche terrestre.'
  },
  {
    when: (ctx) =>
      ctx.state.status !== OrbitStatus.Collided &&
      ctx.state.status !== OrbitStatus.Ruptured &&
      ctx.telemetry.rocheDisruptionIntensity > 0.08,
    render: (ctx) =>
      `Límite de Roche superado (marea ${Math.round(ctx.telemetry.rocheDisruptionIntensity * 100)}%, desintegración ${Math.round(ctx.state.rocheBreakupProgress * 100)}%): la Luna se fragmenta en chorros de escombros.`
  },
  {
    when: (ctx) =>
      ctx.state.status !== OrbitStatus.Collided &&
      ctx.state.status !== OrbitStatus.Ruptured &&
      ctx.telemetry.currentDistanceDL < 0.2,
    render: () =>
      'Aproximación extrema: la Luna domina gran parte del cielo y las fuerzas de marea comienzan a desgarrar su superficie antes del impacto.'
  },
  {
    when: (ctx) => ctx.state.solarStorm.auroraIntensity > 0.12 && !ctx.state.solar.engulfed,
    render: (ctx) =>
      ctx.isUnshieldedStorm
        ? 'Impacto directo de plasma solar sin campo magnético: la radiación ioniza el cielo en rojo carmesí y erosiona la atmósfera.'
        : 'Tormenta geomagnética (G5): la magnetosfera desvía el viento solar hacia los polos, encendiendo auroras boreales verdes y violetas en el cielo.'
  },
  {
    when: (ctx) => isAtmosphereVacuum(ctx.state) && !ctx.noSunlight,
    render: () =>
      'Sin atmósfera no hay dispersión ni protección: las estrellas brillan incluso de día con sombras negras absolutas.'
  },
  {
    when: (ctx) => ctx.state.sun.phase === SolarPhase.BlackHole,
    render: () =>
      'Sin luz solar que reflejar, la Luna no tiene fases y queda en negro absoluto, visible solo al ocultar estrellas.'
  },
  {
    when: (ctx) => ctx.state.solar.escaped && ctx.state.solar.rAU > 10,
    render: () =>
      'Lejos del Sol en el espacio interestelar, la Luna no recibe luz y solo se distingue al ocultar estrellas.'
  },
  {
    when: (ctx) => ctx.state.sun.phase === SolarPhase.RedGiant,
    render: () =>
      'La Gigante Roja tiñe el cielo de carmesí y multiplica el brillo reflejado sobre la Luna.'
  },
  {
    when: (ctx) => ctx.state.sun.phase === SolarPhase.WhiteDwarf,
    render: () =>
      'Bajo la tenue Enana Blanca, incluso la Luna llena se vuelve casi invisible en una noche perpetua.'
  },
  {
    when: (ctx) => ctx.state.status === OrbitStatus.Collided,
    render: (ctx) => {
      if (!ctx.telemetry.hasActiveSatellite) {
        return ctx.state.collision.protoMoonMassRatio < 0.04
          ? `Anillo residual tenue (${Math.round(ctx.state.collision.ringRemaining * 100)}%): la gravedad absorbió el impacto sin masa suficiente para formar otra luna.`
          : `Anillo residual (${Math.round(ctx.state.collision.ringRemaining * 100)}%) sobre un planeta en enfriamiento post-impacto.`;
      }
      return `Anillo residual (${Math.round(ctx.state.collision.ringRemaining * 100)}%) y ${ctx.state.collision.protoMoonMassRatio >= 0.45 ? 'gran ' : ''}Proto-Luna en fase ${ctx.telemetry.phase.name.toLowerCase()} (${ctx.telemetry.phase.illumPct}%), ocupando ${ctx.telemetry.angularSizeDegrees.toFixed(2)}° en el cielo.`;
    }
  },
  {
    when: (ctx) => ctx.state.status === OrbitStatus.Ruptured,
    render: () =>
      'Al escapar de la órbita, la Luna se encoge lentamente hasta volverse un punto brillante errante en el cielo.'
  },
  {
    when: (ctx) => ctx.telemetry.phase.isSolarEclipse,
    render: () =>
      'Alineación directa con el Sol: la Luna produce un eclipse solar desde nuestra perspectiva.'
  }
]);

function resolveSkyDescription(ctx: SkyDescContext): string {
  const matched = SKY_DESC_RULES.find((rule) => rule.when(ctx));
  if (matched) {
    return matched.render(ctx);
  }
  const { phase, currentDistanceDL, angularSizeDegrees } = ctx.telemetry;
  return `Fase ${phase.name.toLowerCase()} (${phase.illumPct}%): la Luna a ${currentDistanceDL.toFixed(2)}× su distancia actual ocupa ${angularSizeDegrees.toFixed(2)}° en el cielo.`;
}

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
    } else if (
      state.alphaCentauri.active &&
      !state.solar.engulfed &&
      !isAsteroidActive &&
      state.status !== OrbitStatus.Collided
    ) {
      if (state.alphaCentauri.phase === SolarPhase.PlanetaryNebula) {
        badge.textContent = `${badge.textContent} · Nebulosa α Cen`;
      } else if (state.alphaCentauri.phase === SolarPhase.RedGiant) {
        badge.textContent = `${badge.textContent} · α Cen Gigante`;
      }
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

      requireElement('sky-desc').textContent = resolveSkyDescription({
        state,
        telemetry,
        isAsteroidEntering,
        isFreshAsteroidBlast,
        isIceCometEntering,
        isIceCometImpact,
        isAsteroidWinter,
        isUnshieldedStorm,
        noSunlight,
        intruderEarthDist
      });
    }
  }

  if (!requireElement('tab-sky').classList.contains('hidden')) {
    const canvas = requireElement<HTMLCanvasElement>('sky-canvas');
    renderSkyPreview(canvas, state, telemetry);
  }
}

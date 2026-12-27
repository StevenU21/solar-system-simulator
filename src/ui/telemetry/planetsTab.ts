import { SOLAR_PLANETS } from '../../config/catalogs';
import { SolarPhase } from '../../config/enums';
import { getSolarPhaseLabel } from '../../physics/solarEvolution';
import {
  SimulationState,
  SolarPlanetBodyState,
  SolarPlanetConfig,
  TelemetrySnapshot
} from '../../types/simulation';
import { requireElement } from '../dom';
import { formatRoundedCelsius } from './formatters';

interface PlanetCardRefs {
  statusEl: HTMLSpanElement;
  descEl: HTMLParagraphElement;
}

const planetCardCache = new Map<string, PlanetCardRefs>();

function ensurePlanetCards(container: HTMLElement): void {
  if (
    container.childElementCount === SOLAR_PLANETS.length &&
    planetCardCache.size === SOLAR_PLANETS.length
  ) {
    return;
  }
  container.innerHTML = '';
  planetCardCache.clear();

  for (const config of SOLAR_PLANETS) {
    const card = document.createElement('div');
    card.className = 'px-3.5 py-3 space-y-1';

    const header = document.createElement('div');
    header.className = 'flex justify-between items-baseline text-[11px]';

    const titleEl = document.createElement('span');
    titleEl.className = 'font-medium text-slate-100';
    titleEl.textContent = `${config.name} (${config.au.toFixed(2)} UA)`;

    const statusEl = document.createElement('span');
    statusEl.className = 'font-mono-tech text-[#5eb8ff]';

    header.appendChild(titleEl);
    header.appendChild(statusEl);

    const descEl = document.createElement('p');
    descEl.className = 'text-[10px] text-slate-300 leading-relaxed';

    card.appendChild(header);
    card.appendChild(descEl);
    container.appendChild(card);

    planetCardCache.set(config.name, { statusEl, descEl });
  }
}

function formatPlanetStatus(
  body: SolarPlanetBodyState,
  sunExpanding: boolean
): { text: string; className: string } {
  if (body.engulfed) {
    return { text: 'Engullido', className: 'font-mono-tech text-red-300' };
  }
  if (body.ejected) {
    return { text: 'Expulsado', className: 'font-mono-tech text-red-300' };
  }
  if (body.closeEncounters > 0 || body.eccentricity > 0.04) {
    return {
      text: `Desviado (e=${body.eccentricity.toFixed(3)})`,
      className: 'font-mono-tech text-[#f4b860]'
    };
  }
  if (body.eccentricity > 0.015) {
    return {
      text: `Perturbado (e=${body.eccentricity.toFixed(3)})`,
      className: 'font-mono-tech text-[#f4b860]'
    };
  }
  if (sunExpanding) {
    return {
      text: 'Expandiendo',
      className: 'font-mono-tech text-[#f4b860]'
    };
  }
  const rNow = Math.hypot(body.xAU, body.zAU);
  return {
    text: `${rNow.toFixed(2)} UA · e=${body.eccentricity.toFixed(3)}`,
    className: 'font-mono-tech text-[#5eb8ff]'
  };
}

function buildPlanetDescription(
  config: SolarPlanetConfig,
  body: SolarPlanetBodyState,
  state: SimulationState,
  pullFactor: number,
  isSupernovaEra: boolean
): string {
  const sun = state.sun;
  const rNow = Math.hypot(body.xAU, body.zAU);
  const ringNote = config.hasRings
    ? ` Anillos: ${Math.round(body.ringIntegrity * 100)}%.`
    : '';

  if (body.engulfed) {
    return isSupernovaEra
      ? 'Vaporizado al ser alcanzado por la onda expansiva de la supernova.'
      : 'Vaporizado al quedar dentro de la fotosfera de la Gigante Roja.';
  }
  if (body.ejected) {
    return isSupernovaEra
      ? `Expulsado en ${rNow.toFixed(2)} UA tras la pérdida súbita de masa de la supernova.${ringNote}`
      : `Un encuentro gravitatorio lo expulsó del Sistema Solar (${rNow.toFixed(2)} UA).${ringNote}`;
  }
  if (body.closeEncounters > 0) {
    return `${body.closeEncounters} encuentro(s) cercano(s) con la Tierra alteraron su trayectoria (tirón ${pullFactor.toFixed(1)}×).${ringNote}`;
  }

  const tempStr = formatRoundedCelsius(body.estimatedTempC);
  if (config.isInnerNBody) {
    const zoneNote =
      sun.active && body.estimatedTempC >= -5 && body.estimatedTempC <= 55
        ? ' · Zona templada temporal.'
        : sun.phase === SolarPhase.WhiteDwarf
          ? ' · Congelado bajo la Enana Blanca.'
          : sun.phase === SolarPhase.BlackHole
            ? ' · Congelado en oscuridad total.'
            : '';
    return `Temp. aprox.: ${tempStr}${zoneNote} Órbita N-cuerpos activa.`;
  }

  if (sun.active && sun.massSolar < 0.98) {
    const thawNote =
      config.perturbsInnerPlanets &&
      sun.phase === SolarPhase.RedGiant &&
      sun.luminositySolar > 40
        ? ' Sus lunas heladas se descongelan temporalmente.'
        : '';
    return `${rNow.toFixed(2)} UA · ${tempStr}. Órbita en expansión al perder masa el Sol.${ringNote}${thawNote}`;
  }

  const massNote = config.perturbsInnerPlanets
    ? ` · ${Math.round(config.massEarthUnits * body.massMultiplier)} M⊕`
    : '';
  return `${rNow.toFixed(2)} UA · ${tempStr}${massNote}. Órbita RK4 estable.${ringNote}`;
}

export function renderPlanetsTab(
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  const sun = state.sun;
  const sunPhaseEl = requireElement('sys-sun-phase');
  sunPhaseEl.textContent = getSolarPhaseLabel(sun.phase);
  sunPhaseEl.className =
    sun.phase === SolarPhase.RedGiant
      ? 'text-[11px] font-medium text-red-300'
      : sun.phase === SolarPhase.PlanetaryNebula
        ? 'text-[11px] font-medium text-cyan-200'
        : sun.phase === SolarPhase.WhiteDwarf
          ? 'text-[11px] font-medium text-[#5eb8ff]'
          : sun.phase === SolarPhase.BlackHole
            ? 'text-[11px] font-medium text-violet-300'
            : sun.phase === SolarPhase.Supernova
              ? 'text-[11px] font-medium text-sky-200'
              : sun.phase === SolarPhase.NeutronStar
                ? 'text-[11px] font-medium text-cyan-200'
                : 'text-[11px] font-medium text-[#f4b860]';

  const lumLabel =
    sun.luminositySolar >= 10
      ? `${Math.round(sun.luminositySolar)}×`
      : sun.luminositySolar < 0.05
        ? `${sun.luminositySolar.toFixed(3)}×`
        : `${sun.luminositySolar.toFixed(1)}×`;
  const ageSuffix = sun.active ? ` · ${Math.min(500, Math.round(sun.elapsedYears))}/500 a` : '';
  requireElement('sys-sun-metrics').textContent =
    sun.phase === SolarPhase.BlackHole
      ? '1.00 M☉ · 0× L☉ · R_s 3 km'
      : sun.phase === SolarPhase.NeutronStar
        ? '0.22 M☉ · 0.002× L☉ · Púlsar'
        : `${sun.massSolar.toFixed(2)} M☉ · ${lumLabel} L☉ · R ${sun.visualRadiusAU.toFixed(2)} UA${ageSuffix}`;

  let sunDesc = 'Estrella estable fusionando hidrógeno en su núcleo.';
  if (sun.phase === SolarPhase.BlackHole) {
    sunDesc = 'Horizonte de eventos de ~3 km con 1.00 M☉: ningún planeta es succionado; todas las órbitas siguen iguales en oscuridad total.';
  } else if (sun.phase === SolarPhase.Supernova) {
    sunDesc = 'Detonación hipotética: la caída súbita de masa (1.00 → 0.22 M☉) desliga gravitacionalmente a los planetas sobrevivientes.';
  } else if (sun.phase === SolarPhase.NeutronStar) {
    sunDesc = 'Púlsar central giratorio con haces polares rodeado de una nebulosa remanente; todos los planetas escapan en trayectorias hiperbólicas.';
  } else if (sun.phase === SolarPhase.Subgiant) {
    sunDesc = 'El hidrógeno central se agota y la fotosfera empieza a expandirse.';
  } else if (sun.phase === SolarPhase.RedGiant) {
    sunDesc = 'Envoltura roja gigante perdiendo masa: expande las órbitas y engulle planetas interiores.';
  } else if (sun.phase === SolarPhase.PlanetaryNebula) {
    sunDesc = 'Las capas exteriores se desprenden como gas luminoso dejando el núcleo expuesto.';
  } else if (sun.phase === SolarPhase.WhiteDwarf) {
    sunDesc = 'Remanente estelar denso y tenue enfriándose lentamente en el centro del sistema.';
  }
  if (state.intruder.active || state.intruder.minSunDistanceAU < 90) {
    const intrStatus = state.intruder.departed
      ? 'salió del sistema'
      : 'en tránsito';
    sunDesc += ` Intrusa (${state.intruder.massSolar.toFixed(2)} M☉) ${intrStatus} · perihelio ${state.intruder.minSunDistanceAU.toFixed(2)} UA · mín. Tierra ${state.intruder.minEarthDistanceAU.toFixed(2)} UA.`;
  }
  requireElement('sys-sun-desc').textContent = sunDesc;

  const pull = telemetry.planetaryPullFactor;
  requireElement('sys-total-mass').textContent = `${telemetry.totalMass.toFixed(2)} M⊕`;
  requireElement('sys-jupiter-ratio').textContent =
    `${telemetry.jupiterMassPct.toFixed(2)}% de Júpiter · ${telemetry.sunMassPct.toFixed(4)}% del Sol`;

  const isSupernovaEra =
    sun.phase === SolarPhase.Supernova || sun.phase === SolarPhase.NeutronStar;
  const sunExpanding = sun.active && sun.massSolar < 0.98;

  const container = requireElement('planets-telemetry-list');
  ensurePlanetCards(container);

  for (let i = 0; i < SOLAR_PLANETS.length; i++) {
    const config = SOLAR_PLANETS[i];
    const body = state.solarPlanets[i];
    const refs = planetCardCache.get(config.name);
    if (!body || !refs) {
      continue;
    }
    const status = formatPlanetStatus(body, !config.isInnerNBody && sunExpanding);
    refs.statusEl.textContent = status.text;
    refs.statusEl.className = status.className;
    refs.descEl.textContent = buildPlanetDescription(
      config,
      body,
      state,
      pull,
      isSupernovaEra
    );
  }

  requireElement('imp-asteroids').textContent = `${state.asteroidsDeflected} desvíos`;
}

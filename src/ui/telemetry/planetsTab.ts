import { SolarPhase } from '../../config/enums';
import { getSolarPhaseLabel } from '../../physics/solarEvolution';
import {
  SimulationState,
  SolarPlanetBodyState,
  TelemetrySnapshot
} from '../../types/simulation';
import { requireElement } from '../dom';
import { formatRoundedCelsius } from './formatters';

function formatPlanetStatus(body: SolarPlanetBodyState): { text: string; className: string } {
  if (body.engulfed) {
    return { text: 'Engullido', className: 'font-mono-tech text-red-300' };
  }
  if (body.ejected) {
    return { text: 'Expulsado', className: 'font-mono-tech text-red-300' };
  }
  const rNow = Math.hypot(body.xAU, body.zAU);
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
  return {
    text: `${rNow.toFixed(2)} UA · e=${body.eccentricity.toFixed(3)}`,
    className: 'font-mono-tech text-[#5eb8ff]'
  };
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

  const mercury = state.solarPlanets.find((body) => body.name === 'Mercurio');
  if (mercury) {
    const status = formatPlanetStatus(mercury);
    const el = requireElement('imp-mercury-pull');
    el.textContent = status.text;
    el.className = status.className;
    requireElement('imp-mercury-desc').textContent = mercury.engulfed
      ? isSupernovaEra
        ? 'Vaporizado al ser alcanzado por la onda expansiva de la supernova.'
        : 'Vaporizado al quedar dentro de la fotosfera de la Gigante Roja.'
      : mercury.ejected
        ? isSupernovaEra
          ? 'Expulsado tras la pérdida súbita de masa de la supernova.'
          : 'Un encuentro cercano expulsó a Mercurio del Sistema Solar.'
        : `Temp. aprox.: ${formatRoundedCelsius(mercury.estimatedTempC)}. Órbita N-cuerpos activa.`;
  }

  const venus = state.solarPlanets.find((body) => body.name === 'Venus');
  if (venus) {
    const status = formatPlanetStatus(venus);
    const el = requireElement('imp-venus-pull');
    el.textContent = status.text;
    el.className = status.className;
    requireElement('imp-venus-desc').textContent = venus.engulfed
      ? 'Pese a expandirse levemente, Venus fue engullido por la Gigante Roja.'
      : venus.ejected
        ? isSupernovaEra
          ? 'Calcinado por la onda y expulsado al espacio interestelar.'
          : 'Un encuentro cercano lanzó a Venus fuera de su órbita solar.'
        : venus.closeEncounters > 0
          ? `${venus.closeEncounters} encuentro(s) cercano(s) con la Tierra alteraron su trayectoria (tirón ${pull.toFixed(1)}×).`
          : `Temp. aprox.: ${formatRoundedCelsius(venus.estimatedTempC)}. Física N-cuerpos activa.`;
  }

  const mars = state.solarPlanets.find((body) => body.name === 'Marte');
  if (mars) {
    const status = formatPlanetStatus(mars);
    const el = requireElement('imp-mars-pull');
    el.textContent = status.text;
    el.className = status.className;
    const marsTemp = mars.estimatedTempC;
    const marsZoneNote =
      sun.active && marsTemp >= -5 && marsTemp <= 55
        ? ' · Zona templada temporal: sus casquetes se descongelan.'
        : sun.phase === SolarPhase.WhiteDwarf
          ? ' · Congelado bajo la Enana Blanca.'
          : sun.phase === SolarPhase.BlackHole
            ? ' · Congelado en oscuridad total.'
            : '';
    requireElement('imp-mars-desc').textContent = mars.engulfed
      ? 'Absorbido por el Sol en expansión.'
      : mars.ejected
        ? isSupernovaEra
          ? 'Expulsado al espacio exterior tras la caída súbita de masa solar.'
          : 'Un encuentro cercano lanzó a Marte hacia el espacio exterior.'
        : mars.closeEncounters > 0
          ? `${mars.closeEncounters} encuentro(s) cercano(s) modificaron su excentricidad (tirón ${pull.toFixed(1)}×).`
          : `Temp. aprox.: ${formatRoundedCelsius(marsTemp)}${marsZoneNote}`;
  }

  const jupiter = state.solarPlanets.find((body) => body.name === 'Júpiter');
  const saturn = state.solarPlanets.find((body) => body.name === 'Saturno');
  const jupStatus = requireElement('imp-jup-status');
  const jupDesc = requireElement('imp-jup-desc');
  if (jupiter && saturn) {
    const jR = Math.hypot(jupiter.xAU, jupiter.zAU);
    const sR = Math.hypot(saturn.xAU, saturn.zAU);
    const ringPct = Math.round(sun.saturnRingIntegrity * 100);
    if (jupiter.ejected || saturn.ejected) {
      jupStatus.textContent = 'Expulsados';
      jupStatus.className = 'font-mono-tech text-red-300';
      jupDesc.textContent =
        `Júpiter en ${jR.toFixed(2)} UA (${formatRoundedCelsius(jupiter.estimatedTempC)}) · Saturno en ${sR.toFixed(2)} UA (${formatRoundedCelsius(saturn.estimatedTempC)}). Anillos de Saturno: ${ringPct}%.`;
    } else if (sun.active && sun.massSolar < 0.98) {
      jupStatus.textContent = 'Expandiendo órbitas';
      jupStatus.className = 'font-mono-tech text-[#f4b860]';
      const moonThaw =
        sun.phase === SolarPhase.RedGiant && sun.luminositySolar > 40
          ? ' Europa y Encélado se descongelan temporalmente.'
          : sun.phase === SolarPhase.WhiteDwarf
            ? ' Sus lunas heladas vuelven a congelarse.'
            : '';
      jupDesc.textContent =
        `Júpiter en ${jR.toFixed(2)} UA (${formatRoundedCelsius(jupiter.estimatedTempC)}) · Saturno en ${sR.toFixed(2)} UA (${formatRoundedCelsius(saturn.estimatedTempC)}). Hielo en anillos de Saturno: ${ringPct}%.${moonThaw}`;
    } else {
      jupStatus.textContent = 'Estables';
      jupStatus.className = 'font-mono-tech text-emerald-300';
      jupDesc.textContent =
        `Júpiter (${jR.toFixed(2)} UA, 318 M⊕) y Saturno (${sR.toFixed(2)} UA) integran sus órbitas vía RK4. Anillos de Saturno: ${ringPct}%.`;
    }
  }

  const uranus = state.solarPlanets.find((body) => body.name === 'Urano');
  const neptune = state.solarPlanets.find((body) => body.name === 'Neptuno');
  const iceStatus = requireElement('imp-ice-status');
  const iceDesc = requireElement('imp-ice-desc');
  if (uranus && neptune) {
    const uR = Math.hypot(uranus.xAU, uranus.zAU);
    const nR = Math.hypot(neptune.xAU, neptune.zAU);
    if (uranus.ejected || neptune.ejected) {
      iceStatus.textContent = 'Expulsado';
      iceStatus.className = 'font-mono-tech text-red-300';
      iceDesc.textContent =
        `Urano en ${uR.toFixed(2)} UA (${formatRoundedCelsius(uranus.estimatedTempC)}) · Neptuno en ${nR.toFixed(2)} UA (${formatRoundedCelsius(neptune.estimatedTempC)}). Perturbación gravitacional severa.`;
    } else if (sun.active && sun.massSolar < 0.98) {
      iceStatus.textContent = 'Expandiendo órbitas';
      iceStatus.className = 'font-mono-tech text-[#f4b860]';
      iceDesc.textContent =
        `Urano en ${uR.toFixed(2)} UA (${formatRoundedCelsius(uranus.estimatedTempC)}) · Neptuno en ${nR.toFixed(2)} UA (${formatRoundedCelsius(neptune.estimatedTempC)}). Se alejan al perder masa el Sol.`;
    } else if (uranus.eccentricity > 0.04 || neptune.eccentricity > 0.04) {
      iceStatus.textContent = 'Perturbados';
      iceStatus.className = 'font-mono-tech text-[#f4b860]';
      iceDesc.textContent =
        `Urano (${uR.toFixed(2)} UA, e=${uranus.eccentricity.toFixed(3)}) y Neptuno (${nR.toFixed(2)} UA, e=${neptune.eccentricity.toFixed(3)}) presentan órbitas alteradas.`;
    } else {
      iceStatus.textContent = 'Estables';
      iceStatus.className = 'font-mono-tech text-emerald-300';
      iceDesc.textContent =
        `Urano (${uR.toFixed(2)} UA, ${formatRoundedCelsius(uranus.estimatedTempC)}) y Neptuno (${nR.toFixed(2)} UA, ${formatRoundedCelsius(neptune.estimatedTempC)}) integran sus órbitas vía RK4.`;
    }
  }

  requireElement('imp-asteroids').textContent = `${state.asteroidsDeflected} desvíos`;
}

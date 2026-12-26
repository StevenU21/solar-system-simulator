import { SOLAR_PLANETS } from '../../config/catalogs';
import { PHYSICS_CONSTANTS } from '../../config/constants';
import { SolarPhase } from '../../config/enums';
import { SimulationState } from '../../types/simulation';
import { requireElement } from '../dom';
import { formatRoundedCelsius } from './formatters';

function formatOrbitalPeriod(days: number): string {
  if (days >= 730) {
    return `${(days / 365.25).toFixed(1)} años`;
  }
  return `${days.toFixed(0)} días`;
}

function formatRotationPeriod(hours: number): string {
  const isRetro = hours < 0;
  const absH = Math.abs(hours);
  const label = absH >= 48 ? `${(absH / 24).toFixed(absH >= 240 ? 0 : 1)} d` : `${absH.toFixed(1)} h`;
  return isRetro ? `${label} · retr.` : label;
}

export function syncPlanetInspectorControls(state: SimulationState): void {
  const name = state.selectedPlanetName;
  if (!name) {
    return;
  }
  const body = state.solarPlanets.find((item) => item.name === name);
  if (!body) {
    return;
  }
  const distAU = Math.hypot(body.xAU, body.zAU);
  const clampedDist = Math.max(0.25, Math.min(7.5, distAU));
  requireElement<HTMLInputElement>('pi-dist-slider').value = clampedDist.toFixed(2);
  requireElement('pi-dist-slider-val').textContent = `${clampedDist.toFixed(2)} UA`;

  requireElement<HTMLInputElement>('pi-mass-slider').value = body.massMultiplier.toFixed(2);
  requireElement('pi-mass-val').textContent = `${body.massMultiplier.toFixed(2)}×`;
}

export function renderPlanetInspector(state: SimulationState): void {
  const earthShell = requireElement('earth-telemetry-shell');
  const inspectorPanel = requireElement('planet-inspector-panel');
  const name = state.selectedPlanetName;

  if (!name) {
    earthShell.classList.remove('hidden');
    inspectorPanel.classList.add('hidden');
    return;
  }

  const config = SOLAR_PLANETS.find((item) => item.name === name);
  const body = state.solarPlanets.find((item) => item.name === name);
  if (!config || !body) {
    earthShell.classList.remove('hidden');
    inspectorPanel.classList.add('hidden');
    return;
  }

  earthShell.classList.add('hidden');
  inspectorPanel.classList.remove('hidden');

  requireElement('pi-name').textContent = config.name;
  requireElement('pi-category').textContent = config.category;

  const statusEl = requireElement('pi-status');
  if (body.engulfed) {
    statusEl.textContent = 'Engullido';
    statusEl.className = 'text-[10px] font-mono-tech font-semibold text-red-300';
  } else if (body.ejected) {
    statusEl.textContent = 'Expulsado';
    statusEl.className = 'text-[10px] font-mono-tech font-semibold text-red-300';
  } else if (body.eccentricity > 0.04 || body.closeEncounters > 0) {
    statusEl.textContent = 'Perturbado';
    statusEl.className = 'text-[10px] font-mono-tech font-semibold text-[#f4b860]';
  } else if (state.sun.active && state.sun.massSolar < 0.98) {
    statusEl.textContent = 'Expandiendo';
    statusEl.className = 'text-[10px] font-mono-tech font-semibold text-[#f4b860]';
  } else {
    statusEl.textContent = 'Estable';
    statusEl.className = 'text-[10px] font-mono-tech font-semibold text-emerald-300';
  }

  const rAU = Math.hypot(body.xAU, body.zAU);
  const scaleRatio = config.realDistanceAU / config.au;
  const realAU = rAU * scaleRatio;
  requireElement('pi-dist-au').textContent = `${rAU.toFixed(2)} UA`;
  requireElement('pi-dist-real').textContent = `Eq. real: ${realAU.toFixed(2)} UA`;

  const tempEl = requireElement('pi-temp');
  tempEl.textContent = formatRoundedCelsius(body.estimatedTempC);
  tempEl.className =
    body.estimatedTempC > 120
      ? 'text-sm font-medium font-mono-tech text-red-300 mt-0.5'
      : body.estimatedTempC < -80
        ? 'text-sm font-medium font-mono-tech text-sky-300 mt-0.5'
        : 'text-sm font-medium font-mono-tech text-emerald-300 mt-0.5';

  const tempNote =
    state.sun.phase === SolarPhase.BlackHole
      ? 'Sin luz solar'
      : state.sun.phase === SolarPhase.NeutronStar
        ? 'Bajo Púlsar tenue'
        : state.sun.phase === SolarPhase.Supernova
          ? 'Onda de supernova'
          : state.sun.phase === SolarPhase.WhiteDwarf
        ? 'Bajo Enana Blanca'
        : state.sun.phase === SolarPhase.RedGiant
          ? 'Calor de Gigante Roja'
          : body.estimatedTempC >= -5 && body.estimatedTempC <= 55
            ? 'Rango templado'
            : body.estimatedTempC > 55
              ? 'Zona cálida / extrema'
              : 'Zona fría';
  requireElement('pi-temp-note').textContent = tempNote;

  const vAU = Math.hypot(body.vxAU, body.vzAU);
  const speedKmS =
    ((vAU * PHYSICS_CONSTANTS.ASTRONOMICAL_UNIT_KM) / 86400) /
    Math.sqrt(Math.max(0.01, scaleRatio));
  const muSun =
    state.gravityMultiplier *
    PHYSICS_CONSTANTS.SUN_MU_AU3_PER_DAY2 *
    state.sun.massSolar;
  const realPeriodDays =
    2 * Math.PI * Math.sqrt(Math.pow(Math.max(0.25, realAU), 3) / Math.max(1e-9, muSun));
  requireElement('pi-speed').textContent = `${speedKmS.toFixed(1)} km/s`;
  requireElement('pi-period').textContent = `Periodo: ${formatOrbitalPeriod(realPeriodDays)}`;

  const rotSpeedLabel =
    config.rotationSpeedKmH >= 100
      ? Math.round(config.rotationSpeedKmH).toLocaleString('es')
      : config.rotationSpeedKmH.toFixed(1);
  requireElement('pi-rot-speed').textContent = `${rotSpeedLabel} km/h`;
  requireElement('pi-rot-period').textContent = `Día: ${formatRotationPeriod(config.rotationPeriodHours)}`;

  const effectiveMassEarth = config.massEarthUnits * body.massMultiplier;
  const effectiveG = config.surfaceGravityG * body.massMultiplier;
  requireElement('pi-ecc').textContent = `e = ${body.eccentricity.toFixed(3)}`;
  requireElement('pi-mass-summary').textContent =
    `Masa: ${effectiveMassEarth >= 10 ? effectiveMassEarth.toFixed(0) : effectiveMassEarth.toFixed(2)} M⊕`;
  requireElement('pi-gravity').textContent = `${effectiveG.toFixed(2)} g`;
  requireElement('pi-radius-val').textContent = `Radio: ${config.radiusEarthUnits.toFixed(2)} R⊕`;

  if (document.activeElement?.id !== 'pi-dist-slider') {
    const clampedDist = Math.max(0.25, Math.min(7.5, rAU));
    requireElement<HTMLInputElement>('pi-dist-slider').value = clampedDist.toFixed(2);
    requireElement('pi-dist-slider-val').textContent = `${clampedDist.toFixed(2)} UA`;
  }
  if (document.activeElement?.id !== 'pi-mass-slider') {
    requireElement<HTMLInputElement>('pi-mass-slider').value = body.massMultiplier.toFixed(2);
    requireElement('pi-mass-val').textContent = `${body.massMultiplier.toFixed(2)}×`;
  }

  let liveNote = `Órbita RK4 estable alrededor del Sol a ${rAU.toFixed(2)} UA.`;
  if (body.ejected) {
    liveNote =
      state.sun.phase === SolarPhase.Supernova ||
      state.sun.phase === SolarPhase.NeutronStar
        ? 'Expulsado por la pérdida súbita de masa de la supernova (>75%).'
        : 'Trayectoria hiperbólica: escapa de la gravedad solar hacia el espacio interestelar.';
  } else if (state.sun.phase === SolarPhase.BlackHole) {
    liveNote = 'Con 1.00 M☉ su órbita permanece intacta, pero la temperatura cae hacia el vacío.';
  } else if (state.sun.phase === SolarPhase.RedGiant) {
    liveNote = 'Al perder masa el Sol, su órbita se expande y la radiación extrema calienta su atmósfera.';
  } else if (state.sun.phase === SolarPhase.WhiteDwarf) {
    liveNote = 'Orbita en penumbra eterna alrededor del núcleo compacto de 0.55 M☉.';
  } else if (config.name === 'Júpiter') {
    liveNote = `Su masa (${body.massMultiplier.toFixed(2)}×) modula directamente las perturbaciones de Mercurio, Venus y Marte.`;
  } else if (config.name === 'Saturno') {
    liveNote = `Integridad actual de sus anillos de hielo: ${Math.round(state.sun.saturnRingIntegrity * 100)}%.`;
  } else if (body.closeEncounters > 0) {
    liveNote = `Acumula ${body.closeEncounters} encuentro(s) cercano(s) con el sistema Tierra-Luna.`;
  }
  requireElement('pi-live-note').textContent = liveNote;
  requireElement('pi-fact').textContent = config.funFact;

  document.querySelectorAll<HTMLButtonElement>('[data-inspect-planet]').forEach((btn) => {
    const target = btn.dataset.inspectPlanet;
    const isActive = target === name;
    btn.className = isActive
      ? 'py-1 px-1.5 rounded-md text-[9px] font-mono-tech font-semibold bg-[#f4b860]/20 text-[#f4b860] border border-[#f4b860]/55 transition'
      : 'py-1 px-1.5 rounded-md text-[9px] font-mono-tech text-slate-300 bg-blue-300/[0.06] hover:bg-blue-300/15 border border-blue-200/12 transition';
  });
}

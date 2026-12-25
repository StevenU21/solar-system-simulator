import { PHYSICS_CONSTANTS } from '../config/constants';
import { OrbitStatus } from '../config/enums';
import { renderClimateChart } from '../rendering/climateChart';
import { renderSkyPreview } from '../rendering/skyCanvas';
import { SimulationState, TelemetrySnapshot } from '../types/simulation';
import { requireElement } from './dom';

function formatSignedCelsius(tempC: number): string {
  return `${tempC >= 0 ? '+' : ''}${tempC.toFixed(1)} °C`;
}

export function syncSimulationStatusBadge(state: SimulationState): void {
  const dot = requireElement('hdr-status-dot');
  const label = requireElement('hdr-sim-state');

  if (state.status === OrbitStatus.Collided) {
    dot.className = 'w-2 h-2 rounded-full bg-red-400 shrink-0';
    label.textContent = 'COLISIÓN';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-400 leading-none';
  } else if (state.paused) {
    dot.className = 'w-2 h-2 rounded-full bg-amber-400 shrink-0';
    label.textContent = 'PAUSA';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-amber-400 leading-none';
  } else {
    dot.className = 'w-2 h-2 rounded-full bg-emerald-400 shrink-0';
    label.textContent = 'EN VIVO';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-emerald-400 leading-none';
  }
}

function renderHeaderHud(
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  requireElement('hdr-time').textContent =
    `Día ${Math.floor(state.daysElapsed).toLocaleString('es')} · Año ${telemetry.yearsElapsed.toFixed(1)}`;
  syncSimulationStatusBadge(state);
}

function renderSolarStatusPill(state: SimulationState): void {
  const solarPill = requireElement('solar-status-pill');
  if (state.solar.escaped) {
    solarPill.textContent = 'Escape solar';
    solarPill.className = 'text-[10px] font-mono-tech text-red-400';
  } else {
    solarPill.textContent = `${state.solar.rAU.toFixed(2)} UA · Estable`;
    solarPill.className = 'text-[10px] font-mono-tech text-emerald-400';
  }
}

function renderClimateTab(
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  const c = state.climate;
  const lifeInt = Math.round(c.lifeProb);

  requireElement('clim-temp-val').textContent = formatSignedCelsius(c.tempC);
  requireElement('clim-eq-temp').textContent = `Eq. ${formatSignedCelsius(c.targetTempC)}`;
  const markerPct = Math.max(0, Math.min(100, ((c.tempC + 120) / 270) * 100));
  requireElement('clim-temp-marker').style.left = `${markerPct.toFixed(1)}%`;
  requireElement('clim-flux').textContent = `Flujo solar: ${telemetry.solarFlux.toFixed(2)}×`;

  let climateLabel = 'Templado Habitable';
  let climateClass = 'font-medium text-emerald-400';
  if (state.status === OrbitStatus.Collided) {
    climateLabel = 'Superficie Fundida';
    climateClass = 'font-medium text-red-400';
  } else if (c.tempC < -30) {
    climateLabel = 'Tierra Bola de Nieve';
    climateClass = 'font-medium text-[#67b7ff]';
  } else if (c.tempC < 2) {
    climateLabel = 'Glaciación Severa';
    climateClass = 'font-medium text-[#67b7ff]';
  } else if (c.tempC > 85) {
    climateLabel = 'Invernadero Desbocado';
    climateClass = 'font-medium text-red-400';
  } else if (c.tempC > 38) {
    climateLabel = 'Tierra Hipercálida';
    climateClass = 'font-medium text-amber-400';
  }
  const stateLabelEl = requireElement('clim-state-label');
  stateLabelEl.textContent = climateLabel;
  stateLabelEl.className = climateClass;

  const lifeTextClass =
    lifeInt >= 65
      ? 'text-emerald-400'
      : lifeInt >= 30
        ? 'text-amber-400'
        : 'text-red-400';
  const lifeBgClass =
    lifeInt >= 65
      ? 'bg-emerald-400'
      : lifeInt >= 30
        ? 'bg-amber-400'
        : 'bg-red-400';
  const lifeValEl = requireElement('clim-life-val');
  lifeValEl.textContent = `${lifeInt}%`;
  lifeValEl.className = `text-lg font-semibold font-mono-tech ${lifeTextClass} leading-none`;

  const lifeBar = requireElement('clim-life-bar');
  lifeBar.style.width = `${lifeInt}%`;
  lifeBar.className = `h-full rounded-full ${lifeBgClass} transition-all duration-300`;

  requireElement('fac-temp').textContent = `${c.factors.temp}%`;
  requireElement('fac-temp-bar').style.width = `${c.factors.temp}%`;
  requireElement('fac-grav').textContent = `${c.factors.grav}%`;
  requireElement('fac-grav-bar').style.width = `${c.factors.grav}%`;
  requireElement('fac-tides').textContent = `${c.factors.tides}%`;
  requireElement('fac-tides-bar').style.width = `${c.factors.tides}%`;
  requireElement('fac-axial').textContent = `${c.factors.axial}%`;
  requireElement('fac-axial-bar').style.width = `${c.factors.axial}%`;

  requireElement('clim-ice-val').textContent = `${Math.round(c.iceCover * 100)}%`;
  requireElement('clim-water-val').textContent = `${Math.round(c.liquidWater * 100)}%`;
  requireElement('clim-atmo-val').textContent = `${c.atmosphere.toFixed(2)} atm`;
  requireElement('clim-axial-val').textContent = `${Math.round(c.axialStability * 100)}%`;

  let summary = 'Ecosistemas estables con océanos líquidos y clima moderado.';
  if (state.status === OrbitStatus.Collided) {
    summary = 'Extinción total instantánea: el impacto vaporizó la corteza y los océanos.';
  } else if (state.solar.escaped) {
    summary =
      'Al perder al Sol, la Tierra se congela hacia el cero absoluto; solo sobreviviría vida microbiana en fosas geotérmicas profundas.';
  } else if (c.iceCover > 0.75) {
    summary =
      'Retroalimentación hielo-albedo: los glaciares reflejan la luz solar atrapando al planeta en una Era de Hielo profunda.';
  } else if (c.tempC > 65) {
    summary =
      'La evaporación acelerada dispara el efecto invernadero, hirviendo los océanos y reduciendo drásticamente la habitabilidad.';
  } else if (state.status === OrbitStatus.Ruptured) {
    summary =
      'Sin su satélite estabilizador, el eje terrestre oscila de forma caótica a lo largo de décadas, generando estaciones extremas.';
  } else if (c.atmosphere < 0.35) {
    summary =
      'La baja gravedad superficial permite el escape atmosférico al espacio, desprotegiendo el agua líquida.';
  }
  requireElement('clim-summary').textContent = summary;

  if (!requireElement('tab-climate').classList.contains('hidden')) {
    const chartCanvas = requireElement<HTMLCanvasElement>('climate-chart');
    renderClimateChart(chartCanvas, state);
    const history = c.history;
    const spanEl = requireElement('clim-chart-span');
    if (history.length >= 2) {
      const first = history[0].years;
      const last = history[history.length - 1].years;
      spanEl.textContent = `${first.toFixed(1)}–${last.toFixed(1)}a`;
    } else if (history.length === 1) {
      spanEl.textContent = `${history[0].years.toFixed(1)}a`;
    } else {
      spanEl.textContent = '0.0a';
    }
  }
}

function renderOrbitTab(
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  const statusBadge = requireElement('orb-status-badge');
  const collisionCard = requireElement('collision-card');

  if (state.status === OrbitStatus.Collided) {
    statusBadge.textContent = 'Destruidos';
    statusBadge.className = 'text-[11px] font-medium text-red-400';
    collisionCard.classList.remove('hidden');
    requireElement('coll-vel').textContent =
      `Velocidad: ${state.collision.impactVelocityKmS.toFixed(1)} km/s`;
    requireElement('coll-energy').textContent =
      `Energía: ${state.collision.energyJoules.toExponential(2)} J (${state.collision.chicxulubEquivalent.toExponential(1)}× Chicxulub)`;
  } else {
    collisionCard.classList.add('hidden');
    if (state.status === OrbitStatus.Ruptured) {
      statusBadge.textContent = 'Órbita rota';
      statusBadge.className = 'text-[11px] font-medium text-red-400';
    } else if (state.status === OrbitStatus.Perturbed) {
      statusBadge.textContent = 'Perturbada';
      statusBadge.className = 'text-[11px] font-medium text-amber-400';
    } else {
      statusBadge.textContent = 'Estable';
      statusBadge.className = 'text-[11px] font-medium text-emerald-400';
    }
  }

  const isCollided = state.status === OrbitStatus.Collided;
  requireElement('orb-dist-now').textContent = isCollided
    ? '0.00× DL'
    : `${telemetry.currentDistanceDL.toFixed(2)}× DL`;
  requireElement('orb-dist-km').textContent = isCollided
    ? 'Impacto directo'
    : `${Math.round(telemetry.currentDistanceKm).toLocaleString('es')} km`;
  requireElement('orb-hill-pct').textContent = isCollided
    ? '--'
    : `${telemetry.hillOccupancyPct.toFixed(1)}%`;
  requireElement('orb-hill-km').textContent =
    `R_Hill: ${(telemetry.hillRadiusKm / 1e6).toFixed(2)}M km`;

  const tide = telemetry.tidalMultiplier;
  requireElement('orb-tide').textContent = `${tide >= 100 ? Math.round(tide) : tide.toFixed(1)}× Luna`;
  requireElement('orb-tide-desc').textContent =
    tide > 40
      ? 'Fricción geológica extrema'
      : tide > 6
        ? 'Megamareas continentales'
        : tide < 0.2
          ? 'Sin mareas lunares'
          : 'Mareas moderadas';
  requireElement('orb-period').textContent =
    state.status === OrbitStatus.Ruptured || isCollided
      ? 'Sin órbita'
      : `${telemetry.orbitalPeriodDays.toFixed(1)} días`;
  requireElement('orb-bary').textContent =
    `Baricentro: ${(telemetry.barycenterOffsetKm / 1000).toFixed(1)}k km`;

  const gEarth = telemetry.earthSurfaceGravityRel;
  const gComp = telemetry.companionSurfaceGravityRel;
  requireElement('phys-earth-g').textContent =
    `${(gEarth * PHYSICS_CONSTANTS.EARTH_SURFACE_GRAVITY_MS2).toFixed(2)} m/s² (${gEarth.toFixed(2)} g)`;
  requireElement('phys-earth-dens').textContent = `${telemetry.earthDensityGcm3.toFixed(2)} g/cm³`;
  requireElement('phys-comp-label').textContent = state.twinActive
    ? 'Tierra Extra'
    : 'La Luna';
  requireElement('phys-comp-g').textContent =
    `${(gComp * PHYSICS_CONSTANTS.EARTH_SURFACE_GRAVITY_MS2).toFixed(2)} m/s² (${gComp.toFixed(2)} g)`;
  requireElement('phys-comp-dens').textContent =
    `${telemetry.companionDensityGcm3.toFixed(2)} g/cm³`;
}

function renderPlanetsTab(
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  const pull = telemetry.planetaryPullFactor;
  requireElement('sys-total-mass').textContent = `${telemetry.totalMass.toFixed(2)} M⊕`;
  requireElement('sys-jupiter-ratio').textContent =
    `${telemetry.jupiterMassPct.toFixed(2)}% de Júpiter · ${telemetry.sunMassPct.toFixed(4)}% del Sol`;
  requireElement('imp-venus-pull').textContent = `${pull.toFixed(2)}× tirón`;
  requireElement('imp-mars-pull').textContent = `${pull.toFixed(2)}× tirón`;
  requireElement('imp-venus-desc').textContent =
    pull > 4
      ? 'Perturbación secular intensa: la excentricidad orbital de Venus oscilaría de forma notable.'
      : 'Perturbación sutil acumulada durante millones de años en la resonancia interior.';
  requireElement('imp-mars-desc').textContent =
    pull > 4
      ? 'Riesgo de desestabilización gradual de Marte y alteración severa de su inclinación axial.'
      : 'Amplificación moderada de los ciclos orbitales y climáticos marcianos.';
  requireElement('imp-asteroids').textContent = `${state.asteroidsDeflected} desvíos`;
}

function renderSkyTab(
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  const phase = telemetry.phase;
  const badge = requireElement('sky-phase-badge');
  badge.textContent =
    state.status === OrbitStatus.Collided
      ? 'Planetas destruidos'
      : `${phase.name} · ${phase.illumPct}%`;

  if (state.status === OrbitStatus.Collided) {
    requireElement('sky-ang-size').textContent = 'Escombros';
    requireElement('sky-deg').textContent = 'Nube incandescente';
    requireElement('sky-brightness').textContent = 'Resplandor ígneo';
    requireElement('sky-bright-max').textContent = 'Sin fases lunares';
    requireElement('sky-desc').textContent =
      'Tras la destrucción mutua, el cielo nocturno ya no existe: un disco ardiente de roca pulverizada rodea el vacío.';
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
      state.status === OrbitStatus.Ruptured
        ? 'Al escapar de la órbita, el astro se encoge lentamente hasta volverse un punto brillante errante en el cielo.'
        : phase.isSolarEclipse
          ? `Alineación directa con el Sol: ${state.twinActive ? 'la Tierra Extra' : 'la Luna'} produce un eclipse solar desde nuestra perspectiva.`
          : state.twinActive
            ? `Fase ${phase.name.toLowerCase()} (${phase.illumPct}%): un disco azulado ${telemetry.angularSizeMultiplier.toFixed(1)}× más ancho que la Luna con un ciclo de ~${Math.round(telemetry.orbitalPeriodDays)} días.`
            : `Fase ${phase.name.toLowerCase()} (${phase.illumPct}%): la Luna a ${telemetry.currentDistanceDL.toFixed(2)}× su distancia actual ocupa ${telemetry.angularSizeDegrees.toFixed(2)}° en el cielo.`;
    requireElement('sky-desc').textContent = desc;
  }

  if (!requireElement('tab-sky').classList.contains('hidden')) {
    const canvas = requireElement<HTMLCanvasElement>('sky-canvas');
    renderSkyPreview(canvas, state, telemetry);
  }
}

export function renderTelemetry(
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  renderHeaderHud(state, telemetry);
  renderSolarStatusPill(state);
  renderClimateTab(state, telemetry);
  renderOrbitTab(state, telemetry);
  renderPlanetsTab(state, telemetry);
  renderSkyTab(state, telemetry);
}

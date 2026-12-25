import { CLIMATE_SCENARIOS } from '../config/catalogs';
import { PHYSICS_CONSTANTS } from '../config/constants';
import { ClimateScenario, OrbitStatus } from '../config/enums';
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
    if (state.climate.tempC > 525) {
      dot.className = 'w-2 h-2 rounded-full bg-red-400 shrink-0';
      label.textContent = 'COLISIÓN';
      label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none';
    } else if (state.climate.lifeProb >= 5) {
      dot.className = 'w-2 h-2 rounded-full bg-emerald-400 shrink-0';
      label.textContent = 'RENACIMIENTO';
      label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-emerald-300 leading-none';
    } else {
      dot.className = 'w-2 h-2 rounded-full bg-[#f4b860] shrink-0';
      label.textContent = 'POST-IMPACTO';
      label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#f4b860] leading-none';
    }
  } else if (state.paused) {
    dot.className = 'w-2 h-2 rounded-full bg-[#f4b860] shrink-0';
    label.textContent = 'PAUSA';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#f4b860] leading-none';
  } else {
    dot.className = 'w-2 h-2 rounded-full bg-emerald-400 shrink-0';
    label.textContent = 'EN VIVO';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-emerald-300 leading-none';
  }
}

function renderLiveStoryAndHints(
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  const banner = requireElement('live-story-banner');
  const titleEl = requireElement('live-story-title');
  const textEl = requireElement('live-story-text');

  let title = 'Planeta en equilibrio';
  let text = 'Clima templado, océanos líquidos y órbita lunar estable.';
  let borderClass = 'border-l-emerald-400';

  if (state.status === OrbitStatus.Collided) {
    const temp = state.climate.tempC;
    const proto = state.collision.protoMoonProgress;
    if (temp > 525) {
      title = 'Océano de magma global';
      text = `La Luna formó un anillo incandescente; la Tierra brilla sobre 525 °C en ${state.solar.rAU.toFixed(2)} UA.`;
      borderClass = 'border-l-red-400';
    } else if (state.climate.lifeProb >= 15) {
      title = 'Tierra renacida con Proto-Luna';
      text = 'La biosfera resurge sobre los océanos mientras el anillo se disipa y la Proto-Luna migra hacia afuera.';
      borderClass = 'border-l-emerald-400';
    } else if (state.climate.iceCover >= 0.25) {
      title = proto >= 0.25 ? 'Planeta helado con Proto-Luna' : 'Planeta helado con anillo';
      text = 'La corteza ya no emite luz roja; el vapor re-condensado se congela bajo un anillo rocoso fino.';
      borderClass = 'border-l-[#5eb8ff]';
    } else if (state.climate.liquidWater >= 0.15) {
      title = proto >= 0.25 ? 'Océanos primordiales y Proto-Luna' : 'Océanos primordiales estériles';
      text = 'El vapor retenido volvió a llover formando mares sobre basalto oscuro; una nueva luna orbita afuera.';
      borderClass = 'border-l-[#5eb8ff]';
    } else {
      title = 'Corteza basáltica oscura';
      text = 'Por debajo de 525 °C la incandescencia se apagó; el anillo se enfría a roca gris y polvo fino.';
      borderClass = 'border-l-[#f4b860]';
    }
  } else if (state.solar.escaped) {
    title = 'Tierra errante sin Sol';
    text = 'La radiación solar cae hacia cero y los océanos se congelan en el espacio.';
    borderClass = 'border-l-[#5eb8ff]';
  } else if (state.status === OrbitStatus.Ruptured) {
    title = 'La Luna escapó';
    text = 'Sin su satélite, el eje terrestre oscila y las estaciones se vuelven extremas.';
    borderClass = 'border-l-[#f4b860]';
  } else if (state.climate.tempC > 65) {
    title = 'Invernadero desbocado';
    text = 'El calor extremo evapora los océanos y reduce la probabilidad de vida.';
    borderClass = 'border-l-red-400';
  } else if (state.climate.iceCover > 0.75) {
    title = 'Glaciación profunda';
    text = 'El hielo refleja la luz solar y atrapa a la Tierra en un frío severo.';
    borderClass = 'border-l-[#5eb8ff]';
  } else if (state.climate.event !== ClimateScenario.Normal) {
    title = `Escenario: ${CLIMATE_SCENARIOS[state.climate.event].label}`;
    text = 'Observa la gráfica de historial o pulsa +10a para ver la evolución climática.';
    borderClass = 'border-l-[#f4b860]';
  } else if (state.earthMass >= 3.0) {
    title = 'Mundo tipo Supertierra';
    text = 'La alta gravedad retiene una atmósfera densa y acelera la órbita lunar.';
    borderClass = 'border-l-[#5eb8ff]';
  } else if (telemetry.earthSurfaceGravityRel < 0.45) {
    title = 'Gravedad insuficiente';
    text = 'La atmósfera escapa poco a poco hacia el espacio y cae la habitabilidad.';
    borderClass = 'border-l-[#f4b860]';
  } else if (state.status === OrbitStatus.Perturbed) {
    title = 'Órbita lunar perturbada';
    text = 'La gravedad del Sol deforma la trayectoria de la Luna y amenaza con romperla.';
    borderClass = 'border-l-[#f4b860]';
  }

  banner.className = `px-3.5 py-2.5 bg-blue-300/[0.05] border-b border-blue-200/15 border-l-2 ${borderClass} space-y-0.5`;
  titleEl.textContent = title;
  textEl.textContent = text;

  const moonHint = requireElement('lab-moon-hint');
  if (state.status === OrbitStatus.Collided) {
    const proto = state.collision.protoMoonProgress;
    if (state.collision.postCollisionYears < 25) {
      moonHint.textContent = 'Anillo lunar caliente enfriándose rápido hacia roca gris.';
    } else if (proto >= 0.25) {
      moonHint.textContent = `Más allá del límite de Roche se agrupa una Proto-Luna (${Math.round(proto * 100)}%).`;
    } else {
      moonHint.textContent = 'Restos lunares enfriados formando un anillo rocoso cada vez más fino.';
    }
  } else if (state.status === OrbitStatus.Ruptured) {
    moonHint.textContent = 'La Luna superó la Esfera de Hill y se aleja de la Tierra.';
  } else if (telemetry.currentDistanceDL < 0.65) {
    moonHint.textContent = 'Muy cerca: mareas gigantes y riesgo alto de colisión.';
  } else if (telemetry.hillOccupancyPct > 55) {
    moonHint.textContent = 'Cerca del límite de Hill: el Sol puede arrancar la Luna de su órbita.';
  } else {
    moonHint.textContent = 'Órbita estable con mareas oceánicas regulares.';
  }

  const earthHint = requireElement('lab-earth-hint');
  const g = telemetry.earthSurfaceGravityRel;
  if (g < 0.45) {
    earthHint.textContent = `Gravedad ${g.toFixed(2)} g: demasiado baja, la atmósfera escapa al espacio.`;
  } else if (g > 1.75) {
    earthHint.textContent = `Gravedad ${g.toFixed(2)} g: atmósfera muy densa y fuerte peso superficial.`;
  } else {
    earthHint.textContent = `Gravedad ${g.toFixed(2)} g: retiene bien una atmósfera habitable.`;
  }

  const sunHint = requireElement('lab-sun-hint');
  if (state.solar.escaped) {
    sunHint.textContent = 'Fuera de órbita solar: sin calor del Sol la superficie se congela.';
  } else if (state.solar.rAU < 0.85) {
    sunHint.textContent = 'Demasiado cerca del Sol: calor extremo y evaporación oceánica.';
  } else if (state.solar.rAU > 1.38) {
    sunHint.textContent = 'Zona fría: la luz solar es débil y el agua tiende a congelarse.';
  } else {
    sunHint.textContent = 'Zona habitable: permite océanos líquidos estables.';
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
    solarPill.textContent = 'Escape';
    solarPill.className = 'text-[9px] font-mono-tech text-red-300';
  } else {
    solarPill.textContent = `${state.solar.rAU.toFixed(2)} UA`;
    solarPill.className = 'text-[9px] font-mono-tech text-emerald-300';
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
  let climateClass = 'font-medium text-emerald-300';
  if (state.status === OrbitStatus.Collided) {
    if (c.tempC > 525) {
      climateLabel = 'Océano de Magma';
      climateClass = 'font-medium text-red-300';
    } else if (c.lifeProb >= 15) {
      climateLabel = 'Renacimiento Biológico';
      climateClass = 'font-medium text-emerald-300';
    } else if (c.iceCover >= 0.25) {
      climateLabel = 'Mundo Helado Estéril';
      climateClass = 'font-medium text-[#5eb8ff]';
    } else if (c.liquidWater >= 0.15) {
      climateLabel = 'Océano Primordial';
      climateClass = 'font-medium text-[#5eb8ff]';
    } else {
      climateLabel = 'Basalto Oscuro';
      climateClass = 'font-medium text-slate-300';
    }
  } else if (c.tempC < -30) {
    climateLabel = 'Tierra Bola de Nieve';
    climateClass = 'font-medium text-[#5eb8ff]';
  } else if (c.tempC < 2) {
    climateLabel = 'Glaciación Severa';
    climateClass = 'font-medium text-[#5eb8ff]';
  } else if (c.tempC > 85) {
    climateLabel = 'Invernadero Desbocado';
    climateClass = 'font-medium text-red-300';
  } else if (c.tempC > 38) {
    climateLabel = 'Tierra Hipercálida';
    climateClass = 'font-medium text-[#f4b860]';
  }
  const stateLabelEl = requireElement('clim-state-label');
  stateLabelEl.textContent = climateLabel;
  stateLabelEl.className = climateClass;

  const lifeTextClass =
    lifeInt >= 65
      ? 'text-emerald-300'
      : lifeInt >= 30
        ? 'text-[#f4b860]'
        : 'text-red-300';
  const lifeBgClass =
    lifeInt >= 65
      ? 'bg-emerald-400'
      : lifeInt >= 30
        ? 'bg-[#f4b860]'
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
    if (c.tempC > 525) {
      summary =
        'Por encima de 525 °C (punto de Draper) la lava emite luz roja visible. La gravedad retiene una atmósfera densa de vapor y CO2.';
    } else if (c.lifeProb >= 15) {
      summary =
        'La vida microbiana y vegetal vuelve a colonizar continentes y océanos bajo la Proto-Luna mientras el anillo residual se desvanece.';
    } else if (c.iceCover >= 0.25) {
      summary =
        'Bajo 525 °C desaparece la incandescencia; el vapor retenido se congela sobre el basalto oscuro mientras el anillo se adelgaza.';
    } else if (c.liquidWater >= 0.15) {
      const potential =
        c.factors.temp >= 50 && c.factors.grav >= 50
          ? 'La habitabilidad física ya se recuperó, pero el planeta sigue estéril: el renacimiento biológico inicia tras ~1,500 años.'
          : 'El vapor de agua volvió a condensarse en océanos oscuros estériles.';
      summary = potential;
    } else {
      summary =
        'La corteza ya se enfrió bajo 525 °C y se ve negra/gris sin brillo rojo, envuelta por vapor residual y un anillo de roca gris.';
    }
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
  const collDesc = requireElement('coll-desc');
  const isCollided = state.status === OrbitStatus.Collided;
  const hasSatellite = telemetry.hasActiveSatellite;

  if (isCollided) {
    const proto = state.collision.protoMoonProgress;
    const isHot = state.climate.tempC > 525;
    statusBadge.textContent =
      state.climate.lifeProb >= 15
        ? 'Renacida + Proto-Luna'
        : hasSatellite
          ? 'Tierra + Proto-Luna'
          : 'Tierra + Anillo';
    statusBadge.className =
      state.climate.lifeProb >= 15
        ? 'text-[11px] font-medium text-emerald-300'
        : 'text-[11px] font-medium text-[#f4b860]';

    collisionCard.classList.remove('hidden');
    collisionCard.className = isHot
      ? 'px-3.5 py-3 bg-red-500/10 border-l-2 border-red-400 space-y-1'
      : 'px-3.5 py-3 bg-blue-300/[0.06] border-l-2 border-[#f4b860] space-y-1';
    requireElement('coll-vel').textContent =
      `Velocidad: ${state.collision.impactVelocityKmS.toFixed(1)} km/s`;
    requireElement('coll-energy').textContent =
      `Energía: ${state.collision.energyJoules.toExponential(2)} J (${state.collision.chicxulubEquivalent.toExponential(1)}× Chicxulub)`;
    requireElement('coll-age').textContent =
      proto >= 0.02
        ? `Tras impacto: ${Math.round(state.collision.postCollisionYears).toLocaleString('es')} a · Proto-Luna ${Math.round(proto * 100)}%`
        : `Tras el impacto: ${state.collision.postCollisionYears.toFixed(1)} años`;
    collDesc.textContent = isHot
      ? 'La Tierra sigue en su órbita solar como océano de magma bajo un anillo caliente recién formado.'
      : state.climate.lifeProb >= 15
        ? 'El anillo residual se disipa lentamente mientras la Proto-Luna se aleja por fricción de marea y estabiliza el eje.'
        : hasSatellite
          ? 'La Proto-Luna ya orbita fuera del límite de Roche generando mareas reales y alejándose gradualmente.'
          : 'La corteza ya se enfrió bajo 525 °C; los restos lunares orbitan como anillo rocoso cada vez más plano.';
  } else {
    collisionCard.classList.add('hidden');
    if (state.status === OrbitStatus.Ruptured) {
      statusBadge.textContent = 'Órbita rota';
      statusBadge.className = 'text-[11px] font-medium text-red-300';
    } else if (state.status === OrbitStatus.Perturbed) {
      statusBadge.textContent = 'Perturbada';
      statusBadge.className = 'text-[11px] font-medium text-[#f4b860]';
    } else {
      statusBadge.textContent = 'Estable';
      statusBadge.className = 'text-[11px] font-medium text-emerald-300';
    }
  }

  requireElement('orb-dist-now').textContent = hasSatellite
    ? `${telemetry.currentDistanceDL.toFixed(2)}× DL`
    : 'Anillo';
  requireElement('orb-dist-km').textContent = hasSatellite
    ? `${Math.round(telemetry.currentDistanceKm).toLocaleString('es')} km`
    : `Anillo ${Math.round(state.collision.ringRemaining * 100)}%`;
  requireElement('orb-hill-pct').textContent = hasSatellite
    ? `${telemetry.hillOccupancyPct.toFixed(1)}%`
    : '--';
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
    state.status === OrbitStatus.Ruptured || !hasSatellite
      ? 'Sin órbita'
      : telemetry.orbitalPeriodDays < 2
        ? `${(telemetry.orbitalPeriodDays * 24).toFixed(1)} h`
        : `${telemetry.orbitalPeriodDays.toFixed(1)} días`;
  requireElement('orb-bary').textContent = hasSatellite
    ? `Baricentro: ${telemetry.barycenterOffsetKm < 1000 ? `${Math.round(telemetry.barycenterOffsetKm)} km` : `${(telemetry.barycenterOffsetKm / 1000).toFixed(1)}k km`}`
    : 'Sin satélite';

  const gEarth = telemetry.earthSurfaceGravityRel;
  const gMoon = telemetry.moonSurfaceGravityRel;
  requireElement('phys-earth-g').textContent =
    `${(gEarth * PHYSICS_CONSTANTS.EARTH_SURFACE_GRAVITY_MS2).toFixed(2)} m/s² (${gEarth.toFixed(2)} g)`;
  requireElement('phys-earth-dens').textContent = `${telemetry.earthDensityGcm3.toFixed(2)} g/cm³`;
  requireElement('phys-moon-label').textContent = telemetry.satelliteLabel;
  requireElement('phys-moon-g').textContent = hasSatellite
    ? `${(gMoon * PHYSICS_CONSTANTS.EARTH_SURFACE_GRAVITY_MS2).toFixed(2)} m/s² (${gMoon.toFixed(2)} g)`
    : '--';
  requireElement('phys-moon-dens').textContent = hasSatellite
    ? `${telemetry.moonDensityGcm3.toFixed(2)} g/cm³`
    : '--';
}

function formatPlanetStatus(
  eccentricity: number,
  encounters: number,
  ejected: boolean
): string {
  if (ejected) {
    return 'Expulsado';
  }
  if (encounters > 0 || eccentricity > 0.04) {
    return `Desviado (e=${eccentricity.toFixed(3)})`;
  }
  if (eccentricity > 0.008) {
    return `Perturbado (e=${eccentricity.toFixed(3)})`;
  }
  return `Estable (e=${eccentricity.toFixed(3)})`;
}

function renderPlanetsTab(
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  const pull = telemetry.planetaryPullFactor;
  requireElement('sys-total-mass').textContent = `${telemetry.totalMass.toFixed(2)} M⊕`;
  requireElement('sys-jupiter-ratio').textContent =
    `${telemetry.jupiterMassPct.toFixed(2)}% de Júpiter · ${telemetry.sunMassPct.toFixed(4)}% del Sol`;

  const venus = state.solarPlanets.find((body) => body.name === 'Venus');
  const mars = state.solarPlanets.find((body) => body.name === 'Marte');

  const venusPullEl = requireElement('imp-venus-pull');
  if (venus) {
    venusPullEl.textContent = formatPlanetStatus(
      venus.eccentricity,
      venus.closeEncounters,
      venus.ejected
    );
    venusPullEl.className = venus.ejected
      ? 'font-mono-tech text-red-300'
      : venus.closeEncounters > 0 || venus.eccentricity > 0.04
        ? 'font-mono-tech text-[#f4b860]'
        : 'font-mono-tech text-[#5eb8ff]';
    requireElement('imp-venus-desc').textContent = venus.ejected
      ? 'Un encuentro cercano lanzó a Venus fuera de su órbita solar.'
      : venus.closeEncounters > 0
        ? `${venus.closeEncounters} encuentro(s) cercano(s) con la Tierra alteraron su trayectoria (tirón ${pull.toFixed(1)}×).`
        : 'Física N-cuerpos activa: sin acercamientos, el Sol mantiene casi intacta su órbita.';
  }

  const marsPullEl = requireElement('imp-mars-pull');
  if (mars) {
    marsPullEl.textContent = formatPlanetStatus(
      mars.eccentricity,
      mars.closeEncounters,
      mars.ejected
    );
    marsPullEl.className = mars.ejected
      ? 'font-mono-tech text-red-300'
      : mars.closeEncounters > 0 || mars.eccentricity > 0.04
        ? 'font-mono-tech text-[#f4b860]'
        : 'font-mono-tech text-[#5eb8ff]';
    requireElement('imp-mars-desc').textContent = mars.ejected
      ? 'Un encuentro cercano lanzó a Marte hacia el espacio exterior.'
      : mars.closeEncounters > 0
        ? `${mars.closeEncounters} encuentro(s) cercano(s) modificaron su excentricidad orbital (tirón ${pull.toFixed(1)}×).`
        : 'Física N-cuerpos activa frente al Sol, la Tierra y Júpiter; acércalo o sube la masa terrestre para desviarlo.';
  }

  requireElement('imp-asteroids').textContent = `${state.asteroidsDeflected} desvíos`;
}

function renderSkyTab(
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  const phase = telemetry.phase;
  const badge = requireElement('sky-phase-badge');
  badge.textContent = telemetry.hasActiveSatellite
    ? `${phase.name} · ${phase.illumPct}%`
    : phase.name;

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
      state.status === OrbitStatus.Collided
        ? `Anillo residual (${Math.round(state.collision.ringRemaining * 100)}%) y Proto-Luna en fase ${phase.name.toLowerCase()} (${phase.illumPct}%), ocupando ${telemetry.angularSizeDegrees.toFixed(2)}° en el cielo.`
        : state.status === OrbitStatus.Ruptured
          ? 'Al escapar de la órbita, la Luna se encoge lentamente hasta volverse un punto brillante errante en el cielo.'
          : phase.isSolarEclipse
            ? 'Alineación directa con el Sol: la Luna produce un eclipse solar desde nuestra perspectiva.'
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
  renderLiveStoryAndHints(state, telemetry);
  renderSolarStatusPill(state);
  renderClimateTab(state, telemetry);
  renderOrbitTab(state, telemetry);
  renderPlanetsTab(state, telemetry);
  renderSkyTab(state, telemetry);
}

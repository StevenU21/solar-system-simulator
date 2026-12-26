import { CLIMATE_SCENARIOS } from '../config/catalogs';
import { PHYSICS_CONSTANTS } from '../config/constants';
import { ClimateScenario, OrbitStatus, SolarPhase } from '../config/enums';
import { getSolarPhaseLabel } from '../physics/solarEvolution';
import { renderClimateChart } from '../rendering/climateChart';
import { renderSkyPreview } from '../rendering/skyCanvas';
import {
  SimulationState,
  SolarPlanetBodyState,
  TelemetrySnapshot
} from '../types/simulation';
import { requireElement } from './dom';

function formatSignedCelsius(tempC: number): string {
  return `${tempC >= 0 ? '+' : ''}${tempC.toFixed(1)} °C`;
}

function formatRoundedCelsius(tempC: number): string {
  return `${tempC >= 0 ? '+' : ''}${Math.round(tempC)} °C`;
}

export function syncSimulationStatusBadge(state: SimulationState): void {
  const dot = requireElement('hdr-status-dot');
  const label = requireElement('hdr-sim-state');

  if (state.solar.engulfed) {
    dot.className = 'w-2 h-2 rounded-full bg-red-400 shrink-0';
    label.textContent = 'ENGULLIDA';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none';
  } else if (state.sun.phase === SolarPhase.RedGiant) {
    dot.className = 'w-2 h-2 rounded-full bg-red-400 shrink-0';
    label.textContent = 'GIGANTE ROJA';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none';
  } else if (state.sun.phase === SolarPhase.PlanetaryNebula) {
    dot.className = 'w-2 h-2 rounded-full bg-cyan-300 shrink-0';
    label.textContent = 'NEBULOSA';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-cyan-200 leading-none';
  } else if (state.sun.phase === SolarPhase.WhiteDwarf) {
    dot.className = 'w-2 h-2 rounded-full bg-[#5eb8ff] shrink-0';
    label.textContent = 'ENANA BLANCA';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#5eb8ff] leading-none';
  } else if (state.sun.phase === SolarPhase.BlackHole) {
    dot.className = 'w-2 h-2 rounded-full bg-violet-400 shrink-0';
    label.textContent = 'AGUJERO NEGRO';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-violet-300 leading-none';
  } else if (state.sun.phase === SolarPhase.Subgiant) {
    dot.className = 'w-2 h-2 rounded-full bg-[#f4b860] shrink-0';
    label.textContent = 'SUBGIGANTE';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-[#f4b860] leading-none';
  } else if (state.intruder.active && !state.intruder.departed) {
    dot.className = 'w-2 h-2 rounded-full bg-orange-400 shrink-0';
    label.textContent = 'INTRUSA';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-orange-300 leading-none';
  } else if (state.asteroidImpact.active && !state.asteroidImpact.impacted) {
    dot.className = 'w-2 h-2 rounded-full bg-red-400 shrink-0';
    label.textContent = 'ASTEROIDE 10 KM';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none';
  } else if (state.asteroidImpact.impacted && state.asteroidImpact.yearsSinceImpact < 22) {
    dot.className = 'w-2 h-2 rounded-full bg-orange-400 shrink-0';
    label.textContent = 'INVIERNO IMPACTO';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-orange-300 leading-none';
  } else if (state.solarStorm.active && !state.solarStorm.hitEarth) {
    dot.className = 'w-2 h-2 rounded-full bg-cyan-300 shrink-0';
    label.textContent = 'TORMENTA SOLAR';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-cyan-200 leading-none';
  } else if (
    state.solarStorm.active &&
    state.solarStorm.hitEarth &&
    state.solarStorm.auroraIntensity > 0.08
  ) {
    dot.className = 'w-2 h-2 rounded-full bg-emerald-400 shrink-0';
    label.textContent = 'AURORAS · G5';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-emerald-300 leading-none';
  } else if (state.status === OrbitStatus.Collided) {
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

  if (state.solar.engulfed) {
    title = 'Tierra y Luna engullidas';
    text = 'El radio de la Gigante Roja absorbió la órbita terrestre; observa el destino de Marte, Júpiter y Saturno.';
    borderClass = 'border-l-red-400';
  } else if (state.sun.phase === SolarPhase.PlanetaryNebula) {
    title = 'Nebulosa Planetaria';
    text = 'El Sol expulsa sus capas exteriores; todos los planetas sobrevivientes migran hacia afuera al caer la masa solar.';
    borderClass = 'border-l-cyan-300';
  } else if (state.sun.phase === SolarPhase.WhiteDwarf) {
    if (state.climate.lifeProb >= 20) {
      title = 'Refugio junto a la Enana Blanca';
      text = 'La Tierra rescatada descongela sus océanos en la estrecha zona habitable (0.06 UA), aunque la marea solar arranca a la Luna.';
      borderClass = 'border-l-emerald-400';
    } else if (state.climate.liquidWater >= 0.15 || state.climate.tempC >= 5) {
      title = 'Océanos junto a la Enana Blanca';
      text =
        state.status === OrbitStatus.Collided
          ? 'La Tierra rescatada mantiene agua líquida en 0.06 UA; tras el impacto, la biosfera tarda siglos en recuperarse.'
          : 'La Tierra rescatada descongela sus océanos gracias al calor compacto de la Enana Blanca en 0.06 UA.';
      borderClass = 'border-l-[#5eb8ff]';
    } else if (state.climate.atmosphere >= 0.5) {
      title = 'Tierra rescatada congelada';
      text = 'Al alejarla durante la Gigante Roja conservó su atmósfera y hielo. Acércala a 0.06 UA para probar la zona habitable.';
      borderClass = 'border-l-[#5eb8ff]';
    } else {
      title = 'Enana Blanca fría';
      text = 'Queda un núcleo compacto de 0.55 M☉; el sistema solar sobreviviente queda congelado y en penumbra eterna.';
      borderClass = 'border-l-[#5eb8ff]';
    }
  } else if (state.sun.phase === SolarPhase.RedGiant) {
    title = 'El Sol es una Gigante Roja';
    text = `Luminosidad ${Math.round(state.sun.luminositySolar)}× L☉ y masa ${state.sun.massSolar.toFixed(2)} M☉: las órbitas se expanden mientras los planetas interiores arden o son engullidos.`;
    borderClass = 'border-l-red-400';
  } else if (state.sun.phase === SolarPhase.BlackHole) {
    title = 'Sol colapsado en Agujero Negro';
    text = 'La masa sigue en 1.00 M☉: todas las órbitas continúan intactas, pero sin luz la superficie se congela hacia -240 °C.';
    borderClass = 'border-l-violet-400';
  } else if (state.sun.phase === SolarPhase.Subgiant) {
    title = 'El Sol entra en Subgigante';
    text = 'El brillo solar sube con fuerza; los océanos terrestres empiezan a hervir y el viento estelar erosiona la atmósfera.';
    borderClass = 'border-l-[#f4b860]';
  } else if (state.intruder.active && !state.intruder.departed) {
    const dSun = Math.hypot(state.intruder.xAU, state.intruder.zAU);
    const dEarth = Math.hypot(
      state.intruder.xAU - state.solar.xAU,
      state.intruder.zAU - state.solar.zAU
    );
    title = state.intruder.perihelionPassed
      ? 'Estrella intrusa alejándose'
      : 'Estrella intrusa en el sistema';
    text = `Enana naranja (0.75 M☉) a ${dSun.toFixed(2)} UA del Sol y ${dEarth.toFixed(2)} UA de la Tierra; su gravedad deforma todas las órbitas.`;
    borderClass = 'border-l-orange-400';
  } else if (state.status === OrbitStatus.Collided) {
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
  } else if (state.asteroidImpact.active && !state.asteroidImpact.impacted) {
    title = 'Asteroide de 10 km en rumbo';
    text = 'Bólido tipo Chicxulub entrando hacia la superficie iluminada; levantará una nube global de polvo y hollín.';
    borderClass = 'border-l-red-400';
  } else if (state.asteroidImpact.impacted && state.asteroidImpact.yearsSinceImpact < 22) {
    title = 'Invierno de Impacto (Chicxulub)';
    text = `Año ${state.asteroidImpact.yearsSinceImpact.toFixed(1)} post-impacto: el hollín global bloquea la luz solar y frena la fotosíntesis.`;
    borderClass = 'border-l-[#f4b860]';
  } else if (
    state.asteroidImpact.impacted &&
    state.asteroidImpact.yearsSinceImpact >= 22 &&
    state.climate.lifeProb < 82
  ) {
    title = 'Recuperación tras extinción';
    text = 'El polvo estratosférico se disipa, el CO2 modera el frío y los ecosistemas sobrevivientes vuelven a expandirse.';
    borderClass = 'border-l-emerald-400';
  } else if (state.solarStorm.active && !state.solarStorm.hitEarth) {
    title = 'Eyección Solar (CME) en camino';
    text = `Onda de plasma a ${state.solarStorm.frontAU.toFixed(2)} UA avanzando hacia la Tierra (${state.solar.rAU.toFixed(2)} UA) sin alterar órbitas.`;
    borderClass = 'border-l-[#f4b860]';
  } else if (
    state.solarStorm.active &&
    state.solarStorm.hitEarth &&
    state.solarStorm.auroraIntensity > 0.05
  ) {
    title = 'Tormenta Geomagnética y Auroras';
    text = 'El campo magnético desvía el plasma solar hacia los polos, encendiendo auroras boreales sin alterar órbitas ni clima.';
    borderClass = 'border-l-emerald-400';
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
  if (state.solar.engulfed) {
    moonHint.textContent = 'La Tierra y la Luna fueron absorbidas por la envoltura solar.';
  } else if (state.status === OrbitStatus.Collided) {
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
  } else if (state.sun.active && state.sun.massSolar < 0.95) {
    moonHint.textContent = 'Al bajar la masa solar, la Esfera de Hill crece y retiene mejor a la Luna.';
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
  if (state.solar.engulfed) {
    sunHint.textContent = 'La Tierra fue absorbida por la Gigante Roja. Pulsa Restaurar para reiniciar.';
  } else if (state.sun.phase === SolarPhase.BlackHole) {
    sunHint.textContent = 'Agujero Negro (1.00 M☉, R_s ~3 km): la gravedad no cambia, solo se apaga la luz.';
  } else if (state.sun.active) {
    const cappedYears = Math.min(500, Math.round(state.sun.elapsedYears));
    sunHint.textContent = `${getSolarPhaseLabel(state.sun.phase)} (${cappedYears}/500 a) · Masa ${state.sun.massSolar.toFixed(2)} M☉.`;
  } else if (state.solar.escaped) {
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
  const hdrTime = requireElement('hdr-time');
  if (state.sun.epochYearOffset > 0) {
    const futureYear = state.sun.epochYearOffset + state.sun.elapsedYears;
    const wholeYear = Math.floor(futureYear);
    const dayOfYear = Math.floor((futureYear - wholeYear) * PHYSICS_CONSTANTS.SIDEREAL_YEAR_DAYS);
    hdrTime.textContent = `Año +${wholeYear.toLocaleString('es')} · Día ${dayOfYear}`;
  } else {
    hdrTime.textContent =
      `Día ${Math.floor(state.daysElapsed).toLocaleString('es')} · Año ${telemetry.yearsElapsed.toFixed(1)}`;
  }
  syncSimulationStatusBadge(state);
}

function renderSolarStatusPill(state: SimulationState): void {
  const solarPill = requireElement('solar-status-pill');
  if (state.solar.engulfed) {
    solarPill.textContent = 'Engullida';
    solarPill.className = 'text-[9px] font-mono-tech text-red-300';
  } else if (state.solar.escaped) {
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

  requireElement('clim-temp-val').textContent = state.solar.engulfed
    ? '> 3,000 °C'
    : formatSignedCelsius(c.tempC);
  requireElement('clim-eq-temp').textContent = state.solar.engulfed
    ? 'Interior solar'
    : `Eq. ${formatSignedCelsius(c.targetTempC)}`;
  const markerPct = Math.max(0, Math.min(100, ((c.tempC + 120) / 270) * 100));
  requireElement('clim-temp-marker').style.left = `${markerPct.toFixed(1)}%`;
  requireElement('clim-flux').textContent = state.solar.engulfed
    ? 'Flujo solar: plasma'
    : state.sun.phase === SolarPhase.BlackHole
      ? 'Flujo solar: 0.00× (sin luz)'
      : `Flujo solar: ${telemetry.solarFlux >= 10 ? Math.round(telemetry.solarFlux) : telemetry.solarFlux.toFixed(2)}×`;

  let climateLabel = 'Templado Habitable';
  let climateClass = 'font-medium text-emerald-300';
  if (state.solar.engulfed) {
    climateLabel = 'Planeta Engullido';
    climateClass = 'font-medium text-red-300';
  } else if (state.status === OrbitStatus.Collided) {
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
  } else if (c.tempC > 525) {
    climateLabel = 'Roca Incandescente';
    climateClass = 'font-medium text-red-300';
  } else if (state.sun.phase === SolarPhase.BlackHole && c.tempC < -100) {
    climateLabel = 'Noche Eterna Congelada';
    climateClass = 'font-medium text-violet-300';
  } else if (state.sun.phase === SolarPhase.WhiteDwarf && c.tempC < -100) {
    climateLabel = c.atmosphere >= 0.5 ? 'Bola de Nieve Rescatada' : 'Roca Congelada Sin Aire';
    climateClass = 'font-medium text-[#5eb8ff]';
  } else if (c.event === ClimateScenario.Winter && c.eventAgeYears < 22) {
    climateLabel = 'Invierno de Impacto';
    climateClass = 'font-medium text-[#f4b860]';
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
  if (state.solar.engulfed) {
    summary =
      'Al estar demasiado cerca del Sol, la Tierra cayó dentro de la fotosfera de la Gigante Roja y se vaporizó junto con la Luna.';
  } else if (state.sun.phase === SolarPhase.BlackHole) {
    summary =
      'Sin radiación solar (0× L☉), la Tierra se congela hacia -240 °C conservando su órbita de 1.00 UA y 1.00 atm; solo la vida geotérmica profunda podría persistir.';
  } else if (state.sun.phase === SolarPhase.WhiteDwarf) {
    if (c.lifeProb >= 20) {
      summary =
        'En 0.06 UA alrededor de la Enana Blanca, la Tierra rescatada mantiene agua líquida gracias al calor compacto, aunque pierde estabilidad lunar por la Esfera de Hill.';
    } else if (c.liquidWater >= 0.15 || c.tempC >= 5) {
      summary =
        state.status === OrbitStatus.Collided
          ? 'Los océanos volvieron a ser líquidos bajo la Enana Blanca, pero la biosfera aún se está recuperando tras el impacto lunar.'
          : 'En la zona habitable de la Enana Blanca el agua líquida persiste gracias a la atmósfera que salvaste durante la Gigante Roja.';
    } else if (c.atmosphere >= 0.5) {
      summary =
        'Al evitar la radiación extrema de la Gigante Roja, la Tierra conservó su atmósfera y océanos congelados. Prueba acercarla a 0.06 UA.';
    } else {
      summary =
        'Tras perder su atmósfera y océanos durante la Gigante Roja, la Tierra orbita como un mundo helado y oscuro.';
    }
  } else if (state.sun.phase === SolarPhase.PlanetaryNebula) {
    summary =
      'El superviento solar expulsa la atmósfera residual mientras la luz cae abruptamente y la corteza se enfría.';
  } else if (state.sun.phase === SolarPhase.RedGiant && c.tempC > 525) {
    summary =
      'La radiación extrema de la Gigante Roja funde parte de la corteza y arrasa la atmósfera pese a que la órbita se expande.';
  } else if (state.status === OrbitStatus.Collided) {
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
  } else if (state.asteroidImpact.impacted && c.event === ClimateScenario.Winter) {
    summary =
      c.eventAgeYears < 22
        ? 'Impacto tipo Chicxulub (10 km): la nube global de hollín y polvo baja la temperatura ~25 °C y provoca una extinción parcial (~25–30% de supervivencia). Avanza décadas para ver la recuperación.'
        : 'El hollín del asteroide se asentó y el rebote térmico por CO2 de carbonatos evita una glaciación eterna; la biosfera se recupera gradualmente en décadas.';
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
  const hasSatellite = telemetry.hasActiveSatellite && !state.solar.engulfed;

  if (state.solar.engulfed) {
    collisionCard.classList.add('hidden');
    statusBadge.textContent = 'Engullida por el Sol';
    statusBadge.className = 'text-[11px] font-medium text-red-300';
  } else if (isCollided) {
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
    } else if (state.sun.active && state.sun.massSolar < 0.98) {
      statusBadge.textContent = `Expandiendo (${state.solar.rAU.toFixed(2)} UA)`;
      statusBadge.className = 'text-[11px] font-medium text-[#f4b860]';
    } else {
      statusBadge.textContent = 'Estable';
      statusBadge.className = 'text-[11px] font-medium text-emerald-300';
    }
  }

  requireElement('orb-dist-now').textContent = state.solar.engulfed
    ? '--'
    : hasSatellite
      ? `${telemetry.currentDistanceDL.toFixed(2)}× DL`
      : 'Anillo';
  requireElement('orb-dist-km').textContent = state.solar.engulfed
    ? 'Vaporizada'
    : hasSatellite
      ? `${Math.round(telemetry.currentDistanceKm).toLocaleString('es')} km`
      : `Anillo ${Math.round(state.collision.ringRemaining * 100)}%`;
  requireElement('orb-hill-pct').textContent = hasSatellite
    ? `${telemetry.hillOccupancyPct.toFixed(1)}%`
    : '--';
  requireElement('orb-hill-km').textContent = state.solar.engulfed
    ? 'Sin esfera activa'
    : `R_Hill: ${(telemetry.hillRadiusKm / 1e6).toFixed(2)}M km`;

  const tide = state.solar.engulfed ? 0 : telemetry.tidalMultiplier;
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

function renderPlanetsTab(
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
      : `${sun.massSolar.toFixed(2)} M☉ · ${lumLabel} L☉ · R ${sun.visualRadiusAU.toFixed(2)} UA${ageSuffix}`;

  let sunDesc = 'Estrella estable fusionando hidrógeno en su núcleo.';
  if (sun.phase === SolarPhase.BlackHole) {
    sunDesc = 'Horizonte de eventos de ~3 km con 1.00 M☉: ningún planeta es succionado; todas las órbitas siguen iguales en oscuridad total.';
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
    sunDesc += ` Intrusa (0.75 M☉) ${intrStatus} · perihelio ${state.intruder.minSunDistanceAU.toFixed(2)} UA · mín. Tierra ${state.intruder.minEarthDistanceAU.toFixed(2)} UA.`;
  }
  requireElement('sys-sun-desc').textContent = sunDesc;

  const pull = telemetry.planetaryPullFactor;
  requireElement('sys-total-mass').textContent = `${telemetry.totalMass.toFixed(2)} M⊕`;
  requireElement('sys-jupiter-ratio').textContent =
    `${telemetry.jupiterMassPct.toFixed(2)}% de Júpiter · ${telemetry.sunMassPct.toFixed(4)}% del Sol`;

  const mercury = state.solarPlanets.find((body) => body.name === 'Mercurio');
  if (mercury) {
    const status = formatPlanetStatus(mercury);
    const el = requireElement('imp-mercury-pull');
    el.textContent = status.text;
    el.className = status.className;
    requireElement('imp-mercury-desc').textContent = mercury.engulfed
      ? 'Vaporizado al quedar dentro de la fotosfera de la Gigante Roja.'
      : mercury.ejected
        ? 'Un encuentro cercano expulsó a Mercurio del Sistema Solar.'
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
        ? 'Un encuentro cercano lanzó a Venus fuera de su órbita solar.'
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
        ? 'Un encuentro cercano lanzó a Marte hacia el espacio exterior.'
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
    if (sun.active && sun.massSolar < 0.98) {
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

  requireElement('imp-asteroids').textContent = `${state.asteroidsDeflected} desvíos`;
}

function renderSkyTab(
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

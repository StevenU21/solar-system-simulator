import { ClimateScenario, OrbitStatus, SolarPhase } from '../../config/enums';
import { isAtmosphereVacuum } from '../../physics/climateEngine';
import { renderClimateChart } from '../../rendering/climateChart';
import { SimulationState, TelemetrySnapshot } from '../../types/simulation';
import { requireElement } from '../dom';
import { formatSignedCelsius } from './formatters';

export function renderClimateTab(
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
  } else if (
    state.solarStorm.active &&
    state.solarStorm.hitEarth &&
    state.solarStorm.unshieldedImpact
  ) {
    climateLabel = 'Radiación Solar Directa';
    climateClass = 'font-medium text-red-300';
  } else if (isAtmosphereVacuum(state)) {
    climateLabel = 'Vacío Sin Atmósfera';
    climateClass = 'font-medium text-red-300';
  } else if (c.waterInventory >= 1.55 && c.liquidWater >= 0.85) {
    climateLabel = 'Mundo Oceánico';
    climateClass = 'font-medium text-[#5eb8ff]';
  } else if (c.waterInventory < 0.01 && c.atmosphere >= 0.15 && c.tempC <= 85) {
    climateLabel = 'Planeta Sin Agua';
    climateClass = 'font-medium text-[#f4b860]';
  } else if (c.liquidWater < 0.01 && c.iceCover < 0.02 && c.tempC > 85) {
    climateLabel = 'Desierto Árido Estéril';
    climateClass = 'font-medium text-orange-300';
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
  requireElement('clim-water-val').textContent =
    c.waterInventory > 1.05 && c.liquidWater >= 0.85
      ? `100% (+${Math.round((c.waterInventory - 1) * 100)}%)`
      : `${Math.round(c.liquidWater * 100)}%`;
  requireElement('clim-atmo-val').textContent = `${c.atmosphere.toFixed(2)} atm`;
  requireElement('clim-axial-val').textContent = `${Math.round(c.axialStability * 100)}%`;

  const wind = telemetry.wind;
  requireElement('clim-wind-val').textContent = `${Math.round(wind.surfaceSpeedKmH)} km/h`;
  const windRegimeEl = requireElement('clim-wind-regime');
  windRegimeEl.textContent = wind.regime;
  if (
    wind.regime === 'Super-huracán' ||
    wind.regime === 'Viento de silicato'
  ) {
    windRegimeEl.className = 'text-[10px] text-red-300 mt-0.5 truncate';
  } else if (
    wind.regime === 'Bandas zonales' ||
    wind.regime === 'Tormentas severas' ||
    wind.regime === 'Tormenta de polvo'
  ) {
    windRegimeEl.className = 'text-[10px] text-[#f4b860] mt-0.5 truncate';
  } else if (
    wind.regime === 'Vacío (sin aire)' ||
    wind.regime === 'Planeta engullido'
  ) {
    windRegimeEl.className = 'text-[10px] text-slate-400 mt-0.5 truncate';
  } else {
    windRegimeEl.className = 'text-[10px] text-[#5eb8ff] mt-0.5 truncate';
  }
  const windEquivEl = requireElement('clim-wind-equiv');
  if (state.solar.engulfed) {
    windEquivEl.textContent = 'Interior solar';
  } else if (isAtmosphereVacuum(state)) {
    windEquivEl.textContent = 'Sin fluido atmosférico';
  } else if (Math.abs(c.atmosphere - 1.0) > 0.35) {
    windEquivEl.textContent = `Fuerza equiv. ${Math.round(wind.equivalentSpeedKmH)} km/h`;
  } else {
    windEquivEl.textContent = `Superficie · ${c.atmosphere.toFixed(2)} atm`;
  }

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
  } else if (
    state.solarStorm.active &&
    state.solarStorm.hitEarth &&
    state.solarStorm.unshieldedImpact
  ) {
    summary =
      'Impacto solar directo sin campo magnético: la eyección de plasma arranca la atmósfera, aumenta la radiación superficial y reduce bruscamente la habitabilidad.';
  } else if (isAtmosphereVacuum(state)) {
    summary =
      'Sin atmósfera protectora la presión cae al vacío: los océanos hierven o se subliman al espacio dejando roca árida y 0% de habitabilidad.';
  } else if (c.waterInventory >= 1.55 && c.liquidWater >= 0.85) {
    summary =
      'Exceso hídrico: el agua aportada por cometas de hielo sumergió los continentes. Acerca la Tierra al Sol para hervir primero el exceso y luego los océanos normales.';
  } else if (c.waterInventory < 0.01 && c.atmosphere >= 0.15 && c.tempC <= 85) {
    summary =
      'Aunque haya atmósfera y temperatura templada, el planeta perdió todo su hielo y océanos. Solo volverá a tener agua si lanzas cometas de hielo desde Laboratorio.';
  } else if (c.liquidWater < 0.01 && c.iceCover < 0.02 && c.tempC > 85) {
    summary =
      'Las altas temperaturas evaporaron los océanos por completo; las cuencas oceánicas quedan expuestas como roca árida y agrietada.';
  } else if (!state.magneticFieldEnabled) {
    summary =
      'Sin campo magnético el viento solar arranca poco a poco la atmósfera. Si lanzas una Tormenta Solar desde el Laboratorio, el impacto será directo.';
  } else if (wind.equivalentSpeedKmH >= 180) {
    summary =
      'Vientos globales extremos: la rápida rotación o la alta presión atmosférica organizan tormentas continuas y bandas zonales alrededor del planeta.';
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

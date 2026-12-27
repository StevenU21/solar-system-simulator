import { CLIMATE_SCENARIOS } from '../../config/catalogs';
import { PHYSICS_CONSTANTS } from '../../config/constants';
import { ClimateScenario, OrbitStatus, SolarPhase } from '../../config/enums';
import { getSolarPhaseLabel } from '../../physics/solarEvolution';
import { SimulationState, TelemetrySnapshot } from '../../types/simulation';
import { requireElement } from '../dom';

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
  } else if (state.sun.phase === SolarPhase.Supernova) {
    dot.className = 'w-2 h-2 rounded-full bg-sky-200 shrink-0';
    label.textContent = 'SUPERNOVA';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-sky-200 leading-none';
  } else if (state.sun.phase === SolarPhase.NeutronStar) {
    dot.className = 'w-2 h-2 rounded-full bg-cyan-300 shrink-0';
    label.textContent = 'PÚLSAR';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-cyan-200 leading-none';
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
    state.solarStorm.unshieldedImpact
  ) {
    dot.className = 'w-2 h-2 rounded-full bg-red-400 shrink-0';
    label.textContent = 'RADIACIÓN · CME';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none';
  } else if (
    state.solarStorm.active &&
    state.solarStorm.hitEarth &&
    state.solarStorm.auroraIntensity > 0.08
  ) {
    dot.className = 'w-2 h-2 rounded-full bg-emerald-400 shrink-0';
    label.textContent = 'AURORAS · G5';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-emerald-300 leading-none';
  } else if (!state.atmosphereEnabled || state.climate.atmosphere < 0.05) {
    dot.className = 'w-2 h-2 rounded-full bg-red-400 shrink-0';
    label.textContent = 'SIN ATMÓSFERA';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-red-300 leading-none';
  } else if (state.comet.meteorShowerIntensity > 0.15) {
    dot.className = 'w-2 h-2 rounded-full bg-sky-300 shrink-0';
    label.textContent = 'LLUVIA METEOROS';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-sky-200 leading-none';
  } else if (state.comet.active) {
    dot.className = 'w-2 h-2 rounded-full bg-sky-400 shrink-0';
    label.textContent = 'COMETA';
    label.className = 'hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider text-sky-200 leading-none';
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

export function renderLiveStoryAndHints(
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
  } else if (state.sun.phase === SolarPhase.Supernova) {
    title = 'Supernova hipotética en curso';
    text = 'Un Sol real de 1 M☉ no explota; aquí simulamos una pérdida súbita >75% de masa (0.22 M☉) que dispara una onda expansiva y libera a los planetas.';
    borderClass = 'border-l-sky-300';
  } else if (state.sun.phase === SolarPhase.NeutronStar) {
    title = 'Remanente Púlsar (0.22 M☉)';
    text = 'La pérdida súbita de masa rompió las órbitas: la Tierra y los planetas sobrevivientes escapan al espacio interestelar mientras se congelan.';
    borderClass = 'border-l-cyan-300';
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
    text = `Enana naranja (0.50 M☉) a ${dSun.toFixed(2)} UA del Sol y ${dEarth.toFixed(2)} UA de la Tierra; su gravedad deforma todas las órbitas.`;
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
    state.solarStorm.unshieldedImpact
  ) {
    title = 'Impacto solar directo sin escudo';
    text = 'Sin campo magnético, la CME arranca la atmósfera, eleva la radiación superficial y golpea duramente la biosfera.';
    borderClass = 'border-l-red-400';
  } else if (
    state.solarStorm.active &&
    state.solarStorm.hitEarth &&
    state.solarStorm.auroraIntensity > 0.05
  ) {
    title = 'Tormenta Geomagnética y Auroras';
    text = 'El campo magnético desvía el plasma solar hacia los polos, encendiendo auroras boreales sin alterar órbitas ni clima.';
    borderClass = 'border-l-emerald-400';
  } else if (!state.atmosphereEnabled || state.climate.atmosphere < 0.05) {
    title = 'Tierra sin atmósfera';
    text = 'En vacío superficial los océanos hierven o se subliman al espacio, la vida cae a 0% y el cielo es negro con estrellas.';
    borderClass = 'border-l-red-400';
  } else if (state.climate.waterInventory >= 1.55 && state.climate.liquidWater >= 0.85) {
    title = 'Mundo oceánico global';
    text = `Reserva de agua al ${Math.round(state.climate.waterInventory * 100)}%: el exceso inundó los continentes. Calienta el planeta para hervir primero el exceso.`;
    borderClass = 'border-l-[#5eb8ff]';
  } else if (state.climate.waterInventory < 0.01 && state.climate.atmosphere >= 0.15 && state.climate.tempC <= 85) {
    title = 'Planeta sin agua';
    text = 'No quedó ni agua ni hielo superficial; aunque exista aire, solo regresarán los océanos lanzando cometas de hielo.';
    borderClass = 'border-l-[#f4b860]';
  } else if (
    state.climate.liquidWater < 0.01 &&
    state.climate.iceCover < 0.02 &&
    state.climate.tempC > 85
  ) {
    title = 'Planeta árido y estéril';
    text = 'El calor extremo secó por completo los océanos dejando cuencas agrietadas de roca seca y una biosfera casi nula.';
    borderClass = 'border-l-orange-400';
  } else if (!state.magneticFieldEnabled) {
    title = 'Sin campo magnético';
    text = 'El viento solar erosiona lentamente la atmósfera. Lanza una Tormenta Solar desde el Laboratorio para ver el impacto directo.';
    borderClass = 'border-l-orange-400';
  } else if (state.climate.event !== ClimateScenario.Normal) {
    title = `Escenario: ${CLIMATE_SCENARIOS[state.climate.event].label}`;
    text = 'Observa la gráfica de historial o pulsa +10a para ver la evolución climática.';
    borderClass = 'border-l-[#f4b860]';
  } else if (state.comet.meteorShowerIntensity > 0.12 && !state.solar.engulfed) {
    title = 'Lluvia de meteoros cometaria';
    text = `La Tierra cruza la estela del cometa (${state.comet.earthDistanceAU.toFixed(2)} UA). Abre la pestaña Cielo; la cola azul iónica apunta siempre contra el Sol.`;
    borderClass = 'border-l-sky-300';
  } else if (state.comet.active) {
    title = 'Cometa Gigante en órbita';
    text = `A ${state.comet.rAU.toFixed(2)} UA del Sol: la cola azul de iones siempre apunta contra el viento solar (no hacia atrás de su movimiento) y la dorada curva por inercia.`;
    borderClass = 'border-l-sky-400';
  } else if (state.earthMass >= 3.0) {
    title = 'Mundo tipo Supertierra';
    text =
      state.status === OrbitStatus.Perturbed
        ? `Atmósfera densa (${state.climate.atmosphere.toFixed(1)} atm), día de ${telemetry.earthRotationPeriodHours.toFixed(1)} h y escape de ${telemetry.earthEscapeVelocityKmS.toFixed(1)} km/s. La Luna entró en elipse y se circulariza por mareas en siglos.`
        : `Atmósfera densa (${state.climate.atmosphere.toFixed(1)} atm), día corto de ${telemetry.earthRotationPeriodHours.toFixed(1)} h y escape de ${telemetry.earthEscapeVelocityKmS.toFixed(1)} km/s. La traslación sigue en 29.8 km/s (Kepler).`;
    borderClass = 'border-l-[#5eb8ff]';
  } else if (telemetry.earthSurfaceGravityRel < 0.45) {
    title = 'Gravedad insuficiente';
    text = 'La atmósfera escapa poco a poco hacia el espacio y cae la habitabilidad.';
    borderClass = 'border-l-[#f4b860]';
  } else if (state.moonMassMultiplier >= 3.0) {
    title = 'Sistema binario · Súper-Luna';
    text = `Luna de ${state.moonMassMultiplier.toFixed(1)}× masa (${telemetry.moonMass.toFixed(2)} M⊕): baricentro exterior a ${(telemetry.barycenterOffsetKm / 1000).toFixed(1)}k km, mareas de ${telemetry.tidalMultiplier.toFixed(1)}× y noches ${telemetry.fullBrightnessMultiplier.toFixed(1)}× más brillantes.`;
    borderClass = 'border-l-[#f4b860]';
  } else if (state.intruder.departed && !state.solar.escaped) {
    title = 'Órbita terrestre deformada';
    text = 'Tras la estrella intrusa, la Tierra quedó en una elipse extrema entre veranos tórridos e inviernos helados.';
    borderClass = 'border-l-orange-400';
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
  } else if (state.moonMassMultiplier >= 3.0) {
    moonHint.textContent = 'Súper-Luna: el baricentro sale de la Tierra y las mareas se multiplican.';
  } else {
    moonHint.textContent = 'Órbita estable con mareas oceánicas regulares.';
  }

  const earthHint = requireElement('lab-earth-hint');
  const g = telemetry.earthSurfaceGravityRel;
  if (!state.atmosphereEnabled) {
    earthHint.textContent = 'Sin atmósfera: el agua líquida desaparece y el planeta se convierte en roca estéril.';
  } else if (state.climate.waterInventory > 1.1 && state.climate.liquidWater >= 0.85) {
    earthHint.textContent = `Reserva de agua ${Math.round(state.climate.waterInventory * 100)}%: los continentes se inundan; calienta la Tierra para evaporar el exceso.`;
  } else if (state.climate.waterInventory < 0.01) {
    earthHint.textContent = 'Sin reserva de agua ni hielo: lanza cometas de hielo para restaurar océanos.';
  } else if (!state.magneticFieldEnabled) {
    earthHint.textContent = 'Escudo magnético apagado: el viento solar erosiona el aire y las CME impactan directo.';
  } else if (telemetry.earthRotationPeriodHours < 8) {
    earthHint.textContent = `Rotación extrema (${telemetry.earthRotationPeriodHours.toFixed(1)} h/día): el planeta se achata en los polos.`;
  } else if (g < 0.45) {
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

export function renderHeaderHud(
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

export function renderSolarStatusPill(state: SimulationState): void {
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

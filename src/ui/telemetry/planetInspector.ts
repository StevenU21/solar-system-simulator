import {
  ALPHA_CEN_A_BODY_NAME,
  ALPHA_CEN_B_BODY_NAME,
  isDistantStarName,
  PROXIMA_BODY_NAME,
  SOLAR_PLANETS,
  SUN_BODY_NAME
} from '../../config/catalogs';
import { PHYSICS_CONSTANTS } from '../../config/constants';
import { SolarPhase } from '../../config/enums';
import {
  ALPHA_CEN_ECCENTRICITY,
  ALPHA_CEN_PERIOD_YEARS,
  computeAlphaCentauriOrbit,
  computePlanetInspectorTelemetry
} from '../../physics/orbitalMath';
import { getSolarPhaseLabel } from '../../physics/solarEvolution';
import { SimulationState } from '../../types/simulation';
import { requireElement } from '../dom';
import { formatRoundedCelsius } from './formatters';

interface SunPhaseInspectorInfo {
  readonly category: string;
  readonly statusClass: string;
  readonly tempLabel: string;
  readonly tempNote: string;
  readonly tempClass: string;
  readonly rotSpeed: string;
  readonly rotPeriod: string;
  readonly gravity: string;
  readonly escapeNote: string;
  readonly liveNote: string;
  readonly funFact: string;
}

const SUN_PHASE_INFO: Readonly<Record<SolarPhase, SunPhaseInspectorInfo>> = Object.freeze({
  [SolarPhase.MainSequence]: Object.freeze({
    category: 'Estrella enana amarilla (G2V)',
    statusClass: 'text-[10px] font-mono-tech font-semibold text-[#f4b860]',
    tempLabel: '5,500 °C',
    tempNote: 'Fotosfera · ~5,778 K',
    tempClass: 'text-sm font-medium font-mono-tech text-[#f4b860] mt-0.5',
    rotSpeed: '7,189 km/h',
    rotPeriod: 'Ecuatorial: ~25 d',
    gravity: '27.9 g',
    escapeNote: 'Escape: 617.7 km/s',
    liveNote: 'Fusiona hidrógeno en helio en su núcleo, sosteniendo el equilibrio térmico y orbital del Sistema Solar.',
    funFact: 'El Sol concentra el 99.86% de toda la masa del Sistema Solar; la luz tarda unos 8 min 20 s en llegar a la Tierra.'
  }),
  [SolarPhase.Subgiant]: Object.freeze({
    category: 'Estrella en transición (Subgigante)',
    statusClass: 'text-[10px] font-mono-tech font-semibold text-[#f4b860]',
    tempLabel: '4,800 °C',
    tempNote: 'Envoltura en expansión',
    tempClass: 'text-sm font-medium font-mono-tech text-[#f4b860] mt-0.5',
    rotSpeed: '2,800 km/h',
    rotPeriod: 'Frenado por expansión',
    gravity: '4.5 g',
    escapeNote: 'Viento estelar intenso',
    liveNote: 'El hidrógeno central se agota y la fusión migra a una capa exterior, elevando con fuerza la luminosidad.',
    funFact: 'Durante esta fase la radiación solar se multiplica y empuja la zona habitable hacia órbitas más lejanas.'
  }),
  [SolarPhase.RedGiant]: Object.freeze({
    category: 'Gigante Roja evolucionada',
    statusClass: 'text-[10px] font-mono-tech font-semibold text-red-300',
    tempLabel: '3,200 °C',
    tempNote: 'Fotosfera fría y enorme',
    tempClass: 'text-sm font-medium font-mono-tech text-red-300 mt-0.5',
    rotSpeed: '450 km/h',
    rotPeriod: 'Rotación muy lenta',
    gravity: '0.03 g',
    escapeNote: 'Pérdida continua de masa',
    liveNote: 'Su envoltura roja absorbe planetas interiores y la pérdida de masa expande las órbitas sobrevivientes.',
    funFact: 'Aunque su superficie es más fría que la del Sol actual, su enorme área hace que brille cientos de veces más.'
  }),
  [SolarPhase.PlanetaryNebula]: Object.freeze({
    category: 'Nebulosa Planetaria',
    statusClass: 'text-[10px] font-mono-tech font-semibold text-cyan-200',
    tempLabel: '95,000 °C',
    tempNote: 'Núcleo expuesto muy caliente',
    tempClass: 'text-sm font-medium font-mono-tech text-cyan-200 mt-0.5',
    rotSpeed: '42,000 km/h',
    rotPeriod: 'Núcleo compacto',
    gravity: '~10⁵ g',
    escapeNote: 'Gas exterior en expansión',
    liveNote: 'Expulsa sus capas exteriores iluminadas mientras el núcleo residual se contrae hacia una Enana Blanca.',
    funFact: 'Las nebulosas planetarias devuelven carbono, oxígeno y nitrógeno al espacio para formar nuevas estrellas y planetas.'
  }),
  [SolarPhase.WhiteDwarf]: Object.freeze({
    category: 'Remanente estelar · Enana Blanca',
    statusClass: 'text-[10px] font-mono-tech font-semibold text-[#5eb8ff]',
    tempLabel: '25,000 °C',
    tempNote: 'Enfriándose lentamente',
    tempClass: 'text-sm font-medium font-mono-tech text-[#5eb8ff] mt-0.5',
    rotSpeed: '180 km/h',
    rotPeriod: 'Radio ~tierra (0.01 R☉)',
    gravity: '350,000 g',
    escapeNote: 'Escape: ~5,500 km/s',
    liveNote: 'Núcleo degenerado de carbono y oxígeno (0.55 M☉); su zona habitable se estrecha alrededor de 0.06 UA.',
    funFact: 'Una cucharadita de materia de Enana Blanca pesaría varias toneladas en la superficie de la Tierra.'
  }),
  [SolarPhase.BlackHole]: Object.freeze({
    category: 'Agujero Negro estelar (hipotético)',
    statusClass: 'text-[10px] font-mono-tech font-semibold text-violet-300',
    tempLabel: '0 K (sin luz)',
    tempNote: 'Sin emisión visible',
    tempClass: 'text-sm font-medium font-mono-tech text-violet-300 mt-0.5',
    rotSpeed: 'Horizonte fijo',
    rotPeriod: 'R_s ≈ 2.95 km',
    gravity: '∞ en horizonte',
    escapeNote: 'Escape: c (300,000 km/s)',
    liveNote: 'Con 1.00 M☉ la gravedad lejana no cambia: ningún planeta es succionado y todas las órbitas continúan intactas.',
    funFact: 'El Sol real no tiene masa suficiente para colapsar en Agujero Negro; se necesitarían al menos ~20 M☉.'
  }),
  [SolarPhase.Supernova]: Object.freeze({
    category: 'Supernova de colapso (hipotética)',
    statusClass: 'text-[10px] font-mono-tech font-semibold text-sky-200',
    tempLabel: '> 10⁹ °C',
    tempNote: 'Detonación en curso',
    tempClass: 'text-sm font-medium font-mono-tech text-sky-200 mt-0.5',
    rotSpeed: 'Onda expansiva',
    rotPeriod: 'Expansión supersónica',
    gravity: 'Colapso central',
    escapeNote: 'Pérdida súbita >75% masa',
    liveNote: 'La caída súbita de masa hacia 0.22 M☉ rompe la ligadura gravitacional y lanza una onda que barre el sistema.',
    funFact: 'En la realidad el Sol no explotará en supernova; solo estrellas de más de ~8 M☉ terminan así.'
  }),
  [SolarPhase.NeutronStar]: Object.freeze({
    category: 'Remanente estelar · Púlsar',
    statusClass: 'text-[10px] font-mono-tech font-semibold text-cyan-200',
    tempLabel: '600,000 °C',
    tempNote: 'Emisión tenue residual',
    tempClass: 'text-sm font-medium font-mono-tech text-cyan-200 mt-0.5',
    rotSpeed: 'Milisegundos',
    rotPeriod: 'Haces polares activos',
    gravity: '2×10¹¹ g',
    escapeNote: 'Escape: ~0.5 c',
    liveNote: 'Estrella de neutrones giratoria de 0.22 M☉ rodeada de nebulosa remanente mientras los planetas escapan.',
    funFact: 'Al conservar el momento angular al encogerse a ~20 km de diámetro, los púlsares giran decenas de veces por segundo.'
  })
});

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

function formatSolarLuminosity(lum: number): string {
  if (lum <= 0) {
    return '0× L☉';
  }
  if (lum >= 100) {
    return `${Math.round(lum).toLocaleString('es')}× L☉`;
  }
  if (lum >= 10) {
    return `${lum.toFixed(0)}× L☉`;
  }
  if (lum < 0.05) {
    return `${lum.toFixed(3)}× L☉`;
  }
  return `${lum.toFixed(2)}× L☉`;
}

function setMetricLabels(
  l1: string,
  l2: string,
  l3: string,
  l4: string,
  l5: string,
  l6: string
): void {
  requireElement('pi-label-1').textContent = l1;
  requireElement('pi-label-2').textContent = l2;
  requireElement('pi-label-3').textContent = l3;
  requireElement('pi-label-4').textContent = l4;
  requireElement('pi-label-5').textContent = l5;
  requireElement('pi-label-6').textContent = l6;
}

function syncSwitcherActiveState(selectedName: string): void {
  document.querySelectorAll<HTMLButtonElement>('[data-inspect-planet]').forEach((btn) => {
    const target = btn.dataset.inspectPlanet;
    const isActive = target === selectedName;
    if (isActive) {
      btn.className =
        'py-1 px-1.5 rounded-md text-[9px] font-mono-tech font-semibold bg-[#f4b860]/20 text-[#f4b860] border border-[#f4b860]/55 transition';
    } else if (target === ALPHA_CEN_A_BODY_NAME) {
      btn.className =
        'py-1 px-1.5 rounded-md text-[9px] font-mono-tech text-amber-100 bg-amber-300/[0.08] hover:bg-amber-300/20 border border-amber-200/25 transition';
    } else if (target === ALPHA_CEN_B_BODY_NAME) {
      btn.className =
        'py-1 px-1.5 rounded-md text-[9px] font-mono-tech text-orange-100 bg-amber-500/[0.08] hover:bg-amber-500/20 border border-amber-400/25 transition';
    } else if (target === PROXIMA_BODY_NAME) {
      btn.className =
        'py-1 px-1.5 rounded-md text-[9px] font-mono-tech text-orange-200 bg-orange-500/12 hover:bg-orange-500/22 border border-orange-400/35 transition';
    } else if (target === SUN_BODY_NAME) {
      btn.className =
        'py-1 px-1.5 rounded-md text-[9px] font-mono-tech text-slate-200 bg-blue-300/[0.08] hover:bg-amber-400/20 border border-amber-300/25 transition';
    } else if (target === '__earth__') {
      btn.className =
        'py-1 px-1.5 rounded-md text-[9px] font-mono-tech text-[#bae6fd] bg-[#5eb8ff]/12 hover:bg-[#5eb8ff]/22 border border-[#5eb8ff]/35 transition';
    } else {
      btn.className =
        'py-1 px-1.5 rounded-md text-[9px] font-mono-tech text-slate-300 bg-blue-300/[0.06] hover:bg-blue-300/15 border border-blue-200/12 transition';
    }
  });
}

function renderAlphaCentauriInspector(
  state: SimulationState,
  isStarA: boolean
): void {
  const ac = state.alphaCentauri;
  const orbit = computeAlphaCentauriOrbit(state.daysElapsed, ac.massSolar);
  const bodyName = isStarA ? ALPHA_CEN_A_BODY_NAME : ALPHA_CEN_B_BODY_NAME;
  const showLiveEvolution = isStarA && ac.active;

  requireElement('earth-telemetry-shell').classList.add('hidden');
  requireElement('planet-inspector-panel').classList.remove('hidden');
  requireElement('pi-planet-controls').classList.add('hidden');

  setMetricLabels('Distancia', 'Masa', 'Luminosidad', 'Temperatura', 'Radio', 'Separación A–B');

  requireElement('pi-name').textContent = bodyName;
  requireElement('pi-category').textContent = showLiveEvolution
    ? SUN_PHASE_INFO[ac.phase].category
    : isStarA
      ? 'Estrella amarilla (G2V) · Binaria'
      : 'Estrella naranja (K1V) · Binaria';

  const statusEl = requireElement('pi-status');
  if (showLiveEvolution) {
    statusEl.textContent = getSolarPhaseLabel(ac.phase);
    statusEl.className = SUN_PHASE_INFO[ac.phase].statusClass;
  } else {
    statusEl.textContent = isStarA ? 'G2V' : 'K1V';
    statusEl.className = isStarA
      ? 'text-[10px] font-mono-tech font-semibold text-amber-200'
      : 'text-[10px] font-mono-tech font-semibold text-orange-300';
  }

  requireElement('pi-dist-au').textContent = '4.37 al';
  requireElement('pi-dist-real').textContent = '~276,400 UA del Sol';

  const massEl = requireElement('pi-temp');
  if (showLiveEvolution) {
    const massEarth = Math.round(
      ac.massSolar * PHYSICS_CONSTANTS.SUN_MASS_IN_EARTH_MASSES
    );
    massEl.textContent = `${ac.massSolar.toFixed(2)} M☉`;
    massEl.className =
      ac.phase === SolarPhase.RedGiant
        ? 'text-sm font-medium font-mono-tech text-red-300 mt-0.5'
        : 'text-sm font-medium font-mono-tech text-amber-200 mt-0.5';
    requireElement('pi-temp-note').textContent = `${massEarth.toLocaleString('es')} M⊕`;
  } else {
    massEl.textContent = isStarA ? '1.08 M☉' : '0.91 M☉';
    massEl.className = isStarA
      ? 'text-sm font-medium font-mono-tech text-amber-200 mt-0.5'
      : 'text-sm font-medium font-mono-tech text-orange-300 mt-0.5';
    requireElement('pi-temp-note').textContent = isStarA ? '~359,600 M⊕' : '~302,700 M⊕';
  }

  const lumEl = requireElement('pi-speed');
  if (showLiveEvolution) {
    lumEl.textContent = formatSolarLuminosity(ac.luminositySolar);
    lumEl.className = 'text-sm font-medium font-mono-tech text-[#f4b860] mt-0.5';
    requireElement('pi-period').textContent =
      `Evolución: ${Math.min(500, Math.round(ac.elapsedYears))}/500 a`;
  } else {
    lumEl.textContent = isStarA ? '1.52× L☉' : '0.50× L☉';
    lumEl.className = 'text-sm font-medium font-mono-tech text-slate-100 mt-0.5';
    requireElement('pi-period').textContent = isStarA
      ? 'Más brillante que el Sol'
      : 'La mitad del brillo solar';
  }

  if (showLiveEvolution) {
    const info = SUN_PHASE_INFO[ac.phase];
    requireElement('pi-rot-speed').textContent = info.tempLabel;
    requireElement('pi-rot-period').textContent = info.tempNote;
    requireElement('pi-ecc').textContent =
      ac.phase === SolarPhase.WhiteDwarf
        ? '~6,500 km'
        : `${ac.physicalRadiusAU.toFixed(2)} UA`;
    requireElement('pi-mass-summary').textContent =
      ac.phase === SolarPhase.WhiteDwarf
        ? '≈ Radio terrestre'
        : 'Envoltura física real';
  } else {
    requireElement('pi-rot-speed').textContent = isStarA ? '5,517 °C' : '4,987 °C';
    requireElement('pi-rot-period').textContent = isStarA
      ? 'Fotosfera · ~5,790 K'
      : 'Fotosfera · ~5,260 K';
    requireElement('pi-ecc').textContent = isStarA ? '851,000 km' : '600,000 km';
    requireElement('pi-mass-summary').textContent = isStarA
      ? '1.22 R☉ · rotación ~22 d'
      : '0.86 R☉ · rotación ~38 d';
  }

  requireElement('pi-gravity').textContent = `${orbit.separationAU.toFixed(1)} UA`;
  requireElement('pi-radius-val').textContent =
    ac.active && orbit.expansion > 1.01
      ? `Expansión ${orbit.expansion.toFixed(2)}× · e=${ALPHA_CEN_ECCENTRICITY.toFixed(2)}`
      : `Periodo ${ALPHA_CEN_PERIOD_YEARS.toFixed(1)} a · e=${ALPHA_CEN_ECCENTRICITY.toFixed(2)}`;

  if (showLiveEvolution) {
    requireElement('pi-live-note').textContent =
      ac.phase === SolarPhase.RedGiant
        ? 'Gigante Roja a 4.37 al: brilla como Venus (~mag. -4) en la pestaña Cielo y ensancha su binario con B sin alterar a la Tierra.'
        : ac.phase === SolarPhase.PlanetaryNebula
          ? 'Nebulosa Planetaria envolviendo el binario: desde la Tierra abarcaría ~6° (>10× la Luna llena) en la pestaña Cielo.'
          : ac.phase === SolarPhase.WhiteDwarf
            ? 'Núcleo degenerado enfriándose lentamente junto a Alfa Centauri B en una órbita más amplia.'
            : 'Evolución estelar en curso: aumenta brillo y tamaño sin impacto gravitatorio ni térmico sobre nuestro Sistema Solar.';
    requireElement('pi-fact').textContent = SUN_PHASE_INFO[ac.phase].funFact;
  } else {
    requireElement('pi-live-note').textContent =
      'Sistema binario real sin planetas simulados: A y B orbitan su baricentro entre 11.2 UA (Saturno) y 35.6 UA (Neptuno). Acelera a Años/s para observarlas bailar o clica en Sistema Solar para volver.';
    requireElement('pi-fact').textContent = isStarA
      ? 'Alfa Centauri A es casi gemela de nuestro Sol; al morir pasará por Gigante Roja y Nebulosa Planetaria visible desde la Tierra.'
      : 'Juntas, A y B brillan como la tercera estrella más luminosa del cielo terrestre. Próxima Centauri orbita mucho más lejos (~13,000 UA).';
  }

  syncSwitcherActiveState(bodyName);
}

function renderProximaInspector(): void {
  requireElement('earth-telemetry-shell').classList.add('hidden');
  requireElement('planet-inspector-panel').classList.remove('hidden');
  requireElement('pi-planet-controls').classList.add('hidden');

  setMetricLabels('Distancia', 'Masa', 'Luminosidad', 'Temperatura', 'Radio', 'Gravedad');

  requireElement('pi-name').textContent = PROXIMA_BODY_NAME;
  requireElement('pi-category').textContent = 'Estrella enana roja (M5.5Ve)';

  const statusEl = requireElement('pi-status');
  statusEl.textContent = 'Enana Roja';
  statusEl.className = 'text-[10px] font-mono-tech font-semibold text-orange-300';

  requireElement('pi-dist-au').textContent = '4.24 al';
  requireElement('pi-dist-real').textContent = '~268,770 UA del Sol';

  const massEl = requireElement('pi-temp');
  massEl.textContent = '0.12 M☉';
  massEl.className = 'text-sm font-medium font-mono-tech text-orange-300 mt-0.5';
  requireElement('pi-temp-note').textContent = '~40,600 M⊕';

  const lumEl = requireElement('pi-speed');
  lumEl.textContent = '0.0017× L☉';
  lumEl.className = 'text-sm font-medium font-mono-tech text-slate-100 mt-0.5';
  requireElement('pi-period').textContent = 'Invisible a simple vista';

  requireElement('pi-rot-speed').textContent = '2,770 °C';
  requireElement('pi-rot-period').textContent = 'Fotosfera · ~3,042 K';

  requireElement('pi-ecc').textContent = '107,280 km';
  requireElement('pi-mass-summary').textContent = '0.154 R☉ · ~1.5× Júpiter';

  requireElement('pi-gravity').textContent = '~150 g';
  requireElement('pi-radius-val').textContent = 'Rotación: ~83 días';

  requireElement('pi-live-note').textContent =
    'Estrella más cercana al Sol (sistema Alfa Centauri). Aquí no hay planetas simulados: gira la cámara para ver nuestro Sistema Solar a lo lejos y haz clic en él para regresar.';
  requireElement('pi-fact').textContent =
    'Al ser una enana roja de baja masa quema su hidrógeno muy lentamente: vivirá unos 4 billones de años. En la realidad la orbita el exoplaneta Próxima b.';

  syncSwitcherActiveState(PROXIMA_BODY_NAME);
}

function renderSunInspector(state: SimulationState): void {
  const sun = state.sun;
  const info = SUN_PHASE_INFO[sun.phase];
  const massEarth = Math.round(
    sun.massSolar * PHYSICS_CONSTANTS.SUN_MASS_IN_EARTH_MASSES
  );

  requireElement('earth-telemetry-shell').classList.add('hidden');
  requireElement('planet-inspector-panel').classList.remove('hidden');
  requireElement('pi-planet-controls').classList.add('hidden');

  setMetricLabels('Masa', 'Luminosidad', 'Temperatura', 'Radio', 'Rotación', 'Gravedad');

  requireElement('pi-name').textContent = SUN_BODY_NAME;
  requireElement('pi-category').textContent = info.category;

  const statusEl = requireElement('pi-status');
  statusEl.textContent = getSolarPhaseLabel(sun.phase);
  statusEl.className = info.statusClass;

  requireElement('pi-dist-au').textContent = `${sun.massSolar.toFixed(2)} M☉`;
  requireElement('pi-dist-real').textContent = `${massEarth.toLocaleString('es')} M⊕`;

  const tempEl = requireElement('pi-temp');
  tempEl.textContent = formatSolarLuminosity(sun.luminositySolar);
  tempEl.className =
    sun.phase === SolarPhase.BlackHole
      ? 'text-sm font-medium font-mono-tech text-violet-300 mt-0.5'
      : sun.phase === SolarPhase.RedGiant
        ? 'text-sm font-medium font-mono-tech text-red-300 mt-0.5'
        : 'text-sm font-medium font-mono-tech text-[#f4b860] mt-0.5';
  requireElement('pi-temp-note').textContent = sun.active
    ? `Evolución: ${Math.min(500, Math.round(sun.elapsedYears))}/500 a`
    : 'Salida radiativa';

  const speedEl = requireElement('pi-speed');
  speedEl.textContent = info.tempLabel;
  speedEl.className = info.tempClass;
  requireElement('pi-period').textContent = info.tempNote;

  if (sun.phase === SolarPhase.BlackHole) {
    requireElement('pi-rot-speed').textContent = '~2.95 km';
    requireElement('pi-rot-period').textContent = 'Horizonte de eventos';
  } else if (sun.phase === SolarPhase.NeutronStar) {
    requireElement('pi-rot-speed').textContent = '~10–15 km';
    requireElement('pi-rot-period').textContent = 'Estrella de neutrones';
  } else if (sun.phase === SolarPhase.WhiteDwarf) {
    requireElement('pi-rot-speed').textContent = '~6,400 km';
    requireElement('pi-rot-period').textContent = '≈ Radio terrestre';
  } else if (sun.engulfRadiusAU > 0) {
    requireElement('pi-rot-speed').textContent = `${sun.visualRadiusAU.toFixed(2)} UA`;
    requireElement('pi-rot-period').textContent = `Engulle ≤ ${sun.engulfRadiusAU.toFixed(2)} UA`;
  } else {
    requireElement('pi-rot-speed').textContent = '696,340 km';
    requireElement('pi-rot-period').textContent = '≈ 109 R⊕';
  }

  requireElement('pi-ecc').textContent = info.rotSpeed;
  requireElement('pi-mass-summary').textContent = info.rotPeriod;
  requireElement('pi-gravity').textContent = info.gravity;
  requireElement('pi-radius-val').textContent = info.escapeNote;

  let liveNote = info.liveNote;
  if (state.intruder.active || state.intruder.minSunDistanceAU < 90) {
    const intrStatus = state.intruder.departed ? 'salió del sistema' : 'en tránsito';
    liveNote += ` Estrella intrusa (${state.intruder.massSolar.toFixed(2)} M☉) ${intrStatus}; perihelio a ${state.intruder.minSunDistanceAU.toFixed(2)} UA.`;
  }
  requireElement('pi-live-note').textContent = liveNote;
  requireElement('pi-fact').textContent = info.funFact;

  syncSwitcherActiveState(SUN_BODY_NAME);
}

export function syncPlanetInspectorControls(state: SimulationState): void {
  const name = state.selectedPlanetName;
  if (!name || name === SUN_BODY_NAME || isDistantStarName(name)) {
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

  if (name === ALPHA_CEN_A_BODY_NAME) {
    renderAlphaCentauriInspector(state, true);
    return;
  }

  if (name === ALPHA_CEN_B_BODY_NAME) {
    renderAlphaCentauriInspector(state, false);
    return;
  }

  if (name === PROXIMA_BODY_NAME) {
    renderProximaInspector();
    return;
  }

  if (name === SUN_BODY_NAME) {
    renderSunInspector(state);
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
  requireElement('pi-planet-controls').classList.remove('hidden');
  setMetricLabels('Distancia', 'Temp. Aprox.', 'Traslación', 'Rotación', 'Órbita', 'Gravedad');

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

  const metrics = computePlanetInspectorTelemetry(state, config, body);
  const { rAU, realAU, speedKmS, realPeriodDays, effectiveMassEarth, effectiveGravityG } = metrics;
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

  const speedEl = requireElement('pi-speed');
  speedEl.textContent = `${speedKmS.toFixed(1)} km/s`;
  speedEl.className = 'text-sm font-medium font-mono-tech text-slate-100 mt-0.5';
  requireElement('pi-period').textContent = `Periodo: ${formatOrbitalPeriod(realPeriodDays)}`;

  const rotSpeedLabel =
    config.rotationSpeedKmH >= 100
      ? Math.round(config.rotationSpeedKmH).toLocaleString('es')
      : config.rotationSpeedKmH.toFixed(1);
  requireElement('pi-rot-speed').textContent = `${rotSpeedLabel} km/h`;
  requireElement('pi-rot-period').textContent = `Día: ${formatRotationPeriod(config.rotationPeriodHours)}`;

  requireElement('pi-ecc').textContent = `e = ${body.eccentricity.toFixed(3)}`;
  requireElement('pi-mass-summary').textContent =
    `Masa: ${effectiveMassEarth >= 10 ? effectiveMassEarth.toFixed(0) : effectiveMassEarth.toFixed(2)} M⊕`;
  requireElement('pi-gravity').textContent = `${effectiveGravityG.toFixed(2)} g`;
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
  } else if (config.perturbsInnerPlanets) {
    liveNote = `Su masa (${body.massMultiplier.toFixed(2)}×) modula directamente las perturbaciones de los planetas interiores.`;
  } else if (config.hasRings) {
    liveNote = `Integridad actual de sus anillos de hielo: ${Math.round(body.ringIntegrity * 100)}%.`;
  } else if (body.closeEncounters > 0) {
    liveNote = `Acumula ${body.closeEncounters} encuentro(s) cercano(s) con el sistema Tierra-Luna.`;
  }
  requireElement('pi-live-note').textContent = liveNote;
  requireElement('pi-fact').textContent = config.funFact;

  syncSwitcherActiveState(name);
}

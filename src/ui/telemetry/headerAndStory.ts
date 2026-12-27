import { CLIMATE_SCENARIOS } from '../../config/catalogs';
import { PHYSICS_CONSTANTS } from '../../config/constants';
import {
  ClimateScenario,
  CollisionRegime,
  OrbitStatus,
  SolarPhase
} from '../../config/enums';
import { isAtmosphereVacuum } from '../../physics/climateEngine';
import { getSolarPhaseLabel } from '../../physics/solarEvolution';
import { SimulationState, TelemetrySnapshot } from '../../types/simulation';
import { requireElement } from '../dom';

interface StatusBadgeDescriptor {
  readonly text: string;
  readonly dotColor: string;
  readonly textColor: string;
}

interface StatusBadgeRule extends StatusBadgeDescriptor {
  readonly when: (state: SimulationState) => boolean;
}

interface StoryDescriptor {
  readonly title: string;
  readonly text: string;
  readonly borderClass: string;
}

interface StoryRule {
  readonly when: (state: SimulationState, telemetry: TelemetrySnapshot) => boolean;
  readonly render: (state: SimulationState, telemetry: TelemetrySnapshot) => StoryDescriptor;
}

interface HintRule {
  readonly when: (state: SimulationState, telemetry: TelemetrySnapshot) => boolean;
  readonly render: (state: SimulationState, telemetry: TelemetrySnapshot) => string;
}

const DEFAULT_STATUS_BADGE: StatusBadgeDescriptor = Object.freeze({
  text: 'EN VIVO',
  dotColor: 'bg-emerald-400',
  textColor: 'text-emerald-300'
});

const STATUS_BADGE_RULES: readonly StatusBadgeRule[] = Object.freeze([
  { when: (s) => s.solar.engulfed, text: 'ENGULLIDA', dotColor: 'bg-red-400', textColor: 'text-red-300' },
  { when: (s) => s.sun.phase === SolarPhase.RedGiant, text: 'GIGANTE ROJA', dotColor: 'bg-red-400', textColor: 'text-red-300' },
  { when: (s) => s.sun.phase === SolarPhase.PlanetaryNebula, text: 'NEBULOSA', dotColor: 'bg-cyan-300', textColor: 'text-cyan-200' },
  { when: (s) => s.sun.phase === SolarPhase.WhiteDwarf, text: 'ENANA BLANCA', dotColor: 'bg-[#5eb8ff]', textColor: 'text-[#5eb8ff]' },
  { when: (s) => s.sun.phase === SolarPhase.BlackHole, text: 'AGUJERO NEGRO', dotColor: 'bg-violet-400', textColor: 'text-violet-300' },
  { when: (s) => s.sun.phase === SolarPhase.Supernova, text: 'SUPERNOVA', dotColor: 'bg-sky-200', textColor: 'text-sky-200' },
  { when: (s) => s.sun.phase === SolarPhase.NeutronStar, text: 'PÚLSAR', dotColor: 'bg-cyan-300', textColor: 'text-cyan-200' },
  { when: (s) => s.sun.phase === SolarPhase.Subgiant, text: 'SUBGIGANTE', dotColor: 'bg-[#f4b860]', textColor: 'text-[#f4b860]' },
  { when: (s) => s.intruder.active && !s.intruder.departed, text: 'INTRUSA', dotColor: 'bg-orange-400', textColor: 'text-orange-300' },
  { when: (s) => s.asteroidImpact.active && !s.asteroidImpact.impacted, text: 'ASTEROIDE 10 KM', dotColor: 'bg-red-400', textColor: 'text-red-300' },
  { when: (s) => s.asteroidImpact.impacted && s.asteroidImpact.yearsSinceImpact < 22, text: 'INVIERNO IMPACTO', dotColor: 'bg-orange-400', textColor: 'text-orange-300' },
  { when: (s) => s.solarStorm.active && !s.solarStorm.hitEarth, text: 'TORMENTA SOLAR', dotColor: 'bg-cyan-300', textColor: 'text-cyan-200' },
  { when: (s) => s.solarStorm.active && s.solarStorm.hitEarth && s.solarStorm.unshieldedImpact, text: 'RADIACIÓN · CME', dotColor: 'bg-red-400', textColor: 'text-red-300' },
  { when: (s) => s.solarStorm.active && s.solarStorm.hitEarth && s.solarStorm.auroraIntensity > 0.08, text: 'AURORAS · G5', dotColor: 'bg-emerald-400', textColor: 'text-emerald-300' },
  { when: (s) => isAtmosphereVacuum(s), text: 'SIN ATMÓSFERA', dotColor: 'bg-red-400', textColor: 'text-red-300' },
  { when: (s) => s.comet.meteorShowerIntensity > 0.15, text: 'LLUVIA METEOROS', dotColor: 'bg-sky-300', textColor: 'text-sky-200' },
  { when: (s) => s.comet.active, text: 'COMETA', dotColor: 'bg-sky-400', textColor: 'text-sky-200' },
  { when: (s) => s.status === OrbitStatus.Collided && s.climate.tempC > 525, text: 'COLISIÓN', dotColor: 'bg-red-400', textColor: 'text-red-300' },
  { when: (s) => s.status === OrbitStatus.Collided && s.climate.lifeProb >= 5, text: 'RENACIMIENTO', dotColor: 'bg-emerald-400', textColor: 'text-emerald-300' },
  { when: (s) => s.status === OrbitStatus.Collided, text: 'POST-IMPACTO', dotColor: 'bg-[#f4b860]', textColor: 'text-[#f4b860]' },
  { when: (s) => s.paused, text: 'PAUSA', dotColor: 'bg-[#f4b860]', textColor: 'text-[#f4b860]' }
]);

const DEFAULT_STORY: StoryDescriptor = Object.freeze({
  title: 'Planeta en equilibrio',
  text: 'Clima templado, océanos líquidos y órbita lunar estable.',
  borderClass: 'border-l-emerald-400'
});

const STORY_RULES: readonly StoryRule[] = Object.freeze([
  {
    when: (s) => s.solar.engulfed,
    render: () => ({
      title: 'Tierra y Luna engullidas',
      text: 'El radio de la Gigante Roja absorbió la órbita terrestre; observa el destino de Marte, Júpiter y Saturno.',
      borderClass: 'border-l-red-400'
    })
  },
  {
    when: (s) => s.sun.phase === SolarPhase.PlanetaryNebula,
    render: () => ({
      title: 'Nebulosa Planetaria',
      text: 'El Sol expulsa sus capas exteriores; todos los planetas sobrevivientes migran hacia afuera al caer la masa solar.',
      borderClass: 'border-l-cyan-300'
    })
  },
  {
    when: (s) => s.sun.phase === SolarPhase.WhiteDwarf,
    render: (s) => {
      if (s.climate.lifeProb >= 20) {
        return {
          title: 'Refugio junto a la Enana Blanca',
          text: 'La Tierra rescatada descongela sus océanos en la estrecha zona habitable (0.06 UA), aunque la marea solar arranca a la Luna.',
          borderClass: 'border-l-emerald-400'
        };
      }
      if (s.climate.liquidWater >= 0.15 || s.climate.tempC >= 5) {
        return {
          title: 'Océanos junto a la Enana Blanca',
          text:
            s.status === OrbitStatus.Collided
              ? 'La Tierra rescatada mantiene agua líquida en 0.06 UA; tras el impacto, la biosfera tarda siglos en recuperarse.'
              : 'La Tierra rescatada descongela sus océanos gracias al calor compacto de la Enana Blanca en 0.06 UA.',
          borderClass: 'border-l-[#5eb8ff]'
        };
      }
      if (s.climate.atmosphere >= 0.5) {
        return {
          title: 'Tierra rescatada congelada',
          text: 'Al alejarla durante la Gigante Roja conservó su atmósfera y hielo. Acércala a 0.06 UA para probar la zona habitable.',
          borderClass: 'border-l-[#5eb8ff]'
        };
      }
      return {
        title: 'Enana Blanca fría',
        text: 'Queda un núcleo compacto de 0.55 M☉; el sistema solar sobreviviente queda congelado y en penumbra eterna.',
        borderClass: 'border-l-[#5eb8ff]'
      };
    }
  },
  {
    when: (s) => s.sun.phase === SolarPhase.RedGiant,
    render: (s) => ({
      title: 'El Sol es una Gigante Roja',
      text: `Luminosidad ${Math.round(s.sun.luminositySolar)}× L☉ y masa ${s.sun.massSolar.toFixed(2)} M☉: las órbitas se expanden mientras los planetas interiores arden o son engullidos.`,
      borderClass: 'border-l-red-400'
    })
  },
  {
    when: (s) => s.sun.phase === SolarPhase.BlackHole,
    render: () => ({
      title: 'Sol colapsado en Agujero Negro',
      text: 'La masa sigue en 1.00 M☉: todas las órbitas continúan intactas, pero sin luz la superficie se congela hacia -240 °C.',
      borderClass: 'border-l-violet-400'
    })
  },
  {
    when: (s) => s.sun.phase === SolarPhase.Supernova,
    render: () => ({
      title: 'Supernova hipotética en curso',
      text: 'Un Sol real de 1 M☉ no explota; aquí simulamos una pérdida súbita >75% de masa (0.22 M☉) que dispara una onda expansiva y libera a los planetas.',
      borderClass: 'border-l-sky-300'
    })
  },
  {
    when: (s) => s.sun.phase === SolarPhase.NeutronStar,
    render: () => ({
      title: 'Remanente Púlsar (0.22 M☉)',
      text: 'La pérdida súbita de masa rompió las órbitas: la Tierra y los planetas sobrevivientes escapan al espacio interestelar mientras se congelan.',
      borderClass: 'border-l-cyan-300'
    })
  },
  {
    when: (s) => s.sun.phase === SolarPhase.Subgiant,
    render: () => ({
      title: 'El Sol entra en Subgigante',
      text: 'El brillo solar sube con fuerza; los océanos terrestres empiezan a hervir y el viento estelar erosiona la atmósfera.',
      borderClass: 'border-l-[#f4b860]'
    })
  },
  {
    when: (s) => s.intruder.active && !s.intruder.departed,
    render: (s) => {
      const dSun = Math.hypot(s.intruder.xAU, s.intruder.zAU);
      const dEarth = Math.hypot(
        s.intruder.xAU - s.solar.xAU,
        s.intruder.zAU - s.solar.zAU
      );
      return {
        title: s.intruder.perihelionPassed
          ? 'Estrella intrusa alejándose'
          : 'Estrella intrusa en el sistema',
        text: `Enana naranja (0.50 M☉) a ${dSun.toFixed(2)} UA del Sol y ${dEarth.toFixed(2)} UA de la Tierra; su gravedad deforma todas las órbitas.`,
        borderClass: 'border-l-orange-400'
      };
    }
  },
  {
    when: (_s, t) => t.rocheDisruptionIntensity > 0.08,
    render: (s, t) => ({
      title: 'Límite de Roche superado',
      text: `Marea ${Math.round(t.rocheDisruptionIntensity * 100)}% · Desintegración: ${Math.round(s.rocheBreakupProgress * 100)}%. La Luna se deshace en un anillo de escombros.`,
      borderClass: 'border-l-red-400'
    })
  },
  {
    when: (s) => s.status === OrbitStatus.Collided,
    render: (s) => {
      const temp = s.climate.tempC;
      const proto = s.collision.protoMoonProgress;
      const regime = s.collision.regime;
      if (temp > 525) {
        if (regime === CollisionRegime.RegionalMelt) {
          return {
            title: 'Impacto absorbido por la gravedad',
            text: `Fusión superficial (${Math.round(temp)} °C): la alta gravedad retiene atmósfera y deja un anillo tenue.`,
            borderClass: 'border-l-[#f4b860]'
          };
        }
        if (regime === CollisionRegime.GiantSynestia) {
          return {
            title: 'Sinestia incandescente (tipo Theia)',
            text: `El impacto masivo superó ${Math.round(temp)} °C, aceleró el día y lanzó un gran disco de escombros.`,
            borderClass: 'border-l-red-400'
          };
        }
        if (regime === CollisionRegime.CatastrophicDisruption) {
          return {
            title: 'Disrupción catastrófica',
            text: `Energía comparable al enlace gravitacional: gran escape de masa y pérdida severa de volátiles.`,
            borderClass: 'border-l-red-400'
          };
        }
        return {
          title: 'Océano de magma global',
          text: `La Luna formó un anillo incandescente; la Tierra brilla sobre 525 °C en ${s.solar.rAU.toFixed(2)} UA.`,
          borderClass: 'border-l-red-400'
        };
      }
      if (s.climate.lifeProb >= 15) {
        return {
          title:
            s.collision.protoMoonMassRatio >= 0.04
              ? 'Tierra renacida con Proto-Luna'
              : 'Tierra renacida con anillo',
          text:
            s.collision.protoMoonMassRatio >= 0.04
              ? 'La biosfera resurge sobre los océanos mientras el anillo se disipa y la Proto-Luna migra hacia afuera.'
              : 'La biosfera resurge sobre los océanos bajo un fino anillo residual sin satélite.',
          borderClass: 'border-l-emerald-400'
        };
      }
      if (s.climate.iceCover >= 0.25) {
        return {
          title: proto >= 0.25 ? 'Planeta helado con Proto-Luna' : 'Planeta helado con anillo',
          text: 'La corteza ya no emite luz roja; el vapor re-condensado se congela bajo un anillo rocoso fino.',
          borderClass: 'border-l-[#5eb8ff]'
        };
      }
      if (s.climate.liquidWater >= 0.15) {
        return {
          title: proto >= 0.25 ? 'Océanos primordiales y Proto-Luna' : 'Océanos primordiales estériles',
          text: 'El vapor retenido volvió a llover formando mares sobre basalto oscuro; una nueva luna orbita afuera.',
          borderClass: 'border-l-[#5eb8ff]'
        };
      }
      if (regime === CollisionRegime.RocheDisintegration) {
        return {
          title: 'Anillo de Roche en formación',
          text: 'La Luna se fragmentó sin chocar en bloque: un anillo planetario denso rodea la Tierra bajo lluvia de meteoros.',
          borderClass: 'border-l-[#f4b860]'
        };
      }
      return {
        title: 'Corteza basáltica oscura',
        text: 'Por debajo de 525 °C la incandescencia se apagó; el anillo se enfría a roca gris y polvo fino.',
        borderClass: 'border-l-[#f4b860]'
      };
    }
  },
  {
    when: (s) => s.solar.escaped,
    render: () => ({
      title: 'Tierra errante sin Sol',
      text: 'La radiación solar cae hacia cero y los océanos se congelan en el espacio.',
      borderClass: 'border-l-[#5eb8ff]'
    })
  },
  {
    when: (s) => s.status === OrbitStatus.Ruptured,
    render: () => ({
      title: 'La Luna escapó',
      text: 'Sin su satélite, el eje terrestre oscila y las estaciones se vuelven extremas.',
      borderClass: 'border-l-[#f4b860]'
    })
  },
  {
    when: (s) => s.climate.tempC > 65,
    render: () => ({
      title: 'Invernadero desbocado',
      text: 'El calor extremo evapora los océanos y reduce la probabilidad de vida.',
      borderClass: 'border-l-red-400'
    })
  },
  {
    when: (s) => s.climate.iceCover > 0.75,
    render: () => ({
      title: 'Glaciación profunda',
      text: 'El hielo refleja la luz solar y atrapa a la Tierra en un frío severo.',
      borderClass: 'border-l-[#5eb8ff]'
    })
  },
  {
    when: (s) => s.asteroidImpact.active && !s.asteroidImpact.impacted,
    render: () => ({
      title: 'Asteroide de 10 km en rumbo',
      text: 'Bólido tipo Chicxulub entrando hacia la superficie iluminada; levantará una nube global de polvo y hollín.',
      borderClass: 'border-l-red-400'
    })
  },
  {
    when: (s) => s.asteroidImpact.impacted && s.asteroidImpact.yearsSinceImpact < 22,
    render: (s) => ({
      title: 'Invierno de Impacto (Chicxulub)',
      text: `Año ${s.asteroidImpact.yearsSinceImpact.toFixed(1)} post-impacto: el hollín global bloquea la luz solar y frena la fotosíntesis.`,
      borderClass: 'border-l-[#f4b860]'
    })
  },
  {
    when: (s) =>
      s.asteroidImpact.impacted &&
      s.asteroidImpact.yearsSinceImpact >= 22 &&
      s.climate.lifeProb < 82,
    render: () => ({
      title: 'Recuperación tras extinción',
      text: 'El polvo estratosférico se disipa, el CO2 modera el frío y los ecosistemas sobrevivientes vuelven a expandirse.',
      borderClass: 'border-l-emerald-400'
    })
  },
  {
    when: (s) => s.solarStorm.active && !s.solarStorm.hitEarth,
    render: (s) => ({
      title: 'Eyección Solar (CME) en camino',
      text: `Onda de plasma a ${s.solarStorm.frontAU.toFixed(2)} UA avanzando hacia la Tierra (${s.solar.rAU.toFixed(2)} UA) sin alterar órbitas.`,
      borderClass: 'border-l-[#f4b860]'
    })
  },
  {
    when: (s) => s.solarStorm.active && s.solarStorm.hitEarth && s.solarStorm.unshieldedImpact,
    render: () => ({
      title: 'Impacto solar directo sin escudo',
      text: 'Sin campo magnético, la CME arranca la atmósfera, eleva la radiación superficial y golpea duramente la biosfera.',
      borderClass: 'border-l-red-400'
    })
  },
  {
    when: (s) => s.solarStorm.active && s.solarStorm.hitEarth && s.solarStorm.auroraIntensity > 0.05,
    render: () => ({
      title: 'Tormenta Geomagnética y Auroras',
      text: 'El campo magnético desvía el plasma solar hacia los polos, encendiendo auroras boreales sin alterar órbitas ni clima.',
      borderClass: 'border-l-emerald-400'
    })
  },
  {
    when: (s) => isAtmosphereVacuum(s),
    render: () => ({
      title: 'Tierra sin atmósfera',
      text: 'En vacío superficial los océanos hierven o se subliman al espacio, la vida cae a 0% y el cielo es negro con estrellas.',
      borderClass: 'border-l-red-400'
    })
  },
  {
    when: (s) => s.climate.waterInventory >= 1.55 && s.climate.liquidWater >= 0.85,
    render: (s) => ({
      title: 'Mundo oceánico global',
      text: `Reserva de agua al ${Math.round(s.climate.waterInventory * 100)}%: el exceso inundó los continentes. Calienta el planeta para hervir primero el exceso.`,
      borderClass: 'border-l-[#5eb8ff]'
    })
  },
  {
    when: (s) => s.climate.waterInventory < 0.01 && s.climate.atmosphere >= 0.15 && s.climate.tempC <= 85,
    render: () => ({
      title: 'Planeta sin agua',
      text: 'No quedó ni agua ni hielo superficial; aunque exista aire, solo regresarán los océanos lanzando cometas de hielo.',
      borderClass: 'border-l-[#f4b860]'
    })
  },
  {
    when: (s) => s.climate.liquidWater < 0.01 && s.climate.iceCover < 0.02 && s.climate.tempC > 85,
    render: () => ({
      title: 'Planeta árido y estéril',
      text: 'El calor extremo secó por completo los océanos dejando cuencas agrietadas de roca seca y una biosfera casi nula.',
      borderClass: 'border-l-orange-400'
    })
  },
  {
    when: (s) => !s.magneticFieldEnabled,
    render: () => ({
      title: 'Sin campo magnético',
      text: 'El viento solar erosiona lentamente la atmósfera. Lanza una Tormenta Solar desde el Laboratorio para ver el impacto directo.',
      borderClass: 'border-l-orange-400'
    })
  },
  {
    when: (s) => s.climate.event !== ClimateScenario.Normal,
    render: (s) => ({
      title: `Escenario: ${CLIMATE_SCENARIOS[s.climate.event].label}`,
      text: 'Observa la gráfica de historial o pulsa +10a para ver la evolución climática.',
      borderClass: 'border-l-[#f4b860]'
    })
  },
  {
    when: (s) => s.comet.meteorShowerIntensity > 0.12 && !s.solar.engulfed,
    render: (s) => ({
      title: 'Lluvia de meteoros cometaria',
      text: `La Tierra cruza la estela del cometa (${s.comet.earthDistanceAU.toFixed(2)} UA). Abre la pestaña Cielo; la cola azul iónica apunta siempre contra el Sol.`,
      borderClass: 'border-l-sky-300'
    })
  },
  {
    when: (s) => s.comet.active,
    render: (s) => ({
      title: 'Cometa Gigante en órbita',
      text: `A ${s.comet.rAU.toFixed(2)} UA del Sol: la cola azul de iones siempre apunta contra el viento solar (no hacia atrás de su movimiento) y la dorada curva por inercia.`,
      borderClass: 'border-l-sky-400'
    })
  },
  {
    when: (s) => s.earthMass >= 3.0,
    render: (s, t) => ({
      title: 'Mundo tipo Supertierra',
      text:
        s.status === OrbitStatus.Perturbed
          ? `Atmósfera densa (${s.climate.atmosphere.toFixed(1)} atm), día de ${t.earthRotationPeriodHours.toFixed(1)} h y escape de ${t.earthEscapeVelocityKmS.toFixed(1)} km/s. La Luna entró en elipse y se circulariza por mareas en siglos.`
          : `Atmósfera densa (${s.climate.atmosphere.toFixed(1)} atm), día corto de ${t.earthRotationPeriodHours.toFixed(1)} h y escape de ${t.earthEscapeVelocityKmS.toFixed(1)} km/s. La traslación sigue en 29.8 km/s (Kepler).`,
      borderClass: 'border-l-[#5eb8ff]'
    })
  },
  {
    when: (_s, t) => t.earthSurfaceGravityRel < 0.45,
    render: () => ({
      title: 'Gravedad insuficiente',
      text: 'La atmósfera escapa poco a poco hacia el espacio y cae la habitabilidad.',
      borderClass: 'border-l-[#f4b860]'
    })
  },
  {
    when: (s) => s.moonMassMultiplier >= 3.0,
    render: (s, t) => ({
      title: 'Sistema binario · Súper-Luna',
      text: `Luna de ${s.moonMassMultiplier.toFixed(1)}× masa (${t.moonMass.toFixed(2)} M⊕): baricentro exterior a ${(t.barycenterOffsetKm / 1000).toFixed(1)}k km, mareas de ${t.tidalMultiplier.toFixed(1)}× y noches ${t.fullBrightnessMultiplier.toFixed(1)}× más brillantes.`,
      borderClass: 'border-l-[#f4b860]'
    })
  },
  {
    when: (s) => s.intruder.departed && !s.solar.escaped,
    render: () => ({
      title: 'Órbita terrestre deformada',
      text: 'Tras la estrella intrusa, la Tierra quedó en una elipse extrema entre veranos tórridos e inviernos helados.',
      borderClass: 'border-l-orange-400'
    })
  },
  {
    when: (s) => s.status === OrbitStatus.Perturbed,
    render: () => ({
      title: 'Órbita lunar perturbada',
      text: 'La gravedad del Sol deforma la trayectoria de la Luna y amenaza con romperla.',
      borderClass: 'border-l-[#f4b860]'
    })
  }
]);

const MOON_HINT_RULES: readonly HintRule[] = Object.freeze([
  {
    when: (s) => s.solar.engulfed,
    render: () => 'La Tierra y la Luna fueron absorbidas por la envoltura solar.'
  },
  {
    when: (s) => s.status === OrbitStatus.Collided && s.collision.postCollisionYears < 25,
    render: () => 'Anillo lunar caliente enfriándose rápido hacia roca gris.'
  },
  {
    when: (s) => s.status === OrbitStatus.Collided && s.collision.protoMoonMassRatio < 0.04,
    render: () => 'El anillo fue demasiado tenue para formar una nueva luna. Controles lunares bloqueados · Pulsa Restaurar.'
  },
  {
    when: (s) => s.status === OrbitStatus.Collided && s.collision.protoMoonProgress >= 0.25,
    render: (s) =>
      `Más allá del límite de Roche se agrupa una Proto-Luna (${Math.round(s.collision.protoMoonProgress * 100)}%). Controles lunares bloqueados · Pulsa Restaurar.`
  },
  {
    when: (s) => s.status === OrbitStatus.Collided && s.collision.regime === CollisionRegime.RocheDisintegration,
    render: () => 'Luna desintegrada en anillo denso. Controles lunares bloqueados · Pulsa Restaurar.'
  },
  {
    when: (s) => s.status === OrbitStatus.Collided,
    render: () => 'Restos lunares enfriados formando un anillo rocoso. Controles lunares bloqueados · Pulsa Restaurar.'
  },
  {
    when: (_s, t) => t.rocheDisruptionIntensity > 0.08,
    render: (s) =>
      `Desintegración de Roche: ${Math.round(s.rocheBreakupProgress * 100)}% · La marea está fragmentando la Luna en un anillo.`
  },
  {
    when: (s) => s.status === OrbitStatus.Ruptured,
    render: () => 'La Luna superó la Esfera de Hill y se aleja de la Tierra.'
  },
  {
    when: (s) => s.sun.active && s.sun.massSolar < 0.95,
    render: () => 'Al bajar la masa solar, la Esfera de Hill crece y retiene mejor a la Luna.'
  },
  {
    when: (_s, t) => t.currentDistanceDL < 0.65,
    render: () => 'Muy cerca: mareas gigantes y riesgo alto de colisión.'
  },
  {
    when: (_s, t) => t.hillOccupancyPct > 55,
    render: () => 'Cerca del límite de Hill: el Sol puede arrancar la Luna de su órbita.'
  },
  {
    when: (s) => s.moonMassMultiplier >= 3.0,
    render: () => 'Súper-Luna: el baricentro sale de la Tierra y las mareas se multiplican.'
  }
]);

const EARTH_HINT_RULES: readonly HintRule[] = Object.freeze([
  {
    when: (s) => !s.atmosphereEnabled,
    render: () => 'Sin atmósfera: el agua líquida desaparece y el planeta se convierte en roca estéril.'
  },
  {
    when: (s) => s.climate.waterInventory > 1.1 && s.climate.liquidWater >= 0.85,
    render: (s) =>
      `Reserva de agua ${Math.round(s.climate.waterInventory * 100)}%: los continentes se inundan; calienta la Tierra para evaporar el exceso.`
  },
  {
    when: (s) => s.climate.waterInventory < 0.01,
    render: () => 'Sin reserva de agua ni hielo: lanza cometas de hielo para restaurar océanos.'
  },
  {
    when: (s) => !s.magneticFieldEnabled,
    render: () => 'Escudo magnético apagado: el viento solar erosiona el aire y las CME impactan directo.'
  },
  {
    when: (_s, t) => t.earthRotationPeriodHours < 8,
    render: (_s, t) =>
      `Rotación extrema (${t.earthRotationPeriodHours.toFixed(1)} h/día): el planeta se achata en los polos.`
  },
  {
    when: (_s, t) => t.earthSurfaceGravityRel < 0.45,
    render: (_s, t) =>
      `Gravedad ${t.earthSurfaceGravityRel.toFixed(2)} g: demasiado baja, la atmósfera escapa al espacio.`
  },
  {
    when: (_s, t) => t.earthSurfaceGravityRel > 1.75,
    render: (_s, t) =>
      `Gravedad ${t.earthSurfaceGravityRel.toFixed(2)} g: atmósfera muy densa y fuerte peso superficial.`
  }
]);

const SUN_HINT_RULES: readonly HintRule[] = Object.freeze([
  {
    when: (s) => s.solar.engulfed,
    render: () => 'La Tierra fue absorbida por la Gigante Roja. Pulsa Restaurar para reiniciar.'
  },
  {
    when: (s) => s.sun.phase === SolarPhase.BlackHole,
    render: () => 'Agujero Negro (1.00 M☉, R_s ~3 km): la gravedad no cambia, solo se apaga la luz.'
  },
  {
    when: (s) => s.sun.active,
    render: (s) => {
      const cappedYears = Math.min(500, Math.round(s.sun.elapsedYears));
      return `${getSolarPhaseLabel(s.sun.phase)} (${cappedYears}/500 a) · Masa ${s.sun.massSolar.toFixed(2)} M☉.`;
    }
  },
  {
    when: (s) => s.solar.escaped,
    render: () => 'Fuera de órbita solar: sin calor del Sol la superficie se congela.'
  },
  {
    when: (s) => s.solar.rAU < 0.85,
    render: () => 'Demasiado cerca del Sol: calor extremo y evaporación oceánica.'
  },
  {
    when: (s) => s.solar.rAU > 1.38,
    render: () => 'Zona fría: la luz solar es débil y el agua tiende a congelarse.'
  }
]);

function resolveFirstText(
  rules: readonly HintRule[],
  state: SimulationState,
  telemetry: TelemetrySnapshot,
  fallback: string
): string {
  const matched = rules.find((rule) => rule.when(state, telemetry));
  return matched ? matched.render(state, telemetry) : fallback;
}

export function syncSimulationStatusBadge(state: SimulationState): void {
  const dot = requireElement('hdr-status-dot');
  const label = requireElement('hdr-sim-state');
  const badge = STATUS_BADGE_RULES.find((rule) => rule.when(state)) ?? DEFAULT_STATUS_BADGE;

  dot.className = `w-2 h-2 rounded-full ${badge.dotColor} shrink-0`;
  label.textContent = badge.text;
  label.className = `hidden sm:inline text-[10px] font-mono-tech uppercase tracking-wider ${badge.textColor} leading-none`;
}

export function renderLiveStoryAndHints(
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  const banner = requireElement('live-story-banner');
  const titleEl = requireElement('live-story-title');
  const textEl = requireElement('live-story-text');

  const storyRule = STORY_RULES.find((rule) => rule.when(state, telemetry));
  const story = storyRule ? storyRule.render(state, telemetry) : DEFAULT_STORY;

  banner.className = `px-3.5 py-2.5 bg-blue-300/[0.05] border-b border-blue-200/15 border-l-2 ${story.borderClass} space-y-0.5`;
  titleEl.textContent = story.title;
  textEl.textContent = story.text;

  requireElement('lab-moon-hint').textContent = resolveFirstText(
    MOON_HINT_RULES,
    state,
    telemetry,
    'Órbita estable con mareas oceánicas regulares.'
  );

  requireElement('lab-earth-hint').textContent = resolveFirstText(
    EARTH_HINT_RULES,
    state,
    telemetry,
    `Gravedad ${telemetry.earthSurfaceGravityRel.toFixed(2)} g: retiene bien una atmósfera habitable.`
  );

  requireElement('lab-sun-hint').textContent = resolveFirstText(
    SUN_HINT_RULES,
    state,
    telemetry,
    'Zona habitable: permite océanos líquidos estables.'
  );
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
  } else if (state.alphaCentauri.epochYearOffset > 0) {
    const futureYear =
      state.alphaCentauri.epochYearOffset + state.alphaCentauri.elapsedYears;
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

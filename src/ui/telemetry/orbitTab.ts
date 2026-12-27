import { PHYSICS_CONSTANTS } from '../../config/constants';
import { CollisionRegime, OrbitStatus } from '../../config/enums';
import { SimulationState, TelemetrySnapshot } from '../../types/simulation';
import { requireElement } from '../dom';

const REGIME_LABELS: Readonly<Record<CollisionRegime, string>> = Object.freeze({
  [CollisionRegime.RegionalMelt]: 'Fusión Regional (Absorbido)',
  [CollisionRegime.GlobalMagma]: 'Impacto Lunar · Magma Global',
  [CollisionRegime.GiantSynestia]: 'Impacto Gigante (Tipo Theia)',
  [CollisionRegime.CatastrophicDisruption]: 'Disrupción Catastrófica',
  [CollisionRegime.RocheDisintegration]: 'Desintegración de Roche'
});

export function renderOrbitTab(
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
    const coll = state.collision;
    const proto = coll.protoMoonProgress;
    const hasProtoTarget = coll.protoMoonMassRatio >= 0.04;
    const isHot = state.climate.tempC > 525;
    statusBadge.textContent =
      state.climate.lifeProb >= 15
        ? hasSatellite
          ? 'Renacida + Proto-Luna'
          : 'Renacida + Anillo'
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
    requireElement('coll-regime').textContent = REGIME_LABELS[coll.regime];
    requireElement('coll-vel').textContent =
      `Velocidad: ${coll.impactVelocityKmS.toFixed(1)} km/s · Oblicuidad: ${Math.round(coll.impactObliquity * 100)}%`;
    requireElement('coll-energy').textContent =
      `Energía: ${coll.energyJoules.toExponential(2)} J (${coll.chicxulubEquivalent.toExponential(1)}× Chicxulub)`;
    requireElement('coll-effects').textContent =
      `E/U_g: ${coll.energyToBindingRatio.toFixed(3)} · +${coll.accretedMassEarth.toFixed(3)} M⊕ · Día: ${telemetry.earthRotationPeriodHours.toFixed(1)} h · d_R: ${Math.round(coll.rocheLimitKm).toLocaleString('es')} km`;
    requireElement('coll-age').textContent =
      hasProtoTarget && proto >= 0.02
        ? `Tras impacto: ${Math.round(coll.postCollisionYears).toLocaleString('es')} a · Proto-Luna ${Math.round(proto * 100)}%`
        : `Tras el impacto: ${coll.postCollisionYears.toFixed(1)} años`;

    if (isHot) {
      if (coll.regime === CollisionRegime.RegionalMelt) {
        collDesc.textContent =
          'El pozo gravitacional absorbió el impacto: fusión intensa pero enfriamiento más rápido, alta retención atmosférica y un anillo tenue.';
      } else if (coll.regime === CollisionRegime.GiantSynestia) {
        collDesc.textContent =
          'Un impacto masivo tipo Theia creó una sinestia caliente de larga duración, aceleró la rotación y lanzó un disco enorme.';
      } else if (coll.regime === CollisionRegime.CatastrophicDisruption) {
        collDesc.textContent =
          'La energía rivaliza con el enlace gravitacional: gran fracción de masa y volátiles escapa al espacio en una nube caótica.';
      } else if (coll.regime === CollisionRegime.RocheDisintegration) {
        collDesc.textContent =
          'La marea fragmentó la Luna en órbita generando una intensa lluvia de meteoros y un anillo denso.';
      } else {
        collDesc.textContent =
          'La Tierra sigue en su órbita solar como océano de magma bajo un anillo caliente recién formado.';
      }
    } else if (coll.regime === CollisionRegime.RocheDisintegration && state.climate.lifeProb < 15) {
      collDesc.textContent = hasSatellite
        ? 'La Luna desintegrada dejó un anillo planetario denso y una Proto-Luna orbitando fuera del límite de Roche sin fundir el planeta.'
        : 'La Luna se desintegró en un anillo denso tipo Saturno; el borde interior produce lluvia caliente sin formar un océano de magma.';
    } else if (state.climate.lifeProb >= 15) {
      collDesc.textContent = hasSatellite
        ? 'El anillo residual se disipa lentamente mientras la Proto-Luna se aleja por fricción de marea y estabiliza el eje.'
        : 'La superficie enfrió y recuperó su biosfera bajo un anillo fino sin satélite principal.';
    } else if (hasSatellite) {
      collDesc.textContent =
        coll.protoMoonMassRatio >= 0.45
          ? 'Una gran Proto-Luna se consolidó fuera del límite de Roche generando mareas extremas y estabilizando el planeta.'
          : 'La Proto-Luna ya orbita fuera del límite de Roche generando mareas reales y alejándose gradualmente.';
    } else {
      collDesc.textContent = hasProtoTarget
        ? 'La corteza ya se enfrió bajo 525 °C; los restos lunares orbitan como anillo rocoso cada vez más plano.'
        : 'El anillo fue demasiado tenue para aglutinar una Proto-Luna: solo persisten restos rocosos dispersos.';
    }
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
  const hasOceans = state.climate.liquidWater >= 0.02;
  const isFrozenOcean = !hasOceans && state.climate.iceCover >= 0.2;
  requireElement('orb-tide').textContent = `${tide >= 100 ? Math.round(tide) : tide.toFixed(1)}× Luna`;
  requireElement('orb-tide-desc').textContent =
    tide < 0.2
      ? 'Sin mareas lunares'
      : !hasOceans
        ? isFrozenOcean
          ? 'Marea bajo corteza helada'
          : 'Marea sólida (sin océanos)'
        : tide > 40
          ? 'Fricción geológica extrema'
          : tide > 6
            ? 'Megamareas continentales'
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

  requireElement('orb-earth-trans').textContent = state.solar.engulfed
    ? '--'
    : `${telemetry.earthOrbitalSpeedKmS.toFixed(1)} km/s`;
  requireElement('orb-earth-year').textContent = state.solar.engulfed
    ? 'Vaporizada'
    : state.solar.escaped
      ? 'Escape solar'
      : telemetry.earthSolarPeriodDays >= 730
        ? `Año: ${(telemetry.earthSolarPeriodDays / 365.25).toFixed(1)} a`
        : `Año: ${Math.round(telemetry.earthSolarPeriodDays)} d`;

  requireElement('orb-earth-rot').textContent = state.solar.engulfed
    ? '--'
    : `${Math.round(telemetry.earthRotationSpeedKmH).toLocaleString('es')} km/h`;
  requireElement('orb-earth-day').textContent = state.solar.engulfed
    ? 'Vaporizada'
    : `Día: ${telemetry.earthRotationPeriodHours.toFixed(1)} h`;

  const gEarth = telemetry.earthSurfaceGravityRel;
  const gMoon = telemetry.moonSurfaceGravityRel;
  requireElement('phys-earth-g').textContent =
    `${(gEarth * PHYSICS_CONSTANTS.EARTH_SURFACE_GRAVITY_MS2).toFixed(2)} m/s² (${gEarth.toFixed(2)} g)`;
  requireElement('phys-earth-dens').textContent = `${telemetry.earthDensityGcm3.toFixed(2)} g/cm³`;
  requireElement('phys-earth-vesc').textContent = state.solar.engulfed
    ? '--'
    : `${telemetry.earthEscapeVelocityKmS.toFixed(1)} km/s`;
  requireElement('phys-moon-label').textContent = telemetry.satelliteLabel;
  requireElement('phys-moon-g').textContent = hasSatellite
    ? `${(gMoon * PHYSICS_CONSTANTS.EARTH_SURFACE_GRAVITY_MS2).toFixed(2)} m/s² (${gMoon.toFixed(2)} g)`
    : '--';
  requireElement('phys-moon-dens').textContent = hasSatellite
    ? `${telemetry.moonDensityGcm3.toFixed(2)} g/cm³`
    : '--';
}

export enum OrbitStatus {
  Stable = 'stable',
  Perturbed = 'perturbed',
  Ruptured = 'ruptured',
  Collided = 'collided'
}

export enum CameraMode {
  Earth = 'earth',
  Inner = 'inner',
  Solar = 'solar'
}

export enum TimeScale {
  Days = 'days',
  Months = 'months',
  Years = 'years',
  Decades = 'decades'
}

export enum ClimateScenario {
  Normal = 'normal',
  IceAge = 'ice_age',
  HotEarth = 'hot_earth',
  Winter = 'winter'
}

export enum ToastVariant {
  Info = 'info',
  Warn = 'warn',
  Danger = 'danger'
}

export enum TelemetryTab {
  Climate = 'climate',
  Orbit = 'orbit',
  Planets = 'planets',
  Sky = 'sky'
}

export enum BodyPresetId {
  Mars = 'mars',
  Earth = 'earth',
  Super = 'super'
}

export enum SolarPhase {
  MainSequence = 'main_sequence',
  Subgiant = 'subgiant',
  RedGiant = 'red_giant',
  PlanetaryNebula = 'planetary_nebula',
  WhiteDwarf = 'white_dwarf',
  BlackHole = 'black_hole',
  Supernova = 'supernova',
  NeutronStar = 'neutron_star'
}

export enum SolarEventMode {
  SolarDeath = 'solar_death',
  BlackHole = 'black_hole',
  Supernova = 'supernova'
}

export enum CollisionRegime {
  RegionalMelt = 'regional_melt',
  GlobalMagma = 'global_magma',
  GiantSynestia = 'giant_synestia',
  CatastrophicDisruption = 'catastrophic_disruption',
  RocheDisintegration = 'roche_disintegration'
}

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

export enum EditTarget {
  Earth = 'earth',
  Twin = 'twin'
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

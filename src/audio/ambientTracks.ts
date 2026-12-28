export type InstrumentKind = 'piano' | 'celesta' | 'pad' | 'harp';

export interface MusicEvent {
  readonly delayMs: number;
  readonly instrument: InstrumentKind;
  readonly midis: readonly number[];
  readonly durationSec: number;
  readonly velocity: number;
}

export interface AmbientTrack {
  readonly id: string;
  readonly name: string;
  readonly events: readonly MusicEvent[];
}

function makeEvent(
  instrument: InstrumentKind,
  delayMs: number,
  midis: number | readonly number[],
  durationSec: number,
  velocity: number
): MusicEvent {
  return {
    delayMs,
    instrument,
    midis: typeof midis === 'number' ? [midis] : midis,
    durationSec,
    velocity
  };
}

const piano = (
  delayMs: number,
  midis: number | readonly number[],
  durationSec: number,
  velocity = 0.48
): MusicEvent => makeEvent('piano', delayMs, midis, durationSec, velocity);

const celesta = (
  delayMs: number,
  midis: number | readonly number[],
  durationSec: number,
  velocity = 0.42
): MusicEvent => makeEvent('celesta', delayMs, midis, durationSec, velocity);

const harp = (
  delayMs: number,
  midis: number | readonly number[],
  durationSec: number,
  velocity = 0.4
): MusicEvent => makeEvent('harp', delayMs, midis, durationSec, velocity);

const pad = (
  delayMs: number,
  midis: readonly number[],
  durationSec: number,
  velocity = 0.36
): MusicEvent => makeEvent('pad', delayMs, midis, durationSec, velocity);

// ---------------------------------------------------------------------------
// 1. Órbita Tranquila (~1:45) — Solo Felt Piano in C major / A minor
//    Intimate, nostalgic, unhurried phrases with generous breathing spaces.
// ---------------------------------------------------------------------------
const ORBITA_TRANQUILA: readonly MusicEvent[] = [
  // Intro: solitary bass fifths
  piano(0, [48, 55], 5.0, 0.42),
  piano(2800, 64, 3.8, 0.44),
  piano(2200, 67, 4.0, 0.42),
  piano(3600, [45, 52], 5.2, 0.42),
  piano(2600, 60, 3.8, 0.44),
  piano(2400, 64, 4.2, 0.4),

  // Theme A: gentle rising motif
  piano(4200, [48, 55], 5.0, 0.48),
  piano(1200, 64, 3.2, 0.54),
  piano(1200, 67, 3.1, 0.52),
  piano(1150, 71, 4.2, 0.56),
  piano(2450, 69, 3.2, 0.46),
  piano(1350, 64, 4.0, 0.42),

  piano(3600, [45, 52], 5.0, 0.46),
  piano(1200, 60, 3.1, 0.5),
  piano(1150, 64, 3.0, 0.54),
  piano(1300, 67, 4.2, 0.52),
  piano(2300, 64, 3.8, 0.42),
  piano(1800, 62, 3.6, 0.38),

  // Breath
  piano(4600, [41, 48], 5.4, 0.44),
  piano(1350, 57, 3.4, 0.46),
  piano(1200, 60, 3.2, 0.5),
  piano(1250, 64, 4.0, 0.52),
  piano(2350, 62, 3.8, 0.42),
  piano(2100, [43, 50], 5.0, 0.44),
  piano(1450, 59, 3.6, 0.42),
  piano(1800, 62, 3.8, 0.4),

  // Theme B: higher register opening (Fmaj7 -> Em7 -> Dm9 -> Cmaj7)
  piano(4400, [41, 53], 5.4, 0.48),
  piano(1150, 69, 3.4, 0.54),
  piano(1150, 72, 3.3, 0.56),
  piano(1250, 76, 4.4, 0.54),
  piano(2500, 74, 3.4, 0.46),
  piano(1450, 72, 3.8, 0.44),

  piano(3200, [40, 52], 5.2, 0.44),
  piano(1250, 67, 3.4, 0.48),
  piano(1250, 71, 3.6, 0.5),
  piano(1700, 69, 4.0, 0.44),

  piano(3400, [38, 50], 5.2, 0.44),
  piano(1300, 65, 3.2, 0.46),
  piano(1200, 69, 3.4, 0.48),
  piano(1350, 72, 4.2, 0.46),
  piano(2400, 67, 3.8, 0.4),

  piano(3600, [43, 50], 5.2, 0.42),
  piano(1450, 64, 3.6, 0.42),
  piano(1600, 62, 3.8, 0.38),
  piano(1950, 59, 4.0, 0.36),

  // Quiet recap & dissolving ending
  piano(4800, [48, 55], 5.6, 0.42),
  piano(1600, 64, 4.0, 0.42),
  piano(1850, 67, 4.2, 0.38),
  piano(2900, 71, 4.6, 0.34),
  piano(3200, [48, 55, 64], 6.5, 0.32)
];

// ---------------------------------------------------------------------------
// 2. Deriva Celeste (~1:35) — Celesta + Piano bass + whisper-soft pads (F Lydian)
//    Airy, curious, drifting among stars.
// ---------------------------------------------------------------------------
const DERIVA_CELESTE: readonly MusicEvent[] = [
  // Intro: suspended Lydian glow
  pad(0, [53, 60, 64], 10.5, 0.34),
  celesta(2200, 72, 3.6, 0.44),
  celesta(1450, 76, 3.4, 0.42),
  celesta(1650, 79, 4.0, 0.44),
  celesta(2800, 71, 4.2, 0.36),

  // Theme A: curious floating phrase with gentle piano anchor
  piano(3800, [48, 55], 5.2, 0.38),
  celesta(1300, 74, 3.2, 0.42),
  celesta(1150, 76, 3.2, 0.44),
  celesta(1450, 83, 4.4, 0.38),
  celesta(2650, 79, 3.6, 0.36),
  celesta(1850, 76, 4.0, 0.34),

  piano(3800, [41, 48], 5.6, 0.38),
  celesta(1400, 71, 3.4, 0.4),
  celesta(1200, 72, 3.2, 0.42),
  celesta(1250, 76, 3.6, 0.44),
  celesta(1650, 74, 4.2, 0.36),

  // Breath
  celesta(4800, 79, 4.2, 0.32),
  celesta(2900, 76, 4.2, 0.3),

  // Development: warm pad bloom + dialogue between celesta and piano
  pad(3800, [57, 64, 67], 11.0, 0.32),
  piano(2200, [45, 52], 5.4, 0.36),
  celesta(1300, 72, 3.2, 0.4),
  celesta(1150, 74, 3.2, 0.42),
  celesta(1300, 79, 3.8, 0.44),
  piano(2200, 64, 4.0, 0.38),
  celesta(1550, 81, 4.2, 0.36),
  celesta(2100, 76, 3.8, 0.34),

  piano(3400, [43, 50], 5.4, 0.36),
  celesta(1350, 71, 3.4, 0.38),
  celesta(1250, 74, 3.4, 0.4),
  celesta(1600, 76, 4.0, 0.38),
  piano(2400, 62, 4.2, 0.34),

  // Final breath & return home
  pad(4600, [53, 60, 64], 11.5, 0.28),
  piano(2400, [41, 48], 5.8, 0.34),
  celesta(1500, 71, 3.8, 0.34),
  celesta(1650, 76, 4.2, 0.32),
  celesta(2200, 72, 4.8, 0.28),
  celesta(3000, 69, 5.2, 0.24),
  piano(2800, [53, 60], 6.2, 0.26)
];

// ---------------------------------------------------------------------------
// 3. Horizonte Azul (~1:55) — Transient Warm Pads + sparse Felt Piano (D Dorian)
//    Spacious, contemplative, sweeping across deep distance.
// ---------------------------------------------------------------------------
const HORIZONTE_AZUL: readonly MusicEvent[] = [
  // Opening swell
  pad(0, [50, 57, 60], 12.0, 0.36),
  piano(3200, 74, 4.4, 0.42),
  piano(2400, 72, 4.2, 0.38),
  piano(2600, 69, 4.8, 0.4),

  // Silence + second swell
  pad(5200, [48, 55, 62], 11.5, 0.34),
  piano(2800, [64, 71], 5.0, 0.36),
  piano(2500, 72, 4.2, 0.4),
  piano(2200, 67, 4.6, 0.36),
  piano(2800, 64, 4.8, 0.34),

  // Middle passage: gentle piano-only reflection
  piano(5000, [45, 52], 5.6, 0.38),
  piano(1800, 69, 4.0, 0.4),
  piano(1700, 72, 4.0, 0.42),
  piano(2200, 71, 4.6, 0.38),
  piano(2900, [41, 48], 5.8, 0.38),
  piano(1900, 64, 4.0, 0.38),
  piano(1600, 69, 4.4, 0.42),
  piano(2600, 67, 4.4, 0.34),

  // Third swell: nostalgic openness
  pad(5200, [53, 57, 64], 12.5, 0.34),
  piano(2900, 69, 4.2, 0.38),
  piano(1900, 74, 4.6, 0.4),
  piano(2600, 76, 4.8, 0.36),
  piano(2800, 72, 4.8, 0.34),

  // Fourth swell: calm descent
  pad(5600, [47, 50, 59], 11.5, 0.3),
  piano(2700, 71, 4.4, 0.36),
  piano(2200, 69, 4.2, 0.34),
  piano(2400, 64, 4.6, 0.32),

  // Closing horizon
  pad(5400, [50, 57, 64], 13.0, 0.28),
  piano(3000, [45, 52], 5.8, 0.3),
  piano(2200, 62, 4.6, 0.32),
  piano(2600, 64, 5.2, 0.28),
  piano(3200, 57, 6.0, 0.24)
];

// ---------------------------------------------------------------------------
// 4. Luz de Alba (~1:32) — Soft Harp arpeggios + Felt Piano (G major)
//    Bright, calm, optimistic orbital sunrise.
// ---------------------------------------------------------------------------
const LUZ_DE_ALBA: readonly MusicEvent[] = [
  // Intro: slow harp cradle
  harp(0, 55, 3.6, 0.38),
  harp(950, 62, 3.4, 0.36),
  harp(950, 66, 3.8, 0.38),
  harp(1150, 71, 4.2, 0.36),

  harp(2900, 52, 3.8, 0.36),
  harp(950, 59, 3.6, 0.35),
  harp(950, 62, 3.6, 0.36),
  harp(1150, 67, 4.2, 0.34),

  // Theme A: piano sings over gentle harp pulse
  harp(3200, 55, 3.8, 0.36),
  harp(900, 62, 3.4, 0.34),
  piano(800, 74, 3.6, 0.48),
  harp(1100, 66, 3.6, 0.32),
  piano(950, 71, 3.4, 0.44),
  piano(1600, 69, 4.0, 0.42),

  harp(3000, 48, 4.0, 0.36),
  harp(900, 55, 3.6, 0.34),
  piano(800, 71, 3.4, 0.46),
  harp(1050, 60, 3.6, 0.32),
  piano(1000, 67, 3.8, 0.44),
  piano(1750, 66, 4.0, 0.38),

  // Breath
  harp(4000, 50, 4.0, 0.34),
  harp(1050, 57, 3.8, 0.34),
  harp(1100, 62, 4.0, 0.36),
  harp(1300, 66, 4.2, 0.32),

  // Theme B: higher sunrise swell
  piano(3400, [48, 55], 5.2, 0.42),
  harp(1150, 64, 3.6, 0.34),
  piano(950, 76, 3.8, 0.46),
  harp(1200, 67, 3.6, 0.32),
  piano(1150, 74, 3.6, 0.44),
  piano(1650, 71, 4.2, 0.4),

  harp(3200, 52, 3.8, 0.34),
  harp(950, 59, 3.6, 0.32),
  piano(850, 74, 3.6, 0.44),
  piano(1400, 72, 3.8, 0.42),
  piano(1850, 67, 4.2, 0.38),

  // Warm resolution
  harp(3600, 50, 4.2, 0.32),
  harp(1050, 57, 4.0, 0.32),
  piano(1100, 66, 4.0, 0.4),
  piano(1750, 62, 4.4, 0.36),

  harp(3800, 43, 5.2, 0.32),
  harp(1050, 50, 4.8, 0.3),
  harp(1100, 59, 5.0, 0.3),
  piano(1350, 67, 5.6, 0.32),
  piano(2200, [55, 62], 6.4, 0.26)
];

// ---------------------------------------------------------------------------
// 5. Lado Nocturno (~1:50) — Slow Felt Piano + sparse Celesta echoes (E minor / G)
//    Reflective, tender, twilight calm (never dark or unsettling).
// ---------------------------------------------------------------------------
const LADO_NOCTURNO: readonly MusicEvent[] = [
  // Intro: twilight stillness
  piano(0, [52, 59], 5.6, 0.38),
  celesta(3100, 79, 4.0, 0.32),
  piano(3000, [48, 55], 5.6, 0.36),
  celesta(3200, 76, 4.2, 0.3),

  // Theme A: quiet piano melody
  piano(4400, [52, 59], 5.4, 0.42),
  piano(1450, 67, 3.6, 0.46),
  piano(1450, 66, 3.4, 0.42),
  piano(1550, 62, 4.2, 0.44),
  celesta(2500, 74, 3.8, 0.28),

  piano(3800, [48, 55], 5.4, 0.4),
  piano(1500, 64, 3.6, 0.44),
  piano(1450, 67, 3.8, 0.46),
  piano(1750, 71, 4.4, 0.42),
  celesta(2650, 79, 4.0, 0.3),

  // Pause & tender warm lift to G major
  piano(4800, [43, 50], 5.6, 0.4),
  piano(1550, 62, 3.8, 0.42),
  piano(1450, 66, 3.6, 0.44),
  piano(1600, 67, 4.4, 0.44),
  piano(2500, 62, 4.2, 0.36),

  piano(3900, [45, 52], 5.6, 0.38),
  piano(1550, 60, 3.6, 0.4),
  piano(1500, 64, 3.8, 0.42),
  piano(1750, 67, 4.2, 0.38),
  celesta(2400, 76, 4.2, 0.28),

  // Breath
  celesta(5000, 78, 4.6, 0.26),
  celesta(3200, 74, 4.6, 0.24),

  // Second meditation
  piano(4200, [48, 55], 5.6, 0.38),
  piano(1600, 71, 4.0, 0.42),
  piano(1600, 69, 3.8, 0.38),
  piano(1850, 64, 4.4, 0.38),

  piano(3800, [50, 57], 5.6, 0.36),
  piano(1650, 66, 4.0, 0.38),
  piano(1750, 62, 4.4, 0.36),
  celesta(2400, 79, 4.4, 0.28),

  // Closing lullaby
  piano(4600, [52, 59], 6.0, 0.34),
  piano(2000, 64, 4.6, 0.34),
  celesta(2200, 76, 4.8, 0.26),
  piano(3000, [43, 50, 59], 6.8, 0.28)
];

// ---------------------------------------------------------------------------
// 6. Viento Solar (~1:40) — Celesta + Soft Harp + fleeting Pad swell (A major)
//    Wonder, gentle momentum, sense of discovery.
// ---------------------------------------------------------------------------
const VIENTO_SOLAR: readonly MusicEvent[] = [
  // Intro: shimmering harp & celesta
  harp(0, 57, 3.8, 0.36),
  harp(950, 64, 3.6, 0.34),
  celesta(1050, 76, 3.8, 0.4),
  celesta(1850, 80, 4.0, 0.36),

  harp(3200, 54, 3.8, 0.34),
  harp(950, 61, 3.6, 0.32),
  celesta(1100, 73, 3.8, 0.38),
  celesta(1950, 76, 4.2, 0.34),

  // Theme A: soaring open phrase
  harp(3600, 50, 4.0, 0.36),
  harp(900, 57, 3.6, 0.34),
  celesta(950, 74, 3.4, 0.42),
  celesta(1100, 76, 3.4, 0.44),
  celesta(1250, 81, 4.2, 0.42),
  celesta(2400, 80, 3.8, 0.36),
  celesta(1750, 76, 4.0, 0.32),

  harp(3400, 52, 4.0, 0.34),
  harp(950, 59, 3.6, 0.34),
  celesta(1000, 71, 3.4, 0.38),
  celesta(1150, 76, 3.6, 0.4),
  celesta(1550, 73, 4.2, 0.36),

  // Development: fleeting warm pad swell
  pad(4000, [57, 61, 64], 11.5, 0.32),
  harp(2000, 57, 3.8, 0.32),
  celesta(1050, 76, 3.6, 0.4),
  celesta(1200, 80, 3.8, 0.4),
  celesta(1350, 81, 4.4, 0.42),
  harp(2150, 64, 4.0, 0.3),
  celesta(1650, 78, 4.2, 0.34),

  pad(4200, [50, 57, 61], 11.0, 0.28),
  harp(2100, 54, 4.0, 0.3),
  celesta(1150, 73, 3.8, 0.36),
  celesta(1350, 76, 4.0, 0.36),
  celesta(1750, 74, 4.4, 0.32),

  // Breath & gentle dissolve
  harp(4400, 52, 4.4, 0.28),
  harp(1150, 59, 4.2, 0.28),
  celesta(1450, 71, 4.2, 0.3),
  celesta(2200, 73, 4.8, 0.28),

  harp(4200, 45, 5.2, 0.3),
  harp(1150, 52, 4.8, 0.28),
  harp(1200, 61, 5.0, 0.28),
  celesta(1650, 76, 5.4, 0.26),
  celesta(2600, 73, 6.0, 0.22)
];

export const AMBIENT_TRACKS: readonly AmbientTrack[] = [
  { id: 'orbita_tranquila', name: 'Órbita Tranquila', events: ORBITA_TRANQUILA },
  { id: 'deriva_celeste', name: 'Deriva Celeste', events: DERIVA_CELESTE },
  { id: 'horizonte_azul', name: 'Horizonte Azul', events: HORIZONTE_AZUL },
  { id: 'luz_de_alba', name: 'Luz de Alba', events: LUZ_DE_ALBA },
  { id: 'lado_nocturno', name: 'Lado Nocturno', events: LADO_NOCTURNO },
  { id: 'viento_solar', name: 'Viento Solar', events: VIENTO_SOLAR }
];

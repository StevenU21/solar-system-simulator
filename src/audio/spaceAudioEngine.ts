export type ImpactSoundIntensity = 'light' | 'medium' | 'heavy';

export interface SpaceAudioEngine {
  isEnabled: () => boolean;
  setEnabled: (enabled: boolean) => void;
  toggle: () => boolean;
  unlock: () => void;
  playUiClick: () => void;
  playStartSim: () => void;
  playCameraSwoosh: () => void;
  playStellarEvent: () => void;
  playAuroraShimmer: () => void;
  playImpact: (intensity: ImpactSoundIntensity) => void;
  dispose: () => void;
}

const AUDIO_STORAGE_KEY = 'sistema_tierra_audio';
const MASTER_VOLUME = 0.85;
const NOISE_BUFFER_SEC = 4;

type AudioContextConstructor = new () => AudioContext;
type WindowWithWebkitAudio = Window & {
  webkitAudioContext?: AudioContextConstructor;
};

function readInitialEnabled(): boolean {
  try {
    const saved = window.localStorage.getItem(AUDIO_STORAGE_KEY);
    if (saved === '0') {
      return false;
    }
    return true;
  } catch {
    return true;
  }
}

function persistEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(AUDIO_STORAGE_KEY, enabled ? '1' : '0');
  } catch {
    void 0;
  }
}

function createWarmNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
  const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.03 * white) / 1.03;
    data[i] = last * 3.1;
  }

  // Smooth loop seam with a linear crossfade so repetition is inaudible.
  const fadeSamples = Math.min(Math.floor(ctx.sampleRate * 0.25), Math.floor(length * 0.1));
  for (let i = 0; i < fadeSamples; i++) {
    const t = i / fadeSamples;
    const tailIdx = length - fadeSamples + i;
    const blended = data[i] * t + data[tailIdx] * (1 - t);
    data[i] = blended;
  }

  return buffer;
}

function createSfxNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
  const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

interface AmbientGraph {
  readonly stopAll: () => void;
}

function startAmbientBed(
  ctx: AudioContext,
  ambientBus: GainNode,
  noiseBuffer: AudioBuffer
): AmbientGraph {
  const sources: AudioScheduledSourceNode[] = [];
  const nodes: AudioNode[] = [];

  const registerSource = <T extends AudioScheduledSourceNode>(src: T): T => {
    sources.push(src);
    nodes.push(src);
    return src;
  };
  const registerNode = <T extends AudioNode>(node: T): T => {
    nodes.push(node);
    return node;
  };

  // 1. Warm filtered interstellar noise with slow sweeping cutoff.
  const noiseSrc = registerSource(ctx.createBufferSource());
  noiseSrc.buffer = noiseBuffer;
  noiseSrc.loop = true;

  const noiseFilter = registerNode(ctx.createBiquadFilter());
  noiseFilter.type = 'lowpass';
  noiseFilter.frequency.value = 210;
  noiseFilter.Q.value = 0.7;

  const noiseLfo = registerSource(ctx.createOscillator());
  noiseLfo.type = 'sine';
  noiseLfo.frequency.value = 0.037;
  const noiseLfoDepth = registerNode(ctx.createGain());
  noiseLfoDepth.gain.value = 75;

  const noiseGain = registerNode(ctx.createGain());
  noiseGain.gain.value = 0.065;

  noiseLfo.connect(noiseLfoDepth);
  noiseLfoDepth.connect(noiseFilter.frequency);
  noiseSrc.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(ambientBus);

  // 2. Breathing harmonic pad A (C2 + G2).
  const padOscA1 = registerSource(ctx.createOscillator());
  padOscA1.type = 'sine';
  padOscA1.frequency.value = 65.41;

  const padOscA2 = registerSource(ctx.createOscillator());
  padOscA2.type = 'triangle';
  padOscA2.frequency.value = 98.0;
  padOscA2.detune.value = 3;

  const padFilterA = registerNode(ctx.createBiquadFilter());
  padFilterA.type = 'lowpass';
  padFilterA.frequency.value = 270;
  padFilterA.Q.value = 0.6;

  const padGainA = registerNode(ctx.createGain());
  padGainA.gain.value = 0.035; // 0.022 .. 0.048

  const padLfoA = registerSource(ctx.createOscillator());
  padLfoA.type = 'sine';
  padLfoA.frequency.value = 0.043;
  const padLfoDepthA = registerNode(ctx.createGain());
  padLfoDepthA.gain.value = 0.013;

  padLfoA.connect(padLfoDepthA);
  padLfoDepthA.connect(padGainA.gain);
  padOscA1.connect(padFilterA);
  padOscA2.connect(padFilterA);
  padFilterA.connect(padGainA);
  padGainA.connect(ambientBus);

  // 3. Breathing harmonic pad B (D3 + G3) with unsynced slow LFO.
  const padOscB1 = registerSource(ctx.createOscillator());
  padOscB1.type = 'sine';
  padOscB1.frequency.value = 146.83;
  padOscB1.detune.value = -4;

  const padOscB2 = registerSource(ctx.createOscillator());
  padOscB2.type = 'sine';
  padOscB2.frequency.value = 196.0;
  padOscB2.detune.value = 5;

  const padFilterB = registerNode(ctx.createBiquadFilter());
  padFilterB.type = 'lowpass';
  padFilterB.frequency.value = 350;
  padFilterB.Q.value = 0.5;

  const padGainB = registerNode(ctx.createGain());
  padGainB.gain.value = 0.013; // 0.004 .. 0.022

  const padLfoB = registerSource(ctx.createOscillator());
  padLfoB.type = 'sine';
  padLfoB.frequency.value = 0.029;
  const padLfoDepthB = registerNode(ctx.createGain());
  padLfoDepthB.gain.value = 0.009;

  padLfoB.connect(padLfoDepthB);
  padLfoDepthB.connect(padGainB.gain);
  padOscB1.connect(padFilterB);
  padOscB2.connect(padFilterB);
  padFilterB.connect(padGainB);
  padGainB.connect(ambientBus);

  for (const src of sources) {
    src.start();
  }

  return {
    stopAll: () => {
      for (const src of sources) {
        try {
          src.stop();
        } catch {
          void 0;
        }
      }
      for (const node of nodes) {
        try {
          node.disconnect();
        } catch {
          void 0;
        }
      }
    }
  };
}

export function createSpaceAudioEngine(): SpaceAudioEngine {
  let enabled = readInitialEnabled();
  let disposed = false;
  let ctx: AudioContext | null = null;
  let masterGain: GainNode | null = null;
  let ambientBus: GainNode | null = null;
  let sfxBus: GainNode | null = null;
  let compressor: DynamicsCompressorNode | null = null;
  let sfxNoiseBuffer: AudioBuffer | null = null;
  let ambientGraph: AmbientGraph | null = null;
  let unlockBound = false;
  let suspendTimer = 0;

  const lastPlayedMs = new Map<string, number>();

  const canPlaySfx = (key: string, throttleMs: number): boolean => {
    if (!enabled || disposed || !ctx || !sfxBus || ctx.state !== 'running') {
      return false;
    }
    const now = performance.now();
    const prev = lastPlayedMs.get(key) ?? 0;
    if (now - prev < throttleMs) {
      return false;
    }
    lastPlayedMs.set(key, now);
    return true;
  };

  const removeUnlockListeners = (): void => {
    if (!unlockBound) {
      return;
    }
    unlockBound = false;
    window.removeEventListener('pointerdown', handleUserGesture, true);
    window.removeEventListener('keydown', handleUserGesture, true);
  };

  const ensureContext = (): AudioContext | null => {
    if (disposed) {
      return null;
    }
    if (ctx) {
      return ctx;
    }
    const AudioCtxCtor =
      window.AudioContext ?? (window as WindowWithWebkitAudio).webkitAudioContext;
    if (!AudioCtxCtor) {
      return null;
    }

    const nextCtx = new AudioCtxCtor();
    const nextCompressor = nextCtx.createDynamicsCompressor();
    nextCompressor.threshold.value = -18;
    nextCompressor.knee.value = 18;
    nextCompressor.ratio.value = 6;
    nextCompressor.attack.value = 0.01;
    nextCompressor.release.value = 0.25;

    const nextMaster = nextCtx.createGain();
    nextMaster.gain.value = 0.0001;

    const nextAmbient = nextCtx.createGain();
    nextAmbient.gain.value = 0.0001;

    const nextSfx = nextCtx.createGain();
    nextSfx.gain.value = 1.0;

    nextAmbient.connect(nextMaster);
    nextSfx.connect(nextMaster);
    nextMaster.connect(nextCompressor);
    nextCompressor.connect(nextCtx.destination);

    const warmNoise = createWarmNoiseBuffer(nextCtx, NOISE_BUFFER_SEC);
    sfxNoiseBuffer = createSfxNoiseBuffer(nextCtx, 2.0);
    ambientGraph = startAmbientBed(nextCtx, nextAmbient, warmNoise);

    ctx = nextCtx;
    compressor = nextCompressor;
    masterGain = nextMaster;
    ambientBus = nextAmbient;
    sfxBus = nextSfx;
    return nextCtx;
  };

  const fadeIn = (audioCtx: AudioContext): void => {
    if (!masterGain || !ambientBus || document.hidden || !enabled) {
      return;
    }
    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(MASTER_VOLUME, now, 0.22);
    ambientBus.gain.cancelScheduledValues(now);
    ambientBus.gain.setTargetAtTime(1.0, now, 0.72);
  };

  const fadeOutAndSuspend = (audioCtx: AudioContext): void => {
    if (!masterGain || !ambientBus) {
      return;
    }
    window.clearTimeout(suspendTimer);
    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(0.0001, now, 0.08);
    ambientBus.gain.cancelScheduledValues(now);
    ambientBus.gain.setTargetAtTime(0.0001, now, 0.12);
    suspendTimer = window.setTimeout(() => {
      if (ctx && (!enabled || document.hidden) && ctx.state === 'running') {
        void ctx.suspend().catch(() => undefined);
      }
    }, 340);
  };

  const unlock = (): void => {
    if (!enabled || disposed || document.hidden) {
      return;
    }
    window.clearTimeout(suspendTimer);
    const audioCtx = ensureContext();
    if (!audioCtx) {
      removeUnlockListeners();
      return;
    }
    if (audioCtx.state === 'running') {
      fadeIn(audioCtx);
      removeUnlockListeners();
      return;
    }
    void audioCtx
      .resume()
      .then(() => {
        if (disposed || !enabled || document.hidden) {
          return;
        }
        fadeIn(audioCtx);
        if (audioCtx.state === 'running') {
          removeUnlockListeners();
        }
      })
      .catch(() => undefined);
  };

  function handleUserGesture(): void {
    unlock();
  }

  const bindUnlockListeners = (): void => {
    if (unlockBound || disposed) {
      return;
    }
    unlockBound = true;
    window.addEventListener('pointerdown', handleUserGesture, {
      capture: true,
      passive: true
    });
    window.addEventListener('keydown', handleUserGesture, {
      capture: true,
      passive: true
    });
  };

  const handleVisibilityChange = (): void => {
    if (!ctx || disposed) {
      return;
    }
    if (document.hidden) {
      fadeOutAndSuspend(ctx);
    } else if (enabled) {
      window.clearTimeout(suspendTimer);
      void ctx
        .resume()
        .then(() => {
          if (!disposed && enabled && !document.hidden && ctx) {
            fadeIn(ctx);
          }
        })
        .catch(() => undefined);
    }
  };

  if (enabled) {
    bindUnlockListeners();
  }
  document.addEventListener('visibilitychange', handleVisibilityChange);

  const setEnabled = (nextEnabled: boolean): void => {
    if (enabled === nextEnabled) {
      if (nextEnabled) {
        unlock();
      }
      return;
    }
    enabled = nextEnabled;
    persistEnabled(enabled);
    if (enabled) {
      bindUnlockListeners();
      unlock();
    } else if (ctx) {
      fadeOutAndSuspend(ctx);
    }
  };

  return {
    isEnabled: () => enabled,
    setEnabled,
    toggle: () => {
      setEnabled(!enabled);
      return enabled;
    },
    unlock,

    playUiClick: () => {
      if (!canPlaySfx('ui_click', 60) || !ctx || !sfxBus) {
        return;
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(510, now + 0.038);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1800;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(sfxBus);
      osc.start(now);
      osc.stop(now + 0.055);
    },

    playStartSim: () => {
      if (!canPlaySfx('start_sim', 500) || !ctx || !sfxBus) {
        return;
      }
      const now = ctx.currentTime;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(550, now);
      filter.frequency.exponentialRampToValueAtTime(1150, now + 0.45);
      filter.frequency.exponentialRampToValueAtTime(360, now + 1.35);
      filter.Q.value = 0.8;

      const bus = ctx.createGain();
      bus.gain.setValueAtTime(0.0001, now);
      bus.gain.linearRampToValueAtTime(0.085, now + 0.16);
      bus.gain.exponentialRampToValueAtTime(0.0001, now + 1.38);

      filter.connect(bus);
      bus.connect(sfxBus);

      const chord: ReadonlyArray<{ freq: number; type: OscillatorType; gain: number }> = [
        { freq: 130.81, type: 'triangle', gain: 0.5 },
        { freq: 196.0, type: 'sine', gain: 0.42 },
        { freq: 293.66, type: 'sine', gain: 0.34 }
      ];

      for (const note of chord) {
        const osc = ctx.createOscillator();
        osc.type = note.type;
        osc.frequency.setValueAtTime(note.freq, now);
        const noteGain = ctx.createGain();
        noteGain.gain.value = note.gain;
        osc.connect(noteGain);
        noteGain.connect(filter);
        osc.start(now);
        osc.stop(now + 1.42);
      }
    },

    playCameraSwoosh: () => {
      if (!canPlaySfx('camera_swoosh', 180) || !ctx || !sfxBus || !sfxNoiseBuffer) {
        return;
      }
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = sfxNoiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = 1.4;
      filter.frequency.setValueAtTime(190, now);
      filter.frequency.exponentialRampToValueAtTime(460, now + 0.13);
      filter.frequency.exponentialRampToValueAtTime(210, now + 0.29);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(sfxBus);
      src.start(now);
      src.stop(now + 0.32);
    },

    playStellarEvent: () => {
      if (!canPlaySfx('stellar_event', 450) || !ctx || !sfxBus) {
        return;
      }
      const now = ctx.currentTime;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(280, now);
      filter.frequency.exponentialRampToValueAtTime(650, now + 0.32);
      filter.frequency.exponentialRampToValueAtTime(210, now + 1.15);

      const bus = ctx.createGain();
      bus.gain.setValueAtTime(0.0001, now);
      bus.gain.linearRampToValueAtTime(0.075, now + 0.14);
      bus.gain.exponentialRampToValueAtTime(0.0001, now + 1.18);

      filter.connect(bus);
      bus.connect(sfxBus);

      const tones: ReadonlyArray<{ freq: number; gain: number; type: OscillatorType }> = [
        { freq: 82.41, gain: 0.55, type: 'triangle' },
        { freq: 123.47, gain: 0.38, type: 'sine' },
        { freq: 493.88, gain: 0.16, type: 'sine' }
      ];
      for (const tone of tones) {
        const osc = ctx.createOscillator();
        osc.type = tone.type;
        osc.frequency.setValueAtTime(tone.freq, now);
        const noteGain = ctx.createGain();
        noteGain.gain.value = tone.gain;
        osc.connect(noteGain);
        noteGain.connect(filter);
        osc.start(now);
        osc.stop(now + 1.22);
      }
    },

    playAuroraShimmer: () => {
      if (!canPlaySfx('aurora_shimmer', 600) || !ctx || !sfxBus || !sfxNoiseBuffer) {
        return;
      }
      const now = ctx.currentTime;
      const bus = ctx.createGain();
      bus.gain.setValueAtTime(0.0001, now);
      bus.gain.linearRampToValueAtTime(0.045, now + 0.28);
      bus.gain.exponentialRampToValueAtTime(0.0001, now + 1.22);
      bus.connect(sfxBus);

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(523.25, now);
      osc1.frequency.linearRampToValueAtTime(526, now + 1.2);

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(783.99, now);
      osc2.frequency.linearRampToValueAtTime(780, now + 1.2);

      const toneGain = ctx.createGain();
      toneGain.gain.value = 0.42;
      osc1.connect(toneGain);
      osc2.connect(toneGain);
      toneGain.connect(bus);

      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = sfxNoiseBuffer;
      const band = ctx.createBiquadFilter();
      band.type = 'bandpass';
      band.frequency.value = 1200;
      band.Q.value = 2.1;
      const noiseGain = ctx.createGain();
      noiseGain.gain.value = 0.24;
      noiseSrc.connect(band);
      band.connect(noiseGain);
      noiseGain.connect(bus);

      osc1.start(now);
      osc2.start(now);
      noiseSrc.start(now);
      osc1.stop(now + 1.25);
      osc2.stop(now + 1.25);
      noiseSrc.stop(now + 1.25);
    },

    playImpact: (intensity: ImpactSoundIntensity) => {
      if (!canPlaySfx('impact', 250) || !ctx || !sfxBus || !sfxNoiseBuffer) {
        return;
      }
      const now = ctx.currentTime;

      if (intensity === 'light') {
        const thump = ctx.createOscillator();
        thump.type = 'sine';
        thump.frequency.setValueAtTime(150, now);
        thump.frequency.exponentialRampToValueAtTime(65, now + 0.22);

        const ping = ctx.createOscillator();
        ping.type = 'sine';
        ping.frequency.setValueAtTime(880, now);
        ping.frequency.exponentialRampToValueAtTime(720, now + 0.14);

        const thumpGain = ctx.createGain();
        thumpGain.gain.setValueAtTime(0.0001, now);
        thumpGain.gain.linearRampToValueAtTime(0.065, now + 0.012);
        thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);

        const pingGain = ctx.createGain();
        pingGain.gain.setValueAtTime(0.0001, now);
        pingGain.gain.linearRampToValueAtTime(0.028, now + 0.008);
        pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);

        thump.connect(thumpGain);
        ping.connect(pingGain);
        thumpGain.connect(sfxBus);
        pingGain.connect(sfxBus);
        thump.start(now);
        ping.start(now);
        thump.stop(now + 0.35);
        ping.stop(now + 0.22);
        return;
      }

      const isHeavy = intensity === 'heavy';
      const duration = isHeavy ? 1.65 : 1.0;
      const peakGain = isHeavy ? 0.15 : 0.11;

      const sub = ctx.createOscillator();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(isHeavy ? 74 : 92, now);
      sub.frequency.exponentialRampToValueAtTime(isHeavy ? 28 : 36, now + duration * 0.85);

      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(0.0001, now);
      subGain.gain.linearRampToValueAtTime(peakGain, now + 0.02);
      subGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = sfxNoiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(isHeavy ? 420 : 320, now);
      filter.frequency.exponentialRampToValueAtTime(isHeavy ? 80 : 95, now + duration);
      filter.Q.value = 0.9;

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.0001, now);
      noiseGain.gain.linearRampToValueAtTime(peakGain * 0.72, now + 0.025);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      sub.connect(subGain);
      subGain.connect(sfxBus);
      noiseSrc.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(sfxBus);

      sub.start(now);
      noiseSrc.start(now);
      sub.stop(now + duration + 0.05);
      noiseSrc.stop(now + duration + 0.05);
    },

    dispose: () => {
      if (disposed) {
        return;
      }
      disposed = true;
      window.clearTimeout(suspendTimer);
      removeUnlockListeners();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      ambientGraph?.stopAll();
      ambientGraph = null;
      try {
        masterGain?.disconnect();
        ambientBus?.disconnect();
        sfxBus?.disconnect();
        compressor?.disconnect();
      } catch {
        void 0;
      }
      if (ctx) {
        void ctx.close().catch(() => undefined);
      }
      ctx = null;
      masterGain = null;
      ambientBus = null;
      sfxBus = null;
      compressor = null;
      sfxNoiseBuffer = null;
    }
  };
}

import {
  createAmbientMusicDirector,
  type AmbientMusicDirector
} from './ambientMusicDirector';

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
  setAppSuspended: (suspended: boolean) => void;
  dispose: () => void;
}

const AUDIO_STORAGE_KEY = 'sistema_tierra_audio';
const MASTER_VOLUME = 0.9;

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

function createSfxNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
  const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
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
  let musicDirector: AmbientMusicDirector | null = null;
  let unlockBound = false;
  let suspendTimer = 0;
  let warmTimer = 0;
  let appSuspended = false;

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
    window.clearTimeout(warmTimer);
    warmTimer = 0;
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
    nextAmbient.gain.value = 1.0;

    const nextSfx = nextCtx.createGain();
    nextSfx.gain.value = 1.0;

    nextAmbient.connect(nextMaster);
    nextSfx.connect(nextMaster);
    nextMaster.connect(nextCompressor);
    nextCompressor.connect(nextCtx.destination);

    sfxNoiseBuffer = createSfxNoiseBuffer(nextCtx, 1.2);
    musicDirector = createAmbientMusicDirector(nextCtx, nextAmbient);

    ctx = nextCtx;
    compressor = nextCompressor;
    masterGain = nextMaster;
    ambientBus = nextAmbient;
    sfxBus = nextSfx;
    return nextCtx;
  };

  const fadeIn = (audioCtx: AudioContext): void => {
    if (!masterGain || !ambientBus || document.hidden || appSuspended || !enabled) {
      return;
    }
    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(MASTER_VOLUME, now, 0.2);
    ambientBus.gain.cancelScheduledValues(now);
    ambientBus.gain.setTargetAtTime(1.0, now, 0.35);
    musicDirector?.start();
  };

  const fadeOutAndSuspend = (audioCtx: AudioContext): void => {
    if (!masterGain || !ambientBus) {
      return;
    }
    musicDirector?.pause();
    window.clearTimeout(suspendTimer);
    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(0.0001, now, 0.08);
    ambientBus.gain.cancelScheduledValues(now);
    ambientBus.gain.setTargetAtTime(0.0001, now, 0.12);
    suspendTimer = window.setTimeout(() => {
      if (ctx && (!enabled || document.hidden || appSuspended) && ctx.state === 'running') {
        void ctx.suspend().catch(() => undefined);
      }
    }, 340);
  };

  const unlock = (): void => {
    if (!enabled || disposed || document.hidden || appSuspended) {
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
        if (disposed || !enabled || document.hidden || appSuspended) {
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
    } else if (enabled && !appSuspended) {
      window.clearTimeout(suspendTimer);
      void ctx
        .resume()
        .then(() => {
          if (!disposed && enabled && !document.hidden && !appSuspended && ctx) {
            fadeIn(ctx);
          }
        })
        .catch(() => undefined);
    }
  };

  const setAppSuspended = (suspended: boolean): void => {
    appSuspended = suspended;
    if (!ctx || disposed) {
      return;
    }
    if (suspended) {
      fadeOutAndSuspend(ctx);
    } else if (enabled && !document.hidden) {
      window.clearTimeout(suspendTimer);
      void ctx
        .resume()
        .then(() => {
          if (!disposed && enabled && !document.hidden && !appSuspended && ctx) {
            fadeIn(ctx);
          }
        })
        .catch(() => undefined);
    }
  };

  if (enabled) {
    bindUnlockListeners();
    warmTimer = window.setTimeout(() => {
      warmTimer = 0;
      if (!disposed && enabled && !document.hidden && !appSuspended) {
        ensureContext();
      }
    }, 500);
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
      filter.frequency.setValueAtTime(420, now);
      filter.frequency.exponentialRampToValueAtTime(1050, now + 0.34);
      filter.frequency.exponentialRampToValueAtTime(360, now + 1.1);

      const bus = ctx.createGain();
      bus.gain.setValueAtTime(0.0001, now);
      bus.gain.linearRampToValueAtTime(0.068, now + 0.14);
      bus.gain.exponentialRampToValueAtTime(0.0001, now + 1.12);

      filter.connect(bus);
      bus.connect(sfxBus);

      const tones: ReadonlyArray<{ freq: number; gain: number; type: OscillatorType }> = [
        { freq: 146.83, gain: 0.42, type: 'sine' },
        { freq: 220.0, gain: 0.32, type: 'sine' },
        { freq: 329.63, gain: 0.24, type: 'sine' },
        { freq: 369.99, gain: 0.18, type: 'sine' }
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
        osc.stop(now + 1.16);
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
      if (isHeavy) {
        musicDirector?.fadeOutForEvent();
      }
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

    setAppSuspended,

    dispose: () => {
      if (disposed) {
        return;
      }
      disposed = true;
      window.clearTimeout(warmTimer);
      warmTimer = 0;
      window.clearTimeout(suspendTimer);
      removeUnlockListeners();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      musicDirector?.dispose();
      musicDirector = null;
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

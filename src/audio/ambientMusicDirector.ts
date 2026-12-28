import { AMBIENT_TRACKS } from './ambientTracks';

export interface AmbientMusicDirector {
  start: () => void;
  pause: () => void;
  fadeOutForEvent: () => void;
  dispose: () => void;
}

const LAST_TRACK_STORAGE_KEY = 'sistema_tierra_last_track';

function readLastTrackId(): string | null {
  try {
    return window.localStorage.getItem(LAST_TRACK_STORAGE_KEY);
  } catch {
    return null;
  }
}

function persistLastTrackId(trackId: string): void {
  try {
    window.localStorage.setItem(LAST_TRACK_STORAGE_KEY, trackId);
  } catch {
    void 0;
  }
}

function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function pickSilenceMs(): number {
  const roll = Math.random();
  if (roll < 0.4) {
    // Short breath (20–32 s)
    return 20000 + Math.random() * 12000;
  }
  if (roll < 0.8) {
    // Medium silence (34–50 s)
    return 34000 + Math.random() * 16000;
  }
  // Long contemplative silence (52–68 s)
  return 52000 + Math.random() * 16000;
}

function createSpaceReverbBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * seconds));
  const preDelaySamples = Math.floor(sampleRate * 0.018);
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let lp = 0;
    for (let i = preDelaySamples; i < length; i++) {
      const t = (i - preDelaySamples) / Math.max(1, length - preDelaySamples);
      const decay = Math.pow(1 - t, 2.7);
      const white = Math.random() * 2 - 1;
      lp = 0.78 * lp + 0.22 * white;
      data[i] = lp * decay * 0.65;
    }
  }

  return buffer;
}

export function createAmbientMusicDirector(
  ctx: AudioContext,
  outputNode: AudioNode
): AmbientMusicDirector {
  const musicBus = ctx.createGain();
  musicBus.gain.value = 1.0;

  const dryBus = ctx.createGain();
  dryBus.gain.value = 0.74;

  const reverbSend = ctx.createGain();
  reverbSend.gain.value = 0.54;

  const convolver = ctx.createConvolver();

  const reverbFilter = ctx.createBiquadFilter();
  reverbFilter.type = 'lowpass';
  reverbFilter.frequency.value = 2400;
  reverbFilter.Q.value = 0.5;

  dryBus.connect(musicBus);
  musicBus.connect(outputNode);

  let running = false;
  let disposed = false;
  let stepTimer = 0;
  let restoreTimer = 0;
  let reverbInitTimer = 0;
  let shuffleBag: number[] = [];
  let lastTrackId: string | null = readLastTrackId();
  let currentTrackIdx = -1;
  let currentEventIdx = 0;
  let hasPlayedFirstTrack = false;

  // Defer reverb impulse generation and FFT setup so startup/clicks never stall.
  reverbInitTimer = window.setTimeout(() => {
    reverbInitTimer = 0;
    if (disposed) {
      return;
    }
    convolver.buffer = createSpaceReverbBuffer(ctx, 2.2);
    reverbSend.connect(convolver);
    convolver.connect(reverbFilter);
    reverbFilter.connect(musicBus);
  }, 120);

  const clearTimers = (): void => {
    window.clearTimeout(stepTimer);
    stepTimer = 0;
    window.clearTimeout(restoreTimer);
    restoreTimer = 0;
  };

  const refillShuffleBag = (avoidId: string | null): void => {
    const indices = AMBIENT_TRACKS.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = indices[i];
      indices[i] = indices[j];
      indices[j] = tmp;
    }
    if (
      avoidId !== null &&
      indices.length > 1 &&
      AMBIENT_TRACKS[indices[0]].id === avoidId
    ) {
      const swapIdx = 1 + Math.floor(Math.random() * (indices.length - 1));
      const tmp = indices[0];
      indices[0] = indices[swapIdx];
      indices[swapIdx] = tmp;
    }
    shuffleBag = indices;
  };

  const pickNextTrackIdx = (): number => {
    if (shuffleBag.length === 0) {
      refillShuffleBag(lastTrackId);
    }
    const nextIdx = shuffleBag.shift() ?? 0;
    lastTrackId = AMBIENT_TRACKS[nextIdx].id;
    persistLastTrackId(lastTrackId);
    return nextIdx;
  };

  const connectWithPan = (source: AudioNode, panValue: number, wetScale = 1.0): void => {
    let dest: AudioNode = source;
    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.value = clamp(panValue, -0.65, 0.65);
      source.connect(panner);
      dest = panner;
    }
    dest.connect(dryBus);
    if (wetScale === 1.0) {
      dest.connect(reverbSend);
    } else {
      const wetGain = ctx.createGain();
      wetGain.gain.value = wetScale;
      dest.connect(wetGain);
      wetGain.connect(reverbSend);
    }
  };

  const playFeltPiano = (midi: number, durationSec: number, velocity: number): void => {
    const freq = midiToHz(midi);
    const now = ctx.currentTime;
    const peak = 0.1 * velocity;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 0.6;
    filter.frequency.setValueAtTime(Math.min(2200, freq * 3.2), now);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(420, freq * 1.4),
      now + durationSec * 0.9
    );

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.024);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    const fund = ctx.createOscillator();
    fund.type = 'sine';
    fund.frequency.setValueAtTime(freq, now);

    const h2 = ctx.createOscillator();
    h2.type = 'sine';
    h2.frequency.setValueAtTime(freq * 2, now);
    const h2Gain = ctx.createGain();
    h2Gain.gain.setValueAtTime(peak * 0.24, now);
    h2Gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.55);

    const h3 = ctx.createOscillator();
    h3.type = 'triangle';
    h3.frequency.setValueAtTime(freq * 3, now);
    const h3Gain = ctx.createGain();
    h3Gain.gain.setValueAtTime(peak * 0.06, now);
    h3Gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.25);

    fund.connect(env);
    h2.connect(h2Gain);
    h2Gain.connect(filter);
    h3.connect(h3Gain);
    h3Gain.connect(filter);
    env.connect(filter);

    const pan = clamp((midi - 60) / 40, -0.24, 0.24);
    connectWithPan(filter, pan, 1.0);

    fund.start(now);
    h2.start(now);
    h3.start(now);
    const stopAt = now + durationSec + 0.1;
    fund.stop(stopAt);
    h2.stop(stopAt);
    h3.stop(stopAt);
  };

  const playHarp = (midi: number, durationSec: number, velocity: number): void => {
    const freq = midiToHz(midi);
    const now = ctx.currentTime;
    const peak = 0.088 * velocity;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 0.5;
    filter.frequency.setValueAtTime(Math.min(2600, freq * 4.2), now);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(520, freq * 1.5),
      now + durationSec * 0.75
    );

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    const fund = ctx.createOscillator();
    fund.type = 'triangle';
    fund.frequency.setValueAtTime(freq, now);
    const fundGain = ctx.createGain();
    fundGain.gain.value = 0.85;

    const h2 = ctx.createOscillator();
    h2.type = 'sine';
    h2.frequency.setValueAtTime(freq * 2, now);
    const h2Gain = ctx.createGain();
    h2Gain.gain.setValueAtTime(peak * 0.22, now);
    h2Gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.45);

    fund.connect(fundGain);
    fundGain.connect(env);
    env.connect(filter);
    h2.connect(h2Gain);
    h2Gain.connect(filter);

    const pan = clamp((midi - 60) / 36, -0.34, 0.34);
    connectWithPan(filter, pan, 1.1);

    fund.start(now);
    h2.start(now);
    const stopAt = now + durationSec + 0.1;
    fund.stop(stopAt);
    h2.stop(stopAt);
  };

  const playCelesta = (midi: number, durationSec: number, velocity: number): void => {
    const freq = midiToHz(midi);
    const now = ctx.currentTime;
    const peak = 0.075 * velocity;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    const fund = ctx.createOscillator();
    fund.type = 'sine';
    fund.frequency.setValueAtTime(freq, now);

    const p2 = ctx.createOscillator();
    p2.type = 'sine';
    p2.frequency.setValueAtTime(freq * 2, now);
    const p2Gain = ctx.createGain();
    p2Gain.gain.setValueAtTime(peak * 0.22, now);
    p2Gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.55);

    const p3 = ctx.createOscillator();
    p3.type = 'sine';
    p3.frequency.setValueAtTime(freq * 3, now);
    const p3Gain = ctx.createGain();
    p3Gain.gain.setValueAtTime(peak * 0.04, now);
    p3Gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.min(0.35, durationSec * 0.25));

    const out = ctx.createGain();
    out.gain.value = 1.0;

    fund.connect(env);
    env.connect(out);
    p2.connect(p2Gain);
    p2Gain.connect(out);
    p3.connect(p3Gain);
    p3Gain.connect(out);

    const pan = Math.random() * 0.76 - 0.38;
    connectWithPan(out, pan, 1.25);

    fund.start(now);
    p2.start(now);
    p3.start(now);
    const stopAt = now + durationSec + 0.1;
    fund.stop(stopAt);
    p2.stop(stopAt);
    p3.stop(stopAt);
  };

  const playWarmPadChord = (
    midis: readonly number[],
    durationSec: number,
    velocity: number
  ): void => {
    const now = ctx.currentTime;
    const attackSec = Math.min(2.1, durationSec * 0.3);
    const releaseSec = Math.min(2.6, durationSec * 0.38);
    const sustainEnd = Math.max(now + attackSec + 0.1, now + durationSec - releaseSec);
    const perNotePeak = (0.042 * velocity) / Math.max(1, Math.sqrt(midis.length));

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 0.5;
    filter.frequency.setValueAtTime(480, now);
    filter.frequency.exponentialRampToValueAtTime(760, now + durationSec * 0.45);
    filter.frequency.exponentialRampToValueAtTime(420, now + durationSec);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(perNotePeak, now + attackSec);
    env.gain.setValueAtTime(perNotePeak * 0.9, sustainEnd);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    env.connect(filter);

    const dryPad = ctx.createGain();
    dryPad.gain.value = 0.42;
    filter.connect(dryPad);
    dryPad.connect(dryBus);
    filter.connect(reverbSend);

    const stopAt = now + durationSec + 0.12;
    for (const midi of midis) {
      const freq = midiToHz(midi);
      for (const detuneCents of [-3.5, 3.5]) {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.value = detuneCents;
        osc.connect(env);
        osc.start(now);
        osc.stop(stopAt);
      }
    }
  };

  const scheduleAfterSilence = (waitMs: number): void => {
    if (!running || disposed) {
      return;
    }
    stepTimer = window.setTimeout(() => {
      if (!running || disposed) {
        return;
      }
      beginNextTrack();
    }, waitMs);
  };

  const scheduleCurrentEvent = (): void => {
    if (!running || disposed) {
      return;
    }
    const track = AMBIENT_TRACKS[currentTrackIdx];
    if (!track || currentEventIdx >= track.events.length) {
      // Allow 5s for the reverb tail to dissolve, then a non-uniform real silence (20–68s).
      scheduleAfterSilence(5000 + pickSilenceMs());
      return;
    }

    const evt = track.events[currentEventIdx];
    const jitterMs = currentEventIdx === 0 ? 0 : Math.random() * 48 - 24;
    const delayMs = Math.max(80, evt.delayMs + jitterMs);

    stepTimer = window.setTimeout(() => {
      if (!running || disposed || ctx.state !== 'running') {
        return;
      }
      const velocityScale = 0.92 + Math.random() * 0.16;
      const vel = evt.velocity * velocityScale;

      if (evt.instrument === 'piano') {
        evt.midis.forEach((midi, i) => {
          const rollMs = i * (22 + Math.random() * 18);
          if (rollMs === 0) {
            playFeltPiano(midi, evt.durationSec, vel);
          } else {
            window.setTimeout(() => {
              if (running && !disposed && ctx.state === 'running') {
                playFeltPiano(midi, evt.durationSec, vel * 0.94);
              }
            }, rollMs);
          }
        });
      } else if (evt.instrument === 'harp') {
        evt.midis.forEach((midi, i) => {
          const rollMs = i * (18 + Math.random() * 14);
          if (rollMs === 0) {
            playHarp(midi, evt.durationSec, vel);
          } else {
            window.setTimeout(() => {
              if (running && !disposed && ctx.state === 'running') {
                playHarp(midi, evt.durationSec, vel * 0.94);
              }
            }, rollMs);
          }
        });
      } else if (evt.instrument === 'celesta') {
        for (const midi of evt.midis) {
          playCelesta(midi, evt.durationSec, vel);
        }
      } else {
        playWarmPadChord(evt.midis, evt.durationSec, vel);
      }

      currentEventIdx++;
      scheduleCurrentEvent();
    }, delayMs);
  };

  const beginNextTrack = (): void => {
    if (!running || disposed) {
      return;
    }
    currentTrackIdx = pickNextTrackIdx();
    currentEventIdx = 0;
    hasPlayedFirstTrack = true;
    scheduleCurrentEvent();
  };

  return {
    start: () => {
      if (disposed || running) {
        return;
      }
      running = true;
      musicBus.gain.cancelScheduledValues(ctx.currentTime);
      musicBus.gain.setTargetAtTime(1.0, ctx.currentTime, 0.25);

      if (!hasPlayedFirstTrack) {
        // Gentle variable opening breath (3.0–6.5 s) before the first song begins.
        scheduleAfterSilence(3000 + Math.random() * 3500);
      } else {
        scheduleAfterSilence(14000 + Math.random() * 14000);
      }
    },

    pause: () => {
      running = false;
      clearTimers();
    },

    fadeOutForEvent: () => {
      if (disposed || !running) {
        return;
      }
      clearTimers();
      const now = ctx.currentTime;
      musicBus.gain.cancelScheduledValues(now);
      musicBus.gain.setTargetAtTime(0.0001, now, 0.38);

      restoreTimer = window.setTimeout(() => {
        if (disposed) {
          return;
        }
        musicBus.gain.cancelScheduledValues(ctx.currentTime);
        musicBus.gain.setTargetAtTime(1.0, ctx.currentTime, 0.35);
        if (running) {
          scheduleAfterSilence(18000 + Math.random() * 18000);
        }
      }, 1500);
    },

    dispose: () => {
      if (disposed) {
        return;
      }
      disposed = true;
      running = false;
      window.clearTimeout(reverbInitTimer);
      reverbInitTimer = 0;
      clearTimers();
      try {
        dryBus.disconnect();
        reverbSend.disconnect();
        convolver.disconnect();
        reverbFilter.disconnect();
        musicBus.disconnect();
      } catch {
        void 0;
      }
    }
  };
}

import { GuitarType, NoteTech } from '../types';
import { midiToFrequency, STANDARD_OPEN_MIDI, tabToSoundingMidi } from '../utils/musicTheory';

/**
 * Web Audio guitar & metronome engine.
 * Synthesizes distinct Stratocaster (bell-like single-coil + slight body bite)
 * and Classical Nylon (warm fundamental + wooden body decay) plucked strings,
 * muted funk scratches, pitch bends, chord strums, and studio metronome clicks.
 */
class GuitarAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;

  public getContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.72;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public getNow(): number {
    return this.getContext().currentTime;
  }

  /**
   * Pluck a single guitar note at a given scheduled Web Audio time.
   */
  public pluckNote(
    str: 1 | 2 | 3 | 4 | 5 | 6,
    fret: number | 'x',
    guitar: GuitarType,
    when?: number,
    durationSec = 1.4,
    tech?: NoteTech,
    velocity = 0.75
  ): void {
    const ctx = this.getContext();
    const t0 = when ?? ctx.currentTime + 0.01;
    const out = this.masterGain!;

    // Percussive muted funk scratch ('x')
    if (fret === 'x') {
      const bufSize = Math.floor(ctx.sampleRate * 0.06);
      const buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.25));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(guitar === 'strat' ? 1650 : 950, t0);
      bp.Q.setValueAtTime(2.2, t0);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.32 * velocity, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.065);

      noise.connect(bp);
      bp.connect(g);
      g.connect(out);
      noise.start(t0);
      noise.stop(t0 + 0.07);
      return;
    }

    const midi = tabToSoundingMidi(str, fret);
    const freq = midiToFrequency(midi);
    const isStrat = guitar === 'strat';

    // Plucked-string transient pick/finger burst
    const pickLen = Math.floor(ctx.sampleRate * (isStrat ? 0.018 : 0.025));
    const pickBuf = ctx.createBuffer(1, pickLen, ctx.sampleRate);
    const pickData = pickBuf.getChannelData(0);
    for (let i = 0; i < pickLen; i++) {
      pickData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (pickLen * 0.3));
    }
    const pickSrc = ctx.createBufferSource();
    pickSrc.buffer = pickBuf;
    const pickFilter = ctx.createBiquadFilter();
    pickFilter.type = 'bandpass';
    pickFilter.frequency.setValueAtTime(isStrat ? 2800 : 1200, t0);
    pickFilter.Q.setValueAtTime(1.4, t0);
    const pickGain = ctx.createGain();
    pickGain.gain.setValueAtTime((isStrat ? 0.16 : 0.09) * velocity, t0);
    pickGain.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.025);
    pickSrc.connect(pickFilter);
    pickFilter.connect(pickGain);
    pickGain.connect(out);
    pickSrc.start(t0);

    // Main resonant string body using dual oscillators + dynamic pluck lowpass filter
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc3 = ctx.createOscillator();

    osc1.type = isStrat ? 'sawtooth' : 'triangle';
    osc2.type = 'triangle';
    osc3.type = 'sine';

    osc1.frequency.setValueAtTime(freq, t0);
    osc2.frequency.setValueAtTime(freq * 2, t0);
    osc3.frequency.setValueAtTime(freq, t0);

    // Expressive guitar techniques
    if (tech === 'b') {
      const targetFreq = midiToFrequency(midi + (fret >= 12 ? 2 : 0.5));
      osc1.frequency.setValueAtTime(freq, t0 + 0.03);
      osc1.frequency.exponentialRampToValueAtTime(targetFreq, t0 + 0.22);
      osc2.frequency.setValueAtTime(freq * 2, t0 + 0.03);
      osc2.frequency.exponentialRampToValueAtTime(targetFreq * 2, t0 + 0.22);
      osc3.frequency.setValueAtTime(freq, t0 + 0.03);
      osc3.frequency.exponentialRampToValueAtTime(targetFreq, t0 + 0.22);
    } else if (tech === '/') {
      const fromFreq = midiToFrequency(Math.max(36, midi - 2));
      osc1.frequency.setValueAtTime(fromFreq, t0);
      osc1.frequency.exponentialRampToValueAtTime(freq, t0 + 0.1);
      osc2.frequency.setValueAtTime(fromFreq * 2, t0);
      osc2.frequency.exponentialRampToValueAtTime(freq * 2, t0 + 0.1);
      osc3.frequency.setValueAtTime(fromFreq, t0);
      osc3.frequency.exponentialRampToValueAtTime(freq, t0 + 0.1);
    } else if (tech === '\\') {
      const fromFreq = midiToFrequency(midi + 2);
      osc1.frequency.setValueAtTime(fromFreq, t0);
      osc1.frequency.exponentialRampToValueAtTime(freq, t0 + 0.1);
      osc2.frequency.setValueAtTime(fromFreq * 2, t0);
      osc2.frequency.exponentialRampToValueAtTime(freq * 2, t0 + 0.1);
      osc3.frequency.setValueAtTime(fromFreq, t0);
      osc3.frequency.exponentialRampToValueAtTime(freq, t0 + 0.1);
    } else if (tech === '~') {
      // Subtle expressive vibrato LFO
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(5.4, t0);
      lfoGain.gain.setValueAtTime(freq * 0.009, t0);
      lfo.connect(lfoGain);
      lfoGain.connect(osc1.frequency);
      lfoGain.connect(osc3.frequency);
      lfo.start(t0 + 0.12);
      lfo.stop(t0 + durationSec + 0.2);
    }

    const g1 = ctx.createGain();
    const g2 = ctx.createGain();
    const g3 = ctx.createGain();
    g1.gain.value = isStrat ? 0.48 : 0.42;
    g2.gain.value = isStrat ? 0.28 : 0.14;
    g3.gain.value = isStrat ? 0.32 : 0.56;

    // Pluck brightness filter envelope (strings start bright, decay warm)
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    const startCut = isStrat ? Math.min(5400, freq * 11) : Math.min(2600, freq * 5.8);
    const endCut = isStrat ? Math.max(650, freq * 2.2) : Math.max(360, freq * 1.45);
    lp.frequency.setValueAtTime(startCut, t0);
    lp.frequency.exponentialRampToValueAtTime(endCut, t0 + Math.min(0.65, durationSec * 0.6));
    lp.Q.setValueAtTime(isStrat ? 1.8 : 0.9, t0);

    // Body warmth EQ
    const body = ctx.createBiquadFilter();
    body.type = 'peaking';
    body.frequency.setValueAtTime(isStrat ? 850 : 260, t0);
    body.gain.setValueAtTime(isStrat ? 3.5 : 4.2, t0);
    body.Q.setValueAtTime(1.2, t0);

    const env = ctx.createGain();
    const peak = (isStrat ? 0.24 : 0.27) * velocity;
    const attack = tech === 'h' || tech === 'p' ? 0.012 : isStrat ? 0.005 : 0.009;
    const decay = Math.max(0.45, Math.min(2.6, durationSec + (isStrat ? 0.6 : 0.45)));

    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(peak, t0 + attack);
    env.gain.exponentialRampToValueAtTime(peak * 0.35, t0 + Math.min(0.35, decay * 0.3));
    env.gain.exponentialRampToValueAtTime(0.0006, t0 + decay);

    osc1.connect(g1);
    osc2.connect(g2);
    osc3.connect(g3);
    g1.connect(lp);
    g2.connect(lp);
    g3.connect(lp);
    lp.connect(body);
    body.connect(env);
    env.connect(out);

    osc1.start(t0);
    osc2.start(t0);
    osc3.start(t0);
    const stopAt = t0 + decay + 0.05;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);
  }

  /**
   * Strum a 6-string chord array (index 0 = low E .. index 5 = high e).
   */
  public strumChord(frets: (number | 'x')[], guitar: GuitarType): void {
    const ctx = this.getContext();
    const now = ctx.currentTime + 0.015;
    let offset = 0;
    for (let i = 0; i < 6; i++) {
      const f = frets[i];
      if (f === 'x') continue;
      const str = (6 - i) as 1 | 2 | 3 | 4 | 5 | 6;
      this.pluckNote(str, f, guitar, now + offset, 1.8, undefined, 0.58);
      offset += guitar === 'strat' ? 0.024 : 0.032;
    }
  }

  /**
   * Play a sustained reference pitch for tuning by ear.
   */
  public playReferencePitch(freq: number, guitar: GuitarType = 'strat'): void {
    const ctx = this.getContext();
    const t0 = ctx.currentTime + 0.01;
    const out = this.masterGain!;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(freq, t0);
    osc2.frequency.setValueAtTime(freq * 2, t0);

    const g1 = ctx.createGain();
    const g2 = ctx.createGain();
    g1.gain.value = 0.6;
    g2.gain.value = guitar === 'strat' ? 0.22 : 0.1;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(guitar === 'strat' ? 2400 : 1400, t0);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(0.28, t0 + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0008, t0 + 2.4);

    osc1.connect(g1);
    osc2.connect(g2);
    g1.connect(lp);
    g2.connect(lp);
    lp.connect(env);
    env.connect(out);

    osc1.start(t0);
    osc2.start(t0);
    osc1.stop(t0 + 2.5);
    osc2.stop(t0 + 2.5);
  }

  /**
   * Precision studio metronome click (downbeat accent / regular beat / subdivision).
   */
  public playClick(type: 'accent' | 'beat' | 'sub', when?: number): void {
    const ctx = this.getContext();
    const t0 = when ?? ctx.currentTime + 0.005;
    const out = this.masterGain!;

    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    const freq = type === 'accent' ? 1480 : type === 'beat' ? 1040 : 740;
    const amp = type === 'accent' ? 0.34 : type === 'beat' ? 0.22 : 0.11;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t0);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.55, t0 + 0.035);

    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(amp, t0 + 0.002);
    env.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.045);

    osc.connect(env);
    env.connect(out);

    osc.start(t0);
    osc.stop(t0 + 0.055);
  }

  /**
   * Quick open-string frequency helper for tuner display.
   */
  public getOpenStringFrequency(str: 1 | 2 | 3 | 4 | 5 | 6, semitoneShift = 0): number {
    return midiToFrequency(STANDARD_OPEN_MIDI[str] + semitoneShift);
  }
}

export const guitarAudio = new GuitarAudioEngine();

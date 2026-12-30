import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  Play,
  Pause,
  TrendingUp,
  Hand,
  CheckCircle2,
  Radio,
} from 'lucide-react';
import { GuitarType } from '../types';
import { guitarAudio } from '../audio/guitarAudio';
import { detectPitchHz } from '../audio/pitchDetector';
import { frequencyToNoteInfo, midiToFrequency, STANDARD_OPEN_MIDI } from '../utils/musicTheory';

type TuningPreset = 'standard' | 'eb' | 'dropd';
type SubdivisionMode = 'quarter' | 'eighth' | 'shuffle' | 'sixteenth';

const TUNING_CONFIGS: Record<
  TuningPreset,
  {
    name: string;
    subtitle: string;
    strings: Array<{ str: 6 | 5 | 4 | 3 | 2 | 1; label: string; midi: number }>;
  }
> = {
  standard: {
    name: 'Standard (E A D G B E)',
    subtitle: 'Pink Floyd, Clapton, RHCP, Dire Straits, Bill Withers',
    strings: [
      { str: 6, label: 'E2', midi: STANDARD_OPEN_MIDI[6] },
      { str: 5, label: 'A2', midi: STANDARD_OPEN_MIDI[5] },
      { str: 4, label: 'D3', midi: STANDARD_OPEN_MIDI[4] },
      { str: 3, label: 'G3', midi: STANDARD_OPEN_MIDI[3] },
      { str: 2, label: 'B3', midi: STANDARD_OPEN_MIDI[2] },
      { str: 1, label: 'E4', midi: STANDARD_OPEN_MIDI[1] },
    ],
  },
  eb: {
    name: 'Eb Half-Step Down',
    subtitle: 'Jimi Hendrix (Little Wing album pitch), SRV, Guns N\' Roses',
    strings: [
      { str: 6, label: 'Eb2', midi: STANDARD_OPEN_MIDI[6] - 1 },
      { str: 5, label: 'Ab2', midi: STANDARD_OPEN_MIDI[5] - 1 },
      { str: 4, label: 'Db3', midi: STANDARD_OPEN_MIDI[4] - 1 },
      { str: 3, label: 'Gb3', midi: STANDARD_OPEN_MIDI[3] - 1 },
      { str: 2, label: 'Bb3', midi: STANDARD_OPEN_MIDI[2] - 1 },
      { str: 1, label: 'Eb4', midi: STANDARD_OPEN_MIDI[1] - 1 },
    ],
  },
  dropd: {
    name: 'Drop D (D A D G B E)',
    subtitle: 'Heavy blues-rock riffs & booming acoustic bass',
    strings: [
      { str: 6, label: 'D2', midi: STANDARD_OPEN_MIDI[6] - 2 },
      { str: 5, label: 'A2', midi: STANDARD_OPEN_MIDI[5] },
      { str: 4, label: 'D3', midi: STANDARD_OPEN_MIDI[4] },
      { str: 3, label: 'G3', midi: STANDARD_OPEN_MIDI[3] },
      { str: 2, label: 'B3', midi: STANDARD_OPEN_MIDI[2] },
      { str: 1, label: 'E4', midi: STANDARD_OPEN_MIDI[1] },
    ],
  },
};

interface TunerAndMetronomeProps {
  guitar: GuitarType;
  initialBpm?: number;
}

export const TunerAndMetronome: React.FC<TunerAndMetronomeProps> = ({
  guitar,
  initialBpm = 80,
}) => {
  /* ==================== MIC TUNER STATE ==================== */
  const [tuning, setTuning] = useState<TuningPreset>('standard');
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState('');
  const [detected, setDetected] = useState<{
    note: string;
    octave: number;
    cents: number;
    freq: number;
    nearestStringLabel: string;
  } | null>(null);
  const [ringingStr, setRingingStr] = useState<number | null>(null);

  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  const stopMic = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    analyserRef.current = null;
    setMicActive(false);
  }, []);

  useEffect(() => () => stopMic(), [stopMic]);

  const startMic = async () => {
    setMicError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });
      const ctx = guitarAudio.getContext();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 4096;
      src.connect(analyser);

      streamRef.current = stream;
      analyserRef.current = analyser;
      setMicActive(true);

      const buf = new Float32Array(analyser.fftSize);
      const tick = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getFloatTimeDomainData(buf);
        const pitch = detectPitchHz(buf, ctx.sampleRate);
        if (pitch && pitch.clarity > 0.65) {
          const info = frequencyToNoteInfo(pitch.frequency);
          // Match closest string in current tuning preset
          const presetStrings = TUNING_CONFIGS[tuning].strings;
          let closest = presetStrings[0];
          let minDiff = Infinity;
          for (const s of presetStrings) {
            const diff = Math.abs(info.midi - s.midi);
            if (diff < minDiff) {
              minDiff = diff;
              closest = s;
            }
          }
          setDetected({
            note: info.note,
            octave: info.octave,
            cents: info.cents,
            freq: pitch.frequency,
            nearestStringLabel: closest.label,
          });
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      setMicError('Microphone access was blocked or unavailable — use the clickable Reference Strings below to tune by ear!');
      stopMic();
    }
  };

  const handlePlayString = (str: number, midi: number) => {
    guitarAudio.playReferencePitch(midiToFrequency(midi), guitar);
    setRingingStr(str);
    window.setTimeout(() => setRingingStr((prev) => (prev === str ? null : prev)), 1400);
  };

  /* ==================== PRO METRONOME + SPEED TRAINER ==================== */
  const [bpm, setBpm] = useState(initialBpm);
  const [beatsPerBar, setBeatsPerBar] = useState(4);
  const [subdivision, setSubdivision] = useState<SubdivisionMode>('quarter');
  const [metroRunning, setMetroRunning] = useState(false);
  const [currentBeat, setCurrentBeat] = useState(0);
  const [barsElapsed, setBarsElapsed] = useState(0);
  const [speedTrainer, setSpeedTrainer] = useState(false);
  const [rampStepBpm, setRampStepBpm] = useState(3);
  const [rampEveryBars, setRampEveryBars] = useState(4);
  const [rampCapBpm, setRampCapBpm] = useState(Math.min(180, initialBpm + 30));

  const tapTimesRef = useRef<number[]>([]);
  const metroTimerRef = useRef<number | null>(null);
  const metroStateRef = useRef({
    bpm,
    beatsPerBar,
    subdivision,
    speedTrainer,
    rampStepBpm,
    rampEveryBars,
    rampCapBpm,
  });
  metroStateRef.current = {
    bpm,
    beatsPerBar,
    subdivision,
    speedTrainer,
    rampStepBpm,
    rampEveryBars,
    rampCapBpm,
  };

  const stopMetronome = useCallback(() => {
    setMetroRunning(false);
    setCurrentBeat(0);
    if (metroTimerRef.current !== null) {
      window.clearTimeout(metroTimerRef.current);
      metroTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => stopMetronome(), [stopMetronome]);

  const startMetronome = () => {
    guitarAudio.getContext();
    setMetroRunning(true);
    setBarsElapsed(0);

    let beatIdx = 0;
    let subIdx = 0;
    let barCount = 0;

    const scheduleNext = () => {
      const st = metroStateRef.current;
      const subsPerBeat =
        st.subdivision === 'quarter' ? 1 : st.subdivision === 'sixteenth' ? 4 : 2;
      const secPerBeat = 60 / Math.max(35, st.bpm);

      if (subIdx === 0) {
        setCurrentBeat(beatIdx + 1);
        guitarAudio.playClick(beatIdx === 0 ? 'accent' : 'beat');
      } else {
        guitarAudio.playClick('sub');
      }

      // Compute wait until next click
      let waitSec = secPerBeat / subsPerBeat;
      if (st.subdivision === 'shuffle') {
        waitSec = subIdx === 0 ? secPerBeat * 0.65 : secPerBeat * 0.35;
      }

      subIdx += 1;
      if (subIdx >= subsPerBeat) {
        subIdx = 0;
        beatIdx += 1;
        if (beatIdx >= st.beatsPerBar) {
          beatIdx = 0;
          barCount += 1;
          setBarsElapsed(barCount);
          if (st.speedTrainer && barCount % st.rampEveryBars === 0 && st.bpm < st.rampCapBpm) {
            const bumped = Math.min(st.rampCapBpm, st.bpm + st.rampStepBpm);
            setBpm(bumped);
          }
        }
      }

      metroTimerRef.current = window.setTimeout(scheduleNext, Math.max(45, waitSec * 1000));
    };

    scheduleNext();
  };

  const handleTapTempo = () => {
    const now = performance.now();
    const taps = tapTimesRef.current.filter((t) => now - t < 2500);
    taps.push(now);
    tapTimesRef.current = taps.slice(-5);
    if (taps.length >= 2) {
      let sum = 0;
      for (let i = 1; i < taps.length; i++) sum += taps[i] - taps[i - 1];
      const avgMs = sum / (taps.length - 1);
      const nextBpm = Math.max(40, Math.min(200, Math.round(60000 / avgMs)));
      setBpm(nextBpm);
    }
  };

  const inTune = detected !== null && Math.abs(detected.cents) <= 5;
  const clampedCents = detected ? Math.max(-50, Math.min(50, detected.cents)) : 0;
  const needlePct = ((clampedCents + 50) / 100) * 100;

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* LEFT CARD: GUITAR TUNER */}
      <section className="flex flex-col justify-between rounded-2xl border border-[#2D2822] bg-[#181512] p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#F7F1E7]">
                Chromatic Guitar Tuner
              </h2>
              <p className="text-xs text-[#A3988A]">
                Real-time mic pitch detection + clickable reference strings for your{' '}
                {guitar === 'strat' ? 'Strat' : 'Nylon'}.
              </p>
            </div>
            <button
              type="button"
              onClick={micActive ? stopMic : startMic}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                micActive
                  ? 'bg-[#D96B52] text-white shadow-[0_0_20px_-4px_rgba(217,107,82,0.65)]'
                  : 'bg-[#E89D3C] text-[#14110E] hover:bg-[#F3AC4E]'
              }`}
            >
              {micActive ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              {micActive ? 'Stop Mic' : 'Enable Mic Tuner'}
            </button>
          </div>

          {/* Tuning Preset Switcher */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {(Object.keys(TUNING_CONFIGS) as TuningPreset[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTuning(key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  tuning === key
                    ? 'bg-[#2C261F] text-[#F7C67E] ring-1 ring-[#E89D3C]/50'
                    : 'bg-[#201C18] text-[#9E9386] hover:text-white'
                }`}
              >
                {TUNING_CONFIGS[key].name}
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-[11px] text-[#8E8377]">{TUNING_CONFIGS[tuning].subtitle}</p>

          {micError && (
            <div className="mt-3 rounded-xl border border-[#D96B52]/40 bg-[#D96B52]/10 p-3 text-xs text-[#F4B4A4]">
              {micError}
            </div>
          )}

          {/* Pitch Meter Gauge */}
          <div className="mt-4 rounded-2xl border border-[#2C2721] bg-[#12100E] p-5 text-center">
            <div className="flex items-center justify-center gap-3">
              <span
                className={`font-mono text-5xl font-bold tracking-tight transition-colors ${
                  inTune ? 'text-[#4CAF7A]' : detected ? 'text-[#F6EFE5]' : 'text-[#4B433B]'
                }`}
              >
                {detected ? `${detected.note}${detected.octave}` : '--'}
              </span>
              {inTune && <CheckCircle2 className="h-7 w-7 text-[#4CAF7A]" />}
            </div>

            <div className="mt-1 font-mono text-xs text-[#9C9184]">
              {detected
                ? `${detected.freq.toFixed(1)} Hz · ${
                    detected.cents > 0 ? `+${detected.cents}` : detected.cents
                  } cents · Target ${detected.nearestStringLabel}`
                : micActive
                ? 'Listening — pluck one open string cleanly...'
                : 'Enable Mic or tap any string below to tune by ear'}
            </div>

            {/* Cents bar */}
            <div className="relative mt-5 h-4 w-full rounded-full bg-[#221E1A] overflow-hidden">
              <div className="absolute inset-y-0 left-1/2 w-12 -translate-x-1/2 bg-[#4CAF7A]/18" />
              <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-[#4CAF7A]" />
              {detected && (
                <div
                  className={`absolute top-0.5 h-3 w-3 -translate-x-1/2 rounded-full transition-all duration-75 ${
                    inTune ? 'bg-[#4CAF7A] shadow-[0_0_12px_#4CAF7A]' : 'bg-[#E89D3C]'
                  }`}
                  style={{ left: `${needlePct}%` }}
                />
              )}
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#7D7368]">
              <span>♭ Flat (-50¢)</span>
              <span className="text-[#4CAF7A]">In Tune (0¢)</span>
              <span>♯ Sharp (+50¢)</span>
            </div>
          </div>
        </div>

        {/* Clickable Reference Strings */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#D6CBBC]">
              Reference Pluck Tones (Click to hear)
            </span>
            <span className="font-mono text-[10.5px] text-[#8F8478]">
              6 (Low) → 1 (High)
            </span>
          </div>
          <div className="grid grid-cols-6 gap-2">
            {TUNING_CONFIGS[tuning].strings.map((s) => {
              const active = ringingStr === s.str;
              return (
                <button
                  key={s.str}
                  type="button"
                  onClick={() => handlePlayString(s.str, s.midi)}
                  className={`flex flex-col items-center rounded-xl border py-3 transition ${
                    active
                      ? 'border-[#E89D3C] bg-[#E89D3C]/20 text-[#FFE1B3]'
                      : 'border-[#302A24] bg-[#201C18] text-[#EAE2D6] hover:border-[#E89D3C]/60'
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#9A8F82]">Str {s.str}</span>
                  <span className="mt-0.5 font-mono text-base font-bold">{s.label}</span>
                  <Volume2 className="mt-1 h-3.5 w-3.5 text-[#E89D3C]" />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* RIGHT CARD: PRO METRONOME & AUTO SPEED TRAINER */}
      <section className="flex flex-col justify-between rounded-2xl border border-[#2D2822] bg-[#181512] p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#F7F1E7]">
                Metronome &amp; Speed Trainer
              </h2>
              <p className="text-xs text-[#A3988A]">
                Lock your groove with Straight, Blues Shuffle, or 16th Funk clicks + auto BPM ramp.
              </p>
            </div>
            <button
              type="button"
              onClick={metroRunning ? stopMetronome : startMetronome}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                metroRunning
                  ? 'bg-[#D96B52] text-white'
                  : 'bg-[#E89D3C] text-[#14110E] hover:bg-[#F3AC4E]'
              }`}
            >
              {metroRunning ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
              {metroRunning ? 'Stop Click' : 'Start Metronome'}
            </button>
          </div>

          {/* Beat Pulse Visualizer + Big BPM Control */}
          <div className="mt-4 rounded-2xl border border-[#2C2721] bg-[#12100E] p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-5xl font-bold text-[#F6EFE5]">{bpm}</span>
                  <span className="font-mono text-sm text-[#9A8F82]">BPM</span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-[#8E8377]">
                  {metroRunning ? `Playing · Bar ${barsElapsed + 1}` : 'Ready'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {[-5, -1, +1, +5].map((delta) => (
                  <button
                    key={delta}
                    type="button"
                    onClick={() => setBpm((b) => Math.max(40, Math.min(200, b + delta)))}
                    className="rounded-lg border border-[#322C25] bg-[#1E1A17] px-2.5 py-1.5 font-mono text-xs font-bold text-[#EAE2D6] hover:border-[#E89D3C]"
                  >
                    {delta > 0 ? `+${delta}` : delta}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleTapTempo}
                  className="flex items-center gap-1 rounded-lg border border-[#E89D3C]/40 bg-[#E89D3C]/12 px-3 py-1.5 text-xs font-bold text-[#F7C67E] hover:bg-[#E89D3C]/22"
                >
                  <Hand className="h-3.5 w-3.5" /> Tap
                </button>
              </div>
            </div>

            <input
              type="range"
              min={40}
              max={190}
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
              className="mt-4 h-1.5 w-full cursor-pointer accent-[#E89D3C]"
            />

            {/* Visual Beat LEDs */}
            <div className="mt-4 flex items-center justify-center gap-3">
              {Array.from({ length: beatsPerBar }).map((_, idx) => {
                const beatNum = idx + 1;
                const lit = metroRunning && currentBeat === beatNum;
                const isAccent = beatNum === 1;
                return (
                  <div
                    key={beatNum}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border font-mono text-sm font-bold transition-all duration-75 ${
                      lit
                        ? isAccent
                          ? 'scale-110 border-[#E89D3C] bg-[#E89D3C] text-[#12100E] shadow-[0_0_24px_rgba(232,157,60,0.75)]'
                          : 'scale-105 border-[#D96B52] bg-[#D96B52] text-white'
                        : 'border-[#332D26] bg-[#1C1916] text-[#7D7368]'
                    }`}
                  >
                    {beatNum}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Groove & Time Signature Selectors */}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#9A8F82]">
                Groove Feel
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    ['quarter', 'Straight 1/4'],
                    ['eighth', 'Rock 8ths'],
                    ['shuffle', 'Blues Shuffle'],
                    ['sixteenth', 'Funk 16ths'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSubdivision(key)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                      subdivision === key
                        ? 'bg-[#E89D3C] text-[#14110E]'
                        : 'border border-[#2E2923] bg-[#201C18] text-[#B8ADA0] hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#9A8F82]">
                Time Signature
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {[3, 4, 6].map((beats) => (
                  <button
                    key={beats}
                    type="button"
                    onClick={() => setBeatsPerBar(beats)}
                    className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-semibold transition ${
                      beatsPerBar === beats
                        ? 'bg-[#E89D3C] text-[#14110E]'
                        : 'border border-[#2E2923] bg-[#201C18] text-[#B8ADA0] hover:text-white'
                    }`}
                  >
                    {beats}/{beats === 6 ? '8' : '4'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Auto-Ramp Speed Trainer */}
        <div className="mt-4 rounded-xl border border-[#302A24] bg-[#14110F] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#4CAF7A]" />
              <span className="text-xs font-bold text-[#F5EFE6]">Auto-Ramp Speed Trainer</span>
            </div>
            <button
              type="button"
              onClick={() => setSpeedTrainer((v) => !v)}
              className={`flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold transition ${
                speedTrainer
                  ? 'bg-[#4CAF7A] text-[#11100E]'
                  : 'border border-[#363029] bg-[#211D19] text-[#A29789]'
              }`}
            >
              <Radio className="h-3 w-3" />
              {speedTrainer ? 'Active' : 'Off'}
            </button>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2 text-xs">
            <label className="flex flex-col gap-1 text-[11px] text-[#9E9386]">
              Step (+BPM)
              <input
                type="number"
                min={1}
                max={10}
                value={rampStepBpm}
                onChange={(e) => setRampStepBpm(Math.max(1, Number(e.target.value)))}
                className="rounded-lg border border-[#302A24] bg-[#1E1A17] px-2 py-1 font-mono text-xs text-[#F5EFE6]"
              />
            </label>
            <label className="flex flex-col gap-1 text-[11px] text-[#9E9386]">
              Every N Bars
              <input
                type="number"
                min={2}
                max={16}
                value={rampEveryBars}
                onChange={(e) => setRampEveryBars(Math.max(2, Number(e.target.value)))}
                className="rounded-lg border border-[#302A24] bg-[#1E1A17] px-2 py-1 font-mono text-xs text-[#F5EFE6]"
              />
            </label>
            <label className="flex flex-col gap-1 text-[11px] text-[#9E9386]">
              Target Cap
              <input
                type="number"
                min={50}
                max={200}
                value={rampCapBpm}
                onChange={(e) => setRampCapBpm(Math.max(50, Number(e.target.value)))}
                className="rounded-lg border border-[#302A24] bg-[#1E1A17] px-2 py-1 font-mono text-xs text-[#F5EFE6]"
              />
            </label>
          </div>
        </div>
      </section>
    </div>
  );
};

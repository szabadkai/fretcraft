import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Repeat,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Sun,
  Moon,
  Guitar,
  Music,
  Sparkles,
} from 'lucide-react';
import { GuitarType, ScoreBar, ScoreEvent, ScorePassage, TabNote } from '../types';
import { guitarAudio } from '../audio/guitarAudio';
import { getKeySignatureInfo, tabToStaffPosition } from '../utils/musicTheory';

interface InteractiveScoreProps {
  passages: ScorePassage[];
  guitar: GuitarType;
  sheetDarkMode: boolean;
  onToggleSheetTheme: () => void;
  activePassageId?: string;
  onSelectPassage?: (id: string) => void;
  externalBpm?: number;
  onBpmChange?: (bpm: number) => void;
}

interface FlattenedEvent {
  barIndex: number;
  eventIndex: number;
  beatOffsetInBar: number;
  event: ScoreEvent;
}

const STRING_LABELS = ['e', 'B', 'G', 'D', 'A', 'E'] as const; // str 1 -> str 6
const FRET_MARKERS = [3, 5, 7, 9, 12, 15];

/**
 * Engraved Standard Music Notation + 6-String Guitar Tablature + Live Fretboard
 * with synchronized Web Audio Strat/Nylon playback, bar looping, and speed control.
 */
export const InteractiveScore: React.FC<InteractiveScoreProps> = ({
  passages,
  guitar,
  sheetDarkMode,
  onToggleSheetTheme,
  activePassageId,
  onSelectPassage,
  externalBpm,
  onBpmChange,
}) => {
  const [selectedId, setSelectedId] = useState(activePassageId ?? passages[0]?.id ?? '');
  const passage = useMemo(
    () => passages.find((p) => p.id === (activePassageId ?? selectedId)) ?? passages[0],
    [passages, activePassageId, selectedId]
  );

  const [bpm, setBpm] = useState<number>(externalBpm ?? passage?.bpm ?? 80);
  const [isPlaying, setIsPlaying] = useState(false);
  const [countInEnabled, setCountInEnabled] = useState(true);
  const [clickTrack, setClickTrack] = useState(true);
  const [showStandardNotation, setShowStandardNotation] = useState(true);
  const [standMode, setStandMode] = useState(false);
  const [loopStartBar, setLoopStartBar] = useState<number>(0);
  const [loopEndBar, setLoopEndBar] = useState<number>(Math.max(0, (passage?.bars.length ?? 1) - 1));
  const [activePointer, setActivePointer] = useState<{ barIndex: number; eventIndex: number } | null>(null);
  const [countInBeat, setCountInBeat] = useState<number | null>(null);
  const [inspectedNotes, setInspectedNotes] = useState<TabNote[] | null>(null);

  const timerRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);
  const bpmRef = useRef(bpm);
  const clickRef = useRef(clickTrack);
  const loopRef = useRef({ start: loopStartBar, end: loopEndBar });

  bpmRef.current = bpm;
  clickRef.current = clickTrack;
  loopRef.current = { start: loopStartBar, end: loopEndBar };

  // Reset loop & bpm when passage changes
  useEffect(() => {
    if (!passage) return;
    stopPlayback();
    const nextBpm = externalBpm ?? passage.bpm;
    setBpm(nextBpm);
    setLoopStartBar(0);
    setLoopEndBar(Math.max(0, passage.bars.length - 1));
    setActivePointer(null);
    setInspectedNotes(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [passage?.id]);

  // Sync external BPM changes (e.g. from section tempo stepper)
  useEffect(() => {
    if (externalBpm && externalBpm !== bpm) {
      setBpm(externalBpm);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalBpm]);

  const stopPlayback = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    setCountInBeat(null);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  // Flatten events within the current bar loop
  const flattenedByBar = useMemo(() => {
    if (!passage) return [];
    return passage.bars.map((bar, barIndex) => {
      let beat = 0;
      return bar.events.map<FlattenedEvent>((event, eventIndex) => {
        const item = { barIndex, eventIndex, beatOffsetInBar: beat, event };
        beat += event.duration;
        return item;
      });
    });
  }, [passage]);

  const startPlayback = useCallback(() => {
    if (!passage) return;
    guitarAudio.getContext();
    stopPlayback();
    isPlayingRef.current = true;
    setIsPlaying(true);

    const beatsPerBar = passage.timeSignature[0];
    const startBar = Math.min(loopRef.current.start, passage.bars.length - 1);
    const endBar = Math.min(loopRef.current.end, passage.bars.length - 1);

    const sequence: FlattenedEvent[] = [];
    for (let b = startBar; b <= endBar; b++) {
      sequence.push(...(flattenedByBar[b] ?? []));
    }
    if (sequence.length === 0) {
      stopPlayback();
      return;
    }

    let seqIdx = 0;

    const runStep = () => {
      if (!isPlayingRef.current) return;
      const item = sequence[seqIdx];
      const currentBpm = Math.max(35, bpmRef.current);
      const secPerBeat = 60 / currentBpm;

      // Shuffle timing feel for blues shuffle passages
      let effectiveDurationBeats = item.event.duration;
      if (passage.feel === 'shuffle' && Math.abs(item.event.duration - 0.5) < 0.01) {
        const frac = item.beatOffsetInBar % 1;
        effectiveDurationBeats = frac < 0.25 ? 0.64 : 0.36;
      }

      setActivePointer({ barIndex: item.barIndex, eventIndex: item.eventIndex });

      // Optional beat click on whole beats
      const isWholeBeat = Math.abs(item.beatOffsetInBar - Math.round(item.beatOffsetInBar)) < 0.02;
      if (clickRef.current && isWholeBeat) {
        const beatNum = Math.round(item.beatOffsetInBar);
        guitarAudio.playClick(beatNum === 0 ? 'accent' : 'beat');
      }

      // Play all notes in this event (stagger tiny strum if chord has >= 3 notes)
      const notes = item.event.notes;
      const now = guitarAudio.getNow() + 0.012;
      const sorted = [...notes].sort((a, b) => b.str - a.str); // low E -> high e
      sorted.forEach((n, idx) => {
        const stagger = sorted.length >= 3 ? idx * 0.016 : 0;
        guitarAudio.pluckNote(
          n.str,
          n.fret,
          guitar,
          now + stagger,
          Math.max(0.55, effectiveDurationBeats * secPerBeat * 1.4),
          n.tech,
          sorted.length >= 3 ? 0.58 : 0.8
        );
      });

      seqIdx = (seqIdx + 1) % sequence.length;
      const ms = Math.max(60, effectiveDurationBeats * secPerBeat * 1000);
      timerRef.current = window.setTimeout(runStep, ms);
    };

    if (countInEnabled) {
      let count = 1;
      const tickCountIn = () => {
        if (!isPlayingRef.current) return;
        const secPerBeat = 60 / Math.max(35, bpmRef.current);
        setCountInBeat(count);
        guitarAudio.playClick(count === 1 ? 'accent' : 'beat');
        if (count < beatsPerBar) {
          count += 1;
          timerRef.current = window.setTimeout(tickCountIn, secPerBeat * 1000);
        } else {
          timerRef.current = window.setTimeout(() => {
            setCountInBeat(null);
            runStep();
          }, secPerBeat * 1000);
        }
      };
      tickCountIn();
    } else {
      runStep();
    }
  }, [passage, flattenedByBar, guitar, countInEnabled, stopPlayback]);

  // Toggle play/pause
  const togglePlay = () => {
    if (isPlaying) {
      stopPlayback();
    } else {
      startPlayback();
    }
  };

  // Click an individual note/column to hear it immediately & inspect on fretboard
  const handleInspectEvent = (barIndex: number, eventIndex: number, event: ScoreEvent) => {
    setActivePointer({ barIndex, eventIndex });
    setInspectedNotes(event.notes);
    const now = guitarAudio.getNow() + 0.01;
    const sorted = [...event.notes].sort((a, b) => b.str - a.str);
    sorted.forEach((n, i) => {
      guitarAudio.pluckNote(n.str, n.fret, guitar, now + (sorted.length >= 3 ? i * 0.018 : 0), 1.4, n.tech);
    });
  };

  const handleBarLoopSelect = (barIdx: number) => {
    if (loopStartBar === barIdx && loopEndBar === barIdx) {
      // Clicking the already-isolated bar expands back to all bars
      setLoopStartBar(0);
      setLoopEndBar(passage.bars.length - 1);
    } else {
      setLoopStartBar(barIdx);
      setLoopEndBar(barIdx);
    }
    if (isPlaying) {
      window.setTimeout(() => startPlayback(), 20);
    }
  };

  const updateBpm = (next: number) => {
    const clamped = Math.max(35, Math.min(200, Math.round(next)));
    setBpm(clamped);
    onBpmChange?.(clamped);
  };

  // Currently highlighted notes for the live fretboard
  const activeNotes: TabNote[] = useMemo(() => {
    if (!passage) return [];
    if (activePointer) {
      return passage.bars[activePointer.barIndex]?.events[activePointer.eventIndex]?.notes ?? [];
    }
    return inspectedNotes ?? [];
  }, [passage, activePointer, inspectedNotes]);

  // Determine the fret window displayed on the live fretboard (smartly slides up for 10th-15th fret songs!)
  const fretRange = useMemo(() => {
    if (!passage) return { start: 0, end: 12 };
    let maxFret = 0;
    let minNonZero = 99;
    for (const bar of passage.bars) {
      for (const ev of bar.events) {
        for (const n of ev.notes) {
          if (typeof n.fret === 'number') {
            if (n.fret > maxFret) maxFret = n.fret;
            if (n.fret > 0 && n.fret < minNonZero) minNonZero = n.fret;
          }
        }
      }
    }
    if (maxFret <= 12) return { start: 0, end: 12 };
    if (minNonZero >= 9) return { start: 8, end: Math.max(15, maxFret + 1) };
    return { start: 0, end: Math.max(15, maxFret + 1) };
  }, [passage]);

  if (!passage) return null;

  const pctSpeed = Math.round((bpm / passage.bpm) * 100);
  const accentHex = guitar === 'strat' ? '#E89D3C' : '#D96B52';

  // Group bars into systems of 2 bars per line for crisp readable engraving
  const systems: Array<{ bars: Array<{ bar: ScoreBar; index: number }> }> = [];
  for (let i = 0; i < passage.bars.length; i += 2) {
    systems.push({
      bars: passage.bars.slice(i, i + 2).map((bar, offset) => ({ bar, index: i + offset })),
    });
  }

  const keyInfo = getKeySignatureInfo(passage.keySignature);
  const isDark = sheetDarkMode;

  return (
    <div
      className={
        standMode
          ? 'fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#0E0C0A] p-4 sm:p-6'
          : 'flex flex-col gap-3'
      }
    >
      {/* Top Toolbar: Passage Switcher + Playback + Speed + Loop */}
      <div className="rounded-2xl border border-[#2D2822] bg-[#181512] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Passage Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {passages.map((p) => {
              const active = p.id === passage.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(p.id);
                    onSelectPassage?.(p.id);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#E89D3C] text-[#14110E] shadow-sm'
                      : 'border border-[#2E2923] bg-[#211D19] text-[#CFC5B7] hover:border-[#494036]'
                  }`}
                >
                  {p.title}
                </button>
              );
            })}
          </div>

          {/* Right view controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowStandardNotation((v) => !v)}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                showStandardNotation
                  ? 'border-[#E89D3C]/50 bg-[#E89D3C]/12 text-[#F7C67E]'
                  : 'border-[#302A24] bg-[#201C18] text-[#ABA093]'
              }`}
              title="Toggle standard music notation staff above tablature"
            >
              <Music className="h-3.5 w-3.5" />
              {showStandardNotation ? 'Sheet + Tab' : 'Tab Only'}
            </button>

            <button
              type="button"
              onClick={onToggleSheetTheme}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#302A24] bg-[#201C18] text-[#C5BBAE] transition hover:border-[#E89D3C]/60 hover:text-[#F5EFE6]"
              title={isDark ? 'Switch to Ivory Sheet Paper' : 'Switch to Dark Night Paper'}
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setStandMode((v) => !v)}
              className="flex items-center gap-1.5 rounded-lg border border-[#302A24] bg-[#201C18] px-2.5 py-1.5 text-xs font-medium text-[#D6CBBC] transition hover:border-[#E89D3C]/60"
              title="Music Stand Full-Screen Mode"
            >
              {standMode ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{standMode ? 'Exit Stand' : 'Stand Mode'}</span>
            </button>
          </div>
        </div>

        {/* Transport & Tempo Bar */}
        <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-[#29241E] pt-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${
                isPlaying
                  ? 'bg-[#D96B52] text-white shadow-[0_0_20px_-4px_rgba(217,107,82,0.7)]'
                  : 'bg-[#E89D3C] text-[#14110E] hover:bg-[#F2AC4F]'
              }`}
            >
              {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
              {countInBeat !== null
                ? `Count-in: ${countInBeat}`
                : isPlaying
                ? 'Pause'
                : 'Play Score'}
            </button>

            <button
              type="button"
              onClick={() => {
                stopPlayback();
                setActivePointer(null);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#322C25] bg-[#221E1A] text-[#C5BBAE] transition hover:border-[#E89D3C] hover:text-white"
              title="Stop & Reset to Bar 1"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

          {/* Tempo Slider & Percentage Presets */}
          <div className="flex flex-1 flex-wrap items-center gap-2.5 min-w-[220px]">
            <div className="flex items-center gap-1.5 rounded-lg border border-[#2F2A24] bg-[#13110F] px-2.5 py-1">
              <span className="font-mono text-sm font-bold text-[#F6EFE5]">{bpm}</span>
              <span className="text-[11px] text-[#9A8F82]">BPM</span>
              <span className="ml-1 rounded bg-[#27221C] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#E89D3C]">
                {pctSpeed}%
              </span>
            </div>

            <input
              type="range"
              min={Math.max(35, Math.round(passage.bpm * 0.45))}
              max={Math.round(passage.bpm * 1.15)}
              value={bpm}
              onChange={(e) => updateBpm(Number(e.target.value))}
              className="h-1.5 w-28 cursor-pointer accent-[#E89D3C] sm:w-36"
              aria-label="Playback Tempo BPM"
            />

            <div className="flex items-center gap-1">
              {[0.6, 0.75, 0.9, 1].map((mult) => {
                const target = Math.round(passage.bpm * mult);
                const isActive = Math.abs(bpm - target) <= 1;
                return (
                  <button
                    key={mult}
                    type="button"
                    onClick={() => updateBpm(target)}
                    className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition ${
                      isActive
                        ? 'bg-[#E89D3C]/20 text-[#F7C67E] ring-1 ring-[#E89D3C]/50'
                        : 'bg-[#221E1A] text-[#9E9386] hover:text-[#EAE2D6]'
                    }`}
                  >
                    {Math.round(mult * 100)}%
                  </button>
                );
              })}
            </div>
          </div>

          {/* Count-in & Click Track toggles */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCountInEnabled((v) => !v)}
              className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition ${
                countInEnabled
                  ? 'border-[#4CAF7A]/40 bg-[#4CAF7A]/12 text-[#8FE0B1]'
                  : 'border-[#2E2923] bg-[#201C18] text-[#8F8478]'
              }`}
              title="Play 4 count-in clicks before starting"
            >
              4-Beat Count-In
            </button>
            <button
              type="button"
              onClick={() => setClickTrack((v) => !v)}
              className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition ${
                clickTrack
                  ? 'border-[#E89D3C]/40 bg-[#E89D3C]/12 text-[#F7C67E]'
                  : 'border-[#2E2923] bg-[#201C18] text-[#8F8478]'
              }`}
              title="Toggle beat click during playback"
            >
              {clickTrack ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              Click
            </button>
          </div>
        </div>

        {/* Bar Loop Selector & Right-Hand Tip */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#9A8F82]">
              <Repeat className="h-3 w-3 text-[#E89D3C]" /> Loop:
            </span>
            <button
              type="button"
              onClick={() => {
                setLoopStartBar(0);
                setLoopEndBar(passage.bars.length - 1);
              }}
              className={`rounded-md px-2 py-0.5 font-mono text-[11px] transition ${
                loopStartBar === 0 && loopEndBar === passage.bars.length - 1
                  ? 'bg-[#E89D3C]/20 font-semibold text-[#F7C67E]'
                  : 'bg-[#221E1A] text-[#A29789] hover:text-white'
              }`}
            >
              All ({passage.bars.length} bars)
            </button>
            {passage.bars.map((b, idx) => {
              const inLoop = idx >= loopStartBar && idx <= loopEndBar;
              const isIsolated = loopStartBar === idx && loopEndBar === idx;
              return (
                <button
                  key={`loop-bar-${idx}`}
                  type="button"
                  onClick={() => handleBarLoopSelect(idx)}
                  className={`rounded-md px-2 py-0.5 font-mono text-[11px] transition ${
                    isIsolated
                      ? 'bg-[#E89D3C] font-bold text-[#14110E]'
                      : inLoop
                      ? 'bg-[#2C2620] text-[#E6DDD0] hover:bg-[#393129]'
                      : 'bg-[#1D1A17] text-[#7D7368] hover:text-[#CFC5B7]'
                  }`}
                  title={`Click to loop only Bar ${idx + 1} (${b.chord ?? ''})`}
                >
                  Bar {idx + 1}
                  {b.chord ? ` · ${b.chord}` : ''}
                </button>
              );
            })}
          </div>
          <span className="text-[11px] text-[#B7AC9E]">
            <strong className="text-[#E89D3C]">Right hand:</strong> {passage.rightHandCue}
          </span>
        </div>
      </div>

      {/* Engraved Sheet Paper + Tab Canvas */}
      <div
        className={`relative overflow-x-auto rounded-2xl border p-4 sm:p-6 transition-colors ${
          isDark
            ? 'sheet-paper-dark border-[#2F2A24] text-[#F2EBE0]'
            : 'sheet-paper border-[#E3D8C5] text-[#1D1915]'
        }`}
      >
        {/* Sheet Header */}
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b pb-3" style={{ borderColor: isDark ? '#2E2923' : '#E4D9C7' }}>
          <div>
            <h4 className="font-display text-lg font-semibold tracking-tight">{passage.title}</h4>
            <p className={`mt-0.5 text-xs ${isDark ? 'text-[#A99E90]' : 'text-[#665C50]'}`}>
              <Sparkles className="mr-1 inline h-3 w-3 text-[#D9822B]" />
              {passage.coachingTip}
            </p>
          </div>
          <div className={`flex items-center gap-3 font-mono text-[11px] ${isDark ? 'text-[#B5AA9B]' : 'text-[#5C5348]'}`}>
            <span>Key: <strong>{passage.keySignature}</strong></span>
            <span>Time: <strong>{passage.timeSignature[0]}/{passage.timeSignature[1]}</strong></span>
            <span>Feel: <strong className="capitalize">{passage.feel}</strong></span>
            <span>♩ = <strong>{bpm}</strong></span>
          </div>
        </div>

        {/* Systems (2 bars per engraved line) */}
        <div className="space-y-5 min-w-[520px]">
          {systems.map((sys, sysIdx) => (
            <EngravedSystem
              key={`sys-${passage.id}-${sysIdx}`}
              bars={sys.bars}
              showStandardNotation={showStandardNotation}
              keySignature={passage.keySignature}
              keyInfo={keyInfo}
              timeSignature={passage.timeSignature}
              isFirstSystem={sysIdx === 0}
              isDark={isDark}
              accentHex={accentHex}
              activePointer={activePointer}
              loopStartBar={loopStartBar}
              loopEndBar={loopEndBar}
              onClickEvent={handleInspectEvent}
              onClickBarHeader={handleBarLoopSelect}
            />
          ))}
        </div>

        {/* Notation legend */}
        <div
          className={`mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 font-mono text-[10.5px] ${
            isDark ? 'border-[#2B2620] text-[#8F8478]' : 'border-[#E5DAC8] text-[#7A6F62]'
          }`}
        >
          <span>
            Click any note to hear &amp; view fingering · Click a bar badge to loop 1 measure
          </span>
          <span>
            h = hammer-on · p = pull-off · / \ = slide · b = bend · ~ = vibrato · x = muted
          </span>
        </div>
      </div>

      {/* Live Synced Interactive Guitar Fretboard */}
      <div className="rounded-2xl border border-[#2D2822] bg-[#171411] p-3.5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Guitar className="h-4 w-4 text-[#E89D3C]" />
            <span className="text-xs font-semibold text-[#EFE8DC]">
              Live Neck Visualizer ({guitar === 'strat' ? 'Stratocaster Maple/Rosewood' : 'Classical Nylon Fingerboard'})
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#A29688]">
            {activeNotes.length > 0
              ? activeNotes
                  .map((n) =>
                    n.fret === 'x'
                      ? `${STRING_LABELS[n.str - 1]}:muted`
                      : `${STRING_LABELS[n.str - 1]}-${n.fret}${n.finger ? ` (f${n.finger})` : ''}`
                  )
                  .join(' · ')
              : 'Press Play or click any tab note to light up the fretboard'}
          </span>
        </div>
        <LiveFretboard
          startFret={fretRange.start}
          endFret={fretRange.end}
          activeNotes={activeNotes}
          guitar={guitar}
          onPluckString={(str, fret) => {
            guitarAudio.pluckNote(str, fret, guitar);
            setInspectedNotes([{ str, fret }]);
          }}
        />
      </div>
    </div>
  );
};

/* ============================================================================
   SVG Engraved System (Upper Treble Staff + Lower 6-String Tab Staff)
   ============================================================================ */

interface EngravedSystemProps {
  bars: Array<{ bar: ScoreBar; index: number }>;
  showStandardNotation: boolean;
  keySignature: string;
  keyInfo: ReturnType<typeof getKeySignatureInfo>;
  timeSignature: [number, number];
  isFirstSystem: boolean;
  isDark: boolean;
  accentHex: string;
  activePointer: { barIndex: number; eventIndex: number } | null;
  loopStartBar: number;
  loopEndBar: number;
  onClickEvent: (barIndex: number, eventIndex: number, event: ScoreEvent) => void;
  onClickBarHeader: (barIndex: number) => void;
}

const EngravedSystem: React.FC<EngravedSystemProps> = ({
  bars,
  showStandardNotation,
  keySignature,
  keyInfo,
  timeSignature,
  isFirstSystem,
  isDark,
  accentHex,
  activePointer,
  loopStartBar,
  loopEndBar,
  onClickEvent,
  onClickBarHeader,
}) => {
  const totalWidth = 860;
  const clefZone = isFirstSystem ? 96 : 64;
  const rightPad = 18;
  const usableWidth = totalWidth - clefZone - rightPad;
  const barWidth = usableWidth / bars.length;

  // Vertical geometry
  const notationTop = 44; // top line F5
  const lineGap = 9; // 5 staff lines -> height = 36
  const notationBottom = notationTop + 4 * lineGap; // bottom line E4 (pos = 0)
  const tabTop = showStandardNotation ? notationBottom + 54 : 46;
  const tabLineGap = 13; // 6 strings -> height = 65
  const tabBottom = tabTop + 5 * tabLineGap;
  const totalHeight = tabBottom + 36;

  const ink = isDark ? '#EDE6DA' : '#1E1A16';
  const staffStroke = isDark ? '#544B41' : '#968B7D';
  const mutedInk = isDark ? '#8C8175' : '#73685C';
  const pillBg = isDark ? '#1D1A16' : '#FAF6EE';
  const loopHighlightBg = isDark ? 'rgba(232,157,60,0.06)' : 'rgba(232,157,60,0.08)';

  const posToY = (staffPos: number) => notationBottom - staffPos * (lineGap / 2);

  return (
    <svg
      viewBox={`0 0 ${totalWidth} ${totalHeight}`}
      className="w-full select-none"
      role="img"
      aria-label="Interactive guitar sheet music and tablature"
    >
      {/* Left vertical bracket connecting Notation + Tab */}
      <line
        x1={10}
        y1={showStandardNotation ? notationTop : tabTop}
        x2={10}
        y2={tabBottom}
        stroke={ink}
        strokeWidth={2.4}
      />

      {/* UPPER STANDARD NOTATION STAFF LINES */}
      {showStandardNotation && (
        <g>
          {Array.from({ length: 5 }).map((_, i) => (
            <line
              key={`nline-${i}`}
              x1={10}
              y1={notationTop + i * lineGap}
              x2={totalWidth - rightPad}
              y2={notationTop + i * lineGap}
              stroke={staffStroke}
              strokeWidth={1}
            />
          ))}

          {/* Treble Clef glyph */}
          <text
            x={16}
            y={notationBottom - 2}
            fontSize="48"
            fill={ink}
            fontFamily="Georgia, Times New Roman, serif"
          >
            𝄞
          </text>

          {/* Key signature sharps/flats */}
          {keyInfo.symbolPositions.map((pos, idx) => (
            <text
              key={`ks-${idx}`}
              x={48 + idx * 8.5}
              y={posToY(pos) + 4.5}
              fontSize="14"
              fontWeight="700"
              fill={ink}
            >
              {keyInfo.type === 'sharp' ? '♯' : '♭'}
            </text>
          ))}

          {/* Time Signature on first system */}
          {isFirstSystem && (
            <g fontFamily="Fraunces, Georgia, serif" fontWeight="700" fontSize="18" fill={ink}>
              <text x={78} y={notationTop + 16} textAnchor="middle">
                {timeSignature[0]}
              </text>
              <text x={78} y={notationTop + 34} textAnchor="middle">
                {timeSignature[1]}
              </text>
            </g>
          )}
        </g>
      )}

      {/* LOWER 6-STRING TAB STAFF LINES */}
      <g>
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={`tline-${i}`}
            x1={10}
            y1={tabTop + i * tabLineGap}
            x2={totalWidth - rightPad}
            y2={tabTop + i * tabLineGap}
            stroke={staffStroke}
            strokeWidth={1 + i * 0.08}
          />
        ))}
        {/* Vertical T-A-B clef */}
        <g fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="14" fill={mutedInk} textAnchor="middle">
          <text x={28} y={tabTop + 15}>T</text>
          <text x={28} y={tabTop + 37}>A</text>
          <text x={28} y={tabTop + 59}>B</text>
        </g>
      </g>

      {/* BARS */}
      {bars.map(({ bar, index: barIndex }, localIdx) => {
        const barX = clefZone + localIdx * barWidth;
        const barEnd = barX + barWidth;
        const inLoop = barIndex >= loopStartBar && barIndex <= loopEndBar;
        const isIsolated = loopStartBar === barIndex && loopEndBar === barIndex;

        // Compute horizontal layout proportional to event durations
        const totalBeats = Math.max(
          timeSignature[0],
          bar.events.reduce((acc, ev) => acc + ev.duration, 0)
        );
        const padL = 22;
        const padR = 16;
        const innerW = barWidth - padL - padR;

        let cursorBeat = 0;
        const positioned = bar.events.map((ev, eventIndex) => {
          const x = barX + padL + (cursorBeat / totalBeats) * innerW;
          cursorBeat += ev.duration;
          return { ev, eventIndex, x };
        });

        // Build simple beaming pairs for consecutive 8th/16th notes
        const beamGroups: Array<typeof positioned> = [];
        let currentGroup: typeof positioned = [];
        positioned.forEach((p) => {
          if (p.ev.duration <= 0.5 && p.ev.notes.length > 0 && p.ev.notes[0].fret !== 'x') {
            currentGroup.push(p);
            if (currentGroup.length === 2) {
              beamGroups.push(currentGroup);
              currentGroup = [];
            }
          } else {
            if (currentGroup.length > 1) beamGroups.push(currentGroup);
            currentGroup = [];
          }
        });
        if (currentGroup.length > 1) beamGroups.push(currentGroup);

        return (
          <g key={`bar-${barIndex}`}>
            {/* Subtle highlight if isolated in loop */}
            {isIsolated && (
              <rect
                x={barX}
                y={showStandardNotation ? notationTop - 10 : tabTop - 10}
                width={barWidth}
                height={tabBottom - (showStandardNotation ? notationTop - 10 : tabTop - 10) + 18}
                rx={6}
                fill={loopHighlightBg}
              />
            )}

            {/* Bar number & Clickable Chord Header */}
            <g
              className="cursor-pointer"
              onClick={() => onClickBarHeader(barIndex)}
            >
              <rect
                x={barX + 4}
                y={4}
                width={20}
                height={15}
                rx={4}
                fill={isIsolated ? accentHex : isDark ? '#2B2620' : '#E8DEC9'}
              />
              <text
                x={barX + 14}
                y={14.5}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
                fill={isIsolated ? '#12100E' : mutedInk}
              >
                {barIndex + 1}
              </text>

              {bar.chord && (
                <text
                  x={barX + 30}
                  y={16}
                  fontSize="14"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, monospace"
                  fill={inLoop ? accentHex : mutedInk}
                >
                  {bar.chord}
                </text>
              )}

              {bar.annotation && (
                <text
                  x={barEnd - 8}
                  y={15}
                  textAnchor="end"
                  fontSize="10"
                  fontStyle="italic"
                  fill={mutedInk}
                >
                  {bar.annotation}
                </text>
              )}
            </g>

            {/* Right barline */}
            <line
              x1={barEnd}
              y1={showStandardNotation ? notationTop : tabTop}
              x2={barEnd}
              y2={tabBottom}
              stroke={staffStroke}
              strokeWidth={1.3}
            />

            {/* Events (Notes + Rests + Tab Numbers) */}
            {positioned.map(({ ev, eventIndex, x }) => {
              const isActive =
                activePointer?.barIndex === barIndex && activePointer?.eventIndex === eventIndex;

              const isHollow = ev.duration >= 2;
              const isWhole = ev.duration >= 4;
              const isDotted = Math.abs(ev.duration - 1.5) < 0.02 || Math.abs(ev.duration - 0.75) < 0.02;
              const isFlagged = ev.duration <= 0.5 && !beamGroups.some((g) => g.some((item) => item.eventIndex === eventIndex));

              // Staff positions for upper notation
              const staffItems = ev.notes
                .filter((n): n is TabNote & { fret: number } => typeof n.fret === 'number')
                .map((n) => ({
                  note: n,
                  ...tabToStaffPosition(n.str, n.fret, keySignature),
                }));

              const minPos = staffItems.length ? Math.min(...staffItems.map((s) => s.staffPos)) : 4;
              const maxPos = staffItems.length ? Math.max(...staffItems.map((s) => s.staffPos)) : 4;
              const stemUp = (minPos + maxPos) / 2 < 4;
              const stemX = stemUp ? x + 4.3 : x - 4.3;
              const stemYStart = stemUp ? posToY(minPos) : posToY(maxPos);
              const stemYEnd = stemUp ? posToY(maxPos) - 24 : posToY(minPos) + 24;

              return (
                <g
                  key={`ev-${barIndex}-${eventIndex}`}
                  className="cursor-pointer"
                  onClick={() => onClickEvent(barIndex, eventIndex, ev)}
                >
                  {/* Playhead column glow */}
                  {isActive && (
                    <rect
                      x={x - 13}
                      y={showStandardNotation ? notationTop - 16 : tabTop - 10}
                      width={26}
                      height={tabBottom - (showStandardNotation ? notationTop - 16 : tabTop - 10) + 28}
                      rx={8}
                      fill={accentHex}
                      fillOpacity={isDark ? 0.22 : 0.18}
                      stroke={accentHex}
                      strokeWidth={1.2}
                    />
                  )}

                  {/* UPPER NOTATION */}
                  {showStandardNotation && (
                    <g>
                      {ev.notes.length === 0 ? (
                        /* Crisp SVG vector rest symbols (cross-platform, zero font dependency) */
                        ev.duration >= 1 ? (
                          <path
                            d={`M ${x - 2.5} ${notationTop + 6} L ${x + 3.5} ${notationTop + 13} L ${x - 3} ${notationTop + 19} L ${x + 3} ${notationTop + 26} C ${x - 1} ${notationTop + 25}, ${x - 4} ${notationTop + 29}, ${x + 1} ${notationTop + 33}`}
                            fill="none"
                            stroke={isActive ? accentHex : ink}
                            strokeWidth={2.1}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        ) : (
                          <g>
                            <circle cx={x - 2} cy={notationTop + 14} r={2.3} fill={isActive ? accentHex : ink} />
                            <path
                              d={`M ${x - 1} ${notationTop + 15.5} Q ${x + 3.5} ${notationTop + 16}, ${x + 4} ${notationTop + 12.5} L ${x - 1.5} ${notationTop + 28}`}
                              fill="none"
                              stroke={isActive ? accentHex : ink}
                              strokeWidth={1.7}
                              strokeLinecap="round"
                            />
                          </g>
                        )
                      ) : ev.notes.every((n) => n.fret === 'x') ? (
                        /* Muted percussive X notehead */
                        <g>
                          <text
                            x={x}
                            y={posToY(4) + 4}
                            textAnchor="middle"
                            fontSize="13"
                            fontWeight="800"
                            fill={isActive ? accentHex : ink}
                          >
                            ×
                          </text>
                          <line
                            x1={x + 4}
                            y1={posToY(4)}
                            x2={x + 4}
                            y2={posToY(4) - 20}
                            stroke={isActive ? accentHex : ink}
                            strokeWidth={1.2}
                          />
                        </g>
                      ) : (
                        <g>
                          {/* Ledger lines below staff (pos <= -2) and above staff (pos >= 10) */}
                          {minPos <= -2 &&
                            Array.from({ length: Math.floor(-minPos / 2) }).map((_, li) => {
                              const lPos = -2 * (li + 1);
                              return (
                                <line
                                  key={`led-lo-${li}`}
                                  x1={x - 8}
                                  y1={posToY(lPos)}
                                  x2={x + 8}
                                  y2={posToY(lPos)}
                                  stroke={staffStroke}
                                  strokeWidth={1.1}
                                />
                              );
                            })}
                          {maxPos >= 10 &&
                            Array.from({ length: Math.floor((maxPos - 8) / 2) }).map((_, li) => {
                              const lPos = 10 + 2 * li;
                              return (
                                <line
                                  key={`led-hi-${li}`}
                                  x1={x - 8}
                                  y1={posToY(lPos)}
                                  x2={x + 8}
                                  y2={posToY(lPos)}
                                  stroke={staffStroke}
                                  strokeWidth={1.1}
                                />
                              );
                            })}

                          {/* Stem */}
                          {!isWhole && (
                            <line
                              x1={stemX}
                              y1={stemYStart}
                              x2={stemX}
                              y2={stemYEnd}
                              stroke={isActive ? accentHex : ink}
                              strokeWidth={1.3}
                            />
                          )}

                          {/* Single 8th/16th flag when not beamed */}
                          {isFlagged && (
                            <path
                              d={
                                stemUp
                                  ? `M ${stemX} ${stemYEnd} C ${stemX + 7} ${stemYEnd + 4}, ${stemX + 8} ${stemYEnd + 11}, ${stemX + 3} ${stemYEnd + 15}`
                                  : `M ${stemX} ${stemYEnd} C ${stemX + 7} ${stemYEnd - 4}, ${stemX + 8} ${stemYEnd - 11}, ${stemX + 3} ${stemYEnd - 15}`
                              }
                              fill="none"
                              stroke={isActive ? accentHex : ink}
                              strokeWidth={1.5}
                            />
                          )}

                          {/* Noteheads & Accidentals */}
                          {staffItems.map(({ staffPos, accidental, note }, ni) => {
                            const ny = posToY(staffPos);
                            return (
                              <g key={`nh-${ni}`}>
                                {accidental && (
                                  <text
                                    x={x - 11}
                                    y={ny + 4}
                                    fontSize="12"
                                    fontWeight="700"
                                    fill={isActive ? accentHex : ink}
                                  >
                                    {accidental === '#' ? '♯' : accidental === 'b' ? '♭' : '♮'}
                                  </text>
                                )}
                                <ellipse
                                  cx={x}
                                  cy={ny}
                                  rx={4.8}
                                  ry={3.4}
                                  transform={`rotate(-18 ${x} ${ny})`}
                                  fill={isHollow ? pillBg : isActive ? accentHex : ink}
                                  stroke={isActive ? accentHex : ink}
                                  strokeWidth={isHollow ? 1.6 : 0.6}
                                />
                                {isDotted && ni === 0 && (
                                  <circle
                                    cx={x + 8.5}
                                    cy={ny - (staffPos % 2 === 0 ? 2 : 0)}
                                    r={1.6}
                                    fill={isActive ? accentHex : ink}
                                  />
                                )}
                                {note.tech === 'b' && (
                                  <text
                                    x={x + 8}
                                    y={ny - 6}
                                    fontSize="9"
                                    fontWeight="700"
                                    fill={accentHex}
                                  >
                                    ↗
                                  </text>
                                )}
                              </g>
                            );
                          })}
                        </g>
                      )}
                    </g>
                  )}

                  {/* LOWER 6-STRING TAB NUMBERS */}
                  <g>
                    {ev.notes.map((n, ni) => {
                      const ty = tabTop + (n.str - 1) * tabLineGap;
                      const label = `${n.fret}${n.tech && n.tech !== 'pm' ? n.tech : ''}`;
                      const pillW = label.length >= 3 ? 22 : label.length === 2 ? 17 : 13;
                      return (
                        <g key={`tab-${ni}`}>
                          <rect
                            x={x - pillW / 2}
                            y={ty - 6.5}
                            width={pillW}
                            height={13}
                            rx={3.5}
                            fill={isActive ? accentHex : pillBg}
                          />
                          <text
                            x={x}
                            y={ty + 3.8}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight="700"
                            fontFamily="JetBrains Mono, monospace"
                            fill={isActive ? '#12100E' : n.fret === 'x' ? mutedInk : ink}
                          >
                            {label}
                          </text>
                        </g>
                      );
                    })}

                    {/* Right-hand / pick cue */}
                    {ev.notes[0]?.rh && (
                      <text
                        x={x}
                        y={tabBottom + 14}
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                        fill={accentHex}
                      >
                        {ev.notes[0].rh}
                      </text>
                    )}

                    {/* Beat count under tab */}
                    {ev.cue && (
                      <text
                        x={x}
                        y={tabBottom + 27}
                        textAnchor="middle"
                        fontSize="8.8"
                        fontFamily="JetBrains Mono, monospace"
                        fill={isActive ? accentHex : mutedInk}
                      >
                        {ev.cue}
                      </text>
                    )}
                  </g>
                </g>
              );
            })}

            {/* Horizontal Beams connecting paired 8th/16th notes in Upper Staff */}
            {showStandardNotation &&
              beamGroups.map((group, gi) => {
                const first = group[0];
                const last = group[group.length - 1];
                const fPos = tabToStaffPosition(first.ev.notes[0].str, first.ev.notes[0].fret as number, keySignature).staffPos;
                const lPos = tabToStaffPosition(last.ev.notes[0].str, last.ev.notes[0].fret as number, keySignature).staffPos;
                const avg = (fPos + lPos) / 2;
                const stemUp = avg < 4;
                const y1 = stemUp ? posToY(fPos) - 24 : posToY(fPos) + 24;
                const y2 = stemUp ? posToY(lPos) - 24 : posToY(lPos) + 24;
                const bx1 = stemUp ? first.x + 4.3 : first.x - 4.3;
                const bx2 = stemUp ? last.x + 4.3 : last.x - 4.3;
                return (
                  <line
                    key={`beam-${barIndex}-${gi}`}
                    x1={bx1}
                    y1={y1}
                    x2={bx2}
                    y2={y2}
                    stroke={ink}
                    strokeWidth={3.2}
                    strokeLinecap="round"
                  />
                );
              })}
          </g>
        );
      })}
    </svg>
  );
};

/* ============================================================================
   Live Synced Fretboard Visualizer
   ============================================================================ */

interface LiveFretboardProps {
  startFret: number;
  endFret: number;
  activeNotes: TabNote[];
  guitar: GuitarType;
  onPluckString: (str: 1 | 2 | 3 | 4 | 5 | 6, fret: number) => void;
}

const LiveFretboard: React.FC<LiveFretboardProps> = ({
  startFret,
  endFret,
  activeNotes,
  guitar,
  onPluckString,
}) => {
  const numFrets = endFret - startFret + 1;
  const width = 860;
  const height = 148;
  const leftPad = 40;
  const rightPad = 16;
  const topPad = 18;
  const bottomPad = 24;
  const neckW = width - leftPad - rightPad;
  const neckH = height - topPad - bottomPad;
  const fretW = neckW / numFrets;
  const strGap = neckH / 5;

  const isStrat = guitar === 'strat';
  const boardFill = isStrat ? '#261D17' : '#1E1815';
  const accent = isStrat ? '#E89D3C' : '#D96B52';

  const activeMap = new Map<string, TabNote>();
  activeNotes.forEach((n) => {
    if (typeof n.fret === 'number') {
      activeMap.set(`${n.str}-${n.fret}`, n);
    }
  });

  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[480px] select-none">
        {/* Wood Fingerboard background */}
        <rect
          x={leftPad + (startFret === 0 ? fretW : 0)}
          y={topPad - 6}
          width={neckW - (startFret === 0 ? fretW : 0)}
          height={neckH + 12}
          rx={5}
          fill={boardFill}
          stroke="#3D3127"
          strokeWidth={1.2}
        />

        {/* Nut if fret 0 is visible */}
        {startFret === 0 && (
          <rect
            x={leftPad + fretW - 3}
            y={topPad - 6}
            width={5}
            height={neckH + 12}
            rx={1.5}
            fill="#EAE0CE"
          />
        )}

        {/* Fret wires & position inlays */}
        {Array.from({ length: numFrets }).map((_, i) => {
          const fretNum = startFret + i;
          const x = leftPad + (i + 1) * fretW;
          const cx = leftPad + (i + 0.5) * fretW;
          const hasInlay = FRET_MARKERS.includes(fretNum);
          return (
            <g key={`fb-fret-${fretNum}`}>
              {fretNum > 0 && (
                <line
                  x1={x}
                  y1={topPad - 6}
                  x2={x}
                  y2={topPad + neckH + 6}
                  stroke="#5E5146"
                  strokeWidth={1.5}
                />
              )}
              {hasInlay &&
                (fretNum === 12 ? (
                  <>
                    <circle cx={cx} cy={topPad + strGap * 1.5} r={4} fill="#504439" />
                    <circle cx={cx} cy={topPad + strGap * 3.5} r={4} fill="#504439" />
                  </>
                ) : (
                  <circle cx={cx} cy={topPad + neckH / 2} r={4.2} fill="#504439" />
                ))}
              <text
                x={cx}
                y={height - 5}
                textAnchor="middle"
                fontSize="10"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
                fill={hasInlay ? '#C9BEB0' : '#746A5F'}
              >
                {fretNum === 0 ? 'OPEN' : fretNum}
              </text>
            </g>
          );
        })}

        {/* 6 Strings (str 1 = high e at top .. str 6 = low E at bottom) */}
        {STRING_LABELS.map((lbl, idx) => {
          const strNum = (idx + 1) as 1 | 2 | 3 | 4 | 5 | 6;
          const y = topPad + idx * strGap;
          const sw = 1 + idx * 0.34;
          const isWound = idx >= 3;
          return (
            <g key={`fb-str-${strNum}`}>
              <text
                x={18}
                y={y + 3.5}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
                fill="#A79B8C"
              >
                {lbl}
              </text>
              <line
                x1={leftPad + (startFret === 0 ? fretW * 0.45 : 0)}
                y1={y}
                x2={leftPad + neckW}
                y2={y}
                stroke={isStrat ? (isWound ? '#B5AAA0' : '#DDD6CC') : isWound ? '#C9B89B' : '#EAE4DA'}
                strokeOpacity={0.78}
                strokeWidth={sw}
              />

              {/* Clickable fret hot-spots + active note glow */}
              {Array.from({ length: numFrets }).map((__, fi) => {
                const fretNum = startFret + fi;
                const cx = leftPad + (fi + 0.5) * fretW;
                const hit = activeMap.get(`${strNum}-${fretNum}`);
                return (
                  <g
                    key={`cell-${strNum}-${fretNum}`}
                    className="cursor-pointer"
                    onClick={() => onPluckString(strNum, fretNum)}
                  >
                    <rect
                      x={leftPad + fi * fretW}
                      y={y - strGap / 2}
                      width={fretW}
                      height={strGap}
                      fill="transparent"
                    />
                    {hit && (
                      <g>
                        <circle
                          cx={cx}
                          cy={y}
                          r={11.5}
                          fill={hit.finger === 'T' ? '#4CAF7A' : accent}
                          fillOpacity={0.28}
                        />
                        <circle
                          cx={cx}
                          cy={y}
                          r={8.5}
                          fill={hit.finger === 'T' ? '#4CAF7A' : accent}
                          stroke="#12100E"
                          strokeWidth={1.2}
                        />
                        <text
                          x={cx}
                          y={y + 3.4}
                          textAnchor="middle"
                          fontSize="9.5"
                          fontWeight="800"
                          fontFamily="JetBrains Mono, monospace"
                          fill="#12100E"
                        >
                          {hit.finger ?? fretNum}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  PlayCircle,
  Sparkles,
  Pin,
  PinOff,
  Sliders,
  Music,
  BookOpen,
  FileText,
  Plus,
  Minus,
  ChevronRight,
  Guitar,
  Music2,
  Clock,
} from 'lucide-react';
import { SectionStatus, Song, SongProgress, YouTubeResource } from '../types';
import { InteractiveScore } from './InteractiveScore';
import { YouTubeStage } from './YouTubeStage';
import { ChordDiagram } from './ChordDiagram';
import { getSongCompletionPct } from '../state/usePracticeStore';

interface PracticeStudioProps {
  song: Song;
  allSongs: Song[];
  progress: SongProgress;
  sheetDarkMode: boolean;
  initialSectionId?: string;
  onSelectSong: (id: string) => void;
  onToggleActive: () => void;
  onToggleEasyVoicings: () => void;
  onToggleSheetTheme: () => void;
  onUpdateSection: (
    sectionId: string,
    patch: Partial<{ status: SectionStatus; currentBpm: number; reps: number }>
  ) => void;
  onUpdateNotes: (notes: string) => void;
  onAddCustomVideo: (video: YouTubeResource) => void;
  onLogSession: (minutes: number, sectionName: string, note?: string) => void;
  onActiveSectionChange?: (sectionName: string) => void;
}

const STATUS_ORDER: SectionStatus[] = ['queued', 'learning', 'tempo', 'locked'];
const STATUS_META: Record<
  SectionStatus,
  { label: string; pill: string; iconColor: string }
> = {
  queued: { label: 'Up Next', pill: 'bg-[#26211C] text-[#9F9486]', iconColor: 'text-[#6F655B]' },
  learning: {
    label: 'Learning Slow',
    pill: 'bg-[#E89D3C]/18 text-[#F7C67E]',
    iconColor: 'text-[#E89D3C]',
  },
  tempo: {
    label: 'Clean at Tempo',
    pill: 'bg-[#3A84B8]/20 text-[#8FD0FF]',
    iconColor: 'text-[#72C0F8]',
  },
  locked: {
    label: 'Locked In',
    pill: 'bg-[#4CAF7A]/20 text-[#88E6B0]',
    iconColor: 'text-[#4CAF7A]',
  },
};

export const PracticeStudio: React.FC<PracticeStudioProps> = ({
  song,
  allSongs,
  progress,
  sheetDarkMode,
  initialSectionId,
  onSelectSong,
  onToggleActive,
  onToggleEasyVoicings,
  onToggleSheetTheme,
  onUpdateSection,
  onUpdateNotes,
  onAddCustomVideo,
  onLogSession,
  onActiveSectionChange,
}) => {
  const [studioTab, setStudioTab] = useState<'studio' | 'chords' | 'notes'>('studio');
  const [activeSectionId, setActiveSectionId] = useState<string>(
    initialSectionId ?? song.sections[0]?.id ?? ''
  );
  const [activePassageId, setActivePassageId] = useState<string>(song.passages[0]?.id ?? '');
  const [seekReq, setSeekReq] = useState<{ seconds: number; nonce: number } | null>(null);
  const [quickLogMins, setQuickLogMins] = useState(5);
  const [quickLogNote, setQuickLogNote] = useState('');
  const [loggedBanner, setLoggedBanner] = useState('');

  useEffect(() => {
    const targetSec =
      song.sections.find((s) => s.id === initialSectionId) ?? song.sections[0];
    setActiveSectionId(targetSec?.id ?? '');
    setActivePassageId(targetSec?.passageId ?? song.passages[0]?.id ?? '');
    onActiveSectionChange?.(targetSec?.name ?? 'Full Song');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [song.id, initialSectionId]);

  const activeSection =
    song.sections.find((s) => s.id === activeSectionId) ?? song.sections[0];
  const activeSecProg = progress.sections[activeSection?.id ?? ''] ?? {
    status: 'queued' as SectionStatus,
    currentBpm: Math.round((activeSection?.targetBpm ?? song.bpm) * 0.7),
    reps: 0,
  };

  const completionPct = getSongCompletionPct(song, progress);
  const isStrat = song.guitar === 'strat';

  const handleSelectSection = (secId: string) => {
    const sec = song.sections.find((s) => s.id === secId);
    if (!sec) return;
    setActiveSectionId(sec.id);
    onActiveSectionChange?.(sec.name);
    if (sec.passageId) setActivePassageId(sec.passageId);
    if (typeof sec.videoStartSec === 'number') {
      setSeekReq({ seconds: sec.videoStartSec, nonce: Date.now() });
    }
  };

  const handleManualLog = (e: React.FormEvent) => {
    e.preventDefault();
    onLogSession(quickLogMins, activeSection?.name ?? 'Practice', quickLogNote.trim() || undefined);
    setLoggedBanner(`Logged +${quickLogMins}m on ${activeSection?.name ?? song.title}!`);
    setQuickLogNote('');
    window.setTimeout(() => setLoggedBanner(''), 3000);
  };

  return (
    <div className="space-y-5">
      {/* SONG STUDIO HEADER */}
      <section className="rounded-2xl border border-[#2F2922] bg-[#181512] p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider ${
                  isStrat
                    ? 'bg-[#E89D3C]/18 text-[#F7C67E]'
                    : 'bg-[#D96B52]/20 text-[#F5A793]'
                }`}
              >
                {isStrat ? <Guitar className="h-3 w-3" /> : <Music2 className="h-3 w-3" />}
                {isStrat ? 'Stratocaster' : 'Nylon Acoustic'}
              </span>
              <span className="rounded-md bg-[#231F1B] px-2 py-0.5 text-[11px] font-medium text-[#BFB4A6]">
                {song.tierLabel}
              </span>
              <span className="font-mono text-xs text-[#9C9184]">
                Key {song.key} · Target {song.bpm} BPM · {progress.totalMinutes}m logged
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-baseline gap-3">
              <h1 className="font-display text-2xl font-semibold text-[#FAF5ED] sm:text-3xl">
                {song.title}
              </h1>
              <span className="text-sm text-[#A59A8C]">by {song.artist}</span>
            </div>

            {/* Progress bar */}
            <div className="mt-3 flex max-w-md items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#24201B]">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${completionPct}%`,
                    backgroundColor: isStrat ? '#E89D3C' : '#D96B52',
                  }}
                />
              </div>
              <span className="font-mono text-xs font-bold text-[#EFE8DC]">
                {completionPct}% complete
              </span>
            </div>
          </div>

          {/* Right controls: Switch Song + Easy Voicings + Pin */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={song.id}
              onChange={(e) => onSelectSong(e.target.value)}
              aria-label="Switch song"
              className="max-w-full sm:max-w-[260px] rounded-xl border border-[#342E27] bg-[#12100E] px-3 py-2 text-xs font-semibold text-[#EFE8DC] focus:border-[#E89D3C] focus:outline-none"
            >
              {allSongs.map((s) => (
                <option key={s.id} value={s.id}>
                  [{s.guitar === 'strat' ? 'Strat' : 'Nylon'}] {s.title} — {s.artist}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={onToggleEasyVoicings}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                progress.preferEasyVoicings
                  ? 'border-[#4CAF7A]/50 bg-[#4CAF7A]/14 text-[#8AE6B1]'
                  : 'border-[#332D26] bg-[#211D19] text-[#A89D8F]'
              }`}
              title="Swap tricky full barres for authentic Strat thumb-over / triad step-up voicings"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Easy Barres: {progress.preferEasyVoicings ? 'ON' : 'OFF'}
            </button>

            <button
              type="button"
              onClick={onToggleActive}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                progress.isActive
                  ? 'border-[#E89D3C]/50 bg-[#E89D3C]/15 text-[#FFE1B3]'
                  : 'border-[#332D26] bg-[#211D19] text-[#B5AA9C] hover:text-white'
              }`}
            >
              {progress.isActive ? <PinOff className="h-3.5 w-3.5" /> : <Pin className="h-3.5 w-3.5" />}
              {progress.isActive ? 'On Stand' : 'Pin Song'}
            </button>
          </div>
        </div>

        {/* STRATOCASTER 5-WAY PICKUP / NYLON RIG CHEAT STRIP */}
        <div className="mt-4 grid gap-3 rounded-xl border border-[#2C2721] bg-[#13110E] p-3.5 md:grid-cols-[auto_1fr_1fr]">
          {isStrat && song.rig.pickupPosition ? (
            <div className="flex items-center gap-3 border-b border-[#26211C] pb-3 md:border-b-0 md:border-r md:pb-0 md:pr-4">
              {/* Mini visual 5-way Strat pickup switch */}
              <div className="flex items-center gap-1 rounded-lg border border-[#322C25] bg-[#1D1A17] px-2 py-1.5">
                {[1, 2, 3, 4, 5].map((pos) => (
                  <div
                    key={pos}
                    title={`Position ${pos}`}
                    className={`flex h-6 w-5 items-center justify-center rounded font-mono text-[10px] font-bold ${
                      song.rig.pickupPosition === pos
                        ? 'bg-[#E89D3C] text-[#12100E] shadow-sm'
                        : 'bg-[#28231D] text-[#7D7368]'
                    }`}
                  >
                    {pos}
                  </div>
                ))}
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#E89D3C]">
                  Strat Switch
                </div>
                <div className="text-xs font-semibold text-[#F5EFE6]">
                  {song.rig.pickupLabel}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 border-b border-[#26211C] pb-3 md:border-b-0 md:border-r md:pb-0 md:pr-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D96B52]/20 text-[#F4A592]">
                <Sliders className="h-4 w-4" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#F4A592]">
                  Nylon Acoustic Setup
                </div>
                <div className="text-xs font-semibold text-[#F5EFE6]">{song.rig.tuning}</div>
              </div>
            </div>
          )}

          <div className="text-xs">
            <span className="font-semibold text-[#D6CBBC]">Tone / Feel: </span>
            <span className="text-[#A89D8F]">{song.rig.toneNotes}</span>
          </div>
          <div className="text-xs">
            <span className="font-semibold text-[#D6CBBC]">Right Hand: </span>
            <span className="text-[#A89D8F]">{song.rig.rightHandGuide}</span>
          </div>
        </div>

        {/* Studio Sub-Navigation Tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          {(
            [
              ['studio', 'Video, Sheet Music & Tab', Music],
              ['chords', `Chords (${song.chords.length}) & Full Song Roadmap`, BookOpen],
              ['notes', 'Notes & Quick Log', FileText],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setStudioTab(id)}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                studioTab === id
                  ? 'bg-[#E89D3C] text-[#14110E]'
                  : 'border border-[#2F2A24] bg-[#201C18] text-[#BFB4A6] hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* TAB 1: VIDEO + SECTION LADDER + INTERACTIVE ENGRAVED SHEET & TAB */}
      {studioTab === 'studio' && (
        <div className="space-y-5">
          {/* Top Split: YouTube Stage + Section-by-Section Progress Checklist */}
          <div className="grid gap-5 xl:grid-cols-[1.28fr_1fr]">
            <YouTubeStage
              videos={song.videos}
              customVideos={progress.customVideos}
              sections={song.sections}
              onAddCustomVideo={onAddCustomVideo}
              externalSeekRequest={seekReq}
            />

            {/* Section-by-Section Song Finisher Checklist */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#2D2822] bg-[#181512] p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-[#FAF5ED]">
                      Song Parts &amp; Tempo Ladder
                    </h2>
                    <p className="text-[11px] text-[#9D9285]">
                      Click any part to sync video + score. Bump BPM as each bar gets clean!
                    </p>
                  </div>
                </div>

                {/* 5-min Micro-Drill Callout */}
                <div className="mt-3 rounded-xl border border-[#E89D3C]/25 bg-[#E89D3C]/8 p-3 text-xs">
                  <div className="font-bold text-[#F7C67E]">Today&apos;s 5-Min Focus Tip</div>
                  <p className="mt-0.5 leading-relaxed text-[#D8CEBF]">{song.fiveMinDrill}</p>
                </div>

                {/* Sections List */}
                <div className="mt-3 space-y-2">
                  {song.sections.map((sec) => {
                    const secProg = progress.sections[sec.id] ?? {
                      status: 'queued' as SectionStatus,
                      currentBpm: Math.round(sec.targetBpm * 0.7),
                      reps: 0,
                    };
                    const meta = STATUS_META[secProg.status];
                    const isSelected = sec.id === activeSection?.id;
                    const nextStatus =
                      STATUS_ORDER[(STATUS_ORDER.indexOf(secProg.status) + 1) % STATUS_ORDER.length];
                    const bpmPct = Math.min(100, Math.round((secProg.currentBpm / sec.targetBpm) * 100));

                    return (
                      <div
                        key={sec.id}
                        className={`rounded-xl border p-3 transition ${
                          isSelected
                            ? 'border-[#E89D3C]/60 bg-[#211C16]'
                            : 'border-[#2B2620] bg-[#14110F] hover:border-[#40382F]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => handleSelectSection(sec.id)}
                            className="flex min-w-0 flex-1 items-start gap-2 text-left"
                          >
                            {secProg.status === 'locked' ? (
                              <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${meta.iconColor}`} />
                            ) : isSelected ? (
                              <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E89D3C]" />
                            ) : (
                              <Circle className={`mt-0.5 h-4 w-4 shrink-0 ${meta.iconColor}`} />
                            )}
                            <div className="min-w-0">
                              <div className="truncate text-xs font-bold text-[#FAF5ED]">
                                {sec.name}
                              </div>
                              <div className="mt-0.5 text-[11px] text-[#9E9386]">{sec.goal}</div>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onUpdateSection(sec.id, { status: nextStatus })
                            }
                            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold transition ${meta.pill}`}
                            title="Click to cycle status: Up Next -> Learning -> Clean at Tempo -> Locked In"
                          >
                            {meta.label}
                          </button>
                        </div>

                        {/* Tempo stepper + Rep counter */}
                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 pl-6">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateSection(sec.id, {
                                  currentBpm: Math.max(40, secProg.currentBpm - 5),
                                  status: secProg.status === 'queued' ? 'learning' : secProg.status,
                                })
                              }
                              className="flex h-6 w-6 items-center justify-center rounded border border-[#342E27] bg-[#1E1A17] text-[#C8BEB0] hover:border-[#E89D3C]"
                              title="-5 BPM"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="font-mono text-[11px] font-bold text-[#F5EFE6]">
                              {secProg.currentBpm}
                              <span className="font-normal text-[#8E8377]">/{sec.targetBpm} BPM</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                const bumped = Math.min(sec.targetBpm + 10, secProg.currentBpm + 5);
                                onUpdateSection(sec.id, {
                                  currentBpm: bumped,
                                  status:
                                    bumped >= sec.targetBpm
                                      ? 'tempo'
                                      : secProg.status === 'queued'
                                      ? 'learning'
                                      : secProg.status,
                                });
                              }}
                              className="flex h-6 w-6 items-center justify-center rounded border border-[#342E27] bg-[#1E1A17] text-[#C8BEB0] hover:border-[#4CAF7A] hover:text-[#88E6B0]"
                              title="+5 BPM Level Up!"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                            <span className="ml-1 font-mono text-[10px] text-[#E89D3C]">
                              {bpmPct}%
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              onUpdateSection(sec.id, {
                                reps: secProg.reps + 1,
                                status: secProg.status === 'queued' ? 'learning' : secProg.status,
                              })
                            }
                            className="rounded-md border border-[#342E27] bg-[#1D1A17] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#CFC5B7] hover:border-[#4CAF7A] hover:text-[#88E6B0]"
                          >
                            +1 Clean Rep ({secProg.reps})
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Chord Strip Preview */}
              <div className="mt-4 flex items-center justify-between border-t border-[#28231E] pt-3">
                <div className="flex flex-wrap gap-1">
                  {song.chords.slice(0, 6).map((c) => (
                    <span
                      key={c.name}
                      className="rounded bg-[#221E1A] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#E8DFD3]"
                    >
                      {c.name}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setStudioTab('chords')}
                  className="flex items-center gap-0.5 text-xs font-semibold text-[#E89D3C] hover:underline"
                >
                  Chords &amp; Full Map <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* FULL-WIDTH INTERACTIVE ENGRAVED SHEET MUSIC + TABLATURE + LIVE FRETBOARD */}
          <InteractiveScore
            passages={song.passages}
            guitar={song.guitar}
            sheetDarkMode={sheetDarkMode}
            onToggleSheetTheme={onToggleSheetTheme}
            activePassageId={activePassageId}
            onSelectPassage={setActivePassageId}
            externalBpm={activeSecProg.currentBpm}
            onBpmChange={(nextBpm) => {
              if (activeSection) {
                onUpdateSection(activeSection.id, { currentBpm: nextBpm });
              }
            }}
          />

          {/* Compact Chord Diagrams strip below sheet music for instant glance */}
          <section className="rounded-2xl border border-[#2D2822] bg-[#181512] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#FAF5ED]">
                  Quick Chord Reference (Click any box to hear)
                </h3>
                <p className="text-[11px] text-[#9E9386]">{song.barreSummary}</p>
              </div>
              <button
                type="button"
                onClick={onToggleEasyVoicings}
                className="rounded-lg border border-[#342E27] bg-[#211D19] px-3 py-1.5 text-[11px] font-semibold text-[#F7C67E] hover:border-[#E89D3C]"
              >
                {progress.preferEasyVoicings ? 'Showing Easy Step-Ups' : 'Showing Full Barres'}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {song.chords.map((chord) => (
                <ChordDiagram
                  key={chord.name}
                  chord={chord}
                  guitar={song.guitar}
                  preferEasy={progress.preferEasyVoicings}
                  compact
                />
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: DETAILED CHORDS + COMPLETE START-TO-FINISH ROADMAP */}
      {studioTab === 'chords' && (
        <div className="space-y-5">
          {/* Interactive Chord Grid */}
          <section className="rounded-2xl border border-[#2D2822] bg-[#181512] p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#FAF5ED]">
                  Chord Voicings &amp; Barre-Chord Bridge
                </h2>
                <p className="text-xs text-[#A3988A]">{song.barreSummary}</p>
              </div>
              <button
                type="button"
                onClick={onToggleEasyVoicings}
                className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  progress.preferEasyVoicings
                    ? 'border-[#4CAF7A]/50 bg-[#4CAF7A]/15 text-[#88E6B0]'
                    : 'border-[#332D26] bg-[#211D19] text-[#CFC5B7]'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                {progress.preferEasyVoicings
                  ? 'Easy No-Barre Step-Ups Active'
                  : 'Showing Full Studio Barres'}
              </button>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {song.chords.map((chord) => (
                <ChordDiagram
                  key={chord.name}
                  chord={chord}
                  guitar={song.guitar}
                  preferEasy={progress.preferEasyVoicings}
                />
              ))}
            </div>
          </section>

          {/* Complete Song Roadmap */}
          <section className="rounded-2xl border border-[#2D2822] bg-[#181512] p-5">
            <h2 className="font-display text-xl font-semibold text-[#FAF5ED]">
              Complete Song Roadmap (Bar 1 → Final Chord)
            </h2>
            <p className="mt-0.5 text-xs text-[#A3988A]">
              No more stopping after the intro — follow this structure from start to finish.
            </p>

            <div className="mt-4 space-y-3.5">
              {song.roadmap.map((block, idx) => (
                <div
                  key={block.label}
                  className="rounded-xl border border-[#2E2923] bg-[#13110E] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#E89D3C]/20 font-mono text-xs font-bold text-[#F7C67E]">
                        {idx + 1}
                      </span>
                      <h3 className="text-sm font-bold text-[#FAF5ED]">{block.label}</h3>
                    </div>
                    <span className="rounded-md bg-[#221E1A] px-2.5 py-1 font-mono text-[11px] text-[#D7CCBE]">
                      {block.pattern}
                    </span>
                  </div>

                  {/* Bar Grid */}
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {block.bars.map((barChord, bi) => (
                      <div
                        key={`${block.label}-${bi}`}
                        className="flex items-center justify-between rounded-lg border border-[#2B2620] bg-[#1A1714] px-3 py-2.5"
                      >
                        <span className="font-mono text-[10px] text-[#7D7368]">| {bi + 1}</span>
                        <span className="font-mono text-sm font-bold text-[#FAF5ED]">
                          {barChord}
                        </span>
                        <span className="font-mono text-[10px] text-[#7D7368]">|</span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-2.5 text-xs text-[#A99E90]">
                    <strong className="text-[#E89D3C]">Coach tip:</strong> {block.tip}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: PERSONAL NOTES, CUSTOM ASCII TAB & SESSION LOGGER */}
      {studioTab === 'notes' && (
        <div className="grid gap-5 lg:grid-cols-2">
          <section className="rounded-2xl border border-[#2D2822] bg-[#181512] p-5">
            <h2 className="font-display text-xl font-semibold text-[#FAF5ED]">
              My Song Notes &amp; Fingerings
            </h2>
            <p className="mt-0.5 text-xs text-[#9E9386]">
              Saved automatically in your browser — jot down tricky chord switches, amp settings, or
              reminders for next time you pick up the guitar.
            </p>
            <textarea
              rows={8}
              value={progress.notes}
              onChange={(e) => onUpdateNotes(e.target.value)}
              placeholder={`e.g. "Keep ring & pinky parked on fret 3 during Em7 -> G. Play at 54 BPM tomorrow before pushing to 60 BPM!"`}
              className="mt-3 w-full rounded-xl border border-[#302A24] bg-[#12100E] p-3.5 text-sm leading-relaxed text-[#F5EFE6] placeholder:text-[#73695E] focus:border-[#E89D3C] focus:outline-none"
            />

            {song.customAsciiTab && (
              <div className="mt-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#E89D3C]">
                  Saved Custom ASCII Tab
                </h3>
                <pre className="mt-2 overflow-x-auto rounded-xl border border-[#2F2A24] bg-[#12100E] p-3.5 font-mono text-xs leading-relaxed text-[#EFE8DC]">
                  {song.customAsciiTab}
                </pre>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-[#2D2822] bg-[#181512] p-5">
            <h2 className="font-display text-xl font-semibold text-[#FAF5ED]">
              Log a Practice Rep
            </h2>
            <p className="mt-0.5 text-xs text-[#9E9386]">
              Already jammed offline for 5 minutes? Bank it right here so your streak &amp; heatmap
              reflect every win.
            </p>

            <form onSubmit={handleManualLog} className="mt-4 space-y-4">
              <div>
                <span className="mb-1.5 block text-xs font-semibold text-[#CFC5B7]">
                  Minutes Played
                </span>
                <div className="flex flex-wrap gap-2">
                  {[3, 5, 10, 15, 20, 30].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setQuickLogMins(m)}
                      className={`rounded-xl px-3.5 py-2 font-mono text-xs font-bold transition ${
                        quickLogMins === m
                          ? 'bg-[#E89D3C] text-[#14110E]'
                          : 'border border-[#302A24] bg-[#14110F] text-[#BFB4A6] hover:text-white'
                      }`}
                    >
                      {m}m
                    </button>
                  ))}
                </div>
              </div>

              <label className="block text-xs font-semibold text-[#CFC5B7]">
                Quick Note (Optional)
                <input
                  type="text"
                  value={quickLogNote}
                  onChange={(e) => setQuickLogNote(e.target.value)}
                  placeholder="e.g. Finally nailed the B-15 bend cleanly!"
                  className="mt-1.5 w-full rounded-xl border border-[#302A24] bg-[#12100E] px-3.5 py-2.5 text-xs text-[#FAF5ED] placeholder:text-[#73695E] focus:border-[#E89D3C] focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-[#4CAF7A] px-4 py-2.5 text-xs font-bold text-[#11100E] transition hover:bg-[#5EC48D]"
              >
                <Clock className="h-4 w-4" />
                Save +{quickLogMins}m for {activeSection?.name ?? song.title}
              </button>

              {loggedBanner && (
                <div className="rounded-xl border border-[#4CAF7A]/40 bg-[#4CAF7A]/12 px-3.5 py-2.5 text-xs font-semibold text-[#8CE7B3]">
                  {loggedBanner}
                </div>
              )}
            </form>
          </section>
        </div>
      )}
    </div>
  );
};

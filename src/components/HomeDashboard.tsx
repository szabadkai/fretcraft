import React, { useState } from 'react';
import {
  Flame,
  Play,
  Sparkles,
  Clock,
  CheckCircle2,
  ArrowRight,
  Guitar,
  Trophy,
  Plus,
  Music2,
} from 'lucide-react';
import { BarreMilestoneLevel, GuitarType, Song, SongProgress } from '../types';
import { BARRE_LADDER_ITEMS } from '../data/chords';
import { getSongCompletionPct } from '../state/usePracticeStore';

interface HomeDashboardProps {
  allSongs: Song[];
  getProgress: (song: Song) => SongProgress;
  stats: {
    todayMinutes: number;
    totalMinutes: number;
    stratMinutes: number;
    nylonMinutes: number;
    streak: number;
    lockedSections: number;
    songsFinished: number;
  };
  dailyGoalMinutes: number;
  barreMilestones: Record<string, { level: BarreMilestoneLevel; cleanSwitchCount: number }>;
  onLaunchQuickSession: (song: Song, sectionId: string, minutes: number) => void;
  onOpenSong: (song: Song) => void;
  onGoToLibrary: () => void;
  onUpdateBarre: (id: string, level: BarreMilestoneLevel, addSwitches?: number) => void;
}

const LEVEL_CYCLE: BarreMilestoneLevel[] = ['not-started', 'partial', 'clean', 'fast-switch'];
const LEVEL_LABELS: Record<BarreMilestoneLevel, { text: string; cls: string }> = {
  'not-started': { text: 'Not Started', cls: 'bg-[#26221D] text-[#9A8F82]' },
  partial: { text: 'Partial / Step-Up', cls: 'bg-[#E89D3C]/18 text-[#F7C67E]' },
  clean: { text: 'Clean Ring', cls: 'bg-[#4CAF7A]/18 text-[#88E6B0]' },
  'fast-switch': { text: 'Fast Switch', cls: 'bg-[#4CAF7A] text-[#11100E]' },
};

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  allSongs,
  getProgress,
  stats,
  dailyGoalMinutes,
  barreMilestones,
  onLaunchQuickSession,
  onOpenSong,
  onGoToLibrary,
  onUpdateBarre,
}) => {
  const [pickedGuitar, setPickedGuitar] = useState<GuitarType>('strat');
  const [pickedMinutes, setPickedMinutes] = useState<number>(5);

  const activeSongs = allSongs.filter((s) => getProgress(s).isActive);

  // Pick the best ready-to-play song for the chosen guitar
  const recommendedSong =
    activeSongs.find((s) => s.guitar === pickedGuitar) ??
    allSongs.find((s) => s.guitar === pickedGuitar && s.tier === 1) ??
    allSongs[0];

  const recProgress = getProgress(recommendedSong);
  const nextSection =
    recommendedSong.sections.find((sec) => {
      const st = recProgress.sections[sec.id]?.status;
      return st !== 'locked';
    }) ?? recommendedSong.sections[0];

  const nextSecProg = recProgress.sections[nextSection.id];
  const goalPct = Math.min(100, Math.round((stats.todayMinutes / Math.max(1, dailyGoalMinutes)) * 100));

  return (
    <div className="space-y-6">
      {/* HERO: ZERO-FRICTION 5-MINUTE PICK-UP LAUNCHER */}
      <section className="relative overflow-hidden rounded-3xl border border-[#342D25] bg-gradient-to-br from-[#1C1814] via-[#171411] to-[#13110E] p-6 sm:p-7">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl transition-colors duration-500"
          style={{
            background:
              pickedGuitar === 'strat'
                ? 'radial-gradient(circle, rgba(232,157,60,0.22) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(217,107,82,0.22) 0%, transparent 70%)',
          }}
        />

        <div className="relative grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E89D3C]/30 bg-[#E89D3C]/10 px-3 py-1 text-[11px] font-semibold text-[#F7C67E]">
              <Sparkles className="h-3.5 w-3.5" />
              Zero-Friction Practice · Break the 20-Year Plateau
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#FAF5ED] sm:text-4xl">
              Pick up a guitar for 5 minutes.
              <span className="block text-[#E89D3C]">Finish real songs, bar by bar.</span>
            </h1>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#B4A99B]">
              No more endlessly scrolling tabs or abandoning songs after the intro riff. Tell me which
              guitar is in your hands and how many minutes you have — I&apos;ll queue your exact next
              section, YouTube timestamp, sheet music, and saved tempo.
            </p>

            {/* Step 1: Guitar Selector + Time Selector */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-xl border border-[#312B24] bg-[#12100E] p-1">
                <button
                  type="button"
                  onClick={() => setPickedGuitar('strat')}
                  className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                    pickedGuitar === 'strat'
                      ? 'bg-[#E89D3C] text-[#14110E] shadow-sm'
                      : 'text-[#B5AA9C] hover:text-white'
                  }`}
                >
                  <Guitar className="h-3.5 w-3.5" />
                  Electric Strat
                </button>
                <button
                  type="button"
                  onClick={() => setPickedGuitar('nylon')}
                  className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                    pickedGuitar === 'nylon'
                      ? 'bg-[#D96B52] text-white shadow-sm'
                      : 'text-[#B5AA9C] hover:text-white'
                  }`}
                >
                  <Music2 className="h-3.5 w-3.5" />
                  Nylon Acoustic
                </button>
              </div>

              <div className="inline-flex items-center gap-1 rounded-xl border border-[#312B24] bg-[#12100E] p-1">
                {[3, 5, 10, 15].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setPickedMinutes(mins)}
                    className={`rounded-lg px-2.5 py-2 font-mono text-xs font-bold transition ${
                      pickedMinutes === mins
                        ? 'bg-[#2E2821] text-[#FFE2B6] ring-1 ring-[#E89D3C]/50'
                        : 'text-[#9A8F82] hover:text-white'
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Queued Micro-Session Preview Card */}
          <div className="rounded-2xl border border-[#352E26] bg-[#13110E]/90 p-5 shadow-xl">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider ${
                  pickedGuitar === 'strat'
                    ? 'bg-[#E89D3C]/18 text-[#F7C67E]'
                    : 'bg-[#D96B52]/20 text-[#F6A692]'
                }`}
              >
                Ready on your {pickedGuitar === 'strat' ? 'Stratocaster' : 'Nylon Acoustic'}
              </span>
              <span className="font-mono text-xs text-[#9C9184]">
                {pickedMinutes} min session
              </span>
            </div>

            <div className="mt-3">
              <div className="font-display text-2xl font-semibold text-[#FAF5ED]">
                {recommendedSong.title}
              </div>
              <div className="text-xs text-[#A99E90]">
                {recommendedSong.artist} · {recommendedSong.tierLabel} · Key of {recommendedSong.key}
              </div>
            </div>

            <div className="mt-4 space-y-2 rounded-xl border border-[#2A251F] bg-[#1A1714] p-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#EAE2D6]">Up Next: {nextSection.name}</span>
                <span className="font-mono text-[11px] font-bold text-[#E89D3C]">
                  {nextSecProg?.currentBpm ?? Math.round(nextSection.targetBpm * 0.7)} / {nextSection.targetBpm} BPM
                </span>
              </div>
              <p className="leading-relaxed text-[#B2A799]">{recommendedSong.fiveMinDrill}</p>
              {recommendedSong.rig.pickupLabel ? (
                <div className="pt-1 font-mono text-[11px] text-[#E89D3C]">
                  Strat Switch: {recommendedSong.rig.pickupLabel}
                </div>
              ) : (
                <div className="pt-1 font-mono text-[11px] text-[#E89882]">
                  Nylon Cue: {recommendedSong.rig.rightHandGuide.slice(0, 72)}...
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onLaunchQuickSession(recommendedSong, nextSection.id, pickedMinutes)}
              className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${
                pickedGuitar === 'strat'
                  ? 'bg-[#E89D3C] text-[#14110E] hover:bg-[#F3AC4E]'
                  : 'bg-[#D96B52] text-white hover:bg-[#E47A61]'
              }`}
            >
              <Play className="h-4 w-4 fill-current" />
              Start {pickedMinutes}-Minute Session Now
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* MOMENTUM KPI STRIP */}
      <section className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#2C2721] bg-[#181512] p-4">
          <div className="flex items-center justify-between text-xs text-[#A3988A]">
            <span>Today&apos;s Micro-Goal</span>
            <Clock className="h-4 w-4 text-[#E89D3C]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-bold text-[#FAF5ED]">{stats.todayMinutes}m</span>
            <span className="font-mono text-xs text-[#8E8377]">/ {dailyGoalMinutes}m goal</span>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#26211C]">
            <div
              className="h-full rounded-full bg-[#4CAF7A] transition-all"
              style={{ width: `${goalPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-[#2C2721] bg-[#181512] p-4">
          <div className="flex items-center justify-between text-xs text-[#A3988A]">
            <span>Practice Streak</span>
            <Flame className="h-4 w-4 text-[#D96B52]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-bold text-[#FAF5ED]">{stats.streak}</span>
            <span className="text-xs text-[#8E8377]">{stats.streak === 1 ? 'day' : 'days'}</span>
          </div>
          <p className="mt-1.5 text-[11px] text-[#94897C]">
            Even a 3-minute riff session keeps the chain alive.
          </p>
        </div>

        <div className="rounded-2xl border border-[#2C2721] bg-[#181512] p-4">
          <div className="flex items-center justify-between text-xs text-[#A3988A]">
            <span>Strat vs Nylon Split</span>
            <Guitar className="h-4 w-4 text-[#E89D3C]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-bold text-[#FAF5ED]">{stats.totalMinutes}m</span>
            <span className="text-xs text-[#8E8377]">logged total</span>
          </div>
          <div className="mt-1.5 flex items-center gap-3 font-mono text-[11px]">
            <span className="text-[#E89D3C]">Strat {stats.stratMinutes}m</span>
            <span className="text-[#D96B52]">Nylon {stats.nylonMinutes}m</span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#2C2721] bg-[#181512] p-4">
          <div className="flex items-center justify-between text-xs text-[#A3988A]">
            <span>Song Parts Locked</span>
            <Trophy className="h-4 w-4 text-[#4CAF7A]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-bold text-[#FAF5ED]">{stats.lockedSections}</span>
            <span className="text-xs text-[#8E8377]">sections · {stats.songsFinished} full songs</span>
          </div>
          <p className="mt-1.5 text-[11px] text-[#94897C]">
            Chunking songs into sections is how you actually finish them.
          </p>
        </div>
      </section>

      {/* TWO-COLUMN: ACTIVE SONGS ON YOUR STAND + BARRE-CHORD CONFIDENCE LADDER */}
      <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        {/* Currently On Your Stand */}
        <section className="rounded-2xl border border-[#2C2721] bg-[#181512] p-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#FAF5ED]">
                On Your Guitar Stand
              </h2>
              <p className="text-xs text-[#A09587]">
                Keep 1 Strat + 1 Nylon song active so you always finish what you start.
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToLibrary}
              className="flex items-center gap-1 rounded-xl border border-[#342E27] bg-[#211D19] px-3 py-1.5 text-xs font-semibold text-[#E8DFD3] transition hover:border-[#E89D3C]"
            >
              Browse All 13+ Songs <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {activeSongs.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#342E27] p-6 text-center text-xs text-[#9C9184]">
                No songs pinned yet — open the Song Ladder to pin your first Strat &amp; Nylon song!
              </div>
            ) : (
              activeSongs.map((song) => {
                const prog = getProgress(song);
                const pct = getSongCompletionPct(song, prog);
                const isStrat = song.guitar === 'strat';
                return (
                  <div
                    key={song.id}
                    className="group rounded-xl border border-[#2E2923] bg-[#14110F] p-4 transition hover:border-[#4A4136]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                              isStrat
                                ? 'bg-[#E89D3C]/16 text-[#F7C67E]'
                                : 'bg-[#D96B52]/18 text-[#F5A793]'
                            }`}
                          >
                            {isStrat ? 'Strat' : 'Nylon'}
                          </span>
                          <span className="text-[11px] text-[#9A8F82]">{song.tierLabel}</span>
                        </div>
                        <h3 className="mt-1 font-display text-lg font-semibold text-[#FAF5ED]">
                          {song.title}{' '}
                          <span className="font-sans text-xs font-normal text-[#9F9486]">
                            — {song.artist}
                          </span>
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenSong(song)}
                        className="flex items-center gap-1.5 rounded-lg bg-[#25201B] px-3 py-1.5 text-xs font-bold text-[#F5EFE6] transition hover:bg-[#E89D3C] hover:text-[#14110E]"
                      >
                        Practice <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Section Chips */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {song.sections.map((sec) => {
                        const st = prog.sections[sec.id]?.status ?? 'queued';
                        return (
                          <span
                            key={sec.id}
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10.5px] font-medium ${
                              st === 'locked'
                                ? 'bg-[#4CAF7A]/18 text-[#88E6B0]'
                                : st === 'tempo'
                                ? 'bg-[#E89D3C]/18 text-[#F7C67E]'
                                : st === 'learning'
                                ? 'bg-[#312B24] text-[#EAE2D6]'
                                : 'bg-[#1D1A17] text-[#7E7469]'
                            }`}
                          >
                            {st === 'locked' && <CheckCircle2 className="h-2.5 w-2.5" />}
                            {sec.name}
                          </span>
                        );
                      })}
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-3 flex items-center gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#24201B]">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: isStrat ? '#E89D3C' : '#D96B52',
                          }}
                        />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#C2B7A9]">
                        {pct}% · {prog.totalMinutes}m
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Barre-Chord Confidence Ladder */}
        <section className="rounded-2xl border border-[#2C2721] bg-[#181512] p-5">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#FAF5ED]">
              Barre-Chord Bridge
            </h2>
            <p className="text-xs text-[#A09587]">
              Never let F or Bm stall a song again. Use Easy Step-Ups while banking 1-minute clean
              switches here.
            </p>
          </div>

          <div className="mt-4 space-y-2.5">
            {BARRE_LADDER_ITEMS.map((item) => {
              const cur = barreMilestones[item.id] ?? {
                level: 'not-started' as BarreMilestoneLevel,
                cleanSwitchCount: 0,
              };
              const badge = LEVEL_LABELS[cur.level];
              const nextLevel =
                LEVEL_CYCLE[(LEVEL_CYCLE.indexOf(cur.level) + 1) % LEVEL_CYCLE.length];

              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#2E2923] bg-[#14110F] p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-[#F5EFE6]">{item.name}</div>
                      <div className="font-mono text-[10.5px] text-[#E89D3C]">{item.shape}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onUpdateBarre(item.id, nextLevel, 0)}
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold transition ${badge.cls}`}
                      title="Click to advance mastery stage"
                    >
                      {badge.text}
                    </button>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#A3988A]">{item.drill}</p>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="text-[10.5px] text-[#84796D]">
                      Unlocks: <strong className="text-[#CFC5B7]">{item.unlocksSongs.join(', ')}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateBarre(
                          item.id,
                          cur.level === 'not-started' ? 'partial' : cur.level,
                          5
                        )
                      }
                      className="flex items-center gap-1 rounded-md border border-[#342E27] bg-[#211D19] px-2 py-1 font-mono text-[10.5px] font-bold text-[#E6DDD0] transition hover:border-[#4CAF7A] hover:text-[#88E6B0]"
                    >
                      <Plus className="h-3 w-3" />5 clean ({cur.cleanSwitchCount})
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

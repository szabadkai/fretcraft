import React, { useMemo, useState } from 'react';
import {
  Search,
  Pin,
  PinOff,
  ArrowRight,
  Plus,
  ShieldCheck,
  Sparkles,
  Flame,
  Guitar,
  Music2,
} from 'lucide-react';
import { BarreLevel, DifficultyTier, GuitarType, Song, SongProgress } from '../types';
import { getSongCompletionPct } from '../state/usePracticeStore';

interface SongLibraryProps {
  allSongs: Song[];
  getProgress: (song: Song) => SongProgress;
  onOpenSong: (song: Song) => void;
  onToggleActive: (song: Song) => void;
  onOpenAddModal: () => void;
}

const TIER_INFO: Record<DifficultyTier, { title: string; subtitle: string }> = {
  1: {
    title: 'Tier 1 · Instant Wins (Finish Full Songs This Week)',
    subtitle: 'Zero barre chords, huge classic-rock & soul payoff on both Strat and Nylon.',
  },
  2: {
    title: 'Tier 2 · Iconic Strat Grooves & Nylon Fingerstyle',
    subtitle: 'Signature riffs, expressive chords, and gentle no-barre step-up options.',
  },
  3: {
    title: 'Tier 3 · Funk Pocket, Nylon Classics & Barre Graduation',
    subtitle: 'Funk string-muting, Clapton nylon fingerstyle, and Knopfler Position-2 Strat.',
  },
  4: {
    title: 'Tier 4 · Strat Boss Level Milestone',
    subtitle: 'Hendrix thumb-over chord melody broken into 2-bar LEGO chunks.',
  },
};

export const SongLibrary: React.FC<SongLibraryProps> = ({
  allSongs,
  getProgress,
  onOpenSong,
  onToggleActive,
  onOpenAddModal,
}) => {
  const [guitarFilter, setGuitarFilter] = useState<'all' | GuitarType>('all');
  const [barreFilter, setBarreFilter] = useState<'all' | BarreLevel>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allSongs.filter((song) => {
      if (guitarFilter !== 'all' && song.guitar !== guitarFilter && song.alsoWorksOn !== guitarFilter) {
        return false;
      }
      if (barreFilter !== 'all' && song.barreLevel !== barreFilter) return false;
      if (
        q &&
        !song.title.toLowerCase().includes(q) &&
        !song.artist.toLowerCase().includes(q) &&
        !song.genre.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [allSongs, guitarFilter, barreFilter, search]);

  const tiers: DifficultyTier[] = [1, 2, 3, 4];

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="rounded-2xl border border-[#2D2822] bg-[#181512] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold text-[#FAF5ED] sm:text-3xl">
              Your Song Ladder
            </h1>
            <p className="mt-0.5 text-xs text-[#A79C8E]">
              Curated Classic Rock, Blues &amp; Funk repertoire calibrated for your Stratocaster and
              Nylon Acoustic — with verified YouTube lessons, sheet music, tabs, and Easy Voicings.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAddModal}
            className="flex items-center gap-1.5 rounded-xl bg-[#E89D3C] px-4 py-2.5 text-xs font-bold text-[#14110E] transition hover:bg-[#F3AC4E]"
          >
            <Plus className="h-4 w-4" />
            Add Custom Song
          </button>
        </div>

        {/* Filters */}
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#857A6E]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Pink Floyd, Clapton, Hendrix, RHCP, Dire Straits..."
              className="w-full rounded-xl border border-[#302A24] bg-[#13110E] py-2 pl-9 pr-3 text-xs text-[#F5EFE6] placeholder:text-[#756B60] focus:border-[#E89D3C] focus:outline-none"
            />
          </div>

          {/* Guitar Filter */}
          <div className="inline-flex rounded-xl border border-[#302A24] bg-[#13110E] p-1">
            {(
              [
                ['all', 'All Guitars'],
                ['strat', 'Strat'],
                ['nylon', 'Nylon'],
              ] as const
            ).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                onClick={() => setGuitarFilter(val)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  guitarFilter === val
                    ? 'bg-[#2D2720] text-[#FFE1B3]'
                    : 'text-[#9B9083] hover:text-white'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          {/* Barre Level Filter */}
          <div className="inline-flex rounded-xl border border-[#302A24] bg-[#13110E] p-1">
            {(
              [
                ['all', 'All Chords'],
                ['none', 'Zero Barres'],
                ['step-up', 'Easy Step-Up'],
                ['full', 'Barre Focus'],
              ] as const
            ).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                onClick={() => setBarreFilter(val)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  barreFilter === val
                    ? 'bg-[#2D2720] text-[#FFE1B3]'
                    : 'text-[#9B9083] hover:text-white'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grouped Tier Sections */}
      {tiers.map((tier) => {
        const tierSongs = filtered.filter((s) => s.tier === tier);
        if (tierSongs.length === 0) return null;
        return (
          <section key={tier} className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#FAF5ED]">
                  {TIER_INFO[tier].title}
                </h2>
                <p className="text-xs text-[#9D9285]">{TIER_INFO[tier].subtitle}</p>
              </div>
              <span className="font-mono text-[11px] text-[#7D7368]">
                {tierSongs.length} {tierSongs.length === 1 ? 'song' : 'songs'}
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {tierSongs.map((song) => {
                const prog = getProgress(song);
                const pct = getSongCompletionPct(song, prog);
                const isStrat = song.guitar === 'strat';

                return (
                  <article
                    key={song.id}
                    className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                      prog.isActive
                        ? 'border-[#E89D3C]/45 bg-[#1B1713]'
                        : 'border-[#2D2822] bg-[#171411] hover:border-[#443C33]'
                    }`}
                  >
                    <div>
                      {/* Top badges */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wider ${
                              isStrat
                                ? 'bg-[#E89D3C]/16 text-[#F7C67E]'
                                : 'bg-[#D96B52]/18 text-[#F5A793]'
                            }`}
                          >
                            {isStrat ? <Guitar className="h-3 w-3" /> : <Music2 className="h-3 w-3" />}
                            {isStrat ? 'Strat' : 'Nylon'}
                          </span>

                          {song.barreLevel === 'none' ? (
                            <span className="inline-flex items-center gap-1 rounded-md bg-[#4CAF7A]/15 px-2 py-0.5 text-[10.5px] font-semibold text-[#88E6B0]">
                              <ShieldCheck className="h-3 w-3" /> Zero Barres
                            </span>
                          ) : song.barreLevel === 'step-up' ? (
                            <span className="inline-flex items-center gap-1 rounded-md bg-[#E89D3C]/12 px-2 py-0.5 text-[10.5px] font-semibold text-[#F6C47B]">
                              <Sparkles className="h-3 w-3" /> Easy Step-Up Ready
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-md bg-[#D96B52]/15 px-2 py-0.5 text-[10.5px] font-semibold text-[#F4A592]">
                              <Flame className="h-3 w-3" /> Barre Graduation
                            </span>
                          )}

                          {song.isCustom && (
                            <span className="rounded-md bg-[#2F2A24] px-2 py-0.5 text-[10px] font-semibold text-[#D6CBBC]">
                              Custom
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleActive(song)}
                          className={`flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold transition ${
                            prog.isActive
                              ? 'border-[#E89D3C]/50 bg-[#E89D3C]/15 text-[#FFE1B3]'
                              : 'border-[#302A24] bg-[#201C18] text-[#9E9386] hover:text-white'
                          }`}
                          title={prog.isActive ? 'Unpin from your active stand' : 'Pin to your active stand'}
                        >
                          {prog.isActive ? <PinOff className="h-3 w-3" /> : <Pin className="h-3 w-3" />}
                          {prog.isActive ? 'On Stand' : 'Pin'}
                        </button>
                      </div>

                      {/* Song title & metadata */}
                      <div className="mt-3">
                        <h3 className="font-display text-xl font-semibold text-[#FAF5ED]">
                          {song.title}
                        </h3>
                        <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[#A3988A]">
                          <span className="font-semibold text-[#D7CCBE]">{song.artist}</span>
                          <span>·</span>
                          <span>{song.genre}</span>
                          <span>·</span>
                          <span className="font-mono text-[11px]">
                            Key {song.key} · {song.bpm} BPM
                          </span>
                        </div>
                      </div>

                      <p className="mt-2.5 text-xs leading-relaxed text-[#B4A99B]">
                        {song.whyThisSong}
                      </p>

                      {/* Chord preview pills */}
                      <div className="mt-3 flex flex-wrap items-center gap-1">
                        {song.chords.slice(0, 7).map((c) => (
                          <span
                            key={c.name}
                            className="rounded border border-[#2E2923] bg-[#12100E] px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#D7CCBE]"
                          >
                            {c.name}
                          </span>
                        ))}
                        {song.chords.length > 7 && (
                          <span className="font-mono text-[10.5px] text-[#8E8377]">
                            +{song.chords.length - 7}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Footer progress + CTA */}
                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#28231E] pt-3.5">
                      <div className="flex flex-1 items-center gap-2.5">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#24201B]">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${pct}%`,
                              backgroundColor: isStrat ? '#E89D3C' : '#D96B52',
                            }}
                          />
                        </div>
                        <span className="font-mono text-[11px] text-[#A4998B]">
                          {pct}% · {song.videos.length} video{song.videos.length === 1 ? '' : 's'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenSong(song)}
                        className="flex items-center gap-1.5 rounded-xl bg-[#27221D] px-3.5 py-2 text-xs font-bold text-[#FAF5ED] transition hover:bg-[#E89D3C] hover:text-[#14110E]"
                      >
                        Open Studio <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[#342E27] p-10 text-center">
          <p className="text-sm text-[#B4A99B]">No songs matched that filter.</p>
          <button
            type="button"
            onClick={() => {
              setGuitarFilter('all');
              setBarreFilter('all');
              setSearch('');
            }}
            className="mt-3 rounded-lg border border-[#3B342C] px-3 py-1.5 text-xs font-semibold text-[#E89D3C] hover:bg-[#221E1A]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};

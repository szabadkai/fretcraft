import React, { useState } from 'react';
import { X, Plus, Video } from 'lucide-react';
import { ChordVoicing, DifficultyTier, GuitarType, Song } from '../types';
import { CHORDS } from '../data/chords';
import { extractYouTubeId } from '../utils/musicTheory';

interface AddCustomSongModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (song: Song) => void;
}

export const AddCustomSongModal: React.FC<AddCustomSongModalProps> = ({
  open,
  onClose,
  onCreate,
}) => {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [guitar, setGuitar] = useState<GuitarType>('strat');
  const [tier, setTier] = useState<DifficultyTier>(2);
  const [key, setKey] = useState('Am');
  const [bpm, setBpm] = useState(90);
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [chordsInput, setChordsInput] = useState('Am, C, G, D');
  const [asciiTab, setAsciiTab] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !artist.trim()) {
      setError('Enter both a song title and artist name.');
      return;
    }

    const ytId = youtubeUrl.trim() ? extractYouTubeId(youtubeUrl) : null;
    if (youtubeUrl.trim() && !ytId) {
      setError('That YouTube link looks invalid — paste a full youtube.com or youtu.be link.');
      return;
    }

    const matchedChords: ChordVoicing[] = chordsInput
      .split(/[,\s]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((name) => {
        const direct = CHORDS[name];
        if (direct) return direct;
        const ciKey = Object.keys(CHORDS).find((k) => k.toLowerCase() === name.toLowerCase());
        if (ciKey) return CHORDS[ciKey];
        return {
          name,
          frets: ['x', 0, 2, 2, 1, 0],
          tip: 'Custom chord — check the embedded lesson for exact voicing.',
        };
      });

    const songId = `custom-${Date.now()}`;
    const newSong: Song = {
      id: songId,
      title: title.trim(),
      artist: artist.trim(),
      year: new Date().getFullYear(),
      guitar,
      tier,
      tierLabel: `Tier ${tier} · Custom Song`,
      genre: 'Personal Repertoire',
      key: key.trim() || 'Am',
      bpm: Math.max(40, Math.min(200, bpm)),
      barreLevel: matchedChords.some((c) => c.isBarre) ? 'step-up' : 'none',
      barreSummary: matchedChords.some((c) => c.isBarre)
        ? 'Contains barre chords — Easy Step-Up diagrams available!'
        : 'Open / custom chord shapes.',
      whyThisSong: 'Added to your personal practice repertoire.',
      fiveMinDrill: 'Loop the main riff or chorus at 75% tempo for 5 focused minutes.',
      rig: {
        pickupPosition: guitar === 'strat' ? 5 : undefined,
        pickupLabel: guitar === 'strat' ? 'Pos 5 — Neck Pickup' : undefined,
        toneNotes:
          guitar === 'strat'
            ? 'Clean to light overdrive — dial to match the track.'
            : 'Warm natural nylon fingerpicking or relaxed thumb strum.',
        rightHandGuide: 'Start slow and relaxed with steady rhythm.',
        tuning: 'Standard (E A D G B E)',
      },
      videos: ytId
        ? [
            {
              id: `yt-${songId}`,
              label: 'YouTube Lesson / Track',
              instructor: 'YouTube',
              videoId: ytId,
              focus: 'User-linked lesson or backing track',
            },
          ]
        : [],
      chords: matchedChords.length > 0 ? matchedChords : [CHORDS.Am, CHORDS.G, CHORDS.C, CHORDS.D],
      passages: [
        {
          id: `${songId}-groove`,
          title: 'Starter Chord Groove',
          sectionId: 'main-riff',
          bpm: Math.max(40, Math.min(200, bpm)),
          timeSignature: [4, 4],
          keySignature: key.trim() || 'Am',
          feel: 'straight',
          rightHandCue: 'Steady quarter-note pulse — use the YouTube video + custom tab below',
          coachingTip: 'Practice cleanly at 70% speed before bumping +5 BPM.',
          bars: (matchedChords.length > 0 ? matchedChords.slice(0, 4) : [CHORDS.Am, CHORDS.C, CHORDS.G, CHORDS.D]).map(
            (c) => {
              const firstPlayedIdx = c.frets.findIndex((f) => typeof f === 'number');
              const rootStr = (6 - Math.max(0, firstPlayedIdx)) as 1 | 2 | 3 | 4 | 5 | 6;
              const rootFret = (typeof c.frets[firstPlayedIdx] === 'number' ? c.frets[firstPlayedIdx] : 0) as number;
              const chordNotes = c.frets
                .map((f, idx) =>
                  typeof f === 'number'
                    ? { str: (6 - idx) as 1 | 2 | 3 | 4 | 5 | 6, fret: f }
                    : null
                )
                .filter((x): x is { str: 1 | 2 | 3 | 4 | 5 | 6; fret: number } => x !== null);
              return {
                chord: c.name,
                events: [
                  { duration: 1, notes: [{ str: rootStr, fret: rootFret, rh: 'D' }], cue: '1' },
                  { duration: 1, notes: chordNotes.slice(0, 4), cue: '2' },
                  { duration: 1, notes: chordNotes.slice(0, 4), cue: '3' },
                  { duration: 1, notes: chordNotes.slice(-3), cue: '4' },
                ],
              };
            }
          ),
        },
      ],
      roadmap: [
        {
          label: 'Main Progression',
          bars: matchedChords.map((c) => c.name),
          pattern: 'Follow your custom tab or embedded YouTube lesson',
          tip: 'Break the song into 4-bar chunks and log each section as you lock it in.',
        },
      ],
      sections: [
        { id: 'main-riff', name: 'Intro / Main Riff', goal: 'Clean phrasing at 75% tempo', targetBpm: bpm, passageId: `${songId}-groove` },
        { id: 'verse', name: 'Verse', goal: 'Steady chord changes with zero pauses', targetBpm: bpm },
        { id: 'chorus', name: 'Chorus / Bridge', goal: 'Smooth transitions and confident rhythm', targetBpm: bpm },
        { id: 'full-run', name: 'Full Song Run-Through', goal: 'Play start to finish without stopping', targetBpm: bpm },
      ],
      customAsciiTab: asciiTab.trim() || undefined,
      isCustom: true,
    };

    onCreate(newSong);
    setTitle('');
    setArtist('');
    setYoutubeUrl('');
    setAsciiTab('');
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#352E26] bg-[#171411] p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#FAF5ED]">
              Add a Song to Learn
            </h2>
            <p className="text-xs text-[#9E9386]">
              Paste any YouTube lesson, chord list, and optional ASCII tab — saved automatically.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#302A24] text-[#A29789] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-[#CFC5B7]">
              Song Title *
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Comfortably Numb"
                className="mt-1 w-full rounded-xl border border-[#312B24] bg-[#12100E] px-3 py-2 text-xs text-[#FAF5ED] focus:border-[#E89D3C] focus:outline-none"
              />
            </label>
            <label className="block text-xs font-semibold text-[#CFC5B7]">
              Artist *
              <input
                type="text"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder="e.g. Pink Floyd"
                className="mt-1 w-full rounded-xl border border-[#312B24] bg-[#12100E] px-3 py-2 text-xs text-[#FAF5ED] focus:border-[#E89D3C] focus:outline-none"
              />
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <label className="block text-xs font-semibold text-[#CFC5B7]">
              Guitar
              <select
                value={guitar}
                onChange={(e) => setGuitar(e.target.value as GuitarType)}
                className="mt-1 w-full rounded-xl border border-[#312B24] bg-[#12100E] px-2.5 py-2 text-xs text-[#FAF5ED] focus:border-[#E89D3C] focus:outline-none"
              >
                <option value="strat">Electric Strat</option>
                <option value="nylon">Nylon Acoustic</option>
              </select>
            </label>
            <label className="block text-xs font-semibold text-[#CFC5B7]">
              Tier
              <select
                value={tier}
                onChange={(e) => setTier(Number(e.target.value) as DifficultyTier)}
                className="mt-1 w-full rounded-xl border border-[#312B24] bg-[#12100E] px-2.5 py-2 text-xs text-[#FAF5ED] focus:border-[#E89D3C] focus:outline-none"
              >
                <option value={1}>Tier 1 (Easy)</option>
                <option value={2}>Tier 2 (Groove)</option>
                <option value={3}>Tier 3 (Intermediate)</option>
                <option value={4}>Tier 4 (Goal)</option>
              </select>
            </label>
            <label className="block text-xs font-semibold text-[#CFC5B7]">
              Key
              <input
                type="text"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="Bm"
                className="mt-1 w-full rounded-xl border border-[#312B24] bg-[#12100E] px-3 py-2 font-mono text-xs text-[#FAF5ED] focus:border-[#E89D3C] focus:outline-none"
              />
            </label>
            <label className="block text-xs font-semibold text-[#CFC5B7]">
              Target BPM
              <input
                type="number"
                min={40}
                max={200}
                value={bpm}
                onChange={(e) => setBpm(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[#312B24] bg-[#12100E] px-3 py-2 font-mono text-xs text-[#FAF5ED] focus:border-[#E89D3C] focus:outline-none"
              />
            </label>
          </div>

          <label className="block text-xs font-semibold text-[#CFC5B7]">
            <span className="flex items-center gap-1.5">
              <Video className="h-3.5 w-3.5 text-[#D96B52]" /> YouTube Lesson / Backing Track URL
            </span>
            <input
              type="text"
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="mt-1 w-full rounded-xl border border-[#312B24] bg-[#12100E] px-3 py-2 text-xs text-[#FAF5ED] focus:border-[#E89D3C] focus:outline-none"
            />
          </label>

          <label className="block text-xs font-semibold text-[#CFC5B7]">
            Chords Used (comma-separated — auto-generates interactive diagrams!)
            <input
              type="text"
              value={chordsInput}
              onChange={(e) => setChordsInput(e.target.value)}
              placeholder="Bm, A, G, Em, D, F#m"
              className="mt-1 w-full rounded-xl border border-[#312B24] bg-[#12100E] px-3 py-2 font-mono text-xs text-[#FAF5ED] focus:border-[#E89D3C] focus:outline-none"
            />
          </label>

          <label className="block text-xs font-semibold text-[#CFC5B7]">
            Optional ASCII Tab / Sheet Notes
            <textarea
              rows={4}
              value={asciiTab}
              onChange={(e) => setAsciiTab(e.target.value)}
              placeholder={'e|---0---3---2---|\nB|---1---3---3---|'}
              className="mt-1 w-full rounded-xl border border-[#312B24] bg-[#12100E] px-3 py-2 font-mono text-xs text-[#FAF5ED] focus:border-[#E89D3C] focus:outline-none"
            />
          </label>

          {error && <p className="text-xs text-[#EE826A]">{error}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#322C25] px-4 py-2 text-xs font-semibold text-[#B5AA9C] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-xl bg-[#E89D3C] px-4 py-2 text-xs font-bold text-[#14110E] hover:bg-[#F3AC4E]"
            >
              <Plus className="h-4 w-4" /> Create &amp; Open in Studio
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

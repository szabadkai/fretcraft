/**
 * Guitar music theory helpers: string-to-MIDI conversion, standard treble clef
 * staff positioning (guitar transposes sounding pitch up 1 octave in notation),
 * note naming, and pitch-to-cents math for the live tuner.
 */

// Standard tuning open string SOUNDING MIDI numbers (index 1 = high e4 .. index 6 = low E2)
export const STANDARD_OPEN_MIDI: Record<1 | 2 | 3 | 4 | 5 | 6, number> = {
  1: 64, // E4
  2: 59, // B3
  3: 55, // G3
  4: 50, // D3
  5: 45, // A2
  6: 40, // E2
};

export const NOTE_NAMES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;
export const NOTE_NAMES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'] as const;

// Diatonic pitch class (C=0, D=1, E=2, F=3, G=4, A=5, B=6) for each chromatic semitone
const CHROMATIC_TO_DIATONIC_SHARP: Array<{ step: number; accidental: '' | '#' }> = [
  { step: 0, accidental: '' },  // C
  { step: 0, accidental: '#' }, // C#
  { step: 1, accidental: '' },  // D
  { step: 1, accidental: '#' }, // D#
  { step: 2, accidental: '' },  // E
  { step: 3, accidental: '' },  // F
  { step: 3, accidental: '#' }, // F#
  { step: 4, accidental: '' },  // G
  { step: 4, accidental: '#' }, // G#
  { step: 5, accidental: '' },  // A
  { step: 5, accidental: '#' }, // A#
  { step: 6, accidental: '' },  // B
];

const CHROMATIC_TO_DIATONIC_FLAT: Array<{ step: number; accidental: '' | 'b' }> = [
  { step: 0, accidental: '' },  // C
  { step: 1, accidental: 'b' }, // Db
  { step: 1, accidental: '' },  // D
  { step: 2, accidental: 'b' }, // Eb
  { step: 2, accidental: '' },  // E
  { step: 3, accidental: '' },  // F
  { step: 4, accidental: 'b' }, // Gb
  { step: 4, accidental: '' },  // G
  { step: 5, accidental: 'b' }, // Ab
  { step: 5, accidental: '' },  // A
  { step: 6, accidental: 'b' }, // Bb
  { step: 6, accidental: '' },  // B
];

export interface KeySignatureInfo {
  type: 'sharp' | 'flat' | 'none';
  count: number;
  /** Diatonic step indices (C=0..B=6) altered by the key signature */
  alteredSteps: number[];
  /** Staff positions (relative to bottom line E4 = 0) for rendering key sig symbols */
  symbolPositions: number[];
}

export function getKeySignatureInfo(key: string): KeySignatureInfo {
  const k = key.trim();
  // Treble clef staff positions where bottom line E4 = 0, F4 = 1, G4 = 2, A4 = 3, B4 = 4, C5 = 5, D5 = 6, E5 = 7, F5 = 8
  switch (k) {
    case 'G':
    case 'Em':
      return { type: 'sharp', count: 1, alteredSteps: [3], symbolPositions: [8] }; // F#5
    case 'D':
    case 'Bm':
      return { type: 'sharp', count: 2, alteredSteps: [3, 0], symbolPositions: [8, 5] }; // F#5, C#5
    case 'A':
    case 'F#m':
      return { type: 'sharp', count: 3, alteredSteps: [3, 0, 4], symbolPositions: [8, 5, 9] }; // F#5, C#5, G#5
    case 'E':
    case 'C#m':
      return { type: 'sharp', count: 4, alteredSteps: [3, 0, 4, 1], symbolPositions: [8, 5, 9, 6] }; // F#, C#, G#, D#
    case 'F':
    case 'Dm':
      return { type: 'flat', count: 1, alteredSteps: [6], symbolPositions: [4] }; // Bb4
    case 'Bb':
    case 'Gm':
      return { type: 'flat', count: 2, alteredSteps: [6, 2], symbolPositions: [4, 7] }; // Bb4, Eb5
    default:
      return { type: 'none', count: 0, alteredSteps: [], symbolPositions: [] }; // C / Am
  }
}

export function tabToSoundingMidi(str: 1 | 2 | 3 | 4 | 5 | 6, fret: number, capo = 0): number {
  return STANDARD_OPEN_MIDI[str] + fret + capo;
}

export function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function frequencyToNoteInfo(freq: number): {
  note: string;
  octave: number;
  midi: number;
  cents: number;
  targetFreq: number;
} {
  const midiFloat = 69 + 12 * Math.log2(freq / 440);
  const midi = Math.round(midiFloat);
  const cents = Math.round((midiFloat - midi) * 100);
  const note = NOTE_NAMES_SHARP[((midi % 12) + 12) % 12];
  const octave = Math.floor(midi / 12) - 1;
  const targetFreq = midiToFrequency(midi);
  return { note, octave, midi, cents, targetFreq };
}

/**
 * Returns standard treble clef staff position for guitar notation.
 * Guitar is written one octave higher than it sounds (sounding E2 = written E3).
 * Staff position 0 = bottom line E4 (written MIDI 64), +1 per diatonic step upward.
 * Top line F5 = +8. Middle line B4 = +4.
 */
export function tabToStaffPosition(
  str: 1 | 2 | 3 | 4 | 5 | 6,
  fret: number,
  keySignature: string
): { staffPos: number; accidental: '' | '#' | 'b' | 'n'; noteLabel: string } {
  const soundingMidi = STANDARD_OPEN_MIDI[str] + fret;
  const writtenMidi = soundingMidi + 12;
  const keyInfo = getKeySignatureInfo(keySignature);
  const pc = ((writtenMidi % 12) + 12) % 12;
  const octave = Math.floor(writtenMidi / 12) - 1;

  const map = keyInfo.type === 'flat' ? CHROMATIC_TO_DIATONIC_FLAT : CHROMATIC_TO_DIATONIC_SHARP;
  const { step, accidental: rawAcc } = map[pc];

  // E4 is octave 4, diatonic step 2 -> linear diatonic = 4*7 + 2 = 30
  const linearDiatonic = octave * 7 + step;
  const staffPos = linearDiatonic - 30;

  // Determine whether an explicit accidental is needed given the key signature
  const isAlteredInKey = keyInfo.alteredSteps.includes(step);
  let accidental: '' | '#' | 'b' | 'n' = '';
  if (keyInfo.type === 'sharp') {
    if (rawAcc === '#' && !isAlteredInKey) accidental = '#';
    else if (rawAcc === '' && isAlteredInKey) accidental = 'n';
  } else if (keyInfo.type === 'flat') {
    if (rawAcc === 'b' && !isAlteredInKey) accidental = 'b';
    else if (rawAcc === '' && isAlteredInKey) accidental = 'n';
  } else {
    accidental = rawAcc;
  }

  const diatonicLetters = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const noteLabel = `${diatonicLetters[step]}${rawAcc}`;

  return { staffPos, accidental, noteLabel };
}

export function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace('/', '').slice(0, 11);
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    const v = url.searchParams.get('v');
    if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
    const match = url.pathname.match(/\/(?:embed|shorts)\/([a-zA-Z0-9_-]{11})/);
    if (match) return match[1];
  } catch {
    const fallback = trimmed.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
    if (fallback) return fallback[1];
  }
  return null;
}

export function formatSeconds(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, '0')}`;
}

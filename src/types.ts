export type GuitarType = 'strat' | 'nylon';

export type DifficultyTier = 1 | 2 | 3 | 4;

export type BarreLevel = 'none' | 'step-up' | 'full';

export type SectionStatus = 'queued' | 'learning' | 'tempo' | 'locked';

export interface YouTubeResource {
  id: string;
  label: string;
  instructor: string;
  videoId: string;
  focus: string;
}

export interface ChordShape {
  name: string;
  /** 6 strings: low E (index 0) -> high e (index 5). Number = fret, 'x' = muted */
  frets: (number | 'x')[];
  /** Finger labels for each string: 1-4, 'T' for Hendrix thumb, or null */
  fingers?: (number | 'T' | null)[];
  /** Optional barre arc */
  barre?: {
    fret: number;
    /** 0 = low E .. 5 = high e */
    fromString: number;
    toString: number;
  };
  baseFret?: number;
  tip?: string;
}

export interface ChordVoicing extends ChordShape {
  isBarre?: boolean;
  easierAlternative?: ChordShape;
}

export type NoteTech = 'h' | 'p' | '/' | '\\' | 'b' | '~' | 'pm';

export interface TabNote {
  /** 1 = high e, 6 = low E */
  str: 1 | 2 | 3 | 4 | 5 | 6;
  /** Fret number or 'x' for percussive muted scratch */
  fret: number | 'x';
  tech?: NoteTech;
  finger?: '1' | '2' | '3' | '4' | 'T';
  /** Right-hand guidance: p/i/m/a for nylon or D/U pick direction */
  rh?: 'p' | 'i' | 'm' | 'a' | 'D' | 'U';
}

export interface ScoreEvent {
  /** Duration in quarter-note beats: 0.25 (16th), 0.5 (8th), 0.75 (dotted 8th), 1 (quarter), 1.5, 2, 3, 4 */
  duration: number;
  /** Empty array represents a musical rest */
  notes: TabNote[];
  /** Optional beat count or cue under the tab */
  cue?: string;
}

export interface ScoreBar {
  chord?: string;
  annotation?: string;
  events: ScoreEvent[];
}

export interface ScorePassage {
  id: string;
  title: string;
  sectionId?: string;
  bpm: number;
  timeSignature: [number, number];
  keySignature: string;
  feel: 'straight' | 'shuffle' | 'funk16';
  rightHandCue: string;
  coachingTip: string;
  bars: ScoreBar[];
}

export interface RoadmapBlock {
  label: string;
  bars: string[];
  pattern: string;
  tip: string;
}

export interface SongSection {
  id: string;
  name: string;
  goal: string;
  targetBpm: number;
  videoStartSec?: number;
  videoEndSec?: number;
  passageId?: string;
}

export interface GuitarRigGuide {
  /** Strat: pickup selector position 1..5 */
  pickupPosition?: 1 | 2 | 3 | 4 | 5;
  pickupLabel?: string;
  toneNotes: string;
  rightHandGuide: string;
  tuning: string;
  capo?: number;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  year: number;
  guitar: GuitarType;
  alsoWorksOn?: GuitarType;
  tier: DifficultyTier;
  tierLabel: string;
  genre: string;
  key: string;
  bpm: number;
  barreLevel: BarreLevel;
  barreSummary: string;
  whyThisSong: string;
  fiveMinDrill: string;
  rig: GuitarRigGuide;
  videos: YouTubeResource[];
  chords: ChordVoicing[];
  passages: ScorePassage[];
  roadmap: RoadmapBlock[];
  sections: SongSection[];
  /** Optional raw ASCII tab for user-created custom songs */
  customAsciiTab?: string;
  isCustom?: boolean;
}

export interface SectionProgress {
  status: SectionStatus;
  currentBpm: number;
  reps: number;
  lastPracticed?: string;
}

export interface SongProgress {
  isActive: boolean;
  sections: Record<string, SectionProgress>;
  notes: string;
  customVideos: YouTubeResource[];
  totalMinutes: number;
  lastPracticed?: string;
  preferEasyVoicings: boolean;
}

export interface PracticeSession {
  id: string;
  dateISO: string; // YYYY-MM-DD
  timestamp: number;
  songId: string;
  songTitle: string;
  guitar: GuitarType;
  sectionName: string;
  minutes: number;
  bpmReached?: number;
  note?: string;
}

export type BarreMilestoneLevel = 'not-started' | 'partial' | 'clean' | 'fast-switch';

export interface BarreMilestone {
  id: string;
  name: string;
  shape: string;
  unlocksSongs: string[];
  level: BarreMilestoneLevel;
  cleanSwitchCount: number;
}

export interface PracticeState {
  songProgress: Record<string, SongProgress>;
  sessions: PracticeSession[];
  customSongs: Song[];
  dailyGoalMinutes: number;
  sheetDarkMode: boolean;
  barreMilestones: Record<string, { level: BarreMilestoneLevel; cleanSwitchCount: number }>;
  selectedSongId: string;
  preferredGuitar: GuitarType | 'all';
}

export type NavTab = 'home' | 'library' | 'studio' | 'tools' | 'progress';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarreMilestoneLevel,
  GuitarType,
  PracticeSession,
  PracticeState,
  SectionStatus,
  Song,
  SongProgress,
  YouTubeResource,
} from '../types';
import { CURATED_SONGS } from '../data/songs';
import { BARRE_LADDER_ITEMS } from '../data/chords';

const STORAGE_KEY = 'fretcraft_practice_state_v1';

export function todayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function buildDefaultSongProgress(song: Song, isActive: boolean): SongProgress {
  const sections: SongProgress['sections'] = {};
  song.sections.forEach((sec) => {
    sections[sec.id] = {
      status: 'queued',
      currentBpm: Math.max(45, Math.round(sec.targetBpm * 0.7)),
      reps: 0,
    };
  });
  return {
    isActive,
    sections,
    notes: '',
    customVideos: [],
    totalMinutes: 0,
    preferEasyVoicings: true,
  };
}

function createInitialState(): PracticeState {
  const songProgress: Record<string, SongProgress> = {};
  // Pin 1 Nylon starter + 1 Strat starter right away so a 5-min pickup is 1 click!
  CURATED_SONGS.forEach((song) => {
    const isStarter = song.id === 'wish-you-were-here' || song.id === 'wonderful-tonight';
    songProgress[song.id] = buildDefaultSongProgress(song, isStarter);
  });

  const barreMilestones: PracticeState['barreMilestones'] = {};
  BARRE_LADDER_ITEMS.forEach((item) => {
    barreMilestones[item.id] = { level: 'not-started', cleanSwitchCount: 0 };
  });

  return {
    songProgress,
    sessions: [],
    customSongs: [],
    dailyGoalMinutes: 10,
    sheetDarkMode: false,
    barreMilestones,
    selectedSongId: 'wish-you-were-here',
    preferredGuitar: 'all',
  };
}

function loadState(): PracticeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<PracticeState>;
    const base = createInitialState();
    // Merge curated songs so newly added songs always have progress records
    const mergedProgress: Record<string, SongProgress> = { ...base.songProgress };
    if (parsed.songProgress) {
      for (const [id, prog] of Object.entries(parsed.songProgress)) {
        mergedProgress[id] = {
          ...(mergedProgress[id] ?? {
            isActive: false,
            sections: {},
            notes: '',
            customVideos: [],
            totalMinutes: 0,
            preferEasyVoicings: true,
          }),
          ...prog,
        };
      }
    }
    return {
      ...base,
      ...parsed,
      songProgress: mergedProgress,
      barreMilestones: { ...base.barreMilestones, ...(parsed.barreMilestones ?? {}) },
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      customSongs: Array.isArray(parsed.customSongs) ? parsed.customSongs : [],
    };
  } catch {
    return createInitialState();
  }
}

export function usePracticeStore() {
  const [state, setState] = useState<PracticeState>(() => loadState());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota edge cases
    }
  }, [state]);

  const allSongs = useMemo<Song[]>(
    () => [...CURATED_SONGS, ...state.customSongs],
    [state.customSongs]
  );

  const getProgress = useCallback(
    (song: Song): SongProgress => {
      return state.songProgress[song.id] ?? buildDefaultSongProgress(song, false);
    },
    [state.songProgress]
  );

  const selectSong = useCallback((songId: string) => {
    setState((prev) => ({ ...prev, selectedSongId: songId }));
  }, []);

  const toggleActiveSong = useCallback((song: Song) => {
    setState((prev) => {
      const existing = prev.songProgress[song.id] ?? buildDefaultSongProgress(song, false);
      return {
        ...prev,
        songProgress: {
          ...prev.songProgress,
          [song.id]: { ...existing, isActive: !existing.isActive },
        },
      };
    });
  }, []);

  const updateSection = useCallback(
    (
      song: Song,
      sectionId: string,
      patch: Partial<{ status: SectionStatus; currentBpm: number; reps: number }>
    ) => {
      setState((prev) => {
        const existing = prev.songProgress[song.id] ?? buildDefaultSongProgress(song, true);
        const secDef = song.sections.find((s) => s.id === sectionId);
        const prevSec = existing.sections[sectionId] ?? {
          status: 'queued',
          currentBpm: Math.round((secDef?.targetBpm ?? song.bpm) * 0.7),
          reps: 0,
        };
        return {
          ...prev,
          songProgress: {
            ...prev.songProgress,
            [song.id]: {
              ...existing,
              isActive: true,
              lastPracticed: todayISO(),
              sections: {
                ...existing.sections,
                [sectionId]: {
                  ...prevSec,
                  ...patch,
                  lastPracticed: todayISO(),
                },
              },
            },
          },
        };
      });
    },
    []
  );

  const updateSongNotes = useCallback((song: Song, notes: string) => {
    setState((prev) => {
      const existing = prev.songProgress[song.id] ?? buildDefaultSongProgress(song, false);
      return {
        ...prev,
        songProgress: {
          ...prev.songProgress,
          [song.id]: { ...existing, notes },
        },
      };
    });
  }, []);

  const togglePreferEasyVoicings = useCallback((song: Song) => {
    setState((prev) => {
      const existing = prev.songProgress[song.id] ?? buildDefaultSongProgress(song, false);
      return {
        ...prev,
        songProgress: {
          ...prev.songProgress,
          [song.id]: { ...existing, preferEasyVoicings: !existing.preferEasyVoicings },
        },
      };
    });
  }, []);

  const addCustomVideoToSong = useCallback((song: Song, video: YouTubeResource) => {
    setState((prev) => {
      const existing = prev.songProgress[song.id] ?? buildDefaultSongProgress(song, true);
      return {
        ...prev,
        songProgress: {
          ...prev.songProgress,
          [song.id]: {
            ...existing,
            customVideos: [...existing.customVideos, video],
          },
        },
      };
    });
  }, []);

  const logSession = useCallback(
    (
      song: Song,
      minutes: number,
      sectionName: string,
      opts?: { bpmReached?: number; note?: string; guitarOverride?: GuitarType }
    ) => {
      const mins = Math.max(1, Math.round(minutes));
      const date = todayISO();
      const entry: PracticeSession = {
        id: `sess-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        dateISO: date,
        timestamp: Date.now(),
        songId: song.id,
        songTitle: song.title,
        guitar: opts?.guitarOverride ?? song.guitar,
        sectionName,
        minutes: mins,
        bpmReached: opts?.bpmReached,
        note: opts?.note,
      };
      setState((prev) => {
        const existing = prev.songProgress[song.id] ?? buildDefaultSongProgress(song, true);
        return {
          ...prev,
          sessions: [entry, ...prev.sessions],
          songProgress: {
            ...prev.songProgress,
            [song.id]: {
              ...existing,
              isActive: true,
              totalMinutes: existing.totalMinutes + mins,
              lastPracticed: date,
            },
          },
        };
      });
    },
    []
  );

  const addCustomSong = useCallback((song: Song) => {
    setState((prev) => ({
      ...prev,
      customSongs: [song, ...prev.customSongs],
      selectedSongId: song.id,
      songProgress: {
        ...prev.songProgress,
        [song.id]: buildDefaultSongProgress(song, true),
      },
    }));
  }, []);

  const updateBarreMilestone = useCallback(
    (id: string, level: BarreMilestoneLevel, addSwitches = 0) => {
      setState((prev) => {
        const cur = prev.barreMilestones[id] ?? { level: 'not-started', cleanSwitchCount: 0 };
        return {
          ...prev,
          barreMilestones: {
            ...prev.barreMilestones,
            [id]: {
              level,
              cleanSwitchCount: cur.cleanSwitchCount + addSwitches,
            },
          },
        };
      });
    },
    []
  );

  const toggleSheetDarkMode = useCallback(() => {
    setState((prev) => ({ ...prev, sheetDarkMode: !prev.sheetDarkMode }));
  }, []);

  const setDailyGoalMinutes = useCallback((minutes: number) => {
    setState((prev) => ({ ...prev, dailyGoalMinutes: Math.max(3, Math.min(120, minutes)) }));
  }, []);

  const exportBackupJSON = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importBackupJSON = useCallback((raw: string): boolean => {
    try {
      const parsed = JSON.parse(raw) as PracticeState;
      if (!parsed || typeof parsed !== 'object' || !parsed.songProgress) return false;
      setState((prev) => ({ ...prev, ...parsed }));
      return true;
    } catch {
      return false;
    }
  }, []);

  // Derived stats: today's minutes, streak, total Strat/Nylon minutes, songs mastered
  const stats = useMemo(() => {
    const today = todayISO();
    let todayMinutes = 0;
    let totalMinutes = 0;
    let stratMinutes = 0;
    let nylonMinutes = 0;
    const minutesByDay: Record<string, number> = {};

    state.sessions.forEach((s) => {
      totalMinutes += s.minutes;
      if (s.dateISO === today) todayMinutes += s.minutes;
      if (s.guitar === 'strat') stratMinutes += s.minutes;
      else nylonMinutes += s.minutes;
      minutesByDay[s.dateISO] = (minutesByDay[s.dateISO] ?? 0) + s.minutes;
    });

    // Streak calculation (counts today or yesterday if today not started yet)
    let streak = 0;
    const cursor = new Date();
    const fmt = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (!minutesByDay[fmt(cursor)]) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (minutesByDay[fmt(cursor)] > 0) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    // Section completion stats
    let lockedSections = 0;
    let songsFinished = 0;
    allSongs.forEach((song) => {
      const p = state.songProgress[song.id];
      if (!p) return;
      const doneCount = song.sections.filter((sec) => {
        const st = p.sections[sec.id]?.status;
        return st === 'locked' || st === 'tempo';
      }).length;
      lockedSections += doneCount;
      if (song.sections.length > 0 && doneCount === song.sections.length) {
        songsFinished += 1;
      }
    });

    return {
      todayMinutes,
      totalMinutes,
      stratMinutes,
      nylonMinutes,
      streak,
      lockedSections,
      songsFinished,
      minutesByDay,
    };
  }, [state.sessions, state.songProgress, allSongs]);

  return {
    state,
    allSongs,
    stats,
    getProgress,
    selectSong,
    toggleActiveSong,
    updateSection,
    updateSongNotes,
    togglePreferEasyVoicings,
    addCustomVideoToSong,
    logSession,
    addCustomSong,
    updateBarreMilestone,
    toggleSheetDarkMode,
    setDailyGoalMinutes,
    exportBackupJSON,
    importBackupJSON,
  };
}

export function getSongCompletionPct(song: Song, progress: SongProgress): number {
  if (song.sections.length === 0) return 0;
  const weights: Record<SectionStatus, number> = {
    queued: 0,
    learning: 0.35,
    tempo: 0.8,
    locked: 1,
  };
  const sum = song.sections.reduce((acc, sec) => {
    const st = progress.sections[sec.id]?.status ?? 'queued';
    return acc + weights[st];
  }, 0);
  return Math.round((sum / song.sections.length) * 100);
}

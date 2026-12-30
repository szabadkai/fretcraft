import React, { useMemo, useRef, useState } from 'react';
import {
  Flame,
  Download,
  Upload,
  Clock,
  Guitar,
  Trophy,
  CheckCircle2,
  CalendarDays,
} from 'lucide-react';
import { PracticeSession, Song, SongProgress } from '../types';
import { getSongCompletionPct } from '../state/usePracticeStore';

interface ProgressDashboardProps {
  allSongs: Song[];
  getProgress: (song: Song) => SongProgress;
  sessions: PracticeSession[];
  dailyGoalMinutes: number;
  stats: {
    todayMinutes: number;
    totalMinutes: number;
    stratMinutes: number;
    nylonMinutes: number;
    streak: number;
    lockedSections: number;
    songsFinished: number;
    minutesByDay: Record<string, number>;
  };
  onChangeDailyGoal: (mins: number) => void;
  onOpenSong: (song: Song) => void;
  onExportJSON: () => string;
  onImportJSON: (raw: string) => boolean;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  allSongs,
  getProgress,
  sessions,
  dailyGoalMinutes,
  stats,
  onChangeDailyGoal,
  onOpenSong,
  onExportJSON,
  onImportJSON,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  // Build 12-week (84-day) practice heatmap ending today
  const heatmapDays = useMemo(() => {
    const days: Array<{ iso: string; label: string; minutes: number }> = [];
    const today = new Date();
    for (let offset = 83; offset >= 0; offset--) {
      const d = new Date(today);
      d.setDate(today.getDate() - offset);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
        d.getDate()
      ).padStart(2, '0')}`;
      const label = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      days.push({ iso, label, minutes: stats.minutesByDay[iso] ?? 0 });
    }
    return days;
  }, [stats.minutesByDay]);

  const weeks = useMemo(() => {
    const cols: Array<typeof heatmapDays> = [];
    for (let i = 0; i < heatmapDays.length; i += 7) {
      cols.push(heatmapDays.slice(i, i + 7));
    }
    return cols;
  }, [heatmapDays]);

  const handleDownloadBackup = () => {
    const data = onExportJSON();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fretcraft-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleUploadBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportJSON(String(reader.result ?? ''));
      setImportStatus(ok ? 'Backup restored successfully!' : 'Invalid backup file.');
      window.setTimeout(() => setImportStatus(null), 3500);
    };
    reader.readAsText(file);
  };

  const stratPct =
    stats.totalMinutes > 0 ? Math.round((stats.stratMinutes / stats.totalMinutes) * 100) : 50;

  return (
    <div className="space-y-6">
      {/* Top Summary & Backup Bar */}
      <section className="rounded-2xl border border-[#2D2822] bg-[#181512] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold text-[#FAF5ED] sm:text-3xl">
              Accumulated Progress
            </h1>
            <p className="mt-0.5 text-xs text-[#A4998B]">
              Every 3-minute pickup compounds. Track your streak, Strat vs Nylon balance, and
              song mastery over time.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="flex items-center gap-1.5 rounded-xl border border-[#342E27] bg-[#211D19] px-3 py-2 text-xs font-semibold text-[#E8DFD3] hover:border-[#E89D3C]"
            >
              <Download className="h-3.5 w-3.5" /> Export JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 rounded-xl border border-[#342E27] bg-[#211D19] px-3 py-2 text-xs font-semibold text-[#E8DFD3] hover:border-[#E89D3C]"
            >
              <Upload className="h-3.5 w-3.5" /> Restore Backup
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={handleUploadBackup}
            />
          </div>
        </div>
        {importStatus && (
          <div className="mt-3 rounded-xl border border-[#4CAF7A]/40 bg-[#4CAF7A]/12 px-3 py-2 text-xs font-semibold text-[#8CE7B3]">
            {importStatus}
          </div>
        )}

        {/* Stats cards */}
        <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[#2C2721] bg-[#13110E] p-4">
            <div className="flex items-center justify-between text-xs text-[#9C9184]">
              <span>Total Time Played</span>
              <Clock className="h-4 w-4 text-[#E89D3C]" />
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-[#FAF5ED]">
              {Math.floor(stats.totalMinutes / 60)}h {stats.totalMinutes % 60}m
            </div>
            <div className="mt-1 text-[11px] text-[#8E8377]">{sessions.length} logged pickups</div>
          </div>

          <div className="rounded-xl border border-[#2C2721] bg-[#13110E] p-4">
            <div className="flex items-center justify-between text-xs text-[#9C9184]">
              <span>Current Streak</span>
              <Flame className="h-4 w-4 text-[#D96B52]" />
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-[#FAF5ED]">
              {stats.streak} {stats.streak === 1 ? 'day' : 'days'}
            </div>
            <div className="mt-1 text-[11px] text-[#8E8377]">
              Today: {stats.todayMinutes}m / {dailyGoalMinutes}m goal
            </div>
          </div>

          <div className="rounded-xl border border-[#2C2721] bg-[#13110E] p-4">
            <div className="flex items-center justify-between text-xs text-[#9C9184]">
              <span>Strat vs Nylon Balance</span>
              <Guitar className="h-4 w-4 text-[#E89D3C]" />
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#D96B52]">
              <div
                className="h-full bg-[#E89D3C] transition-all"
                style={{ width: `${stratPct}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between font-mono text-[11px]">
              <span className="text-[#E89D3C]">Strat {stats.stratMinutes}m</span>
              <span className="text-[#F5A793]">Nylon {stats.nylonMinutes}m</span>
            </div>
          </div>

          <div className="rounded-xl border border-[#2C2721] bg-[#13110E] p-4">
            <div className="flex items-center justify-between text-xs text-[#9C9184]">
              <span>Daily Micro-Goal</span>
              <Trophy className="h-4 w-4 text-[#4CAF7A]" />
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {[5, 10, 15, 20, 30].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => onChangeDailyGoal(m)}
                  className={`rounded-md px-2 py-1 font-mono text-[11px] font-bold transition ${
                    dailyGoalMinutes === m
                      ? 'bg-[#4CAF7A] text-[#11100E]'
                      : 'bg-[#211D19] text-[#A4998B] hover:text-white'
                  }`}
                >
                  {m}m
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12-Week Practice Consistency Heatmap */}
      <section className="rounded-2xl border border-[#2D2822] bg-[#181512] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-[#E89D3C]" />
            <h2 className="font-display text-xl font-semibold text-[#FAF5ED]">
              12-Week Practice Heatmap
            </h2>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-[#8E8377]">
            <span>Less</span>
            <span className="h-3 w-3 rounded-sm bg-[#211D19]" />
            <span className="h-3 w-3 rounded-sm bg-[#6E4F22]" />
            <span className="h-3 w-3 rounded-sm bg-[#B57B2B]" />
            <span className="h-3 w-3 rounded-sm bg-[#E89D3C]" />
            <span className="h-3 w-3 rounded-sm bg-[#4CAF7A]" />
            <span>Goal+</span>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto pb-1">
          <div className="inline-grid grid-flow-col gap-1.5">
            {weeks.map((week, wi) => (
              <div key={`w-${wi}`} className="grid grid-rows-7 gap-1.5">
                {week.map((day) => {
                  const m = day.minutes;
                  const cls =
                    m === 0
                      ? 'bg-[#211D19] border-[#2A251F]'
                      : m >= dailyGoalMinutes
                      ? 'bg-[#4CAF7A] border-[#5AC58B]'
                      : m >= dailyGoalMinutes * 0.6
                      ? 'bg-[#E89D3C] border-[#F2AE54]'
                      : m >= 3
                      ? 'bg-[#B57B2B] border-[#C98B35]'
                      : 'bg-[#6E4F22] border-[#825E2A]';
                  return (
                    <div
                      key={day.iso}
                      title={`${day.label}: ${m} min`}
                      className={`h-4 w-4 rounded-[4px] border transition hover:scale-125 ${cls}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two-Column: Song Mastery Table + Recent Session Feed */}
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-[#2D2822] bg-[#181512] p-5">
          <h2 className="font-display text-xl font-semibold text-[#FAF5ED]">
            Song Completion Board
          </h2>
          <div className="mt-4 space-y-2.5">
            {allSongs.map((song) => {
              const prog = getProgress(song);
              const pct = getSongCompletionPct(song, prog);
              const lockedCount = song.sections.filter(
                (sec) => prog.sections[sec.id]?.status === 'locked'
              ).length;
              return (
                <button
                  key={song.id}
                  type="button"
                  onClick={() => onOpenSong(song)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#2B2620] bg-[#13110E] p-3 text-left transition hover:border-[#494036]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          song.guitar === 'strat' ? 'bg-[#E89D3C]' : 'bg-[#D96B52]'
                        }`}
                      />
                      <span className="truncate text-xs font-bold text-[#FAF5ED]">
                        {song.title}
                      </span>
                      <span className="truncate text-[11px] text-[#8E8377]">{song.artist}</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#24201B]">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: pct === 100 ? '#4CAF7A' : song.guitar === 'strat' ? '#E89D3C' : '#D96B52',
                        }}
                      />
                    </div>
                  </div>
                  <div className="shrink-0 text-right font-mono text-[11px]">
                    <div className="font-bold text-[#EFE8DC]">{pct}%</div>
                    <div className="text-[#8E8377]">
                      {lockedCount}/{song.sections.length} parts
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-[#2D2822] bg-[#181512] p-5">
          <h2 className="font-display text-xl font-semibold text-[#FAF5ED]">
            Recent Pickups &amp; Session Log
          </h2>
          {sessions.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-[#342E27] p-8 text-center text-xs text-[#9C9184]">
              Your logged sessions will appear here. Hit &ldquo;Start 5-Minute Session&rdquo; or
              &ldquo;+5m Quick Log&rdquo; in the bottom dock to bank your first pickup!
            </div>
          ) : (
            <div className="mt-4 max-h-[420px] space-y-2.5 overflow-y-auto pr-1">
              {sessions.slice(0, 30).map((s) => (
                <div
                  key={s.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-[#2B2620] bg-[#13110E] p-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4CAF7A]" />
                      <span className="truncate text-xs font-bold text-[#FAF5ED]">
                        {s.songTitle}
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[9.5px] font-bold uppercase ${
                          s.guitar === 'strat'
                            ? 'bg-[#E89D3C]/18 text-[#F7C67E]'
                            : 'bg-[#D96B52]/20 text-[#F5A793]'
                        }`}
                      >
                        {s.guitar}
                      </span>
                    </div>
                    <div className="mt-0.5 pl-5 text-[11px] text-[#9E9386]">
                      {s.sectionName}
                      {s.note ? ` — "${s.note}"` : ''}
                    </div>
                  </div>
                  <div className="shrink-0 text-right font-mono text-[11px]">
                    <div className="font-bold text-[#88E6B0]">+{s.minutes}m</div>
                    <div className="text-[#7D7368]">{s.dateISO}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

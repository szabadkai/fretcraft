import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, CheckCircle2, Timer, Radio, Volume2, RotateCcw } from 'lucide-react';
import { Song } from '../types';
import { guitarAudio } from '../audio/guitarAudio';
import { formatSeconds } from '../utils/musicTheory';

interface PracticeDockProps {
  activeSong: Song;
  activeSectionName: string;
  targetMinutes: number | null;
  timerRunning: boolean;
  elapsedSeconds: number;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onLogSession: (minutes: number, note?: string) => void;
  onClearTarget: () => void;
}

/**
 * Persistent compact bottom Practice Dock so you can pick up your guitar,
 * run a 3- or 5-minute countdown, toggle a quick click, and bank progress
 * from ANY screen in one click.
 */
export const PracticeDock: React.FC<PracticeDockProps> = ({
  activeSong,
  activeSectionName,
  targetMinutes,
  timerRunning,
  elapsedSeconds,
  onToggleTimer,
  onResetTimer,
  onLogSession,
  onClearTarget,
}) => {
  const [quickClickOn, setQuickClickOn] = useState(false);
  const [clickBpm, setClickBpm] = useState(activeSong.bpm);
  const [justLogged, setJustLogged] = useState<string | null>(null);
  const clickTimerRef = useRef<number | null>(null);
  const clickBpmRef = useRef(clickBpm);
  clickBpmRef.current = clickBpm;

  useEffect(() => {
    setClickBpm(activeSong.bpm);
  }, [activeSong.id, activeSong.bpm]);

  useEffect(() => {
    if (!quickClickOn) {
      if (clickTimerRef.current !== null) {
        window.clearTimeout(clickTimerRef.current);
        clickTimerRef.current = null;
      }
      return;
    }
    guitarAudio.getContext();
    let beat = 0;
    const tick = () => {
      guitarAudio.playClick(beat === 0 ? 'accent' : 'beat');
      beat = (beat + 1) % 4;
      clickTimerRef.current = window.setTimeout(tick, (60 / Math.max(40, clickBpmRef.current)) * 1000);
    };
    tick();
    return () => {
      if (clickTimerRef.current !== null) window.clearTimeout(clickTimerRef.current);
    };
  }, [quickClickOn]);

  const targetSec = targetMinutes ? targetMinutes * 60 : null;
  const remainingSec = targetSec !== null ? Math.max(0, targetSec - elapsedSeconds) : null;
  const targetDone = targetSec !== null && elapsedSeconds >= targetSec;

  const handleBankProgress = (overrideMins?: number) => {
    const mins = overrideMins ?? Math.max(1, Math.round(elapsedSeconds / 60));
    onLogSession(mins);
    setJustLogged(`+${mins}m banked on ${activeSong.title}!`);
    onResetTimer();
    onClearTarget();
    window.setTimeout(() => setJustLogged(null), 3200);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#2E2922] bg-[#141210]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5">
        {/* Left: Active song & section pill */}
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${
              activeSong.guitar === 'strat' ? 'bg-[#E89D3C]' : 'bg-[#D96B52]'
            } ${timerRunning ? 'animate-pulse' : ''}`}
          />
          <div className="min-w-0">
            <div className="truncate text-xs font-bold text-[#F6EFE5]">
              {activeSong.title}{' '}
              <span className="font-normal text-[#9D9285]">· {activeSectionName}</span>
            </div>
            {justLogged ? (
              <div className="text-[11px] font-semibold text-[#6EE29E]">{justLogged}</div>
            ) : targetDone ? (
              <div className="text-[11px] font-semibold text-[#6EE29E]">
                {targetMinutes}-minute goal hit! Bank it or keep jamming.
              </div>
            ) : (
              <div className="text-[10.5px] text-[#8E8377]">
                {activeSong.guitar === 'strat' ? 'Stratocaster' : 'Nylon Acoustic'} · Even 3 minutes counts
              </div>
            )}
          </div>
        </div>

        {/* Center: Practice Timer / Countdown */}
        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 font-mono text-sm font-bold ${
              targetDone
                ? 'border-[#4CAF7A] bg-[#4CAF7A]/15 text-[#7AE6A8]'
                : timerRunning
                ? 'border-[#E89D3C]/60 bg-[#E89D3C]/10 text-[#FFE1B3]'
                : 'border-[#302A24] bg-[#1C1916] text-[#E6DDD0]'
            }`}
          >
            <Timer className="h-3.5 w-3.5 text-[#E89D3C]" />
            <span>
              {remainingSec !== null && !targetDone
                ? `${formatSeconds(remainingSec)} left`
                : formatSeconds(elapsedSeconds)}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleTimer}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              timerRunning
                ? 'bg-[#D96B52] text-white'
                : 'bg-[#E89D3C] text-[#14110E] hover:bg-[#F3AC4E]'
            }`}
          >
            {timerRunning ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current" />}
            {timerRunning ? 'Pause' : elapsedSeconds > 0 ? 'Resume' : 'Start Timer'}
          </button>

          {elapsedSeconds > 0 && (
            <button
              type="button"
              onClick={onResetTimer}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#302A24] bg-[#1E1A17] text-[#9A8F82] hover:text-white"
              title="Reset timer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Right: Quick Metronome + Instant Bank */}
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 rounded-xl border border-[#2E2923] bg-[#1B1815] px-2 py-1 sm:flex">
            <button
              type="button"
              onClick={() => setQuickClickOn((v) => !v)}
              className={`flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold transition ${
                quickClickOn ? 'bg-[#E89D3C] text-[#14110E]' : 'text-[#B9AEA0] hover:text-white'
              }`}
            >
              {quickClickOn ? <Radio className="h-3 w-3 animate-pulse" /> : <Volume2 className="h-3 w-3" />}
              Click
            </button>
            <button
              type="button"
              onClick={() => setClickBpm((b) => Math.max(40, b - 5))}
              className="px-1 font-mono text-xs text-[#9C9184] hover:text-white"
            >
              -
            </button>
            <span className="w-8 text-center font-mono text-xs font-bold text-[#EFE8DC]">{clickBpm}</span>
            <button
              type="button"
              onClick={() => setClickBpm((b) => Math.min(190, b + 5))}
              className="px-1 font-mono text-xs text-[#9C9184] hover:text-white"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleBankProgress(elapsedSeconds >= 45 ? undefined : 5)}
            className="flex items-center gap-1.5 rounded-xl border border-[#4CAF7A]/50 bg-[#4CAF7A]/15 px-3 py-1.5 text-xs font-bold text-[#88E6B0] transition hover:bg-[#4CAF7A] hover:text-[#11100E]"
            title="Save practice minutes to your streak & heatmap"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {elapsedSeconds >= 45
              ? `Bank ${Math.max(1, Math.round(elapsedSeconds / 60))}m`
              : '+5m Quick Log'}
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  Library,
  Music,
  Sliders,
  BarChart3,
  Flame,
  Plus,
} from 'lucide-react';
import { NavTab, Song } from './types';
import { usePracticeStore } from './state/usePracticeStore';
import { HomeDashboard } from './components/HomeDashboard';
import { SongLibrary } from './components/SongLibrary';
import { PracticeStudio } from './components/PracticeStudio';
import { TunerAndMetronome } from './components/TunerAndMetronome';
import { ProgressDashboard } from './components/ProgressDashboard';
import { PracticeDock } from './components/PracticeDock';
import { AddCustomSongModal } from './components/AddCustomSongModal';

export const App: React.FC = () => {
  const store = usePracticeStore();
  const [nav, setNav] = useState<NavTab>('home');
  const [addModalOpen, setAddModalOpen] = useState(false);

  // Active Practice Session timer (shared across all views via bottom Practice Dock)
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [targetMinutes, setTargetMinutes] = useState<number | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string | undefined>(undefined);
  const [activeSectionName, setActiveSectionName] = useState<string>('Intro');

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const activeSong =
    store.allSongs.find((s) => s.id === store.state.selectedSongId) ?? store.allSongs[0];
  const activeProgress = store.getProgress(activeSong);

  const openSongInStudio = (song: Song, sectionId?: string) => {
    store.selectSong(song.id);
    setActiveSectionId(sectionId ?? song.sections[0]?.id);
    const sec = song.sections.find((s) => s.id === sectionId) ?? song.sections[0];
    setActiveSectionName(sec?.name ?? 'Main Part');
    setNav('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchQuickSession = (song: Song, sectionId: string, minutes: number) => {
    openSongInStudio(song, sectionId);
    setTargetMinutes(minutes);
    setElapsedSeconds(0);
    setTimerRunning(true);
  };

  const navItems: Array<{ id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'home', label: 'Quick Play', icon: Sparkles },
    { id: 'library', label: 'Song Ladder', icon: Library },
    { id: 'studio', label: 'Practice Studio', icon: Music },
    { id: 'tools', label: 'Tuner & Metronome', icon: Sliders },
    { id: 'progress', label: 'Progress', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen pb-24">
      {/* Top Studio Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[#29241E] bg-[#12100E]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2.5 px-4 py-2.5">
          {/* Brand */}
          <button
            type="button"
            onClick={() => setNav('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#E89D3C] to-[#C86448] text-[#14110E] shadow-md">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M5 19L19 5" strokeLinecap="round" />
                <circle cx="8.5" cy="15.5" r="3.5" />
                <path d="M16 4l4 4" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div className="font-display text-base font-bold leading-none tracking-tight text-[#FAF5ED]">
                Fretcraft
              </div>
              <div className="mt-0.5 text-[9.5px] font-medium uppercase tracking-widest text-[#9C9184]">
                Strat &amp; Nylon Studio
              </div>
            </div>
          </button>

          {/* Right Quick Streak & Add Song (stays on top row on medium widths) */}
          <div className="flex items-center gap-2 xl:order-3">
            <button
              type="button"
              onClick={() => setNav('progress')}
              className="flex items-center gap-1.5 rounded-xl border border-[#2F2A24] bg-[#191613] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#F5EFE6] transition hover:border-[#E89D3C]"
              title="View practice heatmap & streak"
            >
              <Flame className="h-3.5 w-3.5 text-[#D96B52]" />
              <span>{store.stats.streak}d</span>
              <span className="text-[#6F655B]">·</span>
              <span className="text-[#4CAF7A]">{store.stats.todayMinutes}m</span>
            </button>

            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="flex items-center gap-1 rounded-xl border border-[#38312A] bg-[#201C18] px-2.5 py-1.5 text-xs font-semibold text-[#EFE8DC] transition hover:border-[#E89D3C] hover:text-[#FFE1B3]"
            >
              <Plus className="h-3.5 w-3.5 text-[#E89D3C]" />
              <span>Add Song</span>
            </button>
          </div>

          {/* Main Navigation Pills */}
          <nav className="flex w-full items-center justify-between gap-1 overflow-x-auto rounded-2xl border border-[#2A251F] bg-[#181512] p-1 xl:order-2 xl:w-auto">
            {navItems.map(({ id, label, icon: Icon }) => {
              const active = nav === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setNav(id)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#E89D3C] text-[#14110E] shadow-sm'
                      : 'text-[#B5AA9C] hover:bg-[#231F1B] hover:text-[#FAF5ED]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-7xl px-4 py-6">
        {nav === 'home' && (
          <HomeDashboard
            allSongs={store.allSongs}
            getProgress={store.getProgress}
            stats={store.stats}
            dailyGoalMinutes={store.state.dailyGoalMinutes}
            barreMilestones={store.state.barreMilestones}
            onLaunchQuickSession={handleLaunchQuickSession}
            onOpenSong={(song) => openSongInStudio(song)}
            onGoToLibrary={() => setNav('library')}
            onUpdateBarre={store.updateBarreMilestone}
          />
        )}

        {nav === 'library' && (
          <SongLibrary
            allSongs={store.allSongs}
            getProgress={store.getProgress}
            onOpenSong={(song) => openSongInStudio(song)}
            onToggleActive={store.toggleActiveSong}
            onOpenAddModal={() => setAddModalOpen(true)}
          />
        )}

        {nav === 'studio' && (
          <PracticeStudio
            song={activeSong}
            allSongs={store.allSongs}
            progress={activeProgress}
            sheetDarkMode={store.state.sheetDarkMode}
            initialSectionId={activeSectionId}
            onSelectSong={(id) => {
              const found = store.allSongs.find((s) => s.id === id);
              if (found) openSongInStudio(found);
            }}
            onToggleActive={() => store.toggleActiveSong(activeSong)}
            onToggleEasyVoicings={() => store.togglePreferEasyVoicings(activeSong)}
            onToggleSheetTheme={store.toggleSheetDarkMode}
            onUpdateSection={(secId, patch) => store.updateSection(activeSong, secId, patch)}
            onUpdateNotes={(notes) => store.updateSongNotes(activeSong, notes)}
            onAddCustomVideo={(video) => store.addCustomVideoToSong(activeSong, video)}
            onLogSession={(mins, secName, note) =>
              store.logSession(activeSong, mins, secName, { note })
            }
            onActiveSectionChange={setActiveSectionName}
          />
        )}

        {nav === 'tools' && (
          <TunerAndMetronome guitar={activeSong.guitar} initialBpm={activeSong.bpm} />
        )}

        {nav === 'progress' && (
          <ProgressDashboard
            allSongs={store.allSongs}
            getProgress={store.getProgress}
            sessions={store.state.sessions}
            dailyGoalMinutes={store.state.dailyGoalMinutes}
            stats={store.stats}
            onChangeDailyGoal={store.setDailyGoalMinutes}
            onOpenSong={(song) => openSongInStudio(song)}
            onExportJSON={store.exportBackupJSON}
            onImportJSON={store.importBackupJSON}
          />
        )}
      </main>

      {/* Persistent Bottom Practice Dock */}
      <PracticeDock
        activeSong={activeSong}
        activeSectionName={activeSectionName}
        targetMinutes={targetMinutes}
        timerRunning={timerRunning}
        elapsedSeconds={elapsedSeconds}
        onToggleTimer={() => setTimerRunning((r) => !r)}
        onResetTimer={() => {
          setTimerRunning(false);
          setElapsedSeconds(0);
        }}
        onLogSession={(mins, note) =>
          store.logSession(activeSong, mins, activeSectionName, { note })
        }
        onClearTarget={() => setTargetMinutes(null)}
      />

      {/* Custom Song Creator Modal */}
      <AddCustomSongModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onCreate={(newSong) => {
          store.addCustomSong(newSong);
          openSongInStudio(newSong);
        }}
      />
    </div>
  );
};

export default App;

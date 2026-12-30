import React, { useEffect, useRef, useState } from 'react';
import {
  Video,
  Plus,
  ExternalLink,
  Repeat,
  SkipBack,
  Clock,
  Gauge,
  Check,
  X,
} from 'lucide-react';
import { SongSection, YouTubeResource } from '../types';
import { extractYouTubeId, formatSeconds } from '../utils/musicTheory';

interface YouTubeStageProps {
  videos: YouTubeResource[];
  customVideos: YouTubeResource[];
  sections: SongSection[];
  onAddCustomVideo: (video: YouTubeResource) => void;
  externalSeekRequest?: { seconds: number; nonce: number } | null;
}

interface YTPlayerInstance {
  loadVideoById: (id: string, startSeconds?: number) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  setPlaybackRate: (rate: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        config: {
          width?: string | number;
          height?: string | number;
          videoId: string;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: (e: { target: YTPlayerInstance }) => void;
            onStateChange?: (e: { data: number }) => void;
          };
        }
      ) => YTPlayerInstance;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<void> | null = null;

function loadYouTubeIframeAPI(): Promise<void> {
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise((resolve) => {
    const existing = document.getElementById('yt-iframe-api');
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      resolve();
    };
    if (!existing) {
      const tag = document.createElement('script');
      tag.id = 'yt-iframe-api';
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    }
    // Safety fallback if API takes too long (e.g. offline)
    window.setTimeout(() => resolve(), 3500);
  });
  return ytApiPromise;
}

export const YouTubeStage: React.FC<YouTubeStageProps> = ({
  videos,
  customVideos,
  sections,
  onAddCustomVideo,
  externalSeekRequest,
}) => {
  const allVideos = [...videos, ...customVideos];
  const [selectedVideoId, setSelectedVideoId] = useState(allVideos[0]?.videoId ?? '');
  const [playerReady, setPlayerReady] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [loopA, setLoopA] = useState<number | null>(null);
  const [loopB, setLoopB] = useState<number | null>(null);
  const [loopActive, setLoopActive] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const [showAddForm, setShowAddForm] = useState(false);
  const [customUrl, setCustomUrl] = useState('');
  const [customLabel, setCustomLabel] = useState('');
  const [urlError, setUrlError] = useState('');

  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const loopRef = useRef({ a: loopA, b: loopB, active: loopActive });
  loopRef.current = { a: loopA, b: loopB, active: loopActive };

  // Keep selectedVideoId synced when changing songs
  useEffect(() => {
    const first = allVideos[0]?.videoId ?? '';
    if (!allVideos.some((v) => v.videoId === selectedVideoId)) {
      setSelectedVideoId(first);
      setLoopA(null);
      setLoopB(null);
      setLoopActive(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videos]);

  // Initialize / switch YouTube IFrame Player
  useEffect(() => {
    if (!selectedVideoId) return;
    let cancelled = false;

    loadYouTubeIframeAPI().then(() => {
      if (cancelled || !hostRef.current) return;
      if (!window.YT || !window.YT.Player) {
        setPlayerReady(false);
        return;
      }

      if (playerRef.current) {
        try {
          playerRef.current.loadVideoById(selectedVideoId, 0);
          playerRef.current.setPlaybackRate(playbackRate);
          return;
        } catch {
          playerRef.current.destroy();
          playerRef.current = null;
        }
      }

      hostRef.current.innerHTML = '';
      const mountNode = document.createElement('div');
      hostRef.current.appendChild(mountNode);

      playerRef.current = new window.YT.Player(mountNode, {
        width: '100%',
        height: '100%',
        videoId: selectedVideoId,
        playerVars: {
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (e) => {
            if (cancelled) return;
            setPlayerReady(true);
            try {
              e.target.setPlaybackRate(playbackRate);
            } catch {
              // ignore
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedVideoId]);

  // Cleanup player on unmount
  useEffect(() => {
    return () => {
      try {
        playerRef.current?.destroy();
      } catch {
        // ignore
      }
      playerRef.current = null;
    };
  }, []);

  // Poll time for A-B looping & live clock display
  useEffect(() => {
    const id = window.setInterval(() => {
      const p = playerRef.current;
      if (!p || !playerReady) return;
      try {
        const t = p.getCurrentTime();
        if (typeof t === 'number' && !Number.isNaN(t)) {
          setCurrentTime(t);
          const { a, b, active } = loopRef.current;
          if (active && a !== null && b !== null && b > a + 1 && t >= b) {
            p.seekTo(a, true);
          }
        }
      } catch {
        // ignore
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [playerReady]);

  // External section timestamp seek
  useEffect(() => {
    if (!externalSeekRequest) return;
    seekTo(externalSeekRequest.seconds);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalSeekRequest]);

  const seekTo = (sec: number) => {
    if (playerRef.current && playerReady) {
      try {
        playerRef.current.seekTo(sec, true);
        playerRef.current.playVideo();
      } catch {
        // ignore
      }
    }
  };

  const handleSpeed = (rate: number) => {
    setPlaybackRate(rate);
    if (playerRef.current && playerReady) {
      try {
        playerRef.current.setPlaybackRate(rate);
      } catch {
        // ignore
      }
    }
  };

  const handleMarkA = () => {
    const t = Math.floor(currentTime);
    setLoopA(t);
    if (loopB !== null && loopB <= t) setLoopB(null);
  };

  const handleMarkB = () => {
    const t = Math.ceil(currentTime);
    if (loopA === null) {
      setLoopA(Math.max(0, t - 8));
    }
    setLoopB(Math.max((loopA ?? 0) + 2, t));
    setLoopActive(true);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractYouTubeId(customUrl);
    if (!id) {
      setUrlError('Paste a valid YouTube link or 11-character video ID.');
      return;
    }
    const newVid: YouTubeResource = {
      id: `custom-${Date.now()}`,
      label: customLabel.trim() || 'My Custom Video / Backing Track',
      instructor: 'Custom',
      videoId: id,
      focus: 'User added lesson or play-along backing track',
    };
    onAddCustomVideo(newVid);
    setSelectedVideoId(id);
    setCustomUrl('');
    setCustomLabel('');
    setUrlError('');
    setShowAddForm(false);
  };

  const activeResource = allVideos.find((v) => v.videoId === selectedVideoId);

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#2D2822] bg-[#181512] p-3.5">
      {/* Instructor & Video Selector Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {allVideos.map((v) => {
            const active = v.videoId === selectedVideoId;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setSelectedVideoId(v.videoId);
                  setLoopA(null);
                  setLoopB(null);
                  setLoopActive(false);
                }}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#D96B52] text-white'
                    : 'border border-[#2E2923] bg-[#211D19] text-[#CFC5B7] hover:border-[#494036]'
                }`}
              >
                <Video className="h-3.5 w-3.5" />
                <span>{v.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="flex items-center gap-1 rounded-lg border border-dashed border-[#443C33] px-2.5 py-1.5 text-xs font-medium text-[#C2B7A9] transition hover:border-[#E89D3C] hover:text-[#FFE3B5]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add YouTube / Backing Track
          </button>
        </div>

        {selectedVideoId && (
          <a
            href={`https://www.youtube.com/watch?v=${selectedVideoId}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-[11px] font-medium text-[#9D9285] transition hover:text-[#E89D3C]"
          >
            Open on YouTube <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>

      {/* Add Custom YouTube Video inline drawer */}
      {showAddForm && (
        <form
          onSubmit={handleAddSubmit}
          className="grid gap-2 rounded-xl border border-[#352F28] bg-[#13110E] p-3 sm:grid-cols-[1fr_1fr_auto]"
        >
          <input
            type="text"
            value={customUrl}
            onChange={(e) => {
              setCustomUrl(e.target.value);
              setUrlError('');
            }}
            placeholder="Paste YouTube URL (lesson, cover, or backing track)..."
            className="rounded-lg border border-[#322C25] bg-[#1C1916] px-3 py-1.5 text-xs text-[#F5EFE6] placeholder:text-[#786E62] focus:border-[#E89D3C] focus:outline-none"
          />
          <input
            type="text"
            value={customLabel}
            onChange={(e) => setCustomLabel(e.target.value)}
            placeholder="Label (e.g. Backing Track in Dm)"
            className="rounded-lg border border-[#322C25] bg-[#1C1916] px-3 py-1.5 text-xs text-[#F5EFE6] placeholder:text-[#786E62] focus:border-[#E89D3C] focus:outline-none"
          />
          <div className="flex items-center gap-1.5">
            <button
              type="submit"
              className="flex items-center gap-1 rounded-lg bg-[#E89D3C] px-3 py-1.5 text-xs font-bold text-[#14110E] hover:bg-[#F3AC4E]"
            >
              <Check className="h-3.5 w-3.5" /> Save
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#322C25] text-[#9A8F82] hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          {urlError && <p className="text-[11px] text-[#E67A63] sm:col-span-3">{urlError}</p>}
        </form>
      )}

      {/* Embedded 16:9 Video Frame */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#2C2721] bg-[#0B0A09]">
        <div ref={hostRef} className="h-full w-full [&>iframe]:h-full [&>iframe]:w-full" />
        {/* Fallback direct iframe if YT API didn't mount yet */}
        {!playerReady && selectedVideoId && (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube.com/embed/${selectedVideoId}?rel=0&modestbranding=1`}
            title={activeResource?.label ?? 'Guitar Lesson Video'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>

      {/* Practice Video Controls: Speed + A-B Loop + Section Jumps */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#29241E] pt-2.5">
        {/* Speed Controls */}
        <div className="flex items-center gap-1.5">
          <span className="flex items-center gap-1 text-[11px] font-semibold text-[#9C9184]">
            <Gauge className="h-3.5 w-3.5 text-[#E89D3C]" /> Speed:
          </span>
          {[0.5, 0.75, 0.85, 1].map((rate) => (
            <button
              key={rate}
              type="button"
              onClick={() => handleSpeed(rate)}
              className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition ${
                playbackRate === rate
                  ? 'bg-[#E89D3C] text-[#14110E]'
                  : 'bg-[#221E1A] text-[#B8ADA0] hover:text-white'
              }`}
            >
              {rate}x
            </button>
          ))}
        </div>

        {/* A-B Video Looper */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => seekTo(Math.max(0, currentTime - 5))}
            className="flex items-center gap-1 rounded-md border border-[#322C25] bg-[#211D19] px-2 py-1 font-mono text-[11px] text-[#CFC5B7] hover:border-[#E89D3C]"
            title="Rewind 5 seconds"
          >
            <SkipBack className="h-3 w-3" /> -5s
          </button>
          <button
            type="button"
            onClick={handleMarkA}
            className={`rounded-md border px-2 py-1 font-mono text-[11px] font-semibold transition ${
              loopA !== null
                ? 'border-[#4CAF7A]/50 bg-[#4CAF7A]/15 text-[#90E2B4]'
                : 'border-[#322C25] bg-[#211D19] text-[#B8ADA0] hover:border-[#E89D3C]'
            }`}
          >
            A: {loopA !== null ? formatSeconds(loopA) : 'Set'}
          </button>
          <button
            type="button"
            onClick={handleMarkB}
            className={`rounded-md border px-2 py-1 font-mono text-[11px] font-semibold transition ${
              loopB !== null
                ? 'border-[#4CAF7A]/50 bg-[#4CAF7A]/15 text-[#90E2B4]'
                : 'border-[#322C25] bg-[#211D19] text-[#B8ADA0] hover:border-[#E89D3C]'
            }`}
          >
            B: {loopB !== null ? formatSeconds(loopB) : 'Set'}
          </button>
          {loopA !== null && loopB !== null && (
            <button
              type="button"
              onClick={() => setLoopActive((v) => !v)}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                loopActive
                  ? 'bg-[#4CAF7A] text-[#11100E]'
                  : 'border border-[#363029] bg-[#221E1A] text-[#B8ADA0]'
              }`}
            >
              <Repeat className="h-3 w-3" />
              {loopActive ? 'Looping A↔B' : 'Loop Off'}
            </button>
          )}
          {(loopA !== null || loopB !== null) && (
            <button
              type="button"
              onClick={() => {
                setLoopA(null);
                setLoopB(null);
                setLoopActive(false);
              }}
              className="rounded-md px-1.5 py-1 text-[11px] text-[#8E8377] hover:text-white"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Section Quick-Jump Timestamps */}
      {sections.some((s) => typeof s.videoStartSec === 'number') && (
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="flex items-center gap-1 text-[11px] font-semibold text-[#9C9184]">
            <Clock className="h-3 w-3 text-[#D96B52]" /> Jump to part:
          </span>
          {sections
            .filter((s) => typeof s.videoStartSec === 'number')
            .map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  seekTo(sec.videoStartSec!);
                  if (sec.videoEndSec) {
                    setLoopA(sec.videoStartSec!);
                    setLoopB(sec.videoEndSec);
                    setLoopActive(false);
                  }
                }}
                className="rounded-md border border-[#302A24] bg-[#201C18] px-2 py-0.5 text-[11px] text-[#D8CEBF] transition hover:border-[#E89D3C] hover:text-[#FFE1B3]"
              >
                {sec.name}{' '}
                <span className="font-mono text-[10px] text-[#9A8F82]">
                  {formatSeconds(sec.videoStartSec!)}
                </span>
              </button>
            ))}
        </div>
      )}

      {activeResource?.focus && (
        <p className="text-[11px] text-[#9D9285]">
          <strong className="text-[#D6CBBC]">{activeResource.instructor}:</strong> {activeResource.focus}
        </p>
      )}
    </div>
  );
};

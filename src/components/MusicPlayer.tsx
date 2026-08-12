import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, 
  Shuffle, Repeat, Keyboard, Info, Disc, ChevronDown, ListMusic
} from 'lucide-react';
import { Track } from '../types';

interface MusicPlayerProps {
  currentTrack: Track;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onRewindTape: () => void;
  onSelectTrack: (track: Track) => void;
  allTracks: Track[];
  onOpenKeyboardShortcuts: () => void;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  currentTrack,
  isPlaying,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
  onRewindTape,
  onSelectTrack,
  allTracks,
  onOpenKeyboardShortcuts,
}) => {
  const [progress, setProgress] = useState(0); // 0 to 100%
  const [currentTimeStr, setCurrentTimeStr] = useState('0:00');
  const [durationStr, setDurationStr] = useState('3:45');
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showPlaylistDrawer, setShowPlaylistDrawer] = useState(false);

  const playerRef = useRef<any>(null);
  const isApiReady = useRef(false);

  // Format seconds into MM:SS
  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Load YouTube IFrame API Script
  useEffect(() => {
    if (window.YT && window.YT.Player) {
      isApiReady.current = true;
      initPlayer();
      return;
    }

    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

    window.onYouTubeIframeAPIReady = () => {
      isApiReady.current = true;
      initPlayer();
    };
  }, []);

  // Initialize YT Player
  const initPlayer = () => {
    if (!window.YT || playerRef.current) return;

    playerRef.current = new window.YT.Player('yt-player-container', {
      height: '1',
      width: '1',
      videoId: currentTrack.youtubeId,
      playerVars: {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        enablejsapi: 1,
        modestbranding: 1,
        rel: 0,
      },
      events: {
        onReady: (event: any) => {
          event.target.setVolume(volume);
          if (isPlaying) {
            event.target.playVideo();
          }
        },
        onStateChange: (event: any) => {
          if (event.data === window.YT.PlayerState.ENDED) {
            if (isRepeat) {
              event.target.playVideo();
            } else {
              onNextTrack();
            }
          }
        },
      },
    });
  };

  // Handle Track change
  useEffect(() => {
    if (playerRef.current && playerRef.current.loadVideoById) {
      playerRef.current.loadVideoById(currentTrack.youtubeId);
      if (isPlaying) {
        playerRef.current.playVideo();
      }
    }
  }, [currentTrack]);

  // Handle Play/Pause toggle state
  useEffect(() => {
    if (playerRef.current) {
      if (isPlaying) {
        if (playerRef.current.playVideo) playerRef.current.playVideo();
      } else {
        if (playerRef.current.pauseVideo) playerRef.current.pauseVideo();
      }
    }
  }, [isPlaying]);

  // Progress update timer loop
  useEffect(() => {
    const interval = setInterval(() => {
      if (playerRef.current && playerRef.current.getCurrentTime && playerRef.current.getDuration) {
        const curr = playerRef.current.getCurrentTime() || 0;
        const dur = playerRef.current.getDuration() || 1;
        if (dur > 0) {
          setProgress((curr / dur) * 100);
          setCurrentTimeStr(formatTime(curr));
          setDurationStr(formatTime(dur));
        }
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  // Handle Volume change
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setVolume(val);
    if (playerRef.current && playerRef.current.setVolume) {
      playerRef.current.setVolume(val);
    }
    if (val === 0) setIsMuted(true);
    else setIsMuted(false);
  };

  // Toggle Mute
  const toggleMute = () => {
    if (!playerRef.current) return;
    if (isMuted) {
      playerRef.current.unMute();
      playerRef.current.setVolume(volume || 50);
      setIsMuted(false);
    } else {
      playerRef.current.mute();
      setIsMuted(true);
    }
  };

  // Handle Progress Seeking
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const pct = parseFloat(e.target.value);
    setProgress(pct);
    if (playerRef.current && playerRef.current.getDuration && playerRef.current.seekTo) {
      const dur = playerRef.current.getDuration();
      const targetTime = (pct / 100) * dur;
      playerRef.current.seekTo(targetTime, true);
    }
  };

  return (
    <>
      {/* Hidden YouTube Player Iframe */}
      <div className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0" id="yt-player-container" />

      {/* Playlist Drawer Overlay */}
      {showPlaylistDrawer && (
        <div className="fixed bottom-24 right-4 z-50 w-full max-w-sm rounded-3xl border border-orange-500/30 bg-black/90 p-4 shadow-2xl backdrop-blur-2xl">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-mono text-xs font-bold text-orange-400 uppercase tracking-wider">
              PLAYLIST QUEUE ({allTracks.length} TAPES)
            </span>
            <button
              onClick={() => setShowPlaylistDrawer(false)}
              className="text-stone-400 hover:text-white"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
          <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1">
            {allTracks.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  onSelectTrack(t);
                  setShowPlaylistDrawer(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl p-2 text-left text-xs transition ${
                  t.id === currentTrack.id
                    ? 'bg-orange-600 text-white font-bold'
                    : 'bg-white/5 text-stone-300 hover:bg-white/10'
                }`}
              >
                <div className="truncate pr-2">
                  <div className="font-serif italic text-sm">{t.title}</div>
                  <div className="text-[10px] text-stone-400">{t.singers}</div>
                </div>
                <span className="font-mono text-[9px] shrink-0 opacity-80">{t.cassetteNumber}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Detailed Info Modal Overlay */}
      {showDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-lg rounded-3xl border border-orange-500/30 bg-stone-950 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs font-bold text-orange-400 uppercase tracking-wider">CASSETTE METADATA & LYRICS</span>
              <button onClick={() => setShowDetails(false)} className="text-stone-400 hover:text-white">
                ✕
              </button>
            </div>
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-600 text-white font-bold font-mono">
                  {currentTrack.cassetteNumber}
                </div>
                <div>
                  <h3 className="font-serif italic text-xl font-normal text-white">{currentTrack.title}</h3>
                  <p className="text-xs text-amber-300 font-mono">{currentTrack.singers}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 text-xs text-stone-300 space-y-1 font-sans">
                <div><strong>Movie / Album:</strong> {currentTrack.movieOrAlbum}</div>
                {currentTrack.musicDirector && <div><strong>Music Director:</strong> {currentTrack.musicDirector}</div>}
                {currentTrack.lyricsWriter && <div><strong>Lyrics:</strong> {currentTrack.lyricsWriter}</div>}
                <div><strong>Mood:</strong> {currentTrack.mood}</div>
              </div>

              <div className="rounded-2xl border border-orange-500/20 bg-orange-950/30 p-4 text-center font-serif italic text-amber-200">
                "{currentTrack.quote}"
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Glassmorphism Fixed Bottom Music Player */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-black/80 px-4 py-3 shadow-[0_-10px_30px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
          
          {/* Track Info Section */}
          <div className="flex items-center gap-3 md:w-1/4">
            {/* Spinning Cassette Thumbnail */}
            <div
              className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 shadow-md ${
                isPlaying ? 'animate-spin-slow' : ''
              }`}
              style={{ backgroundColor: currentTrack.cassetteColor }}
            >
              <Disc className="h-7 w-7 text-white/90" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="truncate font-serif italic text-base font-normal text-white">
                  {currentTrack.title}
                </span>
                <button
                  onClick={() => setShowDetails(true)}
                  title="Track Details & Quote"
                  className="text-stone-400 hover:text-orange-400"
                >
                  <Info className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="truncate text-xs text-amber-300/80 font-mono">
                {currentTrack.singers}
              </p>
            </div>
          </div>

          {/* Center Playback Controls & Seek Bar */}
          <div className="flex flex-col items-center gap-1.5 md:w-1/2">
            
            {/* Buttons Row */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsShuffle(!isShuffle)}
                title="Shuffle Queue"
                className={`text-stone-400 transition hover:text-white ${isShuffle ? 'text-orange-400' : ''}`}
              >
                <Shuffle className="h-4 w-4" />
              </button>

              <button
                onClick={onPrevTrack}
                title="Previous Track"
                className="text-stone-300 transition hover:text-white active:scale-95"
              >
                <SkipBack className="h-5 w-5" />
              </button>

              <button
                onClick={onTogglePlay}
                title={isPlaying ? 'Pause' : 'Play'}
                className={`flex h-10 w-10 items-center justify-center rounded-full border text-white shadow-lg transition active:scale-95 ${
                  isPlaying
                    ? 'border-orange-500 bg-orange-600 shadow-[0_0_15px_rgba(255,78,0,0.7)]'
                    : 'border-emerald-500 bg-emerald-600 hover:bg-emerald-500'
                }`}
              >
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
              </button>

              <button
                onClick={onNextTrack}
                title="Next Track"
                className="text-stone-300 transition hover:text-white active:scale-95"
              >
                <SkipForward className="h-5 w-5" />
              </button>

              <button
                onClick={() => setIsRepeat(!isRepeat)}
                title="Repeat Current Track"
                className={`text-stone-400 transition hover:text-white ${isRepeat ? 'text-orange-400' : ''}`}
              >
                <Repeat className="h-4 w-4" />
              </button>
            </div>

            {/* Seek Bar Slider */}
            <div className="flex w-full items-center gap-2 font-mono text-[11px] text-stone-400">
              <span className="w-9 text-right">{currentTimeStr}</span>
              <input
                type="range"
                min="0"
                max="100"
                step="0.1"
                value={progress}
                onChange={handleSeek}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-white/10 accent-orange-500 focus:outline-none"
              />
              <span className="w-9">{durationStr}</span>
            </div>

          </div>

          {/* Right Volume & Extra Tools */}
          <div className="flex items-center justify-end gap-3 md:w-1/4">
            
            {/* Playlist Drawer Toggle */}
            <button
              onClick={() => setShowPlaylistDrawer(!showPlaylistDrawer)}
              title="Show Playlist Queue"
              className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-stone-300 hover:border-orange-500/50 hover:text-white"
            >
              <ListMusic className="h-4 w-4 text-orange-400" />
              <span className="hidden lg:inline text-[11px] font-mono font-bold tracking-wider">QUEUE</span>
            </button>

            {/* Keyboard Shortcuts Overlay Trigger */}
            <button
              onClick={onOpenKeyboardShortcuts}
              title="Keyboard Shortcuts Guide"
              className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-stone-300 hover:border-orange-500/50 hover:text-white"
            >
              <Keyboard className="h-4 w-4 text-orange-400" />
            </button>

            {/* Volume Control */}
            <div className="flex items-center gap-1.5">
              <button onClick={toggleMute} className="text-stone-400 hover:text-white">
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4 text-orange-500" />
                ) : (
                  <Volume2 className="h-4 w-4 text-stone-300" />
                )}
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="h-1.5 w-20 cursor-pointer appearance-none rounded-lg bg-white/10 accent-orange-500 focus:outline-none"
              />
            </div>

          </div>

        </div>
      </div>
    </>
  );
};

import React, { useState } from 'react';
import { 
  Palette, Volume2, Zap, Radio, Disc, Play, Sparkles, BookOpen, Lamp, Bell
} from 'lucide-react';
import { Track } from '../types';
import { 
  playCassetteClickSound, 
  playRadioStaticSound, 
  playTapeRewindSound, 
  playVinylCrackleSound,
  playBrushStrokeSound,
  playStudyBellSound
} from '../utils/audioSynth';

interface NostalgiaWallProps {
  tracks: Track[];
  currentTrack: Track;
  onSelectTrack: (track: Track) => void;
  isPlaying: boolean;
  onTriggerHorn: () => void;
}

export const NostalgiaWall: React.FC<NostalgiaWallProps> = ({
  tracks,
  currentTrack,
  onSelectTrack,
  isPlaying,
  onTriggerHorn
}) => {
  const [brushStrokesCount, setBrushStrokesCount] = useState(0);
  const [focusLevel, setFocusLevel] = useState(85);
  const [isChimed, setIsChimed] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'romantic' | 'lofi' | 'high-bass'>('all');

  // Handle Brush Stroke Toy
  const handleBrushStroke = () => {
    setBrushStrokesCount((prev) => prev + 1);
    playBrushStrokeSound();
  };

  // Handle Study Bell Chime
  const handleChimeBell = () => {
    setIsChimed(true);
    playStudyBellSound();
    setFocusLevel((prev) => Math.min(100, prev + 5));
    setTimeout(() => setIsChimed(false), 400);
  };

  // Handle Static Knob
  const handleStaticKnob = () => {
    playRadioStaticSound(350);
  };

  // Handle Vinyl Crackle
  const handleCrackleClick = () => {
    playVinylCrackleSound();
  };

  // Filter tracks
  const filteredTracks = tracks.filter((t) => {
    if (selectedCategory === 'romantic') return t.mood.toLowerCase().includes('romantic') || t.mood.toLowerCase().includes('acoustic');
    if (selectedCategory === 'lofi') return t.mood.toLowerCase().includes('lofi') || t.mood.toLowerCase().includes('chill') || t.mood.toLowerCase().includes('study');
    if (selectedCategory === 'high-bass') return t.mood.toLowerCase().includes('bass') || t.mood.toLowerCase().includes('rhythm') || t.mood.toLowerCase().includes('beats');
    return true;
  });

  return (
    <section className="mx-auto my-8 w-full max-w-5xl px-4 z-10 relative">
      
      {/* Section Header */}
      <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase text-amber-400">
            <Sparkles className="h-4 w-4" />
            STUDIO WALL ARTIFACTS & LO-FI JUKEBOX RACK
          </div>
          <h2 className="font-serif italic text-2xl font-normal text-white sm:text-3xl">
            STUDIO CANVAS JUKEBOX • Wall Painting & Study Sounds
          </h2>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'ALL 14 CANVASES' },
            { id: 'lofi', label: '🌙 STUDY LOFI' },
            { id: 'romantic', label: '❤️ ACOUSTIC NOOK' },
            { id: 'high-bass', label: '🎨 MURAL RHYTHM' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`rounded-xl px-3.5 py-1.5 font-mono text-xs font-bold transition tracking-wider ${
                selectedCategory === cat.id
                  ? 'bg-amber-600 text-white shadow-md shadow-amber-600/40'
                  : 'bg-white/5 text-stone-400 border border-white/10 hover:bg-white/10 hover:text-stone-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Interactive Memory Toys Grid */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        
        {/* Item 1: Brush Stroke Test */}
        <div className="glass-card p-5 transition hover:border-amber-500/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono tracking-widest uppercase text-amber-400">MURAL STROKE</span>
            <span className="rounded bg-amber-950/60 border border-amber-500/30 px-2 py-0.5 text-[10px] font-mono text-amber-300">INTERACTIVE</span>
          </div>
          <h3 className="font-serif italic text-lg font-normal text-white">Brush Stroke Sound</h3>
          <p className="mt-1 text-xs text-stone-400">
            Click brush to hear natural bristle friction!
          </p>

          <div className="my-4 flex items-center justify-center">
            <button
              onClick={handleBrushStroke}
              title="Click Brush to stroke wall!"
              className="group relative flex h-20 w-20 items-center justify-center rounded-full border border-amber-500/50 bg-black/50 shadow-inner active:scale-95"
            >
              <Palette className="h-9 w-9 text-amber-400 transition-transform duration-300 group-hover:scale-110" />
              <span className="absolute -bottom-2 rounded bg-amber-600 px-2 py-0.5 text-[9px] font-mono font-bold text-white shadow">
                SWIPE BRUSH
              </span>
            </button>
          </div>
          <div className="text-center font-mono text-[10px] text-stone-500">
            STROKES PAINTED: {brushStrokesCount}
          </div>
        </div>

        {/* Item 2: Study Concentration Bell */}
        <div className="glass-card p-5 transition hover:border-orange-500/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono tracking-widest uppercase text-orange-400">STUDIO BELL</span>
            <span className="rounded bg-orange-950/60 border border-orange-500/30 px-2 py-0.5 text-[10px] font-mono text-orange-300">FOCUS CHIME</span>
          </div>
          <h3 className="font-serif italic text-lg font-normal text-white">Pomodoro Chime Bell</h3>
          <p className="mt-1 text-xs text-stone-400">
            Ring bell to boost study room concentration!
          </p>

          <div className="my-4 flex items-center justify-center">
            <button
              onClick={handleChimeBell}
              title="Click to Chime Bell!"
              className={`flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-orange-500 bg-orange-500/20 text-orange-300 shadow-[0_0_15px_rgba(217,119,6,0.3)] transition ${
                isChimed ? 'scale-110 bg-orange-500 text-white shadow-lg' : 'hover:scale-105 active:scale-95'
              }`}
            >
              <Bell className="h-8 w-8 text-orange-400 animate-bounce" />
              <span className="mt-1 text-[10px] font-mono font-bold">RING!</span>
            </button>
          </div>
          <div className="text-center font-mono text-[10px] text-stone-500">
            FOCUS LEVEL: {focusLevel}%
          </div>
        </div>

        {/* Item 3: Steaming Chai Break */}
        <div className="glass-card p-5 transition hover:border-emerald-500/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono tracking-widest uppercase text-emerald-400">STUDY BREAK</span>
            <span className="rounded bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-mono text-emerald-300">CHAI NOOK</span>
          </div>
          <h3 className="font-serif italic text-lg font-normal text-white">Steaming Cardamom Chai</h3>
          <p className="mt-1 text-xs text-stone-400">
            Sip hot chai while painting your studio wall!
          </p>

          <div className="my-4 flex items-center justify-center">
            <button
              onClick={onTriggerHorn}
              title="Click to take chai break!"
              className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-emerald-500/60 bg-emerald-950/40 text-emerald-300 transition hover:scale-105 active:scale-95"
            >
              <span className="text-2xl animate-bounce">☕</span>
              <span className="mt-1 text-[10px] font-mono font-bold text-emerald-300">CHAI BREAK</span>
            </button>
          </div>
          <div className="text-center font-mono text-[10px] text-stone-500">
            STATUS: PIPING HOT & REFRESHING
          </div>
        </div>

        {/* Item 4: Analog Studio Static & Vinyl Grain */}
        <div className="glass-card p-5 transition hover:border-purple-500/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono tracking-widest uppercase text-purple-400">RADIO TUNING</span>
            <span className="rounded bg-purple-950/60 border border-purple-500/30 px-2 py-0.5 text-[10px] font-mono text-purple-300">LO-FI GRAIN</span>
          </div>
          <h3 className="font-serif italic text-lg font-normal text-white">Studio Vinyl Grain</h3>
          <p className="mt-1 text-xs text-stone-400">
            Click to test warm vinyl crackle or static!
          </p>

          <div className="my-4 flex justify-center gap-3">
            <button
              onClick={handleStaticKnob}
              title="Play FM Static Sound"
              className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl border border-purple-500/30 bg-black/50 text-purple-300 transition hover:bg-purple-900/40 active:scale-95"
            >
              <Radio className="h-6 w-6 text-purple-400" />
              <span className="mt-1 text-[9px] font-mono font-bold">STATIC</span>
            </button>

            <button
              onClick={handleCrackleClick}
              title="Play Vinyl Tape Crackle"
              className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl border border-amber-500/30 bg-black/50 text-amber-300 transition hover:bg-amber-900/40 active:scale-95"
            >
              <Disc className="h-6 w-6 text-amber-400" />
              <span className="mt-1 text-[9px] font-mono font-bold">CRACKLE</span>
            </button>
          </div>
          <div className="text-center font-mono text-[10px] text-stone-500">
            AUDIOPHILE LO-FI ATMOSPHERE
          </div>
        </div>

      </div>

      {/* Cassette Tape / Studio Track Collection Jukebox Rack */}
      <div className="glass-card p-6 md:p-8">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-amber-500 animate-pulse" />
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              STUDIO MURAL PLAYLIST ({filteredTracks.length} TRACKS)
            </h3>
          </div>
          <span className="text-xs text-stone-400 font-mono tracking-wider">
            CLICK ANY TRACK TO LOAD & PLAY
          </span>
        </div>

        {/* Track Grid */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTracks.map((track) => {
            const isCurrent = track.id === currentTrack.id;
            return (
              <button
                key={track.id}
                onClick={() => onSelectTrack(track)}
                className={`group relative flex items-center justify-between rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                  isCurrent
                    ? 'border-amber-500 bg-amber-950/30 shadow-[0_0_20px_rgba(245,158,11,0.35)] ring-1 ring-amber-500'
                    : 'border-white/10 bg-black/40 hover:border-amber-500/30 hover:bg-black/60'
                }`}
              >
                {/* Left Badge Color Bar */}
                <div
                  className="mr-3 h-12 w-2 shrink-0 rounded-full shadow-sm"
                  style={{ backgroundColor: track.cassetteColor }}
                />

                {/* Track Details */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase text-stone-400">
                      {track.cassetteNumber}
                    </span>
                    <span className="rounded bg-white/10 px-1.5 py-0.2 font-mono text-[9px] text-amber-300">
                      {track.mood}
                    </span>
                  </div>

                  <h4 className="truncate font-serif italic text-base font-normal text-white group-hover:text-amber-300">
                    {track.title}
                  </h4>

                  <p className="truncate text-xs text-stone-400">
                    {track.singers} • {track.movieOrAlbum}
                  </p>
                </div>

                {/* Right Play Indicator */}
                <div className="ml-2 shrink-0">
                  {isCurrent && isPlaying ? (
                    <div className="flex items-center gap-1 text-amber-500">
                      <span className="h-4 w-1 animate-pulse bg-amber-500 rounded" />
                      <span className="h-6 w-1 animate-pulse bg-amber-400 rounded delay-100" />
                      <span className="h-3 w-1 animate-pulse bg-amber-600 rounded delay-200" />
                    </div>
                  ) : (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-stone-300 group-hover:bg-amber-600 group-hover:text-white">
                      <Play className="h-4 w-4 ml-0.5" />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

      </div>

    </section>
  );
};


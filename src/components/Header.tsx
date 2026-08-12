import React from 'react';
import { Radio, Sparkles, Volume2, Flame, Award } from 'lucide-react';
import { RadioStation } from '../types';

interface HeaderProps {
  currentStation: RadioStation;
  onSelectStation: (station: RadioStation) => void;
  stations: RadioStation[];
  isPlaying: boolean;
  onTriggerHorn: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentStation,
  onSelectStation,
  stations,
  isPlaying,
  onTriggerHorn
}) => {
  return (
    <header className="relative w-full overflow-hidden border-b border-white/10 bg-black/40 backdrop-blur-xl px-4 py-6 md:px-8 z-20">
      {/* Background Subtle Warm Gradient Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-orange-600/10 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        
        {/* Left Section: Branding & Main Title */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          
          {/* Top Tag Badges */}
          <div className="mb-2.5 flex flex-wrap items-center justify-center gap-2 md:justify-start">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-950/40 px-3 py-1 text-[11px] font-mono tracking-wider text-orange-300 shadow-[0_0_12px_rgba(255,78,0,0.2)]">
              <span className={`h-2 w-2 rounded-full ${isPlaying ? 'animate-ping bg-orange-500' : 'bg-orange-700'}`} />
              LIVE ON AIR • {currentStation.frequency} MHz
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-mono tracking-wider text-stone-300">
              <Sparkles className="h-3.5 w-3.5 text-orange-400" />
              RETRO CASSETTE & FM NOSTALGIA
            </span>

            <button
              onClick={onTriggerHorn}
              title="Click to Honk Auto Horn!"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-[11px] font-mono tracking-wider text-amber-300 transition hover:bg-amber-500/20 active:scale-95"
            >
              <Volume2 className="h-3.5 w-3.5 text-amber-400" />
              🛺 AUTO HORN
            </button>
          </div>

          {/* Large Memorable Title matching topic */}
          <div className="flex flex-wrap items-baseline justify-center gap-3 md:justify-start">
            <h1 className="font-serif italic text-4xl font-normal tracking-tight text-white sm:text-5xl lg:text-6xl drop-shadow-[0_4px_20px_rgba(255,78,0,0.3)]">
              बजाते रहो!
            </h1>
            <span className="text-xl font-mono tracking-[0.2em] text-orange-500 uppercase sm:text-2xl">
              BAJAATE RAHO
            </span>
          </div>

          <p className="mt-1.5 text-xs font-mono tracking-wider text-stone-400 uppercase sm:text-sm">
            93.5 RED FM VIBES • CASSETTE BOOMBOX • 2000s BOLLYWOOD SUPERHITS
          </p>
        </div>

        {/* Right Section: Radio Station Quick Presets */}
        <div className="flex flex-col items-center gap-2.5 md:items-end">
          <div className="text-[10px] font-mono tracking-[0.25em] uppercase text-orange-400/90 flex items-center gap-1.5">
            <Radio className="h-4 w-4 text-orange-500 animate-pulse" />
            SELECT FM FREQUENCY STATION
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {stations.map((st) => {
              const isSelected = st.id === currentStation.id;
              return (
                <button
                  key={st.id}
                  onClick={() => onSelectStation(st)}
                  className={`group relative overflow-hidden rounded-xl px-3.5 py-2 text-xs font-mono tracking-wider transition-all duration-200 active:scale-95 ${
                    isSelected
                      ? 'border border-orange-500 bg-orange-600/90 text-white shadow-[0_0_20px_rgba(255,78,0,0.4)]'
                      : 'border border-white/10 bg-white/5 text-stone-300 hover:border-orange-500/40 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span>{st.frequency}</span>
                    <span className="text-[10px] opacity-70">{st.name.split(' ')[0]}</span>
                  </div>
                  {isSelected && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-300" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="text-right text-[11px] text-stone-400 flex items-center gap-1 font-mono">
            <Flame className="h-3.5 w-3.5 text-orange-500" />
            <span>Tagline: <strong className="text-amber-300 font-sans">{currentStation.tagline}</strong></span>
          </div>
        </div>

      </div>

      {/* Decorative Dial Frequency Ticker Bar below header */}
      <div className="mt-6 border-t border-white/10 pt-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between text-[11px] font-mono tracking-wider text-stone-400">
          <div className="flex items-center gap-3 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="rounded-md bg-orange-950/60 px-2 py-0.5 text-orange-400 border border-orange-500/30">
              FM 88.0 - 108.0 MHz
            </span>
            <span className="hidden sm:inline text-stone-400">
              STEREO BROADCAST • DOLBY NR • AUTO-REVERSE TAPE DECK
            </span>
          </div>

          <div className="flex items-center gap-2 text-amber-400/90">
            <Award className="h-3.5 w-3.5 text-amber-400" />
            <span className="font-mono text-[10px] tracking-widest uppercase hidden xs:inline">No.1 Retro Indian Music Player</span>
          </div>
        </div>
      </div>
    </header>
  );
};

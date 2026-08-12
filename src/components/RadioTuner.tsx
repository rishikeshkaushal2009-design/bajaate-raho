import React from 'react';
import { RadioStation } from '../types';
import { Radio, Sparkles, BookOpen, Palette } from 'lucide-react';

interface RadioTunerProps {
  stations: RadioStation[];
  currentStation: RadioStation;
  onSelectStation: (station: RadioStation) => void;
}

export const RadioTuner: React.FC<RadioTunerProps> = ({
  stations,
  currentStation,
  onSelectStation,
}) => {
  return (
    <section className="mx-auto my-8 w-full max-w-5xl px-4 z-10 relative">
      <div className="glass-card p-6 md:p-8">
        
        {/* Header */}
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.25em] uppercase text-amber-400">
              <Radio className="h-4 w-4 text-amber-500 animate-pulse" />
              STUDIO AMBIENT & FOCUS STATIONS
            </div>
            <h3 className="font-serif italic text-2xl font-normal text-white sm:text-3xl">
              Study & Wall Painting Channels
            </h3>
          </div>
          <div className="rounded-full bg-amber-950/60 px-3.5 py-1 text-xs font-mono tracking-wider text-amber-300 border border-amber-500/30">
            CURRENT TUNED: {currentStation.frequency} MHz
          </div>
        </div>

        {/* Station Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stations.map((st) => {
            const isSelected = st.id === currentStation.id;
            return (
              <div
                key={st.id}
                onClick={() => onSelectStation(st)}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-5 transition-all duration-300 ${
                  isSelected
                    ? 'border-amber-500 bg-amber-950/30 shadow-[0_0_25px_rgba(245,158,11,0.3)] ring-1 ring-amber-500'
                    : 'border-white/10 bg-black/40 hover:border-amber-500/40 hover:bg-black/60'
                }`}
              >
                {/* Station Badge Header */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="rounded-lg px-2.5 py-1 font-mono text-xs font-bold text-white shadow-sm"
                    style={{ backgroundColor: st.color }}
                  >
                    {st.frequency} MHz
                  </span>
                  {isSelected && (
                    <span className="flex items-center gap-1 rounded-full bg-amber-600 px-2.5 py-0.5 text-[10px] font-mono tracking-wider text-white shadow-[0_0_8px_rgba(245,158,11,0.8)]">
                      <Sparkles className="h-3 w-3" />
                      TUNED IN
                    </span>
                  )}
                </div>

                {/* Station Name & Tagline */}
                <h4 className="font-serif italic text-xl font-normal text-white group-hover:text-amber-300">
                  {st.name}
                </h4>

                <p className="mt-1 font-mono text-xs font-medium text-amber-300">
                  "{st.tagline}"
                </p>

                <p className="mt-2 text-xs text-stone-400 leading-relaxed">
                  {st.description}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] font-mono text-stone-500">
                  <span className="flex items-center gap-1 text-stone-400">
                    <BookOpen className="h-3.5 w-3.5 text-amber-500" />
                    LO-FI FOCUS
                  </span>
                  <span className="text-amber-300/80 group-hover:underline">Click to Tune →</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};


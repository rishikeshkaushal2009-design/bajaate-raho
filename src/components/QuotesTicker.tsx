import React, { useState, useEffect } from 'react';
import { NOSTALGiC_QUOTES } from '../data/quotes';
import { Radio, Quote as QuoteIcon, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export const QuotesTicker: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % NOSTALGiC_QUOTES.length);
        setIsFading(false);
      }, 300);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % NOSTALGiC_QUOTES.length);
      setIsFading(false);
    }, 200);
  };

  const handlePrev = () => {
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + NOSTALGiC_QUOTES.length) % NOSTALGiC_QUOTES.length);
      setIsFading(false);
    }, 200);
  };

  const currentQuote = NOSTALGiC_QUOTES[currentIndex];

  return (
    <section className="mx-auto my-6 w-full max-w-5xl px-4 z-10 relative">
      <div className="glass-card p-5">
        
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          
          {/* Icon & Label */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 shadow-sm">
              <QuoteIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs font-mono tracking-[0.2em] uppercase text-amber-400">
                <Sparkles className="h-3.5 w-3.5" />
                STUDIO MANTRAS & CREATIVE INSPIRATION
              </div>
              <div className="text-[11px] font-mono text-stone-400">
                CHANGES AUTOMATICALLY EVERY 5s • {currentIndex + 1} OF {NOSTALGiC_QUOTES.length}
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2 self-end sm:self-center">
            <button
              onClick={handlePrev}
              title="Previous Quote"
              className="rounded-xl border border-white/10 bg-white/5 p-2 text-stone-300 transition hover:border-amber-500/50 hover:bg-white/10 hover:text-white active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={handleNext}
              title="Next Quote"
              className="rounded-xl border border-white/10 bg-white/5 p-2 text-stone-300 transition hover:border-amber-500/50 hover:bg-white/10 hover:text-white active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

        </div>

        {/* Dynamic Animated Content */}
        <div
          className={`mt-4 rounded-xl border border-white/10 bg-black/40 p-4 transition-opacity duration-300 ${
            isFading ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-950/60 px-2.5 py-0.5 text-[10px] font-mono tracking-wider text-amber-300 border border-amber-500/30">
              <Radio className="h-3 w-3" />
              {currentQuote.tag}
            </span>
            <span className="text-[11px] font-mono text-amber-300/90">
              — {currentQuote.speaker}
            </span>
          </div>

          <p className="font-serif italic text-xl font-normal text-white sm:text-2xl leading-relaxed">
            "{currentQuote.hindiQuote}"
          </p>

          <p className="mt-1 text-xs italic text-stone-400 sm:text-sm font-sans">
            Translation: {currentQuote.englishTranslation}
          </p>
        </div>

      </div>
    </section>
  );
};

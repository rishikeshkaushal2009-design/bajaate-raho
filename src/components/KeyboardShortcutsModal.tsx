import React from 'react';
import { X, Keyboard, Volume2, RotateCcw, Play, SkipForward, Radio, Flame } from 'lucide-react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'SPACE', desc: 'Play / Pause Music', icon: Play },
    { key: '← / →', desc: 'Previous / Next Track', icon: SkipForward },
    { key: 'R', desc: 'Rewind Cassette Tape (Click Sound!)', icon: RotateCcw },
    { key: 'H', desc: 'Honk Pappu Auto Rickshaw Horn', icon: Volume2 },
    { key: 'M', desc: 'Mute / Unmute Audio Volume', icon: Volume2 },
    { key: 'F', desc: 'Switch FM Radio Station Preset', icon: Radio },
    { key: 'B', desc: 'Toggle Bass Boost Mode', icon: Flame },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="relative w-full max-w-md rounded-3xl border border-orange-500/30 bg-stone-950 p-6 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2 text-white">
            <Keyboard className="h-5 w-5 text-orange-500" />
            <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-orange-400">
              RETRO KEYBOARD CONTROLS
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-full bg-white/10 p-1.5 text-stone-400 hover:bg-white/20 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Shortcuts List */}
        <div className="mt-4 space-y-3">
          {shortcuts.map((sc) => {
            const Icon = sc.icon;
            return (
              <div
                key={sc.key}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-950/60 border border-orange-500/30 text-orange-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-medium text-stone-300">{sc.desc}</span>
                </div>
                <kbd className="rounded-lg border border-orange-500/40 bg-orange-950/60 px-2.5 py-1 font-mono text-xs font-bold text-orange-300 shadow-sm">
                  {sc.key}
                </kbd>
              </div>
            );
          })}
        </div>

        <p className="mt-5 text-center text-[11px] font-mono text-stone-500">
          Try pressing any of these keys anywhere on the page for instant retro feedback!
        </p>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { 
  Timer, Play, Pause, RotateCcw, Plus, CheckCircle, 
  Trash2, Volume2, CloudRain, Coffee, Wind, Bell, Sparkles, StickyNote
} from 'lucide-react';
import { StudyNote, AmbientLayer } from '../types';
import { playStudyBellSound, playLampSwitchSound } from '../utils/audioSynth';

export const StudyFocusNook: React.FC = () => {
  // Timer State
  const [timerMinutes, setTimerMinutes] = useState<number>(60);
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(60 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [timerMode, setTimerMode] = useState<'study' | 'shortBreak' | 'longBreak'>('study');
  const [completedSprints, setCompletedSprints] = useState<number>(0);

  // Sticky Notes Wall State
  const [notes, setNotes] = useState<StudyNote[]>([
    {
      id: 'n1',
      title: 'Mural Design',
      content: '🎨 Complete sunset gradient mural background on study wall',
      color: '#fef08a',
      completed: true,
      createdAt: '1 hour ago',
    },
    {
      id: 'n2',
      title: 'Math Sprint',
      content: '📚 Solve 10 Calculus problems during 25min study sprint',
      color: '#bae6fd',
      completed: false,
      createdAt: '30 mins ago',
    },
    {
      id: 'n3',
      title: 'Chai Break',
      content: '☕ Cardamom chai break & listen to Retro Lo-Fi track',
      color: '#fbcfe8',
      completed: false,
      createdAt: 'Just now',
    },
  ]);
  const [newNoteText, setNewNoteText] = useState('');
  const [selectedNoteColor, setSelectedNoteColor] = useState('#fef08a');

  // Ambient Mixer State
  const [ambientLayers, setAmbientLayers] = useState<AmbientLayer[]>([
    { id: 'rain', name: 'Studio Window Rain', iconName: 'CloudRain', volume: 60, isPlaying: true, color: '#0284c7' },
    { id: 'cafe', name: 'Late Night Cafe & Chai', iconName: 'Coffee', volume: 40, isPlaying: false, color: '#d97706' },
    { id: 'wind', name: 'Cozy Room Fan Breeze', iconName: 'Wind', volume: 30, isPlaying: false, color: '#0d9488' },
  ]);

  // Pomodoro Countdown Timer
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timeLeftSeconds > 0) {
      interval = setInterval(() => {
        setTimeLeftSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timeLeftSeconds === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      playStudyBellSound();
      if (timerMode === 'study') {
        setCompletedSprints((prev) => prev + 1);
        alert('🎉 Study Sprint Completed! Time for a refreshing break.');
      } else {
        alert('🔔 Break is over! Ready for your next focus session?');
      }
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeftSeconds, timerMode]);

  const handleSelectTimerMode = (mode: 'study' | 'shortBreak' | 'longBreak', minutes: number) => {
    setTimerMode(mode);
    setTimerMinutes(minutes);
    setTimeLeftSeconds(minutes * 60);
    setIsTimerRunning(false);
    playLampSwitchSound();
  };

  const toggleTimer = () => {
    setIsTimerRunning((prev) => !prev);
    playLampSwitchSound();
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimeLeftSeconds(timerMinutes * 60);
  };

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Add Sticky Note
  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    const newNote: StudyNote = {
      id: `n-${Date.now()}`,
      title: 'Study Note',
      content: newNoteText.trim(),
      color: selectedNoteColor,
      completed: false,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setNotes((prev) => [newNote, ...prev]);
    setNewNoteText('');
    playLampSwitchSound();
  };

  const toggleNoteComplete = (id: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, completed: !n.completed } : n))
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  // Toggle Ambient Sound Layer
  const toggleAmbientLayer = (id: string) => {
    setAmbientLayers((prev) =>
      prev.map((l) => (l.id === id ? { ...l, active: !l.active } : l))
    );
    playLampSwitchSound();
  };

  const changeAmbientVolume = (id: string, volume: number) => {
    setAmbientLayers((prev) =>
      prev.map((l) => (l.id === id ? { ...l, volume } : l))
    );
  };

  return (
    <section className="relative mx-auto my-6 w-full max-w-5xl px-4 z-10">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        
        {/* Left Column: Pomodoro Focus Timer & Ambient Mixer */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          
          {/* Pomodoro Timer Card */}
          <div className="glass-card relative overflow-hidden p-6 text-center">
            <div className="mb-4 flex items-center justify-between border-b border-amber-900/30 pb-3">
              <div className="flex items-center gap-2">
                <Timer className="h-5 w-5 text-amber-400" />
                <span className="font-mono text-xs font-bold tracking-widest text-amber-300 uppercase">
                  FOCUS POMODORO TIMER
                </span>
              </div>
              <span className="rounded-full bg-amber-950/60 px-2.5 py-0.5 font-mono text-[11px] text-amber-300 border border-amber-500/30">
                🎯 {completedSprints} Sprints Done
              </span>
            </div>

            {/* Timer Preset Mode Switcher */}
            <div className="mb-6 flex flex-wrap justify-center gap-2 rounded-xl bg-black/50 p-1">
              {[
                { id: 'study', label: '60m (1 hr) Focus', minutes: 60 },
                { id: 'study25', label: '25m Focus', minutes: 25 },
                { id: 'shortBreak', label: '5m Break', minutes: 5 },
                { id: 'longBreak', label: '15m Rest', minutes: 15 },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => handleSelectTimerMode(m.id as any, m.minutes)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-mono transition ${
                    timerMinutes === m.minutes
                      ? 'bg-amber-600 text-white font-bold shadow-md'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Large Digital Clock Display */}
            <div className="my-4 font-mono text-6xl font-extrabold tracking-tight text-amber-200 drop-shadow-[0_0_20px_rgba(245,158,11,0.4)]">
              {formatTime(timeLeftSeconds)}
            </div>

            {/* Timer Action Buttons */}
            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={toggleTimer}
                className={`flex items-center gap-2 rounded-2xl px-6 py-3 font-mono font-bold text-white shadow-lg transition active:scale-95 ${
                  isTimerRunning ? 'bg-amber-600 shadow-amber-600/40' : 'bg-emerald-600 shadow-emerald-600/40'
                }`}
              >
                {isTimerRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
                {isTimerRunning ? 'PAUSE TIMER' : 'START FOCUS'}
              </button>

              <button
                onClick={resetTimer}
                className="flex items-center gap-1.5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-mono text-xs text-stone-300 hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" />
                RESET
              </button>

              <button
                onClick={playStudyBellSound}
                title="Ring Focus Chime Bell"
                className="flex items-center gap-1.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-3 py-3 font-mono text-xs text-amber-300 hover:bg-amber-500/20"
              >
                <Bell className="h-4 w-4 text-amber-400" />
              </button>
            </div>
          </div>

          {/* Ambient Studio Soundscape Mixer */}
          <div className="glass-card relative overflow-hidden p-6">
            <div className="mb-4 flex items-center gap-2 border-b border-amber-900/30 pb-3">
              <Volume2 className="h-5 w-5 text-amber-400" />
              <span className="font-mono text-xs font-bold tracking-widest text-amber-300 uppercase">
                STUDIO AMBIENT SOUNDSCAPE MIXER
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {ambientLayers.map((layer) => (
                <div key={layer.id} className="rounded-xl border border-white/10 bg-black/40 p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <button
                      onClick={() => toggleAmbientLayer(layer.id)}
                      className="flex items-center gap-2 text-xs font-mono font-bold text-stone-200"
                    >
                      {layer.id === 'rain' && <CloudRain className="h-4 w-4 text-sky-400" />}
                      {layer.id === 'cafe' && <Coffee className="h-4 w-4 text-amber-400" />}
                      {layer.id === 'wind' && <Wind className="h-4 w-4 text-teal-400" />}
                      <span>{layer.name}</span>
                    </button>

                    <button
                      onClick={() => toggleAmbientLayer(layer.id)}
                      className={`rounded-md px-2 py-0.5 text-[10px] font-mono transition ${
                        layer.active
                          ? 'bg-amber-600 text-white font-bold'
                          : 'bg-white/5 text-stone-500'
                      }`}
                    >
                      {layer.active ? 'ACTIVE' : 'MUTED'}
                    </button>
                  </div>

                  {layer.active && (
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-stone-400">VOL:</span>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={layer.volume}
                        onChange={(e) => changeAmbientVolume(layer.id, parseFloat(e.target.value))}
                        className="h-1.5 w-full cursor-pointer appearance-none rounded bg-white/10 accent-amber-500"
                      />
                      <span className="text-[10px] font-mono text-stone-300 w-8">
                        {Math.round(layer.volume * 100)}%
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Interactive Sticky Study Notes Bulletin Board */}
        <div className="glass-card relative flex flex-col overflow-hidden p-6 lg:col-span-7">
          
          <div className="mb-4 flex items-center justify-between border-b border-amber-900/30 pb-3">
            <div className="flex items-center gap-2">
              <StickyNote className="h-5 w-5 text-amber-400" />
              <span className="font-mono text-xs font-bold tracking-widest text-amber-300 uppercase">
                STUDY WALL BULLETIN BOARD
              </span>
            </div>
            <span className="text-[11px] font-mono text-stone-400">
              📌 {notes.length} Sticky Notes
            </span>
          </div>

          {/* Add Sticky Note Form */}
          <form onSubmit={handleAddNote} className="mb-6 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              placeholder="Write a study goal or painting task..."
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              className="flex-1 rounded-xl border border-white/10 bg-black/60 px-4 py-2.5 font-sans text-sm text-stone-100 placeholder-stone-500 focus:border-amber-500 focus:outline-none"
            />

            {/* Note Color Picker */}
            <div className="flex items-center justify-between gap-2 sm:justify-start">
              <div className="flex items-center gap-1">
                {['#fef08a', '#bae6fd', '#fbcfe8', '#bbf7d0', '#e9d5ff'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedNoteColor(c)}
                    className={`h-6 w-6 rounded-full border transition ${
                      selectedNoteColor === c ? 'scale-110 border-white ring-2 ring-amber-500' : 'border-black/20 opacity-70'
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>

              <button
                type="submit"
                className="flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2.5 font-mono text-xs font-bold text-white shadow-md hover:bg-amber-500 active:scale-95"
              >
                <Plus className="h-4 w-4" />
                PIN NOTE
              </button>
            </div>
          </form>

          {/* Sticky Notes Grid */}
          <div className="grid grid-cols-1 gap-4 overflow-y-auto max-h-[440px] pr-1 sm:grid-cols-2">
            {notes.map((note) => (
              <div
                key={note.id}
                className="relative flex flex-col justify-between rounded-2xl p-4 text-stone-900 shadow-lg transition hover:scale-[1.02]"
                style={{ backgroundColor: note.color }}
              >
                {/* Pin Decor */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 text-base">
                  📌
                </div>

                <div className={`mt-2 font-sans text-sm font-medium leading-relaxed ${
                  note.completed ? 'line-through opacity-60' : ''
                }`}>
                  {note.content || note.text}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-2 text-xs font-mono">
                  <button
                    onClick={() => toggleNoteComplete(note.id)}
                    className="flex items-center gap-1 font-bold text-stone-800 hover:text-black"
                  >
                    <CheckCircle className={`h-4 w-4 ${note.completed ? 'text-emerald-700' : 'text-stone-500'}`} />
                    {note.completed ? 'DONE' : 'MARK DONE'}
                  </button>

                  <button
                    onClick={() => deleteNote(note.id)}
                    className="p-1 text-stone-600 hover:text-red-700"
                    title="Remove Sticky Note"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

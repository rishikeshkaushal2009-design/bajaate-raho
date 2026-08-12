/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { PLAYLIST_TRACKS, RADIO_STATIONS } from './data/tracks';
import { Track, RadioStation } from './types';
import { Header } from './components/Header';
import { WallCanvasStudio } from './components/WallCanvasStudio';
import { StudyFocusNook } from './components/StudyFocusNook';
import { RadioTuner } from './components/RadioTuner';
import { QuotesTicker } from './components/QuotesTicker';
import { NostalgiaWall } from './components/NostalgiaWall';
import { MusicPlayer } from './components/MusicPlayer';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { 
  playCassetteClickSound, 
  playTapeRewindSound, 
  playRadioStaticSound, 
  playAutoHornSound,
  playLampSwitchSound 
} from './utils/audioSynth';
import { Palette, BookOpen, Sparkles, Heart } from 'lucide-react';

export default function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStation, setCurrentStation] = useState<RadioStation>(RADIO_STATIONS[0]);
  const [bassBoost, setBassBoost] = useState(false);
  const [keyboardModalOpen, setKeyboardModalOpen] = useState(false);

  // Wall Painting & Study Studio State
  const [activeTab, setActiveTab] = useState<'canvas' | 'study' | 'gallery'>('canvas');
  const [deskLampOn, setDeskLampOn] = useState(true);

  const currentTrack = PLAYLIST_TRACKS[currentTrackIndex];

  // Play / Pause Toggle
  const handleTogglePlay = useCallback(() => {
    playCassetteClickSound();
    setIsPlaying((prev) => !prev);
  }, []);

  // Next Track
  const handleNextTrack = useCallback(() => {
    playCassetteClickSound();
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST_TRACKS.length);
    setIsPlaying(true);
  }, []);

  // Previous Track
  const handlePrevTrack = useCallback(() => {
    playCassetteClickSound();
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST_TRACKS.length) % PLAYLIST_TRACKS.length);
    setIsPlaying(true);
  }, []);

  // Rewind Tape
  const handleRewindTape = useCallback(() => {
    playTapeRewindSound();
  }, []);

  // Trigger Auto Horn
  const handleTriggerHorn = useCallback(() => {
    playAutoHornSound();
  }, []);

  // Toggle Bass Boost
  const handleToggleBassBoost = useCallback(() => {
    playCassetteClickSound();
    setBassBoost((prev) => !prev);
  }, []);

  // Change Station Preset
  const handleSelectStation = useCallback((station: RadioStation) => {
    playRadioStaticSound(300);
    setCurrentStation(station);
  }, []);

  // Toggle Desk Lamp
  const handleToggleDeskLamp = useCallback(() => {
    playLampSwitchSound();
    setDeskLampOn((prev) => !prev);
  }, []);

  // Change Station Frequency from Slider
  const handleStationFrequencyChange = useCallback((freq: number) => {
    playRadioStaticSound(200);
    const matched = RADIO_STATIONS.find((s) => Math.abs(s.frequency - freq) < 0.5);
    if (matched) {
      setCurrentStation(matched);
    } else {
      setCurrentStation({
        id: `custom-${freq}`,
        name: `LO-FI STUDIO ${freq.toFixed(1)} FM`,
        frequency: freq,
        tagline: 'Ambient Study Frequency',
        color: '#f59e0b',
        description: 'Warm analog atmosphere tuned for study concentration and mural painting.'
      });
    }
  }, []);

  // Handle Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNextTrack();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrevTrack();
      } else if (e.code === 'KeyR') {
        e.preventDefault();
        handleRewindTape();
      } else if (e.code === 'KeyH') {
        e.preventDefault();
        handleTriggerHorn();
      } else if (e.code === 'KeyB') {
        e.preventDefault();
        handleToggleBassBoost();
      } else if (e.code === 'KeyL') {
        e.preventDefault();
        handleToggleDeskLamp();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    handleTogglePlay, 
    handleNextTrack, 
    handlePrevTrack, 
    handleRewindTape, 
    handleTriggerHorn, 
    handleToggleBassBoost, 
    handleToggleDeskLamp
  ]);

  return (
    <div className="relative min-h-screen bg-theme-dark font-sans text-stone-100 antialiased selection:bg-amber-600 selection:text-white pb-32 overflow-x-hidden">
      
      {/* Immersive Atmospheric Glow & Grain Texture */}
      <div className="atmosphere-bg" />
      {deskLampOn && <div className="desk-lamp-glow" />}
      <div className="noise-bg" />

      {/* Main Container */}
      <div className="relative z-10">
        
        {/* Studio Header Banner */}
        <Header
          currentStation={currentStation}
          onSelectStation={handleSelectStation}
          stations={RADIO_STATIONS}
          isPlaying={isPlaying}
          onTriggerHorn={handleTriggerHorn}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          deskLampOn={deskLampOn}
          onToggleDeskLamp={handleToggleDeskLamp}
        />

        {/* Rotating Inspiration Ticker */}
        <QuotesTicker />

        {/* Dynamic Studio Views Based on Tab */}
        {activeTab === 'canvas' && (
          <WallCanvasStudio
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onTogglePlay={handleTogglePlay}
            onPrevTrack={handlePrevTrack}
            onNextTrack={handleNextTrack}
            onRewindTape={handleRewindTape}
            currentStation={currentStation}
            onStationFrequencyChange={handleStationFrequencyChange}
            bassBoost={bassBoost}
            onToggleBassBoost={handleToggleBassBoost}
            onTriggerHorn={handleTriggerHorn}
          />
        )}

        {activeTab === 'study' && (
          <StudyFocusNook />
        )}

        {activeTab === 'gallery' && (
          <NostalgiaWall
            tracks={PLAYLIST_TRACKS}
            currentTrack={currentTrack}
            onSelectTrack={(track) => {
              const idx = PLAYLIST_TRACKS.findIndex((t) => t.id === track.id);
              if (idx !== -1) {
                playCassetteClickSound();
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }
            }}
            isPlaying={isPlaying}
            onTriggerHorn={handleTriggerHorn}
          />
        )}

        {/* Studio Ambient & Study Focus Stations */}
        <RadioTuner
          stations={RADIO_STATIONS}
          currentStation={currentStation}
          onSelectStation={handleSelectStation}
        />

        {/* Footer Branding */}
        <footer className="mx-auto my-12 max-w-5xl border-t border-white/10 px-4 pt-8 text-center">
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="flex items-center gap-2 text-base font-serif italic text-white">
              <Palette className="h-5 w-5 text-amber-500 animate-pulse" />
              <span>बजाते रहो! • WALL PAINTING & STUDY STUDIO</span>
            </div>
            <p className="text-xs font-mono text-stone-400 max-w-md tracking-wider opacity-70">
              INTERACTIVE MURAL CANVAS • POMODORO FOCUS NOOK • LO-FI RADIO TUNER
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-xs text-amber-400 font-mono tracking-widest uppercase text-[10px] opacity-80">
              <span>© 1996 - 2026</span>
              <span className="opacity-40">•</span>
              <span>BAJATE RAHO STUDIO</span>
            </div>
          </div>
        </footer>

      </div>

      {/* Glassmorphism Bottom Music Player */}
      <MusicPlayer
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onPrevTrack={handlePrevTrack}
        onNextTrack={handleNextTrack}
        onRewindTape={handleRewindTape}
        onSelectTrack={(t) => {
          const idx = PLAYLIST_TRACKS.findIndex((track) => track.id === t.id);
          if (idx !== -1) {
            playCassetteClickSound();
            setCurrentTrackIndex(idx);
            setIsPlaying(true);
          }
        }}
        allTracks={PLAYLIST_TRACKS}
        onOpenKeyboardShortcuts={() => setKeyboardModalOpen(true)}
      />

      {/* Keyboard Shortcuts Guide Overlay */}
      <KeyboardShortcutsModal
        isOpen={keyboardModalOpen}
        onClose={() => setKeyboardModalOpen(false)}
      />

    </div>
  );
}


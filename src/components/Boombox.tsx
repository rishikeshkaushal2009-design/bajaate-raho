import React from 'react';
import { WallCanvasStudio } from './WallCanvasStudio';
import { Track, RadioStation } from '../types';

interface BoomboxProps {
  currentTrack: Track;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onRewindTape: () => void;
  currentStation: RadioStation;
  onStationFrequencyChange: (frequency: number) => void;
  bassBoost: boolean;
  onToggleBassBoost: () => void;
  onTriggerHorn: () => void;
}

export const Boombox: React.FC<BoomboxProps> = (props) => {
  return <WallCanvasStudio {...props} />;
};


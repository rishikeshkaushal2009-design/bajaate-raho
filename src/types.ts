export interface Track {
  id: string;
  youtubeId: string;
  title: string;
  movieOrAlbum: string;
  singers: string;
  musicDirector?: string;
  lyricsWriter?: string;
  duration?: string;
  cassetteNumber: string;
  cassetteColor: string; // e.g., 'red', 'gold', 'amber', 'purple', 'teal'
  mood: string;
  quote: string;
}

export interface RadioStation {
  id: string;
  name: string;
  frequency: number; // e.g. 93.5
  tagline: string;
  color: string;
  description: string;
}

export type StudyChannel = RadioStation;

export interface StudyNote {
  id: string;
  title?: string;
  content: string;
  text?: string;
  category?: 'study' | 'idea' | 'quote' | 'mural';
  color: string; // hex or tailwind class
  isCompleted?: boolean;
  completed?: boolean;
  createdAt: string;
}

export type PaintTool = 'brush' | 'spray' | 'chalk' | 'roller' | 'eraser';

export type WallTexture = 'brick' | 'plaster' | 'chalkboard' | 'wood' | 'terracotta';

export interface AmbientLayer {
  id: string;
  name: string;
  iconName: string;
  volume: number; // 0 to 100
  isPlaying: boolean;
  color: string;
}


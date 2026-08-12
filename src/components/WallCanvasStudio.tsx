import React, { useState, useEffect, useRef } from 'react';
import { 
  Paintbrush, SprayCan, Eraser, RotateCcw, Download, Trash2, 
  Sparkles, Sliders, Play, Pause, SkipBack, SkipForward, Flame, Volume2, Radio
} from 'lucide-react';
import { Track, RadioStation, PaintTool, WallTexture } from '../types';
import { 
  playBrushStrokeSound, 
  playSprayPaintSound, 
  playPaintSplashSound, 
  playTapeRewindSound 
} from '../utils/audioSynth';

interface WallCanvasStudioProps {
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

export const WallCanvasStudio: React.FC<WallCanvasStudioProps> = ({
  currentTrack,
  isPlaying,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
  onRewindTape,
  currentStation,
  onStationFrequencyChange,
  bassBoost,
  onToggleBassBoost,
  onTriggerHorn,
}) => {
  const [selectedTool, setSelectedTool] = useState<PaintTool>('brush');
  const [selectedColor, setSelectedColor] = useState<string>('#f59e0b');
  const [brushSize, setBrushSize] = useState<number>(12);
  const [selectedTexture, setSelectedTexture] = useState<WallTexture>('brick');
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [frequencyValue, setFrequencyValue] = useState<number>(currentStation?.frequency ?? 93.5);
  const [history, setHistory] = useState<ImageData[]>([]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const visualizerCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Sync internal frequency with station prop
  useEffect(() => {
    if (currentStation?.frequency) {
      setFrequencyValue(currentStation.frequency);
    }
  }, [currentStation]);

  // Color Palette Options
  const palette = [
    { color: '#f59e0b', name: 'Ochre Amber' },
    { color: '#dc2626', name: 'Terracotta Red' },
    { color: '#059669', name: 'Sage Green' },
    { color: '#2563eb', name: 'Cobalt Blue' },
    { color: '#7c3aed', name: 'Deep Violet' },
    { color: '#ec4899', name: 'Rose Pink' },
    { color: '#f8fafc', name: 'Chalk White' },
    { color: '#1e293b', name: 'Charcoal Black' },
  ];

  // Canvas Drawing setup
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Save history state before drawing stroke
    try {
      const currentState = ctx.getImageData(0, 0, canvas.width, canvas.height);
      setHistory((prev) => [...prev.slice(-10), currentState]);
    } catch {
      // ignore
    }

    setIsDrawing(true);
    const pos = getPos(e, canvas);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);

    if (selectedTool === 'spray') {
      playSprayPaintSound();
      drawSpray(ctx, pos.x, pos.y);
    } else {
      playBrushStrokeSound();
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pos = getPos(e, canvas);

    if (selectedTool === 'spray') {
      drawSpray(ctx, pos.x, pos.y);
    } else {
      ctx.lineWidth = brushSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (selectedTool === 'eraser') {
        ctx.globalCompositeOperation = 'destination-out';
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = selectedColor;
        
        if (selectedTool === 'chalk') {
          ctx.strokeStyle = selectedColor;
          ctx.shadowBlur = 2;
          ctx.shadowColor = selectedColor;
        } else if (selectedTool === 'roller') {
          ctx.lineWidth = brushSize * 2.5;
        }
      }

      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const drawSpray = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    ctx.globalCompositeOperation = 'source-over';
    const density = brushSize * 3;
    ctx.fillStyle = selectedColor;

    for (let i = 0; i < density; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * brushSize * 1.5;
      const offsetX = Math.cos(angle) * radius;
      const offsetY = Math.sin(angle) * radius;
      ctx.fillRect(x + offsetX, y + offsetY, 1.5, 1.5);
    }
  };

  const getPos = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>,
    canvas: HTMLCanvasElement
  ) => {
    const rect = canvas.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  // Undo stroke
  const handleUndo = () => {
    if (history.length === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const previousState = history[history.length - 1];
    ctx.putImageData(previousState, 0, 0);
    setHistory((prev) => prev.slice(0, -1));
    playTapeRewindSound();
  };

  // Clear Wall
  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHistory([]);
    playPaintSplashSound();
  };

  // Download Artwork
  const handleDownloadMural = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const link = document.createElement('a');
    link.download = `bajaate-raho-wall-art-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  // Audio Visualizer Canvas animation
  useEffect(() => {
    const canvas = visualizerCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const barCount = 32;
    const heights = new Array(barCount).fill(4);

    const drawVisualizer = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < barCount; i++) {
        let target = 4;
        if (isPlaying) {
          const bassMultiplier = bassBoost ? 1.5 : 1.0;
          target = (Math.sin(Date.now() * 0.008 + i * 0.35) * 0.5 + 0.5) * (canvas.height - 6) * bassMultiplier;
          if (Math.random() > 0.65) {
            target += Math.random() * 10;
          }
        }
        heights[i] += (target - heights[i]) * 0.2;
        const currentHeight = Math.max(3, Math.min(canvas.height - 4, heights[i]));

        const x = (i * (canvas.width / barCount)) + 1.5;
        const barWidth = (canvas.width / barCount) - 3;
        const y = canvas.height - currentHeight;

        const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
        gradient.addColorStop(0, '#f59e0b');
        gradient.addColorStop(0.6, '#d97706');
        gradient.addColorStop(1, '#ef4444');

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, Math.max(2, barWidth), currentHeight);
      }

      animId = requestAnimationFrame(drawVisualizer);
    };

    drawVisualizer();
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, bassBoost]);

  const handleFrequencySlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setFrequencyValue(val);
    onStationFrequencyChange(val);
  };

  return (
    <section className="relative mx-auto my-6 w-full max-w-5xl px-4 z-10">
      <div className="glass-card relative overflow-hidden p-6 md:p-8">
        
        {/* Studio Top Header */}
        <div className="mb-6 flex flex-col items-center justify-between gap-4 border-b border-amber-900/30 pb-4 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-600 text-2xl font-bold text-white shadow-lg shadow-amber-600/40">
              🎨
            </div>
            <div>
              <div className="font-mono text-xs font-bold tracking-widest text-amber-400 uppercase">
                STUDIO EASEL & WALL CANVAS
              </div>
              <div className="text-[11px] font-mono text-stone-400">
                EXPRESS YOURSELF • PAINT MURAL & LISTEN TO FOCUS MUSIC
              </div>
            </div>
          </div>

          {/* Current Track Display Badge */}
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-amber-500/30 bg-black/70 p-3.5 shadow-inner backdrop-blur-md">
            <div className="flex items-center justify-between font-mono text-[11px] text-amber-400 mb-1">
              <span className="flex items-center gap-1.5">
                <Radio className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
                {frequencyValue.toFixed(1)} MHz FOCUS
              </span>
              <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-amber-300">
                {currentTrack?.cassetteNumber ?? 'CANVAS-01'}
              </span>
            </div>

            <div className="overflow-hidden whitespace-nowrap font-serif italic text-base text-amber-200 drop-shadow">
              <div className="inline-block animate-marquee">
                🎵 {currentTrack?.title ?? 'Studio Music'} — {currentTrack?.movieOrAlbum ?? 'Studio Jams'} ({currentTrack?.singers ?? 'Acoustic'}) &nbsp;&nbsp;&nbsp;&nbsp; 🎵 {currentTrack?.title ?? 'Studio Music'} — {currentTrack?.movieOrAlbum ?? 'Studio Jams'}
              </div>
            </div>
          </div>

          {/* Quick Action Badges */}
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleBassBoost}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-mono tracking-wider transition ${
                bassBoost
                  ? 'border-amber-500 bg-amber-600 text-white shadow-[0_0_15px_rgba(217,119,6,0.5)]'
                  : 'border-white/10 bg-white/5 text-stone-400 hover:text-stone-200'
              }`}
            >
              <Flame className="h-3.5 w-3.5" />
              BASS {bassBoost ? 'ON' : 'OFF'}
            </button>

            <button
              onClick={handleDownloadMural}
              className="flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-mono tracking-wider text-amber-300 transition hover:bg-amber-500/20 active:scale-95"
            >
              <Download className="h-3.5 w-3.5 text-amber-400" />
              SAVE MURAL
            </button>
          </div>
        </div>

        {/* Wall Canvas Controls Toolbar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/60 p-3">
          
          {/* Tool Selector */}
          <div className="flex items-center gap-1">
            {[
              { id: 'brush', label: 'Brush', icon: Paintbrush },
              { id: 'spray', label: 'Spray', icon: SprayCan },
              { id: 'eraser', label: 'Eraser', icon: Eraser },
            ].map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.id}
                  onClick={() => setSelectedTool(tool.id as PaintTool)}
                  className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-mono font-bold transition ${
                    selectedTool === tool.id
                      ? 'bg-amber-600 text-white shadow-md'
                      : 'bg-white/5 text-stone-400 hover:bg-white/10 hover:text-stone-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tool.label}
                </button>
              );
            })}
          </div>

          {/* Color Palette Buttons */}
          <div className="flex items-center gap-1.5">
            {palette.map((p) => (
              <button
                key={p.color}
                onClick={() => setSelectedColor(p.color)}
                title={p.name}
                className={`h-7 w-7 rounded-full border transition active:scale-90 ${
                  selectedColor === p.color
                    ? 'scale-110 border-white ring-2 ring-amber-500 shadow-md'
                    : 'border-white/20 opacity-80 hover:opacity-100'
                }`}
                style={{ backgroundColor: p.color }}
              />
            ))}
          </div>

          {/* Brush Size Slider */}
          <div className="flex items-center gap-2 font-mono text-xs text-stone-400">
            <Sliders className="h-3.5 w-3.5 text-amber-400" />
            <span className="hidden sm:inline">SIZE:</span>
            <input
              type="range"
              min="4"
              max="40"
              value={brushSize}
              onChange={(e) => setBrushSize(parseInt(e.target.value, 10))}
              className="h-1.5 w-20 cursor-pointer appearance-none rounded-lg bg-white/10 accent-amber-500"
            />
            <span className="w-5 text-stone-300 font-bold">{brushSize}px</span>
          </div>

          {/* Wall Texture Switcher */}
          <div className="flex items-center gap-1.5">
            {[
              { id: 'brick', label: '🧱 Brick' },
              { id: 'chalkboard', label: '🥼 Chalk' },
              { id: 'plaster', label: '🎨 Plaster' },
              { id: 'wood', label: '🪵 Wood' },
            ].map((tex) => (
              <button
                key={tex.id}
                onClick={() => setSelectedTexture(tex.id as WallTexture)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-mono transition ${
                  selectedTexture === tex.id
                    ? 'bg-amber-950 text-amber-300 border border-amber-500/50 font-bold'
                    : 'bg-white/5 text-stone-400 hover:text-stone-200'
                }`}
              >
                {tex.label}
              </button>
            ))}
          </div>

          {/* Clear & Undo Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleUndo}
              disabled={history.length === 0}
              title="Undo Stroke"
              className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-mono text-stone-300 hover:bg-white/10 disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              UNDO
            </button>

            <button
              onClick={handleClear}
              title="Clear Canvas"
              className="flex items-center gap-1 rounded-xl border border-red-500/30 bg-red-950/40 px-2.5 py-1.5 text-xs font-mono text-red-300 hover:bg-red-900/60"
            >
              <Trash2 className="h-3.5 w-3.5" />
              CLEAR
            </button>
          </div>

        </div>

        {/* Interactive Wall Canvas Box */}
        <div className={`relative overflow-hidden rounded-3xl border-2 border-amber-900/40 p-1 shadow-2xl wall-texture-${selectedTexture}`}>
          <canvas
            ref={canvasRef}
            width={880}
            height={400}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            className="h-[320px] sm:h-[400px] w-full cursor-crosshair rounded-2xl touch-none"
          />

          {/* Subtle Instruction Overlay */}
          <div className="pointer-events-none absolute bottom-3 left-4 rounded-xl bg-black/60 px-3 py-1 text-[11px] font-mono text-amber-300/80 backdrop-blur-md border border-white/10">
            ✨ Click/Touch & drag on the wall to paint your mural artwork!
          </div>
        </div>

        {/* Studio Playback Bar & Audio Visualizer Canvas */}
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/50 p-4 sm:flex-row sm:items-center sm:justify-between">
          
          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={onPrevTrack}
              className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-stone-300 hover:text-white"
            >
              <SkipBack className="h-5 w-5" />
            </button>

            <button
              onClick={onTogglePlay}
              className={`flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg transition active:scale-95 ${
                isPlaying ? 'bg-amber-600 shadow-amber-600/40' : 'bg-emerald-600'
              }`}
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
            </button>

            <button
              onClick={onNextTrack}
              className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-stone-300 hover:text-white"
            >
              <SkipForward className="h-5 w-5" />
            </button>

            <div className="ml-2 font-mono text-xs">
              <div className="text-white font-bold">{currentTrack?.title ?? ''}</div>
              <div className="text-stone-400 text-[10px]">{currentTrack?.singers ?? ''}</div>
            </div>
          </div>

          {/* Visualizer Canvas */}
          <div className="h-10 w-full sm:w-64 overflow-hidden rounded-xl bg-black/80 border border-white/10">
            <canvas ref={visualizerCanvasRef} width={256} height={40} className="h-full w-full" />
          </div>

        </div>

        {/* Frequency Tuning Slider */}
        <div className="mt-4 rounded-2xl border border-white/10 bg-black/40 p-3.5">
          <div className="mb-1.5 flex items-center justify-between font-mono text-xs text-amber-400">
            <span className="flex items-center gap-1.5 font-bold">
              <Radio className="h-4 w-4 text-amber-500" />
              FOCUS FREQUENCY TUNER
            </span>
            <span className="rounded bg-amber-950 px-2 py-0.5 font-bold text-amber-300 border border-amber-500/30">
              {frequencyValue.toFixed(1)} MHz
            </span>
          </div>
          <input
            type="range"
            min="88.0"
            max="108.0"
            step="0.1"
            value={frequencyValue}
            onChange={handleFrequencySlider}
            className="h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-white/10 accent-amber-500"
          />
        </div>

      </div>
    </section>
  );
};

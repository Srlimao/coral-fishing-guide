import React from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Target, Radio } from 'lucide-react';
import { LiveMapEntity } from '../types';

interface LiveMapControlsOverlayProps {
  zoom: number;
  isLockedToPlayer: boolean;
  isConnected: boolean;
  player: LiveMapEntity;
  playerCoords: { xPercent: number; yPercent: number };
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  onToggleLock: () => void;
}

export const LiveMapControlsOverlay: React.FC<LiveMapControlsOverlayProps> = ({
  zoom,
  isLockedToPlayer,
  isConnected,
  player,
  playerCoords,
  onZoomIn,
  onZoomOut,
  onResetView,
  onToggleLock
}) => {
  return (
    <div className="absolute inset-0 pointer-events-none p-3 sm:p-4 flex flex-col justify-between z-40 select-none">
      {/* Top Bar: Telemetry Status & Player Coordinates HUD */}
      <div className="flex items-center justify-between gap-2">
        <div className="pointer-events-auto flex items-center gap-2 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 shadow-lg text-xs">
          <span className="flex items-center gap-1.5">
            <span
              className={`w-2 h-2 rounded-full ${
                isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-cyan-400 animate-ping'
              }`}
            />
            <Radio className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-bold text-white">
              {isConnected ? 'Game Telemetry Live' : 'Simulated GPS'}
            </span>
          </span>
          <span className="text-neutral-500">|</span>
          <span className="text-neutral-300 font-mono text-[11px]">
            {player.name}: ({playerCoords.xPercent}%, {playerCoords.yPercent}%)
          </span>
        </div>

        {/* Zoom Indicator */}
        <div className="pointer-events-auto bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-xl border border-white/10 text-[11px] font-mono text-neutral-300 font-bold shadow-lg">
          {Math.round(zoom * 100)}%
        </div>
      </div>

      {/* Bottom Floating Navigation Controls */}
      <div className="flex items-end justify-between gap-2">
        {/* Helper Tip */}
        <div className="bg-black/75 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-white/10 text-[10px] text-neutral-400 hidden sm:block">
          🖱️ Click & Drag to Pan • Scroll to Zoom
        </div>

        {/* Action Buttons Cluster */}
        <div className="pointer-events-auto flex flex-col items-end gap-1.5">
          {/* Center on Me Button */}
          <button
            onClick={onToggleLock}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black shadow-xl transition-all ${
              isLockedToPlayer
                ? 'bg-cyan-400 text-black ring-4 ring-cyan-400/40 shadow-cyan-500/50 scale-105'
                : 'bg-black/80 hover:bg-neutral-800 text-white border border-white/20'
            }`}
            title={isLockedToPlayer ? 'Locked on Player' : 'Center Camera on Player'}
          >
            <Target className={`w-4 h-4 ${isLockedToPlayer ? 'animate-spin-slow' : ''}`} />
            <span>{isLockedToPlayer ? 'Locked on Me' : 'Center on Me'}</span>
          </button>

          {/* Zoom Buttons Group */}
          <div className="flex items-center bg-black/80 backdrop-blur-md rounded-xl border border-white/20 p-1 shadow-xl gap-1">
            <button
              onClick={onZoomIn}
              className="p-2 rounded-lg hover:bg-white/15 text-white transition-colors"
              title="Zoom In"
              aria-label="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={onZoomOut}
              className="p-2 rounded-lg hover:bg-white/15 text-white transition-colors"
              title="Zoom Out"
              aria-label="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <div className="w-[1px] h-4 bg-white/20 my-auto" />
            <button
              onClick={onResetView}
              className="p-2 rounded-lg hover:bg-white/15 text-neutral-300 hover:text-white transition-colors"
              title="Reset Map View"
              aria-label="Reset View"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

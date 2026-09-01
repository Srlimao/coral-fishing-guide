import React from 'react';
import { Navigation } from 'lucide-react';
import { LiveMapEntity } from '../types';

interface PlayerMarkerProps {
  player: LiveMapEntity;
  xPercent: number;
  yPercent: number;
  isCoop?: boolean;
}

export const PlayerMarker: React.FC<PlayerMarkerProps> = ({
  player,
  xPercent,
  yPercent,
  isCoop = false
}) => {
  const markerColor = isCoop ? (player.color || '#38bdf8') : '#22d3ee';

  return (
    <div
      className="absolute transform -translate-x-1/2 -translate-y-1/2 z-40 flex flex-col items-center pointer-events-none transition-all duration-300 ease-out"
      style={{ left: `${xPercent}%`, top: `${yPercent}%` }}
    >
      {/* Directional Heading Cone & Ring */}
      <div className="relative flex items-center justify-center">
        <span
          className="animate-ping absolute w-9 h-9 rounded-full opacity-60 pointer-events-none"
          style={{ backgroundColor: markerColor }}
        />
        
        {/* Outer Circular Ring with Heading Pointer */}
        <div
          className="w-8 h-8 rounded-full border-2 border-white shadow-2xl flex items-center justify-center transition-transform duration-200"
          style={{
            backgroundColor: markerColor,
            transform: `rotate(${player.rotationYaw}deg)`
          }}
        >
          <Navigation className="w-4 h-4 fill-white text-white drop-shadow" />
        </div>
      </div>

      {/* Name & Status Badge */}
      <div className="mt-1 flex flex-col items-center">
        <span className="bg-black/90 text-cyan-300 font-extrabold text-[10px] px-2 py-0.5 rounded-full border border-cyan-400/50 shadow-lg whitespace-nowrap">
          {player.name} {!isCoop && '📍 (You)'}
        </span>
        {player.currentZone && (
          <span className="bg-black/75 text-neutral-300 text-[8px] font-semibold px-1.5 py-0.2 rounded mt-0.5 border border-white/10">
            {player.currentZone}
          </span>
        )}
      </div>
    </div>
  );
};

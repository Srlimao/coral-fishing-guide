import React, { useState } from 'react';
import { LiveMapEntity } from '../types';
import { MapPin, Compass } from 'lucide-react';

interface NpcMarkerProps {
  npc: LiveMapEntity;
  xPercent: number;
  yPercent: number;
  distanceMeters: number;
  onFocus?: () => void;
}

export const NpcMarker: React.FC<NpcMarkerProps> = ({
  npc,
  xPercent,
  yPercent,
  distanceMeters,
  onFocus
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="absolute transform -translate-x-1/2 -translate-y-1/2 z-30 group cursor-pointer transition-all duration-300 ease-out"
      style={{ left: `${xPercent}%`, top: `${yPercent}%` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onFocus}
    >
      {/* Avatar Node */}
      <div className="relative flex items-center justify-center">
        <div className="w-7 h-7 rounded-full overflow-hidden border-2 border-amber-400 bg-neutral-900 shadow-xl flex items-center justify-center group-hover:scale-125 transition-transform duration-200">
          {npc.portraitUrl ? (
            <img
              src={npc.portraitUrl}
              alt={npc.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          ) : (
            <span className="text-[10px] font-black text-amber-300">
              {npc.name.slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>
      </div>

      {/* Name Label */}
      <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-black/90 text-white text-[9px] font-bold px-1.5 py-0.2 rounded-md whitespace-nowrap border border-white/20 shadow-md">
        {npc.name}
      </span>

      {/* Hover Tooltip Popover */}
      {isHovered && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 bg-[#181d20]/95 backdrop-blur-md p-3 rounded-2xl border-2 border-amber-400/70 shadow-2xl min-w-[170px] max-w-[220px] animate-fade-in pointer-events-none space-y-1.5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-amber-400/50 bg-neutral-900 flex-shrink-0 shadow-inner">
              {npc.portraitUrl ? (
                <img src={npc.portraitUrl} alt={npc.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs font-bold text-amber-300">
                  {npc.name.slice(0, 2).toUpperCase()}
                </div>
              )}
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-white leading-tight">{npc.name}</h4>
              <span className="text-[10px] text-amber-300 font-semibold block mt-0.5">
                {npc.currentZone || 'Starlet Town'}
              </span>
              <span className="text-[9px] text-neutral-400 font-mono flex items-center gap-1 mt-0.5">
                <Compass className="w-2.5 h-2.5 text-cyan-400" />
                <span>{distanceMeters}m away</span>
              </span>
            </div>
          </div>

          {npc.activity && (
            <div className="pt-1.5 border-t border-white/10 text-[10px] text-neutral-300 flex items-center gap-1">
              <MapPin className="w-2.5 h-2.5 text-amber-400 flex-shrink-0" />
              <span className="truncate">{npc.activity}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

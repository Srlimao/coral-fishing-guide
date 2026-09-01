import React, { useState, useMemo } from 'react';
import { Search, Users, Navigation, Compass } from 'lucide-react';
import { LiveMapEntity } from '../types';
import { calculateDistanceMeters } from '../utils/mapCalculations';

interface LiveMapEntityListSidebarProps {
  player: LiveMapEntity;
  otherPlayers: LiveMapEntity[];
  npcs: LiveMapEntity[];
  onFocusEntity: (entity: LiveMapEntity) => void;
}

export const LiveMapEntityListSidebar: React.FC<LiveMapEntityListSidebarProps> = ({
  player,
  otherPlayers,
  npcs,
  onFocusEntity
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'npcs' | 'players'>('all');

  const allEntities = useMemo(() => {
    return [player, ...otherPlayers, ...npcs];
  }, [player, otherPlayers, npcs]);

  const filteredEntities = useMemo(() => {
    return allEntities.filter(entity => {
      if (activeCategory === 'npcs' && entity.category !== 'npc') return false;
      if (activeCategory === 'players' && entity.category === 'npc') return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      return (
        entity.name.toLowerCase().includes(q) ||
        (entity.currentZone && entity.currentZone.toLowerCase().includes(q)) ||
        (entity.activity && entity.activity.toLowerCase().includes(q))
      );
    });
  }, [allEntities, activeCategory, searchQuery]);

  return (
    <div
      data-testid="live-map-entity-sidebar"
      className="glass-panel p-4 sm:p-5 shadow-xl space-y-4 text-xs h-full flex flex-col"
    >
      {/* Header */}
      <div className="border-b border-white/10 pb-3 flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase font-black tracking-wider text-cyan-400 block">
            Live Radar Stream
          </span>
          <h3 className="text-lg font-black text-white flex items-center gap-2 mt-0.5">
            <Users className="w-4 h-4 text-cyan-400" />
            <span>Entities Nearby</span>
          </h3>
        </div>
        <span className="bg-white/10 px-2 py-0.5 rounded-full font-bold text-white text-[11px]">
          {filteredEntities.length}
        </span>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search NPC or zone..."
          className="w-full bg-black/40 border border-white/10 rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-cyan-400"
        />
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-colors ${
            activeCategory === 'all'
              ? 'bg-cyan-500 text-black'
              : 'bg-black/40 text-neutral-300 hover:text-white border border-white/10'
          }`}
        >
          All ({allEntities.length})
        </button>
        <button
          onClick={() => setActiveCategory('npcs')}
          className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-colors ${
            activeCategory === 'npcs'
              ? 'bg-amber-400 text-black'
              : 'bg-black/40 text-neutral-300 hover:text-white border border-white/10'
          }`}
        >
          NPCs ({npcs.length})
        </button>
        <button
          onClick={() => setActiveCategory('players')}
          className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-colors ${
            activeCategory === 'players'
              ? 'bg-emerald-500 text-black'
              : 'bg-black/40 text-neutral-300 hover:text-white border border-white/10'
          }`}
        >
          Players ({otherPlayers.length + 1})
        </button>
      </div>

      {/* Scrollable Entity List */}
      <div className="space-y-2 overflow-y-auto pr-1 flex-1 max-h-[480px]">
        {filteredEntities.map(entity => {
          const isMe = entity.id === player.id;
          const dist = isMe ? 0 : calculateDistanceMeters(player, entity);

          return (
            <div
              key={entity.id}
              onClick={() => onFocusEntity(entity)}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${
                isMe
                  ? 'bg-cyan-950/30 border-cyan-500/40 hover:bg-cyan-900/40'
                  : 'bg-black/40 hover:bg-black/70 border-white/10'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {/* Portrait / Avatar */}
                <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20 bg-neutral-800 flex-shrink-0 flex items-center justify-center">
                  {entity.portraitUrl ? (
                    <img src={entity.portraitUrl} alt={entity.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-[10px] font-black text-white">
                      {entity.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>

                {/* Name & Zone */}
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <strong className="text-white group-hover:text-cyan-300 font-bold truncate block">
                      {entity.name}
                    </strong>
                    {isMe && (
                      <span className="text-[9px] bg-cyan-400/20 text-cyan-300 font-black px-1.5 py-0.2 rounded">
                        YOU
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-neutral-400 block truncate">
                    {entity.currentZone || 'Starlet Island'}
                  </span>
                </div>
              </div>

              {/* Distance / Focus Badge */}
              <div className="flex flex-col items-end flex-shrink-0">
                {!isMe ? (
                  <span className="text-[10px] font-mono text-amber-300 flex items-center gap-0.5">
                    <Compass className="w-3 h-3 text-cyan-400" />
                    <span>{dist}m</span>
                  </span>
                ) : (
                  <span className="text-[10px] font-mono text-cyan-400 flex items-center gap-0.5">
                    <Navigation className="w-3 h-3" />
                    <span>0m</span>
                  </span>
                )}
                <span className="text-[9px] text-neutral-500 group-hover:text-neutral-300 transition-colors mt-0.5">
                  Click to focus
                </span>
              </div>
            </div>
          );
        })}

        {filteredEntities.length === 0 && (
          <p className="text-neutral-500 text-center py-6 italic">
            No entities match your search query.
          </p>
        )}
      </div>
    </div>
  );
};

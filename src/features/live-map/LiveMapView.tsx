import React, { useCallback } from 'react';
import { useFishing } from '../../context/FishingContext';
import { useLiveEntities } from './hooks/useLiveEntities';
import { useMapPanZoom } from './hooks/useMapPanZoom';
import { worldToMapPercent } from './utils/coordinateTransform';
import { LiveMapCanvas } from './components/LiveMapCanvas';
import { LiveMapEntityListSidebar } from './components/LiveMapEntityListSidebar';
import { LiveMapEntity } from './types';
import { Radio, Users, Sparkles } from 'lucide-react';

export const LiveMapView: React.FC = () => {
  const { customMapImage } = useFishing();
  const { mapState } = useLiveEntities();

  const playerCoords = worldToMapPercent(mapState.player.worldX, mapState.player.worldY);

  const {
    zoom,
    pan,
    isDragging,
    isLockedToPlayer,
    setIsLockedToPlayer,
    containerRef,
    zoomIn,
    zoomOut,
    resetView,
    centerOnCoordinate,
    handlers
  } = useMapPanZoom({
    initialZoom: 1.2,
    playerCoords
  });

  const handleFocusEntity = useCallback(
    (entity: LiveMapEntity) => {
      const coords = worldToMapPercent(entity.worldX, entity.worldY);
      setIsLockedToPlayer(entity.id === mapState.player.id);
      centerOnCoordinate(coords.xPercent, coords.yPercent);
    },
    [mapState.player.id, centerOnCoordinate, setIsLockedToPlayer]
  );

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel p-4 sm:p-5 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-cyan-500 text-black px-2 py-0.5 rounded text-[10px] font-black uppercase flex items-center gap-1">
              <Radio className="w-3 h-3 animate-pulse" /> Live Telemetry
            </span>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span>Starlet Island Live Radar Map</span>
            </h2>
          </div>
          <p className="text-xs text-neutral-300 mt-1">
            Real-time positional tracking for Player, Co-op companions, and Townie NPCs with live distance calculation.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-black/40 border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-2 text-xs">
            <Users className="w-4 h-4 text-amber-400" />
            <span className="text-neutral-300">
              <strong className="text-white font-bold">{mapState.npcs.length}</strong> Townies Active
            </span>
          </div>
          <div className="bg-cyan-950/40 border border-cyan-500/30 px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-xs text-cyan-300 font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Pan/Zoom</span>
          </div>
        </div>
      </div>

      {/* Main Grid: 2-Cols Canvas + 1-Col Entity Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Map Canvas (Left 2 Cols) */}
        <div className="lg:col-span-2 glass-panel p-4 sm:p-5 shadow-xl space-y-4">
          <LiveMapCanvas
            player={mapState.player}
            otherPlayers={mapState.otherPlayers}
            npcs={mapState.npcs}
            customMapImage={customMapImage}
            isConnected={mapState.isConnected}
            zoom={zoom}
            pan={pan}
            isDragging={isDragging}
            isLockedToPlayer={isLockedToPlayer}
            containerRef={containerRef}
            handlers={handlers}
            onZoomIn={zoomIn}
            onZoomOut={zoomOut}
            onResetView={resetView}
            onToggleLock={() => setIsLockedToPlayer(prev => !prev)}
            onFocusEntity={handleFocusEntity}
          />
        </div>

        {/* Entities List & Search Sidebar (Right 1 Col) */}
        <div className="lg:col-span-1">
          <LiveMapEntityListSidebar
            player={mapState.player}
            otherPlayers={mapState.otherPlayers}
            npcs={mapState.npcs}
            onFocusEntity={handleFocusEntity}
          />
        </div>
      </div>
    </div>
  );
};

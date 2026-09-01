import React from 'react';
import officialMapImg from '../../../assets/images/coral_island_game_map.png';
import { LiveMapEntity } from '../types';
import { worldToMapPercent } from '../utils/coordinateTransform';
import { calculateDistanceMeters } from '../utils/mapCalculations';
import { PlayerMarker } from './PlayerMarker';
import { NpcMarker } from './NpcMarker';
import { LiveMapControlsOverlay } from './LiveMapControlsOverlay';

interface LiveMapCanvasProps {
  player: LiveMapEntity;
  otherPlayers: LiveMapEntity[];
  npcs: LiveMapEntity[];
  customMapImage?: string | null;
  isConnected: boolean;
  zoom: number;
  pan: { x: number; y: number };
  isDragging: boolean;
  isLockedToPlayer: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
  handlers: any;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  onToggleLock: () => void;
  onFocusEntity: (entity: LiveMapEntity) => void;
}

export const LiveMapCanvas: React.FC<LiveMapCanvasProps> = ({
  player,
  otherPlayers,
  npcs,
  customMapImage,
  isConnected,
  zoom,
  pan,
  isDragging,
  isLockedToPlayer,
  containerRef,
  handlers,
  onZoomIn,
  onZoomOut,
  onResetView,
  onToggleLock,
  onFocusEntity
}) => {
  const mapSrc = customMapImage || officialMapImg;
  const playerCoords = worldToMapPercent(player.worldX, player.worldY);

  return (
    <div
      ref={containerRef}
      {...handlers}
      className={`relative w-full aspect-[1000/780] rounded-2xl border-2 border-cyan-500/30 overflow-hidden shadow-2xl bg-[#4a5568] select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* Pan & Zoom Transformed Stage */}
      <div
        className="absolute top-0 left-0 w-full h-full origin-top-left transition-transform duration-75 ease-out"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`
        }}
      >
        {/* Map Artwork */}
        <img
          src={mapSrc}
          alt="Starlet Island Live Radar Map"
          className="w-full h-full object-contain pointer-events-none block"
        />

        {/* 1. NPCs Layer */}
        {npcs.map(npc => {
          const coords = worldToMapPercent(npc.worldX, npc.worldY);
          const dist = calculateDistanceMeters(player, npc);

          return (
            <NpcMarker
              key={npc.id}
              npc={npc}
              xPercent={coords.xPercent}
              yPercent={coords.yPercent}
              distanceMeters={dist}
              onFocus={() => onFocusEntity(npc)}
            />
          );
        })}

        {/* 2. Multiplayer Peers Layer */}
        {otherPlayers.map(peer => {
          const peerCoords = worldToMapPercent(peer.worldX, peer.worldY);
          return (
            <PlayerMarker
              key={peer.id}
              player={peer}
              xPercent={peerCoords.xPercent}
              yPercent={peerCoords.yPercent}
              isCoop
            />
          );
        })}

        {/* 3. Local Player Layer (Always on top) */}
        <PlayerMarker
          player={player}
          xPercent={playerCoords.xPercent}
          yPercent={playerCoords.yPercent}
        />
      </div>

      {/* Floating HUD & Navigation Overlay */}
      <LiveMapControlsOverlay
        zoom={zoom}
        isLockedToPlayer={isLockedToPlayer}
        isConnected={isConnected}
        player={player}
        playerCoords={playerCoords}
        onZoomIn={onZoomIn}
        onZoomOut={onZoomOut}
        onResetView={onResetView}
        onToggleLock={onToggleLock}
      />
    </div>
  );
};

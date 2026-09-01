import { useState, useEffect, useCallback } from 'react';
import { LiveMapEntity, LiveMapState } from '../types';
import { DEFAULT_TOWNIE_LOCATIONS } from '../utils/mapCalculations';
import { useLiveBridge } from '../../live-bridge/LiveBridgeContext';

const INITIAL_PLAYER: LiveMapEntity = {
  id: 'player_local',
  name: 'Farmer',
  category: 'player',
  worldX: 5000,
  worldY: 20000,
  rotationYaw: 45,
  currentZone: 'Farmhouse Area',
  activity: 'Exploring island'
};

const COOP_PLAYERS: LiveMapEntity[] = [
  {
    id: 'player_coop_1',
    name: 'CoralMate_01',
    category: 'other_player',
    worldX: -15000,
    worldY: 10000,
    rotationYaw: 130,
    color: '#38bdf8',
    currentZone: 'Ocean Beach',
    activity: 'Ocean diving'
  }
];

export function useLiveEntities() {
  const { liveState } = useLiveBridge();
  const [mapState, setMapState] = useState<LiveMapState>({
    player: INITIAL_PLAYER,
    otherPlayers: COOP_PLAYERS,
    npcs: DEFAULT_TOWNIE_LOCATIONS,
    isConnected: liveState.connected,
    lastUpdated: Date.now()
  });

  // Keep connection flag updated with Live Bridge
  useEffect(() => {
    setMapState(prev => ({
      ...prev,
      isConnected: liveState.connected
    }));
  }, [liveState.connected]);

  // Subtle ambient simulation to demonstrate live tracking
  useEffect(() => {
    const interval = setInterval(() => {
      setMapState(prev => {
        // Gently drift yaw and micro-position for realistic feel
        const updatedNpcs = prev.npcs.map(npc => {
          const deltaX = (Math.random() - 0.5) * 80;
          const deltaY = (Math.random() - 0.5) * 80;
          const deltaYaw = (Math.random() - 0.5) * 6;
          return {
            ...npc,
            worldX: npc.worldX + deltaX,
            worldY: npc.worldY + deltaY,
            rotationYaw: (npc.rotationYaw + deltaYaw + 360) % 360
          };
        });

        return {
          ...prev,
          npcs: updatedNpcs,
          lastUpdated: Date.now()
        };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Update local player position (e.g. from manual test click or telemetry)
  const updatePlayerPosition = useCallback((worldX: number, worldY: number, rotationYaw?: number) => {
    setMapState(prev => ({
      ...prev,
      player: {
        ...prev.player,
        worldX,
        worldY,
        rotationYaw: rotationYaw !== undefined ? rotationYaw : prev.player.rotationYaw
      },
      lastUpdated: Date.now()
    }));
  }, []);

  return {
    mapState,
    updatePlayerPosition
  };
}

export type EntityCategory = 'player' | 'other_player' | 'npc';

export interface LiveMapEntity {
  id: string;
  name: string;
  category: EntityCategory;
  worldX: number;
  worldY: number;
  worldZ?: number;
  rotationYaw: number; // 0-360 degrees for heading direction
  portraitUrl?: string;
  currentZone?: string;
  activity?: string;
  color?: string; // Optional custom ring/badge color
  lastSeenTimestamp?: number;
}

export interface WorldBoundsCalibration {
  minX: number; // In-game World Min X (South)
  maxX: number; // In-game World Max X (North)
  minY: number; // In-game World Min Y (West)
  maxY: number; // In-game World Max Y (East)
  rotationOffset?: number; // Optional compass rotation alignment
}

export interface LiveMapFilterOptions {
  searchQuery: string;
  showNpcs: boolean;
  showPlayers: boolean;
  showOtherPlayers: boolean;
  selectedEntityId: string | null;
}

export interface LiveMapState {
  player: LiveMapEntity;
  otherPlayers: LiveMapEntity[];
  npcs: LiveMapEntity[];
  isConnected: boolean;
  lastUpdated: number;
}

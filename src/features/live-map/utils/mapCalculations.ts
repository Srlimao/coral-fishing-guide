import { LiveMapEntity } from '../types';
import { TOWNIES_DATA, RawTownie } from '../../../data/triviaTowniesData';

/**
 * Calculates straight-line distance in meters between two entities (from UE cm).
 */
export function calculateDistanceMeters(
  source: { worldX: number; worldY: number },
  target: { worldX: number; worldY: number }
): number {
  const dx = (target.worldX - source.worldX) / 100;
  const dy = (target.worldY - source.worldY) / 100;
  return Math.round(Math.hypot(dx, dy));
}

/**
 * Pre-calibrated initial positions for key Starlet Townies
 */
export const DEFAULT_TOWNIE_LOCATIONS: LiveMapEntity[] = [
  {
    id: 'Walter',
    name: 'Walter',
    category: 'npc',
    worldX: 52000,
    worldY: 34000,
    rotationYaw: 180,
    portraitUrl: '/coral-fishing-guide/trivia/townies/T_RelationshipWalter.png',
    currentZone: 'Town Center',
    activity: 'Strolling near fountain'
  },
  {
    id: 'Scott',
    name: 'Scott',
    category: 'npc',
    worldX: 68000,
    worldY: 65000,
    rotationYaw: 90,
    portraitUrl: '/coral-fishing-guide/trivia/townies/T_RelationshipScott.png',
    currentZone: 'Museum',
    activity: 'Curating artifacts'
  },
  {
    id: 'Millie',
    name: 'Millie',
    category: 'npc',
    worldX: 62000,
    worldY: 38000,
    rotationYaw: 220,
    portraitUrl: '/coral-fishing-guide/trivia/townies/T_RelationshipMillie.png',
    currentZone: 'Library',
    activity: 'Reading archives'
  },
  {
    id: 'Noah',
    name: 'Noah',
    category: 'npc',
    worldX: 42000,
    worldY: 28000,
    rotationYaw: 45,
    portraitUrl: '/coral-fishing-guide/trivia/townies/T_RelationshipNoah.png',
    currentZone: 'Fishensips Tavern',
    activity: 'Serving drinks'
  },
  {
    id: 'Lily',
    name: 'Lily',
    category: 'npc',
    worldX: 30000,
    worldY: 42000,
    rotationYaw: 110,
    portraitUrl: '/coral-fishing-guide/trivia/townies/T_RelationshipLily.png',
    currentZone: 'Lake Temple Woods',
    activity: 'Observing nature'
  },
  {
    id: 'Surya',
    name: 'Surya',
    category: 'npc',
    worldX: -45000,
    worldY: 22000,
    rotationYaw: 300,
    portraitUrl: '/coral-fishing-guide/trivia/townies/T_RelationshipSurya.png',
    currentZone: 'Laboratory',
    activity: 'Marine biology research'
  },
  {
    id: 'Raj',
    name: 'Raj',
    category: 'npc',
    worldX: 48000,
    worldY: 31000,
    rotationYaw: 140,
    portraitUrl: '/coral-fishing-guide/trivia/townies/T_RelationshipMaharajaPutPut.png',
    currentZone: 'Coffee Cart',
    activity: 'Brewing premium coffee'
  },
  {
    id: 'Nina',
    name: 'Nina',
    category: 'npc',
    worldX: -60000,
    worldY: 55000,
    rotationYaw: 270,
    portraitUrl: '/coral-fishing-guide/trivia/townies/T_RelationshipNina.png',
    currentZone: 'Beach Villa',
    activity: 'Relaxing by the shore'
  },
  {
    id: 'Pablo',
    name: 'Pablo',
    category: 'npc',
    worldX: 38000,
    worldY: 15000,
    rotationYaw: 85,
    portraitUrl: '/coral-fishing-guide/trivia/townies/T_RelationshipPablo.png',
    currentZone: 'Blacksmith Shop',
    activity: 'Forging tool upgrades'
  },
  {
    id: 'Rafael',
    name: 'Rafael',
    category: 'npc',
    worldX: 36000,
    worldY: 13000,
    rotationYaw: 190,
    portraitUrl: '/coral-fishing-guide/trivia/townies/T_RelationshipRafael.png',
    currentZone: 'Blacksmith Yard',
    activity: 'Smelting copper & iron ore'
  },
  {
    id: 'Zarah',
    name: 'Zarah',
    category: 'npc',
    worldX: -80000,
    worldY: 18000,
    rotationYaw: 15,
    portraitUrl: '/coral-fishing-guide/trivia/townies/T_RelationshipZarah.png',
    currentZone: 'Ocean Docks Houseboat',
    activity: 'Advising on sea treasures'
  },
  {
    id: 'Eva',
    name: 'Eva',
    category: 'npc',
    worldX: 49000,
    worldY: 37000,
    rotationYaw: 160,
    portraitUrl: '/coral-fishing-guide/trivia/townies/T_RelationshipEva.png',
    currentZone: "Sam's General Store",
    activity: 'Baking fresh goods'
  }
];

export function getPortraitForName(name: string): string | undefined {
  const match = TOWNIES_DATA.find(
    (t: RawTownie) => t.name.toLowerCase() === name.toLowerCase()
  );
  return match?.portrait;
}

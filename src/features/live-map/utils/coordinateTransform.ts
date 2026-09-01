import { WorldBoundsCalibration } from '../types';

/**
 * Standard Calibrated Bounding Box for Starlet Island (in Unreal Engine centimeters).
 * X: North (+) / South (-)
 * Y: East (+) / West (-)
 */
export const DEFAULT_STARLET_BOUNDS: WorldBoundsCalibration = {
  minX: -160000,
  maxX: 140000,
  minY: -150000,
  maxY: 160000,
  rotationOffset: 0
};

/**
 * Transforms Unreal Engine Cartesian coordinates (cm) to Map Canvas Percentages (0-100%).
 */
export function worldToMapPercent(
  worldX: number,
  worldY: number,
  bounds: WorldBoundsCalibration = DEFAULT_STARLET_BOUNDS
): { xPercent: number; yPercent: number } {
  const widthSpan = bounds.maxY - bounds.minY;
  const heightSpan = bounds.maxX - bounds.minX;

  if (widthSpan === 0 || heightSpan === 0) {
    return { xPercent: 50, yPercent: 50 };
  }

  // UE Y is East/West (X on screen)
  const normX = (worldY - bounds.minY) / widthSpan;
  // UE X is North/South (Y on screen inverted)
  const normY = 1.0 - (worldX - bounds.minX) / heightSpan;

  const xPercent = Math.max(0, Math.min(100, Math.round(normX * 1000) / 10));
  const yPercent = Math.max(0, Math.min(100, Math.round(normY * 1000) / 10));

  return { xPercent, yPercent };
}

/**
 * Converts Map Canvas Percentages back to approximate UE World Units (cm).
 */
export function mapPercentToWorld(
  xPercent: number,
  yPercent: number,
  bounds: WorldBoundsCalibration = DEFAULT_STARLET_BOUNDS
): { worldX: number; worldY: number } {
  const normX = xPercent / 100;
  const normY = yPercent / 100;

  const worldY = bounds.minY + normX * (bounds.maxY - bounds.minY);
  const worldX = bounds.minX + (1.0 - normY) * (bounds.maxX - bounds.minX);

  return { worldX, worldY };
}

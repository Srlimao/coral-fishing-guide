import { useState, useRef, useCallback, useEffect } from 'react';

interface UseMapPanZoomOptions {
  initialZoom?: number;
  minZoom?: number;
  maxZoom?: number;
  playerCoords?: { xPercent: number; yPercent: number };
}

export function useMapPanZoom({
  initialZoom = 1.25,
  minZoom = 0.75,
  maxZoom = 4.0,
  playerCoords
}: UseMapPanZoomOptions = {}) {
  const [zoom, setZoom] = useState(initialZoom);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isLockedToPlayer, setIsLockedToPlayer] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const touchDistanceRef = useRef<number | null>(null);

  // Smoothly center on a specific percentage coordinate
  const centerOnCoordinate = useCallback(
    (xPercent: number, yPercent: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Target offset to center (xPercent, yPercent) in container viewport
      const targetX = rect.width / 2 - (xPercent / 100) * rect.width * zoom;
      const targetY = rect.height / 2 - (yPercent / 100) * rect.height * zoom;
      setPan({ x: Math.round(targetX), y: Math.round(targetY) });
    },
    [zoom]
  );

  // Auto-center when locked to player coordinates
  useEffect(() => {
    if (isLockedToPlayer && playerCoords && containerRef.current) {
      centerOnCoordinate(playerCoords.xPercent, playerCoords.yPercent);
    }
  }, [isLockedToPlayer, playerCoords, centerOnCoordinate]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setIsLockedToPlayer(false);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({
      x: dragStartRef.current.panX + dx,
      y: dragStartRef.current.panY + dy
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.15 : 0.85;
    setZoom(prev => Math.min(maxZoom, Math.max(minZoom, parseFloat((prev * zoomFactor).toFixed(2)))));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setIsLockedToPlayer(false);
      dragStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        panX: pan.x,
        panY: pan.y
      };
    } else if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      touchDistanceRef.current = dist;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 1 && isDragging) {
      const dx = e.touches[0].clientX - dragStartRef.current.x;
      const dy = e.touches[0].clientY - dragStartRef.current.y;
      setPan({
        x: dragStartRef.current.panX + dx,
        y: dragStartRef.current.panY + dy
      });
    } else if (e.touches.length === 2 && touchDistanceRef.current !== null) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const ratio = dist / touchDistanceRef.current;
      setZoom(prev => Math.min(maxZoom, Math.max(minZoom, parseFloat((prev * ratio).toFixed(2)))));
      touchDistanceRef.current = dist;
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    touchDistanceRef.current = null;
  };

  const zoomIn = () => setZoom(prev => Math.min(maxZoom, parseFloat((prev + 0.25).toFixed(2))));
  const zoomOut = () => setZoom(prev => Math.max(minZoom, parseFloat((prev - 0.25).toFixed(2))));
  const resetView = () => {
    setZoom(initialZoom);
    if (playerCoords) {
      setIsLockedToPlayer(true);
      centerOnCoordinate(playerCoords.xPercent, playerCoords.yPercent);
    } else {
      setPan({ x: 0, y: 0 });
    }
  };

  return {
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
    handlers: {
      onMouseDown: handleMouseDown,
      onMouseMove: handleMouseMove,
      onMouseUp: handleMouseUp,
      onMouseLeave: handleMouseUp,
      onWheel: handleWheel,
      onTouchStart: handleTouchStart,
      onTouchMove: handleTouchMove,
      onTouchEnd: handleTouchEnd
    }
  };
}

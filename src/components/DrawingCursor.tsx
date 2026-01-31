import { useMemo } from "react";
import { LogoColor, getColorHSL } from "./ColorPicker";

interface DrawingCursorProps {
  progress: number;
  pattern: number[][];
  scale: number;
  color: LogoColor;
}

export const DrawingCursor = ({
  progress,
  pattern,
  scale,
  color,
}: DrawingCursorProps) => {
  const colorValue = getColorHSL(color);

  // Calculate cursor position based on animation progress
  const position = useMemo(() => {
    if (!pattern || pattern.length === 0 || !pattern[0]) {
      return { x: 0, y: 0, visible: false, penDown: false };
    }

    const rows = pattern.length;
    const cols = pattern[0].length;
    const cellSize = 25 * scale;
    const gap = 3 * scale;
    const gridWidth = cols * (cellSize + gap);
    const gridHeight = rows * (cellSize + gap);
    
    // Separator and text dimensions
    const separatorGap = 24; // gap-6 = 24px
    const separatorWidth = 20;
    const letterWidth = 40 * scale;
    const letterHeight = 60 * scale;
    const letterGap = 15 * scale;

    // Animation phases
    const binaryProgress = Math.min(progress / 0.6, 1);
    const separatorProgress = Math.max(0, Math.min((progress - 0.6) / 0.1, 1));
    const textProgress = Math.max(0, Math.min((progress - 0.7) / 0.3, 1));

    let x = 0;
    let y = 0;
    let penDown = true;

    if (progress === 0) {
      return { x: 0, y: 0, visible: false, penDown: false };
    } else if (progress < 0.6) {
      // Binary grid phase - move through cells
      const totalCells = rows * cols;
      const currentCellFloat = binaryProgress * totalCells;
      const currentCellIndex = Math.floor(currentCellFloat);
      const cellProgress = currentCellFloat % 1;
      
      const row = Math.floor(currentCellIndex / cols);
      const col = currentCellIndex % cols;
      
      // Position at center of current cell, with slight movement within cell
      x = col * (cellSize + gap) + cellSize / 2 + (cellProgress - 0.5) * cellSize * 0.3;
      y = row * (cellSize + gap) + cellSize / 2 + (cellProgress - 0.5) * cellSize * 0.3;
      penDown = true;
    } else if (progress < 0.7) {
      // Separator line phase
      x = gridWidth + separatorGap + 10; // Center of separator
      y = separatorProgress * gridHeight;
      penDown = true;
    } else if (progress < 1) {
      // THM text phase
      const textStartX = gridWidth + separatorGap + separatorWidth + separatorGap;
      const totalPathLength = 7; // T has 2, H has 3, M has 2 path segments conceptually
      const pathProgress = textProgress * totalPathLength;
      
      // Approximate letter positions
      const letterIndex = Math.floor(textProgress * 3);
      const letterProgress = (textProgress * 3) % 1;
      
      x = textStartX + letterIndex * (letterWidth + letterGap) + letterProgress * letterWidth;
      y = letterProgress * letterHeight * 0.8 + letterHeight * 0.1;
      penDown = true;
    } else {
      // Complete
      return { x: 0, y: 0, visible: false, penDown: false };
    }

    return { x, y, visible: true, penDown };
  }, [progress, pattern, scale]);

  if (!position.visible) return null;

  return (
    <div
      className="absolute pointer-events-none z-10 transition-all duration-75"
      style={{
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
      }}
    >
      {/* Pen tip indicator */}
      <svg width="32" height="40" viewBox="0 0 32 40" className="overflow-visible">
        {/* Glow effect */}
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="penGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--muted))" />
            <stop offset="100%" stopColor="hsl(var(--muted-foreground))" />
          </linearGradient>
        </defs>
        
        {/* Pen body */}
        <path
          d="M16 0 L22 8 L22 30 L16 40 L10 30 L10 8 Z"
          fill="url(#penGradient)"
          stroke="hsl(var(--border))"
          strokeWidth="1"
        />
        
        {/* Pen tip - colored based on brand color */}
        <polygon
          points="16,40 12,32 20,32"
          fill={colorValue}
          filter="url(#glow)"
          className={position.penDown ? "animate-pulse" : ""}
        />
        
        {/* Drawing dot at tip */}
        {position.penDown && (
          <circle
            cx="16"
            cy="40"
            r="3"
            fill={colorValue}
            filter="url(#glow)"
            className="animate-pulse"
          />
        )}
      </svg>
      
      {/* Trail effect when drawing */}
      {position.penDown && (
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full animate-ping"
          style={{ backgroundColor: colorValue }}
        />
      )}
    </div>
  );
};

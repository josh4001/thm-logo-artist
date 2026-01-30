import { useMemo } from "react";

interface BinaryCodeGridProps {
  scale: number;
  showAnimation: boolean;
  animationProgress: number;
}

// THM binary pattern (5x8 grid representing binary code visual)
const BINARY_PATTERN = [
  [1, 0, 1, 0, 1, 0, 1, 0],
  [0, 1, 0, 1, 0, 1, 0, 1],
  [1, 1, 0, 0, 1, 1, 0, 0],
  [0, 0, 1, 1, 0, 0, 1, 1],
  [1, 0, 0, 1, 1, 0, 0, 1],
];

// 1 = green (hatched), 0 = gray (outline only)

export const BinaryCodeGrid = ({ scale, showAnimation, animationProgress }: BinaryCodeGridProps) => {
  const cellSize = 25 * scale;
  const gap = 3 * scale;
  const gridWidth = BINARY_PATTERN[0].length * (cellSize + gap);
  const gridHeight = BINARY_PATTERN.length * (cellSize + gap);

  const cells = useMemo(() => {
    const result: { x: number; y: number; isGreen: boolean; index: number }[] = [];
    let index = 0;
    BINARY_PATTERN.forEach((row, rowIdx) => {
      row.forEach((cell, colIdx) => {
        result.push({
          x: colIdx * (cellSize + gap),
          y: rowIdx * (cellSize + gap),
          isGreen: cell === 1,
          index: index++,
        });
      });
    });
    return result;
  }, [cellSize, gap]);

  const totalCells = cells.length;
  const visibleCells = Math.floor(animationProgress * totalCells);

  return (
    <svg
      width={gridWidth}
      height={gridHeight}
      viewBox={`0 0 ${gridWidth} ${gridHeight}`}
      className="overflow-visible"
    >
      <defs>
        {/* Hatching pattern for green cells */}
        <pattern
          id="hatch"
          patternUnits="userSpaceOnUse"
          width={8 * scale}
          height={8 * scale}
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2={8 * scale}
            stroke="hsl(var(--primary))"
            strokeWidth={2 * scale}
            className="path-glow"
          />
        </pattern>
      </defs>

      {cells.map((cell, idx) => {
        const isVisible = !showAnimation || idx < visibleCells;
        const isDrawing = showAnimation && idx === visibleCells - 1;

        if (!isVisible) return null;

        return (
          <g key={idx}>
            {/* Cell outline */}
            <rect
              x={cell.x}
              y={cell.y}
              width={cellSize}
              height={cellSize}
              fill="none"
              stroke={cell.isGreen ? "hsl(var(--primary))" : "hsl(var(--thm-gray))"}
              strokeWidth={2}
              className={`transition-all duration-300 ${isDrawing ? "animate-pulse-glow" : ""}`}
              style={{
                opacity: isVisible ? 1 : 0,
              }}
            />
            {/* Hatching for green cells */}
            {cell.isGreen && (
              <rect
                x={cell.x + 2}
                y={cell.y + 2}
                width={cellSize - 4}
                height={cellSize - 4}
                fill="url(#hatch)"
                className={isDrawing ? "animate-pulse-glow" : ""}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};

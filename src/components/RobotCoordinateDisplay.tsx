import { useMemo } from "react";
import { LogoColor } from "./ColorPicker";

interface RobotCoordinateDisplayProps {
  progress: number;
  widthMM: number;
  pattern: number[][];
  scale: number;
  color: LogoColor;
}

export const RobotCoordinateDisplay = ({
  progress,
  widthMM,
  pattern,
  scale,
  color,
}: RobotCoordinateDisplayProps) => {
  // Calculate real-world coordinates based on animation progress
  const coordinates = useMemo(() => {
    if (!pattern || pattern.length === 0 || !pattern[0]) {
      return { x: 0, y: 0, z: 0, phase: "Idle" };
    }

    const rows = pattern.length;
    const cols = pattern[0].length;
    
    // Calculate dimensions based on logo width
    const totalLogoWidth = widthMM;
    const binaryGridRatio = 0.5; // Binary grid takes ~50% of logo width
    const separatorRatio = 0.05;
    const textRatio = 0.45;
    
    const binaryGridWidth = totalLogoWidth * binaryGridRatio;
    const cellWidth = binaryGridWidth / cols;
    const cellHeight = cellWidth; // Square cells
    const separatorX = binaryGridWidth + 5;
    const textStartX = separatorX + (totalLogoWidth * separatorRatio);
    
    // Animation phases
    const binaryProgress = Math.min(progress / 0.6, 1);
    const separatorProgress = Math.max(0, Math.min((progress - 0.6) / 0.1, 1));
    const textProgress = Math.max(0, Math.min((progress - 0.7) / 0.3, 1));
    
    let x = 0;
    let y = 0;
    let z = 0; // Z is pen height (0 = drawing, 5 = raised)
    let phase = "Idle";
    
    if (progress === 0) {
      phase = "Ready";
      z = 5;
    } else if (progress < 0.6) {
      // Binary grid phase
      phase = "Binary Grid";
      const totalCells = rows * cols;
      const currentCellIndex = Math.floor(binaryProgress * totalCells);
      const row = Math.floor(currentCellIndex / cols);
      const col = currentCellIndex % cols;
      
      x = col * cellWidth + cellWidth / 2;
      y = row * cellHeight + cellHeight / 2;
      z = 0; // Drawing
    } else if (progress < 0.7) {
      // Separator line phase
      phase = "Separator";
      x = separatorX;
      y = separatorProgress * (rows * cellHeight);
      z = 0;
    } else if (progress < 1) {
      // THM text phase
      phase = "THM Text";
      const letterWidth = (totalLogoWidth * textRatio) / 3;
      const letterIndex = Math.floor(textProgress * 3);
      const letterProgress = (textProgress * 3) % 1;
      
      x = textStartX + letterIndex * letterWidth + letterProgress * letterWidth;
      y = letterProgress * (rows * cellHeight);
      z = 0;
    } else {
      phase = "Complete";
      x = totalLogoWidth;
      y = 0;
      z = 5; // Raised
    }
    
    return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, z, phase };
  }, [progress, widthMM, pattern]);

  return (
    <div className="bg-card/95 border border-border rounded-lg p-4 backdrop-blur-sm">
      {/* Header with RobotStudio-style title */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-semibold text-foreground mono uppercase tracking-wider">
            Robot Position
          </span>
        </div>
        <span className="text-xs text-muted-foreground mono">
          IRB120_3_58
        </span>
      </div>

      {/* 3D Axis Indicator - RobotStudio style */}
      <div className="flex items-center gap-4 mb-4">
        <svg width="50" height="50" viewBox="0 0 50 50" className="overflow-visible">
          {/* Origin point */}
          <circle cx="25" cy="35" r="3" fill="hsl(var(--muted-foreground))" />
          
          {/* X axis (Red) - pointing right */}
          <line x1="25" y1="35" x2="45" y2="35" stroke="#ef4444" strokeWidth="2" />
          <polygon points="45,32 50,35 45,38" fill="#ef4444" />
          <text x="48" y="30" fill="#ef4444" fontSize="10" fontWeight="bold">X</text>
          
          {/* Y axis (Green) - pointing up-left (into screen perspective) */}
          <line x1="25" y1="35" x2="10" y2="45" stroke="#22c55e" strokeWidth="2" />
          <polygon points="7,43 10,48 13,43" fill="#22c55e" />
          <text x="2" y="48" fill="#22c55e" fontSize="10" fontWeight="bold">Y</text>
          
          {/* Z axis (Blue) - pointing up */}
          <line x1="25" y1="35" x2="25" y2="10" stroke="#3b82f6" strokeWidth="2" />
          <polygon points="22,10 25,5 28,10" fill="#3b82f6" />
          <text x="30" y="12" fill="#3b82f6" fontSize="10" fontWeight="bold">Z</text>
        </svg>

        {/* Current Phase */}
        <div className="flex-1">
          <p className="text-xs text-muted-foreground">Current Phase</p>
          <p className={`text-sm font-semibold mono ${
            coordinates.phase === "Complete" ? "text-primary" : 
            coordinates.phase === "Idle" || coordinates.phase === "Ready" ? "text-muted-foreground" : 
            `text-thm-${color}`
          }`}>
            {coordinates.phase}
          </p>
        </div>
      </div>

      {/* Coordinate Display - Industrial style */}
      <div className="grid grid-cols-3 gap-2">
        {/* X Coordinate */}
        <div className="bg-background/80 border border-red-500/30 rounded p-2">
          <div className="flex items-center gap-1 mb-1">
            <div className="w-3 h-3 rounded-sm bg-red-500" />
            <span className="text-xs text-muted-foreground mono">X</span>
          </div>
          <p className="text-lg font-bold mono text-red-500">
            {coordinates.x.toFixed(1)}
          </p>
          <span className="text-[10px] text-muted-foreground">mm</span>
        </div>

        {/* Y Coordinate */}
        <div className="bg-background/80 border border-green-500/30 rounded p-2">
          <div className="flex items-center gap-1 mb-1">
            <div className="w-3 h-3 rounded-sm bg-green-500" />
            <span className="text-xs text-muted-foreground mono">Y</span>
          </div>
          <p className="text-lg font-bold mono text-green-500">
            {coordinates.y.toFixed(1)}
          </p>
          <span className="text-[10px] text-muted-foreground">mm</span>
        </div>

        {/* Z Coordinate */}
        <div className="bg-background/80 border border-blue-500/30 rounded p-2">
          <div className="flex items-center gap-1 mb-1">
            <div className="w-3 h-3 rounded-sm bg-blue-500" />
            <span className="text-xs text-muted-foreground mono">Z</span>
          </div>
          <p className="text-lg font-bold mono text-blue-500">
            {coordinates.z.toFixed(1)}
          </p>
          <span className="text-[10px] text-muted-foreground">mm</span>
        </div>
      </div>

      {/* Tool Status */}
      <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Pen:</span>
          <span className={`text-xs font-semibold mono ${
            coordinates.z === 0 ? "text-primary" : "text-muted-foreground"
          }`}>
            {coordinates.z === 0 ? "DOWN" : "UP"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Progress:</span>
          <span className="text-xs font-semibold mono text-foreground">
            {Math.round(progress * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
};

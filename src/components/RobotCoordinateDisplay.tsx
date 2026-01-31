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
    <div className="flex flex-col gap-2">
      {/* 3D Axis Indicator - RobotStudio style (bottom-left corner style) */}
      <div className="flex items-end gap-3">
        <svg width="60" height="60" viewBox="0 0 60 60" className="overflow-visible">
          {/* Origin point */}
          <circle cx="20" cy="45" r="2" fill="hsl(var(--muted-foreground))" />
          
          {/* X axis (Red) - pointing right */}
          <line x1="20" y1="45" x2="50" y2="45" stroke="#ef4444" strokeWidth="2.5" />
          <polygon points="50,42 55,45 50,48" fill="#ef4444" />
          <text x="52" y="38" fill="#ef4444" fontSize="11" fontWeight="bold">X</text>
          
          {/* Y axis (Green) - pointing forward/into screen (diagonal down-left) */}
          <line x1="20" y1="45" x2="8" y2="55" stroke="#22c55e" strokeWidth="2.5" />
          <polygon points="5,53 8,58 11,53" fill="#22c55e" />
          <text x="0" y="58" fill="#22c55e" fontSize="11" fontWeight="bold">Y</text>
          
          {/* Z axis (Blue) - pointing up */}
          <line x1="20" y1="45" x2="20" y2="12" stroke="#3b82f6" strokeWidth="2.5" />
          <polygon points="17,12 20,5 23,12" fill="#3b82f6" />
          <text x="25" y="10" fill="#3b82f6" fontSize="11" fontWeight="bold">Z</text>
        </svg>

        {/* Compact Coordinate Display */}
        <div className="flex flex-col gap-1 text-xs mono">
          <div className="flex items-center gap-2">
            <span className="text-red-500 font-bold w-3">X</span>
            <span className="text-foreground font-semibold w-12 text-right">{coordinates.x.toFixed(1)}</span>
            <span className="text-muted-foreground text-[10px]">mm</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-500 font-bold w-3">Y</span>
            <span className="text-foreground font-semibold w-12 text-right">{coordinates.y.toFixed(1)}</span>
            <span className="text-muted-foreground text-[10px]">mm</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-blue-500 font-bold w-3">Z</span>
            <span className="text-foreground font-semibold w-12 text-right">{coordinates.z.toFixed(1)}</span>
            <span className="text-muted-foreground text-[10px]">mm</span>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex items-center gap-3 text-[10px] mono text-muted-foreground border-t border-border/50 pt-1">
        <span className="text-foreground/80">IRB120_3_58</span>
        <span>|</span>
        <span className={coordinates.z === 0 ? "text-primary" : ""}>
          Pen: {coordinates.z === 0 ? "DOWN" : "UP"}
        </span>
        <span>|</span>
        <span>{coordinates.phase}</span>
        <span>|</span>
        <span>{Math.round(progress * 100)}%</span>
      </div>
    </div>
  );
};

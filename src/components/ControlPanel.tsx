import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Play, Pause, RotateCcw } from "lucide-react";
import { ColorPicker, LogoColor } from "./ColorPicker";
import { BinaryMatrixEditor } from "./BinaryMatrixEditor";
import { RapidCodePreview } from "./RapidCodePreview";
import { RobotConfigPanel, RobotConfig, defaultRobotConfig } from "./RobotConfigPanel";

interface ControlPanelProps {
  scale: number;
  onScaleChange: (value: number) => void;
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  speed: number;
  onSpeedChange: (value: number) => void;
  color: LogoColor;
  onColorChange: (color: LogoColor) => void;
  widthMM: number;
  onWidthChange: (value: number) => void;
  pattern: number[][];
  onPatternChange: (pattern: number[][]) => void;
}

export const ControlPanel = ({
  scale,
  onScaleChange,
  isPlaying,
  onPlayPause,
  onReset,
  speed,
  onSpeedChange,
  color,
  onColorChange,
  widthMM,
  onWidthChange,
  pattern,
  onPatternChange,
}: ControlPanelProps) => {
  const [robotConfig, setRobotConfig] = useState<RobotConfig>(defaultRobotConfig);

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto">
      <h2 className="text-lg font-semibold text-foreground mono">Robot Controls</h2>

      {/* Playback controls */}
      <div className="flex gap-3">
        <Button
          onClick={onPlayPause}
          variant="default"
          size="lg"
          className="flex-1 gap-2"
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          {isPlaying ? "Pause" : "Start Drawing"}
        </Button>
        <Button onClick={onReset} variant="outline" size="lg">
          <RotateCcw className="w-5 h-5" />
        </Button>
      </div>

      {/* Robot Configuration */}
      <RobotConfigPanel config={robotConfig} onConfigChange={setRobotConfig} />

      {/* RAPID Code Preview */}
      <RapidCodePreview pattern={pattern} widthMM={widthMM} color={color} robotConfig={robotConfig} />

      {/* Logo Width in mm */}
      <div className="space-y-2">
        <label className="text-sm text-muted-foreground mono">Logo Width (mm)</label>
        <Input
          type="number"
          value={widthMM}
          onChange={(e) => onWidthChange(Math.max(10, Math.min(500, Number(e.target.value))))}
          min={10}
          max={500}
          className="mono"
        />
        <p className="text-xs text-muted-foreground">Range: 10mm - 500mm</p>
      </div>

      {/* Color picker */}
      <ColorPicker selectedColor={color} onColorChange={onColorChange} />

      {/* Binary pattern editor */}
      <BinaryMatrixEditor
        pattern={pattern}
        onPatternChange={onPatternChange}
        color={color}
      />

      {/* Scale control */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="text-sm text-muted-foreground mono">Display Scale</label>
          <span className="text-sm font-medium text-primary mono">{scale.toFixed(1)}x</span>
        </div>
        <Slider
          value={[scale]}
          onValueChange={([v]) => onScaleChange(v)}
          min={0.5}
          max={2}
          step={0.1}
          className="w-full"
        />
      </div>

      {/* Speed control */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="text-sm text-muted-foreground mono">Draw Speed</label>
          <span className="text-sm font-medium text-primary mono">{speed.toFixed(1)}x</span>
        </div>
        <Slider
          value={[speed]}
          onValueChange={([v]) => onSpeedChange(v)}
          min={0.5}
          max={3}
          step={0.5}
          className="w-full"
        />
      </div>

      {/* Info - Live Legend */}
      <div className="pt-4 border-t border-border space-y-3">
        <h3 className="text-sm font-medium text-foreground">Legend</h3>
        <div className="flex items-center gap-3 text-sm">
          <svg width="24" height="24" viewBox="0 0 24 24" className="overflow-visible">
            <defs>
              <pattern
                id="legend-hatch"
                patternUnits="userSpaceOnUse"
                width={6}
                height={6}
                patternTransform="rotate(45)"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2={6}
                  stroke={`hsl(var(--thm-${color}))`}
                  strokeWidth={1.5}
                />
              </pattern>
            </defs>
            <rect
              x="1"
              y="1"
              width="22"
              height="22"
              fill="none"
              stroke={`hsl(var(--thm-${color}))`}
              strokeWidth="2"
            />
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              fill="url(#legend-hatch)"
            />
          </svg>
          <span className="text-muted-foreground">Colored cell (hatched)</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <svg width="24" height="24" viewBox="0 0 24 24">
            <rect
              x="1"
              y="1"
              width="22"
              height="22"
              fill="none"
              stroke="hsl(var(--thm-gray))"
              strokeWidth="2"
            />
          </svg>
          <span className="text-muted-foreground">Gray cell (outline only)</span>
        </div>
      </div>
    </div>
  );
};

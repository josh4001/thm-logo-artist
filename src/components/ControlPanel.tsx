import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, RotateCcw } from "lucide-react";
import { ColorPicker, LogoColor } from "./ColorPicker";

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
}: ControlPanelProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6">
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

      {/* Color picker */}
      <ColorPicker selectedColor={color} onColorChange={onColorChange} />

      {/* Scale control */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="text-sm text-muted-foreground mono">Logo Scale</label>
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

      {/* Info */}
      <div className="pt-4 border-t border-border space-y-2">
        <h3 className="text-sm font-medium text-foreground">Legend</h3>
        <div className="flex items-center gap-3 text-sm">
          <div className="w-4 h-4 border-2 border-primary bg-transparent" />
          <span className="text-muted-foreground">Colored cell (hatched)</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="w-4 h-4 border-2 border-thm-gray bg-transparent" />
          <span className="text-muted-foreground">Gray cell (outline only)</span>
        </div>
      </div>
    </div>
  );
};

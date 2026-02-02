import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings, ChevronDown, ChevronUp } from "lucide-react";

export interface RobotConfig {
  // Tool offset (TCP)
  toolOffsetX: number;
  toolOffsetY: number;
  toolOffsetZ: number;
  // Work object position
  wobjX: number;
  wobjY: number;
  wobjZ: number;
  // Speed settings
  drawSpeed: number;
  moveSpeed: number;
  // Pen Z movement
  penUpZ: number;
  penDownZ: number;
}

export const defaultRobotConfig: RobotConfig = {
  toolOffsetX: 0,
  toolOffsetY: 0,
  toolOffsetZ: 100,
  wobjX: 0,
  wobjY: 0,
  wobjZ: 0,
  drawSpeed: 50,
  moveSpeed: 200,
  penUpZ: 5,
  penDownZ: -5,
};

interface RobotConfigPanelProps {
  config: RobotConfig;
  onConfigChange: (config: RobotConfig) => void;
}

export const RobotConfigPanel = ({
  config,
  onConfigChange,
}: RobotConfigPanelProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const updateConfig = (key: keyof RobotConfig, value: number) => {
    onConfigChange({ ...config, [key]: value });
  };

  const resetToDefaults = () => {
    onConfigChange(defaultRobotConfig);
  };

  return (
    <div className="space-y-3 border border-border rounded-lg p-4 bg-muted/20">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full text-left"
      >
        <div className="flex items-center gap-2">
          <Settings className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Robot Configuration</span>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        )}
      </button>

      {isExpanded && (
        <div className="space-y-4 pt-3 border-t border-border">
          {/* Tool Offset (TCP) */}
          <div className="space-y-2">
            <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Tool Offset (TCP) - mm
            </Label>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <Label className="text-xs text-muted-foreground">X</Label>
                <Input
                  type="number"
                  value={config.toolOffsetX}
                  onChange={(e) => updateConfig("toolOffsetX", Number(e.target.value))}
                  className="mono h-8 text-sm"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Y</Label>
                <Input
                  type="number"
                  value={config.toolOffsetY}
                  onChange={(e) => updateConfig("toolOffsetY", Number(e.target.value))}
                  className="mono h-8 text-sm"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Z</Label>
                <Input
                  type="number"
                  value={config.toolOffsetZ}
                  onChange={(e) => updateConfig("toolOffsetZ", Number(e.target.value))}
                  className="mono h-8 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Work Object Position */}
          <div className="space-y-2">
            <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Work Object Position - mm
            </Label>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <Label className="text-xs text-muted-foreground">X</Label>
                <Input
                  type="number"
                  value={config.wobjX}
                  onChange={(e) => updateConfig("wobjX", Number(e.target.value))}
                  className="mono h-8 text-sm"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Y</Label>
                <Input
                  type="number"
                  value={config.wobjY}
                  onChange={(e) => updateConfig("wobjY", Number(e.target.value))}
                  className="mono h-8 text-sm"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Z</Label>
                <Input
                  type="number"
                  value={config.wobjZ}
                  onChange={(e) => updateConfig("wobjZ", Number(e.target.value))}
                  className="mono h-8 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Speed Settings */}
          <div className="space-y-2">
            <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Speed Settings - mm/s
            </Label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs text-muted-foreground">Draw Speed</Label>
                <Input
                  type="number"
                  value={config.drawSpeed}
                  onChange={(e) => updateConfig("drawSpeed", Math.max(1, Number(e.target.value)))}
                  min={1}
                  max={500}
                  className="mono h-8 text-sm"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Move Speed</Label>
                <Input
                  type="number"
                  value={config.moveSpeed}
                  onChange={(e) => updateConfig("moveSpeed", Math.max(1, Number(e.target.value)))}
                  min={1}
                  max={1000}
                  className="mono h-8 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Pen Z Movement */}
          <div className="space-y-2">
            <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Pen Z Movement - mm
            </Label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs text-muted-foreground">Pen Up (raise)</Label>
                <Input
                  type="number"
                  value={config.penUpZ}
                  onChange={(e) => updateConfig("penUpZ", Number(e.target.value))}
                  className="mono h-8 text-sm"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Pen Down (lower)</Label>
                <Input
                  type="number"
                  value={config.penDownZ}
                  onChange={(e) => updateConfig("penDownZ", Number(e.target.value))}
                  className="mono h-8 text-sm"
                />
              </div>
            </div>
          </div>

          <Button
            onClick={resetToDefaults}
            variant="outline"
            size="sm"
            className="w-full text-xs"
          >
            Reset to Defaults
          </Button>

          <p className="text-xs text-muted-foreground">
            These values are embedded in the generated RAPID code.
          </p>
        </div>
      )}
    </div>
  );
};

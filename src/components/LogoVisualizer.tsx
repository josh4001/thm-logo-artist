import { useState, useEffect, useCallback } from "react";
import { BinaryCodeGrid } from "./BinaryCodeGrid";
import { SeparatorLine } from "./SeparatorLine";
import { THMText } from "./THMText";
import { ControlPanel } from "./ControlPanel";
import { LogoColor } from "./ColorPicker";
import { RobotCoordinateDisplay } from "./RobotCoordinateDisplay";
import { DrawingCursor } from "./DrawingCursor";
// Default THM binary pattern (5x8 grid)
const DEFAULT_PATTERN = [
  [1, 0, 1, 0, 1, 0, 1, 0],
  [0, 1, 0, 1, 0, 1, 0, 1],
  [1, 1, 0, 0, 1, 1, 0, 0],
  [0, 0, 1, 1, 0, 0, 1, 1],
  [1, 0, 0, 1, 1, 0, 0, 1],
];

export const LogoVisualizer = () => {
  const [scale, setScale] = useState(1);
  const [speed, setSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [color, setColor] = useState<LogoColor>("green");
  const [widthMM, setWidthMM] = useState(200);
  const [pattern, setPattern] = useState<number[][]>(DEFAULT_PATTERN);

  // Animation phases: 0-0.6 binary grid, 0.6-0.7 separator, 0.7-1.0 text
  const binaryProgress = Math.min(progress / 0.6, 1);
  const separatorProgress = Math.max(0, Math.min((progress - 0.6) / 0.1, 1));
  const textProgress = Math.max(0, Math.min((progress - 0.7) / 0.3, 1));

  const gridHeight = pattern.length * (25 * scale + 3 * scale);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 1) {
          setIsPlaying(false);
          return 1;
        }
        return p + 0.005 * speed;
      });
    }, 16);

    return () => clearInterval(interval);
  }, [isPlaying, speed]);

  const handlePlayPause = useCallback(() => {
    if (progress >= 1) {
      setProgress(0);
    }
    setIsPlaying(!isPlaying);
  }, [isPlaying, progress]);

  const handleReset = useCallback(() => {
    setProgress(0);
    setIsPlaying(false);
  }, []);

  return (
    <div className="min-h-screen bg-background grid-pattern">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground mono">
                THM Logo <span className="text-primary">Visualizer</span>
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Robot Drawing Path Simulation • {widthMM}mm
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground mono">Progress</p>
              <p className="text-2xl font-bold text-primary mono">
                {Math.round(progress * 100)}%
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          {/* Visualization area */}
          <div className="bg-card border border-border rounded-lg p-8 min-h-[500px] flex items-center justify-center relative overflow-hidden">
            {/* Scan line effect */}
            {isPlaying && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 scan-line" />
              </div>
            )}

            {/* Logo components */}
            <div className="flex items-center gap-6 relative">
              <BinaryCodeGrid
                scale={scale}
                showAnimation={true}
                animationProgress={binaryProgress}
                color={color}
                pattern={pattern}
              />
              <SeparatorLine
                height={gridHeight}
                showAnimation={true}
                animationProgress={separatorProgress}
                color={color}
              />
              <THMText
                scale={scale}
                showAnimation={true}
                animationProgress={textProgress}
                color={color}
              />
              
              {/* Animated drawing cursor */}
              {progress > 0 && progress < 1 && (
                <DrawingCursor
                  progress={progress}
                  pattern={pattern}
                  scale={scale}
                  color={color}
                />
              )}
            </div>
            {/* Robot Coordinate Display - Bottom Left (RobotStudio style) */}
            <div className="absolute bottom-4 left-4">
              <RobotCoordinateDisplay
                progress={progress}
                widthMM={widthMM}
                pattern={pattern}
                scale={scale}
                color={color}
              />
            </div>
          </div>
          {/* Control panel */}
          <ControlPanel
            scale={scale}
            onScaleChange={setScale}
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
            onReset={handleReset}
            speed={speed}
            onSpeedChange={setSpeed}
            color={color}
            onColorChange={setColor}
            widthMM={widthMM}
            onWidthChange={setWidthMM}
            pattern={pattern}
            onPatternChange={setPattern}
          />
        </div>

        {/* Info section */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-sm font-semibold text-primary mono mb-2">Binary Code</h3>
            <p className="text-sm text-muted-foreground">
              5×8 grid representing binary data. Colored cells are hatched, gray cells show outlines only.
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-sm font-semibold text-primary mono mb-2">Separator</h3>
            <p className="text-sm text-muted-foreground">
              Vertical line separating the binary code visual from the THM text.
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-sm font-semibold text-primary mono mb-2">RAPID Export</h3>
            <p className="text-sm text-muted-foreground">
              Export coordinates as ABB RobotStudio compatible .mod file with drawing procedures.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

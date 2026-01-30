import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoColor, getColorHSL } from "./ColorPicker";

// Default THM binary pattern (5x8 grid)
const DEFAULT_PATTERN = [
  [1, 0, 1, 0, 1, 0, 1, 0],
  [0, 1, 0, 1, 0, 1, 0, 1],
  [1, 1, 0, 0, 1, 1, 0, 0],
  [0, 0, 1, 1, 0, 0, 1, 1],
  [1, 0, 0, 1, 1, 0, 0, 1],
];

interface BinaryMatrixEditorProps {
  pattern: number[][];
  onPatternChange: (pattern: number[][]) => void;
  color: LogoColor;
}

export const BinaryMatrixEditor = ({
  pattern,
  onPatternChange,
  color,
}: BinaryMatrixEditorProps) => {
  const toggleCell = (rowIdx: number, colIdx: number) => {
    const newPattern = pattern.map((row, r) =>
      row.map((cell, c) => (r === rowIdx && c === colIdx ? (cell === 1 ? 0 : 1) : cell))
    );
    onPatternChange(newPattern);
  };

  const handleReset = () => {
    onPatternChange(DEFAULT_PATTERN.map(row => [...row]));
  };

  const colorValue = getColorHSL(color);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm text-muted-foreground mono">Binary Pattern (5×8)</label>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleReset}
          className="h-7 px-2 gap-1 text-xs"
          title="Reset to default pattern"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </Button>
      </div>
      <div className="flex flex-col gap-1">
        {pattern.map((row, rowIdx) => (
          <div key={rowIdx} className="flex gap-1">
            {row.map((cell, colIdx) => (
              <button
                key={colIdx}
                onClick={() => toggleCell(rowIdx, colIdx)}
                className="w-6 h-6 border-2 rounded-sm transition-all duration-150 hover:scale-110"
                style={{
                  borderColor: cell === 1 ? colorValue : "hsl(var(--thm-gray))",
                  backgroundColor: cell === 1 ? `${colorValue}20` : "transparent",
                }}
                title={`Row ${rowIdx + 1}, Col ${colIdx + 1}: ${cell === 1 ? "Colored" : "Gray"}`}
              />
            ))}
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Click cells to toggle between colored (hatched) and gray (outline)
      </p>
    </div>
  );
};

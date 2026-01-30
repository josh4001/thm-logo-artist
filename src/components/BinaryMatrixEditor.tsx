import { LogoColor, getColorHSL } from "./ColorPicker";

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

  const colorValue = getColorHSL(color);

  return (
    <div className="space-y-3">
      <label className="text-sm text-muted-foreground mono">Binary Pattern (5×8)</label>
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

import { cn } from "@/lib/utils";

export type LogoColor = "green" | "red" | "blue" | "black";

interface ColorPickerProps {
  selectedColor: LogoColor;
  onColorChange: (color: LogoColor) => void;
}

const COLORS: { value: LogoColor; label: string; cssVar: string }[] = [
  { value: "green", label: "Green", cssVar: "--thm-green" },
  { value: "red", label: "Red", cssVar: "--thm-red" },
  { value: "blue", label: "Blue", cssVar: "--thm-blue" },
  { value: "black", label: "Black", cssVar: "--thm-black" },
];

export const getColorHSL = (color: LogoColor): string => {
  const colorMap: Record<LogoColor, string> = {
    green: "hsl(var(--thm-green))",
    red: "hsl(var(--thm-red))",
    blue: "hsl(var(--thm-blue))",
    black: "hsl(var(--thm-black))",
  };
  return colorMap[color];
};

export const ColorPicker = ({ selectedColor, onColorChange }: ColorPickerProps) => {
  return (
    <div className="space-y-3">
      <label className="text-sm text-muted-foreground mono">Logo Color</label>
      <div className="flex gap-2">
        {COLORS.map((color) => (
          <button
            key={color.value}
            onClick={() => onColorChange(color.value)}
            className={cn(
              "w-10 h-10 rounded-md border-2 transition-all duration-200 hover:scale-110",
              selectedColor === color.value
                ? "border-foreground ring-2 ring-foreground/50 scale-110"
                : "border-border hover:border-foreground/50"
            )}
            style={{ backgroundColor: `hsl(var(${color.cssVar}))` }}
            title={color.label}
            aria-label={`Select ${color.label} color`}
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        Selected: <span className="font-medium capitalize">{selectedColor}</span>
      </p>
    </div>
  );
};

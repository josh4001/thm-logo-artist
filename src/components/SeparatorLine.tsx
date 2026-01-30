import { LogoColor, getColorHSL } from "./ColorPicker";

interface SeparatorLineProps {
  height: number;
  showAnimation: boolean;
  animationProgress: number;
  color: LogoColor;
}

export const SeparatorLine = ({ height, showAnimation, animationProgress, color }: SeparatorLineProps) => {
  const lineHeight = showAnimation ? height * animationProgress : height;
  const colorValue = getColorHSL(color);

  return (
    <svg width={20} height={height} viewBox={`0 0 20 ${height}`} className="overflow-visible">
      <line
        x1="10"
        y1="0"
        x2="10"
        y2={lineHeight}
        stroke={colorValue}
        strokeWidth={3}
        strokeLinecap="round"
        className="path-glow transition-all duration-500"
      />
    </svg>
  );
};

import { LogoColor, getColorHSL } from "./ColorPicker";

interface THMTextProps {
  scale: number;
  showAnimation: boolean;
  animationProgress: number;
  color: LogoColor;
}

export const THMText = ({ scale, showAnimation, animationProgress, color }: THMTextProps) => {
  const strokeWidth = 3 * scale;
  const letterWidth = 40 * scale;
  const letterHeight = 60 * scale;
  const letterGap = 15 * scale;

  const colorValue = getColorHSL(color);

  // SVG paths for T, H, M letters (outline strokes)
  const letters = [
    // T
    {
      paths: [
        `M 0 0 L ${letterWidth} 0`, // top horizontal
        `M ${letterWidth / 2} 0 L ${letterWidth / 2} ${letterHeight}`, // vertical
      ],
    },
    // H
    {
      paths: [
        `M 0 0 L 0 ${letterHeight}`, // left vertical
        `M ${letterWidth} 0 L ${letterWidth} ${letterHeight}`, // right vertical
        `M 0 ${letterHeight / 2} L ${letterWidth} ${letterHeight / 2}`, // middle horizontal
      ],
    },
    // M
    {
      paths: [
        `M 0 ${letterHeight} L 0 0 L ${letterWidth / 2} ${letterHeight * 0.4} L ${letterWidth} 0 L ${letterWidth} ${letterHeight}`,
      ],
    },
  ];

  const totalPaths = letters.reduce((sum, l) => sum + l.paths.length, 0);
  const visiblePaths = Math.floor(animationProgress * totalPaths);

  let pathCounter = 0;

  return (
    <svg
      width={letterWidth * 3 + letterGap * 2}
      height={letterHeight}
      viewBox={`0 0 ${letterWidth * 3 + letterGap * 2} ${letterHeight}`}
      className="overflow-visible"
    >
      {letters.map((letter, letterIdx) => (
        <g key={letterIdx} transform={`translate(${letterIdx * (letterWidth + letterGap)}, 0)`}>
          {letter.paths.map((path, pathIdx) => {
            const currentPath = pathCounter++;
            const isVisible = !showAnimation || currentPath < visiblePaths;
            const isDrawing = showAnimation && currentPath === visiblePaths - 1;

            return (
              <path
                key={pathIdx}
                d={path}
                fill="none"
                stroke={colorValue}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-all duration-300 ${isDrawing ? "animate-pulse-glow" : ""}`}
                style={{
                  opacity: isVisible ? 1 : 0,
                }}
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
};

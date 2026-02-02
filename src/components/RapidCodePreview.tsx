import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Download, Copy, Check, Code, X } from "lucide-react";
import { generateRapidCode, RobotConfig, defaultRobotConfig } from "@/lib/rapidExport";
import { LogoColor } from "./ColorPicker";

interface RapidCodePreviewProps {
  pattern: number[][];
  widthMM: number;
  color: LogoColor;
  robotConfig?: RobotConfig;
}

export const RapidCodePreview = ({
  pattern,
  widthMM,
  color,
  robotConfig = defaultRobotConfig,
}: RapidCodePreviewProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const rapidCode = useMemo(() => {
    return generateRapidCode({ pattern, widthMM, color, robotConfig });
  }, [pattern, widthMM, color, robotConfig]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(rapidCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([rapidCode], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `THM_Logo_${widthMM}mm.mod`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        variant="outline"
        className="w-full gap-2"
      >
        <Code className="w-4 h-4" />
        Preview RAPID Code
      </Button>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
          <Code className="w-4 h-4 text-primary" />
          RAPID Code Preview
        </h3>
        <Button
          onClick={() => setIsOpen(false)}
          variant="ghost"
          size="sm"
          className="h-6 w-6 p-0"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      <ScrollArea className="h-64 rounded-md border border-border bg-muted/30">
        <pre className="p-4 text-xs mono text-muted-foreground leading-relaxed whitespace-pre-wrap">
          {rapidCode}
        </pre>
      </ScrollArea>

      <div className="flex gap-2">
        <Button
          onClick={handleCopy}
          variant="outline"
          size="sm"
          className="flex-1 gap-2"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-primary" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Code
            </>
          )}
        </Button>
        <Button
          onClick={handleDownload}
          variant="default"
          size="sm"
          className="flex-1 gap-2"
        >
          <Download className="w-4 h-4" />
          Download .mod
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        {rapidCode.split("\n").length} lines • ABB RobotStudio compatible
      </p>
    </div>
  );
};

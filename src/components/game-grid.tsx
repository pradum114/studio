"use client";

import { cn } from "@/lib/utils";

type GameGridProps = {
  gridSize: number;
  onTileClick: (index: number) => void;
  activeTile: number | null;
  feedbackTile: { index: number; correct: boolean } | null;
  disabled: boolean;
};

export function GameGrid({
  gridSize,
  onTileClick,
  activeTile,
  feedbackTile,
  disabled,
}: GameGridProps) {
  const gridStyles = {
    gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
  };

  return (
    <div
      className="grid gap-2 md:gap-3 p-3 bg-card rounded-lg shadow-inner"
      style={gridStyles}
    >
      {Array.from({ length: gridSize * gridSize }).map((_, index) => {
        const isActive = activeTile === index;
        const isFeedback = feedbackTile?.index === index;
        const isCorrect = isFeedback && feedbackTile?.correct;
        const isIncorrect = isFeedback && !feedbackTile?.correct;

        return (
          <button
            key={index}
            disabled={disabled}
            onClick={() => onTileClick(index)}
            aria-label={`Tile ${index + 1}`}
            className={cn(
              "aspect-square rounded-md md:rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background",
              "bg-background/50 hover:bg-background",
              {
                "bg-accent shadow-[0_0_20px_theme(colors.accent)] scale-105": isActive,
                "bg-primary shadow-[0_0_20px_theme(colors.primary)]": isCorrect,
                "bg-destructive shadow-[0_0_20px_theme(colors.destructive)] animate-pulse": isIncorrect,
                "cursor-not-allowed opacity-60": disabled,
              }
            )}
          />
        );
      })}
    </div>
  );
}

"use client";

import { cn } from "@/lib/utils";

const TILE_COLORS = [
    // Row 1
    'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-400', 'bg-purple-500', 'bg-pink-500',
    // Row 2
    'bg-cyan-400', 'bg-orange-500', 'bg-lime-400', 'bg-rose-500', 'bg-teal-400', 'bg-fuchsia-500',
    // Row 3
    'bg-sky-500', 'bg-amber-500', 'bg-emerald-500', 'bg-violet-500', 'bg-red-600', 'bg-blue-600',
    // Row 4
    'bg-green-600', 'bg-yellow-500', 'bg-purple-600', 'bg-pink-600', 'bg-cyan-500', 'bg-orange-600',
    // Row 5
    'bg-lime-500', 'bg-rose-600', 'bg-teal-500', 'bg-fuchsia-600', 'bg-sky-600', 'bg-amber-600',
    // Row 6
    'bg-emerald-600', 'bg-violet-600', 'bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-yellow-300',
];

const TILE_SHADOWS = [
    // Row 1
    'shadow-[0_0_20px_theme(colors.red.500)]', 'shadow-[0_0_20px_theme(colors.blue.500)]', 'shadow-[0_0_20px_theme(colors.green.500)]', 'shadow-[0_0_20px_theme(colors.yellow.400)]', 'shadow-[0_0_20px_theme(colors.purple.500)]', 'shadow-[0_0_20px_theme(colors.pink.500)]',
    // Row 2
    'shadow-[0_0_20px_theme(colors.cyan.400)]', 'shadow-[0_0_20px_theme(colors.orange.500)]', 'shadow-[0_0_20px_theme(colors.lime.400)]', 'shadow-[0_0_20px_theme(colors.rose.500)]', 'shadow-[0_0_20px_theme(colors.teal.400)]', 'shadow-[0_0_20px_theme(colors.fuchsia.500)]',
    // Row 3
    'shadow-[0_0_20px_theme(colors.sky.500)]', 'shadow-[0_0_20px_theme(colors.amber.500)]', 'shadow-[0_0_20px_theme(colors.emerald.500)]', 'shadow-[0_0_20px_theme(colors.violet.500)]', 'shadow-[0_0_20px_theme(colors.red.600)]', 'shadow-[0_0_20px_theme(colors.blue.600)]',
    // Row 4
    'shadow-[0_0_20px_theme(colors.green.600)]', 'shadow-[0_0_20px_theme(colors.yellow.500)]', 'shadow-[0_0_20px_theme(colors.purple.600)]', 'shadow-[0_0_20px_theme(colors.pink.600)]', 'shadow-[0_0_20px_theme(colors.cyan.500)]', 'shadow-[0_0_20px_theme(colors.orange.600)]',
    // Row 5
    'shadow-[0_0_20px_theme(colors.lime.500)]', 'shadow-[0_0_20px_theme(colors.rose.600)]', 'shadow-[0_0_20px_theme(colors.teal.500)]', 'shadow-[0_0_20px_theme(colors.fuchsia.600)]', 'shadow-[0_0_20px_theme(colors.sky.600)]', 'shadow-[0_0_20px_theme(colors.amber.600)]',
    // Row 6
    'shadow-[0_0_20px_theme(colors.emerald.600)]', 'shadow-[0_0_20px_theme(colors.violet.600)]', 'shadow-[0_0_20px_theme(colors.red.400)]', 'shadow-[0_0_20px_theme(colors.blue.400)]', 'shadow-[0_0_20px_theme(colors.green.400)]', 'shadow-[0_0_20px_theme(colors.yellow.300)]',
];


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
        const colorClass = isActive ? TILE_COLORS[index % TILE_COLORS.length] : '';
        const shadowClass = isActive ? TILE_SHADOWS[index % TILE_SHADOWS.length] : '';

        return (
          <button
            key={index}
            disabled={disabled}
            onClick={() => onTileClick(index)}
            aria-label={`Tile ${index + 1}`}
            className={cn(
              "aspect-square rounded-md md:rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background",
              "bg-background/50 hover:bg-background",
              isActive && `${colorClass} ${shadowClass} scale-105`,
              {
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

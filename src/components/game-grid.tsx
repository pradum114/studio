"use client";

import { cn } from "@/lib/utils";

const TILE_GRADIENTS = [
    // Row 1
    'bg-gradient-to-br from-red-400 to-red-600', 'bg-gradient-to-br from-blue-400 to-blue-600', 'bg-gradient-to-br from-green-400 to-green-600', 'bg-gradient-to-br from-yellow-300 to-yellow-500', 'bg-gradient-to-br from-purple-400 to-purple-600', 'bg-gradient-to-br from-pink-400 to-pink-600',
    // Row 2
    'bg-gradient-to-br from-cyan-300 to-cyan-500', 'bg-gradient-to-br from-orange-400 to-orange-600', 'bg-gradient-to-br from-lime-300 to-lime-500', 'bg-gradient-to-br from-rose-400 to-rose-600', 'bg-gradient-to-br from-teal-300 to-teal-500', 'bg-gradient-to-br from-fuchsia-400 to-fuchsia-600',
    // Row 3
    'bg-gradient-to-br from-sky-400 to-sky-600', 'bg-gradient-to-br from-amber-400 to-amber-600', 'bg-gradient-to-br from-emerald-400 to-emerald-600', 'bg-gradient-to-br from-violet-400 to-violet-600', 'bg-gradient-to-br from-red-500 to-red-700', 'bg-gradient-to-br from-blue-500 to-blue-700',
    // Row 4
    'bg-gradient-to-br from-green-500 to-green-700', 'bg-gradient-to-br from-yellow-400 to-yellow-600', 'bg-gradient-to-br from-purple-500 to-purple-700', 'bg-gradient-to-br from-pink-500 to-pink-700', 'bg-gradient-to-br from-cyan-400 to-cyan-600', 'bg-gradient-to-br from-orange-500 to-orange-700',
    // Row 5
    'bg-gradient-to-br from-lime-400 to-lime-600', 'bg-gradient-to-br from-rose-500 to-rose-700', 'bg-gradient-to-br from-teal-400 to-teal-600', 'bg-gradient-to-br from-fuchsia-500 to-fuchsia-700', 'bg-gradient-to-br from-sky-500 to-sky-700', 'bg-gradient-to-br from-amber-500 to-amber-700',
    // Row 6
    'bg-gradient-to-br from-emerald-500 to-emerald-700', 'bg-gradient-to-br from-violet-500 to-violet-700', 'bg-gradient-to-br from-red-300 to-red-500', 'bg-gradient-to-br from-blue-300 to-blue-500', 'bg-gradient-to-br from-green-300 to-green-500', 'bg-gradient-to-br from-yellow-200 to-yellow-400',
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
        const gradientClass = isActive ? TILE_GRADIENTS[index % TILE_GRADIENTS.length] : '';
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
              isActive && `${gradientClass} ${shadowClass} scale-105 animate-pulse`,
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

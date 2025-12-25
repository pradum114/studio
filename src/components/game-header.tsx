"use client";

import { Button } from "@/components/ui/button";

type GameHeaderProps = {
  level: number;
  score: number;
  gameState: "IDLE" | "SHOWING" | "INPUT" | "GAME_OVER";
  onStart: () => void;
};

export function GameHeader({ level, score, gameState, onStart }: GameHeaderProps) {

  return (
    <header className="w-full max-w-sm md:max-w-md flex flex-col gap-6 items-center mb-6 text-center">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tighter">Pattern Spy</h1>
        <div className="w-full flex justify-around items-center bg-card p-3 rounded-lg shadow-lg">
            <div>
                <p className="text-sm font-medium text-muted-foreground">LEVEL</p>
                <p className="text-3xl font-bold">{level}</p>
            </div>
            <div>
                <p className="text-sm font-medium text-muted-foreground">SCORE</p>
                <p className="text-3xl font-bold">{score}</p>
            </div>
        </div>
        {(gameState === 'IDLE' || gameState === 'GAME_OVER') && (
            <Button onClick={onStart} size="lg" className="font-bold text-lg w-full">
                {gameState === 'IDLE' ? 'Start Game' : 'Play Again'}
            </Button>
        )}
    </header>
  );
}


"use client";

import { useState, useEffect, useCallback } from "react";
import { GameHeader } from "./game-header";
import { GameGrid } from "./game-grid";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Skeleton } from "./ui/skeleton";
import { useFirebase } from "@/firebase";
import { collection, serverTimestamp } from "firebase/firestore";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useUser, initiateAnonymousSignIn, useAuth } from "@/firebase";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useSound } from "@/hooks/use-sound";
import Confetti from "react-confetti";


const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const SHOW_DURATION = 350;
const PAUSE_DURATION = 150;

const leaderboardFormSchema = z.object({
    playerName: z.string().min(2, {
        message: "Name must be at least 2 characters.",
    }).max(50, {
        message: "Name must not be longer than 50 characters.",
    }),
});


export function PatternSpyGame() {
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<"IDLE" | "SHOWING" | "INPUT" | "GAME_OVER">("IDLE");
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerSequence, setPlayerSequence] = useState<number[]>([]);
  const [activeTile, setActiveTile] = useState<number | null>(null);
  const [feedbackTile, setFeedbackTile] = useState<{ index: number; correct: boolean } | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [scoreSaved, setScoreSaved] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [playerName, setPlayerName] = useState<string | null>(null);


  const { firestore } = useFirebase();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  const playClick = useSound("/click.mp3");
  const playSuccess = useSound("/success.mp3");
  const playFail = useSound("/fail.mp3");


  const form = useForm<z.infer<typeof leaderboardFormSchema>>({
    resolver: zodResolver(leaderboardFormSchema),
    defaultValues: {
      playerName: "",
    },
  })

  useEffect(() => {
    setIsClient(true);
    if (!isUserLoading && !user) {
        initiateAnonymousSignIn(auth);
    }
    const storedName = localStorage.getItem("playerName");
    if (storedName) {
        setPlayerName(storedName);
        form.setValue("playerName", storedName);
    }
  }, [isUserLoading, user, auth, form]);

  const gridSize = Math.min(6, Math.floor((level - 1) / 3) + 3);

  const saveScore = useCallback((name: string) => {
    if (firestore && user && score > 0) {
        const leaderboardCol = collection(firestore, 'leaderboard');
        addDocumentNonBlocking(leaderboardCol, {
            playerName: name,
            score: score,
            timestamp: serverTimestamp(),
        });
        setScoreSaved(true);
    }
  }, [firestore, score, user]);


  const showSequence = useCallback(async (currentLevel: number) => {
    const currentGridSize = Math.min(6, Math.floor((currentLevel - 1) / 3) + 3);
    const currentSequenceLength = currentLevel + 2;

    setGameState("SHOWING");
    await sleep(500);

    const newSequence: number[] = [];
    for (let i = 0; i < currentSequenceLength; i++) {
      newSequence.push(Math.floor(Math.random() * (currentGridSize * currentGridSize)));
    }
    setSequence(newSequence);

    for (const tileIndex of newSequence) {
      setActiveTile(tileIndex);
      await sleep(SHOW_DURATION);
      setActiveTile(null);
      await sleep(PAUSE_DURATION);
    }
    setGameState("INPUT");
  }, []);

  const handleStart = useCallback(() => {
    const startLevel = 1;
    setLevel(startLevel);
    setScore(0);
    setPlayerSequence([]);
    setScoreSaved(false);
    showSequence(startLevel);
  }, [showSequence]);

  const handleGameOver = useCallback(() => {
    playFail();
    setGameState("GAME_OVER");
    const storedName = localStorage.getItem('playerName');
    if (storedName) {
      saveScore(storedName);
    }
  }, [playFail, saveScore]);

  function onSubmit(values: z.infer<typeof leaderboardFormSchema>) {
    const name = values.playerName;
    localStorage.setItem("playerName", name);
    setPlayerName(name);
    saveScore(name);
  }

  const handleTileClick = (index: number) => {
    if (gameState !== "INPUT") return;

    playClick();
    const newPlayerSequence = [...playerSequence, index];
    setPlayerSequence(newPlayerSequence);

    const isCorrect = sequence[newPlayerSequence.length - 1] === index;

    setFeedbackTile({ index, correct: isCorrect });
    setTimeout(() => setFeedbackTile(null), 300);

    if (!isCorrect) {
      handleGameOver();
      return;
    }

    if (newPlayerSequence.length === sequence.length) {
      playSuccess();
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
      setGameState("SHOWING"); // To disable grid immediately
      const newLevel = level + 1;
      setScore((prevScore) => prevScore + level * 10);
      setLevel(newLevel);
      setPlayerSequence([]);
      setTimeout(() => {
        showSequence(newLevel);
      }, 1000);
    }
  };
  
  const handleChangeName = () => {
    localStorage.removeItem("playerName");
    setPlayerName(null);
    setScoreSaved(false); // Allow showing the form again
    form.reset();
  };

  if (!isClient) {
    return (
        <div className="flex flex-col items-center gap-6 w-full max-w-sm md:max-w-md">
            <Skeleton className="h-10 w-48" />
            <div className="w-full flex justify-around items-center p-3 rounded-lg">
                <Skeleton className="h-12 w-16" />
                <Skeleton className="h-12 w-16" />
            </div>
            <Skeleton className="h-20 w-full" />
            <Skeleton className="aspect-square w-full rounded-lg" />
        </div>
    );
  }

  return (
    <>
      {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}
      <GameHeader level={level} score={score} gameState={gameState} onStart={handleStart} />
      <div className="w-full max-w-sm md:max-w-md">
        <GameGrid
          gridSize={gridSize}
          onTileClick={handleTileClick}
          activeTile={activeTile}
          feedbackTile={feedbackTile}
          disabled={gameState !== "INPUT"}
        />
      </div>

      <AlertDialog open={gameState === "GAME_OVER"}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Game Over</AlertDialogTitle>
            <AlertDialogDescription>
              Your final score is {score}.
              {playerName ? "" : " Enter your name to save it to the leaderboard."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {playerName || scoreSaved ? (
             <div className="text-center">
                <p className="text-primary font-semibold mb-4">Your score has been saved!</p>
                <AlertDialogFooter>
                    <AlertDialogAction onClick={handleStart}>Play Again</AlertDialogAction>
                </AlertDialogFooter>
            </div>
          ) : (
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                        control={form.control}
                        name="playerName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Player Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="Enter your name" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <AlertDialogFooter>
                        <Button type="submit">Save Score</Button>
                    </AlertDialogFooter>
                </form>
            </Form>
          )}
        </AlertDialogContent>
      </AlertDialog>
      {playerName && (
        <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">Playing as: <span className="font-semibold text-foreground">{playerName}</span></p>
            <Button variant="link" onClick={handleChangeName} className="p-0 h-auto text-xs">
                Change Name
            </Button>
        </div>
      )}
    </>
  );
}

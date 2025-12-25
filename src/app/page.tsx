import { Leaderboard } from '@/components/leaderboard';
import { PatternSpyGame } from '@/components/pattern-spy-game';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="flex-1 flex flex-col items-center justify-center w-full">
        <PatternSpyGame />
      </div>
      <div className="w-full max-w-sm md:max-w-md py-8">
        <Leaderboard />
      </div>
    </main>
  );
}

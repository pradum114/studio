import { Leaderboard } from '@/components/leaderboard';
import { PatternSpyGame } from '@/components/pattern-spy-game';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4">
      <PatternSpyGame />
      <Leaderboard />
    </main>
  );
}

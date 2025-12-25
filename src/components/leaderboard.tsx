'use client';

import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { Skeleton } from './ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { cn } from '@/lib/utils';

type LeaderboardEntry = {
    id: string;
    playerName: string;
    score: number;
    timestamp: {
        seconds: number;
        nanoseconds: number;
    };
};

export function Leaderboard() {
    const { firestore } = useFirebase();

    const leaderboardQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(
            collection(firestore, 'leaderboard'),
            orderBy('score', 'desc'),
            limit(5)
        );
    }, [firestore]);


    const { data: scores, isLoading } = useCollection<LeaderboardEntry>(leaderboardQuery);

    const getRankClass = (rank: number) => {
        switch (rank) {
            case 1:
                return 'bg-gradient-to-r from-amber-400 to-yellow-500 text-white shadow-[0_0_15px_rgba(251,191,36,0.6)]';
            case 2:
                return 'bg-gradient-to-r from-slate-300 to-slate-400 text-gray-800 shadow-[0_0_15px_rgba(191,219,254,0.5)]';
            case 3:
                return 'bg-gradient-to-r from-orange-400 to-amber-600 text-white shadow-[0_0_15px_rgba(234,179,8,0.5)]';
            default:
                return '';
        }
    };

    const getRankEmoji = (rank: number) => {
        switch (rank) {
            case 1:
                return '🥇';
            case 2:
                return '🥈';
            case 3:
                return '🥉';
            default:
                return rank;
        }
    }


    return (
        <Card className="w-full max-w-sm md:max-w-md mt-8">
            <CardHeader>
                <CardTitle>Top 5 Scores</CardTitle>
            </CardHeader>
            <CardContent>
                {isLoading && (
                    <div className="space-y-2">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                )}
                {!isLoading && scores && (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">Rank</TableHead>
                                <TableHead>Player</TableHead>
                                <TableHead className="text-right">Score</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {scores.map((entry, index) => (
                                <TableRow key={entry.id} className={cn('transition-transform duration-300 hover:scale-105', getRankClass(index + 1))}>
                                    <TableCell className="font-bold text-lg">{getRankEmoji(index + 1)}</TableCell>
                                    <TableCell className="font-semibold">{entry.playerName}</TableCell>
                                    <TableCell className="text-right font-bold text-lg">{entry.score}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
                {!isLoading && (!scores || scores.length === 0) && (
                    <p className="text-center text-muted-foreground">No scores yet. Be the first!</p>
                )}
            </CardContent>
        </Card>
    );
}

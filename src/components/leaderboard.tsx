'use client';

import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { Skeleton } from './ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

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

    return (
        <Card className="w-full max-w-sm md:max-w-md mt-8">
            <CardHeader>
                <CardTitle>Top 5 Scores</CardTitle>
            </CardHeader>
            <CardContent>
                {isLoading && (
                    <div className="space-y-2">
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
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
                                <TableRow key={entry.id}>
                                    <TableCell className="font-medium">{index + 1}</TableCell>
                                    <TableCell>{entry.playerName}</TableCell>
                                    <TableCell className="text-right">{entry.score}</TableCell>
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

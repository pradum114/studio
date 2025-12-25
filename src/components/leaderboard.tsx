'use client';

import { useCollection, useFirebase, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Skeleton } from './ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { cn } from '@/lib/utils';
import { ScrollArea } from './ui/scroll-area';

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
        );
    }, [firestore]);


    const { data: scores, isLoading } = useCollection<LeaderboardEntry>(leaderboardQuery);

    const getRankClass = (rank: number) => {
        switch (rank) {
            case 1:
                return 'bg-gradient-to-r from-yellow-800/40 via-yellow-600/20 to-yellow-800/40 border-yellow-500/80';
            case 2:
                return 'bg-gradient-to-r from-slate-600/40 via-slate-400/20 to-slate-600/40 border-slate-400/80';
            case 3:
                return 'bg-gradient-to-r from-orange-800/40 via-orange-600/20 to-orange-800/40 border-orange-600/80';
            default:
                return 'border-transparent';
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
        <Card className="w-full max-w-sm md:max-w-md mt-8 border-border/60 bg-card/80 backdrop-blur-sm">
            <CardHeader>
                <CardTitle>Leaderboard</CardTitle>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-72">
                    {isLoading && (
                        <div className="space-y-2 pr-4">
                            <Skeleton className="h-10 w-full bg-muted/50" />
                            <Skeleton className="h-10 w-full bg-muted/50" />
                            <Skeleton className="h-10 w-full bg-muted/50" />
                            <Skeleton className="h-10 w-full bg-muted/50" />
                            <Skeleton className="h-10 w-full bg-muted/50" />
                        </div>
                    )}
                    {!isLoading && scores && (
                        <Table>
                            <TableHeader>
                                <TableRow className="border-b-border/60">
                                    <TableHead className="w-[100px]">Rank</TableHead>
                                    <TableHead>Player</TableHead>
                                    <TableHead className="text-right">Score</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {scores.map((entry, index) => (
                                    <TableRow key={entry.id} className={cn(
                                        'transition-all duration-300 border-b',
                                        getRankClass(index + 1),
                                        index > 2 ? 'border-b-border/30 hover:bg-muted/30' : 'border-b-0'
                                        )}>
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
                </ScrollArea>
            </CardContent>
        </Card>
    );
}

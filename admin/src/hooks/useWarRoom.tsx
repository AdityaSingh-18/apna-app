import { useEffect, useState, useCallback } from 'react';
import { AlertTriangle, CircleAlert, Target, TrendingUp } from 'lucide-react';

import { useManageUserStore } from '@/store/useManageUserStore';
import { warRoomApi } from '@/api/warRoomApi';

import type { MajorIssue, KeyStrategy } from '@/types/warRoom';

const defaultWarRoomStats = [
    {
        title: 'Top Issue',
        value: '0%',
        subtext: 'Highest issue score',
        icon: AlertTriangle,
        textColor: 'text-red-500',
        borderColor: 'border-red-500',
    },
    {
        title: 'High Priority Issues',
        value: '0%',
        subtext: 'Marked high priority',
        icon: CircleAlert,
        textColor: 'text-purple-500',
        borderColor: 'border-purple-500',
    },
    {
        title: 'Strategies',
        value: '0',
        subtext: 'Active strategies',
        icon: Target,
        textColor: 'text-green-500',
        borderColor: 'border-green-500',
    },
    {
        title: 'Progress',
        value: '0%',
        subtext: 'Avg. strategy progress',
        icon: TrendingUp,
        textColor: 'text-amber-500',
        borderColor: 'border-amber-500',
    },
];

export const useWarRoom = () => {
    const userId = useManageUserStore(
        state => state.manageUser?.id
    );

    const [loading, setLoading] = useState(true);

    const [stats, setStats] = useState(defaultWarRoomStats);

    const [issues, setIssues] = useState<MajorIssue[]>([]);
    const [strategies, setStrategies] = useState<KeyStrategy[]>([]);

    const safe = async <T,>(
        promise: Promise<T>,
        fallback: T
    ): Promise<T> => {
        try {
            return await promise;
        } catch (error) {
            console.error(error);
            return fallback;
        }
    };

    const fetchWarRoom = useCallback(async () => {
        try {
            setLoading(true);

            const [
                warRoomStats,
                issuesRes,
                strategiesRes,
            ] = await Promise.all([
                safe(warRoomApi.getWarRoomStats(userId),
                    {
                        result: {
                            topIssue: 0,
                            highPriorityIssues: 0,
                            activeStrategies: 0,
                            avgStrategyProgress: 0,
                        },
                    }
                ),
                safe(warRoomApi.getIssues(userId), { result: [] }),
                safe(warRoomApi.getStrategies(userId), { result: [] }),
            ]);

            const {
                topIssue,
                highPriorityIssues,
                activeStrategies,
                avgStrategyProgress
            } = warRoomStats.result;

            setStats([
                {
                    title: 'Top Issue',
                    value: `${topIssue}%`,
                    subtext: 'Highest issue score',
                    icon: AlertTriangle,
                    textColor: 'text-red-500',
                    borderColor: 'border-red-500',
                },
                {
                    title: 'High Priority Issues',
                    value: String(highPriorityIssues),
                    subtext: 'Marked high priority',
                    icon: AlertTriangle,
                    textColor: 'text-purple-500',
                    borderColor: 'border-purple-500',
                },
                {
                    title: 'Strategies',
                    value: String(activeStrategies),
                    subtext: 'Active strategies',
                    icon: Target,
                    textColor: 'text-green-500',
                    borderColor: 'border-green-500',
                },
                {
                    title: 'Progress',
                    value: `${avgStrategyProgress}%`,
                    subtext: 'Avg. strategy progress',
                    icon: TrendingUp,
                    textColor: 'text-amber-500',
                    borderColor: 'border-amber-500',
                },
            ]);

            setIssues(issuesRes.result);
            setStrategies(strategiesRes.result);
        } catch (err) {
            console.error('WarRoom fetch error:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchWarRoom();
    }, [fetchWarRoom, userId]);


    const createIssue = async (payload: MajorIssue) => {
        await warRoomApi.createIssue(payload, userId);
        await fetchWarRoom();
    };

    const updateIssue = async (id: number, payload: MajorIssue) => {
        await warRoomApi.updateIssue(id, payload, userId);
        await fetchWarRoom();
    };

    const deleteIssue = async (id: number) => {
        await warRoomApi.deleteIssue(id, userId);
        await fetchWarRoom();
    };


    const createStrategy = async (payload: KeyStrategy) => {
        await warRoomApi.createStrategy(payload, userId);
        await fetchWarRoom();
    };

    const updateStrategy = async (id: number, payload: KeyStrategy) => {
        await warRoomApi.updateStrategy(id, payload, userId);
        await fetchWarRoom();
    };

    const deleteStrategy = async (id: number) => {
        await warRoomApi.deleteStrategy(id, userId);
        await fetchWarRoom();
    };

    return {
        loading,
        stats,

        issues,
        strategies,

        createIssue,
        updateIssue,
        deleteIssue,

        createStrategy,
        updateStrategy,
        deleteStrategy,
    };
};

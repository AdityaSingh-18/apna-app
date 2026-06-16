import { useEffect, useState, useCallback } from 'react';
import { AlertTriangle, CircleAlert, Target, TrendingUp } from 'lucide-react';

import { warRoomApi } from '@/api/warRoomApi';
import type { MajorIssue, KeyStrategy } from '@/types/warRoom';

export const useWarRoom = () => {
    const [loading, setLoading] = useState(true);

    const [kpis, setKpis] = useState([
        {
            title: 'Top Issue',
            value: '0%',
            subtext: 'Highest issue score',
            icon: AlertTriangle,
            textColor: 'text-red-600',
            borderColor: 'border-red-500',
        },
        {
            title: 'High Priority Issues',
            value: '0%',
            subtext: 'Marked high priority',
            icon: CircleAlert,
            textColor: 'text-purple-600',
            borderColor: 'border-purple-500',
        },
        {
            title: 'Strategies',
            value: '0',
            subtext: 'Active strategies',
            icon: Target,
            textColor: 'text-emerald-600',
            borderColor: 'border-emerald-500',
        },
        {
            title: 'Progress',
            value: '0%',
            subtext: 'Avg. strategy progress',
            icon: TrendingUp,
            textColor: 'text-amber-600',
            borderColor: 'border-amber-500',
        },
    ]);

    const [issues, setIssues] = useState<MajorIssue[]>([]);
    const [strategies, setStrategies] = useState<KeyStrategy[]>([]);

    const fetchWarRoom = useCallback(async () => {
        try {
            setLoading(true);

            const [
                topIssue,
                highPriorityIssues,
                activeStrategies,
                avgStrategyProgress,
                issuesRes,
                strategiesRes,
            ] = await Promise.all([
                warRoomApi.getTopIssue(),
                warRoomApi.getHighPriorityIssues(),
                warRoomApi.getActiveStrategy(),
                warRoomApi.getAvgProgress(),
                warRoomApi.getIssues(),
                warRoomApi.getStrategies(),
            ]);


            setKpis([
                {
                    title: 'Top Issue',
                    value: `${topIssue.result}%`,
                    subtext: 'Highest issue score',
                    icon: AlertTriangle,
                    textColor: 'text-red-600',
                    borderColor: 'border-red-500',
                },
                {
                    title: 'High Priority Issues',
                    value: String(highPriorityIssues.result),
                    subtext: 'Marked high priority',
                    icon: AlertTriangle,
                    textColor: 'text-purple-600',
                    borderColor: 'border-purple-500',
                },
                {
                    title: 'Strategies',
                    value: String(activeStrategies.result),
                    subtext: 'Active strategies',
                    icon: Target,
                    textColor: 'text-emerald-600',
                    borderColor: 'border-emerald-500',
                },
                {
                    title: 'Progress',
                    value: `${avgStrategyProgress.result}%`,
                    subtext: 'Avg. strategy progress',
                    icon: TrendingUp,
                    textColor: 'text-amber-600',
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
    }, [fetchWarRoom]);


    const createIssue = async (payload: MajorIssue) => {
        await warRoomApi.createIssue(payload);
        await fetchWarRoom();
    };

    const updateIssue = async (id: number, payload: MajorIssue) => {
        await warRoomApi.updateIssue(id, payload);
        await fetchWarRoom();
    };

    const deleteIssue = async (id: number) => {
        await warRoomApi.deleteIssue(id);
        await fetchWarRoom();
    };


    const createStrategy = async (payload: KeyStrategy) => {
        await warRoomApi.createStrategy(payload);
        await fetchWarRoom();
    };

    const updateStrategy = async (id: number, payload: KeyStrategy) => {
        await warRoomApi.updateStrategy(id, payload);
        await fetchWarRoom();
    };

    const deleteStrategy = async (id: number) => {
        await warRoomApi.deleteStrategy(id);
        await fetchWarRoom();
    };

    return {
        loading,
        kpis,

        issues,
        strategies,

        createIssue,
        updateIssue,
        deleteIssue,

        createStrategy,
        updateStrategy,
        deleteStrategy,

        refetch: fetchWarRoom,
    };
};

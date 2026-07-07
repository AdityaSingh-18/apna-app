import { useEffect, useState } from 'react';

import {
    AlertTriangle,
    Target,
    TrendingUp,
    UsersRound,
    Vote,
} from 'lucide-react';

import { dashboardApi } from '@/api/dashboardApi';
import { useManageUserStore } from '@/store/useManageUserStore';

import type { MetricItem, SentimentTopicItem } from '@/types/dashboard';
import type { ChartData } from '@/types';

const defaultDashboardStats = [
    {
        title: 'Total Voters',
        value: '0',
        subtext: 'Voters database records',
        icon: UsersRound,
        textColor: 'text-indigo-500',
        borderColor: 'border-indigo-500',
    },
    {
        title: 'Total Booths',
        value: '0',
        subtext: 'Booths under tracking',
        icon: Vote,
        textColor: 'text-green-500',
        borderColor: 'border-green-500',
    },
    {
        title: 'Critical Booths',
        value: '0',
        subtext: 'Status marked critical',
        icon: AlertTriangle,
        textColor: 'text-red-500',
        borderColor: 'border-red-500',
    },
    {
        title: 'Public Mood',
        value: '0%',
        subtext: 'Overall sentiment score',
        icon: TrendingUp,
        textColor: 'text-amber-500',
        borderColor: 'border-amber-500',
    },
];

export const useDashboard = () => {
    const userId = useManageUserStore(
        state => state.manageUser?.id
    );

    const [loading, setLoading] = useState(true);

    const [stats, setStats] = useState(defaultDashboardStats);

    const [votersCategoryData, setVotersCategoryData] = useState<ChartData[]>([]);
    const [turnoutByRegionData, setTurnoutByRegionData] = useState<ChartData[]>([]);

    const [issues, setIssues] = useState<MetricItem[]>([]);
    const [strategies, setStrategies] = useState<MetricItem[]>([]);

    const [criticalBoothsData, setCriticalBoothsData] = useState([]);
    const [boothStatusData, setBoothStatusData] = useState<ChartData[]>([]);
    const [boothPerformanceData, setBoothPerformanceData] = useState<ChartData[]>([]);

    const [sentimentData, setSentimentData] = useState<ChartData[]>([]);

    const [trendingTopicsData, setTrendingTopicsData] = useState<SentimentTopicItem[]>([]);

    const safe = async <T,>(promise: Promise<T>, fallback: T): Promise<T> => {
        try {
            return await promise;
        }
        catch (error) {
            console.error(error);
            return fallback;
        }
    };

    const fetchDashboard = async () => {
        try {
            const [
                statsRes,

                categories,
                turnout,

                issuesData,
                strategiesData,

                boothStatus,
                boothPerformance,
                criticalBoothsData,

                sentiment,
                trending,
            ] = await Promise.all([
                safe(
                    dashboardApi.getDashboardStats(userId), {
                        result: {
                            totalVoters: 0,
                            totalBooths: 0,
                            criticalBooths: 0,
                            publicMood: 0,
                        },
                    }
                ),

                safe(dashboardApi.getVotersCategoryData(userId), []),
                safe(dashboardApi.getTurnoutByRegionData(userId), []),

                safe(dashboardApi.getTopIssues(userId), []),
                safe(dashboardApi.getTopStrategies(userId), []),

                safe(dashboardApi.getBoothStatusData(userId), []),
                safe(dashboardApi.getBoothPerformanceData(userId), []),
                safe(dashboardApi.getCriticalBoothsData(userId), { 
                    result: [] 
                }),

                safe(
                    dashboardApi.getSentimentBreakdown(userId), {
                        positive: 0,
                        neutral: 0,
                        negative: 0,
                    }
                ),

                safe(dashboardApi.getTrendingTopics(userId), []),
            ]);

            const {
                totalVoters,
                totalBooths,
                criticalBooths,
                publicMood
            } = statsRes.result;

            setStats([
                {
                    title: 'Total Voters',
                    value: String(totalVoters),
                    subtext: 'Voters database records',
                    icon: UsersRound,
                    textColor: 'text-indigo-600',
                    borderColor: 'border-indigo-600',
                },
                {
                    title: 'Total Booths',
                    value: String(totalBooths),
                    subtext: 'Booths under tracking',
                    icon: Vote,
                    textColor: 'text-green-500',
                    borderColor: 'border-green-500',
                },
                {
                    title: 'Critical Booths',
                    value: String(criticalBooths),
                    subtext: 'Status marked critical',
                    icon: AlertTriangle,
                    textColor: 'text-red-500',
                    borderColor: 'border-red-500',
                },
                {
                    title: 'Public Mood',
                    value: `${publicMood}%`,
                    subtext: 'Overall sentiment score',
                    icon: TrendingUp,
                    textColor: 'text-amber-500',
                    borderColor: 'border-amber-500',
                },
            ]);

            setVotersCategoryData(
                categories.map((item: any) => ({
                    ...item,
                    color: '',
                    bgColor:
                        item.label === 'GEN'
                            ? 'bg-blue-600'
                            : item.label === 'OBC'
                              ? 'bg-green-600'
                              : item.label === 'SC'
                                ? 'bg-amber-500'
                                : 'bg-red-600',
                    hoverColor:
                        item.label === 'GEN'
                            ? 'hover:bg-blue-700'
                            : item.label === 'OBC'
                              ? 'hover:bg-green-700'
                              : item.label === 'SC'
                                ? 'hover:bg-amber-600'
                                : 'hover:bg-red-700',
                }))
            );

            setTurnoutByRegionData(
                turnout.map((item: ChartData) => ({
                    ...item,

                    color:
                        item.label === 'North'
                            ? '#22C55E'
                            : item.label === 'Central'
                            ? '#2563EB'
                            : '#F59E0B',

                    bgColor:
                        item.label === 'North'
                            ? 'bg-green-500'
                            : item.label === 'Central'
                            ? 'bg-blue-500'
                            : 'bg-amber-500',

                    hoverColor:
                        item.label === 'North'
                            ? 'hover:bg-green-600'
                            : item.label === 'Central'
                            ? 'hover:bg-blue-600'
                            : 'hover:bg-amber-600',
                }))
            );

            setIssues(
                issuesData.map((item: any) => ({
                    title: item.title,
                    value: item.percentage,
                    icon: AlertTriangle,
                    textColor: 'text-red-600',
                    bgColor: 'bg-red-500',
                }))
            );

            setStrategies(
                strategiesData.map((item: any) => ({
                    title: item.title,
                    value: item.progress,
                    icon: Target,
                    textColor: 'text-green-600',
                    bgColor: 'bg-green-500',
                }))
            );

            setBoothStatusData(
                boothStatus.result.map((item: ChartData) => ({
                    ...item,

                    color: '',

                    bgColor:
                        item.label === 'Active'
                            ? 'bg-green-500'
                            : item.label === 'Critical'
                            ? 'bg-red-500'
                            : item.label === 'Watch'
                            ? 'bg-amber-500'
                            : 'bg-slate-400',

                    hoverColor:
                        item.label === 'Active'
                            ? 'hover:bg-green-600'
                            : item.label === 'Critical'
                            ? 'hover:bg-red-600'
                            : item.label === 'Watch'
                            ? 'hover:bg-amber-600'
                            : 'hover:bg-slate-500',
                }))
            );

            setBoothPerformanceData(
                boothPerformance.result.map((item: ChartData) => ({
                    ...item,

                    color:
                        item.label === 'Strong'
                            ? '#22C55E'
                            : item.label === 'Moderate'
                            ? '#2563EB'
                            : item.label === 'Weak'
                            ? '#EF4444'
                            : '#94A3B8',

                    bgColor:
                        item.label === 'Strong'
                            ? 'bg-green-500'
                            : item.label === 'Moderate'
                            ? 'bg-blue-600'
                            : item.label === 'Weak'
                            ? 'bg-red-500'
                            : 'bg-slate-400',

                    hoverColor:
                        item.label === 'Strong'
                            ? 'hover:bg-green-600'
                            : item.label === 'Moderate'
                            ? 'hover:bg-blue-700'
                            : item.label === 'Weak'
                            ? 'hover:bg-red-600'
                            : 'hover:bg-slate-500',
                }))
            );
            
            setCriticalBoothsData(
                criticalBoothsData.result.map(
                    (item: any) => ({
                        ...item,
                        bgColor:
                            item.label === 'Active'
                                ? 'bg-green-500'
                                : item.label === 'Critical'
                                ? 'bg-red-500'
                                : item.label === 'Watch'
                                ? 'bg-amber-500'
                                : 'bg-slate-400',

                        hoverColor:
                            item.label === 'Active'
                                ? 'hover:bg-green-600'
                                : item.label === 'Critical'
                                ? 'hover:bg-red-600'
                                : item.label === 'Watch'
                                ? 'hover:bg-amber-600'
                                : 'hover:bg-slate-500',
                    })
                )
            );

            setSentimentData([
                {
                    label: 'Positive',
                    value: sentiment.positive ?? 0,
                    color: '',
                    bgColor: 'bg-green-500',
                    hoverColor: 'hover:bg-green-600',
                },
                {
                    label: 'Neutral',
                    value: sentiment.neutral ?? 0,
                    color: '',
                    bgColor: 'bg-amber-500',
                    hoverColor: 'hover:bg-amber-600',
                },
                {
                    label: 'Negative',
                    value: sentiment.negative ?? 0,
                    color: '',
                    bgColor: 'bg-red-500',
                    hoverColor: 'hover:bg-red-600',
                },
            ]);

            setTrendingTopicsData(
                trending.map((item: SentimentTopicItem) => ({
                    title: item.title,
                    type: item.type,
                    value: item.percentage,
                }))
            );
        }
        catch (error) {
            console.error(error);
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard();
    }, [userId]);

    return {
        loading,
        stats,

        votersCategoryData,
        turnoutByRegionData,

        issues,
        strategies,

        boothStatusData,
        boothPerformanceData,
        criticalBoothsData,

        sentimentData,
        trendingTopicsData,
    };
};

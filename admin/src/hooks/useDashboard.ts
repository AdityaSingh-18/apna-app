import { useEffect, useState } from 'react';

import {
    AlertTriangle,
    Target,
    TrendingUp,
    UsersRound,
    Vote,
} from 'lucide-react';

import type { MetricItem, SentimentTopicItem } from '@/types/dashboard';

import { dashboardApi } from '@/api/dashboardApi';
import type { ChartData } from '@/types';

const defaultDashboardStats = [
    {
        title: 'Total Voters',
        value: '0',
        subtext: 'Voters database records',
        icon: UsersRound,
        textColor: 'text-indigo-600',
        borderColor: 'border-indigo-600',
    },
    {
        title: 'Total Booths',
        value: '0',
        subtext: 'Booths under tracking',
        icon: Vote,
        textColor: 'text-emerald-600',
        borderColor: 'border-emerald-600',
    },
    {
        title: 'Critical Booths',
        value: '0',
        subtext: 'Status marked critical',
        icon: AlertTriangle,
        textColor: 'text-red-600',
        borderColor: 'border-red-600',
    },
    {
        title: 'Public Mood',
        value: '0%',
        subtext: 'Overall sentiment score',
        icon: TrendingUp,
        textColor: 'text-amber-600',
        borderColor: 'border-amber-600',
    },
];

export const useDashboard = () => {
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

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            const [
                dashboardStats,
                
                categories,
                turnout,
                
                issuesData,
                strategiesData,
                
                criticalBoothsData,
                boothStatus,
                boothPerformance,

                sentiment,
                trending,
            ] = await Promise.all([
                dashboardApi.getDashboardStats(),
                
                dashboardApi.getVotersCategoryData(),
                dashboardApi.getTurnoutByRegionData(),
                
                dashboardApi.getTopIssues(),
                dashboardApi.getTopStrategies(),

                dashboardApi.getBoothStatusData(),
                dashboardApi.getBoothPerformanceData(),
                dashboardApi.getCriticalBoothsData(),

                dashboardApi.getSentimentBreakdown(),
                dashboardApi.getTrendingTopics(),
            ]);

            const {
                totalVoters,
                totalBooths,
                criticalBooths,
                publicMood,
            } = dashboardStats.result;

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
                    textColor: 'text-emerald-600',
                    borderColor: 'border-emerald-600',
                },
                {
                    title: 'Critical Booths',
                    value: String(criticalBooths),
                    subtext: 'Status marked critical',
                    icon: AlertTriangle,
                    textColor: 'text-red-600',
                    borderColor: 'border-red-600',
                },
                {
                    title: 'Public Mood',
                    value: `${publicMood}%`,
                    subtext: 'Overall sentiment score',
                    icon: TrendingUp,
                    textColor: 'text-amber-600',
                    borderColor: 'border-amber-600',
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
                turnout.map((item: any) => ({
                    ...item,
                    color: '',
                    bgColor: 'bg-blue-600',
                    hoverColor: 'hover:bg-blue-700',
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
                    textColor: 'text-emerald-600',
                    bgColor: 'bg-emerald-500',
                }))
            );

            setCriticalBoothsData(criticalBoothsData.result);
            setBoothStatusData(boothStatus.result);
            setBoothPerformanceData(boothPerformance.result);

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

    return {
        loading,
        stats,

        votersCategoryData,
        turnoutByRegionData,

        issues,
        strategies,

        criticalBoothsData,
        boothStatusData,
        boothPerformanceData,

        sentimentData,
        trendingTopicsData,
    };
};

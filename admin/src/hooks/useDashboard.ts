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

export const useDashboard = () => {
    const [loading, setLoading] = useState(true);

    const [kpis, setKpis] = useState([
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
    ]);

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
                votersCount,
                boothsCount,
                criticalBoothsCount,
                publicMoodPercentage,
                
                categories,
                turnout,
                
                issuesData,
                strategiesData,
                
                criticalBooths,
                boothStatus,
                boothPerformance,

                sentiment,
                trending,
            ] = await Promise.all([
                dashboardApi.getTotalVotersCount(),
                dashboardApi.getTotalBoothsCount(),
                dashboardApi.getCriticalBoothsCount(),
                dashboardApi.getPublicMoodPercentage(),
                
                dashboardApi.getVotersCategoryData(),
                dashboardApi.getTurnoutByRegionData(),
                
                dashboardApi.getTopIssues(),
                dashboardApi.getTopStrategies(),

                dashboardApi.getCriticalBooths(),
                dashboardApi.getBoothStatusData(),
                dashboardApi.getBoothPerformanceData(),

                dashboardApi.getSentimentBreakdown(),
                dashboardApi.getTrendingTopics(),
            ]);

            setKpis([
                {
                    title: 'Total Voters',
                    value: String(votersCount.result),
                    subtext: 'Voters database records',
                    icon: UsersRound,
                    textColor: 'text-indigo-600',
                    borderColor: 'border-indigo-600',
                },
                {
                    title: 'Total Booths',
                    value: String(boothsCount.result),
                    subtext: 'Booths under tracking',
                    icon: Vote,
                    textColor: 'text-emerald-600',
                    borderColor: 'border-emerald-600',
                },
                {
                    title: 'Critical Booths',
                    value: String(criticalBoothsCount.result),
                    subtext: 'Status marked critical',
                    icon: AlertTriangle,
                    textColor: 'text-red-600',
                    borderColor: 'border-red-600',
                },
                {
                    title: 'Public Mood',
                    value: `${publicMoodPercentage.result}%`,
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

            setCriticalBoothsData(criticalBooths.result);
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
        kpis,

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

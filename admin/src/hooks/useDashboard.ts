import { useEffect, useState } from 'react';

import {
    AlertTriangle,
    Target,
    TrendingUp,
    UsersRound,
    Vote,
} from 'lucide-react';

import type { MetricItem } from '@/types/dashboard';

import { dashboardApi } from '@/api/dashboardApi';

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

    const [voterCategoryData, setVoterCategoryData] = useState([]);
    const [turnoutByRegionData, setTurnoutByRegionData] = useState([]);

    const [issues, setIssues] = useState<MetricItem[]>([]);
    const [strategies, setStrategies] = useState<MetricItem[]>([]);

    const [criticalBoothsData, setCriticalBoothsData] = useState([]);
    const [boothStatusData, setBoothStatusData] = useState([]);
    const [boothPerformanceData, setBoothPerformanceData] = useState([]);

    const [sentimentData, setSentimentData] = useState([]);
    const [trendingTopicsData, setTrendingTopicsData] = useState([]);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            const [
                voters,
                booths,
                criticalBooths,
                publicMood,
                
                categories,
                turnout,
                
                issuesData,
                strategiesData,
                
                criticalBoothList,
                boothStatus,
                boothPerformance,

                sentiment,
                trending,
            ] = await Promise.all([
                dashboardApi.getTotalVoters(),
                dashboardApi.getTotalBooths(),
                dashboardApi.getCriticalBooths(),
                dashboardApi.getPublicMood(),
                
                dashboardApi.getVoterCategoryData(),
                dashboardApi.getTurnoutByRegionData(),
                
                dashboardApi.getTopIssues(),
                dashboardApi.getTopStrategies(),

                dashboardApi.getCriticalBoothList(),
                dashboardApi.getBoothStatusData(),
                dashboardApi.getBoothPerformanceData(),

                dashboardApi.getSentimentBreakdown(),
                dashboardApi.getTrendingTopics(),
            ]);

            setKpis([
                {
                    title: 'Total Voters',
                    value: String(voters.result),
                    subtext: 'Voters database records',
                    icon: UsersRound,
                    textColor: 'text-indigo-600',
                    borderColor: 'border-indigo-600',
                },
                {
                    title: 'Total Booths',
                    value: String(booths.result),
                    subtext: 'Booths under tracking',
                    icon: Vote,
                    textColor: 'text-emerald-600',
                    borderColor: 'border-emerald-600',
                },
                {
                    title: 'Critical Booths',
                    value: String(criticalBooths.result),
                    subtext: 'Status marked critical',
                    icon: AlertTriangle,
                    textColor: 'text-red-600',
                    borderColor: 'border-red-600',
                },
                {
                    title: 'Public Mood',
                    value: `${publicMood.result}%`,
                    subtext: 'Overall sentiment score',
                    icon: TrendingUp,
                    textColor: 'text-amber-600',
                    borderColor: 'border-amber-600',
                },
            ]);

            setVoterCategoryData(
                categories.map(item => ({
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
                turnout.map(item => ({
                    ...item,
                    color: '',
                    bgColor: 'bg-blue-600',
                    hoverColor: 'hover:bg-blue-700',
                }))
            );

            setIssues(
                issuesData.map((item: any) => ({
                    title: item.title,
                    value: item.severity,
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

            setCriticalBoothsData(criticalBoothList.result);
            setBoothStatusData(boothStatus.result);
            setBoothPerformanceData(boothPerformance.result);

            setSentimentData(sentiment);
            setTrendingTopicsData(trending);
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

        voterCategoryData,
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

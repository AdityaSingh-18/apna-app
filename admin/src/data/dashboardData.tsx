import {
    AlertTriangle,
    Droplets,
    ShieldCheck,
    Target,
    TrendingUp,
    UsersRound,
    Vote,
} from 'lucide-react';

import type {
    CriticalBoothItem,
    MetricItem,
    SentimentTopicItem,
} from '@/types/dashboard';

import type { ChartData } from "@/types/index";

export const dashboardKpiData = [
    {
        title: 'Total Voters',
        value: '25',
        subtext: 'Voters database records',
        icon: UsersRound,
        textColor: 'text-indigo-600',
        borderColor: 'border-indigo-600',
    },
    {
        title: 'Total Booths',
        value: '315',
        subtext: 'Booths under tracking',
        icon: Vote,
        textColor: 'text-emerald-600',
        borderColor: 'border-emerald-600',
    },
    {
        title: 'Critical Booths',
        value: '18',
        subtext: 'Status marked critical',
        icon: AlertTriangle,
        textColor: 'text-red-600',
        borderColor: 'border-red-600',
    },
    {
        title: 'Public Mood',
        value: '75%',
        subtext: 'Overall sentiment score',
        icon: TrendingUp,
        textColor: 'text-amber-600',
        borderColor: 'border-amber-600',
    },
];

export const voterCategoryData: ChartData[] = [
    {
        label: 'Gen',
        value: 8,
        color: '#2563eb',
        bgColor: 'bg-blue-600',
        hoverColor: 'hover:bg-blue-700',
    },
    {
        label: 'OBC',
        value: 7,
        color: '#059669',
        bgColor: 'bg-green-600',
        hoverColor: 'hover:bg-green-700',
    },
    {
        label: 'SC',
        value: 6,
        color: '#f59e0b',
        bgColor: 'bg-amber-500',
        hoverColor: 'hover:bg-amber-600',
    },
    {
        label: 'ST',
        value: 3,
        color: '#ef4444',
        bgColor: 'bg-red-600',
        hoverColor: 'hover:bg-red-700',
    },
];

export const turnoutByRegionData: ChartData[] = [
    {
        label: 'North',
        value: 68,
        color: '#2563eb',
        bgColor: 'bg-blue-600',
        hoverColor: 'hover:bg-blue-700',
    },
    {
        label: 'Central',
        value: 74,
        color: '#10b981',
        bgColor: 'bg-green-500',
        hoverColor: 'hover:bg-green-600',
    },
    {
        label: 'South',
        value: 61,
        color: '#f59e0b',
        bgColor: 'bg-amber-500',
        hoverColor: 'hover:bg-amber-600',
    },
];

export const boothStatusData: ChartData[] = [
    {
        label: 'Active',
        value: 72,
        color: '#10b981',
        bgColor: 'bg-green-500',
        hoverColor: 'hover:bg-green-600',
    },
    {
        label: 'Watch',
        value: 19,
        color: '#f59e0b',
        bgColor: 'bg-amber-500',
        hoverColor: 'hover:bg-amber-600',
    },
    {
        label: 'Critical',
        value: 9,
        color: '#ef4444',
        bgColor: 'bg-red-500',
        hoverColor: 'hover:bg-red-600',
    },
];

export const boothPerformanceData: ChartData[] = [
    {
        label: 'Strong',
        value: 45,
        color: '#10b981',
        bgColor: 'bg-green-500',
        hoverColor: 'hover:bg-green-600',
    },
    {
        label: 'Moderate',
        value: 35,
        color: '#3b82f6',
        bgColor: 'bg-blue-500',
        hoverColor: 'hover:bg-blue-600',
    },
    {
        label: 'Weak',
        value: 15,
        color: '#ef4444',
        bgColor: 'bg-red-500',
        hoverColor: 'hover:bg-red-600',
    },
    {
        label: 'Unknown',
        value: 5,
        color: '#94a3b8',
        bgColor: 'bg-slate-400',
        hoverColor: 'hover:bg-slate-500',
    },
];

export const sentimentData: ChartData[] = [
    {
        label: 'Positive',
        value: 62,
        color: '#22C55E',
        bgColor: 'bg-green-500',
        hoverColor: 'hover:bg-green-600',
    },
    {
        label: 'Neutral',
        value: 25,
        color: '#f59e0b',
        bgColor: 'bg-amber-500',
        hoverColor: 'hover:bg-amber-600',
    },
    {
        label: 'Negative',
        value: 13,
        color: '#ef4444',
        bgColor: 'bg-red-500',
        hoverColor: 'hover:bg-red-600',
    },
];

export const issueSeverityData: MetricItem[] = [
    {
        title: 'Water Scarcity',
        value: 95,
        icon: Droplets,
        textColor: 'text-red-600',
        bgColor: 'bg-red-500',
    },
    {
        title: 'Youth Unemployment',
        value: 82,
        icon: UsersRound,
        textColor: 'text-amber-600',
        bgColor: 'bg-amber-500',
    },
    {
        title: 'Healthcare Infrastructure',
        value: 78,
        icon: ShieldCheck,
        textColor: 'text-blue-600',
        bgColor: 'bg-blue-600',
    },
];

export const strategyProgressData: MetricItem[] = [
    {
        title: 'Youth Outreach',
        value: 85,
        icon: Target,
        textColor: 'text-emerald-600',
        bgColor: 'bg-emerald-500',
    },
    {
        title: 'Booth Strengthening',
        value: 78,
        icon: Vote,
        textColor: 'text-blue-600',
        bgColor: 'bg-blue-600',
    },
    {
        title: 'Issue Response',
        value: 72,
        icon: AlertTriangle,
        textColor: 'text-amber-600',
        bgColor: 'bg-amber-500',
    },
];

export const criticalBoothsData: CriticalBoothItem[] = [
    {
        booth: '#103',
        location: 'Gram Panchayat Bhawan, Fatehgarh',
        turnout: 73,
        change: -6,
        status: 'Critical',
    },
    {
        booth: '#107',
        location: 'Anganwadi Center, Khara',
        turnout: 48,
        change: -12,
        status: 'Critical',
    },
    {
        booth: '#110',
        location: 'Govt. School, Ramsar',
        turnout: 35,
        change: 0,
        status: 'Pending',
    },
];

export const trendingTopicsData: SentimentTopicItem[] = [
    {
        title: 'Youth Employment Promises',
        type: 'Positive',
        value: '85%',
    },
    {
        title: 'Water Crisis Solutions',
        type: 'Neutral',
        value: '58%',
    },
    {
        title: 'Opposition Allegations',
        type: 'Negative',
        value: '65%',
    },
];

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
    ChartDatum,
    CriticalBoothItem,
    DashboardKpi,
    RankedDashboardItem,
    SentimentTopicItem,
} from '../types/dashboard';

export const dashboardKpis: DashboardKpi[] = [
    {
        title: 'Total Voters',
        value: '25',
        subtext: 'Voters database records',
        icon: UsersRound,
        textColor: 'text-indigo-600',
    },
    {
        title: 'Total Booths',
        value: '315',
        subtext: 'Booths under tracking',
        icon: Vote,
        textColor: 'text-emerald-600',
    },
    {
        title: 'Critical Booths',
        value: '18',
        subtext: 'Status marked critical',
        icon: AlertTriangle,
        textColor: 'text-red-600',
    },
    {
        title: 'Public Mood',
        value: '75%',
        subtext: 'Overall sentiment score',
        icon: TrendingUp,
        textColor: 'text-amber-600',
    },
];

export const voterCategoryData: ChartDatum[] = [
    {
        label: 'Gen',
        value: 8,
        color: '#2563eb',
        bgColor: 'bg-blue-600',
    },
    {
        label: 'OBC',
        value: 7,
        color: '#059669',
        bgColor: 'bg-emerald-600',
    },
    {
        label: 'SC',
        value: 6,
        color: '#f59e0b',
        bgColor: 'bg-amber-500',
    },
    {
        label: 'ST',
        value: 3,
        color: '#ef4444',
        bgColor: 'bg-red-500',
    },
];

export const turnoutByRegionData: ChartDatum[] = [
    {
        label: 'North',
        value: 68,
        color: '#2563eb',
        bgColor: 'bg-blue-600',
    },
    {
        label: 'Central',
        value: 74,
        color: '#10b981',
        bgColor: 'bg-emerald-500',
    },
    {
        label: 'South',
        value: 61,
        color: '#f59e0b',
        bgColor: 'bg-amber-500',
    },
];

export const boothStatusData: ChartDatum[] = [
    {
        label: 'Active',
        value: 72,
        color: '#10b981',
        bgColor: 'bg-emerald-500',
    },
    {
        label: 'Watch',
        value: 19,
        color: '#f59e0b',
        bgColor: 'bg-amber-500',
    },
    {
        label: 'Critical',
        value: 9,
        color: '#ef4444',
        bgColor: 'bg-red-500',
    },
];

export const boothPerformanceData: ChartDatum[] = [
    {
        label: 'Strong',
        value: 45,
        color: '#10b981',
        bgColor: 'bg-emerald-500',
    },
    {
        label: 'Moderate',
        value: 35,
        color: '#3b82f6',
        bgColor: 'bg-blue-500',
    },
    {
        label: 'Weak',
        value: 15,
        color: '#ef4444',
        bgColor: 'bg-red-500',
    },
    {
        label: 'Unknown',
        value: 5,
        color: '#94a3b8',
        bgColor: 'bg-slate-400',
    },
];

export const sentimentBreakdownData: ChartDatum[] = [
    {
        label: 'Positive',
        value: 62,
        color: '#10b981',
        bgColor: 'bg-emerald-500',
    },
    {
        label: 'Neutral',
        value: 25,
        color: '#94a3b8',
        bgColor: 'bg-slate-400',
    },
    {
        label: 'Negative',
        value: 13,
        color: '#ef4444',
        bgColor: 'bg-red-500',
    },
];

export const issueSeverityData: RankedDashboardItem[] = [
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

export const strategyProgressData: RankedDashboardItem[] = [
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
        turnout: '73%',
        status: 'Critical',
    },
    {
        booth: '#107',
        location: 'Anganwadi Center, Khara',
        turnout: '48%',
        status: 'Critical',
    },
    {
        booth: '#110',
        location: 'Govt. School, Ramsar',
        turnout: '35%',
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

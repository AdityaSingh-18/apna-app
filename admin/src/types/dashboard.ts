import type { ComponentType } from 'react';

export type DashboardIcon = ComponentType<{
    size?: number;
    strokeWidth?: number;
    className?: string;
}>;

export type DashboardKpi = {
    title: string;
    value: string;
    subtext: string;
    icon: DashboardIcon;
    textColor: string;
};

export type ChartDatum = {
    label: string;
    value: number;
    color: string;
    bgColor: string;
};

export type RankedDashboardItem = {
    title: string;
    value: number;
    icon: DashboardIcon;
    textColor: string;
    bgColor: string;
};

export type CriticalBoothItem = {
    booth: string;
    location: string;
    turnout: string;
    status: 'Critical' | 'Pending';
};

export type SentimentTopicItem = {
    title: string;
    type: 'Positive' | 'Neutral' | 'Negative';
    value: string;
};

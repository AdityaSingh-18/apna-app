import type { Icon } from "./index";

export type MetricItem = {
    title: string;
    value: number;
    icon: Icon;
    textColor: string;
    bgColor: string;
};

export type CriticalBoothItem = {
    booth: string;
    location: string;
    turnout: number;
    change: number;
    status: 'Critical' | 'Pending';
};

export type SentimentTopicItem = {
    title: string;
    type: 'Positive' | 'Neutral' | 'Negative';
    percentage: string;
};

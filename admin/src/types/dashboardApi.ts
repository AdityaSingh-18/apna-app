import type {
    MetricItem,
    SentimentTopicItem,
} from '@/types/dashboard';

import type {
    ChartData,
    Kpi,
} from '@/types';

export type DashboardResponse = {
    kpis: Kpi[];

    voterCategoryData: ChartData[];
    turnoutByRegionData: ChartData[];

    issueSeverityData: MetricItem[];
    strategyProgressData: MetricItem[];

    sentimentData: ChartData[];
    trendingTopicsData: SentimentTopicItem[];
};

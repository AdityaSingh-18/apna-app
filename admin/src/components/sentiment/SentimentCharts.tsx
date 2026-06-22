import { motion } from 'framer-motion';

import {
    ChartPie,
    ListChecks,
} from 'lucide-react';

import { ChartPanel } from '../ui/ChartPanel';
import { SectionHeader } from '../ui/SectionHeader';
import { EmptyChart } from '../ui/EmptyChart';
import { PieChart } from '../charts/PieChart';
import { LegendRow } from '../charts/LegendRow';

import type { SentimentTopic } from '@/types/sentiment';
import { Panel } from '../ui/Panel';

type SentimentChartsProps = {
    topics: SentimentTopic[];
};

export const SentimentCharts = ({
    topics,
}: SentimentChartsProps) => {
    const typeData = getTypeData(topics);
    const topTopics = [...topics]
        .sort((a, b) => b.percentage - a.percentage)
        .slice(0, 5);

    const hasTopicData = topics.length > 0;

    return (
        <section className="space-y-6">
            <SectionHeader
                title="Topic Score Analysis"
                description="Compare top topic scores and sentiment type distribution."
                border="border-amber-500"
            />

            <div className="grid gap-6 xl:grid-cols-2">
                <Panel title="Top Topic Scores">
                    {hasTopicData ? (
                        <div className="space-y-6">
                            {topTopics.map(topic => (
                                <ScoreRow
                                    key={topic.id}
                                    label={topic.title}
                                    value={topic.percentage}
                                    className={getSentimentBarColor(
                                        topic.sentimentType
                                    )}
                                />
                            ))}
                        </div>
                    ) : (
                        <EmptyChart
                            text="No Topic Scores Available"
                            subtext="Add sentiment topics or update filters to generate topic score analysis"
                            icon={ListChecks}
                        />
                    )}
                </Panel>

                <ChartPanel title="Sentiment Type Distribution">
                    {hasTopicData ? (
                        <>
                            <div className="h-60">
                                <PieChart data={typeData} />
                            </div>

                            <LegendRow data={typeData} />
                        </>
                    ) : (
                        <EmptyChart
                            text="No Sentiment Data Available"
                            subtext="Add sentiment topics or update filters to generate sentiment distribution charts"
                            icon={ChartPie}
                        />
                    )}
                </ChartPanel>
            </div>
        </section>
    );
};

function ScoreRow({
    label,
    value,
    className,
}: {
    label: string;
    value: number;
    className: string;
}) {
    return (
        <div>
            <div className="mb-1 flex items-center justify-between gap-4">
                <span className="truncate text-sm font-semibold text-slate-700">
                    {label}
                </span>

                <span className="text-sm font-bold text-slate-900">
                    {value}%
                </span>
            </div>

            <div className="h-2 rounded-full bg-slate-100">
                <motion.div
                    initial={{
                        width: 0,
                    }}
                    animate={{
                        width: `${value}%`,
                    }}
                    transition={{
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`h-2 rounded-full ${className}`}
                />
            </div>
        </div>
    );
}

function getTypeData(topics: SentimentTopic[]) {
    return [
        {
            label: 'Positive',
            value: topics.filter(topic => topic.sentimentType === 'Positive')
                .length,
            color: '#22C55E',
            bgColor: 'bg-emerald-500',
            hoverColor: 'hover:bg-emerald-600',
        },
        {
            label: 'Neutral',
            value: topics.filter(topic => topic.sentimentType === 'Neutral')
                .length,
            color: '#94A3B8',
            bgColor: 'bg-slate-400',
            hoverColor: 'hover:bg-slate-500',
        },
        {
            label: 'Negative',
            value: topics.filter(topic => topic.sentimentType === 'Negative')
                .length,
            color: '#EF4444',
            bgColor: 'bg-red-500',
            hoverColor: 'hover:bg-red-600',
        },
    ];
}

function getSentimentBarColor(type: SentimentTopic['sentimentType']) {
    if (type === 'Positive') {
        return 'bg-emerald-500';
    }

    if (type === 'Negative') {
        return 'bg-red-500';
    }

    return 'bg-slate-400';
}

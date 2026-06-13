import { 
    Edit, 
    TrendingDown, 
    TrendingUp 
} from 'lucide-react';

import { motion } from 'framer-motion';

import { SectionHeader } from '../ui/SectionHeader';
import { Panel } from '../ui/Panel';

import type { SentimentOverview } from '@/types/sentiment';

type SentimentOverviewPanelProps = {
    overview: SentimentOverview;
    onEdit: () => void;
};

export const SentimentOverviewPanel = ({
    overview,
    onEdit,
}: SentimentOverviewPanelProps) => {
    const weeklyIsPositive = overview.weeklyChange >= 0;

    return (
        <section className="space-y-6">
            <SectionHeader
                title="Mood Overview"
                description="Track overall public mood and sentiment percentage breakdown."
                border="border-emerald-500"
            />

            <Panel>
                <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-col items-center justify-center text-center lg:w-[38%]">
                        <DonutChart overview={overview} />

                        <span
                            className={`mt-5 inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-bold uppercase tracking-wider',
                                ${weeklyIsPositive
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-red-50 text-red-700'}
                            `}
                        >
                            {weeklyIsPositive ? (
                                <TrendingUp size={13} />
                            ) : (
                                <TrendingDown size={13} />
                            )}

                            {weeklyIsPositive ? '+' : ''}
                            {overview.weeklyChange}% this week
                        </span>
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Overall Mood
                                </p>

                                <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
                                    {overview.overallMood}%
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    Combined mood score calculated from positive,
                                    neutral and negative sentiment share.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={onEdit}
                                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                            >
                                <Edit size={16} />
                                Edit
                            </button>
                        </div>

                        <div className="mt-6 space-y-4">
                            <BreakdownRow
                                label="Positive"
                                value={overview.positivePercentage}
                                className="bg-emerald-500"
                            />

                            <BreakdownRow
                                label="Neutral"
                                value={overview.neutralPercentage}
                                className="bg-slate-400"
                            />

                            <BreakdownRow
                                label="Negative"
                                value={overview.negativePercentage}
                                className="bg-red-500"
                            />
                        </div>
                    </div>
                </div>
            </Panel>
        </section>
    );
};

function DonutChart({
    overview,
}: {
    overview: SentimentOverview;
}) {
    const positive = overview.positivePercentage;
    const neutral = overview.neutralPercentage;
    const negative = overview.negativePercentage;

    return (
        <div className="flex shrink-0 items-center justify-center">
            <motion.div
                initial={{
                    scale: 0.92,
                    opacity: 0,
                }}
                animate={{
                    scale: 1,
                    opacity: 1,
                }}
                transition={{
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                }}
                className="relative h-56 w-56 rounded-full"
                style={{
                    background: `conic-gradient(#10b981 0 ${positive}%, #94a3b8 ${positive}% ${
                        positive + neutral
                    }%, #ef4444 ${positive + neutral}% ${
                        positive + neutral + negative
                    }%)`,
                }}
            >
                <div className="absolute inset-6 rounded-full bg-white" />

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-4xl font-bold text-green-600">
                        {overview.overallMood}%
                    </p>

                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Mood Score
                    </p>
                </div>
            </motion.div>
        </div>
    );
}

function BreakdownRow({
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
            <div className="mb-1 flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-700">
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

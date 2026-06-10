import { Edit, TrendingDown, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import type { SentimentOverview } from "../../types/sentiment";

type SentimentOverviewPanelProps = {
    overview: SentimentOverview;
    onEdit: () => void;
};

export function SentimentOverviewPanel({
    overview,
    onEdit,
}: SentimentOverviewPanelProps) {
    const weeklyIsPositive = overview.weeklyChange >= 0;

    return (
        <div className="grid min-w-0 gap-6 xl:grid-cols-[0.8fr_1.2fr]">
            <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="min-w-0 bg-white rounded-xl border border-slate-200 shadow-sm p-6 hover:border-slate-300 transition-colors"
            >
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            Overall Mood
                        </p>
                        <h2 className="mt-2 text-5xl font-bold tracking-tight text-slate-900">
                            {overview.overallMood}%
                        </h2>
                        <div className="mt-3 flex items-center gap-2">
                            <span
                                className={[
                                    "inline-flex items-center gap-1 rounded px-2 py-1 text-[10px] font-bold uppercase tracking-wider",
                                    weeklyIsPositive
                                        ? "bg-emerald-50 text-emerald-700"
                                        : "bg-red-50 text-red-700",
                                ].join(" ")}
                            >
                                {weeklyIsPositive ? (
                                    <TrendingUp size={13} />
                                ) : (
                                    <TrendingDown size={13} />
                                )}
                                {weeklyIsPositive ? "+" : ""}
                                {overview.weeklyChange}% this week
                            </span>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onEdit}
                        className="inline-flex items-center gap-2 text-slate-700 rounded-lg font-semibold hover:bg-slate-100 transition-colors px-3 py-2"
                    >
                        <Edit size={16} />
                        Edit
                    </button>
                </div>
                <div className="mt-6 h-2 rounded-full bg-slate-100">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${overview.overallMood}%` }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="h-2 rounded-full bg-green-600"
                    />
                </div>
            </motion.div>

            <div className="min-w-0 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                <h2 className="text-base font-bold tracking-tight text-slate-900">
                    Sentiment Breakdown
                </h2>
                <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center">
                    <DonutChart overview={overview} />
                    <div className="flex-1 space-y-4">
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
        </div>
    );
}

function DonutChart({ overview }: { overview: SentimentOverview }) {
    const positive = overview.positivePercentage;
    const neutral = overview.neutralPercentage;
    const negative = overview.negativePercentage;

    return (
        <div className="flex shrink-0 items-center justify-center">
            <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-44 w-44 rounded-full"
                style={{
                    background: `conic-gradient(#10b981 0 ${positive}%, #94a3b8 ${positive}% ${
                        positive + neutral
                    }%, #ef4444 ${positive + neutral}% ${positive + neutral + negative}%)`,
                }}
            >
                <div className="absolute inset-5 rounded-full bg-white" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-3xl font-bold text-green-600">
                        {overview.overallMood}%
                    </p>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Mood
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
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-2 rounded-full ${className}`}
                />
            </div>
        </div>
    );
}

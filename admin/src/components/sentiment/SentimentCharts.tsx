import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { SentimentTopic } from "@/types/sentiment";

type SentimentChartsProps = {
    topics: SentimentTopic[];
};

export function SentimentCharts({ topics }: SentimentChartsProps) {
    const typeData = getTypeData(topics);
    const sourceData = getSourceData(topics);
    const topTopics = [...topics]
        .sort((a, b) => b.percentage - a.percentage)
        .slice(0, 5);

    return (
        <section className="grid min-w-0 gap-6 xl:grid-cols-3">
            <ChartCard title="Sentiment Type Count">
                <div className="space-y-4">
                    {typeData.map((item) => (
                        <ProgressBar
                            key={item.label}
                            label={item.label}
                            value={item.value}
                            total={topics.length}
                            className={item.className}
                        />
                    ))}
                </div>
            </ChartCard>

            <ChartCard title="Topics by Source">
                <VerticalBars data={sourceData} />
            </ChartCard>

            <ChartCard title="Top Topic Scores">
                <div className="space-y-4">
                    {topTopics.map((topic) => (
                        <ScoreRow
                            key={topic.id}
                            label={topic.title}
                            value={topic.percentage}
                            className={getSentimentBarColor(
                                topic.sentimentType,
                            )}
                        />
                    ))}
                </div>
            </ChartCard>
        </section>
    );
}

function ChartCard({
    title,
    children,
}: {
    title: string;
    children: ReactNode;
}) {
    return (
        <div className="min-w-0 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h2 className="text-base font-bold tracking-tight text-slate-900">
                {title}
            </h2>
            <div className="mt-5">{children}</div>
        </div>
    );
}

function ProgressBar({
    label,
    value,
    total,
    className,
}: {
    label: string;
    value: number;
    total: number;
    className: string;
}) {
    const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
    return (
        <div>
            <div className="mb-1 flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-700">
                    {label}
                </span>
                <span className="text-sm font-bold text-slate-900">
                    {value}
                </span>
            </div>
            <div className="h-2 rounded-full bg-slate-100">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-2 rounded-full ${className}`}
                />
            </div>
        </div>
    );
}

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
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-2 rounded-full ${className}`}
                />
            </div>
        </div>
    );
}

function VerticalBars({
    data,
}: {
    data: { label: string; value: number; className: string }[];
}) {
    const max = Math.max(1, ...data.map((item) => item.value));
    return (
        <div className="relative h-72 pt-6">
            <div className="pointer-events-none absolute inset-x-0 bottom-8 top-6 flex flex-col justify-between">
                {[1, 2, 3, 4].map((line) => (
                    <div key={line} className="border-t border-slate-100" />
                ))}
            </div>
            <div
                className="relative z-10 grid h-full items-end gap-3 border-b border-slate-200"
                style={{
                    gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
                }}
            >
                {data.map((item) => {
                    const height = Math.max((item.value / max) * 100, 8);
                    return (
                        <div
                            key={item.label}
                            className="flex h-full min-w-0 flex-col items-center justify-end gap-2 pb-2"
                        >
                            <div className="flex h-52 w-full items-end justify-center">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${height}%` }}
                                    whileHover={{ scaleY: 1.03 }}
                                    transition={{
                                        duration: 0.8,
                                        ease: [0.16, 1, 0.3, 1],
                                    }}
                                    className={`relative w-full max-w-14 origin-bottom rounded-t-md shadow-sm ring-1 ring-black/5 ${item.className}`}
                                >
                                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-bold text-slate-700 shadow-sm">
                                        {item.value}
                                    </span>
                                </motion.div>
                            </div>
                            <span
                                title={item.label}
                                className="max-w-full truncate text-xs font-semibold text-slate-600"
                            >
                                {item.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function getTypeData(topics: SentimentTopic[]) {
    return [
        {
            label: "Positive",
            value: topics.filter((topic) => topic.sentimentType === "Positive")
                .length,
            className: "bg-emerald-500",
        },
        {
            label: "Neutral",
            value: topics.filter((topic) => topic.sentimentType === "Neutral")
                .length,
            className: "bg-slate-400",
        },
        {
            label: "Negative",
            value: topics.filter((topic) => topic.sentimentType === "Negative")
                .length,
            className: "bg-red-500",
        },
    ];
}

function getSourceData(topics: SentimentTopic[]) {
    const sourceCounts = topics.reduce<Record<string, number>>(
        (result, topic) => {
            result[topic.source] = (result[topic.source] || 0) + 1;
            return result;
        },
        {},
    );
    const colors = [
        "bg-blue-600",
        "bg-pink-500",
        "bg-red-500",
        "bg-slate-900",
        "bg-emerald-500",
        "bg-amber-500",
    ];
    return Object.entries(sourceCounts).map(([source, value], index) => ({
        label: source,
        value,
        className: colors[index % colors.length],
    }));
}

function getSentimentBarColor(type: SentimentTopic["sentimentType"]) {
    if (type === "Positive") return "bg-emerald-500";
    if (type === "Negative") return "bg-red-500";
    return "bg-slate-400";
}

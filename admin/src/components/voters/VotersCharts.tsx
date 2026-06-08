import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

import type { Voter } from '../../types/voters';

type VotersChartsProps = {
    voters: Voter[];
};

export function VotersCharts({
    voters,
}: VotersChartsProps) {
    const categoryData = getCategoryData(voters);
    const ageGroupData = getAgeGroupData(voters);

    return (
        <section className="grid min-w-0 gap-6 xl:grid-cols-2">
            <ChartCard title="Category Distribution">
                <VerticalBars data={categoryData} />
            </ChartCard>

            <ChartCard title="Age Groups">
                <div className="space-y-4">
                    {ageGroupData.map(item => (
                        <ProgressBar
                            key={item.label}
                            label={item.label}
                            value={item.value}
                            total={voters.length}
                            className={item.className}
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
        <div className="min-w-0 bg-white rounded-xl border border-slate-200 shadow-sm px-6 py-4">
            <h2 className="text-xl font-bold tracking-tight text-slate-700">
                {title}
            </h2>

            <div className="mt-4">
                {children}
            </div>
        </div>
    );
}

function VerticalBars({
    data,
}: {
    data: {
        label: string;
        value: number;
        className: string;
    }[];
}) {
    const max = Math.max(1, ...data.map(item => item.value));

    return (
        <div className="relative max-h-72 pt-10">
            <div
                className="relative z-10 grid h-full items-end gap-3"
                style={{
                    gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
                }}
            >
                {data.map(item => {
                    const height = (item.value / max) * 100;

                    return (
                        <div
                            key={item.label}
                            className="flex h-full min-w-0 flex-col items-center justify-end gap-2 pb-2"
                        >
                            <div className="flex min-h-52 w-full items-end justify-center">
                                <motion.div
                                    initial={{
                                        height: 0,
                                    }}
                                    animate={{
                                        height: `${height}%`,
                                    }}
                                    transition={{
                                        duration: 0.8,
                                        ease: [0.16, 1, 0.3, 1],
                                    }}
                                    className={`relative w-full max-w-18 origin-bottom rounded-t-lg ${item.className}`}
                                >
                                    <span className="absolute -top-9 left-1/2 -translate-x-1/2 text-sm font-semibold text-slate-600 border border-slate-300 rounded-md px-2 py-0.5 bg-slate-100">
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

                <span className="text-sm font-semibold text-slate-700 border border-slate-200 rounded-md px-2 py-0.5 bg-slate-100">
                    {value}
                </span>
            </div>

            <div className="h-4 rounded-full bg-slate-100">
                <motion.div
                    initial={{
                        width: 0,
                    }}
                    animate={{
                        width: `${percentage}%`,
                    }}
                    transition={{
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`h-3 rounded-full ${className}`}
                />
            </div>
        </div>
    );
}

function getCategoryData(voters: Voter[]) {
    const categoryColors = {
        GEN: 'bg-blue-500',
        OBC: 'bg-emerald-500',
        SC: 'bg-amber-500',
        ST: 'bg-red-500',
    };

    return ['GEN', 'OBC', 'SC', 'ST'].map(category => ({
        label: category,
        value: voters.filter(voter => voter.category === category).length,
        className: categoryColors[category as keyof typeof categoryColors],
    }));
}

function getAgeGroupData(voters: Voter[]) {
    return [
        {
            label: '18-25',
            value: voters.filter(voter => voter.age >= 18 && voter.age <= 25).length,
            className: 'bg-blue-500',
        },
        {
            label: '26-40',
            value: voters.filter(voter => voter.age >= 26 && voter.age <= 40).length,
            className: 'bg-emerald-500',
        },
        {
            label: '41-60',
            value: voters.filter(voter => voter.age >= 41 && voter.age <= 60).length,
            className: 'bg-amber-500',
        },
        {
            label: '60+',
            value: voters.filter(voter => voter.age > 60).length,
            className: 'bg-red-500',
        },
    ];
}

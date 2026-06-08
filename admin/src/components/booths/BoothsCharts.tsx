import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

import type { Booth } from '../../types/booths';

type BoothsChartsProps = {
    booths: Booth[];
};

export function BoothsCharts({
    booths,
}: BoothsChartsProps) {
    const statusData = getStatusData(booths);
    const performanceData = getPerformanceData(booths);
    const areaTurnoutData = getAreaTurnoutData(booths);

    return (
        <section className="grid min-w-0 gap-6 xl:grid-cols-3">
            <ChartCard title="Status Distribution">
                <div className="space-y-4">
                    {statusData.map(item => (
                        <ProgressBar
                            key={item.label}
                            label={item.label}
                            value={item.value}
                            total={booths.length}
                            className={item.className}
                        />
                    ))}
                </div>
            </ChartCard>

            <ChartCard title="Performance Distribution">
                <div className="space-y-4">
                    {performanceData.map(item => (
                        <ProgressBar
                            key={item.label}
                            label={item.label}
                            value={item.value}
                            total={booths.length}
                            className={item.className}
                        />
                    ))}
                </div>
            </ChartCard>

            <ChartCard title="Avg. Turnout by Area">
                <VerticalBars data={areaTurnoutData} />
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

            <div className="mt-5">
                {children}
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

                <span className="text-sm font-bold text-slate-900">
                    {value}
                </span>
            </div>

            <div className="h-2 rounded-full bg-slate-100">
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
                    className={`h-2 rounded-full ${className}`}
                />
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
        <div className="relative h-72 pt-6">
            <div className="pointer-events-none absolute inset-x-0 bottom-8 top-6 flex flex-col justify-between">
                {[1, 2, 3, 4].map(line => (
                    <div
                        key={line}
                        className="border-t border-slate-100"
                    />
                ))}
            </div>

            <div
                className="relative z-10 grid h-full items-end gap-3 border-b border-slate-200"
                style={{
                    gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
                }}
            >
                {data.map(item => {
                    const height = Math.max((item.value / max) * 100, 8);

                    return (
                        <div
                            key={item.label}
                            className="flex h-full min-w-0 flex-col items-center justify-end gap-2 pb-2"
                        >
                            <div className="flex h-52 w-full items-end justify-center">
                                <motion.div
                                    initial={{
                                        height: 0,
                                    }}
                                    animate={{
                                        height: `${height}%`,
                                    }}
                                    whileHover={{
                                        scaleY: 1.03,
                                    }}
                                    transition={{
                                        duration: 0.8,
                                        ease: [0.16, 1, 0.3, 1],
                                    }}
                                    className={`relative w-full max-w-14 origin-bottom rounded-t-md shadow-sm ring-1 ring-black/5 ${item.className}`}
                                >
                                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-bold text-slate-700 shadow-sm">
                                        {item.value}%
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

function getStatusData(booths: Booth[]) {
    return [
        {
            label: 'Active',
            value: booths.filter(booth => booth.status === 'Active').length,
            className: 'bg-emerald-500',
        },
        {
            label: 'Critical',
            value: booths.filter(booth => booth.status === 'Critical').length,
            className: 'bg-red-500',
        },
        {
            label: 'Watch',
            value: booths.filter(booth => booth.status === 'Watch').length,
            className: 'bg-amber-500',
        },
        {
            label: 'Pending',
            value: booths.filter(booth => booth.status === 'Pending').length,
            className: 'bg-slate-900',
        },
    ];
}

function getPerformanceData(booths: Booth[]) {
    return [
        {
            label: 'Strong',
            value: booths.filter(booth => booth.performance === 'Strong').length,
            className: 'bg-emerald-500',
        },
        {
            label: 'Moderate',
            value: booths.filter(booth => booth.performance === 'Moderate').length,
            className: 'bg-blue-600',
        },
        {
            label: 'Weak',
            value: booths.filter(booth => booth.performance === 'Weak').length,
            className: 'bg-red-500',
        },
        {
            label: 'Unknown',
            value: booths.filter(booth => booth.performance === 'Unknown').length,
            className: 'bg-slate-900',
        },
    ];
}

function getAreaTurnoutData(booths: Booth[]) {
    const areas = ['North', 'Central', 'South'];

    return areas.map(area => {
        const areaBooths = booths.filter(booth => booth.area === area);

        const averageTurnout =
            areaBooths.length > 0
                ? Math.round(
                      areaBooths.reduce(
                          (total, booth) => total + getTurnoutPercentage(booth),
                          0
                      ) / areaBooths.length
                  )
                : 0;

        return {
            label: area,
            value: averageTurnout,
            className:
                averageTurnout >= 70
                    ? 'bg-emerald-500'
                    : averageTurnout >= 50
                      ? 'bg-amber-500'
                      : 'bg-red-500',
        };
    });
}

function getTurnoutPercentage(booth: Booth) {
    if (booth.totalVoters <= 0) {
        return 0;
    }

    return Math.round((booth.votedCount / booth.totalVoters) * 100);
}

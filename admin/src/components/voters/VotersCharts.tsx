import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

import type { Voter } from '@/types/voters';
import { VerticalBars } from '../charts/VerticalBars';
import { DashboardTitle } from '../dashboard/DashboardTitle';

type VotersChartsProps = {
    voters: Voter[];
};

export function VotersCharts({
    voters,
}: VotersChartsProps) {
    const categoryData = getCategoryData(voters);
    const ageGroupData = getAgeGroupData(voters);

    return (
        <section className="space-y-6" >
            <DashboardTitle 
                title="Voter Distribution Analysis"
                description="Analyze voters based on category and age group distribution."
            />
            <div className="grid min-w-0 gap-6 xl:grid-cols-2">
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
            </div>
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
        <div className="min-w-0 bg-slate-900 rounded-xl border border-slate-200 shadow-sm px-6 py-4">
            <h2 className="text-xl font-bold tracking-tight text-white">
                {title}
            </h2>

            <div className="mt-4">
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
        <>
            <div className="mb-2 px-1 flex items-end justify-between">
                <span className="text-[15px] font-semibold text-white">
                    {label}
                </span>

                <span className="text-sm font-bold text-slate-700 border border-slate-200 rounded-md px-2 py-0.5 bg-slate-100">
                    {value}
                </span>
            </div>

            <div className="h-3 rounded-full bg-slate-100">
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
        </>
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

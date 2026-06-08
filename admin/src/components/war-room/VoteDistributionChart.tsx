import { motion } from 'framer-motion';

import type { SocialAnalytics, VoteRegion } from '../../types/warRoom';

type VoteDistributionChartProps = {
    voteRegions: VoteRegion[];
    socialAnalytics: SocialAnalytics[];
};

export function VoteDistributionChart({
    voteRegions,
    socialAnalytics,
}: VoteDistributionChartProps) {
    return (
        <section className="grid min-w-0 gap-6 xl:grid-cols-2">
            <div className="min-w-0">
                <Panel title="Vote Distribution">
                    <div className="space-y-4">
                        {voteRegions.map(region => (
                            <VoteRegionRow
                                key={region.id}
                                region={region}
                            />
                        ))}
                    </div>
                </Panel>
            </div>

            <div className="min-w-0">
                <Panel title="Social Reach">
                    <VerticalBars
                        data={socialAnalytics.map(item => ({
                            label: item.platform,
                            value: item.followers,
                            className: getPlatformBarClass(item.platform),
                        }))}
                    />
                </Panel>
            </div>
        </section>
    );
}

function VoteRegionRow({
    region,
}: {
    region: VoteRegion;
}) {
    return (
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2">
            <div className="mb-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                    <p className="text-base font-semibold text-slate-700">
                        {region.region}
                    </p>

                    <p className="text-xs font-semibold tracking-wider text-slate-400">
                        {formatNumber(region.totalVoters)} voters
                    </p>
                </div>

                <span className="text-2xl font-bold text-slate-900">
                    {region.candidatePercentage}%
                </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-200 mb-2">
                <motion.div
                    initial={{
                        width: 0,
                    }}
                    animate={{
                        width: `${region.candidatePercentage}%`,
                    }}
                    transition={{
                        duration: 0.9,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="h-2 rounded-full bg-emerald-500"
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
    const max = Math.max(...data.map(item => item.value));

    return (
        <div className="min-h-72 border-b border-slate-200 pt-4">
            <div className="grid h-full grid-cols-4 items-end gap-3 sm:gap-4">
                {data.map(item => {
                    const height = (item.value / max) * 100;

                    return (
                        <div
                            key={item.label}
                            className="flex h-full min-w-0 flex-col items-center justify-end gap-2"
                        >
                            <span className={`text-sm font-semibold border border-slate-200 rounded-md px-2 py-0.5 bg-slate-100 text-${item.className}`}>
                                {formatCompact(item.value)}
                            </span>
                            

                            <div className="flex min-h-52 w-full items-end">
                                <motion.div
                                    initial={{
                                        height: 0,
                                    }}
                                    animate={{
                                        height: `${height}%`,
                                    }}
                                    transition={{
                                        duration: 0.9,
                                        ease: [0.16, 1, 0.3, 1],
                                    }}
                                    className={`w-full rounded-t-lg bg-${item.className}`}
                                />
                            </div>

                            <span className="max-w-full text-sm tracking-wider font-semibold text-slate-600">
                                {item.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function Panel({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <div className="min-w-0 bg-white rounded-xl border border-slate-200 shadow-sm px-6 py-4">
            <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-xl font-bold tracking-tight text-slate-600">
                    {title}
                </h2>
            </div>

            {children}
        </div>
    );
}

function getPlatformBarClass(platform: string) {
    const normalized = platform.toLowerCase();

    if (normalized.includes('facebook')) {
        return 'blue-500';
    }

    if (normalized.includes('instagram')) {
        return 'pink-500';
    }

    if (normalized.includes('youtube')) {
        return 'red-500';
    }

    return 'slate-900';
}

function formatNumber(value: number) {
    return new Intl.NumberFormat('en-IN').format(value);
}

function formatCompact(value: number) {
    return new Intl.NumberFormat('en-IN', {
        notation: 'compact',
        maximumFractionDigits: 1,
    }).format(value);
}

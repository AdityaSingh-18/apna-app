import { motion } from 'framer-motion';
import type { Icon } from '@/types/index';

type StatsCardItem = {
    title: string;
    value: string;
    subtext: string;
    icon: Icon;
    textColor: string;
    borderColor: string;
};

type StatsCardProps = {
    statsData: StatsCardItem[];
    loading?: boolean;
};

export const StatsCard = ({
    statsData,
    loading = false,
}: StatsCardProps) => {
    return (
        <section className="mb-6">
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {statsData.map(kpi => {
                    const Icon = kpi.icon;

                    return (
                        <motion.div
                            key={kpi.title}
                            whileHover={{
                                y: -4,
                                scale: 1.02,
                            }}
                            transition={{
                                duration: 0.2,
                                ease: 'easeOut',
                            }}
                            className={`bg-white rounded-xl border-l-4 ${kpi.borderColor} shadow-lg shadow-slate-300 p-4 transition-colors`}
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                                        {kpi.title}
                                    </p>

                                    {loading ? (
                                        <div className="mt-2 h-9 w-12 animate-pulse rounded-md bg-slate-200" />
                                    ) : (
                                        <h3
                                            className={`mt-2 text-3xl font-semibold ${kpi.textColor}`}
                                        >
                                            {kpi.value}
                                        </h3>
                                    )}
                                </div>

                                <div className="rounded-lg bg-slate-100 p-2">
                                    <Icon
                                        size={26}
                                        strokeWidth={2}
                                        className={kpi.textColor}
                                    />
                                </div>
                            </div>

                            <p className="mt-1 text-sm text-slate-500">
                                {kpi.subtext}
                            </p>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
};

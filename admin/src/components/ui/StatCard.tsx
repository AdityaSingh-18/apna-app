import { motion } from 'framer-motion';
import type { DashboardIcon } from '@/types/dashboard';

type StatCardProps = {
    title: string;
    value: string;
    subtext: string;
    icon: DashboardIcon;
    textColor: string;
};

export function StatCard({
    title,
    value,
    subtext,
    icon: Icon,
    textColor,
}: StatCardProps) {
    return (
        <motion.div
            whileHover={{
                y: -4,
                scale: 1.02,
            }}
            transition={{
                duration: 0.2,
                ease: 'easeOut',
            }}
            className="bg-white rounded-xl border-l border-slate-100 shadow-sm p-4 transition-colors hover:border-slate-200"
        >
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                        {title}
                    </p>

                    <h3 className={`mt-2 text-3xl font-semibold ${textColor}`}>
                        {value}
                    </h3>
                </div>

                <div className="rounded-lg bg-slate-100 p-2">
                    <Icon
                        size={26}
                        className={textColor}
                        strokeWidth={2}
                    />
                </div>
            </div>

            <p className="mt-1 text-sm text-slate-500">
                {subtext}
            </p>
        </motion.div>
    );
}

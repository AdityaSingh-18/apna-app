import type { ComponentType } from 'react';
import { motion } from 'framer-motion';

type StatCardProps = {
    title: string;
    value: string;
    subtext: string;
    icon: ComponentType<{
        size?: number;
        className?: string;
        strokeWidth?: number;
    }>;
    iconClassName: string;
};

export function StatCard({
    title,
    value,
    subtext,
    icon: Icon,
    iconClassName,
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
            className="bg-white rounded-xl border border-slate-50 shadow-sm p-4 transition-colors hover:border-slate-100"
        >
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                        {title}
                    </p>

                    <h3 className={`mt-2 text-3xl font-semibold ${iconClassName}`}>
                        {value}
                    </h3>
                </div>

                <div className="rounded-lg bg-slate-100 p-2">
                    <Icon
                        size={26}
                        className={iconClassName}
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

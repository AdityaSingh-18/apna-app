import { motion } from 'framer-motion';

import type { MetricItem } from '@/types/dashboard';

export const MetricProgressList = ({
    data,
}: {
    data: MetricItem[];
}) => {
    return (
        <div>
            {data.map(item => {
                const Icon = item.icon;

                return (
                    <div
                        key={item.title}
                        className="py-4"
                        title={`${item.title}: ${item.value}%`}
                    >
                        <div className="mb-2 flex items-center justify-between gap-4">
                            <div className="flex min-w-0 items-center gap-3">
                                <Icon
                                    size={24}
                                    className={item.textColor}
                                    strokeWidth={2.5}
                                />

                                <span className="truncate font-bold text-slate-700">
                                    {item.title}
                                </span>
                            </div>

                            <span className="text-[17px] font-bold text-slate-700">
                                {item.value}%
                            </span>
                        </div>

                        <div className="h-2 rounded-full bg-slate-100">
                            <motion.div
                                initial={{
                                    width: 0,
                                }}
                                animate={{
                                    width: `${item.value}%`,
                                }}
                                transition={{
                                    duration: 1,
                                    ease: 'easeOut',
                                }}
                                className={`h-2 rounded-full ${item.bgColor}`}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

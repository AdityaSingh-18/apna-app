import { motion } from 'framer-motion';
import type { ChartData } from '@/types/index';

type BarChartProps = {
    data: ChartData[];
};

export const BarChart = ({
    data,
}: BarChartProps) => {
    const max = Math.max(1, ...data.map(item => item.value));
    const chartMax = Math.ceil(max / 5) * 5 || 5;

    const yAxisTicks = [
        chartMax,
        chartMax * 0.8,
        chartMax * 0.6,
        chartMax * 0.4,
        chartMax * 0.2,
        0,
    ];

    function getTickTop(tick: number) {
        return `${100 - (tick / chartMax) * 100}%`;
    }

    return (
        <div className="w-full pt-6">
            <div className="grid grid-cols-[20px_1fr] gap-2">
                <div className="relative min-h-72">
                    {yAxisTicks.map(tick => (
                        <span
                            key={tick}
                            style={{top: getTickTop(tick)}}
                            className="absolute right-0 -translate-y-1/2 text-xs font-bold text-slate-500"
                        >
                            {tick}
                        </span>
                    ))}
                </div>

                <div className="relative">
                    {yAxisTicks.map(tick => (
                        <div
                            key={tick}
                            className={['absolute left-0 right-0',
                                tick === 0
                                    ? 'border-t-2 border-white/90'
                                    : 'border-t border-white/10',
                            ].join(' ')}
                            style={{
                                top: getTickTop(tick),
                            }}
                        />
                    ))}

                    <div className="relative z-20 grid h-full items-end gap-3"
                        style={{
                            gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
                        }}
                    >
                        {data.map(item => {
                            const height = Math.max((item.value / chartMax) * 100, 4);

                            return (
                                <div
                                    key={item.label}
                                    className="flex h-full min-w-0 flex-col items-center justify-end"
                                >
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
                                        className={`relative w-full h-full max-w-18 origin-bottom rounded-t-lg ${item.bgColor} ${item.hoverColor}`}
                                    >
                                        <span className="absolute -top-9 left-1/2 -translate-x-1/2 rounded-md bg-white px-2 py-0.5 text-sm font-bold text-slate-900 shadow-sm">
                                            {item.value}
                                        </span>
                                    </motion.div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div />

                <div
                    className="grid gap-3"
                    style={{
                        gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
                    }}
                >
                    {data.map(item => (
                        <span
                            key={item.label}
                            title={item.label}
                            className="truncate text-center text-sm font-semibold text-white"
                        >
                            {item.label}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

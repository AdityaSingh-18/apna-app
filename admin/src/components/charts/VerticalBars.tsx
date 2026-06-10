import { motion } from 'framer-motion';

export function VerticalBars({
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
                            <div className="flex min-h-52 w-full items-end justify-center border-b-2 border-b-slate-100">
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
                                    <span className="absolute -top-9 left-1/2 -translate-x-1/2 text-sm font-bold text-slate-900 bg-white border border-slate-300 rounded-md px-2 py-0.5">
                                        {item.value}
                                    </span>
                                </motion.div>
                            </div>

                            <span
                                title={item.label}
                                className="max-w-full truncate text-sm font-semibold text-white"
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

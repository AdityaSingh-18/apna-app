import type { ChartData } from '@/types/index';

type LegendRowProps = {
    data: ChartData[];
};

export const LegendRow = ({
   data
}: LegendRowProps
) => {
    return (
        <div className="mt-4 space-y-1 border-2 border-white/80 rounded-md px-4 py-2">
            {data.map(item => (
                <div key={item.label} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-6 rounded-xs ${item.bgColor}`} />

                        <span className="text-sm font-semibold text-white">
                            {item.label}
                        </span>
                    </div>

                    <span className="text-sm font-black text-white">
                        {item.value}%
                    </span>
                </div>
            ))}
        </div>
    );
}

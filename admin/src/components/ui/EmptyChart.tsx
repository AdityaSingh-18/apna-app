import type { LucideIcon } from 'lucide-react';

type EmptyChartProps = {
    text: string;
    subtext: string;
    icon: LucideIcon;
}

export const EmptyChart = ({
    text,
    subtext,
    icon: Icon,
}: EmptyChartProps) => {
    return (
        <div className="min-h-80 flex flex-col items-center justify-center px-7 text-center">
            <div className="flex items-center justify-center rounded-2xl bg-slate-50 text-amber-500 p-4">
                <Icon className="h-15 w-15" strokeWidth={2.5} />
            </div>
            <p className="mt-6 text-lg font-bold text-white">
                {text}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-200">
                {subtext}
            </p>
        </div>
    );
}
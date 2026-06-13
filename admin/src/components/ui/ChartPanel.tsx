import type { ReactNode } from 'react';

type ChartPanelProps = {
    title: string;
    children: ReactNode;
};

export const ChartPanel = ({
    title,
    children,
}: ChartPanelProps) => {
    return (
        <div className="p-6 rounded-2xl bg-slate-900 shadow-lg shadow-slate-400">    
            <h2 className="text-xl font-black text-white mb-6 tracking-tight ">
                {title}
            </h2>

            <div>
                {children}
            </div>
        </div>
    );
}
import type { ReactNode } from 'react';

type DashboardTitleProps = {
    eyebrow?: string;
    title: string;
    description: string;
    action?: ReactNode;
};

export function DashboardTitle({
    eyebrow,
    title,
    description,
    action,
}: DashboardTitleProps) {
    return (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
                <p className="text-xs font-black uppercase tracking-[2px] text-orange-500">
                    {eyebrow}
                </p>

                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                    {title}
                </h2>

                <p className="mt-2 max-w-4xl text-sm leading-5 text-slate-500">
                    {description}
                </p>
            </div>

            {action ? (
                <div className="group shrink-0">
                    {action}
                </div>
            ) : null}
        </div>
    );
}

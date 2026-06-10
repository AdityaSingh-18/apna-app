import type { ReactNode } from 'react';

type DashboardPanelProps = {
    title: string;
    description?: string;
    action?: ReactNode;
    children: ReactNode;
    className?: string;
};

export function DashboardPanel({
    title,
    description,
    action,
    children,
    className = '',
}: DashboardPanelProps) {
    return (
        <div
            className={[
                'min-w-0 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm',
                className,
            ].join(' ')}
        >
            <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <h3 className="text-lg font-black tracking-tight text-slate-950">
                        {title}
                    </h3>

                    {description ? (
                        <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500">
                            {description}
                        </p>
                    ) : null}
                </div>

                {action ? (
                    <div className="shrink-0">
                        {action}
                    </div>
                ) : null}
            </div>

            {children}
        </div>
    );
}

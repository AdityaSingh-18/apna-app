import type { ReactNode } from 'react';

type PanelProps = {
    title?: string;
    description?: string;
    action?: ReactNode;
    children: ReactNode;
};

export const Panel = ({
    title,
    description,
    action,
    children,
}: PanelProps) => {
    return (
        <div className="min-w-0 min-h-100 bg-white p-4 py-6 sm:px-6 rounded-2xl border border-slate-200 shadow-lg shadow-slate-200">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end">
                {title ? (
                    <div className="mb-4">
                        <h3 className="text-xl font-bold text-slate-900">
                            {title}
                        </h3>

                        {description ? (
                            <p className="mt-1 max-w-2xl text-sm leading-4 text-slate-500">
                                {description}
                            </p>
                        ) : null}
                    </div>
                ) : null}

                {action ? (
                    <div className="group shrink-0 mb-4">
                        {action}
                    </div>
                ) : null}
            </div>

            {children}
        </div>
    );
}

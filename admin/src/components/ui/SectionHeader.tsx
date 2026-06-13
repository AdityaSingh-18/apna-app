import type { ReactNode } from 'react';

type SectionHeaderProps = {
    title: string;
    description: string;
    border: string;
    action?: ReactNode;
};

export const SectionHeader = ({
    title,
    description,
    border,
    action,
}: SectionHeaderProps) => {
    return (
        <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6`}>
            <div className={`px-3 border-l-4 py-2 ${border}`}>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                    {title}
                </h2>

                <p className="max-w-3xl text-sm text-slate-500 mt-1 leading-5">
                    {description}
                </p>
            </div>

            {action ? (
                <div className="group flex gap-2 shrink-0">
                    {action}
                </div>
            ) : null}
        </div>
    );
}

import type { LucideIcon } from 'lucide-react';

type EmptyStateProps = {
    text: string;
    subtext: string;
    icon: LucideIcon;
}

export const EmptyState = ({
    text,
    subtext,
    icon: Icon,
}: EmptyStateProps) => {
    return (
        <div className="min-h-100 flex flex-col items-center justify-center px-7 text-center">
            <div className="flex items-center justify-center rounded-2xl bg-orange-50 text-orange-500 p-4">
                <Icon className="h-12 w-12" strokeWidth={2.5} />
            </div>
            <p className="mt-6 text-lg font-bold text-slate-900">
                {text}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                {subtext}
            </p>
        </div>
    );
}
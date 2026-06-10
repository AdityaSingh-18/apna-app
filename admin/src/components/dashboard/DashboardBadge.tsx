export function DashboardBadge({
    label,
    tone = 'slate',
}: {
    label: string;
    tone?: 'slate' | 'red' | 'green' | 'amber' | 'blue';
}) {
    const toneClasses = {
        slate: 'bg-slate-100 text-slate-600',
        red: 'bg-red-50 text-red-600',
        green: 'bg-emerald-50 text-emerald-600',
        amber: 'bg-amber-50 text-amber-600',
        blue: 'bg-blue-50 text-blue-600',
    };

    return (
        <span
            className={[
                'px-2 py-1 text-[10px] font-bold rounded uppercase tracking-wider',
                toneClasses[tone],
            ].join(' ')}
        >
            {label}
        </span>
    );
}

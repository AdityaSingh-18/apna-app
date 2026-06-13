export const Badge = ({
    label,
    tone = 'slate',
}: {
    label: string;
    tone?: 'slate' | 'red' | 'green' | 'amber' | 'blue' | 'pink';
}) => {
    const toneClasses = {
        slate: 'bg-slate-100 text-slate-600',
        red: 'bg-red-100 text-red-600',
        green: 'bg-emerald-100 text-emerald-600',
        amber: 'bg-amber-100 text-amber-600',
        blue: 'bg-blue-100 text-blue-600',
        pink: 'bg-pink-100 text-pink-600',
    };

    return (
        <span className={`px-2 py-1 text-[11px] font-bold rounded uppercase tracking-wider ${toneClasses[tone]}`}>
            {label}
        </span>
    );
}

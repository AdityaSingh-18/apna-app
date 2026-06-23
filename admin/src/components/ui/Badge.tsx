export const Badge = ({
    label,
    tone = 'slate',
}: {
    label: string;
    tone?: 'slate' | 'red' | 'green' | 'amber' | 'blue' | 'pink';
}) => {
    const toneClasses = {
        slate: 'bg-slate-100 text-slate-600 border border-slate-300',
        red: 'bg-red-100 text-red-600 border border-red-300',
        green: 'bg-green-100 text-green-600 border border-green-300',
        amber: 'bg-amber-100 text-amber-600 border border-amber-300',
        blue: 'bg-blue-100 text-blue-600 border border-blue-300',
        pink: 'bg-pink-100 text-pink-600 border border-pink-300',
    };

    return (
        <span className={`px-2 py-1 text-[11px] font-bold rounded uppercase tracking-wider ${toneClasses[tone]}`}>
            {label}
        </span>
    );
}

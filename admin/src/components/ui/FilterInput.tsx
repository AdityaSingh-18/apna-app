type FilterInputProps = {
    label: string;
    value: string;
    placeholder: string;
    onChange: (value: string) => void;
}

export const FilterInput = ({
    label,
    value,
    placeholder,
    onChange,
}: FilterInputProps
) => {
    return (
        <label className="block">
            <span className="px-2 text-xs font-bold uppercase tracking-tight text-slate-600">
                {label}
            </span>

            <input
                value={value}
                onChange={event => onChange(event.target.value)}
                placeholder={placeholder}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm transition-shadow placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </label>
    );
}

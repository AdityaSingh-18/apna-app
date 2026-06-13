type FormSelectProps = {
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
}

export const FormSelect = ({
    label,
    value,
    options,
    onChange,
}: FormSelectProps) => {
    return (
        <label className="block">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">
                {label}
            </span>

            <select
                value={value}
                onChange={event => onChange(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
            >
                {options.map(option => (
                    <option
                        key={option}
                        value={option}
                    >
                        {option}
                    </option>
                ))}
            </select>
        </label>
    );
}

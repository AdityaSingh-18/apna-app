type FormTextAreaProps = { 
    label: string;
    value: string;
    onChange: (value: string) => void;
}

export const FormTextArea = ({
    label,
    value,
    onChange,
}:  FormTextAreaProps) => {
    return (
        <label className="block">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">
                {label}
            </span>

            <textarea
                rows={2}
                value={value}
                onChange={event => onChange(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm resize-none 
                    placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
            />
        </label>
    );
}

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type FilterSelectProps = {
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
}

export const FilterSelect = ({
    label,
    value,
    options,
    onChange,
}: FilterSelectProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLLabelElement | null>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    function handleSelect(option: string) {
        onChange(option);
        setIsOpen(false);
    }

    return (
        <label ref={dropdownRef} className="relative block">
            <span className="px-2 text-xs font-bold uppercase tracking-tight text-slate-600">
                {label}
            </span>

            <button
                type="button"
                onClick={() => setIsOpen((current) => !current)}
                className="mt-1 flex w-full items-center justify-between gap-3 rounded-lg border border-slate-200 cursor-pointer
                    bg-white px-3 py-2 text-left text-xs text-slate-700 transition-shadow hover:border-slate-300 focus:outline-none"
            >
                <span className="truncate">{value}</span>
                <ChevronDown
                    size={16}
                    strokeWidth={2.4}
                    className={`shrink-0 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
            </button>

            {isOpen ? (
                <div className="absolute left-0 right-0 top-full mt-1 min-w-40 z-30 overflow-hidden 
                    text-sm font-semibold rounded-lg border border-slate-200 bg-white shadow-lg">
                    <div className="max-h-56 overflow-y-auto p-2 space-y-1">
                        {options.map((option) => {
                            const isSelected = value === option;

                            return (
                                <button
                                    key={option}
                                    type="button"
                                    onClick={() => handleSelect(option)}
                                    className={`flex w-full cursor-pointer items-center justify-between 
                                        gap-3 rounded-md px-3 py-2 text-left transition-colors 
                                        ${isSelected
                                            ? "bg-blue-50 text-blue-600"
                                            : "text-slate-700 hover:bg-slate-100"}`
                                    }
                                >
                                    <span className="truncate">{option}</span>
                                    {isSelected ? (
                                        <Check
                                            size={16}
                                            strokeWidth={2.6}
                                            className="shrink-0"
                                        />
                                    ) : null}
                                </button>
                            );
                        })}
                    </div>
                </div>
            ) : null}
        </label>
    );
}

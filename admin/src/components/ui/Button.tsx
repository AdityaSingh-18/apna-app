import type { LucideIcon } from 'lucide-react';

type ButtonColor = 'blue' | 'green';

type ButtonProps = {
    label: string;
    icon: LucideIcon;
    onClick: () => void;
    bgColor: ButtonColor;
};

export const Button = ({
    label,
    icon: Icon,
    onClick,
    bgColor,
}: ButtonProps) => {
    const buttonColor = {
        blue: 'bg-blue-600 hover:bg-blue-700',
        green: 'bg-green-600 hover:bg-green-700'
    };

    return (
        <button
            type="button"
            onClick={onClick}
            className={`inline-flex items-center text-white gap-1 px-3 py-2 ${buttonColor[bgColor]} cursor-pointer rounded-lg transition-colors`}
        >
            <Icon
                size={16}
                strokeWidth={2.5}
            />

            <span className="text-sm font-semibold">
                {label}
            </span>
        </button>
    );
};

type InfoBoxProps = {
    icon?: React.ComponentType<{
        size?: number;
        className?: string;
        strokeWidth?: number;
    }>;
    color?: string;
    label: string;
    value?: string;
    children?: React.ReactNode;
}

export const InfoBox = ({
    icon: Icon,
    color,
    label,
    value,
    children
}: InfoBoxProps) => {
    return (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center gap-1.5">
                {Icon && (
                    <Icon
                        size={16}
                        strokeWidth={2.5}
                        className={color}
                    />
                )}
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {label}
                </p>
            </div>

            <p className="mt-1.5 text-[15px] truncate font-medium text-slate-700">
                {children || value}
            </p>
        </div>
    );
}

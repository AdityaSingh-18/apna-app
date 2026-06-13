type PageHeaderProps = {
    eyebrow: string;
    title: string;
    description: string;
};

export const PageHeader = ({
    eyebrow,
    title,
    description,
}: PageHeaderProps) => {
    return (
        <div className="mb-6">
            <p className="text-xs font-black uppercase tracking-[2px] text-orange-500">
                {eyebrow}
            </p>
            <h2 className="text-3xl font-bold text-slate-900 mt-2">
                {title}
            </h2>

            <p className="max-w-3xl text-sm text-slate-500 mt-1 leading-5">
                {description}
            </p>
        </div>
    );
}

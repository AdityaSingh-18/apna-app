export function DashboardHeader() {
    return (
        <div className="relative z-10 flex flex-col mb-6 gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
                <p className="text-xs font-black uppercase tracking-[2px] text-orange-500">
                    Admin Command Center
                </p>

                <h1 className="mt-3 text-3xl font-black text-slate-900 md:text-4xl">
                    Dashboard Overview
                </h1>

                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
                    Monitor voters, booths, public sentiment, campaign activity and urgent field updates from one place.
                </p>
            </div>
        </div>
    );
}

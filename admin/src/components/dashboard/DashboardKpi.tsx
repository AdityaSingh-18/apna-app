import { dashboardKpis } from '../../data/dashboardData';
import { StatCard } from '../../components/ui/StatCard';

export function DashboardKpi() {
    return (
        <section className="space-y-7">
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {dashboardKpis.map(kpi => (
                    <StatCard
                        key={kpi.title}
                        {...kpi}
                    />
                ))}
            </div>
        </section>
    );
}

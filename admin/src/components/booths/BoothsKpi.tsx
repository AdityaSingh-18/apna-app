import {
    AlertTriangle,
    CheckCircle2,
    Landmark,
    TrendingUp,
} from 'lucide-react';

import { StatCard } from '../../components/ui/StatCard';
import type { Booth } from '../../types/booths';

type BoothsKpiProps = {
    booths: Booth[];
};

export function BoothsKpi({
    booths,
}: BoothsKpiProps) {
    const activeBooths = booths.filter(booth => booth.status === 'Active').length;
    const criticalBooths = booths.filter(
        booth => booth.status === 'Critical'
    ).length;

    const averageTurnout =
        booths.length > 0
            ? Math.round(
                  booths.reduce(
                      (total, booth) => total + getTurnoutPercentage(booth),
                      0
                  ) / booths.length
              )
            : 0;

    return (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
                title="Total Booths"
                value={String(booths.length)}
                subtext="Booths under tracking"
                icon={Landmark}
                iconClassName="text-blue-600"
            />

            <StatCard
                title="Active Booths"
                value={String(activeBooths)}
                subtext="Status marked active"
                icon={CheckCircle2}
                iconClassName="text-emerald-600"
            />

            <StatCard
                title="Critical Booths"
                value={String(criticalBooths)}
                subtext="Urgent booth attention"
                icon={AlertTriangle}
                iconClassName="text-red-600"
            />

            <StatCard
                title="Avg. Turnout"
                value={`${averageTurnout}%`}
                subtext="Average voted count"
                icon={TrendingUp}
                iconClassName="text-amber-600"
            />
        </section>
    );
}

function getTurnoutPercentage(booth: Booth) {
    if (booth.totalVoters <= 0) {
        return 0;
    }

    return Math.round((booth.votedCount / booth.totalVoters) * 100);
}

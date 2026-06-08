import { AlertTriangle, Target, TrendingUp, Vote } from 'lucide-react';

import { StatCard } from '../../components/ui/StatCard';
import type {
    KeyStrategy,
    MajorIssue,
    SocialAnalytics,
    VoteRegion,
} from '../../types/warRoom';

type WarRoomKpiProps = {
    socialAnalytics: SocialAnalytics[];
    issues: MajorIssue[];
    strategies: KeyStrategy[];
    voteRegions: VoteRegion[];
};

export function WarRoomKpi({
    issues,
    strategies,
    voteRegions,
}: WarRoomKpiProps) {
    const highestIssue = Math.max(...issues.map(issue => issue.percentage));

    const activeStrategies = strategies.filter(
        strategy => strategy.status === 'Active'
    ).length;

    const averageStrategyProgress = Math.round(
        strategies.reduce((total, strategy) => total + strategy.progress, 0) /
            strategies.length
    );

    const averageVoteShare = Math.round(
        voteRegions.reduce(
            (total, region) => total + region.candidatePercentage,
            0
        ) / voteRegions.length
    );

    return (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <StatCard
                title="Top Issue"
                value={`${highestIssue}%`}
                subtext="Highest issue score"
                icon={AlertTriangle}
                iconClassName="text-red-600"
            />

            <StatCard
                title="Strategies"
                value={String(activeStrategies)}
                subtext="Active strategies"
                icon={Target}
                iconClassName="text-emerald-600"
            />

            <StatCard
                title="Progress"
                value={`${averageStrategyProgress}%`}
                subtext="Avg. strategy progress"
                icon={TrendingUp}
                iconClassName="text-amber-600"
            />

            <StatCard
                title="Vote Share"
                value={`${averageVoteShare}%`}
                subtext="Avg. regional support"
                icon={Vote}
                iconClassName="text-indigo-600"
            />
        </section>
    );
}

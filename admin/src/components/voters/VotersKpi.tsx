import {
    BadgeCheck,
    Mars,
    UsersRound,
    Venus,
} from 'lucide-react';

import { StatCard } from '../../components/ui/StatCard';
import type { Voter } from '../../types/voters';

type VotersKpiProps = {
    voters: Voter[];
};

export function VotersKpi({
    voters,
}: VotersKpiProps) {
    const maleCount = voters.filter(voter => voter.gender === 'M').length;
    const femaleCount = voters.filter(voter => voter.gender === 'F').length;
    const largestCategory = getLargestCategory(voters);

    return (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
                title="Total Voters"
                value={String(voters.length)}
                subtext="Current voters count"
                icon={UsersRound}
                iconClassName="text-indigo-600"
            />

            <StatCard
                title="Male Voters"
                value={String(maleCount)}
                subtext="Total male voters"
                icon={Mars}
                iconClassName="text-blue-600"
            />

            <StatCard
                title="Female Voters"
                value={String(femaleCount)}
                subtext="Total female voters"
                icon={Venus}
                iconClassName="text-pink-600"
            />

            <StatCard
                title="Largest Category"
                value={largestCategory}
                subtext="Most common category"
                icon={BadgeCheck}
                iconClassName="text-green-600"
            />
        </section>
    );
}

function getLargestCategory(voters: Voter[]) {
    const counts = voters.reduce<Record<string, number>>((result, voter) => {
        result[voter.category] = (result[voter.category] || 0) + 1;

        return result;
    }, {});

    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '-';
}

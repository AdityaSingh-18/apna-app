import { useState } from 'react';

import { motion } from 'framer-motion';
import { fadeUpAnimation, staggerAnimation } from '@/lib/animation';

import { 
    AlertTriangle, 
    Target, 
    TrendingUp, 
    Vote 
} from 'lucide-react';

import { PageHeader } from '@/components/ui/PageHeader';
import { KpiCard } from '@/components/ui/KpiCard';
import { KeyStrategiesManager } from '@/components/war-room/KeyStrategiesManager';
import { MajorIssuesManager } from '@/components/war-room/MajorIssuesManager';

import {
    keyStrategies,
    majorIssues,
    voteRegions,
} from '@/data/warRoomData';

export function WarRoom() {
    const [highestIssue, setHighestIssue] = useState(
        Math.max(...majorIssues.map(issue => issue.percentage))
    );

    const [strategyStats, setStrategyStats] = useState({
        activeStrategies: keyStrategies.filter(
            strategy => strategy.status === 'Active'
        ).length,
        averageStrategyProgress: Math.round(
            keyStrategies.reduce(
                (total, strategy) => total + strategy.progress,
                0
            ) / keyStrategies.length
        ),
    });

    const averageVoteShare = Math.round(
        voteRegions.reduce(
            (total, region) => total + region.candidatePercentage,
            0
        ) / voteRegions.length
    );

    const WarRoomKpiData = [
        {
            title: 'Top Issue',
            value: `${highestIssue}%`,
            subtext: 'Highest issue score',
            icon: AlertTriangle,
            textColor: 'text-red-600',
            borderColor: 'border-red-500',
        },
        {
            title: 'Strategies',
            value: String(strategyStats.activeStrategies),
            subtext: 'Active strategies',
            icon: Target,
            textColor: 'text-emerald-600',
            borderColor: 'border-emerald-500',
        },
        {
            title: 'Progress',
            value: `${strategyStats.averageStrategyProgress}%`,
            subtext: 'Avg. strategy progress',
            icon: TrendingUp,
            textColor: 'text-amber-600',
            borderColor: 'border-amber-500',
        },
        {
            title: 'Vote Share',
            value: `${averageVoteShare}%`,
            subtext: 'Avg. regional support',
            icon: Vote,
            textColor: 'text-indigo-600',
            borderColor: 'border-indigo-500',
        },
    ];

    return (
        <motion.div
            variants={staggerAnimation}
            initial="hidden"
            animate="show"
            className="space-y-12"
        >
            <motion.div variants={fadeUpAnimation}>
                <PageHeader 
                    eyebrow="Strategy Control Center"
                    title="War Room"
                    description="Review major issues, organize campaign priorities, and monitor strategy progress."
                />
                <KpiCard kpiData={WarRoomKpiData}/>
            </motion.div>

            <motion.section variants={fadeUpAnimation}>
                <MajorIssuesManager onHighestIssueChange={setHighestIssue} />
            </motion.section>

            <motion.section variants={fadeUpAnimation}>
                <KeyStrategiesManager onStrategyStatsChange={setStrategyStats} />
            </motion.section>
        </motion.div>
    );
}

import { motion } from 'framer-motion';
import {
    staggerAnimation,
    fadeUpAnimation,
} from '@/lib/animation';

import { PageHeader } from '@/components/ui/PageHeader';
import { StatsCard } from '@/components/ui/StatsCard';
import { VoterAnalytics } from '@/components/global/dashboard/VoterAnalytics';
import { BoothMonitoring } from '@/components/global/dashboard/BoothMonitoring';
import { IssuesAndStrategies } from '@/components/global/dashboard/IssuesAndStrategies';
import { SentimentOverview } from '@/components/global/dashboard/SentimentOverview';

import { useDashboard } from '@/hooks/global/useDashboard';

export const Dashboard = () => {
    const {
        loading,
        stats,

        votersCategoryData,
        turnoutByRegionData,

        issues,
        strategies,

        boothStatusData,
        boothPerformanceData,
        criticalBoothsData,

        sentimentData,
        trendingTopicsData,
    } = useDashboard();

    return (
        <motion.div
            variants={staggerAnimation}
            initial="hidden"
            animate="show"
            className="space-y-12 mb-10"
        >
            <motion.div variants={fadeUpAnimation}>
                <PageHeader
                    eyebrow="Admin Command Center"
                    title="Dashboard Overview"
                    description="Monitor voters, booths, public sentiment, campaign activity and urgent field updates from one place."
                />

                <StatsCard
                    statsData={stats}
                    loading={loading}
                />
            </motion.div>

            <motion.div variants={fadeUpAnimation}>
                <VoterAnalytics
                    votersCategoryData={votersCategoryData}
                    turnoutByRegionData={turnoutByRegionData}
                />
            </motion.div>

            <motion.div variants={fadeUpAnimation}>
                <IssuesAndStrategies 
                    issues={issues}
                    strategies={strategies}
                />
            </motion.div>

            <motion.div variants={fadeUpAnimation}>
                <BoothMonitoring 
                    boothStatusData={boothStatusData}
                    boothPerformanceData={boothPerformanceData}
                    criticalBoothsData={criticalBoothsData}
                />
            </motion.div>

            <motion.div variants={fadeUpAnimation}>
                <SentimentOverview 
                    sentimentData={sentimentData}
                    trendingTopicsData={trendingTopicsData}
                />
            </motion.div>
        </motion.div>
    );
};

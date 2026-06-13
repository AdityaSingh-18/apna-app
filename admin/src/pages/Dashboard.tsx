import { motion } from 'framer-motion';
import { staggerAnimation, fadeUpAnimation } from '../lib/animation'

import { PageHeader } from '@/components/ui/PageHeader';
import { KpiCard } from '@/components/ui/KpiCard';
import { VoterAnalytics } from '@/components/dashboard/VoterAnalytics';
import { BoothMonitoring } from '@/components/dashboard/BoothMonitoring';
import { IssuesAndStrategies } from '@/components/dashboard/IssuesAndStrategies';
import { SentimentOverview } from '@/components/dashboard/SentimentOverview';

import { dashboardKpiData } from '@/data/dashboardData';

export const Dashboard = () => {
    return (
        <motion.div
            variants={staggerAnimation}
            initial="hidden"
            animate="show"
            className="space-y-12"
        >
            <motion.div variants={fadeUpAnimation}>
                <PageHeader 
                    eyebrow="Admin Command Center"
                    title="Dashboard Overview"
                    description="Monitor voters, booths, public sentiment, campaign activity and urgent field updates from one place."
                />
                <KpiCard KpiData={dashboardKpiData}/>
            </motion.div>

            <motion.div variants={fadeUpAnimation}>
                <VoterAnalytics />
            </motion.div>

            <motion.div variants={fadeUpAnimation}>
                <IssuesAndStrategies />
            </motion.div>

            <motion.div variants={fadeUpAnimation}>
                <BoothMonitoring />
            </motion.div>

            <motion.div variants={fadeUpAnimation}>
                <SentimentOverview />
            </motion.div>
        </motion.div>
    );
}

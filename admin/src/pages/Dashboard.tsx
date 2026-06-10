import { motion, type Variants } from 'framer-motion';

import { BoothMonitoring } from '@/components/dashboard/BoothMonitoring';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { IssuesAndStrategies } from '@/components/dashboard/IssuesAndStrategies';
import { DashboardKpi } from '@/components/dashboard/DashboardKpi';
import { SentimentOverview } from '@/components/dashboard/SentimentOverview';
import { VoterAnalytics } from '@/components/dashboard/VoterAnalytics';

const containerAnimation: Variants = {
    hidden: {
        opacity: 0,
    },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
        },
    },
};

const itemAnimation: Variants = {
    hidden: {
        opacity: 0,
        y: 16,
    },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.35,
            ease: 'easeOut',
        },
    },
};

export function Dashboard() {
    return (
        <motion.div
            variants={containerAnimation}
            initial="hidden"
            animate="show"
            className="space-y-10"
        >
            <motion.div variants={itemAnimation}>
                <DashboardHeader />
                <DashboardKpi />
            </motion.div>

            <motion.div variants={itemAnimation}>
                <VoterAnalytics />
            </motion.div>

            <motion.div variants={itemAnimation}>
                <BoothMonitoring />
            </motion.div>

            <motion.div variants={itemAnimation}>
                <IssuesAndStrategies />
            </motion.div>

            <motion.div variants={itemAnimation}>
                <SentimentOverview />
            </motion.div>
        </motion.div>
    );
}

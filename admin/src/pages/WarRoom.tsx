import { motion } from 'framer-motion';
import { fadeUpAnimation, staggerAnimation } from '@/lib/animation';

import { PageHeader } from '@/components/ui/PageHeader';
import { StatsCard } from '@/components/ui/StatsCard';
import { KeyStrategiesManager } from '@/components/war-room/KeyStrategiesManager';
import { MajorIssuesManager } from '@/components/war-room/MajorIssuesManager';

import { useWarRoom } from '@/hooks/useWarRoom';

export const WarRoom = () => {
    const {
        stats,
        loading,

        issues,
        createIssue,
        updateIssue,
        deleteIssue,
        
        strategies,
        createStrategy,
        updateStrategy,
        deleteStrategy,
    } = useWarRoom();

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

                <StatsCard statsData={stats} loading={loading} />
            </motion.div>

            <motion.section variants={fadeUpAnimation}>
                <MajorIssuesManager
                    issues={issues}
                    loading={loading}
                    onCreateIssue={createIssue}
                    onUpdateIssue={updateIssue}
                    onDeleteIssue={deleteIssue}
                />
            </motion.section>

            <motion.section variants={fadeUpAnimation}>
                <KeyStrategiesManager
                    strategies={strategies}
                    loading={loading}
                    onCreateStrategy={createStrategy}
                    onUpdateStrategy={updateStrategy}
                    onDeleteStrategy={deleteStrategy}
                />
            </motion.section>
            
        </motion.div>
    );
};

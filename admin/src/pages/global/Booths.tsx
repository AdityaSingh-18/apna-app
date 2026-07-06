import { useState } from 'react';

import { motion } from 'framer-motion';

import { useBooths } from '@/hooks/global/useBooths';

import { DeleteModal } from '@/components/ui/DeleteModal';
import { BoothFormModal } from '@/components/global/booths/BoothFormModal';
import { BoothsCards } from '@/components/global/booths/BoothsCards';
import { BoothsCharts } from '@/components/global/booths/BoothsCharts';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatsCard } from '@/components/ui/StatsCard';
import { fadeUpAnimation, staggerAnimation } from '@/lib/animation';

import type {
    Booth,
    BoothFormModalState,
} from '@/types/booths';
import type { DeleteModalState } from '@/types/index';

export const Booths = () => {
    const {
        loading,
        stats,

        booths,
        charts,

        page,
        found,
        total,
        totalPages,
        setPage,

        searchInput,
        setSearchInput,

        status,
        setStatus,

        performance,
        setPerformance,

        minTurnout,
        setMinTurnout,

        maxTurnout,
        setMaxTurnout,

        createBooth,
        updateBooth,
        deleteBooth,
    } = useBooths();

    const [formModal, setFormModal] = useState<BoothFormModalState>(null);
    const [deleteModal, setDeleteModal] = useState<DeleteModalState>(null);

    async function handleSaveBooth(booth: Booth) {
        try{
            if (formModal?.mode === 'edit' && booth.id) {
                await updateBooth(booth.id, booth);
            } 
            else {
                await createBooth(booth);
            }
        }
        catch (err) {
            console.error(
                "Save voter failed",
                err
            );
        }

        setFormModal(null);
    }

    async function handleDeleteBooth() {
        if (!deleteModal)   return;

        try{
            await deleteBooth(deleteModal.id);
        }
        catch (err) {
            console.error("Delete booth failed", err);
        }
            
        setDeleteModal(null);
    }

    return (
        <>
            <motion.div
                variants={staggerAnimation}
                initial="hidden"
                animate="show"
                className="space-y-12 mb-10"
            >
                <motion.div variants={fadeUpAnimation}>
                    <PageHeader
                        eyebrow="Booth Operations"
                        title="Booth Center"
                        description="Booth records, turnout, performance and status tracking."
                    />

                    <StatsCard 
                        statsData={stats} 
                        loading={loading} 
                    />
                </motion.div>

                <motion.section variants={fadeUpAnimation}>
                    <BoothsCards
                        booths={booths}
                        
                        page={page}
                        found={found}
                        total={total}
                        totalPages={totalPages}
                        setPage={setPage}

                        searchQuery={searchInput}
                        onSearchChange={setSearchInput}

                        status={status}
                        setStatus={setStatus}

                        performance={performance}
                        setPerformance={setPerformance}

                        minTurnout={minTurnout}
                        setMinTurnout={setMinTurnout}

                        maxTurnout={maxTurnout}
                        setMaxTurnout={setMaxTurnout}

                        onAddBooth={() =>
                            setFormModal({ 
                                mode: 'add' 
                            })
                        }
                        onEdit={booth =>
                            setFormModal({
                                mode: 'edit',
                                booth,
                            })
                        }
                        onDelete={booth =>
                            setDeleteModal({
                                id: booth.id,
                                title: booth.boothNumber,
                            })
                        }
                    />
                </motion.section>

                <motion.section variants={fadeUpAnimation}>
                    <BoothsCharts 
                        statusData={charts.statusData}
                        performanceData={charts.performanceData}
                        regionTurnoutData={charts.regionTurnoutData} 
                    />
                </motion.section>
            </motion.div>

            <BoothFormModal
                modal={formModal}
                onClose={() => setFormModal(null)}
                onSave={handleSaveBooth}
            />

            <DeleteModal
                modal={deleteModal}
                itemType="Booth"
                onClose={() => setDeleteModal(null)}
                onDelete={handleDeleteBooth}
            />
        </>
    );
}

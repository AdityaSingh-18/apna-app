import { useState } from 'react';

import { motion } from 'framer-motion';
import {
    AlertTriangle,
    CheckCircle2,
    Landmark,
    TrendingUp,
} from 'lucide-react';

import { boothsData } from '@/data/boothsData';
import { DeleteModal } from '@/components/ui/DeleteModal';
import { BoothFormModal } from '@/components/booths/BoothFormModal';
import { BoothsCards } from '@/components/booths/BoothsCards';
import { BoothsCharts } from '@/components/booths/BoothsCharts';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatsCard } from '@/components/ui/StatsCard';
import { fadeUpAnimation, staggerAnimation } from '@/lib/animation';

import type {
    Booth,
    BoothFormModalState,
} from '../types/booths';
import type { DeleteModalState } from '../types/index';

export function Booths() {
    const [booths, setBooths] = useState<Booth[]>(boothsData);
    const [chartBooths, setChartBooths] = useState<Booth[]>(boothsData);
    const [formModal, setFormModal] = useState<BoothFormModalState>(null);
    const [deleteModal, setDeleteModal] = useState<DeleteModalState>(null);

    const activeBooths = booths.filter(
        booth => booth.status === 'Active'
    ).length;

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

    function handleSaveBooth(booth: Booth) {
        if (formModal?.mode === 'edit') {
            setBooths(current =>
                current.map(item => (item.id === booth.id ? booth : item))
            );
        } else {
            setBooths(current => [
                {
                    ...booth,
                    id: Date.now(),
                },
                ...current,
            ]);
        }

        setFormModal(null);
    }

    function handleDeleteBooth() {
        if (!deleteModal) {
            return;
        }

        setBooths(current =>
            current.filter(booth => booth.id !== deleteModal.id)
        );

        setDeleteModal(null);
    }

    const BoothKpiData = [
        {
            title: 'Total Booths',
            value: String(booths.length),
            subtext: 'Booths under tracking',
            icon: Landmark,
            textColor: 'text-blue-600',
            borderColor: 'border-blue-500',
        },
        {
            title: 'Active Booths',
            value: String(activeBooths),
            subtext: 'Status marked active',
            icon: CheckCircle2,
            textColor: 'text-emerald-600',
            borderColor: 'border-emerald-500',
        },
        {
            title: 'Critical Booths',
            value: String(criticalBooths),
            subtext: 'Urgent booth attention',
            icon: AlertTriangle,
            textColor: 'text-red-600',
            borderColor: 'border-red-500',
        },
        {
            title: 'Avg. Turnout',
            value: `${averageTurnout}%`,
            subtext: 'Average voted count',
            icon: TrendingUp,
            textColor: 'text-amber-600',
            borderColor: 'border-amber-500',
        },
    ];

    return (
        <>
            <motion.div
                variants={staggerAnimation}
                initial="hidden"
                animate="show"
                className="space-y-12"
            >
                <motion.div variants={fadeUpAnimation}>
                    <PageHeader
                        eyebrow="Booth Operations"
                        title="Booth Center"
                        description="Booth records, turnout, performance and status tracking."
                    />

                    <StatsCard statsData={BoothKpiData} />
                </motion.div>

                <motion.section variants={fadeUpAnimation}>
                    <BoothsCards
                        booths={booths}
                        onFilteredBoothsChange={setChartBooths}
                        onAddBooth={() =>
                            setFormModal({
                                mode: 'add',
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
                    <BoothsCharts booths={chartBooths} />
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

function getTurnoutPercentage(booth: Booth) {
    if (booth.totalVoters <= 0) {
        return 0;
    }

    return Math.round((booth.votedCount / booth.totalVoters) * 100);
}

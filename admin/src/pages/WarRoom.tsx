import { useState } from 'react';
import { motion } from 'framer-motion';

import {
    candidateProfile,
    keyStrategies,
    majorIssues,
    socialAnalytics,
    voteRegions,
} from '@/data/warRoomData';
import { CandidateProfileManager } from '@/components/war-room/CandidateProfileManager';
import { KeyStrategiesManager } from '@/components/war-room/KeyStrategiesManager';
import { MajorIssuesManager } from '@/components/war-room/MajorIssuesManager';
import { SocialAnalyticsManager } from '@/components/war-room/SocialAnalyticsManager';
import { VoteDistributionChart } from '@/components/war-room/VoteDistributionChart';
import { WarRoomDeleteModal } from '@/components/war-room/WarRoomDeleteModal';
import { WarRoomFormModal } from '@/components/war-room/WarRoomFormModal';
import { WarRoomKpi } from '@/components/war-room/WarRoomKpi';
import type {
    CandidateProfile,
    KeyStrategy,
    MajorIssue,
    SocialAnalytics,
    WarRoomDeleteModalState,
    WarRoomFormModalState,
} from '../types/warRoom';

const sectionAnimation = {
    hidden: {
        opacity: 0,
        y: 14,
    },
    show: {
        opacity: 1,
        y: 0,
    },
};

export function WarRoom() {
    const [profile, setProfile] = useState<CandidateProfile>(candidateProfile);
    const [socials, setSocials] = useState<SocialAnalytics[]>(socialAnalytics);
    const [issues, setIssues] = useState<MajorIssue[]>(majorIssues);
    const [strategies, setStrategies] = useState<KeyStrategy[]>(keyStrategies);
    const [formModal, setFormModal] = useState<WarRoomFormModalState>(null);
    const [deleteModal, setDeleteModal] = useState<WarRoomDeleteModalState>(null);

    function handleSaveSocial(item: SocialAnalytics) {
        if (formModal?.type === 'social' && formModal.mode === 'edit') {
            setSocials(current =>
                current.map(social => (social.id === item.id ? item : social))
            );
        } else {
            setSocials(current => [
                ...current,
                {
                    ...item,
                    id: Date.now(),
                },
            ]);
        }

        setFormModal(null);
    }

    function handleSaveIssue(item: MajorIssue) {
        if (formModal?.type === 'issue' && formModal.mode === 'edit') {
            setIssues(current =>
                current.map(issue => (issue.id === item.id ? item : issue))
            );
        } else {
            setIssues(current => [
                ...current,
                {
                    ...item,
                    id: Date.now(),
                },
            ]);
        }

        setFormModal(null);
    }

    function handleSaveStrategy(item: KeyStrategy) {
        if (formModal?.type === 'strategy' && formModal.mode === 'edit') {
            setStrategies(current =>
                current.map(strategy =>
                    strategy.id === item.id ? item : strategy
                )
            );
        } else {
            setStrategies(current => [
                ...current,
                {
                    ...item,
                    id: Date.now(),
                },
            ]);
        }

        setFormModal(null);
    }

    function handleDelete() {
        if (!deleteModal) {
            return;
        }

        if (deleteModal.entity === 'social') {
            setSocials(current =>
                current.filter(item => item.id !== deleteModal.id)
            );
        }

        if (deleteModal.entity === 'issue') {
            setIssues(current =>
                current.filter(item => item.id !== deleteModal.id)
            );
        }

        if (deleteModal.entity === 'strategy') {
            setStrategies(current =>
                current.filter(item => item.id !== deleteModal.id)
            );
        }

        setDeleteModal(null);
    }

    return (
        <>
            <div className="space-y-4">
                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={sectionAnimation}
                    transition={{
                        duration: 0.35,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex flex-col gap-1"
                >
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                        War Room
                    </h1>

                    <p className="text-sm text-slate-500">
                        Profile, social analytics, vote distribution, issues and strategies.
                    </p>
                </motion.div>

                <motion.section
                    initial="hidden"
                    animate="show"
                    variants={sectionAnimation}
                    transition={{
                        delay: 0.08,
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                >
                    <WarRoomKpi
                        socialAnalytics={socials}
                        issues={issues}
                        strategies={strategies}
                        voteRegions={voteRegions}
                    />
                </motion.section>

                <motion.section
                    initial="hidden"
                    animate="show"
                    variants={sectionAnimation}
                    transition={{
                        delay: 0.18,
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="grid min-w-0 gap-6 xl:grid-cols-[0.9fr_1.1fr]"
                >
                    <div className="min-w-0">
                        <CandidateProfileManager
                            profile={profile}
                            onEdit={() => setFormModal({ type: 'profile' })}
                        />
                    </div>

                    <div className="min-w-0">
                        <SocialAnalyticsManager
                            data={socials}
                            onAdd={() =>
                                setFormModal({
                                    type: 'social',
                                    mode: 'add',
                                })
                            }
                            onEdit={item =>
                                setFormModal({
                                    type: 'social',
                                    mode: 'edit',
                                    item,
                                })
                            }
                            onDelete={item =>
                                setDeleteModal({
                                    entity: 'social',
                                    id: item.id,
                                    title: item.platform,
                                })
                            }
                        />
                    </div>
                </motion.section>

                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={sectionAnimation}
                    transition={{
                        delay: 0.28,
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="min-w-0"
                >
                    <VoteDistributionChart
                        voteRegions={voteRegions}
                        socialAnalytics={socials}
                    />
                </motion.div>

                <motion.section
                    initial="hidden"
                    animate="show"
                    variants={sectionAnimation}
                    transition={{
                        delay: 0.38,
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="grid min-w-0 gap-6 xl:grid-cols-2"
                >
                    <div className="min-w-0">
                        <MajorIssuesManager
                            issues={issues}
                            onAdd={() =>
                                setFormModal({
                                    type: 'issue',
                                    mode: 'add',
                                })
                            }
                            onEdit={item =>
                                setFormModal({
                                    type: 'issue',
                                    mode: 'edit',
                                    item,
                                })
                            }
                            onDelete={item =>
                                setDeleteModal({
                                    entity: 'issue',
                                    id: item.id,
                                    title: item.title,
                                })
                            }
                        />
                    </div>

                    <div className="min-w-0">
                        <KeyStrategiesManager
                            strategies={strategies}
                            onAdd={() =>
                                setFormModal({
                                    type: 'strategy',
                                    mode: 'add',
                                })
                            }
                            onEdit={item =>
                                setFormModal({
                                    type: 'strategy',
                                    mode: 'edit',
                                    item,
                                })
                            }
                            onDelete={item =>
                                setDeleteModal({
                                    entity: 'strategy',
                                    id: item.id,
                                    title: item.title,
                                })
                            }
                        />
                    </div>
                </motion.section>
            </div>

            <WarRoomFormModal
                modal={formModal}
                profile={profile}
                onClose={() => setFormModal(null)}
                onSaveProfile={updatedProfile => {
                    setProfile(updatedProfile);
                    setFormModal(null);
                }}
                onSaveSocial={handleSaveSocial}
                onSaveIssue={handleSaveIssue}
                onSaveStrategy={handleSaveStrategy}
            />

            <WarRoomDeleteModal
                modal={deleteModal}
                onClose={() => setDeleteModal(null)}
                onDelete={handleDelete}
            />
        </>
    );
}

import { useState } from 'react';
import { motion, type Variants } from 'framer-motion';

import {
    adminProfileSettings,
} from '@/data/settingsData';
import { SettingsFormModal } from '@/components/settings/SettingsFormModal';
import { SettingsProfileCard } from '@/components/settings/SettingsProfileCard';
import type {
    AdminProfileSettings,
    SettingsFormModalState,
} from '../types/settings';

const sectionAnimation: Variants = {
    hidden: {
        opacity: 0,
        y: 14,
    },
    show: {
        opacity: 1,
        y: 0,
    },
};

export function Settings() {
    const [profile, setProfile] =
        useState<AdminProfileSettings>(adminProfileSettings);
    const [modal, setModal] = useState<SettingsFormModalState>(null);

    return (
        <>
            <div className="space-y-6">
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
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Settings
                    </h1>

                    <p className="text-sm text-slate-500">
                        Manage admin account, app configuration, alerts and security.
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
                    className="grid gap-6 xl:grid-cols-2"
                >
                    <SettingsProfileCard
                        profile={profile}
                        onEdit={() =>
                            setModal({
                                type: 'profile',
                            })
                        }
                    />
                </motion.section>
            </div>

            <SettingsFormModal
                modal={modal}
                profile={profile}
                onClose={() => setModal(null)}
                onSaveProfile={updatedProfile => {
                    setProfile(updatedProfile);
                    setModal(null);
                }}
            />
        </>
    );
}

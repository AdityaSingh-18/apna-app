import { useState } from 'react';
import { motion } from 'framer-motion';

import { adminProfileSettings } from '@/data/settingsData';
import { SettingsFormModal } from '@/components/settings/SettingsFormModal';
import { SettingsProfileCard } from '@/components/settings/SettingsProfileCard';

import { fadeUpAnimation } from '@/lib/animation';
import type {
    AdminProfileSettings,
    SettingsFormModalState,
} from '../types/settings';

export const Settings = () => {
    const [profile, setProfile] = useState<AdminProfileSettings>(adminProfileSettings);
    const [modal, setModal] = useState<SettingsFormModalState>(null);

    return (
        <>
            <div className="space-y-6">
                <motion.div
                    variants={fadeUpAnimation}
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
                    variants={fadeUpAnimation}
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

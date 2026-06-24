import { useState } from 'react';
import { motion } from 'framer-motion';

import { useProfile } from '@/hooks/useProfile';
import { showError, showSuccess } from '@/lib/toast';
import { removeProfileImage, updateProfileImage } from '@/api/profileApi';

import { SettingsFormModal } from '@/components/settings/SettingsFormModal';
import { SettingsProfileCard } from '@/components/settings/SettingsProfileCard';

import { fadeUpAnimation } from '@/lib/animation';

import type {
    SettingsFormModalState,
} from '@/types/settings';

export const Settings = () => {
    const {
        profile,
        setProfile,
        loading,
    } = useProfile();

    const [modal, setModal] = useState<SettingsFormModalState>(null);

    if (loading || !profile) {
        return (
            <div className="flex min-h-[400px] items-center justify-center">
                <p className="text-sm font-medium text-slate-500 animate-pulse">
                    Loading profile...
                </p>
            </div>
        );
    }

    const handleProfileImageChange = async (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const image = event.target.files?.[0];

        if (!image) return;

        if (!image.type.startsWith('image/')) {
            showError('Please select a valid image');
            return;
        }

        if (image.size > 5 * 1024 * 1024) {
            showError('Image must be less than 5MB');
            return;
        }

        try {
            const res = await updateProfileImage(image);

            setProfile(prev =>
                prev
                    ? {
                        ...prev,
                        profileImage: res.result.profileImage,
                    }
                    : prev
            );

            showSuccess('Profile image updated');
        }
        catch (err: any) {
            showError(err?.response?.data?.message ?? 'Failed to update profile image');
        }
    };

    const handleRemoveProfileImage = async () => {
        try {
            await removeProfileImage();

            setProfile(prev =>
                prev
                    ? {
                        ...prev,
                        profileImage: null,
                    }
                    : prev
            );

            showSuccess('Profile image removed');
        }
        catch (err: any) {
            showError(err?.response?.data?.message ?? 'Failed to remove profile image');
        }
    };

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
                        Manage your profile information and account settings.
                    </p>
                </motion.div>

                <motion.section
                    variants={fadeUpAnimation}
                    className="grid gap-6"
                >
                    <SettingsProfileCard
                        profile={profile}
                        onEdit={() =>
                            setModal({
                                type: 'profile',
                            })
                        }
                        onProfileImageChange={handleProfileImageChange}
                        onRemoveProfileImage={handleRemoveProfileImage}
                    />
                </motion.section>
            </div>

            <SettingsFormModal
                modal={modal}
                profile={profile}
                onClose={() => setModal(null)}
                onSaveProfile={(updatedProfile) => {
                    setProfile(updatedProfile);
                    setModal(null);
                }}
            />
        </>
    );
};
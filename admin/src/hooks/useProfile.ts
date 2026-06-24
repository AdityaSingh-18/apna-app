import { useEffect, useState } from 'react';

import { getProfile } from '@/api/profileApi';

import type { AdminProfileSettings } from '@/types/settings';

export const useProfile = () => {
    const [profile, setProfile] = useState<AdminProfileSettings | null>(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProfile();
    }, []);

    async function loadProfile() {
        try {
            const res = await getProfile();

            const data = res.result;
            setProfile({
                id: data.id,
                name: data.name,
                email: data.email,
                role: data.role,
                phoneNumber: data.phoneNumber,
                profileImage: data.profileImage,
                createdAt: data.createdAt,
            });
        }
        catch (err) {
            console.error(err);
        }
        finally {
            setLoading(false);
        }
    }

    return {
        profile,
        setProfile,
        loading,
    };
};

import { useEffect, useState } from 'react';

import { getProfile } from '@/api/profileApi';

import { useProfileStore } from '@/store/profileStore';

export const useProfile = () => {
    const profile = useProfileStore(state => state.profile);
    const setProfile = useProfileStore(state => state.setProfile);
    const updateProfile = useProfileStore(state => state.updateProfile);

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
                phoneNumber: data.phoneNumber,
                role: data.role,
                status: data.status,
                profileImage: data.profileImage,
                createdAt: data.createdAt,
            });
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    return {
        profile,
        loading,
        setProfile,
        updateProfile,
        reloadProfile: loadProfile,
    };
};

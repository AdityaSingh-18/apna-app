import { create } from 'zustand';

import type { Admin } from '@/types/admins';

type ProfileStore = {
    profile: Admin | null;

    setProfile: (
        profile: Admin | null
    ) => void;

    updateProfile: (
        updates: Partial<Admin>
    ) => void;
};

export const useProfileStore = create<ProfileStore>((set) => ({
    profile: null,

    setProfile: (profile) =>
        set({
            profile,
        }),

    updateProfile: (updates) =>
        set((state) => {
            if (!state.profile) return state;

            return {
                profile: {
                    ...state.profile,
                    ...updates,
                },
            };
        }),
}));

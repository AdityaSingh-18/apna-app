export type AdminProfileSettings = {
    id: number;
    name: string;
    email: string;
    phoneNumber: string;
    role: string;
    profileImage?: string | null;
    createdAt: string;
};

export type SettingsFormModalState = {
    type: 'profile';
} | null;

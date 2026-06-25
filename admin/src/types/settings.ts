export type AdminRole = 'super_admin' | 'admin';

export type AdminStatus = 'active' | 'inactive';

export type Admin = {
    id: number;
    name: string;
    email: string;
    phoneNumber: string;
    role: AdminRole;
    status: AdminStatus;
    profileImage: string | null;
    createdAt: string;
};

export type SettingsFormModalState = {
    type: 'profile';
} | null;

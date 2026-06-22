export type AdminRole = 'super_admin' | 'admin';

export type AdminStatus = 'active' | 'inactive';

export type Admin = {
    id: number;
    userName: string;
    email: string;
    role: AdminRole;
    status: AdminStatus;
    profileImage?: string | null;
    createdAt: string;
};

export type AddAdmin = {
    id: number;
    email: string;
    createdAt: string;
};

export type AdminFormModalState = {
    mode: 'edit';
    admin: Admin;
} | null;

export type AddAdminModalState = {
    mode: 'invite';
} | null;
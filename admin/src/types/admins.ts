export type PendingAdmin = {
    id: number;
    email: string;
    createdAt: string;
};

export type PendingAdminModalState = {
    mode: 'add';
} | {
    mode: 'edit';
    admin: PendingAdmin;
};

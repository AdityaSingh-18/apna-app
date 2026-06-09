export type AdminProfileSettings = {
    name: string;
    email: string;
    role: string;
    phone: string;
};

export type SettingsFormModalState =
    {
        type: 'profile';
    }
    | null;

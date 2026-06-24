import { useState } from 'react';

import { Modal } from '@/components/ui/Modal';
import { Input } from '../ui/Input';
import { ModalActions } from '../ui/ModalActions';

import type {
    AdminProfileSettings,
    SettingsFormModalState,
} from '@/types/settings';

type SettingsFormModalProps = {
    modal: SettingsFormModalState;
    profile: AdminProfileSettings;
    onClose: () => void;
    onSaveProfile: (profile: AdminProfileSettings) => void;
};

export const SettingsFormModal = ({
    modal,
    profile,
    onClose,
    onSaveProfile,
}: SettingsFormModalProps) => {

    if(!modal)    return;

    return (
        <Modal
            open
            title="Edit Profile"
            onClose={onClose}
        >
            <ProfileForm
                profile={profile}
                onClose={onClose}
                onSave={onSaveProfile}
            />
        </Modal>
    );
}

function ProfileForm({
    profile,
    onClose,
    onSave,
}: {
    profile: AdminProfileSettings;
    onClose: () => void;
    onSave: (profile: AdminProfileSettings) => void;
}) {
    const [form, setForm] = useState<AdminProfileSettings>(profile);

    const disabled =
        form.name.trim().length === 0 ||
        !/^\d{10}$/.test(form.phoneNumber.trim());
    
    return (
        <form className="space-y-4 px-2">
            <Input
                label="Name"
                value={form.name}
                onChange={value => setForm({ ...form, name: value })}
            />

            <Input
                label="Phone"
                value={form.phoneNumber}
                onChange={value => setForm({ ...form, phoneNumber: value })}
            />

            <ModalActions 
                onClose={onClose} 
                onSave={() => onSave(form)} 
                disabled={disabled} 
            />
        </form>
    );
}

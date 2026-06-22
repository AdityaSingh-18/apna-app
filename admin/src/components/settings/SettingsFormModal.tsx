import { useState } from 'react';

import { Modal } from '@/components/ui/Modal';
import { FormInput } from '../ui/FormInput';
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
            title="Edit Admin Profile"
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

    return (
        <form className="space-y-4">
            <FormInput
                label="Name"
                value={form.name}
                onChange={value => setForm({ ...form, name: value })}
            />

            <FormInput
                label="Email"
                value={form.email}
                onChange={value => setForm({ ...form, email: value })}
            />

            <FormInput
                label="Role"
                value={form.role}
                onChange={value => setForm({ ...form, role: value })}
            />

            <FormInput
                label="Phone"
                value={form.phone}
                onChange={value => setForm({ ...form, phone: value })}
            />

            <ModalActions onClose={onClose} onSave={() => onSave(form)} />
        </form>
    );
}

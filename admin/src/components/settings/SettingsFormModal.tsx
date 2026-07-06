import { useState } from 'react';

import { Modal } from '@/components/ui/Modal';
import { Input } from '../ui/Input';
import { ModalActions } from '../ui/ModalActions';

import type { SettingsFormModalState } from '@/types/settings';
import type { Admin } from '@/types/index';

type SettingsFormModalProps = {
    modal: SettingsFormModalState;
    profile: Admin;
    onClose: () => void;
    onSaveProfile: (profile: Admin) => void;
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
    profile: Admin;
    onClose: () => void;
    onSave: (profile: Admin) => void;
}) {
    const [form, setForm] = useState<Admin>(profile);

    const disabled =
        form.name.trim().length === 0 ||
        !/^\d{10}$/.test(form.contact.trim());
    
    return (
        <form className="space-y-4 px-2">
            <Input
                label="Name"
                value={form.name}
                onChange={value => setForm({ ...form, name: value })}
            />

            <Input
                label="Contact"
                value={form.contact}
                onChange={value => setForm({ ...form, contact: value })}
            />

            <ModalActions 
                onClose={onClose} 
                onSave={() => onSave(form)} 
                disabled={disabled} 
            />
        </form>
    );
}

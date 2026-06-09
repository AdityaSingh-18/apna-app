import { useState } from 'react';

import { Modal } from '@/components/ui/Modal';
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

export function SettingsFormModal({
    modal,
    profile,
    onClose,
    onSaveProfile,
}: SettingsFormModalProps) {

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

            <ModalActions
                onClose={onClose}
                onSave={() => onSave(form)}
            />
        </form>
    );
}

function ModalActions({
    onClose,
    onSave,
}: {
    onClose: () => void;
    onSave: () => void;
}) {
    return (
        <div className="flex justify-end gap-2 border-t border-slate-200 pt-4">
            <button
                type="button"
                onClick={onClose}
                className="text-slate-700 rounded-lg font-semibold hover:bg-slate-100 transition-colors px-4 py-2"
            >
                Cancel
            </button>

            <button
                type="button"
                onClick={onSave}
                className="bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 shadow-sm transition-colors px-4 py-2"
            >
                Save
            </button>
        </div>
    );
}

function FormInput({
    label,
    value,
    onChange,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
}) {
    return (
        <label className="block">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">
                {label}
            </span>

            <input
                value={value}
                onChange={event => onChange(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
            />
        </label>
    );
}
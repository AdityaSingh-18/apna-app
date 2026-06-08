import { useState } from 'react';

import { Modal } from '@/components/ui/Modal';
import type {
    Voter,
    VoterCategory,
    VoterFormModalState,
    VoterGender,
} from '@/types/voters';

type VoterFormModalProps = {
    modal: VoterFormModalState;
    onClose: () => void;
    onSave: (voter: Voter) => void;
};

export function VoterFormModal({
    modal,
    onClose,
    onSave,
}: VoterFormModalProps) {
    if (!modal) {
        return null;
    }

    return (
        <Modal
            open
            title={modal.mode === 'add' ? 'Add Voter' : 'Edit Voter'}
            onClose={onClose}
        >
            <VoterForm
                voter={modal.voter}
                onClose={onClose}
                onSave={onSave}
            />
        </Modal>
    );
}

function VoterForm({
    voter,
    onClose,
    onSave,
}: {
    voter?: Voter;
    onClose: () => void;
    onSave: (voter: Voter) => void;
}) {
    const [form, setForm] = useState<Voter>(
        voter ?? {
            id: Date.now(),
            name: '',
            age: 18,
            gender: 'M',
            contact: '',
            address: '',
            category: 'GEN',
            boothNumber: '',
        }
    );

    return (
        <form className="space-y-4">
            <FormInput
                label="Name"
                value={form.name}
                onChange={value => setForm({ ...form, name: value })}
            />

            <div className="grid gap-4 sm:grid-cols-2">
                <FormInput
                    label="Age"
                    value={String(form.age)}
                    onChange={value =>
                        setForm({
                            ...form,
                            age: Number(value) || 18,
                        })
                    }
                />

                <FormSelect
                    label="Gender"
                    value={form.gender}
                    options={['M', 'F']}
                    onChange={value =>
                        setForm({
                            ...form,
                            gender: value as VoterGender,
                        })
                    }
                />
            </div>

            <FormInput
                label="Contact Number"
                value={form.contact}
                onChange={value => setForm({ ...form, contact: value })}
            />

            <FormInput
                label="Address"
                value={form.address}
                onChange={value => setForm({ ...form, address: value })}
            />

            <div className="grid gap-4 sm:grid-cols-2">
                <FormSelect
                    label="Category"
                    value={form.category}
                    options={['GEN', 'OBC', 'SC', 'ST']}
                    onChange={value =>
                        setForm({
                            ...form,
                            category: value as VoterCategory,
                        })
                    }
                />

                <FormInput
                    label="Booth Number"
                    value={form.boothNumber}
                    onChange={value =>
                        setForm({
                            ...form,
                            boothNumber: value,
                        })
                    }
                />
            </div>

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
                    onClick={() => onSave(form)}
                    className="bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 shadow-sm transition-colors px-4 py-2"
                >
                    Save
                </button>
            </div>
        </form>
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

function FormSelect({
    label,
    value,
    options,
    onChange,
}: {
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
}) {
    return (
        <label className="block">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">
                {label}
            </span>

            <select
                value={value}
                onChange={event => onChange(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
            >
                {options.map(option => (
                    <option
                        key={option}
                        value={option}
                    >
                        {option}
                    </option>
                ))}
            </select>
        </label>
    );
}

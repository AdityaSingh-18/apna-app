import { useState } from 'react';

import { Modal } from '@/components/ui/Modal';
import type {
    Booth,
    BoothFormModalState,
    BoothPerformance,
    BoothStatus,
} from '@/types/booths';

type BoothFormModalProps = {
    modal: BoothFormModalState;
    onClose: () => void;
    onSave: (booth: Booth) => void;
};

export function BoothFormModal({
    modal,
    onClose,
    onSave,
}: BoothFormModalProps) {
    if (!modal) {
        return null;
    }

    return (
        <Modal
            open
            title={modal.mode === 'add' ? 'Add Booth' : 'Edit Booth'}
            onClose={onClose}
        >
            <BoothForm
                booth={modal.booth}
                onClose={onClose}
                onSave={onSave}
            />
        </Modal>
    );
}

function BoothForm({
    booth,
    onClose,
    onSave,
}: {
    booth?: Booth;
    onClose: () => void;
    onSave: (booth: Booth) => void;
}) {
    const [form, setForm] = useState<Booth>(
        booth ?? {
            id: Date.now(),
            boothNumber: '',
            location: '',
            area: 'North',
            totalVoters: 0,
            votedCount: 0,
            performance: 'Unknown',
            status: 'Pending',
        }
    );

    return (
        <form className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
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

                <FormInput
                    label="Area"
                    value={form.area}
                    onChange={value =>
                        setForm({
                            ...form,
                            area: value,
                        })
                    }
                />
            </div>

            <FormInput
                label="Location"
                value={form.location}
                onChange={value =>
                    setForm({
                        ...form,
                        location: value,
                    })
                }
            />

            <div className="grid gap-4 sm:grid-cols-2">
                <FormInput
                    label="Total Voters"
                    value={String(form.totalVoters)}
                    onChange={value =>
                        setForm({
                            ...form,
                            totalVoters: Number(value) || 0,
                        })
                    }
                />

                <FormInput
                    label="Voted Count"
                    value={String(form.votedCount)}
                    onChange={value =>
                        setForm({
                            ...form,
                            votedCount: Number(value) || 0,
                        })
                    }
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <FormSelect
                    label="Performance"
                    value={form.performance}
                    options={['Strong', 'Moderate', 'Weak', 'Unknown']}
                    onChange={value =>
                        setForm({
                            ...form,
                            performance: value as BoothPerformance,
                        })
                    }
                />

                <FormSelect
                    label="Status"
                    value={form.status}
                    options={['Active', 'Critical', 'Watch', 'Pending']}
                    onChange={value =>
                        setForm({
                            ...form,
                            status: value as BoothStatus,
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

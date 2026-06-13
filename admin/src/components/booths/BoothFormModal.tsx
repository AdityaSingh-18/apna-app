import { useState } from 'react';

import { Modal } from '@/components/ui/Modal';
import { FormInput } from '../ui/FormInput';
import { FormSelect } from '../ui/FormSelect';
import { ModalActions } from '../ui/ModalAction';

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

type BoothFormProps = {
    booth?: Booth;
    onClose: () => void;
    onSave: (booth: Booth) => void;
}

export const BoothFormModal = ({
    modal,
    onClose,
    onSave,
}: BoothFormModalProps) => {
    if (!modal)     return null;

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
}: BoothFormProps) {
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

            <ModalActions onClose={onClose} onSave={() => onSave(form)} />
        </form>
    );
}

import { useState } from 'react';

import { Modal } from '@/components/ui/Modal';
import { FormInput } from '../ui/FormInput';
import { FormSelect } from '../ui/FormSelect';
import { ModalActions } from '../ui/ModalActions';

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

export const BoothFormModal = ({
    modal,
    onClose,
    onSave,
}: BoothFormModalProps) => {
    if (!modal) return null;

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
};

function BoothForm({
    booth,
    onClose,
    onSave,
}: {
    booth?: Booth;
    onClose: () => void;
    onSave: (booth: Booth) => void;
}) {
    const [form, setForm] = useState({
        id: booth?.id ?? Date.now(),
        boothNumber: booth?.boothNumber ?? '',
        location: booth?.location ?? '',
        region: booth?.region ?? 'North',
        totalVoters: booth?.totalVoters?.toString() ?? '',
        votedCount: booth?.votedCount?.toString() ?? '',
        performance: booth?.performance ?? 'Unknown',
        status: booth?.status ?? 'Pending',
    });

    const handleNumberChange = (
        key: 'totalVoters' | 'votedCount',
        value: string
    ) => {
        const cleaned = value.replace(/[^0-9]/g, '');

        setForm(prev => ({
            ...prev,
            [key]: cleaned,
        }));
    };

    const handleSave = () => {
        const payload: Booth = {
            id: form.id,
            boothNumber: form.boothNumber,
            location: form.location,
            region: form.region,
            totalVoters: Number(form.totalVoters) || 0,
            votedCount: Number(form.votedCount) || 0,
            performance: form.performance as BoothPerformance,
            status: form.status as BoothStatus,
            turnout: 0, // backend will calculate
        };

        onSave(payload);
        onClose();
    };

    return (
        <form className="space-y-4 px-2">
            <div className="grid gap-4 sm:grid-cols-2">
                <FormInput
                    label="Booth Number"
                    value={form.boothNumber}
                    onChange={value =>
                        setForm(prev => ({
                            ...prev,
                            boothNumber: value,
                        }))
                    }
                />

                <FormInput
                    label="Area"
                    value={form.region}
                    onChange={value =>
                        setForm(prev => ({
                            ...prev,
                            region: value,
                        }))
                    }
                />
            </div>

            <FormInput
                label="Location"
                value={form.location}
                onChange={value =>
                    setForm(prev => ({
                        ...prev,
                        location: value,
                    }))
                }
            />

            <div className="grid gap-4 sm:grid-cols-2">
                <FormInput
                    label="Total Voters"
                    value={form.totalVoters}
                    onChange={value =>
                        handleNumberChange('totalVoters', value)
                    }
                />

                <FormInput
                    label="Voted Count"
                    value={form.votedCount}
                    onChange={value =>
                        handleNumberChange('votedCount', value)
                    }
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <FormSelect
                    label="Performance"
                    value={form.performance}
                    options={['Strong', 'Moderate', 'Weak', 'Unknown']}
                    onChange={value =>
                        setForm(prev => ({
                            ...prev,
                            performance: value as BoothPerformance,
                        }))
                    }
                />

                <FormSelect
                    label="Status"
                    value={form.status}
                    options={['Active', 'Critical', 'Watch', 'Pending']}
                    onChange={value =>
                        setForm(prev => ({
                            ...prev,
                            status: value as BoothStatus,
                        }))
                    }
                />
            </div>

            <ModalActions onClose={onClose} onSave={handleSave} />
        </form>
    );
}

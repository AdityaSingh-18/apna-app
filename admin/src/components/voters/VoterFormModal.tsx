import { useState } from 'react';

import { Modal } from '@/components/ui/Modal';
import { FormInput } from '../ui/FormInput';
import { FormSelect } from '../ui/FormSelect';
import { ModalActions } from '../ui/ModalAction';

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

export const VoterFormModal = ({
    modal,
    onClose,
    onSave,
}: VoterFormModalProps) => {
    if (!modal)     return null;

    const [form, setForm] = useState<Voter>(
        modal.voter ?? {
            id: Date.now(),
            name: '',
            age: 18,
            gender: 'M',
            contact: '',
            address: '',
            category: 'GEN',
        }
    );

    return (
        <Modal
            open
            title={modal.mode === 'add' ? 'Add Voter' : 'Edit Voter'}
            onClose={onClose}
        >
            <form className="space-y-2 px-2">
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
                                age: Number(value),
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
                </div>

                <ModalActions onClose={onClose} onSave={() => onSave(form)} />
            </form>
        </Modal>
    );
}

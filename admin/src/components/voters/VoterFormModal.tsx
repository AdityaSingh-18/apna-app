import { useState } from 'react';

import { Modal } from '@/components/ui/Modal';
import { FormInput } from '../ui/FormInput';
import { FormSelect } from '../ui/FormSelect';
import { FormTextArea } from '../ui/FormTextArea';
import { ModalActions } from '../ui/ModalActions';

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
            <form className="space-y-4 px-2">
                <FormInput
                    label="Name"
                    value={form.name}
                    onChange={value => setForm({ ...form, name: value })}
                />

                <div className="grid gap-4 grid-cols-2">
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

                <div className="grid gap-4 grid-cols-2">
                    <FormInput
                        label="Contact Number"
                        value={form.contact}
                        onChange={value => setForm({ ...form, contact: value })}
                    />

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

                <FormTextArea
                    label="Address"
                    value={form.address}
                    onChange={value => setForm({ ...form, address: value })}
                />

                <ModalActions onClose={onClose} onSave={() => onSave(form)} />
            </form>
        </Modal>
    );
}
